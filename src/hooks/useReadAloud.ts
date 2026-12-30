import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from '@/hooks/use-toast';
import { getProfile } from '@/lib/storage';
import { readAloud } from '@/lib/voice/readAloud';
import type { Reading } from '@/lib/voice/readings';

export type ListeningState = 'silent' | 'loading' | 'reading';

/** One Listen button. It stops by itself when the page closes or shows a different text. */
export function useReadAloud(reading: Reading, title: string) {
  const [state, setState] = useState<ListeningState>('silent');
  const stop = useRef<(() => void) | null>(null);
  const words = reading.flat().join('\n');

  const end = useCallback(() => {
    stop.current?.();
    stop.current = null;
    setState('silent');
  }, []);
  useEffect(() => end, [words, end]);

  function toggle() {
    if (stop.current) {
      end();
      return;
    }
    setState('loading');
    stop.current = readAloud({
      reading,
      title,
      gender: getProfile()?.voiceGender,
      onStart: () => setState('reading'),
      onEnd: (wasHeard) => {
        stop.current = null;
        setState('silent');
        if (!wasHeard) {
          toast({ title: 'No voice could be reached', description: 'Every word is here on the page. Listening needs a connection the first time.' });
        }
      },
    });
  }

  return { state, toggle };
}
