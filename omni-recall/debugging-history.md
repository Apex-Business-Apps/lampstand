# TheLampStand Root-Cause Debugging & Resolution History

## 1. Dead File References and Ghost Orchestrators
- **Symptom**: `docs/apex/` referenced 7 deleted orchestration files (`ConversationOrchestrator.ts`, `RetrievalOrchestrator.ts`, `CircuitBreaker.ts`, `SafetyGate.ts`, `AgentInterfaces.ts`, `GroqAdapter.ts`, `NullAdapter.ts`).
- **Root Cause**: Earlier refactoring consolidated modular classes into unified singletons in `src/lib/runtime/agentRuntime.ts` and `src/lib/adapters.ts`, leaving dead files and stale documentation.
- **Fix**: Deleted dead files, cleaned up unused imports, and aligned documentation with the single runtime architecture.
- **Regression Shield**: Typecheck and build pipelines verify 0 unresolved module imports across `src/`.

## 2. Duplicate State Machine in `GuidancePage.tsx`
- **Symptom**: `GuidancePage.tsx` maintained its own local `useState` agent variables (`isListening`, `isSpeaking`, `voiceGender`, `replay`), duplicating the global agent state machine.
- **Root Cause**: Guidance page was originally developed before `useAgentController()` was unified as the single source of truth.
- **Fix**: Refactored `GuidancePage.tsx` to consume `useAgentController()`, eliminating duplicate state machines and syncing audio controls.
- **Regression Shield**: `GuidancePage.test.tsx` validates agent interaction and audio toggle parity.

## 3. Disparate Context and Input Bounds
- **Symptom**: `MAX_CONTEXT_CHARS` was defined in multiple places with conflicting values (1800 chars vs 600 chars).
- **Root Cause**: `src/lib/agent/Grounding.ts` defined a local 1800-char cap while `src/lib/guidance/contextAssembler.ts` used 600 chars.
- **Fix**: Standardized `MAX_CONTEXT_CHARS = 600` exported from `contextAssembler.ts` and `MAX_AI_INPUT_CHARS = 1200` in `Grounding.ts`.
- **Regression Shield**: Unit tests in `src/test/` assert truncation bounds.

## 4. Aggressive AI-Filler Rejection Discarding Valid Grounded Responses
- **Symptom**: Minor filler phrases like "Let's reflect on this" caused `agentRuntime.ts` to discard entire valid AI responses and fallback to generic seed scripture.
- **Root Cause**: Whole-response rejection regex triggered on any single filler occurrence.
- **Fix**: Implemented `sanitizeAIFiller()` which strips only the offending sentence, falling back only if >50% of the message is gutted.
- **Regression Shield**: `src/test/runtime.test.ts` tests multi-sentence responses with and without filler words.

## 5. False Grounding Disclaimers on Canonical Abbreviated Citations
- **Symptom**: Citations like "Jn 3:16" or "Phil 4:6-7" were flagged as ungrounded because the citation regex only matched full book names.
- **Root Cause**: `HAS_SCRIPTURE_CITATION_RE` lacked common biblical book abbreviations and verse ranges.
- **Fix**: Added `hasScriptureCitation()` supporting 30+ canonical book abbreviations and dashed verse ranges.
- **Regression Shield**: `src/test/runtime.test.ts` validates abbreviations across OT and NT.

## 6. ReferenceError: useNavigate is not Defined on Landing Page (`MarketingPage.tsx`)
- **Symptom**: Visitors landing on `thelampstand.icu/` immediately saw the React ErrorBoundary ("Something went wrong"). Hard resets temporarily disguised the error when service workers or browser cache served older bundles or routed elsewhere.
- **Root Cause**: An icon import update in `src/pages/MarketingPage.tsx` accidentally replaced the line `import { Link, useNavigate } from "react-router-dom";` and `import React from "react";`.
- **Fix**: Restored `import React from "react";` and `import { Link, useNavigate } from "react-router-dom";`.
- **Regression Shield**: Added `src/pages/MarketingPage.test.tsx` which mounts `MarketingPage` within a React Router context and tests all navigation, hooks, and DOM nodes.

## 7. ESLint prefer-const Rule Violation in `Grounding.ts`
- **Symptom**: GitHub Actions CI lint check failed with exit code 1 due to `error 'cleaned' is never reassigned. Use 'const' instead prefer-const`.
- **Root Cause**: `let cleaned` was declared in `enforceGroundedAnswer` but never reassigned.
- **Fix**: Changed `let cleaned` to `const cleaned`.
- **Regression Shield**: `npm run lint` runs in pre-commit and CI verifying 0 warnings and 0 errors.

## 8. Playwright E2E Guidance Safety Strict-Mode Locator Ambiguity
- **Symptom**: Playwright E2E suite failed with strict-mode violation because `getByText('If there is immediate danger, contact emergency services now.')` resolved to two elements in the DOM.
- **Root Cause**: `useAgentController.ts` set `safetyMessage` state (rendered as a banner at the top of the form) while simultaneously populating `pastoralFraming` in the `result` reflection block with identical text.
- **Fix**: Removed redundant top banner message when setting the canonical reflection block result, and restored canonical placeholder `What is weighing on you today?` in `GuidancePage.tsx`.
- **Regression Shield**: `npm run test:e2e` runs in CI across all 6 test specs with 100% pass rate.

## 9. Android PWA Standalone ErrorBoundary Crash and Chunk Mismatch Loop
- **Symptom**: Android mobile users opening the installed PWA in standalone mode saw the ErrorBoundary ("Something went wrong", "An unexpected error occurred. Your data is safe.", [Try Again] [Return Home]), while desktop web worked normally. Pressing "Try Again" or "Return Home" reloaded `/app` and re-triggered the exact same boundary fallback in an unrecoverable loop.
- **Root Cause**: Two contributing factors: (1) When deployments update Vite chunk hashes on the CDN, installed Android PWAs or background service worker shells requesting lazy routes hit 404s for outdated chunk hashes. `isChunkLoadError` only tested 4 narrow string patterns, causing Chromium/Android dynamic import error signatures (such as `Failed to load module script`, `Failed to fetch`, or `ChunkLoadError`) to be treated as unrecoverable runtime crashes instead of triggering a manifest reload. (2) `handleStartGuest` in `MarketingPage.tsx` wrote a non-conformant profile object (`name` instead of `firstName`, `tone: "contemplative"` instead of valid `ToneStyle`, missing `onboardingComplete: true`), causing downstream type divergences.
- **Fix**: Created `lazyWithRetry.ts` to wrap code-split routes with automated single-reload recovery and service worker cache clearing; broadened `isChunkLoadError` to catch all browser module failure signatures; updated `ErrorBoundary.tsx` recovery actions to clear caches via `caches.delete` and reload cleanly; fixed `handleStartGuest` to create a valid, fully typed `UserProfile`; wrapped storage operations in `try/catch` guards; and bumped service worker cache version to `lampstand-shell-v5`.
- **Regression Shield**: Added `src/test/lazyWithRetry.test.ts` and `src/test/errorBoundary.test.tsx` testing module loading error identification, single-reload resilience, and cache clearing. 50 test files and 226 tests pass with 100% success rate.
- **Note**: This entry's fix did not touch `get()`/`set()` in `storage.ts`, so it left a second, independent root cause for the identical symptom text in place. See entry 10.

## 11. Unhandled TypeError: Cannot Read Properties of Undefined (reading 'reference') in Daily Light & Resonance Engine
- **Symptom**: On navigating to `/app` (HomePage), visitors on web/PWA immediately crashed into the React ErrorBoundary with the console stack trace `TypeError: Cannot read properties of undefined (reading 'reference')` in `dailyLight.ts` / `ResonanceEngine.ts` / `HomePage.tsx`.
- **Root Cause**: In `src/lib/dailyLight.ts` line 30, `template.passage.reference === cached.passage.reference` evaluated unguarded when `cached` in local storage was malformed or missing the `passage` property. In `src/lib/resonance/ResonanceEngine.ts` line 392, `scoreCandidate` accessed `c.passage.reference` without optional chaining. Furthermore, `HomePage.tsx`, `DailyLightPage.tsx`, `KidsPage.tsx`, `LectioPage.tsx`, and `JournalPage.tsx` rendered `passage.reference` and `passage.text` without defensive fallbacks.
- **Fix**: 
  1. Guarded `getDailyLight` and `getDailyLightWithHistory` to validate `cached?.passage?.reference` and fallback to valid seed passages.
  2. Guarded `rankCandidates` to filter out candidates missing `passage` or `passage.reference` and guarded `scoreCandidate` to safely compute novelty penalties without crashing.
  3. Added optional chaining (`?.`) with empty string fallbacks across all page components rendering Scripture passages.
  4. Updated Cloudflare Worker SPA CSP in `static-spa.ts` to allow `https://static.cloudflareinsights.com` in `script-src` and `connect-src`.
- **Regression Shield**: Added unit tests in `src/test/daily-light.test.ts` and `src/test/resonance.test.ts` validating corrupted local storage cache recovery and malformed candidate ranking resilience. All 51 test suites (259 tests) pass with exit code 0.

## 12. Production Security Audit High Severity libheif Vulnerability in Sharp
- **Symptom**: CI check `Security audit (block high/critical in production deps)` failed with exit code 1 on `npm audit --omit=dev --audit-level=high`.
- **Root Cause**: `sharp <0.35.4` contained high severity vulnerabilities in `libheif` (GHSA-g89c-p67h-r497 and GHSA-2jg2-4ch7-h545). The `package.json` overrides locked `sharp` to `^0.35.3`, resulting in `0.35.3` being resolved in production dependency tree via `@huggingface/transformers`.
- **Fix**: Updated `package.json` overrides to `"sharp": "^0.35.4"` and refreshed `package-lock.json` lockfile.
- **Regression Shield**: `npm audit --omit=dev --audit-level=high` passes with exit code 0 (0 high or critical vulnerabilities).

## 13. Installed Standalone PWA Fails to Open / Bounces to External Web Browser
- **Symptom**: When a user installed/downloaded the PWA and launched it from desktop/mobile, the standalone PWA did not open or start up properly; only the web browser worked.
- **Root Cause**:
  1. `public/manifest.json` omitted `"id": "/"` and `"scope": "/"`. Chromium scoped the installed PWA to `start_url` (`/app`), so any navigation to `/onboarding`, `/daily`, `/guidance`, or root `/` was treated as out-of-scope and ejected out of the standalone PWA window into the default web browser.
  2. `src/components/ProfileGuard.tsx` allowed `isStandaloneDisplayMode()` traffic through without calling `ensureGuestProfile()`. Consequently, clean PWA installs mounted `<HomePage />` (`/app`) with `profile === null`, triggering `HomePage` to call `navigate('/onboarding', { replace: true })`, which immediately escaped into the browser due to the narrow `/app` scope.
  3. `public/sw.js` precached only `'/'` during `install`, leaving the compiled JavaScript chunks and CSS uncached on first install. Offline or slow-network PWA launches resulted in blank screens.
- **Fix**:
  1. Explicitly declared `"id": "/"` and `"scope": "/"` in `public/manifest.json`.
  2. Updated `ProfileGuard.tsx` and `EntryPage.tsx` to invoke `ensureGuestProfile()` when `isStandaloneDisplayMode()` is detected, guaranteeing unauthenticated PWA installs enter guest mode directly with `onboardingComplete: true` and render the core App UI immediately.
  3. Upgraded `public/sw.js` to `lampstand-shell-v7` with `PRECACHE_URLS` (`/`, `/app`, `/manifest.json`, icons) and enhanced `scripts/inject-modulepreload.mjs` postbuild hook to inject the entry JS chunk and CSS directly into `dist/sw.js` precache and `dist/index.html` modulepreloads.
- **Regression Shield**: Added `tests/e2e/pwa-standalone-startup.spec.ts` asserting clean-install standalone startup into `/app` with guest profile initialization, zero bounce to `/onboarding`, and global manifest scope. All 53 Vitest suites (295 tests) and 22 Playwright E2E tests pass with exit code 0.

## 14. The Companion Gave Nearly the Same Answer to Everything
- **Symptom**: The owner called the Burning Bush agent "dumb". In a 22-message probe, 14 replies opened with the same paragraph. "My daughter is 14 and won't talk to me" was answered with Isaiah 14, and "I lost my job 5 months ago" was also misread as a reference.
- **Root Cause**: (1) `extractScriptureReference` read everyday words as book names. (2) Retrieval matched loose substrings, so most inputs fell to the same default passage. (3) The offline adapter used one fixed framing paragraph. (4) The cloud model was handed one passage chosen before it had read the message.
- **Fix**: Everyday-word guard in `agentIntents.ts`; concern topics and BM25 search with a relevance floor in `src/lib/agent/`; new turns for greetings, thanks, follow-ups, and open questions; the model now chooses among real passages by number, and the app prints the verse.
- **Regression Shield**: `src/test/agent-understanding.test.ts`.

## 15. The Cloud Model Misquoted Scripture
- **Symptom**: In a live test the model wrote Ephesians 4:4-6 from memory, in wording that is not in our text.
- **Root Cause**: Nothing checked quotations. `Prompts.ts` even told the model to put quoted Scripture on its own line.
- **Fix**: `src/lib/agent/quotations.ts` checks every quotation against the shipped text. True quotations stay, misremembered ones are replaced, loose ones lose their quotation marks, and unverifiable claims to be Scripture are removed.
- **Regression Shield**: "quotations are checked before anyone reads them" in `src/test/agent-understanding.test.ts`.

## 16. The Type Check Checked Nothing
- **Symptom**: `npm run typecheck` passed in CI while five type errors stood in the code.
- **Root Cause**: The root `tsconfig.json` has `"files": []` and project references. `tsc --noEmit` without `-p` or `-b` therefore checks zero files.
- **Fix**: The script now names both projects. The five errors were fixed. One was a real fault: adaptive questions read `spiritualSeason`, a field that does not exist, so the season was never used.
- **Regression Shield**: The script itself. If it ever finishes in under a second, suspect it.

## 17. Public Pages Downloaded the Whole Scripture Library
- **Symptom**: A first visit to `/` loaded 1,128 KB of script, most of it for the companion.
- **Root Cause**: Three separate paths: `App.tsx` imported `FloatingAgent` directly, `main.tsx` loaded the AI adapters before first render, and `scripts/inject-modulepreload.mjs` preloaded `HomePage` on every route.
- **Fix**: The companion and its adapters load together, only on companion pages. The preload lists `App` alone. `/` now loads 644 KB (uncompressed).
- **Regression Shield**: None automated. Measure `/` in a clean browser after changing any of the three.

## 18. Crisis Phrases That Slipped Through
- **Symptom**: An automated review asked about crisis wording. Its example was already caught, but a wider probe found 22 of 30 phrases treated as ordinary guidance, such as "I wish I could just die" and "I am planning to take my life".
- **Root Cause**: `CRISIS_PATTERNS` in `src/lib/safety.ts` had been tested only against the phrases it was written for.
- **Fix**: Patterns widened, with Scripture questions ("take my life and let it be", "Paul was ready to die for Christ") kept open.
- **Regression Shield**: Both lists in `src/test/crisis-and-privacy.test.ts`. Add to them whenever a new phrase is found.

## 19. Dragging: Two Faults Only a Real Pointer Shows
- **Symptom**: While building the movable companion, a quick mouse drag left the bush behind, and after a quick flick by touch the next tap did nothing.
- **Root Cause**: (1) Move events were heard on the bush, so a pointer that left it between two events was lost. (2) Chrome counted the flick as a scroll on a page that can scroll, and dropped the next tap to stop it.
- **Fix**: `src/hooks/useMovable.ts` listens on the window for the length of a drag, and claims `touchmove` once it is a drag.
- **Regression Shield**: `tests/e2e/movable-companion.spec.ts`, with a real mouse and real touch events. Component tests cannot see either fault.

## 20. Ragged App Icon on Samsung Home Screens
- **Symptom**: Owner screenshot from a Galaxy S25 Ultra: black bars and slices of a gold frame around the icon.
- **Root Cause**: `icon-512-maskable.png` was the framed icon shrunk onto a black square, with its transparent corners left in. A maskable icon is cut to the phone's own shape, which exposed the frame, the corners, and the bars. The iOS set carried the same frame.
- **Fix**: The same art without its frame, its dark background carried out to every edge.
- **Regression Shield**: `tests/e2e/app-icons.spec.ts`.

## 21. Recovery From an Old Release Erased the Offline Bible
- **Symptom**: Found by reading, not reported. When an open app asked for a page file that a new release had replaced, it deleted every cache before reloading, including all saved books of the Bible. Offline, it deleted the only copy of the app itself.
- **Root Cause**: `lazyWithRetry.ts` and `ErrorBoundary.tsx` were written when the caches held only code.
- **Fix**: `src/lib/pwa/appCode.ts` removes code only, and nothing without a connection.
- **Regression Shield**: "recovering from a broken release" in `src/test/app-updates.test.ts`.

## 22. The Robotic Voice
- **Symptom**: Owner report. Listen on Daily Light and Sermon Mode sounded robotic, while the companion sounded natural.
- **Root Cause**: Only the companion uses ElevenLabs. The two pages gave their whole text to `speechSynthesis` without choosing a voice, so the browser used its default. The companion's fallback did the same, at a lowered pitch. The button also claimed to be reading before any sound, and did nothing on a device without a voice.
- **Fix**: The readings are recorded once with an open voice and played as files (ADR-018). Where there is no recording, `src/lib/voice/deviceVoice.ts` chooses the most natural voice that runs on the device. The button shows reading only once sound is heard, and says so when no voice can be reached.
- **Regression Shield**: `src/test/recorded-readings.test.ts`, `src/test/device-voice.test.ts`, `tests/e2e/listening.spec.ts`.

## 23. Speech Marks Lost at the Edges of an Excerpt
- **Symptom**: Found while moving the library to one text. Jeremiah 29:11 printed only its second speech mark, some passages kept a mark that nothing opened, and Habakkuk 3:19 ended with a note to the musicians.
- **Root Cause**: `formatExcerpt()` saw only the verses it was given, so it could not know that a speech had begun before them. In the source, a new paragraph of the same speech opens with another mark.
- **Fix**: `src/lib/scripture.ts` follows speech from the start of the chapter.
- **Regression Shield**: "cutting an excerpt" and "carries no dash and no stray speech mark" in `src/test/scripture-library.test.ts`.

## 24. The Companion Said Nothing
- **Symptom**: Owner screen recording. The speaker button showed voice on, a reply arrived, and there was no sound. Turning the button off and on again read nothing.
- **Root Cause**: Voice output is off until someone agrees to it, in Settings or on the welcome screen. The speaker buttons started as "on" in their own state whatever was saved, so they claimed a voice that was not allowed to speak. Turning one on only flipped that state.
- **Fix**: The buttons show the saved choice (`isCompanionVoiceOn()` in `src/lib/voice.ts`). A tap turns voice output on, which is the same yes as Settings, and reads the latest reply. When it is off, the companion says so. Nothing is sent to ElevenLabs before the tap.
- **Regression Shield**: `src/test/voice.test.ts` and "the companion shows its voice is off" in `tests/e2e/listening.spec.ts`.

## 25. Grey Text on Gold
- **Symptom**: Same recording. Sermon Mode's reflections, chips, and tone switch could barely be read, and a white scrollbar crossed the page.
- **Root Cause**: `--secondary` was solid gold, but every use of `bg-secondary/..` treats it as a quiet dark surface. Grey text on it measured about 2 to 1, and the tone switch about 1 to 1. `no-scrollbar` was never defined.
- **Fix**: `--secondary` is a warm dark surface, with gold text still from `--sacred-gold`. The page declares `color-scheme: dark`, and the chips wrap on wide screens.
