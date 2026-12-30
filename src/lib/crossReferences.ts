/**
 * Scripture that speaks to Scripture: the verses readers have linked to a verse, strongest first.
 *
 * The links come from OpenBible.info (CC BY 4.0) and ship under /cross-references, one file per book.
 * Rebuild them with scripts/build-cross-references.mjs. They cover the 66 books that every
 * tradition shares, so the other seven have none.
 */
import { BIBLE_BOOKS } from '@/data/bibleBooks';
import { placeLabel } from '@/lib/reader';
import { openShippedList } from '@/lib/shippedFiles';

const MAX_RELATED = 12;
const UNLINKED_BOOKS = new Set(['TOB', 'JDT', '1MA', '2MA', 'WIS', 'SIR', 'BAR']);

/** "ROM5:8" or "1JN4:9-10", as the files hold them. */
function readLink(link: string) {
  const match = link.match(/^(\w{3})(\d+):(\d+)(?:-(\d+))?$/);
  const book = match && BIBLE_BOOKS.find((b) => b.code === match[1]);
  if (!match || !book) return null;
  const [, , chapter, start, end] = match;
  return { book, chapter: Number(chapter), start: Number(start), end: Number(end ?? start) };
}

/** References related to these verses, or null when they cannot be opened right now. */
export async function relatedVerses(code: string, chapter: number, verses: { start: number; end: number }): Promise<string[] | null> {
  if (UNLINKED_BOOKS.has(code)) return [];
  const chapters = await openShippedList<string[]>(`/cross-references/${code}.json`);
  if (!chapters) return null;

  const lists = (chapters[chapter - 1] ?? [])
    .slice(verses.start - 1, verses.end)
    .map((links) => links.split(' ').filter(Boolean));
  const longest = Math.max(0, ...lists.map((list) => list.length));

  // The strongest link of each chosen verse, then the next of each, so no verse crowds out the others.
  const related = new Set<string>();
  for (let rank = 0; rank < longest && related.size < MAX_RELATED; rank += 1) {
    for (const list of lists) {
      const link = list[rank] ? readLink(list[rank]) : null;
      if (!link || related.size >= MAX_RELATED) continue;
      const isAmongChosen = link.book.code === code && link.chapter === chapter && link.start <= verses.end && link.end >= verses.start;
      if (!isAmongChosen) related.add(`${placeLabel(link)}:${link.start}${link.end > link.start ? `-${link.end}` : ''}`);
    }
  }
  return [...related];
}
