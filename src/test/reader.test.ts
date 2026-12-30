import fs from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BIBLE_BOOKS, NEW_TESTAMENT, OLD_TESTAMENT } from '@/data/bibleBooks';
import {
  booksNamed, lastPlace, markTerms, neighbors, pathFromQuery, pathToReference, placeFromAddress, placeLabel, readerPath, searchScripture, searchTerms,
} from '@/lib/reader';
import { CONTENT_PASSAGES } from '@/data/contentLibrary';
import { saveReadingPlace } from '@/lib/storage';

const readFile = (path: string) => fs.readFileSync(`public${path}`, 'utf8');
const refs = async (query: string, scope: 'all' | 'old' | 'new' = 'all') =>
  (await searchScripture(query, scope)).hits.map((h) => `${placeLabel(h)}:${h.verse}`);

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal('fetch', vi.fn(async (path: string) => new Response(readFile(path))));
});
afterEach(() => vi.unstubAllGlobals());

describe('the books', () => {
  it('lists 73 books with the true number of chapters', () => {
    expect([OLD_TESTAMENT.length, NEW_TESTAMENT.length]).toEqual([46, 27]);
    for (const book of BIBLE_BOOKS) {
      expect(JSON.parse(readFile(`/scripture/${book.code}.json`)), book.name).toHaveLength(book.chapters);
    }
  });

  it('gives every chapter an address that leads back to it', () => {
    for (const book of BIBLE_BOOKS) {
      for (let chapter = 1; chapter <= book.chapters; chapter += 1) {
        const [, , slug, number] = readerPath({ book, chapter }).split('/');
        expect(placeFromAddress(slug, number)).toEqual({ book, chapter });
      }
    }
  });

  it('walks from Genesis to Revelation without a gap', () => {
    let place = placeFromAddress('genesis', '1')!;
    let steps = 1;
    for (let next = neighbors(place).next; next; next = neighbors(place).next) {
      expect(neighbors(next).previous).toEqual(place);
      place = next;
      steps += 1;
    }
    expect(placeLabel(place)).toBe('Revelation 22');
    expect(steps).toBe(BIBLE_BOOKS.reduce((sum, b) => sum + b.chapters, 0));
  });
});

describe('finding a place', () => {
  it.each([
    ['John 3:16', '/read/john/3?verse=16'],
    ['jn 3:16', '/read/john/3?verse=16'],
    ['psalm 23', '/read/psalms/23'],
    ['1 cor 13:4-7', '/read/1-corinthians/13?verse=4-7'],
    ['Song of Solomon 2', '/read/song-of-solomon/2'],
    ['Sirach 6:14-16', '/read/sirach/6?verse=14-16'],
  ])('goes straight to "%s"', (query, path) => expect(pathFromQuery(query)).toBe(path));

  it.each(['shepherd', 'forty days', 'John 99', '12', 'faith hope love', '7 loaves'])('searches for "%s" instead', (query) => {
    expect(pathFromQuery(query)).toBeNull();
  });

  it('refuses addresses that lead nowhere', () => {
    for (const [slug, chapter] of [['john', '22'], ['john', '0'], ['john', 'x'], ['hezekiah', '1'], ['john', '1.5']]) {
      expect(placeFromAddress(slug, chapter)).toBeNull();
    }
  });

  it('remembers the last chapter, and falls back to John 1', () => {
    expect(placeLabel(lastPlace())).toBe('John 1');
    saveReadingPlace({ code: 'PSA', chapter: 23 });
    expect(placeLabel(lastPlace())).toBe('Psalm 23');
    saveReadingPlace({ code: 'PSA', chapter: 900 });
    expect(placeLabel(lastPlace())).toBe('John 1');
  });

  it('opens every passage in the library in its own chapter', () => {
    for (const passage of CONTENT_PASSAGES) expect(pathToReference(passage.reference), passage.reference).not.toBeNull();
  });

  it('offers a book by its name', () => {
    expect(booksNamed('ruth').map((b) => b.name)).toEqual(['Ruth']);
    expect(booksNamed('cor').map((b) => b.name)).toEqual(['1 Corinthians', '2 Corinthians']);
    expect(booksNamed('jo')).toEqual([]);
  });
});

describe('searching', () => {
  it('finds verses that hold every word, with longer forms and in Bible order', async () => {
    expect(await refs('Jesus wept')).toContain('John 11:35');
    expect(await refs('valley shadow death')).toContain('Psalm 23:4');
    const shepherds = await refs('shepherd');
    expect(shepherds[0]).toMatch(/^Genesis/);
    expect(shepherds).toContain('Luke 2:8');
  });

  it('puts words found side by side first', async () => {
    const { hits } = await searchScripture('living water', 'all');
    expect(hits[0].text.toLowerCase()).toContain('living water');
    expect(hits.length).toBeGreaterThan(hits.filter((h) => /living water/i.test(h.text)).length);
  });

  it('keeps a phrase in quotation marks together', async () => {
    for (const { text } of (await searchScripture('"living water"', 'all')).hits) expect(text).toMatch(/living\W+water/i);
  });

  it('matches whole beginnings of words, not their middles', async () => {
    const { hits } = await searchScripture('ark', 'new');
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.some((h) => h.text.includes('darkness') && !/\bark/i.test(h.text))).toBe(false);
  });

  it('hears a word at the edge of a quotation, and apostrophes typed either way', async () => {
    expect(await refs('let there be light')).toContain('Genesis 1:3');
    expect(await refs("don't be afraid")).toEqual(await refs('don\u2019t be afraid'));
  });

  it('keeps to the chosen testament', async () => {
    expect((await searchScripture('light', 'new')).hits.every((h) => NEW_TESTAMENT.includes(h.book))).toBe(true);
    expect((await searchScripture('light', 'old')).hits.every((h) => OLD_TESTAMENT.includes(h.book))).toBe(true);
  });

  it('finds nothing for nothing', async () => {
    expect(await searchScripture('  ?! ', 'all')).toEqual({ hits: [], unopened: 0 });
    expect(await refs('zzyzx')).toEqual([]);
  });

  it('says how many books it could not open, and tries them again next time', async () => {
    vi.resetModules();
    const fresh = await import('@/lib/reader');
    vi.stubGlobal('fetch', vi.fn(async (path: string) => {
      if (path.includes('JHN')) throw new TypeError('offline');
      // What the server sends for a missing page is not a book.
      return new Response(path.includes('MRK') ? '<!doctype html>' : readFile(path));
    }));
    expect((await fresh.searchScripture('beloved', 'new')).unopened).toBe(2);
    vi.stubGlobal('fetch', vi.fn(async (path: string) => new Response(readFile(path))));
    expect((await fresh.searchScripture('beloved', 'new')).unopened).toBe(0);
  });

  it('marks the words that were searched for and leaves the verse whole', () => {
    const text = 'The LORD is my shepherd; I shall lack nothing.';
    const parts = markTerms(text, searchTerms('shepherd lord'));
    expect(parts.map((p) => p.text).join('')).toBe(text);
    expect(parts.filter((p) => p.isMatch).map((p) => p.text)).toEqual(['LORD', 'shepherd']);
  });
});
