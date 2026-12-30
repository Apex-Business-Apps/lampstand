/**
 * Opens any passage from the World English Bible (Catholic edition, 73 books, public domain)
 * that ships with the app under /scripture. Books load one at a time, only when asked for.
 *
 * This is why the companion never has to recall a verse: it looks the verse up.
 * Rebuild the files with scripts/build-scripture.mjs.
 */
import type { ScripturePassage } from '@/types';

const BOOK_CODES: Record<string, string> = {
  Genesis: 'GEN', Exodus: 'EXO', Leviticus: 'LEV', Numbers: 'NUM', Deuteronomy: 'DEU', Joshua: 'JOS', Judges: 'JDG',
  Ruth: 'RUT', '1 Samuel': '1SA', '2 Samuel': '2SA', '1 Kings': '1KI', '2 Kings': '2KI', '1 Chronicles': '1CH',
  '2 Chronicles': '2CH', Ezra: 'EZR', Nehemiah: 'NEH', Tobit: 'TOB', Judith: 'JDT', Esther: 'ESG', '1 Maccabees': '1MA',
  '2 Maccabees': '2MA', Job: 'JOB', Psalm: 'PSA', Psalms: 'PSA', Proverbs: 'PRO', Ecclesiastes: 'ECC',
  'Song of Solomon': 'SNG', 'Song of Songs': 'SNG', Wisdom: 'WIS', Sirach: 'SIR', Isaiah: 'ISA', Jeremiah: 'JER',
  Lamentations: 'LAM', Baruch: 'BAR', Ezekiel: 'EZK', Daniel: 'DAG', Hosea: 'HOS', Joel: 'JOL', Amos: 'AMO',
  Obadiah: 'OBA', Jonah: 'JON', Micah: 'MIC', Nahum: 'NAM', Habakkuk: 'HAB', Zephaniah: 'ZEP', Haggai: 'HAG',
  Zechariah: 'ZEC', Malachi: 'MAL', Matthew: 'MAT', Mark: 'MRK', Luke: 'LUK', John: 'JHN', Acts: 'ACT', Romans: 'ROM',
  '1 Corinthians': '1CO', '2 Corinthians': '2CO', Galatians: 'GAL', Ephesians: 'EPH', Philippians: 'PHP',
  Colossians: 'COL', '1 Thessalonians': '1TH', '2 Thessalonians': '2TH', '1 Timothy': '1TI', '2 Timothy': '2TI',
  Titus: 'TIT', Philemon: 'PHM', Hebrews: 'HEB', James: 'JAS', '1 Peter': '1PE', '2 Peter': '2PE', '1 John': '1JN',
  '2 John': '2JN', '3 John': '3JN', Jude: 'JUD', Revelation: 'REV',
};

/** The most verses one card can hold and still be read. */
const MAX_VERSES = 10;

export interface ParsedReference {
  book: string;
  code: string;
  chapter: number;
  verseStart: number;
  /** Undefined when only a chapter was named. */
  verseEnd?: number;
}

export function parseReference(reference: string): ParsedReference | null {
  const match = reference.trim().match(/^(.+?)\s+(\d{1,3})(?::(\d{1,3})(?:-(\d{1,3}))?)?$/);
  if (!match) return null;
  const [, rawBook, chapter, start, end] = match;
  const book = Object.keys(BOOK_CODES).find((name) => name.toLowerCase() === rawBook.toLowerCase());
  if (!book) return null;
  const verseStart = start ? Number(start) : 1;
  return {
    book,
    code: BOOK_CODES[book],
    chapter: Number(chapter),
    verseStart,
    verseEnd: start ? Math.max(verseStart, Number(end ?? start)) : undefined,
  };
}

/**
 * Joins verses the way the rest of the library prints them: straight quotes around the passage,
 * single quotes for speech inside it. Quotation marks that begin or end outside the excerpt are
 * tidied, as is a comma left hanging at the end. The words themselves are never touched.
 */
export function formatExcerpt(verses: string[]): string {
  let depth = 0;
  let body = '';
  for (const char of verses.join(' ')) {
    if (char === '\u201c') depth += 1;
    if (char === '\u201d') {
      if (depth === 0) continue;
      depth -= 1;
    }
    body += char;
  }
  // Speech still open at the end is closed there, unless the whole excerpt is that speech.
  if (depth > 0) body = body.startsWith('\u201c') ? body.slice(1) : `${body.trim()}\u201d`;
  body = body
    .replace(/^\u2018(?!.*\u2019\s*$)/, '')
    .replace(/[\u201c]/g, '\u2018')
    .replace(/[\u201d]/g, '\u2019')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[,;:]$/, '');
  return `"${body}"`;
}

export function buildPassage(parsed: ParsedReference, chapters: string[][]): ScripturePassage | null {
  const chapter = chapters[parsed.chapter - 1];
  if (!chapter || parsed.verseStart < 1) return null;
  const lastWanted = parsed.verseEnd ?? chapter.length;
  if (parsed.verseStart > chapter.length || (parsed.verseEnd ?? 0) > chapter.length) return null;
  const verseEnd = Math.min(lastWanted, parsed.verseStart + MAX_VERSES - 1);
  const verses = chapter.slice(parsed.verseStart - 1, verseEnd).filter(Boolean);
  if (verses.length === 0) return null;

  const range = verseEnd > parsed.verseStart ? `${parsed.verseStart}-${verseEnd}` : `${parsed.verseStart}`;
  const label = parsed.book === 'Psalms' ? 'Psalm' : parsed.book;
  const reference = `${label} ${parsed.chapter}:${range}`;
  return {
    id: `web-${reference.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    book: parsed.book === 'Psalm' ? 'Psalms' : parsed.book,
    chapter: parsed.chapter,
    verseStart: parsed.verseStart,
    verseEnd,
    text: formatExcerpt(verses),
    translation: 'WEB',
    reference,
  };
}

const books = new Map<string, Promise<string[][] | null>>();

function loadBook(code: string): Promise<string[][] | null> {
  let book = books.get(code);
  if (!book) {
    book = fetch(`/scripture/${code}.json`)
      .then((res) => (res.ok ? (res.json() as Promise<string[][]>) : null))
      .then((chapters) => (Array.isArray(chapters) ? chapters : null))
      .catch(() => null);
    books.set(code, book);
    // A failed load is forgotten, so the next ask tries again once the connection is back.
    void book.then((chapters) => {
      if (!chapters) books.delete(code);
    });
  }
  return book;
}

/** The passage exactly as printed, or null when it does not exist or cannot be opened right now. */
export async function openPassage(reference: string): Promise<ScripturePassage | null> {
  const parsed = parseReference(reference);
  if (!parsed) return null;
  const chapters = await loadBook(parsed.code);
  return chapters ? buildPassage(parsed, chapters) : null;
}
