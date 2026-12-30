# Architecture Node: Edge Worker and Security

## File Locations
- Static SPA Edge Worker: `src/workers/static-spa.ts`
- Cloudflare Configuration: `wrangler.json`, `wrangler.production.toml`
- Edge Functions: `supabase/functions/`
- Client Service Worker: `public/sw.js`

## Core Responsibilities

1. **SPA Routing**: Catches deep client routes (`/guidance`, `/daily`, `/sermon`, `/journal`, `/saved`, `/legal/*`) and serves `index.html` with `200 OK`.
2. **Strict Content Security Policy (CSP)**:
   - Scripts: `'self' 'unsafe-inline' 'wasm-unsafe-eval' https://*.supabase.co`
   - Styles: `'self' 'unsafe-inline' https://fonts.googleapis.com`
   - Fonts: `'self' https://fonts.gstatic.com data:`
   - Connections: `'self' https://*.supabase.co https://api.groq.com https://api.elevenlabs.io`
3. **Health Check Probes**: Dedicated `/health` endpoint returning JSON uptime status for uptime monitoring.
4. **Rate Limiting**: Enforces sliding window request caps to protect edge compute resources.

## Client Service Worker (`public/sw.js`, v8)

1. **Never intercepts provider traffic**: Supabase and Groq hostnames return early, so auth and AI calls are never served from cache.
2. **Cache-first for `/assets/`**: hashed filenames make these immutable, so a deploy busts the cache by name.
3. **Network-first for navigations**, falling back to the cached shell when the network fails.
4. **Shell freshness (v5)**: each successful navigation rewrites the cached `/` shell. `install` only re-runs when this file's bytes change, so before v5 the offline fallback was frozen at install time and could be many deploys old.
5. **Offline after one visit (v8)**: `install` precaches the shell, icons, wordmark, and every page chunk listed at build time by `scripts/inject-modulepreload.mjs` in `precache-assets.js`, which `sw.js` imports. CI requires `dist/sw.js` to equal `public/sw.js` byte for byte, so never write into it. Workers and the speech runtime are left out because of their size.
6. **Older chunks** are removed when a page of the current release sends `tidy`, not when the worker takes over, because a page of the older release may still need them.
7. **Scripture files**: `/scripture/*.json` is cache-first once opened. Only JSON is stored, so an HTML shell can never be saved as a book.

Invariants are asserted in `src/test/pwa-service-worker.test.ts`.
