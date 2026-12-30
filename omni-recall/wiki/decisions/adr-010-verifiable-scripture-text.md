# ADR-010: Verifiable Scripture Text

## Status: Accepted

## Context
Existing passages were typed by hand from NABRE and ESV. A partial check on 2026-12-29 found wording errors, one passage under the wrong translation label, and six references held twice in different wording. In a live test the cloud model also misquoted Scripture.

## Decision
1. The whole World English Bible, Catholic edition, ships in `public/scripture/`, one JSON file per book, loaded only when needed.
2. New library passages are generated from those files. A test compares every word.
3. A lookup outside the library opens the shipped text. If the verse does not exist, the app says so.
4. Generated replies pass through `verifyQuotations()`.

## Consequences
On 2026-12-30 the owner chose to move the 258 older NABRE and ESV entries to WEB as well, which ended the licence question. About 110 lines in our own writing quoted the old wording and were corrected. Job 13:15 changes in sense ("I have no hope. Nevertheless, I will maintain my ways before him"), so its sermon was rewritten. Passages that people saved earlier keep the wording and label they were saved with.
