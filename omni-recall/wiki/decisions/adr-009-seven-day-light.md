# ADR-009: The Seven-Day Light

## Status: Accepted

## Context
The owner asked for the background to grow brighter with each day in a row, to peak at a soft half-dark with an illuminated, pulsating center, and to return to the normal dark after one missed day: a metaphor for the fire in the spirit. The owner remembered an earlier version. No trace of one exists in this repository's history.

## Decision
1. Level is `(days - 1) / 6`, held between 0 and 1. Day one is exactly the dark that existed before.
2. `src/lib/spiritLight.ts` is the only writer of `--spirit`. `src/index.css` is the only place that decides how it looks.
3. The day is counted on opening any companion page, and again when an app left open overnight is looked at.
4. A missed day gives the ordinary dark with no message.
5. Gentle Mode, missing consent to local memory, and all public pages keep the light at zero. Reduced motion keeps the glow and stops the pulse.

## Consequences
Colors that sit on the background must read `--background`, `--card`, `--muted`, or `--border`, not a fixed dark, or they will look wrong on day seven. Check new screens at day one and day seven.
