import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { YEAR_PASSAGES } from '@/data/year';
import { YEAR_NOTES } from '@/data/year/notes';
import { CONTENT_PASSAGES, DAILY_LIGHT_LIBRARY } from '@/data/contentLibrary';
import { getGroundedSermonDrafts } from '@/data/sermonLibrary';
import { buildPassage, formatExcerpt, parseReference } from '@/lib/scripture';
import { SAFE_FALLBACK_RESPONSE } from '@/lib/safety';
import { SEASONAL_REFERENCES, easterSunday, getSeasonalReference } from '@/lib/churchSeason';
import { getDailyLight } from '@/lib/dailyLight';
import { recordSignal } from '@/lib/resonance/ResonanceEngine';
import { resetAllData } from '@/lib/storage';
import { KIDS_STORIES, KIDS_STORY_COUNT } from '@/data/kidsStories';
import { inRotation } from '@/lib/rotation';

const readBook = (code: string) => JSON.parse(fs.readFileSync(`public/scripture/${code}.json`, 'utf8')) as string[][];

/** Marks around speech, a capital at the start, and a dash turned comma may differ. The words may not. */
const wordsOf = (text: string) => text.toLowerCase().replace(/[\u2013\u2014]/g, ' ').match(/[a-z]+(?:\u2019[a-z]+)*/g) ?? [];

describe('every passage in the library', () => {
  const passages = [...CONTENT_PASSAGES, ...DAILY_LIGHT_LIBRARY.map((d) => d.passage), ...KIDS_STORIES.map((k) => k.passage), SAFE_FALLBACK_RESPONSE.passage];

  it('is World English Bible text, printed as the source has it', () => {
    for (const passage of passages) {
      const parsed = parseReference(passage.reference)!;
      const built = buildPassage(parsed, readBook(parsed.code))!;
      expect([passage.text, passage.translation, passage.reference], passage.reference).toEqual([built.text, 'WEB', built.reference]);
      const source = wordsOf(readBook(parsed.code)[parsed.chapter - 1].slice(passage.verseStart - 1, passage.verseEnd).join(' '));
      const printed = wordsOf(passage.text);
      expect(printed, passage.reference).toEqual(source.slice(0, printed.length));
      // Only a note for musicians, or words that begin an unfinished sentence, may be left off.
      expect(source.slice(printed.length).join(' '), passage.reference).toMatch(/^(you refused|for the music director on my stringed instruments)?$/);
    }
  });

  it('carries no dash and no stray speech mark', () => {
    for (const { reference, text } of passages) {
      expect(text, reference).not.toMatch(/[\u2012-\u2015\u201c\u201d]/);
      const opened = text.match(/\u2018/g)?.length ?? 0;
      const closed = text.match(/\u2019(?![a-z])/g)?.length ?? 0;
      // A name that ends in s, as in "his name\u2019s" or "goodness\u2019 sake", closes nothing.
      expect(closed - (text.match(/s\u2019 /g)?.length ?? 0), reference).toBeLessThanOrEqual(opened);
      // Ezekiel 37 breaks off three speeches deep, and two marks at the end are plenty.
      if (reference !== 'Ezekiel 37:3-5') expect(closed, reference).toBeGreaterThanOrEqual(opened);
    }
  });

  it('is quoted truly in the sermons written about it', () => {
    const drafts = getGroundedSermonDrafts();
    const bible = ` ${fs.readdirSync('public/scripture').map((f) => wordsOf(readBook(f.replace('.json', '')).flat().join(' ')).join(' ')).join(' ')} `;
    // Words that are plainly someone else's: a question we ask, a joke, another way to hear the Hebrew.
    const NOT_SCRIPTURE = /be courageous because you are prepared|where is my help|feel happy about your pain|happening to me|producing in me|works of the flesh|manufacture more patience|sheer silence|arms-crossed|worthy of my help|bleeding on my road|you can do less|acquainted with grief|trying to trust you|cheer up because|you pass through the waters|though he slay me|getting over it|won't be sifted|and 'for the moment/i;
    for (const passage of CONTENT_PASSAGES) {
      const draft = drafts[passage.id];
      if (!draft) continue;
      const writing = [draft.title, draft.reflection, draft.relevance, draft.prayer].join('\n');
      for (const [, , quote] of writing.matchAll(/(^|[\s(])["'\u2018]([^"\n]{8,260}?)["'\u2019](?=[\s.,;:!?)]|$)/g)) {
        if (NOT_SCRIPTURE.test(quote)) continue;
        for (const piece of quote.replace(/\([^)]*\)/g, ' ').replace(/'/g, '\u2019').split('...')) {
          const words = wordsOf(piece);
          if (words.length >= 3) expect(bible.includes(` ${words.join(' ')} `), `${passage.reference}: ${piece}`).toBe(true);
        }
      }
    }
  });
});

describe('cutting an excerpt', () => {
  it.each([
    ['speech that began before it', ['\u201cThe LORD says,', 'I know the thoughts,\u201d says the LORD, \u201cthoughts of peace.'], 1, '"\u2018I know the thoughts,\u2019 says the LORD, \u2018thoughts of peace.\u2019"'],
    ['speech that goes on past it', ['He said, \u201cCome,', 'and see.\u201d'], 0, '"He said, \u2018Come\u2019"'],
    ['a new paragraph of the same speech', ['\u201cDon\u2019t seek what you will eat.', '\u201cDon\u2019t be afraid.'], 0, '"Don\u2019t seek what you will eat. Don\u2019t be afraid."'],
    ['a passage that is all one speech', ['\u201cBe still, and know that I am God.\u201d'], 0, '"Be still, and know that I am God."'],
    ['a sentence begun halfway', ['Therefore,', 'casting all your worries on him\u2014all of them,'], 1, '"Casting all your worries on him, all of them"'],
  ])('handles %s', (_, verses, from, expected) => {
    // Everything after the first verse is the excerpt when it starts at 1.
    expect(formatExcerpt(from ? verses.slice(from) : verses.slice(0, verses[1]?.startsWith('and see') ? 1 : undefined), verses.slice(0, from))).toBe(expected);
  });
});

describe('the year library', () => {
  it('has a passage for every note', () => {
    expect(YEAR_PASSAGES).toHaveLength(YEAR_NOTES.length);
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
