# Current Repository Status

*As of: December 31, 2026*
*Active Branch: none. PRs 131 to 138 are merged and live (release `74f9fa9fba0d`).*
*Base: `main`*

## Operational Truth

- **Brand Standard**: `TheLampStand` unified across code, assets, UI copy, metadata, and `docs/`.
- **Header Branding**: `/images/wordmark-logo.png` (`h-8` desktop, `h-7` mobile) in `AppShell.tsx`.
- **Scripture Content**: 430 passages, 376 Daily Light entries, 400 sermons, 12 kids stories, and the full 73-book World English Bible. See `content-catalog.md`.
- **Bible Reader**: `/read` holds every book, with full search, verse saving and sharing, and a remembered place, and related verses. See `wiki/architecture_nodes/bible-reader.md`.
- **Listening**: Daily Light, Sermon Mode, and Kids Corner play recordings, with the device's own voice behind them (ADR-018). Every current reading is recorded: 376 Daily Light, 12 Kids Corner, and 1,337 sermon parts, in both voices.
- **Companion**: Reads the message, chooses among real passages, checks its own quotations, and holds a conversation online and offline. See `wiki/architecture_nodes/agent-runtime-pipeline.md`.
- **Burning Bush**: One free-standing WebGL bush (`src/lib/burningBush.ts`) on every surface, with a still frame for reduced motion and devices without WebGL. The floating one can be dragged anywhere or tucked to the nearer edge, and remembers both (`lampstand_companion_place`).
- **Seven-Day Light**: `src/lib/spiritLight.ts` (ADR-013).
- **Typography Rule**: Zero em-dashes and en-dashes. Enforced across `src/`, `public/sw.js`, `docs/`, `MISSION.md`, and `.github/`. Occurrences remaining in `omni-recall/` are citations of the rule itself. `.agents/` and `.jules/` hold third-party agent contracts and are outside this rule.
- **Local Storage**: `src/lib/storage.ts` is the single trusted read and write boundary (ADR-012). A getter never returns a shape it does not declare, and a write never throws through a render. `getPresenceScore()`/`incrementPresenceScore()` additionally guard the `score` field's type, since the boundary's object-level merge does not validate individual field types.
- **Scripture & Resonance Resilience**: Defensive null-guards on `dailyLight`, `ResonanceEngine`, `storage`, and all scripture-rendering pages.
- **Chunk Load Recovery**: `src/lib/lazyWithRetry.ts` (from PR #119) wraps every lazy route with automated single-reload recovery for rotated chunk hashes.
- **Service Worker**: `public/sw.js` v8. Precaches every page chunk on install, and keeps opened Scripture books.
- **Self-Updating**: Open and installed copies move to a new release by themselves (`src/lib/pwa/appUpdates.ts`, ADR-017).
- **Safety Gate**: Canonical crisis, injection, and abuse gates passing in Playwright E2E.
- **SEO & GEO**: Schema.org JSON-LD graph with 6 entity types, 16 sitemap URLs, and AI crawler permissions in `robots.txt`.

## Verification Status

| Gate | Command | Result |
|---|---|---|
| Lint | `npm run lint` | exit 0 |
| Types | `npm run typecheck` | exit 0, and it now checks both projects (debugging entry 16) |
| Unit | `npx vitest run` | 65 files, 556 tests passed |
| E2E | `npx playwright test` | 57 passed |
| Build | `npm run build` | exit 0, 79 assets listed for offline use |
| Local Worker | `npx wrangler dev`, seven pages walked | no page errors, no CSP reports, offline after one visit |
| Recordings | `npm run build && npm run recordings` | daily 376 of 376, kids 12 of 12, sermons 1337 of 1337 |
| Live release | `version.json`, a sample of 12 recordings, then a browser on thelampstand.icu | release served, recordings byte-identical, unknown recording 404, companion silent until asked then read by ElevenLabs, two days' sermons played from recordings |
| Live AI function | about 20 real messages through the app's own pipeline | replies specific to each message |

## Known Gaps (tracked, not silently carried)

- **Analytics beacon on the live site**: Cloudflare Web Analytics injects `static.cloudflareinsights.com` on every page. It is a dashboard setting, not code, and it contradicts the zero-telemetry promise. Owner decision needed.
- **Recordings are large and not confirmed on phones.** A build with recordings is about 623 MB in 3,724 files, nearly all of it audio, so the first deploy of a new set uploads for longer than usual. Each file was checked against its text by a speech recogniser. The owner confirmed on 2026-12-31 that the companion speaks on their phone. Recorded playback has not been confirmed on a real iPhone or Android phone.
- **CSP is report-only** on the live site, so it does not block anything yet.
- **Daily reminder** only fires while the app is open. Settings now says so. Real push is on the roadmap.
- The ErrorBoundary logs to console only, so a crash reported by screenshot cannot be diagnosed without reproducing it locally (PR #119 improved chunk-error detection breadth but did not add on-device diagnostics). `wiki/open_loops/error-boundary-local-diagnostics.md`.

## Checkpoint Rule

This file states what was verified on the branch it names, with the commands and counts that produced the numbers. Do not carry figures forward from an earlier checkpoint without re-running the gates.
