/** Turns written text into words that a voice can say well. Shared by every voice the app uses. */

const ORDINALS: Record<string, string> = { '1': 'First', '2': 'Second', '3': 'Third' };
const REFERENCE =
  /\b(?:([1-3])\s+)?([A-Z][a-z]+(?: of [A-Z][a-z]+)?)\s+(\d{1,3}):(\d{1,3})(?:-(\d{1,3}))?(?:\s*\((?:NABRE|ESV|WEB)\))?/g;

export function formatForVoice(text: string): string {
  return text
    .replace(REFERENCE, (_, number: string | undefined, book: string, chapter: string, start: string, end?: string) => {
      const name = `${number ? `${ORDINALS[number]} ` : ''}${book}`;
      const place = book === 'Psalm' || book === 'Psalms' ? `Psalm ${chapter}` : `${name}, chapter ${chapter}`;
      return `${place}, ${end ? `verses ${start} to ${end}` : `verse ${start}`}`;
    })
    // Capitals are how print shows the divine name. Some voices spell them out letter by letter.
    .replace(/\bLORD\b/g, 'Lord')
    .replace(/\bGOD\b/g, 'God')
    .replace(/["\u201c\u201d\u2018*]/g, '')
    .replace(/(^|[\s(])'/g, '$1')
    .replace(/[\u2019'](?=[\s.,;:!?)]|$)/g, '')
    // An aside is spoken between two short pauses.
    .replace(/\s*\(([^)]*)\)([.,;:!?]?)/g, (_, aside: string, mark: string) => `, ${aside}${mark || ','}`)
    .replace(/([a-z])\/([a-z])/gi, '$1, $2')
    .replace(/\s*\.\.\.\s*/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
}

const LONGEST = 220;

/** Whole sentences, and parts of the very long ones, broken where a reader would breathe. */
export function sentencesForVoice(text: string): string[] {
  const sentences = text.match(/[^.!?]+[.!?]*\s*/g) ?? [];
  return sentences.flatMap((sentence) => {
    const parts: string[] = [];
    let part = '';
    for (const phrase of sentence.trim().split(/(?:([,;:])\s+)/)) {
      if (phrase === undefined) continue;
      const isMark = /^[,;:]$/.test(phrase);
      if (!isMark && part && part.length + phrase.length > LONGEST) {
        parts.push(part);
        part = phrase;
      } else {
        part = isMark ? `${part}${phrase}` : part ? `${part} ${phrase}` : phrase;
      }
    }
    if (part) parts.push(part);
    return parts;
  }).filter((part) => /[A-Za-z0-9]/.test(part));
}
