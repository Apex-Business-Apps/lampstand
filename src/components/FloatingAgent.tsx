import { useState, useCallback, useEffect, useMemo, type ReactNode } from 'react';
import { AgentPresence } from './AgentPresence';
import { FullscreenAgent } from './FullscreenAgent';
import { Button } from './ui/button';
import { Flame, Mic, MicOff, Minus, Volume2, VolumeX, X, Maximize2 } from 'lucide-react';
import { useMovable } from '@/hooks/useMovable';
import { sttAdapter, ttsAdapter } from '@/lib/voice';
import { getCompanionPlace, getProfile, saveCompanionPlace } from '@/lib/storage';
import { hasCompanion } from '@/lib/spiritLight';
import { cn } from '@/lib/utils';
import { useLocation } from 'react-router-dom';
import type { AgentMode } from './AgentPresence';
import type { VoiceGender } from '@/lib/voice';

type ViewMode = 'fullscreen' | 'mini-collapsed' | 'mini-expanded';

export function FloatingAgent() {
  const [viewMode, setViewMode] = useState<ViewMode>('mini-collapsed');
  const [agentMode, setAgentMode] = useState<AgentMode>('idle');
  const [isListening, setIsListening] = useState(false);
  const [isSpeechEnabled, setIsSpeechEnabled] = useState(true);
  const [lastText, setLastText] = useState('');
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [voiceError, setVoiceError] = useState('');
  const [isTucked, setIsTucked] = useState(() => getCompanionPlace().isTucked);
  const { spot, isMoving, style, handle } = useMovable(useMemo(getCompanionPlace, []), saveCompanionPlace);
  const location = useLocation();

  const tuck = (next: boolean) => {
    setIsTucked(next);
    saveCompanionPlace({ isTucked: next });
  };

  const profile = useMemo(() => getProfile(), []);
  const voiceGender: VoiceGender = profile?.voiceGender || 'male';

  useEffect(() => {
    return ttsAdapter.subscribeStateChange((state) => {
      if (state === 'speaking') setAgentMode('speaking');
      else if (state === 'loading') setAgentMode('thinking');
      else setAgentMode('idle');
    });
  }, []);

  useEffect(() => {
    setViewMode('mini-collapsed');
  }, [location.pathname]);

  const toggleListening = useCallback(async () => {
    setVoiceError('');
    if (isListening) {
      sttAdapter.stopListening();
      setIsListening(false);
      setAgentMode('idle');
      return;
    }

    if (!sttAdapter.isSupported()) {
      setVoiceError('Voice input unavailable. Open fullscreen to type.');
      return;
    }

    try {
      setIsListening(true);
      setAgentMode('listening');
      const text = await sttAdapter.startListening();
      const transcript = text.trim();
      setIsListening(false);
      setAgentMode('idle');
      if (transcript) {
        setLastText(transcript);
        setPendingPrompt(transcript);
        setViewMode('fullscreen');
      }
    } catch (err) {
      setVoiceError((err as Error)?.message || 'Microphone unavailable.');
      setIsListening(false);
      setAgentMode('error');
      setTimeout(() => setAgentMode('idle'), 2000);
    }
  }, [isListening]);

  const toggleSpeech = useCallback(() => {
    if (agentMode === 'speaking') ttsAdapter.stop();
    setIsSpeechEnabled(prev => !prev);
  }, [agentMode]);

  const handleAgentTap = useCallback(() => {
    if (agentMode === 'speaking') {
      ttsAdapter.stop();
    } else if (lastText && isSpeechEnabled) {
      ttsAdapter.speak(lastText, voiceGender);
    }
  }, [agentMode, lastText, isSpeechEnabled, voiceGender]);

  if (!hasCompanion(location.pathname)) return null;

  // Fullscreen mode
  if (viewMode === 'fullscreen') {
    return (
      <FullscreenAgent
        onMinimize={() => setViewMode('mini-collapsed')}
        initialPrompt={pendingPrompt}
        onConsumeInitialPrompt={() => setPendingPrompt(null)}
      />
    );
  }

  // The field it can be moved around in: the whole screen, short of the bottom navigation.
  const field = (content: ReactNode) => (
    <div className="pointer-events-none fixed inset-x-2 top-2 bottom-[4.75rem] md:inset-x-4 md:top-4 md:bottom-4 z-[300]">{content}</div>
  );

  // Tucked away - a small tab at the nearer edge
  if (viewMode === 'mini-collapsed' && isTucked) {
    const isLeft = spot.x < 0.5;
    return field(
      <button
        {...handle}
        data-movable
        type="button"
        onClick={() => tuck(false)}
        style={{ ...style, left: isLeft ? 0 : '100%', translate: `${isLeft ? 0 : -100}% ${-spot.y * 100}%` }}
        className={cn(
          'pointer-events-auto touch-none select-none flex h-12 w-9 items-center justify-center',
          'border border-border bg-card/95 text-primary shadow-lg backdrop-blur-md transition-colors hover:text-foreground',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          isLeft ? '-ml-2 md:-ml-4 rounded-r-xl border-l-0' : 'ml-2 md:ml-4 rounded-l-xl border-r-0',
        )}
        title="Bring back the companion"
        aria-label="Bring back the companion"
      >
        <Flame className="h-4 w-4" />
      </button>,
    );
  }

  // Mini collapsed - the burning bush, wherever it was put
  if (viewMode === 'mini-collapsed') {
    return field(
      <div
        {...handle}
        data-movable
        style={style}
        className={cn('group pointer-events-auto touch-none select-none', isMoving ? 'cursor-grabbing' : 'cursor-grab')}
      >
        <button
          type="button"
          onClick={() => setViewMode('mini-expanded')}
          className={cn(
            'block cursor-[inherit] rounded-2xl transition-transform duration-300 hover:scale-105 active:scale-95',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          )}
          title="Open companion"
          aria-description="Drag it, or use the arrow keys, to move it"
        >
          <AgentPresence size="sm" mode={agentMode} />
        </button>
        <button
          type="button"
          onClick={() => tuck(true)}
          className={cn(
            'absolute -top-1 right-0 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card/95',
            'text-muted-foreground transition-opacity hover:text-foreground',
            'focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            '[@media(hover:hover)]:opacity-0 group-hover:opacity-100',
          )}
          title="Tuck away"
          aria-label="Tuck the companion away"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
      </div>,
    );
  }

  // Mini expanded - widget with controls
  return field(
    <div
      data-movable
      data-in-progress={isListening || undefined}
      style={style}
      className={cn(
        'pointer-events-auto',
        'bg-card/95 backdrop-blur-md border border-border',
        'rounded-2xl shadow-xl p-4 w-56',
        'animate-fade-in',
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <span
          {...handle}
          title="Drag to move"
          className={cn('flex-1 touch-none select-none text-xs font-medium text-muted-foreground', isMoving ? 'cursor-grabbing' : 'cursor-grab')}
        >
          Companion
        </span>
        <div className="flex gap-1">
          <button
            onClick={() => setViewMode('fullscreen')}
            className="text-muted-foreground hover:text-foreground p-0.5"
            title="Fullscreen mode"
          >
            <Maximize2 className="h-3 w-3" />
          </button>
          <button
            onClick={() => {
              tuck(true);
              setViewMode('mini-collapsed');
            }}
            className="text-muted-foreground hover:text-foreground p-0.5"
            title="Tuck away"
            aria-label="Tuck the companion away"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setViewMode('mini-collapsed')}
            className="text-muted-foreground hover:text-foreground p-0.5"
            title="Close"
            aria-label="Close companion"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="flex justify-center mb-3">
        <button
          onClick={handleAgentTap}
          className="cursor-pointer"
          title={agentMode === 'speaking' ? 'Stop' : 'Tap to speak'}
        >
          <AgentPresence size="sm" mode={agentMode} />
        </button>
      </div>

      <div className="flex justify-center gap-2">
        <Button
          variant={isListening ? 'destructive' : 'outline'}
          size="icon"
          className="h-8 w-8"
          onClick={toggleListening}
          title={isListening ? 'Stop listening' : 'Speak'}
        >
          {isListening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={toggleSpeech}
          title={isSpeechEnabled ? 'Mute voice' : 'Enable voice'}
        >
          {isSpeechEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={() => setViewMode('fullscreen')}
          title="Fullscreen agent"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </Button>
      </div>

      {voiceError && (
        <p className="text-[10px] text-center text-muted-foreground mt-2">{voiceError}</p>
      )}

      <p className="text-[10px] text-center text-muted-foreground mt-2 capitalize">
        {agentMode === 'idle' ? 'Ready' : agentMode}
      </p>
    </div>,
  );
}
