/**
 * The light that grows as someone returns. "Do not quench the Spirit" (1 Thessalonians 5:19).
 *
 * Day one is the ordinary dark. Each day in a row lifts it a little, and the seventh reaches a soft
 * half-dark with a glow breathing at the center. Miss a day and it is the ordinary dark again,
 * without a word about it. MISSION.md makes streaks strictly opt-in, so it stays still until someone
 * asks for it. The look itself lives in index.css, driven by the --spirit number set here.
 */
import { getConsentState, getKnowledge, getProfile, updateStreak } from '@/lib/storage';
import { formatLocalDate, getRelativeLocalDate } from '@/lib/date';

export const FULL_LIGHT_DAYS = 7;

/** Pages that are not part of the companion itself: no floating bush, and no streak light. */
const OUTSIDE_PATHS = [
  '/', '/welcome', '/lite', '/entry',
  '/onboarding', '/auth', '/reset-password', '/legal', '/legal/privacy', '/legal/terms',
  '/legal/acceptable-use', '/legal/disclaimer', '/legal/company',
];
export const isOutsideCompanion = (path: string) => OUTSIDE_PATHS.includes(path);

/** Kids Corner is for reading aloud together. There is no companion in it to talk to. */
export const hasCompanion = (path: string) => !isOutsideCompanion(path) && path.replace(/\/+$/, '') !== '/kids';

/** 0 on the first day, 1 from the seventh day in a row onward. */
export function spiritLevel(streak: number): number {
  const days = Math.min(Math.max(Math.floor(streak) || 0, 1), FULL_LIGHT_DAYS);
  return (days - 1) / (FULL_LIGHT_DAYS - 1);
}

function currentLevel(): number {
  if (getProfile()?.showStreak !== true || !getConsentState().localAdaptiveMemory) return 0;
  const { streak, lastStreakDate } = getKnowledge();
  const unbroken = lastStreakDate === formatLocalDate() || lastStreakDate === getRelativeLocalDate(-1);
  return unbroken ? spiritLevel(streak) : 0;
}

export function showSpiritLight(path = window.location.pathname) {
  const level = isOutsideCompanion(path) ? 0 : currentLevel();
  const root = document.documentElement;
  root.style.setProperty('--spirit', level.toFixed(3));
  root.toggleAttribute('data-spirit-full', level === 1);
}

/** Counts today, once, for someone who has set up their companion, then shows the light. */
export function tendSpiritLight(path = window.location.pathname) {
  if (!isOutsideCompanion(path) && getProfile()?.onboardingComplete) updateStreak();
  showSpiritLight(path);
}
