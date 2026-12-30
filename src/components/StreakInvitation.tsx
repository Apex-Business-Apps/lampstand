import { Flame } from 'lucide-react';
import { Button } from './ui/button';

/** Asked once, on a day someone has come back. Days in a row are never shown unless they say yes. */
export function StreakInvitation({ onAnswer }: { onAnswer: (showStreak: boolean) => void }) {
  return (
    <section aria-label="An invitation" className="rounded-2xl border border-border bg-card p-5 space-y-4 animate-fade-in">
      <div className="flex items-start gap-3">
        <div className="rounded-full bg-accent/50 p-2.5">
          <Flame className="h-5 w-5 text-primary" />
        </div>
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-foreground">You came back.</h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            If you like, the room can brighten a little each day you return, for up to seven days. Miss a day and it is simply dark again. You can change this in Settings.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Button size="sm" onClick={() => onAnswer(true)}>Brighten the Room</Button>
        <Button size="sm" variant="outline" onClick={() => onAnswer(false)}>Keep It Still</Button>
      </div>
    </section>
  );
}
