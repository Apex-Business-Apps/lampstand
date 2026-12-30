# ADR-011: Open Code, Protected Brand

## Status: Accepted

## Context
Three statements disagreed: "Open Source on GitHub" on the home page, "proprietary software" on the Company and Legal pages, and no licence in the public repository, which by default allows no reuse.

## Decision
1. Code: GNU AGPL version 3 only. `LICENSE` holds the official text and is never edited.
2. Name, logo, artwork, sound, and written reflections: all rights reserved, listed by path in `NOTICE.md`.
3. Contributions of code come in under the same licence.

## Consequences
A new folder of art or writing must be added to `NOTICE.md`. New dependencies must be compatible with AGPL-3.0. New copy about licensing must agree with `NOTICE.md`; a test looks for the old claims.
