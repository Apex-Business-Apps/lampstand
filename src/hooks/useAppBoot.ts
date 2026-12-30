import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { tendSpiritLight } from '@/lib/spiritLight';
import { useAppUpdates } from '@/lib/pwa/appUpdates';
import { hydrateFingerprintFromLocal } from '@/lib/resonance/ResonanceEngine';
import { armDailyReminder, ensureServiceWorker, isNotificationsSupported } from '@/lib/notifications/dailyReminder';
import { getSavedPassages, getJournalEntries, getProfile } from '@/lib/storage';

/**
 * Bootstraps the Resonance fingerprint from local data on app open and
 * arms the daily-light reminder if the user has opted in. Idempotent.
 */
export function useAppBoot() {
  useAppUpdates();
  const { pathname } = useLocation();
  useEffect(() => {
    tendSpiritLight(pathname);
    // An app left open overnight meets the new day when it is looked at again.
    const onVisible = () => {
      if (document.visibilityState === 'visible') tendSpiritLight(pathname);
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [pathname]);

  useEffect(() => {
    const run = () => {
      try {
        hydrateFingerprintFromLocal({
          saved: getSavedPassages(),
          journal: getJournalEntries(),
        });
      } catch {
        /* private mode / quota - ignore */
      }

      // Register the SW whenever the browser supports it: not gated on
      // Notification permission, which would break offline caching for users
      // who haven't granted notification access.
      if ('serviceWorker' in navigator) {
        ensureServiceWorker();
      }

      const profile = getProfile();
      if (profile?.notificationsEnabled && profile.notificationTime) {
        armDailyReminder(
          { enabled: true, time: profile.notificationTime },
          { title: `${profile.firstName ? profile.firstName + ', y' : 'Y'}our Daily Light is ready` },
        );
      }
    };

    // Yield to the browser's first paint before running boot tasks.
    // scheduler.postTask (Chrome 94+) is preferred; setTimeout(0) is the
    // universal fallback. Both defer to after the initial frame is painted.
    type WithScheduler = { scheduler?: { postTask: (fn: () => void) => void } };
    if (typeof (globalThis as WithScheduler).scheduler?.postTask === 'function') {
      (globalThis as WithScheduler).scheduler!.postTask(run);
    } else {
      const id = setTimeout(run, 0);
      return () => clearTimeout(id);
    }
  }, []);
}
