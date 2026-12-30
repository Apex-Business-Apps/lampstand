/**
 * Finds the bundled passage that fits what someone wrote.
 *
 * Each passage is indexed with the study notes written for it (sermon title, reflection,
 * relevance, daily reflection, theme), so "I feel invisible at work" can reach a passage that
 * never uses those words. Scoring is BM25: rare words count, and "I", "my", and "the" do not.
 */
import type { ScripturePassage, ToneStyle } from '@/types';
import { SEED_PASSAGES } from '@/data/seed';
import { CONTENT_PASSAGES, DAILY_LIGHT_LIBRARY } from '@/data/contentLibrary';
import { getGroundedSermonDrafts } from '@/data/sermonLibrary';
import { TONE_SUFFIX } from '@/data/toneSuffix';

export const LIBRARY_PASSAGES: ScripturePassage[] = Array.from(
  new Map([...SEED_PASSAGES, ...CONTENT_PASSAGES].map((p) => [p.id, p])).values(),
);

export interface PassageNotes {
  theme?: string;
  /** One short paragraph written for this passage, already matched to the chosen tone. */
  reflection: string;
  /** The longer study written for this passage, when there is one. */
  study: string[];
  prayer?: string;
}

const STOPWORDS = new Set(
  (
    'a about after again all also am an and any are as at be because been before being but by can cannot cant could did do does doing dont down for from ' +
    'get give go going got had has have having he her here hers him his how i if im in into is it its ive just know let like made make me more most much my ' +
    'need no not now of off on one only or other our out over own please really say says she should so some something than that the their them then there these ' +
    'they thing things this those to today too up us very want was we well were what when where which while who why will with would you your youre ' +
    'bible scripture verse passage explain tell show feel feeling'
  ).split(' '),
);

function stem(word: string): string {
  return word
    .replace(/(?:ies|ied)$/, 'y')
    .replace(/(?:ness|ful|ingly|edly|ing|ed|ly|es|s)$/, (suffix) => (word.length - suffix.length >= 4 ? '' : suffix));
}

function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/['\u2019]/g, '')
    .split(/[^a-z]+/)
    .filter((w) => w.length > 2 && !STOPWORDS.has(w))
    .map(stem);
}

interface IndexedPassage {
  passage: ScripturePassage;
  counts: Map<string, number>;
  length: number;
}

const K1 = 1.4;
const B = 0.6;
/** Below this, the closest passage is only a coincidence of words. */
const MIN_RELEVANCE = 6;
/** A passage should answer at least this share of what was asked, not one stray word of it. */
const MIN_COVERAGE = 0.4;

let index: { docs: IndexedPassage[]; idf: Map<string, number>; averageLength: number } | null = null;

function dailyFor(passage: ScripturePassage) {
  return DAILY_LIGHT_LIBRARY.find((d) => d.passage?.reference === passage.reference);
}

function buildIndex() {
  const studies = getGroundedSermonDrafts();
  const seen = new Set<string>();
  const docs: IndexedPassage[] = [];

  for (const passage of LIBRARY_PASSAGES) {
    if (!passage?.reference || seen.has(passage.reference)) continue;
    seen.add(passage.reference);
    const study = studies[passage.id];
    const daily = dailyFor(passage);
    const weighted: Array<[string, number]> = [
      [passage.text, 3],
      [passage.book, 1],
      [daily?.theme ?? '', 3],
      [daily?.reflection ?? '', 1],
      [study?.title ?? '', 2],
      [`${study?.reflection ?? ''} ${study?.relevance ?? ''}`, 1],
    ];
    const counts = new Map<string, number>();
    let length = 0;
    for (const [text, weight] of weighted) {
      for (const token of tokens(text)) {
        counts.set(token, (counts.get(token) ?? 0) + weight);
        length += weight;
      }
    }
    docs.push({ passage, counts, length });
  }

  const documentFrequency = new Map<string, number>();
  for (const doc of docs) {
    for (const token of doc.counts.keys()) {
      documentFrequency.set(token, (documentFrequency.get(token) ?? 0) + 1);
    }
  }
  const idf = new Map<string, number>();
  for (const [token, df] of documentFrequency) {
    idf.set(token, Math.log(1 + (docs.length - df + 0.5) / (df + 0.5)));
  }
  const averageLength = docs.reduce((sum, d) => sum + d.length, 0) / docs.length;
  return { docs, idf, averageLength };
}

export interface PassageMatch {
  passage: ScripturePassage;
  score: number;
  /** Close enough to offer as an answer, rather than the least distant of poor matches. */
  isRelevant: boolean;
}

export function searchPassages(query: string, topK: number): PassageMatch[] {
  index ??= buildIndex();
  const { docs, idf, averageLength } = index;
  const terms = [...new Set(tokens(query))];
  if (terms.length === 0) return [];

  return docs
    .map(({ passage, counts, length }) => {
      let score = 0;
      let matched = 0;
      for (const term of terms) {
        const tf = counts.get(term);
        if (!tf) continue;
        matched += 1;
        score += (idf.get(term) ?? 0) * ((tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * length) / averageLength)));
      }
      const coverage = matched / terms.length;
      return { passage, score, isRelevant: coverage === 1 || (score >= MIN_RELEVANCE && coverage >= MIN_COVERAGE) };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

export function findPassageByReference(reference: string): ScripturePassage | null {
  return LIBRARY_PASSAGES.find((p) => p.reference === reference) ?? null;
}

const CLOSING_LINES = new Set(Object.values(TONE_SUFFIX));

function paragraphsOf(text: string): string[] {
  return text.split(/\n{2,}/).map((p) => p.trim()).filter((p) => p && !CLOSING_LINES.has(p));
}

function withoutLeadIn(paragraph: string): string {
  const body = paragraph.replace(/^This matters today because\s+/i, '');
  return body.charAt(0).toUpperCase() + body.slice(1);
}

/** What the library has to say about one passage. Null when nothing was written for it. */
export function getPassageNotes(passage: ScripturePassage, tone: ToneStyle): PassageNotes | null {
  const study = getGroundedSermonDrafts()[passage.id];
  const daily = dailyFor(passage);
  if (!study && !daily) return null;

  const context = study ? paragraphsOf(study.reflection) : [];
  const relevance = study ? paragraphsOf(study.relevance).map(withoutLeadIn) : [];
  const byTone: Record<ToneStyle, string | undefined> = {
    gentle: daily?.reflection ?? relevance[0],
    balanced: relevance[0] ?? daily?.reflection,
    traditional: context[0] ?? daily?.reflection,
  };

  return {
    theme: daily?.theme,
    reflection: byTone[tone] ?? '',
    study: [...context, ...relevance],
    prayer: study?.prayer ?? daily?.prayer,
  };
}
