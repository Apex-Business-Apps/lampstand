# Correction: The companion did not listen, and could misquote

## Date: 2026-12-30
## Status: Resolved

## Symptom
Owner report: "change the Burning Bush agent because right now it is dumb." In a 22-message probe, 14 replies opened with the same paragraph, and "My daughter is 14 and won't talk to me" was answered with Isaiah 14. In a live test, the cloud model quoted Ephesians 4:4-6 in wording that is not in the shipped text.

## Root Cause
See `debugging-history.md` entries 14 and 15. In short: everyday words were read as book names, retrieval fell back to one default, the offline reply was one fixed paragraph, the model was given a passage chosen before it read the message, and no quotation was ever checked.

## Fix
`src/lib/runtime/agentIntents.ts`, `src/lib/runtime/agentRuntime.ts`, `src/lib/adapters.ts`, `src/lib/groq.ts`, `src/lib/agent/` (`concernTopics.ts`, `passageIndex.ts`, `quotations.ts`, `Prompts.ts`), `src/lib/scripture.ts`.

## Regression Shield
`src/test/agent-understanding.test.ts`. It was written alongside the fix and was not run against the previous implementation.

## Standing Rule
The model chooses a passage by number. The app prints the verse. Every quotation is checked. Promoted to `constraints.md` sections 4 and 6 and ADR-014.
