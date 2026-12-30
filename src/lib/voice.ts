import { audioAnalyzer } from '@/lib/audioAnalyzer';
import { readWithDevice, type VoiceGender } from '@/lib/voice/deviceVoice';
import { getConsentState, getVoicePreferences, pushVoiceTranscript } from '@/lib/storage';
import { getEdgeFunctionHeaders } from '@/lib/supabaseAuthHeaders';
import { isSupabaseConfigured, getSupabaseConfig } from '@/integrations/supabase/config';


export type { VoiceGender };

export interface SpeechToTextProvider {
  isSupported(): boolean;
  startListening(): Promise<string>;
  stopListening(): void;
}

class BrowserSpeechToTextProvider implements SpeechToTextProvider {
  private recognition: SpeechRecognition | null = null;
  private isActive = false;

  constructor() {
    try {
      const w = window as unknown as { webkitSpeechRecognition?: typeof SpeechRecognition, SpeechRecognition?: typeof SpeechRecognition };
      const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
      if (SR) {
        this.recognition = new SR();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.recognition.maxAlternatives = 1;
        this.recognition.lang = navigator.language || 'en-US';
      }
    } catch {
      this.recognition = null;
    }
  }

  isSupported() { return this.recognition !== null; }

  async startListening(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!this.recognition) return reject(new Error('Speech recognition not supported'));
      let settled = false;

      // Timeout safety net - if no result after 15s, reject gracefully
      const timeout = setTimeout(() => {
        try { this.recognition.abort(); } catch { /* noop */ }
        if (!settled) {
          settled = true;
          this.isActive = false;
          reject(new Error('Speech recognition timed out. Please try again.'));
        }
      }, 15000);

      this.recognition.onresult = (event: SpeechRecognitionEvent) => {
        clearTimeout(timeout);
        if (!settled) {
          settled = true;
          this.isActive = false;
          resolve(event.results?.[0]?.[0]?.transcript || '');
        }
      };
      this.recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        clearTimeout(timeout);
        const msg = event.error === 'not-allowed'
          ? 'Microphone access denied. Please enable it in your browser settings.'
          : event.error === 'no-speech'
            ? 'No speech detected. Please try again.'
            : event.error === 'network'
              ? 'Network error during speech recognition. Please check your connection.'
              : `Speech recognition error: ${event.error}`;
        if (!settled) {
          settled = true;
          this.isActive = false;
          reject(new Error(msg));
        }
      };
      this.recognition.onend = () => {
        clearTimeout(timeout);
        if (!settled) {
          settled = true;
          this.isActive = false;
          reject(new Error('No speech detected. Please try again.'));
        }
      };

      try {
        if (this.isActive) this.recognition.stop();
        this.isActive = true;
        this.recognition.start();
      } catch (e: unknown) {
        clearTimeout(timeout);
        this.isActive = false;
        const message = e instanceof Error ? e.message : String(e);
        reject(new Error(message || 'Failed to start speech recognition'));
      }
    });
  }

  stopListening() {
    try { this.recognition?.stop(); } catch { /* noop */ }
  }
}

class NullSpeechToTextProvider implements SpeechToTextProvider {
  isSupported() { return false; }
  async startListening(): Promise<string> { throw new Error('Speech recognition is not supported on this device. You can still type your request.'); }
  stopListening() {}
}

export class SpeechToTextAdapter {
  private providers: SpeechToTextProvider[] = [new BrowserSpeechToTextProvider(), new NullSpeechToTextProvider()];
  private activeProvider: SpeechToTextProvider | null = null;

  isSupported() {
    return this.providers.some((p) => p instanceof BrowserSpeechToTextProvider && p.isSupported());
  }

  async startListening(): Promise<string> {
    const consent = getConsentState();
    if (!consent.microphone) throw new Error('Microphone consent is required. Enable it in Settings.');

    let lastError: Error | null = null;
    for (const provider of this.providers) {
      if (!provider.isSupported()) continue;
      this.activeProvider = provider;
      try {
        const transcript = await provider.startListening();
        if (!transcript.trim()) throw new Error('No speech detected. Please try again or type your request.');
        if (transcript) pushVoiceTranscript(transcript);
        return transcript;
      } catch (err: unknown) {
        lastError = err instanceof Error ? err : new Error('Speech recognition failed.');
        // Browser is the only real provider today; preserve the original root error for callers.
        continue;
      }
    }
    throw lastError || new Error('Speech recognition is not supported on this device. You can still type your request.');
  }

  stopListening() {
    try { this.activeProvider?.stopListening(); } catch { /* noop */ }
  }
}

function updateMediaSession(title = 'Scripture Reflection') {
  if (typeof navigator !== 'undefined' && 'mediaSession' in navigator && typeof MediaMetadata !== 'undefined') {
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title,
        artist: 'TheLampStand',
        album: 'Scripture Companion',
        artwork: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      });
      navigator.mediaSession.playbackState = 'playing';
    } catch {
      // Ignored in unsupported or restricted environments
    }
  }
}

function clearMediaSession() {
  if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
    try {
      navigator.mediaSession.playbackState = 'none';
    } catch {
      // Ignored
    }
  }
}

export class TextToSpeechAdapter {
  private audio: HTMLAudioElement | null = null;
  private abortController: AbortController | null = null;
  private lastText = '';
  private stopDevice: (() => void) | null = null;
  private stateListeners = new Set<(state: 'idle' | 'speaking' | 'loading') => void>();
  public onStateChange?: (state: 'idle' | 'speaking' | 'loading') => void;

  subscribeStateChange(listener: (state: 'idle' | 'speaking' | 'loading') => void): () => void {
    this.stateListeners.add(listener);
    return () => {
      this.stateListeners.delete(listener);
    };
  }

  private emitState(state: 'idle' | 'speaking' | 'loading') {
    this.onStateChange?.(state);
    for (const listener of this.stateListeners) {
      listener(state);
    }
  }

  async speak(text: string, voice: VoiceGender = 'male', onEnd?: () => void) {
    this.stop();
    this.lastText = text;
    const voicePref = getVoicePreferences();
    const consent = getConsentState();
    const hasPersistedVoicePrefs = !!localStorage.getItem('lampstand_voice_preferences');
    const playbackEnabled = voicePref.enabled || (!hasPersistedVoicePrefs && consent.voiceOutput);
    if (!playbackEnabled || voicePref.muted || !consent.voiceOutput) {
      onEnd?.();
      return;
    }

    // 1) Cloud TTS path
    try {
      if (isSupabaseConfigured()) {
        const { url: supabaseUrl } = getSupabaseConfig();
        this.emitState('loading');
        this.abortController = new AbortController();
        const response = await fetch(`${supabaseUrl}/functions/v1/elevenlabs-tts`, {
          method: 'POST',
          headers: await getEdgeFunctionHeaders(),
          body: JSON.stringify({ text, voice }),
          signal: this.abortController.signal,
        });

        if (!response.ok) throw new Error(`TTS ${response.status}`);
        const audioBlob = await response.blob();
        if (audioBlob.size < 100) throw new Error('Empty audio response');
        const audioUrl = URL.createObjectURL(audioBlob);

        this.audio = new Audio(audioUrl);
        try { audioAnalyzer.attach(this.audio); } catch { /* no-op */ }

        this.audio.onplay = () => {
          updateMediaSession('Pastoral Reflection');
          this.emitState('speaking');
        };
        this.audio.onended = () => {
          clearMediaSession();
          this.emitState('idle');
          URL.revokeObjectURL(audioUrl);
          onEnd?.();
        };
        this.audio.onerror = () => {
          clearMediaSession();
          this.emitState('idle');
          URL.revokeObjectURL(audioUrl);
          this.browserSpeak(text, voice, voicePref.speed, onEnd);
        };
        await this.audio.play();
        return;
      }
    } catch (err) {
      // Silently fall through to browser TTS
      if ((err as Error)?.name === 'AbortError') {
        clearMediaSession();
        this.emitState('idle');
        onEnd?.();
        return;
      }
    }

    // 2) Browser fallback
    this.browserSpeak(text, voice, voicePref.speed, onEnd);
  }

  private browserSpeak(text: string, voice: VoiceGender, speed: number, onEnd?: () => void) {
    if (!('speechSynthesis' in window)) {
      clearMediaSession();
      this.emitState('idle');
      onEnd?.();
      return;
    }
    this.stopDevice = readWithDevice({
      sections: text.split(/\n{2,}/),
      gender: voice,
      rate: speed * 0.95,
      // What the companion says answers something private.
      isPrivate: true,
      onStart: () => {
        updateMediaSession('Pastoral Reflection');
        this.emitState('speaking');
      },
      onEnd: () => {
        this.stopDevice = null;
        clearMediaSession();
        this.emitState('idle');
        onEnd?.();
      },
    });
  }

  replay(voice: VoiceGender = 'male', onEnd?: () => void) {
    if (this.lastText) this.speak(this.lastText, voice, onEnd);
  }

  stop() {
    clearMediaSession();
    try { this.abortController?.abort(); } catch { /* noop */ }
    this.abortController = null;
    if (this.audio) {
      try { this.audio.pause(); this.audio.currentTime = 0; } catch { /* noop */ }
      this.audio = null;
    }
    this.stopDevice?.();
    this.stopDevice = null;
    try { window.speechSynthesis?.cancel(); } catch { /* noop */ }
    this.emitState('idle');
  }

  get isSpeaking(): boolean {
    return this.audio ? !this.audio.paused : this.stopDevice !== null;
  }
}

export const sttAdapter = new SpeechToTextAdapter();
export const ttsAdapter = new TextToSpeechAdapter();
