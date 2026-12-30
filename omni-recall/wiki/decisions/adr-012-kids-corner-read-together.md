# ADR-012: Kids Corner Is Read Together

## Status: Accepted

## Context
The Privacy Policy set 13 and over. Kids Corner spoke to young children on a page that also carried the AI companion, a microphone, sign-in, and links to every other part of the app.

## Decision
1. Everything except Kids Corner is for ages 13 and over. The Privacy Policy, the Terms, the sign-in page, and Settings say so.
2. Kids Corner is for a parent or guardian to read with a child, and the page says that too.
3. `AppShell enclosed` gives it one way out and nothing else. `hasCompanion()` keeps the companion away.

## Consequences
Never add an input, a link, anything that records a child, or generated text to Kids Corner. The story can be listened to since 2026-12-30: a file that is the same for everyone, which takes nothing from anyone. If it is ever meant for children on their own, that needs legal review first.
