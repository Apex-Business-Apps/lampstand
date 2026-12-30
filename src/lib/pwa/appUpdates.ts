/**
 * Keeps every open and installed copy of the app on the latest release, without anyone asking.
 *
 * Each build carries an id and publishes the same id at /version.json. When the two differ, the new
 * release is brought in, and the page is reloaded at a moment that costs the person nothing: before
 * they have touched it, while it is out of sight, or as they move to another page. It never happens
 * over a conversation, half-written words, a practice under way, something being read aloud, or a
 * place they have read down to.
 */
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { isReadingAloud } from '@/lib/voice/deviceVoice';

// Set by vite.config.ts. Absent in unit tests and in the dev server.
declare const __BUILD_ID__: string | undefined;
declare const __BUILD_DATE__: string | undefined;
export const BUILD_ID = typeof __BUILD_ID__ === 'string' ? __BUILD_ID__ : '';
export const BUILD_DATE = typeof __BUILD_DATE__ === 'string' ? __BUILD_DATE__ : '';

const CHECK_EVERY_MS = 30 * 60_000;
const CHECK_AT_MOST_EVERY_MS = 60_000;
const WAIT_FOR_WORKER_MS = 20_000;
/** While a release spreads across servers, one may still send the old page. Do not reload in circles. */
const TRY_AGAIN_AFTER_MS = 10 * 60_000;
const READ_DOWN_PX = 200;
const TRIED_KEY = 'lampstand_update_tried';

let readyBuild: string | null = null;
let lastCheck = 0;
let touched = false;

/** Marks an element whose contents live only on this page, such as a conversation. */
export const IN_PROGRESS = 'data-in-progress';

/**
 * Marks a field whose words would survive a reload, because they are already saved elsewhere. Any other
 * field with words in it counts as unsaved, even one that dictation filled without a key being pressed.
 */
export const KEPT = 'data-kept';

export function isInTheMiddleOfSomething({ ignoreScroll = false } = {}): boolean {
  if (document.querySelector(`[${IN_PROGRESS}]`)) return true;
  if (!ignoreScroll && window.scrollY > READ_DOWN_PX) return true;
  if (isReadingAloud() || window.speechSynthesis?.speaking || navigator.mediaSession?.playbackState === 'playing') return true;
  if ([...document.querySelectorAll('audio')].some((audio) => !audio.paused)) return true;
  const fields = document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
    'textarea, input:not([type=time]):not([type=range]):not([type=checkbox]):not([type=radio]):not([type=hidden])',
  );
  return [...fields].some((field) => field.value.trim() !== '' && !field.hasAttribute(KEPT));
}

async function publishedBuild(): Promise<string | null> {
  try {
    const res = await fetch('/version.json', { cache: 'no-store' });
    const { build } = (await res.json()) as { build?: unknown };
    return res.ok && typeof build === 'string' && build ? build : null;
  } catch {
    return null;
  }
}

/** Has the service worker fetch the release first, so that the reload is quick and works offline. */
async function bringIn(): Promise<void> {
  const registration = await navigator.serviceWorker?.getRegistration().catch(() => undefined);
  if (!registration) return;
  const settled = new Promise<void>((resolve) => {
    navigator.serviceWorker.addEventListener('controllerchange', () => resolve(), { once: true });
    setTimeout(resolve, WAIT_FOR_WORKER_MS);
  });
  await registration.update().catch(() => undefined);
  if (registration.installing || registration.waiting) await settled;
}

function wasJustTried(build: string): boolean {
  try {
    const [tried, at] = (sessionStorage.getItem(TRIED_KEY) ?? '').split(' ');
    return tried === build && Date.now() - Number(at) < TRY_AGAIN_AFTER_MS;
  } catch {
    return false;
  }
}

function reloadInto(build: string) {
  try {
    sessionStorage.setItem(TRIED_KEY, `${build} ${Date.now()}`);
  } catch {
    // Without a record there is no way to stop a circle, so leave it for the next opening.
    return;
  }
  window.location.reload();
}

/** Moves to the release if one is ready and nothing would be lost. */
function settleIn(moment: 'found' | 'hidden' | 'moved') {
  if (!readyBuild || wasJustTried(readyBuild)) return;
  if (moment === 'found' && touched && document.visibilityState === 'visible') return;
  if (isInTheMiddleOfSomething({ ignoreScroll: moment === 'moved' })) return;
  reloadInto(readyBuild);
}

async function look() {
  if (!BUILD_ID || Date.now() - lastCheck < CHECK_AT_MOST_EVERY_MS) return;
  lastCheck = Date.now();
  const build = await publishedBuild();
  if (!build || build === BUILD_ID || build === readyBuild) return;
  await bringIn();
  readyBuild = build;
  settleIn('found');
}

export type UpdateOutcome = 'latest' | 'updating' | 'offline';

/** For the button in Settings. They asked, so it does not wait for a quiet moment. */
export async function updateNow(): Promise<UpdateOutcome> {
  const build = await publishedBuild();
  if (!build) return 'offline';
  if (!BUILD_ID || build === BUILD_ID) return 'latest';
  await bringIn();
  reloadInto(build);
  return 'updating';
}

export function useAppUpdates() {
  const { pathname } = useLocation();
  useEffect(() => {
    settleIn('moved');
  }, [pathname]);

  useEffect(() => {
    const onTouch = () => {
      touched = true;
    };
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        settleIn('hidden');
        return;
      }
      // Coming back to the app is a fresh start, until it is touched.
      touched = false;
      // A release put off earlier gets another chance, and there may be a newer one by now.
      settleIn('found');
      void look();
    };
    const onOnline = () => void look();
    void look();
    const timer = setInterval(onOnline, CHECK_EVERY_MS);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('online', onOnline);
    window.addEventListener('pointerdown', onTouch, { passive: true });
    window.addEventListener('keydown', onTouch);
    // This page is up and running, so what only older releases needed can go.
    void navigator.serviceWorker?.ready.then((registration) => registration.active?.postMessage({ type: 'tidy', build: BUILD_ID }));
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('pointerdown', onTouch);
      window.removeEventListener('keydown', onTouch);
    };
  }, []);
}
