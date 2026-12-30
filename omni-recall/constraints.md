# TheLampStand System Constraints & Invariants

## 1. Product & Business Invariants
- **NEVER** introduce subscription paywalls, Stripe, ads, in-app purchases, or paid features.
- **NEVER** collect personal identifying information (PII), track user location, or send analytics telemetry.
- **NEVER** show a streak, or anything that depends on one, unless `profile.showStreak === true`.
- **NEVER** add an input, a link, anything that records a child, or generated text to Kids Corner (ADR-016).
- **NEVER** introduce runtime dependencies outside vetted, essential open-source packages in `package.json`.
- **NEVER** use em-dashes (—) or en-dashes (–) anywhere in UI copy, data libraries, or source text. Enforce natural commas, colons, or clean sentences.
- **NEVER** composite, fragment, or invent alternate logo icons: use exclusively `/images/wordmark-logo.png` for header branding.

## 2. Technical Performance Limits
- `MAX_AI_INPUT_CHARS = 1200`: User input normalization truncates at 1,200 characters in `src/lib/agent/Grounding.ts`.
- `MAX_CONTEXT_CHARS = 600`: Local guidance context assembly truncates at 600 characters in `src/lib/guidance/contextAssembler.ts`.
- `topK`: The agent pipeline requests 5 candidates (`getRetrievalAdapter().search({ query, topK: 5 })` in `src/lib/runtime/agentRuntime.ts`). The local retrieval adapter in `src/lib/adapters.ts` defaults to 3 when a caller omits it, and returns only candidates scoring above zero. There is no clamp: the requested value is the bound.
- `Local Storage Capacity`: Saved passages capped at 200 records, journal entries at 500 records, safety events at 100 records in `src/lib/storage.ts`.

## 3. Local Storage Invariants (ADR-012)
- **Single Boundary**: `src/lib/storage.ts` owns the only read and write path for persisted records. No module touches `localStorage` for these keys directly.
- **Never Return an Undeclared Shape**: A getter must never hand a caller a persisted `null`, a value whose shape drifted from its declared default, or a partial legacy record. Callers dereference these results directly.
- **Writes Never Throw**: A full or disabled store degrades to in-memory behaviour. `getPresenceScore()` writes during render, so a throwing `setItem` takes the whole app down.
- **Unsaved Work Is Marked**: A screen that holds something only in memory carries `data-in-progress` while it does, or a self-update can wipe it (ADR-017).
- **Coverage Is Mandatory**: Every getter with a non-null default appears in the corruption matrix in `src/test/storage-corruption-boundary.test.ts`.

## 4. Security & Safety Gates
- **Quotation Check**: No cloud reply is shown until `verifyQuotations()` has checked it. Never bypass it for a new generated field.
- **Prompt Injection Detection**: `checkInputSafety()` in `src/lib/safety.ts` evaluates all incoming user prompts.
- **Guardrail Interceptors**: `getRequestGuardrail()` in `src/lib/agent/Grounding.ts` prevents fabricated scriptures and intercepts self-harm, domestic violence, medical diagnosis, and legal advice requests.
- **Private Words Stay Out of Addresses**: Never put what a person typed (searches, prayers, concerns) in a URL. It leaks through reloads, referrers, and logs. Use history state.
- **Circuit Breaker**: `shouldCircuitBreak()` fails closed to safe resting passage when consecutive safety violations occur.
- **Content Security Policy**: `src/workers/static-spa.ts` sends a CSP in report-only mode (observed live 2026-12-29), allowlisting Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`), Supabase, and Groq.

## 5. Architectural Layer Stack (`docs/LAYER_STACK.md`)
- `z-[500]`: Fullscreen modals and consent dialogs.
- `z-[200]`: Hero text, headers, and below-fold interactive sections.
- `z-[150]`: Lampstand glowing canvas layer.
- `z-[100]`: Candle reveal canvas veil mask.
- `z-10` / `z-0`: Background cross silhouette and sacred texture layers.

## 6. Scripture Text Invariants (ADR-014)
- **New Scripture comes from the source files**, through `scripts/build-year-passages.mjs`. Never type a verse by hand or accept one from a model.
- **One entry per reference** in `CONTENT_PASSAGES` and `DAILY_LIGHT_LIBRARY`.
- **Altered wording must not be labelled** World English Bible.
- **Only public domain Scripture.** ESV text may not be used with text to speech or AI at all, and NABRE needs permission past 5,000 words in print or sound (publishers' pages, read 2026-12-30).
- **A quotation in our own writing must match the text on the page.** A test checks this for the sermons.

## 7. Adding a Page
A new route must be added in three places, or it opens in development and returns 404 when loaded directly: `src/App.tsx`, `KNOWN_SPA_ROUTES` in `src/workers/static-spa.ts` (production), and `KNOWN_SPA_ROUTES` in `functions/_middleware.ts` (Cloudflare Pages previews). Add it to the route list in `src/test/cloudflare-hardening.test.ts` as well.

## 8. App Icons
- **Icons that phones reshape are full-bleed**: every `maskable` icon, everything in `public/icons/ios/`, and the Play Store icon must be opaque and dark to all four edges, with no frame, bars, or transparent corners, and with the art well inside. Samsung enlarges maskable icons by about a fifth (measured from an S25 Ultra photo), so in those the art is drawn at 74%, against 90% in the iOS and Play Store set, whose master is `public/icons/ios/Icon-1024.png`. `tests/e2e/app-icons.spec.ts` checks this.
- The gold-framed art (`source-icon.png`, `icon-192.png`, `icon-512.png`) is only for places that show it uncut, such as desktop.
- When an icon changes, raise the `?v=` in `public/manifest.json` and `index.html`, or installed phones keep the cached one.

## 9. Reading Aloud (ADR-018)
- **What is heard is what is on the page.** A recording is named after its words by `src/lib/voice/readings.ts`. After editing a reading, record it again, or the device's own voice reads it.
- **Recordings stay out of the code branches.** They live on the `recordings` branch, which holds nothing else and is never merged. `scripts/recordings.lock.json` names the exact commit that a deploy uses.
- **Never use a browser voice that sends words to a server.** `chooseVoice()` allows only voices with `localService`.
- **A speaker button shows the saved choice**, never a state of its own. The companion stays silent, and sends nothing to ElevenLabs, until someone turns voice output on.

## 10. Colour
- `secondary` is a dark surface behind text. Gold text uses `sacred-gold`. Text on any surface needs at least 4.5 to 1 contrast.
