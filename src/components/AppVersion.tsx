import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePwaInstall } from '@/hooks/usePwaInstall';
import { BUILD_DATE, updateNow, type UpdateOutcome } from '@/lib/pwa/appUpdates';

const OUTCOMES: Record<UpdateOutcome, string> = {
  latest: 'You have the latest version.',
  updating: 'A new version is opening.',
  offline: 'There is no connection right now.',
};

export function AppVersion() {
  const { isInstalled } = usePwaInstall();
  const [outcome, setOutcome] = useState<UpdateOutcome | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const isApple = /iPad|iPhone|iPod/.test(navigator.userAgent);

  async function handleCheck() {
    setIsChecking(true);
    setOutcome(null);
    setOutcome(await updateNow());
    setIsChecking(false);
  }

  return (
    <div className="rounded-xl border border-border bg-card/60 p-4 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-foreground">Version</p>
          <p className="text-xs text-muted-foreground" role="status">
            {outcome
              ? OUTCOMES[outcome]
              : BUILD_DATE
                ? new Date(BUILD_DATE).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
                : 'Development'}
          </p>
        </div>
        <Button variant="outline" size="sm" className="shrink-0 gap-1.5 text-xs" onClick={handleCheck} disabled={isChecking}>
          <RefreshCw className={`h-3.5 w-3.5 ${isChecking ? 'animate-spin' : ''}`} /> Check for Updates
        </Button>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        TheLampStand updates itself, and never in the middle of something.
        {isInstalled &&
          (isApple
            ? ' The icon is the exception: an iPhone keeps the one it had when the app was added. Removing the app also removes what is saved in it, so the old icon is best left alone.'
            : ' The icon is the exception: your phone or browser decides when to change it. It often waits until the app is closed and the phone is charging on Wi-Fi, and it may ask you first.')}
      </p>
    </div>
  );
}
