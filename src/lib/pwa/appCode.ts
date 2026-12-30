/**
 * Removes the app's own stored code, so that a reload fetches it anew. The books of the Bible are
 * left alone: someone may have saved them for a place with no signal. Offline, nothing is removed,
 * because there would be nothing to replace it with.
 */
export async function forgetStoredCode(): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window) || navigator.onLine === false) return;
  try {
    for (const name of await caches.keys()) {
      const cache = await caches.open(name);
      for (const request of await cache.keys()) {
        if (!/^\/(scripture|cross-references)\//.test(new URL(request.url).pathname)) await cache.delete(request);
      }
    }
  } catch {
    /* a reload still helps without it */
  }
}
