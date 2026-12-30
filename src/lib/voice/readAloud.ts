/**
 * Reads a page aloud from its recordings, which ship with the app and sound the same on every phone.
 * When one cannot be reached, offline or just after a text was edited, the voice on the device reads
 * from there to the end. Nothing about the listener is sent anywhere.
 */
import { beginReading, readWithDevice, type VoiceGender } from '@/lib/voice/deviceVoice';
import { clearMediaSession, updateMediaSession } from '@/lib/voice/mediaSession';
import { recordingPath, type Reading } from '@/lib/voice/readings';

/** Past this, a slow connection is making someone wait for a prayer the device could already be saying. */
const WAIT_FOR_RECORDING_MS = 10_000;

/** A few milliseconds of nothing, as a sound file. */
function silence(): Blob {
  const samples = 240;
  const view = new DataView(new ArrayBuffer(44 + samples * 2));
  const write = (at: number, text: string) => [...text].forEach((char, i) => view.setUint8(at + i, char.charCodeAt(0)));
  write(0, 'RIFF');
  view.setUint32(4, 36 + samples * 2, true);
  write(8, 'WAVEfmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, 24000, true);
  view.setUint32(28, 48000, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  write(36, 'data');
  view.setUint32(40, samples * 2, true);
  return new Blob([view.buffer], { type: 'audio/wav' });
}

export interface ReadAloud {
  reading: Reading;
  /** Shown on the lock screen. */
  title: string;
  gender?: VoiceGender;
  /** Called when the first word is heard. */
  onStart?: () => void;
  /** `wasHeard` is false when there was neither a recording nor a voice. */
  onEnd?: (wasHeard: boolean) => void;
}

/** Call this straight from a tap, because phones allow sound to begin only then. Returns a way to stop. */
export function readAloud({ reading, title, gender = 'male', onStart, onEnd }: ReadAloud): () => void {
  const finish = beginReading();
  const leaving = new AbortController();
  const audio = new Audio();
  let settlePlaying: ((wasPlayed: boolean) => void) | null = null;
  let stopDevice: (() => void) | null = null;
  let wasHeard = false;

  const heard = () => {
    if (wasHeard || leaving.signal.aborted) return;
    wasHeard = true;
    updateMediaSession(title);
    onStart?.();
  };

  /** Resolves true once the file has been played to its end. */
  const play = (file: Blob, isWords = true) =>
    new Promise<boolean>((resolve) => {
      const url = URL.createObjectURL(file);
      const settle = (wasPlayed: boolean) => {
        settlePlaying = null;
        audio.onended = audio.onerror = audio.onplaying = null;
        URL.revokeObjectURL(url);
        resolve(wasPlayed);
      };
      settlePlaying?.(false);
      settlePlaying = settle;
      audio.onended = () => settle(true);
      audio.onerror = () => settle(false);
      audio.onplaying = isWords ? heard : null;
      audio.src = url;
      audio.play()?.catch(() => {
        if (settlePlaying === settle) settle(false);
      });
    });

  const open = async (index: number): Promise<Blob | null> => {
    const part = reading[index];
    if (!part) return null;
    const waiting = new AbortController();
    const giveUp = () => waiting.abort();
    const timer = setTimeout(giveUp, WAIT_FOR_RECORDING_MS);
    leaving.signal.addEventListener('abort', giveUp);
    try {
      const res = await fetch(recordingPath(part, gender), { signal: waiting.signal });
      // An unknown path can be answered with the page itself. Only sound counts.
      return res.ok && (res.headers.get('content-type') ?? '').startsWith('audio/') ? await res.blob() : null;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
      leaving.signal.removeEventListener('abort', giveUp);
    }
  };

  const readRestWithDevice = (from: number) =>
    new Promise<boolean>((resolve) => {
      stopDevice = readWithDevice({ sections: reading.slice(from).flat(), gender, onStart: heard, onEnd: resolve });
    });

  async function read() {
    let next = open(0);
    for (let i = 0; i < reading.length; i += 1) {
      const file = await next;
      if (leaving.signal.aborted) return;
      next = file ? open(i + 1) : next;
      if (file && (await play(file))) continue;
      if (leaving.signal.aborted) return;
      await readRestWithDevice(i);
      break;
    }
    if (leaving.signal.aborted) return;
    finish();
    clearMediaSession();
    onEnd?.(wasHeard);
  }

  // The recording arrives a moment after the tap, too late to count as part of it. Playing nothing
  // now is what lets this element, and the device's voice, play something then.
  void play(silence(), false);
  try {
    window.speechSynthesis?.speak(new SpeechSynthesisUtterance(''));
  } catch {
    // No voice on this device, which matters only if a recording is missing too.
  }
  void read();

  return () => {
    leaving.abort();
    audio.pause();
    settlePlaying?.(false);
    stopDevice?.();
    finish();
    clearMediaSession();
  };
}
