# Correction: The type check checked nothing

## Date: 2026-12-30
## Status: Resolved

`npm run typecheck` ran `tsc --noEmit` against a root `tsconfig.json` with `"files": []`, so it passed without opening a single source file. Five errors had gathered behind it, one of them a real fault in adaptive questions. The script now runs `tsconfig.app.json` and `tsconfig.node.json` by name.

## What to remember
A gate that has never failed has not been tested. Earlier records that say "typecheck exit 0" prove nothing about types.
