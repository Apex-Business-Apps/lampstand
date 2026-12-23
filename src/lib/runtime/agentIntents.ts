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

export function extractScriptureReference(input: string): string | undefined {
  const match = input.match(SCRIPTURE_REF_REGEX);
  if (!match) return undefined;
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
  /^\s*(help\s+me\s+pray|pray\s+(with|for)\s+me|write\s+(me\s+)?a\s+prayer|give\s+me\s+a\s+prayer|lead\s+me\s+in\s+prayer|a\s+prayer\s+for)\b/i;

export function detectAgentIntent(input: string): DetectedIntent {
  const trimmed = input.trim();
  if (!trimmed) return { intent: 'guidance' };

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
    const topicQuery = extractTopicQuery(trimmed, /\b(?:for|about|through|in)\s+(.+)$/i);
    return { intent: 'prayer', referenceQuery, topicQuery };
  }

  if (referenceQuery) {
    return { intent: 'scripture_study', referenceQuery };
  }

  return { intent: 'guidance' };
}
