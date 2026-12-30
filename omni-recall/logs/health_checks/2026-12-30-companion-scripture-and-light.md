# Health Check: Companion, Scripture, burning bush, and seven-day light

## Date: 2026-12-30
## Branch: `claude/amazing-keller-d8jnge`

| Gate | Result |
|---|---|
| Lint | exit 0 |
| Types (both projects) | exit 0 |
| Unit | 59 files, 431 tests passed |
| E2E | 28 passed |
| Build | exit 0 |
| Local Worker walk | no page errors, no CSP reports, pages open offline after one visit |

## Seen, not only tested
- The bush and the light at days 1, 4, and 7 on a phone width, and day 7 on a desktop width, in Chromium with software rendering. Not yet seen on a physical phone.
- Live AI replies to about 20 messages through the app's own pipeline.

## Live site (production, before this branch)
- 20 routes opened: all 200, no page errors, no failed requests to our own host.
- The Cloudflare Web Analytics beacon loads on every page.
- Opening the Journal contacts `huggingface.co`. This branch stops that until dictation is tapped.
- Script on `/`: 1,128 KB on the previous build, 644 KB on this branch, both measured locally and uncompressed.
