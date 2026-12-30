/* TheLampStand: service worker v8
 * v8: precache every page chunk listed by the build, so all pages open offline
 *     after a single visit; drop page chunks left over from older builds.
 * v7: precache core shell routes and assets on install; enhance offline fallback
 *     for standalone /app and feature routes; resilient error catching on fetch.
 * v6: refresh the cached offline shell on every successful navigation, not
 *     just at install (which only re-runs when this file's bytes change, so
 *     the shell an offline launch fell back to could be many deploys old).
 * v5: bump cache name to clear stale v4 entries and ensure fresh chunk manifest.
 * v4: bump cache name to clear stale v3 entries and force client update.
 * v3: bump cache name to clear stale v2 entries (old chunk hashes).
 * v2: adds cache-first strategy for hashed static assets.
 * Notification click handling from v1 is preserved unchanged.
 */

const CACHE_NAME = 'lampstand-shell-v8';
const PRECACHE_URLS = [
  '/',
  '/app',
  '/manifest.json',
  '/favicon.ico',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/images/wordmark-logo.png',
];

// Sets self.BUILD_ASSETS to the page chunks of this build.
try {
  importScripts('/precache-assets.js');
} catch {
  /* the shell still installs, and pages are cached as they are opened */
}
const BUILD_ASSETS = self.BUILD_ASSETS || [];
const isPageChunk = (path) => /^\/assets\/(?!.*\.worker-).+\.(?:js|css)$/.test(path);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(PRECACHE_URLS);
      // One failed chunk must not cost the reader the rest of the offline library.
      await Promise.allSettled(BUILD_ASSETS.map((path) => cache.add(path)));
      try {
        const res = await cache.match('/');
        if (res) {
          const html = await res.text();
          const matches = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.(?:js|css))"/g)];
          const assets = Array.from(new Set(matches.map((m) => m[1])));
          if (assets.length > 0) {
            await cache.addAll(assets).catch(() => {});
          }
        }
      } catch {
        /* best-effort asset precache */
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all([
      self.clients.claim(),
      caches.keys().then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      ),
    ])
  );
});

// A page of the older release may still be open when this worker takes over, and may still need its
// own chunks. They are removed when a page of this release says that it is up and running.
self.addEventListener('message', (event) => {
  if (event.data?.type !== 'tidy' || BUILD_ASSETS.length === 0) return;
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      if (event.data.build !== self.BUILD_ID) return;
      const current = new Set(BUILD_ASSETS);
      const stale = (await cache.keys()).filter((request) => {
        const { pathname } = new URL(request.url);
        return isPageChunk(pathname) && !current.has(pathname);
      });
      await Promise.all(stale.map((request) => cache.delete(request)));
    })
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Never intercept Supabase or Groq API traffic
  if (
    url.hostname.includes('supabase.co') ||
    url.hostname.includes('groq.com')
  ) {
    return;
  }

  // Cache-first for the books of the Bible: once opened, a book stays readable offline.
  if (url.origin === self.location.origin && /^\/(scripture|cross-references)\//.test(url.pathname)) {
    event.respondWith(
      caches.match(request, { ignoreVary: true }).then(
        (cached) =>
          cached ||
          fetch(request).then((res) => {
            // The SPA answers unknown paths with its HTML shell. Never keep that as Scripture.
            if (res.ok && (res.headers.get('content-type') || '').includes('json')) {
              const clone = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(request, clone)).catch(() => {});
            }
            return res;
          }).catch(() => Response.error())
      )
    );
    return;
  }

  // Cache-first for hashed /assets/ (immutable: the hash busts cache on deploy)
  if (url.pathname.startsWith('/assets/')) {
    // The hash is the identity of the file, so Vary is ignored: a server that
    // sends `Vary: Origin` would otherwise hide precached module scripts.
    event.respondWith(
      caches.match(request, { ignoreVary: true }).then(
        (cached) =>
          cached ||
          fetch(request).then((res) => {
            if (res.ok) {
              const clone = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(request, clone)).catch(() => {});
            }
            return res;
          }).catch(() => Response.error())
      )
    );
    return;
  }

  // Network-first for HTML navigation (ensures fresh SPA shell on each deploy).
  // Each successful navigation also refreshes the offline shell, so the copy an
  // offline launch falls back to tracks the current deploy.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            // Both copies are taken now: the body is spent once the page reads it.
            const clone = res.clone();
            const appClone = res.clone();
            event.waitUntil(
              caches.open(CACHE_NAME)
                .then((c) => Promise.all([c.put('/', clone), c.put('/app', appClone)]))
                .catch(() => {})
            );
          }
          return res;
        })
        .catch(() =>
          caches.match(request)
            .then((r) => r || caches.match('/app'))
            .then((r) => r || caches.match('/'))
            .then((r) => r ?? Response.error())
        )
    );
    return;
  }
});

// Notification click handler (v1, unchanged)
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || '/daily';
  event.waitUntil((async () => {
    const allClients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of allClients) {
      const url = new URL(client.url);
      if (url.pathname.startsWith('/') && 'focus' in client) {
        client.navigate(targetUrl);
        return client.focus();
      }
    }
    if (self.clients.openWindow) {
      return self.clients.openWindow(targetUrl);
    }
  })());
});
