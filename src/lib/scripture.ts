/**
 * Opens any passage from the World English Bible (Catholic edition, 73 books, public domain)
 * that ships with the app under /scripture. Books load one at a time, only when asked for.
 *
 * This is why the companion never has to recall a verse: it looks the verse up.
 * Rebuild the files with scripts/build-scripture.mjs.
 */
import type { ScripturePassage } from '@/types';
import { BIBLE_BOOKS } from '@/data/bibleBooks';
import { openShippedList } from '@/lib/shippedFiles';

const BOOK_CODES: Record<string, string> = {
  ...Object.fromEntries(BIBLE_BOOKS.map((book) => [book.name, book.code])),
  Psalm: 'PSA',
  'Song of Songs': 'SNG',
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

/** A note for the musicians at the very end of Habakkuk, which is no part of the prayer. */
const MUSICIANS_NOTE = / For the music director, on my stringed instruments\.$/;

/** Two or three words that begin a sentence the excerpt does not finish. */
const LEFT_HANGING = /([.!?]\u201d?) [^.!?\u201d]{1,15}[,;:]$/;

/** "...," says the LORD. After words like these, an opening mark at the next verse is a new beginning. */
const SPEAKER_NAMED = /\u201d [\w ,]{1,40}[.,:;]$/;

/**
 * Follows speech from verse to verse, counting how deep it goes. An opening mark that only begins a
 * new paragraph of the same speech is dropped, and so is a closing mark that nothing opened.
 */
function followSpeech(verses: string[], start: { depth: number; previous?: string }) {
  let { depth, previous = '' } = start;
  let shallowest = depth;
  const kept = verses.map((verse) => {
    const isSameSpeech = depth > 0 && !SPEAKER_NAMED.test(previous);
    previous = verse;
    let text = '';
    for (const char of isSameSpeech ? verse.replace(/^\u201c[\u2018\u201c]*/, '') : verse) {
      if (char === '\u201c') depth += 1;
      if (char === '\u201d') {
        if (depth === 0) continue;
        depth -= 1;
        shallowest = Math.min(shallowest, depth);
      }
      text += char;
    }
    return text;
  });
  return { text: kept.join(' ').trim(), depth, shallowest };
}

/** True when one speech fills the text from its first mark to its last. */
function isOneSpeech(text: string): boolean {
  let depth = 0;
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '\u201c') depth += 1;
    if (text[i] === '\u201d') depth -= 1;
    if (depth === 0) return i === text.length - 1 && i > 0;
  }
  return false;
}

/**
 * Joins verses the way the rest of the library prints them: straight quotes around the passage,
 * single quotes for speech inside it. Speech that begins before the excerpt or runs on past it is
 * opened and closed at the edges, an excerpt that is all one speech needs no marks of its own, and
 * a comma left hanging at the end is dropped. The house style has no dashes, so a comma stands in
 * for one. The words themselves are never touched.
 */
export function formatExcerpt(verses: string[], before: string[] = []): string {
  const { depth: depthBefore } = followSpeech(before, { depth: 0 });
  const { text, depth, shallowest } = followSpeech(verses, { depth: depthBefore, previous: before.at(-1) });
  // Speech that surrounds the whole excerpt is left unmarked. Only what opens or closes inside it shows.
  const opened = '\u201c'.repeat(depthBefore - shallowest);
  const closed = '\u201d'.repeat(depth - shallowest);
  let body = `${opened}${text.replace(MUSICIANS_NOTE, '').replace(LEFT_HANGING, '$1').replace(/[,;:]$/, '')}${closed}`;
  while (isOneSpeech(body)) body = body.slice(1, -1).trim();
  body = body
    .replace(/^\u2018(?!.*\u2019\s*$)/, '')
    .replace(/^([^\u2018]*[.!?\u201d])\u2019$/, '$1')
    .replace(/\u201c/g, '\u2018')
    .replace(/\u201d/g, '\u2019')
    .replace(/\s*[\u2013\u2014]\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[,;:]$/, '')
    .replace(/^\u2018?[a-z]/, (start) => start.toUpperCase());
  return `"${body}"`;
}

export function buildPassage(parsed: ParsedReference, chapters: string[][], maxVerses = MAX_VERSES): ScripturePassage | null {
  const chapter = chapters[parsed.chapter - 1];
  if (!chapter || parsed.verseStart < 1) return null;
  const lastWanted = parsed.verseEnd ?? chapter.length;
  if (parsed.verseStart > chapter.length || (parsed.verseEnd ?? 0) > chapter.length) return null;
  const verseEnd = Math.min(lastWanted, parsed.verseStart + maxVerses - 1);
  const verses = chapter.slice(parsed.verseStart - 1, verseEnd).filter(Boolean);
  const before = chapter.slice(0, parsed.verseStart - 1).filter(Boolean);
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
    text: formatExcerpt(verses, before),
    translation: 'WEB',
    reference,
  };
}

/** Every chapter of a book as lists of verses, or null when it cannot be opened right now. */
export const loadBook = (code: string): Promise<string[][] | null> => openShippedList<string[]>(`/scripture/${code}.json`);

/** The passage exactly as printed, or null when it does not exist or cannot be opened right now. */
export async function openPassage(reference: string): Promise<ScripturePassage | null> {
  const parsed = parseReference(reference);
  if (!parsed) return null;
  const chapters = await loadBook(parsed.code);
  return chapters ? buildPassage(parsed, chapters) : null;
}
