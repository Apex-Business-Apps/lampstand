import type { AgentIntent } from '@/types';

export interface DetectedIntent {
  intent: AgentIntent;
  referenceQuery?: string;
  topicQuery?: string;
}

const BOOK_PATTERN =
  '(?:(?:[1-3]|I{1,3})\\s+)?(?:' +
  'Genesis|Gen|Ge|' +
  'Exodus|Exod|Ex|' +
  'Leviticus|Lev|Le|' +
  'Numbers|Num|Nu|' +
  'Deuteronomy|Deut|Dt|' +
  'Joshua|Josh|Jos|' +
  'Judges|Judg|Jdg|' +
  'Ruth|Rth|' +
  'Samuel|Sam|Sa|' +
  'Kings|Kgs|Ki|' +
  'Chronicles|Chr|Ch|' +
  'Ezra|Ezr|' +
  'Nehemiah|Neh|Ne|' +
  'Esther|Esth|Est|' +
  'Job|Jb|' +
  'Psalms|Psalm|Psa|Ps|' +
  'Proverbs|Prov|Prv|Pr|' +
  'Ecclesiastes|Eccl|Ecc|' +
  'Song\\s+of\\s+(?:Solomon|Songs)|Canticles|' +
  'Wisdom|Wis|Ws|' +
  'Sirach|Sir|Ecclus|' +
  'Tobit|Tob|' +
  'Judith|Jdt|' +
  'Baruch|Bar|' +
  'Maccabees|Macc|Mac|' +
  'Isaiah|Isa|Is|' +
  'Jeremiah|Jer|Jr|' +
  'Lamentations|Lam|La|' +
  'Ezekiel|Ezek|Eze|' +
  'Daniel|Dan|Da|' +
  'Hosea|Hos|Ho|' +
  'Joel|Jl|' +
  'Amos|Am|' +
  'Obadiah|Obad|Ob|' +
  'Jonah|Jnh|' +
  'Micah|Mic|Mc|' +
  'Nahum|Nah|Na|' +
  'Habakkuk|Hab|Hb|' +
  'Zephaniah|Zeph|Zep|' +
  'Haggai|Hag|Hg|' +
  'Zechariah|Zech|Zec|' +
  'Malachi|Mal|Ml|' +
  'Matthew|Matt|Mt|' +
  'Mark|Mk|' +
  'Luke|Lk|' +
  'John|Jhn|Jn|' +
  'Acts|Ac|' +
  'Romans|Rom|Ro|' +
  'Corinthians|Cor|Co|' +
  'Galatians|Gal|Ga|' +
  'Ephesians|Eph|Ep|' +
  'Philippians|Phil|Php|' +
  'Colossians|Col|' +
  'Thessalonians|Thess|Th|' +
  'Timothy|Tim|Ti|' +
  'Titus|Tit|' +
  'Philemon|Phlm|Philem|Phm|' +
  'Hebrews|Heb|He|' +
  'James|Jas|Jm|' +
  'Peter|Pet|Pe|' +
  'Jude|Jd|' +
  'Revelation|Rev|Rv|Apocalypse' +
  ')';

const SCRIPTURE_REF_REGEX = new RegExp(
  `\\b(${BOOK_PATTERN})\\.?\\s+(\\d{1,3}(?::\\d{1,3}(?:-\\d{1,3})?)?)\\b`,
  'i',
);

const BOOK_FULL_MAP: Record<string, string> = {
  gen: 'Genesis',
  ge: 'Genesis',
  exod: 'Exodus',
  ex: 'Exodus',
  lev: 'Leviticus',
  le: 'Leviticus',
  num: 'Numbers',
  nu: 'Numbers',
  deut: 'Deuteronomy',
  dt: 'Deuteronomy',
  josh: 'Joshua',
  jos: 'Joshua',
  judg: 'Judges',
  jdg: 'Judges',
  rth: 'Ruth',
  sam: 'Samuel',
  sa: 'Samuel',
  kgs: 'Kings',
  ki: 'Kings',
  chr: 'Chronicles',
  ch: 'Chronicles',
  ezr: 'Ezra',
  neh: 'Nehemiah',
  ne: 'Nehemiah',
  esth: 'Esther',
  est: 'Esther',
  jb: 'Job',
  ps: 'Psalm',
  psa: 'Psalm',
  psalm: 'Psalm',
  psalms: 'Psalm',
  prov: 'Proverbs',
  prv: 'Proverbs',
  pr: 'Proverbs',
  eccl: 'Ecclesiastes',
  ecc: 'Ecclesiastes',
  wis: 'Wisdom',
  ws: 'Wisdom',
  sir: 'Sirach',
  tob: 'Tobit',
  jdt: 'Judith',
  bar: 'Baruch',
  macc: 'Maccabees',
  mac: 'Maccabees',
  isa: 'Isaiah',
  is: 'Isaiah',
  jer: 'Jeremiah',
  jr: 'Jeremiah',
  lam: 'Lamentations',
  la: 'Lamentations',
  ezek: 'Ezekiel',
  eze: 'Ezekiel',
  dan: 'Daniel',
  da: 'Daniel',
  hos: 'Hosea',
  ho: 'Hosea',
  jl: 'Joel',
  am: 'Amos',
  obad: 'Obadiah',
  ob: 'Obadiah',
  jnh: 'Jonah',
  mic: 'Micah',
  mc: 'Micah',
  nah: 'Nahum',
  na: 'Nahum',
  hab: 'Habakkuk',
  hb: 'Habakkuk',
  zeph: 'Zephaniah',
  zep: 'Zephaniah',
  hag: 'Haggai',
  hg: 'Haggai',
  zech: 'Zechariah',
  zec: 'Zechariah',
  mal: 'Malachi',
  ml: 'Malachi',
  matt: 'Matthew',
  mt: 'Matthew',
  mk: 'Mark',
  lk: 'Luke',
  jn: 'John',
  jhn: 'John',
  ac: 'Acts',
  rom: 'Romans',
  ro: 'Romans',
  cor: 'Corinthians',
  co: 'Corinthians',
  gal: 'Galatians',
  ga: 'Galatians',
  eph: 'Ephesians',
  ep: 'Ephesians',
  phil: 'Philippians',
  php: 'Philippians',
  col: 'Colossians',
  thess: 'Thessalonians',
  th: 'Thessalonians',
  tim: 'Timothy',
  ti: 'Timothy',
  tit: 'Titus',
  phlm: 'Philemon',
  philem: 'Philemon',
  phm: 'Philemon',
  heb: 'Hebrews',
  he: 'Hebrews',
  jas: 'James',
  jm: 'James',
  pet: 'Peter',
  pe: 'Peter',
  jd: 'Jude',
  rev: 'Revelation',
  rv: 'Revelation',
};

export function normalizeBookReference(rawRef: string): string {
  const cleaned = rawRef.replace(/\./g, '').replace(/\s+/g, ' ').trim();
  const match = cleaned.match(/^((?:[1-3]|I{1,3})\s+)?([A-Za-z][A-Za-z\s]*?)\s+(\d{1,3}(?::\d{1,3}(?:-\d{1,3})?)?)$/);
  if (!match) return cleaned;

  const [, rawPrefix = '', rawBook, chapterVerse] = match;
  const prefixTrim = rawPrefix.trim().toUpperCase();
  const numericPrefix =
    prefixTrim === 'I' ? '1 '
      : prefixTrim === 'II' ? '2 '
        : prefixTrim === 'III' ? '3 '
          : prefixTrim ? `${prefixTrim} ` : '';

  const lowerBook = rawBook.trim().toLowerCase();
  const canonicalBook = BOOK_FULL_MAP[lowerBook] ?? rawBook.trim();
  return `${numericPrefix}${canonicalBook} ${chapterVerse}`;
}

// Book names and abbreviations that are also everyday words. "I lost my job 5 months ago",
// "my daughter is 14" and "I am 3 months sober" are not Job 5, Isaiah 14 and Amos 3.
const EVERYDAY_WORD_BOOKS = new Set([
  'job', 'mark', 'numbers', 'acts', 'judges', 'kings', 'wisdom', 'num', 'is', 'am', 'he', 'ho', 'la', 'le',
  'na', 'ne', 'da', 'ex', 'ch', 'co', 'ac', 'mc', 'pr', 'pe', 'ge', 'ga', 'ep', 'ro', 'sa', 'ki', 'ti', 'th',
  'nu', 'ob', 'jos', 'gen', 'dan', 'sam', 'tim', 'jude', 'james', 'peter', 'john', 'ruth', 'esther', 'daniel',
  'joel', 'amos', 'micah', 'luke', 'samuel', 'joshua', 'titus', 'tob', 'bar', 'lam', 'hag', 'mal', 'pet', 'mac',
]);

export function extractScriptureReference(input: string): string | undefined {
  const match = input.match(SCRIPTURE_REF_REGEX);
  if (!match) return undefined;

  const word = match[1].replace(/^(?:[1-3]|I{1,3})\s+/i, '');
  if (EVERYDAY_WORD_BOOKS.has(word.toLowerCase())) {
    const hasVerse = match[2].includes(':');
    const isCapitalized = /^[A-Z]/.test(word);
    const isWholeInput = input.replace(/[.?!]+$/, '').trim() === match[0].trim();
    const isLongName = word.length > 2;
    const followedByUnit = /^\s*(?:years?|months?|weeks?|days?|hours?|minutes?|times?|yrs?|kids?|children|percent|%|and\b)/i.test(
      input.slice((match.index ?? 0) + match[0].length),
    );
    const looksLikeReference = hasVerse || isWholeInput || (isLongName && isCapitalized && !followedByUnit);
    if (!looksLikeReference) return undefined;
  }

  return normalizeBookReference(`${match[1]} ${match[2]}`);
}

function extractTopicQuery(input: string, regex: RegExp): string | undefined {
  const match = input.match(regex);
  const candidate = match?.[1]?.trim().replace(/[.?!]+$/, '').trim();
  return candidate && candidate.length >= 2 ? candidate : undefined;
}

const JOURNAL_SAVE_REGEX =
  /\b(make|turn|save|add|log|record|put)\b.{0,30}\bjournal\b|\bjournal\s+entry\b|\bsave\s+this\s+to\s+(my\s+)?journal\b/i;

const EXAMEN_REGEX =
  /\bexamen\b|\bexamination\s+of\s+conscience\b|\b(evening|daily|short)\s+review\s+of\s+(my|the)\s+day\b/i;

const SERMON_OUTLINE_REGEX =
  /\b(sermon|homily)\b|\b(teaching|bible\s+study)\s+(outline|notes|plan)\b/i;

const DAILY_REFLECT_REGEX =
  /\b(today['\u2019]?s|daily)\s+(passage|light|reading|scripture|verse|devotional)\b|\breflect\s+on\s+today\b/i;

const PRAYER_REGEX =
  /^\s*(?:(?:can|could|will|would)\s+you\s+|please\s+)*(?:help\s+me\s+(?:to\s+)?pray|pray\s+(?:with|for|about|over)\b|write\s+(?:me\s+)?a\s+prayer|give\s+me\s+a\s+prayer|say\s+a\s+prayer|lead\s+me\s+in\s+prayer|a\s+prayer\s+for|i\s+need\s+(?:a\s+)?prayers?)\b/i;

const GREETING_REGEX =
  /^\s*(?:hi|hello|hey|hiya|yo|good\s+(?:morning|afternoon|evening|night)|peace\s+be\s+with\s+you|how\s+are\s+you(?:\s+(?:today|doing))?)(?:\s+(?:there|again|lampstand|friend))?[\s!.,?]*$/i;

const THANKS_REGEX =
  /^\s*(?:ok(?:ay)?[\s,]+)?(?:thank\s*you|thanks|thx|amen|bless\s+you|god\s+bless(?:\s+you)?|that\s+helped|that\s+helps)(?:\s+(?:so\s+much|very\s+much|a\s+lot|for\s+(?:that|this|everything|your\s+help)))?[\s!.,]*$/i;

const ABOUT_REGEX =
  /^\s*(?:who|what)\s+(?:are\s+you|is\s+(?:this|thelampstand|lampstand))\b|\bwhat\s+can\s+you\s+do\b|\bhow\s+(?:do|does)\s+(?:this|you)\s+work\b|\bare\s+you\s+(?:an?\s+)?(?:ai|bot|robot|human|real|person|chatgpt)\b|^\s*help[\s!.?]*$/i;

const FOLLOW_UP_REGEX =
  /^\s*(?:(?:can|could)\s+you\s+|please\s+)*(?:tell\s+me\s+more|say\s+more|more|go\s+on|go\s+deeper|continue|keep\s+going|explain\s+(?:that|this|it|more|further)|what\s+do(?:es)?\s+(?:you|that|this|it)\s+mean|(?:give|show)\s+me\s+(?:another|a\s+different|one\s+more)\b.*|another\s+(?:one|verse|passage|scripture)|a\s+different\s+(?:one|verse|passage)|(?:any|something)\s+else)[\s!.?]*$/i;

const ANOTHER_PASSAGE_REGEX = /\b(?:another|different|one\s+more|else)\b/i;

const QUESTION_REGEX =
  /^\s*(?:who|what|where|when|which|whose|why|how\s+(?:many|much|old|long\s+(?:did|was|is))|is|are|was|were|does|did|do|explain|describe|define|tell\s+me\s+(?:about|the))\b/i;
const PERSONAL_REGEX = /\b(?:i|i'?m|i'?ve|me|my|myself|we|our|us)\b/i;

export function wantsAnotherPassage(input: string): boolean {
  return ANOTHER_PASSAGE_REGEX.test(input);
}

export function detectAgentIntent(input: string): DetectedIntent {
  const trimmed = input.trim();
  if (!trimmed) return { intent: 'guidance' };

  if (GREETING_REGEX.test(trimmed)) return { intent: 'greeting' };
  if (THANKS_REGEX.test(trimmed)) return { intent: 'thanks' };
  if (ABOUT_REGEX.test(trimmed)) return { intent: 'about' };
  if (FOLLOW_UP_REGEX.test(trimmed)) return { intent: 'follow_up' };

  const referenceQuery = extractScriptureReference(trimmed);

  if (JOURNAL_SAVE_REGEX.test(trimmed)) {
    return { intent: 'journal_save', referenceQuery };
  }

  if (EXAMEN_REGEX.test(trimmed)) {
    return { intent: 'examen', referenceQuery };
  }

  if (SERMON_OUTLINE_REGEX.test(trimmed)) {
    const topicQuery = extractTopicQuery(trimmed, /\b(?:on|about|for)\s+(.+)$/i);
    return { intent: 'sermon_outline', referenceQuery, topicQuery };
  }

  if (DAILY_REFLECT_REGEX.test(trimmed)) {
    return { intent: 'daily_reflect', referenceQuery };
  }

  if (PRAYER_REGEX.test(trimmed)) {
    const topicQuery = extractTopicQuery(trimmed, /\b(?:for|about|over|through|in)\s+(?!me\b)(.+)$/i);
    return { intent: 'prayer', referenceQuery, topicQuery };
  }

  if (referenceQuery) {
    return { intent: 'scripture_study', referenceQuery };
  }

  // A question about Scripture deserves an answer. A question about one's own life deserves company.
  const normalized = trimmed.replace(/\u2019/g, "'");
  if (QUESTION_REGEX.test(normalized) && !PERSONAL_REGEX.test(normalized.replace(/^\s*tell\s+me\b/i, ''))) {
    return { intent: 'bible_question' };
  }

  return { intent: 'guidance' };
}
