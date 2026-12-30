/**
 * Holds the companion to its promise never to invent Scripture.
 *
 * A language model asked not to recite verses will sometimes do it anyway, and it is often slightly
 * wrong. So every quotation in its reply is checked against the text that ships with the app. What
 * matches stays. A quotation that names its reference is replaced with the true words, or, when it
 * is only a loose rendering of a long passage, it loses its quotation marks and stands as paraphrase.
 * Anything else that claims to be Scripture and cannot be checked is taken out.
 */
import type { ScripturePassage } from '@/types';
import { LIBRARY_PASSAGES } from '@/lib/agent/passageIndex';
import { extractScriptureReference } from '@/lib/runtime/agentIntents';
import { openPassage, parseReference } from '@/lib/scripture';

/** Shorter phrases are ordinary speech, or a word lifted from the passage on the card. */
const MIN_QUOTED_WORDS = 5;
const MAX_REPLACEMENT_WORDS = 70;
const SOUNDS_LIKE_SCRIPTURE =
  /\b(scripture|bible|gospel|psalm(ist)?|proverbs?|jesus|christ|god|lord|paul|peter|john|james|moses|isaiah|jeremiah|prophet|apostle|verse|passage)\b/i;

const wordsOf = (text: string) => text.toLowerCase().replace(/['\u2018\u2019]/g, '').match(/[a-z]+/g) ?? [];
const flatten = (text: string) => ` ${wordsOf(text).join(' ')} `;

/** The house style has no dashes, and the model reaches for them constantly. */
export function plainPunctuation(text: string): string {
  return text
    .replace(/[\u2010\u2011]/g, '-')
    .replace(/(\d)\s*[\u2012-\u2015]\s*(\d)/g, '$1-$2')
    .replace(/\s*[\u2012-\u2015]\s*/g, ', ')
    .replace(/[\u00a0\u202f]/g, ' ');
}

/** Most of the words are there: a rendering of this verse, though not a quotation of it. */
function isParaphraseOf(quote: string, verse: string | undefined): boolean {
  if (!verse) return false;
  const inVerse = new Set(wordsOf(verse));
  const words = wordsOf(quote);
  return words.filter((w) => inVerse.has(w)).length / words.length >= 0.7;
}

function sentencesOf(paragraph: string): string[] {
  // A period inside a quotation or a reference does not end a sentence unless a space and a capital follow.
  // Written without a lookbehind: Safari before 16.4 cannot even load a file that has one.
  return paragraph.replace(/([.!?]["\u201d\u2019']?)\s+(?=["\u201c\u2018A-Z])/g, '$1\n').split('\n');
}

/** "Psalm 23:1 says The LORD is my shepherd" is a quotation too, so it is given its marks and checked. */
function markRecitation(sentence: string): string {
  if (/["\u201c\u201d]/.test(sentence)) return sentence;
  return sentence.replace(
    /(\d:\d+(?:-\d+)?\)?,?\s+(?:says|reads|states|declares|proclaims)[:,]?\s+)([A-Z\u2018'].*?)([.!?]?)$/,
    '$1"$2$3"',
  );
}

const inSameChapter = (reference: string) => {
  const named = parseReference(reference);
  return (passage: ScripturePassage | null | undefined) => {
    const other = passage && parseReference(passage.reference);
    if (!named || !other || other.code !== named.code || other.chapter !== named.chapter) return false;
    const [end, otherEnd] = [named.verseEnd ?? Infinity, other.verseEnd ?? Infinity];
    return other.verseStart <= end && named.verseStart <= otherEnd;
  };
};

function referencesIn(text: string): string[] {
  const found: string[] = [];
  let rest = text;
  for (let i = 0; i < 4; i += 1) {
    const reference = extractScriptureReference(rest);
    if (!reference) break;
    found.push(reference);
    const verse = reference.match(/[\d:-]+$/)?.[0] ?? '';
    const at = rest.indexOf(verse);
    if (!verse || at < 0) break;
    rest = rest.slice(at + verse.length);
  }
  return found;
}

export async function verifyQuotations(
  text: string,
  known: { passage?: ScripturePassage | null; input?: string } = {},
): Promise<string> {
  const input = flatten(known.input ?? '');
  const shipped = known.passage ? [known.passage, ...LIBRARY_PASSAGES] : LIBRARY_PASSAGES;
  const isAllowed = (quote: string, sources: ScripturePassage[]) =>
    quote
      .split(/\.{3}|\u2026/)
      .map(flatten)
      .filter((piece) => piece.trim())
      .every((piece) => input.includes(piece) || sources.some((p) => flatten(p.text).includes(piece)));

  const paragraphs = await Promise.all(
    text.split(/\n{2,}/).map(async (paragraph) => {
      const kept: string[] = [];
      for (const written of sentencesOf(paragraph)) {
        let sentence = markRecitation(written);
        let keep = true;
        for (const match of [...sentence.matchAll(/["\u201c]([^"\u201c\u201d]+)["\u201d]/g)]) {
          const quote = match[1];
          if (wordsOf(quote).length < MIN_QUOTED_WORDS) continue;

          // Words that name their verse must come from that verse, not merely from somewhere in Scripture.
          const references = referencesIn(sentence.replace(match[0], ' '));
          const verses = (await Promise.all(references.map(openPassage))).filter((v): v is ScripturePassage => v !== null);
          const sources = references.length > 0 ? [...verses, ...shipped.filter((p) => references.some((r) => inSameChapter(r)(p)))] : shipped;
          if (isAllowed(quote, sources)) continue;

          const reference = references[0];
          const verse = verses[0];
          if (verse && wordsOf(verse.text).length <= MAX_REPLACEMENT_WORDS) {
            sentence = sentence.replace(match[0], verse.text);
          } else if (isParaphraseOf(quote, verse?.text) || isParaphraseOf(quote, known.passage?.text)) {
            sentence = sentence.replace(match[0], quote);
          } else if (reference || SOUNDS_LIKE_SCRIPTURE.test(sentence)) {
            keep = false;
            break;
          }
        }
        if (keep) kept.push(sentence);
      }
      return kept.join(' ').trim();
    }),
  );
  return paragraphs.filter(Boolean).join('\n\n');
}
