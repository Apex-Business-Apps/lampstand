# Open Loop: Offline Multilingual Scripture Packs

## Objective
Evaluate bundling Spanish (Reina-Valera / NVI) and French (Louis Segond) canonical scripture bundles into client memory.

## Status
Backlogged. Pending memory footprint assessment for low-end mobile devices.

## Update 2026-12-30
The footprint question is answered. A full Bible is 4.7 MB of JSON, loaded one book at a time by `src/lib/scripture.ts`. The same script and loader can serve another language. NVI is under copyright; use a public domain text. See `docs/FREE_IMPROVEMENTS_ROADMAP.md`.
