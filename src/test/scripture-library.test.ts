import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { YEAR_PASSAGES } from '@/data/year';
import { YEAR_NOTES } from '@/data/year/notes';
import { CONTENT_PASSAGES, DAILY_LIGHT_LIBRARY } from '@/data/contentLibrary';
import { buildPassage, parseReference } from '@/lib/scripture';
import { SEASONAL_REFERENCES, easterSunday, getSeasonalReference } from '@/lib/churchSeason';
import { getDailyLight } from '@/lib/dailyLight';
import { recordSignal } from '@/lib/resonance/ResonanceEngine';
import { resetAllData } from '@/lib/storage';
import { KIDS_STORIES, KIDS_STORY_COUNT } from '@/data/kidsStories';
import { inRotation } from '@/lib/rotation';

const readBook = (code: string) => JSON.parse(fs.readFileSync(`public/scripture/${code}.json`, 'utf8')) as string[][];

describe('the year library', () => {
  it('prints every passage exactly as the source has it', () => {
    expect(YEAR_PASSAGES).toHaveLength(YEAR_NOTES.length);
    for (const passage of YEAR_PASSAGES) {
      const parsed = parseReference(passage.reference)!;
      expect(buildPassage(parsed, readBook(parsed.code)), passage.reference).toEqual(passage);
      // Punctuation around speech may be tidied. The words may not change.
      const words = (text: string) => text.replace(/["\u2018\u2019\u201c\u201d]/g, '').replace(/[,;:]$/, '');
      const source = readBook(parsed.code)[parsed.chapter - 1].slice(passage.verseStart - 1, passage.verseEnd).join(' ');
      expect(words(passage.text)).toBe(words(source));
    }
  });

  it('gives each passage its own writing, with no dashes', () => {
    for (const field of ['reference', 'title', 'daily', 'reflection', 'relevance', 'prayer'] as const) {
      expect(new Set(YEAR_NOTES.map((n) => n[field])).size, field).toBe(YEAR_NOTES.length);
    }
    expect(JSON.stringify([YEAR_NOTES, YEAR_PASSAGES])).not.toMatch(/[\u2012-\u2015]/);
  });

  it('holds each reference once', () => {
    for (const list of [CONTENT_PASSAGES.map((p) => p.reference), DAILY_LIGHT_LIBRARY.map((d) => d.passage.reference)]) {
      expect(new Set(list).size).toBe(list.length);
    }
  });
});

describe('Scripture files', () => {
  it('ships all 73 books without leftover markup', () => {
    const files = fs.readdirSync('public/scripture');
    expect(files).toHaveLength(73);
    for (const file of files) expect(fs.readFileSync(`public/scripture/${file}`, 'utf8'), file).not.toMatch(/\\\\[a-z]|strong=|\|/);
  });

  it('refuses verses that do not exist', () => {
    const john = readBook('JHN');
    expect(buildPassage(parseReference('John 3:99')!, john)).toBeNull();
    expect(buildPassage(parseReference('John 40')!, john)).toBeNull();
    expect(parseReference('Hezekiah 3:1')).toBeNull();
  });
});

describe('daily rotation', () => {
  const readingsFor = (days: number, setUp: () => void = () => {}) => {
    const seen: string[] = [];
    for (let i = 0; i < days; i += 1) {
      resetAllData();
      setUp();
      const date = new Date(2027, 0, 1 + i);
      if (!getSeasonalReference(date)) seen.push(getDailyLight(date).passage.reference);
    }
    return seen;
  };

  it('does not repeat an ordinary day within a year', () => {
    const seen = readingsFor(365);
    expect(new Set(seen).size).toBe(seen.length);
  });

  it('does not repeat a personal choice within a month', () => {
    const passage = CONTENT_PASSAGES[0];
    const seen = readingsFor(30, () => recordSignal({ signal: 'saved', passage, theme: 'peace' }));
    expect(new Set(seen).size).toBe(seen.length);
  });

  it('opens a different sermon each day for more than a year', () => {
    const seen = Array.from({ length: CONTENT_PASSAGES.length }, (_, i) => inRotation(CONTENT_PASSAGES, new Date(2027, 0, 1 + i))[0]);
    expect(new Set(seen).size).toBe(CONTENT_PASSAGES.length);
  });

  it('gives every kids story its passage', () => {
    expect(KIDS_STORIES).toHaveLength(KIDS_STORY_COUNT);
    expect(JSON.stringify(KIDS_STORIES)).not.toMatch(/[\u2012-\u2015]/);
  });

  it('keeps the great days of the church year', () => {
    expect([2025, 2026, 2027, 2038].map((y) => easterSunday(y).toDateString())).toEqual([
      'Sun Apr 20 2025', 'Sun Apr 05 2026', 'Sun Mar 28 2027', 'Sun Apr 25 2038',
    ]);
    const on = (y: number, m: number, d: number) => { resetAllData(); return getDailyLight(new Date(y, m - 1, d)).passage.reference; };
    expect(on(2027, 12, 25)).toBe('Luke 2:10-14');
    expect(on(2027, 3, 28)).toBe('Matthew 28:5-6');
    expect(on(2027, 3, 26)).toBe('Isaiah 53:4-6');
    expect(on(2027, 5, 16)).toBe('Acts 2:1-4');
    expect(on(2026, 11, 29)).toBe('Isaiah 9:2');
    expect(on(2026, 12, 20)).toBe('Matthew 1:20-23');
    const library = new Set(DAILY_LIGHT_LIBRARY.map((d) => d.passage.reference));
    for (const reference of SEASONAL_REFERENCES) expect(library.has(reference), reference).toBe(true);
  });
});
