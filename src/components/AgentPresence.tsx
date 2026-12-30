import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { lightBurningBush } from '@/lib/burningBush';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import burningBush from '@/assets/burning-bush.webp';

export type AgentMode = 'idle' | 'listening' | 'thinking' | 'speaking' | 'muted' | 'disabled' | 'error';

interface AgentPresenceProps {
  mode?: AgentMode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  /** Loudness of the voice while speaking, 0 to 1. Read on every frame, so it never causes a render. */
  getVoice?: () => number;
}

const sizes = {
  sm: 'w-20 h-20',
  md: 'w-32 h-32',
  lg: 'w-44 h-44',
};

/** The burning bush. It stands free on the page, with nothing around it. */
export function AgentPresence({ mode = 'idle', className = '', size = 'md', getVoice }: AgentPresenceProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const live = useRef({ mode, getVoice });
  live.current = { mode, getVoice };
  const [lit, setLit] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !hostRef.current) return;
    const putOut = lightBurningBush(hostRef.current, {
      getMode: () => live.current.mode,
      getVoice: () => live.current.getVoice?.() ?? 0.4,
      onLit: setLit,
    });
    return () => {
      putOut?.();
      setLit(false);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={hostRef}
      className={cn(
        'relative transition-opacity duration-1000',
        sizes[size],
        mode === 'disabled' && 'opacity-50',
        className,
      )}
    >
      {/* A still frame of the same fire: for reduced motion, for devices without WebGL, and until the first flame. */}
      <img
        src={burningBush}
        alt="LampStand Presence"
        draggable={false}
        className={cn('h-full w-full object-contain', lit && 'opacity-0')}
      />
    </div>
  );
}
