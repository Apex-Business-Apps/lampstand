# TheLampStand Architectural & Product Decisions

## ADR-001: Zero-Cost and Zero-Telemetry Mission Lock
- **Decision**: TheLampStand remains completely free forever, with 0 ads, 0 paid tiers, 0 monetization features, and 0 PII tracking.
- **Rationale**: Spiritual tools must never exploit user vulnerability, monetize religious reflection, or extract behavioral surveillance data.
- **Status**: Non-negotiable core constraint.

## ADR-002: Local-First Deterministic Fallbacks
- **Decision**: Every feature in TheLampStand (Daily Light, Guidance, Sermon Mode, Examen, Lectio, Journal) must function completely offline with high-quality bundled content.
- **Rationale**: Network unavailability, edge API outages, or remote rate limits must never prevent a user from receiving steady, scripture-grounded pastoral care.
- **Status**: Implemented across `adapters.ts`, `contentLibrary.ts`, `seed.ts`, `sermonLibrary.ts`.

## ADR-003: Single Unified State Machine for Agent Surfaces
- **Decision**: All UI surfaces that interact with the Burning Bush Agent (`FloatingAgent`, `FullscreenAgent`, `GuidancePage`) must consume the canonical `useAgentController()` hook. Independent `useState` state machines are strictly prohibited.
- **Rationale**: Eliminates state desynchronization bugs between mini, fullscreen, and dedicated page views, and guarantees consistent audio, speech, and safety state.
- **Status**: Fully reconciled in Execution Contract v2.

## ADR-004: Standardized Input and Context Bounds
- **Decision**: Define exactly one input cap (`MAX_AI_INPUT_CHARS = 1200`) and one assembled context cap (`MAX_CONTEXT_CHARS = 600`) across the entire repository.
- **Rationale**: Prevents prompt flooding, bounds edge worker compute/token consumption, and eliminates conflicting constant definitions across modules.
- **Status**: Enforced in `Grounding.ts` and `contextAssembler.ts`.

## ADR-005: Targeted Clause-Level AI Filler Sanitization
- **Decision**: Rather than nuking the entire AI response when a single filler phrase ("Let's", "Of course") appears, strip only the sentence containing the filler phrase, preserving the rest of the response and its valid citations unless >50% of the message is gutted.
- **Rationale**: Avoids falsely discarding rich, well-cited responses over trivial provider filler words while maintaining zero-filler standards.
- **Status**: Implemented via `sanitizeAIFiller()` in `agentRuntime.ts`.

## ADR-006: Abbreviation-Tolerant Citation Grounding
- **Decision**: `ensureRuntimeGrounding()` utilizes `hasScriptureCitation()` to recognize standard biblical book abbreviations (e.g. `Jn 3:16`, `Phil 4:6-7`) and verse ranges.
- **Rationale**: Prevents correctly-cited LLM responses from being erroneously tagged with the "TheLampStand cannot verify this" disclaimer due to trivial formatting variations.
- **Status**: Implemented in `agentRuntime.ts`.

## ADR-007: Generative Engine Optimization (GEO) & Authority Schema Architecture
- **Decision**: Provide structured Schema.org JSON-LD `@graph` entities (`WebSite`, `Organization`, `WebApplication`, `FAQPage`, `HowTo`, `BreadcrumbList`), explicit crawler allowlists in `robots.txt` for AI search bots (Google-Extended, GPTBot, PerplexityBot, ClaudeBot, OAI-SearchBot, Applebot-Extended), answer-first semantic content structures on landing pages, and an internal backlink discipline.
- **Rationale**: Ensures top-tier visibility and accurate quotation in Google AI Overviews, Perplexity, ChatGPT Search, and traditional search engines without compromising privacy or adding third-party tracking scripts.
- **Status**: Enforced across `index.html`, `MarketingPage.tsx`, `robots.txt`, and `sitemap.xml`.

## ADR-008: Canonical Crisis Safety Pipeline and Clean Dependency Security
- **Decision**: All crisis, sensitive counseling, and self-harm interventions are handled canonically by `Grounding.ts` (`getRequestGuardrail()`) at the entrance of the agent pipeline, rendering pastoral reflection with emergency contact notices and Scripture comfort. Redundant classification regexes in legacy modules are eliminated.
- **Rationale**: Avoids ambiguous classification conflicts between generic abuse gates and specialized pastoral crisis intervention; verified via Playwright E2E tests against the real UI.
- **Status**: Implemented in `Grounding.ts`, `safety.ts`, and `tests/e2e/guidance-safety.spec.ts`.

## ADR-009: Responsive Desktop Sanctuary, 1-Click Web Guest Experience, and PWA Distribution Hooks
- **Decision**: Elevate `AppShell` with a responsive side-rail navigation and expanded reading surface (`max-w-4xl`) on desktop viewports (≥768px). Provide an instant 1-click web guest mode on `MarketingPage` to eliminate browser onboarding friction. Register PWA quick action shortcuts in `manifest.json` and lock-screen `MediaSession` metadata during audio playback.
- **Rationale**: Closes key market gaps against venture-backed competitors by providing a world-class desktop reading experience, zero-friction web discovery, and native distribution hooks while preserving 100% sovereign privacy.
- **Status**: Implemented in `AppShell.tsx`, `MarketingPage.tsx`, `manifest.json`, and `voice.ts`.

## ADR-010: Brand Unification, Wordmark Asset Standard, and Strict Zero Em-Dash Typography
- **Decision**: Unify brand casing globally to `TheLampStand` and enforce exclusive use of `/images/wordmark-logo.png` in place of composite flame icons. Enforce zero em-dashes (`—`) or en-dashes (`–`) across all user-facing copy, code comments, and documentation.
- **Rationale**: Elevates visual authority, eliminates fragmented logo presentation, and creates clean, humanized typography.
- **Status**: Enforced across `AppShell.tsx`, `HomePage.tsx`, `Grounding.ts`, `README.md`, and `omni-recall/`.

## ADR-011: Expanded Canonical Scripture Catalog & Multi-Theme Grounding
- **Decision**: Expand bundled offline scripture catalog to 100+ canonical passages, 60+ Daily Light reflections, and 35+ homiletic sermons, covering a broader array of pastoral themes (`purpose`, `gratitude`, `burnout`, `betrayal`, `waiting`, `strength`).
- **Rationale**: Dramatically enhances response intelligence, variety, and depth across all app modes while retaining zero-network local offline capability.
- **Status**: Implemented in `contentLibrary.ts`, `sermonLibrary.ts`, and `DailyLightPage.tsx`.

## ADR-012: Trusted Local Storage Boundary
- **Decision**: `src/lib/storage.ts` owns exactly one read boundary and one write boundary for every persisted record. A getter never returns a value that is not the shape it declares: a persisted `null` or a value whose shape drifted from the declared default resolves to that default, and a partial legacy record is completed from it. Writes are best effort and never throw through a React render.
- **Rationale**: `localStorage` is untrusted input. It outlives app versions and schema changes, survives interrupted writes, and is shared with anything else on the origin. Consumers dereference the getters directly, so one value of the wrong shape crashed the entire tree into the ErrorBoundary on installed PWAs. Hardening individual call sites twice did not remove the class of bug.
- **Status**: Implemented in `storage.ts`, shielded by `src/test/storage-corruption-boundary.test.ts` and `tests/e2e/pwa-corrupt-storage.spec.ts`.
- **Node**: `wiki/decisions/adr-008-trusted-local-storage-boundary.md` (the directory carries its own numbering, see `wiki/decisions/README.md`).

## ADR-013: The Seven-Day Light
- **Decision**: The companion's background warms with each consecutive day, from the ordinary dark on day one to a soft half-dark with a pulsing center on day seven. A missed day returns it to the ordinary dark, silently. One number, `--spirit`, set by `src/lib/spiritLight.ts`, drives the whole look in `src/index.css`.
- **Rationale**: Requested by the owner as a metaphor for the fire in the spirit. `MISSION.md` says streaks are strictly opt-in. Since 2026-12-30 the light and the counter are off until someone says yes, asked once by a quiet card on Home the first time they come back (`StreakInvitation.tsx`), or in Settings. The days are counted meanwhile, so a yes lights the room at its true level. There is no loss message, and nothing is counted without consent to local memory.
- **Status**: Implemented, shielded by `src/test/spirit-light.test.ts`.
- **Node**: `wiki/decisions/adr-009-seven-day-light.md`.

## ADR-014: Verifiable Scripture Text
- **Decision**: All Scripture, in the library and in verse lookups, uses the World English Bible, Catholic edition, shipped whole in `public/scripture/` and built by script from the public domain source. Quotations in generated replies are checked against shipped text before display.
- **Rationale**: Entries typed by hand contained wording errors and references held twice in different wording. The public domain text can be shipped whole, checked by machine, and read offline, with no licence limit and no service to pay for.
- **Status**: Implemented, shielded by `src/test/scripture-library.test.ts` and `src/test/agent-understanding.test.ts`.
- **Node**: `wiki/decisions/adr-010-verifiable-scripture-text.md`.

## ADR-015: Open Code, Protected Brand
- **Decision**: The code is AGPL-3.0-only. The name, logo, artwork, sound, and written reflections are all rights reserved. `NOTICE.md` draws the line, and every page that speaks of licensing agrees with it.
- **Rationale**: Chosen by the owner on 2026-12-30. The home page said open source, the Company page said proprietary, and the public repository had no licence. The AGPL keeps changed versions that others run open as well, which suits a gift to the community. Code already released under it cannot be taken back.
- **Status**: Implemented, shielded by `src/test/licence.test.ts`. The wording has not been reviewed by a lawyer.
- **Node**: `wiki/decisions/adr-011-open-code-protected-brand.md`.

## ADR-016: Kids Corner Is Read Together
- **Decision**: TheLampStand is for ages 13 and over. Kids Corner is for a grown-up to read with a child. It is an enclosed page: no companion, navigation, sign-in, links, or anywhere to type.
- **Rationale**: The policy said 13 and over while the page spoke to children and offered them an AI companion with a microphone. The page now keeps the policy true.
- **Status**: Implemented, shielded by `tests/e2e/promises.spec.ts`. Age rules differ by country, and the wording has not been reviewed by a lawyer.
- **Node**: `wiki/decisions/adr-012-kids-corner-read-together.md`.

## ADR-017: The App Updates Itself, and Never Interrupts
- **Decision**: Every build publishes its id at `/version.json`. An open app compares it on opening, on coming back, when the connection returns, and every half hour. When a release is out, the service worker fetches it, and the page reloads only before it is touched, while it is out of sight, or on the way to another page.
- **Rationale**: Requested by the owner. Installed apps stay alive for days on phones, and nothing told them to move on.
- **Icons**: No site can change an installed icon by itself. The phone or browser decides. We change the icon address, serve the manifest uncached, and say so in Settings.
- **Status**: Implemented, shielded by `src/test/app-updates.test.ts` and `tests/e2e/app-updates.spec.ts`. Proven once with two real builds and a real service worker: under two seconds from check to new release.
- **Node**: `wiki/decisions/adr-013-self-updating-app.md`.

## ADR-018: Readings Are Recorded Once and Served as Files
- **Decision**: Daily Light, Sermon Mode, and Kids Corner are read from recordings made once with Kokoro-82M, an open synthetic voice (Michael and Heart, chosen by the owner). Each recording is named after the exact words it holds. The voice on the device reads whatever has no recording.
- **Rationale**: The owner asked for a natural voice everywhere at no cost. The best voice on a phone differs from phone to phone. These texts never change between listeners, so no service needs to be called when someone listens.
- **Status**: Implemented, shielded by `src/test/recorded-readings.test.ts`, `src/test/device-voice.test.ts`, and `tests/e2e/listening.spec.ts`.
- **Node**: `wiki/decisions/adr-014-recorded-readings.md`.
