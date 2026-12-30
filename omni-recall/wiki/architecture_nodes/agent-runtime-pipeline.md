# Architecture Node: Agent Runtime Pipeline

## File Locations
- Canonical Controller: `src/hooks/useAgentController.ts`
- Runtime Execution: `src/lib/runtime/agentRuntime.ts`
- Grounding & Guardrails: `src/lib/agent/Grounding.ts`
- Safety & Crisis Gates: `src/lib/safety.ts`
- Adapters: `src/lib/adapters.ts`, `src/lib/groq.ts`
- Intent reading: `src/lib/runtime/agentIntents.ts`
- Concern topics, passage search, quotation check: `src/lib/agent/concernTopics.ts`, `passageIndex.ts`, `quotations.ts`
- Any verse, exactly: `src/lib/scripture.ts` over `public/scripture/`

## Pipeline Flow

1. **Input Normalization**:
   - `normalizeUserInput(rawInput)`: Strips extraneous whitespace and enforces `MAX_AI_INPUT_CHARS = 1200`.
2. **Circuit Breaker**:
   - `shouldCircuitBreak()`: If ≥5 safety events occurred in the past 5 minutes, fails closed to `SAFE_FALLBACK_RESPONSE`.
3. **Safety & Crisis Gate**:
   - `checkInputSafety(input)`: Evaluates for crisis, prompt injection, abuse, and out-of-scope topics.
   - For crisis topics (self-harm, suicide), returns empathetic pastoral emergency response with 988 lifeline notice and safe comforting Scripture (Psalm 46:10).
4. **Grounding Interceptor**:
   - `getRequestGuardrail(input)`: Intercepts fabricated Scripture requests ("invent a Bible verse") and redirects medical/legal questions.
5. **Intent, Retrieval & Resonance Scoring**:
   - `detectAgentIntent()` separates greetings, thanks, "who are you", follow-ups, Bible questions, prayer, study, and personal concerns. Greetings, thanks, and "who are you" are answered locally and spend no AI request.
   - `matchConcernTopic()` hears the kind of trouble. `searchPassages()` (BM25) finds passages and marks each one relevant or not. A poor match is never presented as an answer.
   - `ResonanceEngine.rankCandidates()` may reorder passages within a matched topic, never override relevance.
6. **Local Context Assembly**:
   - `assembleGuidanceContext()`: Injects daily light theme, recent journal excerpts, and saved passages (capped at `MAX_CONTEXT_CHARS = 600`, requiring user privacy consent).
7. **Synthesis & Sanitization**:
   - `GroqAIAdapter` offers the model up to four real passages and accepts only a number back. The app prints the verse. Zero means none fits, and the reply shows no verse card (`GuidanceResult.hidePassage`).
   - `verifyQuotations()` checks every quotation in the reply before it is shown.
   - `LocalAIAdapter` composes from the topic opening, the notes written for that passage, and the topic questions. When a question is beyond it, it says so.
   - `sanitizeAIFiller()` strips generic filler sentences. `ensureRuntimeGrounding()` verifies the citation.

## Bounds
- The edge function rejects anything over 8,000 characters. `groq.ts` stays under 7,800 by trimming passage excerpts first and the oldest history next.
- The Groq free tier lists 100 requests a day for each GPT-OSS model across the whole app (https://console.groq.com/docs/rate-limits, read 2026-12-29). The offline path is therefore a main path, not an emergency one.
