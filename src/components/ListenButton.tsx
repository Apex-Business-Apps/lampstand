import { Loader2, Volume2, VolumeX } from 'lucide-react';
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
      {state === 'reading' && <VolumeX className="h-4 w-4 text-primary" />}
    </Button>
  );
}
