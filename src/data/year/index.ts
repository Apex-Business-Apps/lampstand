/**
 * The passages that carry the library past a full year.
 * Notes live beside this file by section. The Scripture is generated, never typed:
 * run scripts/build-year-passages.mjs after adding a note.
 */
import type { DailyLight, ScripturePassage } from '@/types';
import { YEAR_NOTES } from './notes';
import passages from './passages.json';

export const YEAR_PASSAGES = passages as ScripturePassage[];

const noteFor = new Map(YEAR_NOTES.map((n) => [n.reference, n]));
const pairs = YEAR_PASSAGES.map((passage) => ({ passage, note: noteFor.get(passage.reference)! }));

export const YEAR_DAILY_LIGHT: Omit<DailyLight, 'id' | 'date'>[] = pairs.map(({ passage, note }) => ({
  passage,
  reflection: note.daily,
  prayer: note.prayer,
  theme: note.theme,
}));

export const YEAR_SERMONS = Object.fromEntries(
  pairs.map(({ passage, note }) => [
    passage.id,
    { title: note.title, reflection: note.reflection, relevance: note.relevance, prayer: note.prayer },
  ]),
);
