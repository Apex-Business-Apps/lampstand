import fs from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BIBLE_BOOKS } from '@/data/bibleBooks';
import { relatedVerses } from '@/lib/crossReferences';
import { pathToReference } from '@/lib/reader';
import { openPassage } from '@/lib/scripture';

const readFile = (path: string) => fs.readFileSync(`public${path}`, 'utf8');
const read = (folder: string, code: string) => JSON.parse(readFile(`/${folder}/${code}.json`)) as string[][];
const one = (n: number) => ({ start: n, end: n });

beforeEach(() => vi.stubGlobal('fetch', vi.fn(async (path: string) => new Response(readFile(path)))));
afterEach(() => vi.unstubAllGlobals());

describe('the cross reference files', () => {
  it('point only at verses that exist, from chapters shaped like ours', () => {
    const files = fs.readdirSync('public/cross-references').map((f) => f.replace('.json', ''));
    expect(files).toHaveLength(66);
    const bible = Object.fromEntries(BIBLE_BOOKS.map((b) => [b.code, read('scripture', b.code)]));
    const lost: string[] = [];
    for (const code of files) {
      const chapters = read('cross-references', code);
      expect(chapters.map((c) => c.length), code).toEqual(bible[code].map((c) => c.length));
      for (const link of chapters.flat().flatMap((v) => v.split(' ').filter(Boolean))) {
        const [, to, chapter, start, end = start] = link.match(/^(\w{3})(\d+):(\d+)(?:-(\d+))?$/) ?? [];
        const verses = bible[to]?.[Number(chapter) - 1];
        if (!verses?.[Number(start) - 1] || Number(end) > verses.length || Number(end) < Number(start)) lost.push(`${code} ${link}`);
      }
    }
    expect(lost).toEqual([]);
  });
});

describe('related verses', () => {
  it('leads from John 3:16 to the love of God elsewhere, strongest first', async () => {
    const related = (await relatedVerses('JHN', 3, one(16)))!;
    expect(related.slice(0, 2)).toEqual(['Romans 5:8', '1 John 4:9-10']);
    for (const reference of related) {
      expect(pathToReference(reference), reference).not.toBeNull();
      expect(await openPassage(reference), reference).not.toBeNull();
    }
  });

  it('follows the words where this edition numbers them differently', async () => {
    // Daniel 3:25 elsewhere, the four men in the fire, is 3:92 here.
    expect((await openPassage('Daniel 3:92'))?.text).toContain('four men');
    expect(await relatedVerses('DAG', 3, one(92))).toContain('Isaiah 43:2');
    // The Song of the Three has no counterpart to link to.
    expect(await relatedVerses('DAG', 3, one(52))).toEqual([]);
    expect(await relatedVerses('ROM', 14, one(24))).toContain('Colossians 1:26-27');
  });

  it('has nothing to say for the seven books no list covers, and asks for no file', async () => {
    expect(await relatedVerses('TOB', 1, one(1))).toEqual([]);
    expect(fetch).not.toHaveBeenCalled();
  });

  it('gives each chosen verse its turn, without repeating or pointing back at them', async () => {
    const related = (await relatedVerses('PSA', 23, { start: 1, end: 6 }))!;
    expect(related).toHaveLength(12);
    expect(new Set(related).size).toBe(12);
    expect(related.some((r) => r.startsWith('Psalm 23:'))).toBe(false);
    const first = await Promise.all([1, 2, 3].map((v) => relatedVerses('PSA', 23, one(v))));
    for (const list of first) expect(related).toContain(list![0]);
  });

  it('tells "none" apart from "cannot be opened"', async () => {
    vi.resetModules();
    const fresh = await import('@/lib/crossReferences');
    vi.stubGlobal('fetch', vi.fn(async () => new Response('<!doctype html>', { status: 200 })));
    expect(await fresh.relatedVerses('GEN', 1, one(1))).toBeNull();
    vi.stubGlobal('fetch', vi.fn(async (path: string) => new Response(readFile(path))));
    expect(await fresh.relatedVerses('GEN', 1, one(1))).toContain('John 1:1-3');
  });
});
