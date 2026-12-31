import { Loader2, Square, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ListeningState } from '@/hooks/useReadAloud';

interface ListenButtonProps {
  state: ListeningState;
  toggle: () => void;
  label: string;
}

export function ListenButton({ state, toggle, label }: ListenButtonProps) {
  return (
    <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={toggle} title={state === 'silent' ? label : 'Stop reading'}>
      {state === 'silent' && <Volume2 className="h-4 w-4" />}
      {state === 'loading' && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
      {state === 'reading' && <Square className="h-3.5 w-3.5 fill-current text-primary" />}
    </Button>
  );
}
