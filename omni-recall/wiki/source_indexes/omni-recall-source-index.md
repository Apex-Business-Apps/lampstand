# Omni-Recall Source Index

## Core Source Code Map

### Frontend Pages (`src/pages/`)
- `HomePage.tsx`: Main dashboard, streak status, daily light hero card, quick discipline action cards.
- `DailyLightPage.tsx`: Morning scripture reading, reflection, prayer, audio player, theme switcher.
- `ReadPage.tsx`: The Bible reader and search. See `wiki/architecture_nodes/bible-reader.md`.
- `GuidancePage.tsx`: Dedicated Burning Bush pastoral AI conversation surface with voice input and reflection block.
- `SermonPage.tsx`: Homiletic sermon generation and catalog with dynamic tone suffixes.
- `LectioPage.tsx`: 4-step Benedictine Lectio Divina flow.
- `ExamenPage.tsx`: 5-step Ignatian Daily Examen flow.
- `JournalPage.tsx`: Private spiritual journal in plain local storage on the device. It is not encrypted.
- `SavedPage.tsx`: Bookmarked scriptures and pastoral reflections.
- `MarketingPage.tsx`: Public landing page with candle reveal veil, wordmark header, brand anthem, and 1-click guest entry.
- `InstallPage.tsx`: PWA installation guide.
- `LegalPage.tsx`, `PrivacyPolicyPage.tsx`, `TermsPage.tsx`, `AcceptableUsePage.tsx`, `DisclaimerPage.tsx`, `CompanyPage.tsx`: Legal, privacy, and APEX entity pages.

### Agent & Runtime (`src/lib/`)
- `runtime/agentRuntime.ts`: Headless turn pipeline, circuit breaker, safety gates, and grounding validator.
- `agent/Grounding.ts`: Request guardrails, prompt templates, and zero-em-dash text sanitizer.
- `agent/Prompts.ts`: Burning Bush agent system prompts.
- `agent/concernTopics.ts`, `agent/passageIndex.ts`, `agent/quotations.ts`: what the person means, which passage fits, and whether a quotation is true.
- `runtime/agentIntents.ts`: intent and Scripture reference detection.
- `crossReferences.ts`: verses related to a verse.
- `shippedFiles.ts`: opens the JSON that ships with the app, once each.
- `../hooks/useMovable.ts`: dragging and arrow keys for the floating companion.
- `reader.ts`: places, addresses, and full Bible search.
- `scripture.ts`: opens any reference from `public/scripture/`.
- `rotation.ts`, `churchSeason.ts`, `dailyLight.ts`: which entry belongs to which day.
- `burningBush.ts`: the WebGL bush. `components/AgentPresence.tsx` is its only consumer.
- `spiritLight.ts`: the seven-day light and the list of pages outside the companion (ADR-013).
- `resonance/ResonanceEngine.ts`: 5-axis personalized recommendation math.
- `guidance/contextAssembler.ts`: Context window packager.
- `safety.ts`: Crisis, injection, and abuse pattern matcher.
- `voice.ts`: STT and TTS speech synthesis adapters.
- `voice/readings.ts`, `voice/readAloud.ts`: what is read aloud, the names of its recordings, and the player
- `voice/deviceVoice.ts`, `voice/spokenText.ts`: the best voice a device has, and text made ready to be spoken.
- `storage.ts`: The single trusted read and write boundary for every persisted record, plus atomic list mutations. See ADR-012.
- `pwa/standalone.ts`: The only implementation of installed-app detection. Do not re-implement it locally.
- `pwa/appUpdates.ts`, `pwa/appCode.ts`: self-updating, and recovery that spares the saved Bible (ADR-017).
- `notifications/dailyReminder.ts`: Service worker registration and the local daily reminder timer.

### Edge Worker (`src/workers/`)
- `static-spa.ts`: Cloudflare Worker static file server, CSP headers, and `/health` probe.

### Progressive Web App (`public/`)
- `manifest.json`: Installable manifest. `start_url` is `/app`, display `standalone`.
- `sw.js`: Client service worker. See `wiki/architecture_nodes/edge-worker-and-security.md`.

### Regression Shields (`src/test/`, `tests/e2e/`)
- `storage-corruption-boundary.test.ts`: every storage getter against nine corruption shapes (ADR-012).
- `pwa-corrupt-storage.spec.ts`: the real UI across five routes with each record key corrupted.
- `pwa-service-worker.test.ts`, `pwa-manifest.test.ts`, `pwa-registration.test.ts`, `pwa-standalone.test.ts`, `pwa-html-wiring.test.ts`: PWA wiring invariants.
- `agent-understanding.test.ts`: intents, topics, conversation, quotations, and the request size limit.
- `scripture-library.test.ts`: every new passage word for word against the source, rotation, and the church year.
- `spirit-light.test.ts`: the light day by day, the missed day, Gentle Mode, and consent.
- `crisis-and-privacy.test.ts`, `offline-library.spec.ts`: crisis wording, private defaults, and offline pages.
- `guidance-safety.spec.ts`: crisis guardrail against the live UI.

### Content & Build Scripts
- `src/data/year/`: 172 passages with their own writing. Edit the notes, then run `node scripts/build-year-passages.mjs`.
- `scripts/build-cross-references.mjs <cross_references.txt>`: rebuilds `public/cross-references/` from the OpenBible.info download.
- `scripts/build-scripture.mjs <usfm folder>`: rebuilds `public/scripture/` from the eBible.org download.
- `docs/FREE_IMPROVEMENTS_ROADMAP.md`: researched next steps with sources.
