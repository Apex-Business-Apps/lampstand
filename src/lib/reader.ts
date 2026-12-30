/** Finding a place in the Bible: from an address, from what someone typed, and by searching every verse. */
import { BIBLE_BOOKS, NEW_TESTAMENT, OLD_TESTAMENT, type BibleBook } from '@/data/bibleBooks';
import { extractScriptureReference } from '@/lib/runtime/agentIntents';
import { loadBook, parseReference } from '@/lib/scripture';
import { getReadingPlace } from '@/lib/storage';

export interface Place {
  book: BibleBook;
  chapter: number;
}

const slugOf = (book: BibleBook) => book.name.toLowerCase().replace(/\s+/g, '-');

/** "Psalm 23" for a chapter, though the book is called Psalms. */
export const placeLabel = ({ book, chapter }: Place) => `${book.code === 'PSA' ? 'Psalm' : book.name} ${chapter}`;

export function readerPath({ book, chapter }: Place, verses?: { start: number; end: number }): string {
  const range = verses && (verses.end > verses.start ? `${verses.start}-${verses.end}` : `${verses.start}`);
  return `/read/${slugOf(book)}/${chapter}${range ? `?verse=${range}` : ''}`;
}

function placeAt(book: BibleBook | undefined, chapter: number): Place | null {
  return book && Number.isInteger(chapter) && chapter >= 1 && chapter <= book.chapters ? { book, chapter } : null;
}

export function placeFromAddress(slug?: string, chapter?: string): Place | null {
  return placeAt(BIBLE_BOOKS.find((book) => slugOf(book) === slug?.toLowerCase()), Number(chapter ?? 1));
}

/** Where someone last read, or the first chapter of John. */
export function lastPlace(): Place {
  const { code, chapter } = getReadingPlace();
  return placeAt(BIBLE_BOOKS.find((book) => book.code === code), chapter) ?? { book: BIBLE_BOOKS.find((b) => b.code === 'JHN')!, chapter: 1 };
}

/** The reader's address for a reference such as "Psalm 23:1-4", or null when there is no such chapter. */
export function pathToReference(reference: string | undefined): string | null {
  const parsed = reference ? parseReference(reference) : null;
  const place = parsed && placeAt(BIBLE_BOOKS.find((book) => book.code === parsed.code), parsed.chapter);
  if (!place) return null;
  return readerPath(place, parsed.verseEnd ? { start: parsed.verseStart, end: parsed.verseEnd } : undefined);
}

/** Reads "jn 3:16" or "Psalm 23" as a place to go. Words to search for return null. */
export function pathFromQuery(query: string): string | null {
  const wanted = query.trim();
  if (!/^(?:[1-3]\s*)?[a-z. ]+\d{1,3}(?:\s*:\s*\d{1,3}(?:\s*-\s*\d{1,3})?)?$/i.test(wanted)) return null;
  return pathToReference(extractScriptureReference(wanted) ?? wanted);
}

/** Books whose name begins with what was typed: "ruth", "cor", "1 cor". */
export function booksNamed(query: string): BibleBook[] {
  const wanted = query.trim().toLowerCase();
  if (wanted.length < 3) return [];
  return BIBLE_BOOKS.filter((book) => {
    const name = book.name.toLowerCase();
    return name.startsWith(wanted) || name.replace(/^[1-3] /, '').startsWith(wanted);
  });
}

export function neighbors({ book, chapter }: Place): { previous: Place | null; next: Place | null } {
  const index = BIBLE_BOOKS.indexOf(book);
  const before = BIBLE_BOOKS[index - 1];
  const after = BIBLE_BOOKS[index + 1];
  return {
    previous: chapter > 1 ? { book, chapter: chapter - 1 } : before ? { book: before, chapter: before.chapters } : null,
    next: chapter < book.chapters ? { book, chapter: chapter + 1 } : after ? { book: after, chapter: 1 } : null,
  };
}

// ─── Search ──────────────────────────────────────────────────────────────────

export type SearchScope = 'all' | 'old' | 'new';

export interface SearchHit extends Place {
  verse: number;
  text: string;
}

export interface SearchOutcome {
  hits: SearchHit[];
  /** Books that could not be opened, so the person knows the search was not complete. */
  unopened: number;
}

const BOOKS_AT_ONCE = 8;
const SCOPES: Record<SearchScope, BibleBook[]> = { all: BIBLE_BOOKS, old: OLD_TESTAMENT, new: NEW_TESTAMENT };

/** Lowercase words with single spaces between, so punctuation and curly quotes never hide a match. */
const plain = (text: string) =>
  ` ${text
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[^\p{L}\d']+/gu, ' ')
    .replace(/(^| )'+|'+(?= |$)/g, '$1')
    .trim()} `;

const plainBooks = new WeakMap<string[][], string[][]>();

/** A whole book made plain. Kept while the book is, so only the first search pays for it. */
function plainBook(chapters: string[][]): string[][] {
  let made = plainBooks.get(chapters);
  if (!made) {
    made = chapters.map((verses) => verses.map(plain));
    plainBooks.set(chapters, made);
  }
  return made;
}

/** Words, and "phrases in quotation marks". */
export function searchTerms(query: string): string[] {
  const phrases: string[] = [];
  const rest = query.replace(/["\u201c]([^"\u201c\u201d]+)["\u201d]/g, (_, phrase: string) => {
    phrases.push(plain(phrase).trim());
    return ' ';
  });
  return [...phrases, ...plain(rest).trim().split(' ')].filter(Boolean);
}

/** Finds every verse that holds all the words. A word also finds its longer forms: "shepherd" finds "shepherds". */
export async function searchScripture(
  query: string,
  scope: SearchScope,
  onProgress: (share: number) => void = () => {},
): Promise<SearchOutcome> {
  const terms = searchTerms(query);
  if (terms.length === 0) return { hits: [], unopened: 0 };

  const books = SCOPES[scope];
  const found: SearchHit[][] = books.map(() => []);
  let unopened = 0;
  let next = 0;
  let done = 0;
  const worker = async () => {
    while (next < books.length) {
      const index = next;
      next += 1;
      const book = books[index];
      const chapters = await loadBook(book.code);
      if (!chapters) unopened += 1;
      if (chapters) {
        plainBook(chapters).forEach((verses, c) =>
          verses.forEach((words, v) => {
            if (terms.every((term) => words.includes(` ${term}`))) {
              found[index].push({ book, chapter: c + 1, verse: v + 1, text: chapters[c][v] });
            }
          }),
        );
      }
      done += 1;
      onProgress(done / books.length);
    }
  };
  await Promise.all(Array.from({ length: BOOKS_AT_ONCE }, worker));

  // Verses with the words side by side, as they were typed, come first. Otherwise the Bible's own order.
  const hits = found.flat();
  const together = ` ${terms.join(' ')}`;
  const isTogether = (hit: SearchHit) => plain(hit.text).includes(together);
  return { hits: terms.length > 1 ? [...hits.filter(isTogether), ...hits.filter((h) => !isTogether(h))] : hits, unopened };
}

/** Splits a verse so that the words searched for can be marked. */
export function markTerms(text: string, terms: string[]): Array<{ text: string; isMatch: boolean }> {
  const words = terms.flatMap((term) => term.split(' '));
  return text
    .split(/([\p{L}\d'\u2019]+)/u)
    .filter(Boolean)
    .map((part) => ({ text: part, isMatch: words.some((word) => plain(part).startsWith(` ${word}`)) }));
}
