# Architecture Node: Bible Reader

## File Locations
- Page: `src/pages/ReadPage.tsx`, with `src/components/BiblePicker.tsx` and `src/components/BibleSearchResults.tsx`
- Places, addresses, and search: `src/lib/reader.ts`
- Books and chapter counts: `src/data/bibleBooks.ts`
- Text: `public/scripture/`, opened by `loadBook()` in `src/lib/scripture.ts` (ADR-014)

## Addresses
- `/read`: opens the last chapter read, or John 1.
- `/read/<book>/<chapter>`: a chapter. `?verse=16-18` chooses verses and scrolls to them.
- Search also lives at `/read`. Its words and scope travel in history state, never in the address, because an address reaches the server on reload and as the referrer of every file the page loads. Back and reload keep the search.
- An address that leads nowhere opens the last chapter read.
- The page sits behind `ProfileGuard` like every other app page, so `docs/ROUTING_RULES.md` is unchanged.

## Search
- Runs on the device. The words searched for never leave it, which `tests/e2e/bible-reader.spec.ts` checks against every request.
- The first search opens all 73 books, about 1.5 MB compressed, eight at a time. The service worker keeps them, so the whole Bible then works offline.
- Every word must be present. A word finds its longer forms, not words that merely contain it. Quotation marks keep a phrase together. Verses with the words side by side come first.
- When a book cannot be opened, the page says that the search is not complete. Never hide that.
- Something typed that reads as a reference goes straight there, using the same parser as the companion.

## Storage
- `lampstand_reading_place` holds the book code and chapter. It is checked against `bibleBooks.ts` before use.
- Text size uses the existing `PracticePreferences.textSize`.

## Links into the reader
`ScriptureCard`, the fullscreen companion, the Saved library, and Continue Reading on Home all use `pathToReference()`. NABRE numbers some psalm verses one higher, so a linked verse can be off by one there.

## Regression Shields
`src/test/reader.test.ts` and `tests/e2e/bible-reader.spec.ts`.
