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
The app carries two registers of English: NABRE or ESV for the older entries and WEB for the new. Moving everything to one text would also end the licence question, and is the owner's decision.
