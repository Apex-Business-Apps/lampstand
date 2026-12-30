// Turns the OpenBible.info cross references into one small JSON file per book.
//
// Source: https://www.openbible.info/labs/cross-references/ (CC BY 4.0; credit is shown in the reader).
// Usage:  node scripts/build-cross-references.mjs <cross_references.txt>
//
// Output: public/cross-references/<CODE>.json, chapters holding verses, each verse a string of links
// such as "ROM5:8 1JN4:9-10", strongest first. What is changed from the source, as CC BY asks us to
// say: only the strongest links are kept, and numbers are moved to where the Catholic edition of the
// World English Bible holds the same words.

import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'fs';
import { join } from 'path';

const LINKS_PER_VERSE = 10;
/** Below this, readers have not agreed that the link is a good one. */
const MIN_VOTES = 2;

const source = process.argv[2];
if (!source || !existsSync(source)) {
  console.error('Usage: node scripts/build-cross-references.mjs <cross_references.txt>');
  process.exit(1);
}

const CODES = {
  Gen: 'GEN', Exod: 'EXO', Lev: 'LEV', Num: 'NUM', Deut: 'DEU', Josh: 'JOS', Judg: 'JDG', Ruth: 'RUT', '1Sam': '1SA', '2Sam': '2SA',
  '1Kgs': '1KI', '2Kgs': '2KI', '1Chr': '1CH', '2Chr': '2CH', Ezra: 'EZR', Neh: 'NEH', Esth: 'ESG', Job: 'JOB', Ps: 'PSA', Prov: 'PRO',
  Eccl: 'ECC', Song: 'SNG', Isa: 'ISA', Jer: 'JER', Lam: 'LAM', Ezek: 'EZK', Dan: 'DAG', Hos: 'HOS', Joel: 'JOL', Amos: 'AMO',
  Obad: 'OBA', Jonah: 'JON', Mic: 'MIC', Nah: 'NAM', Hab: 'HAB', Zeph: 'ZEP', Hag: 'HAG', Zech: 'ZEC', Mal: 'MAL', Matt: 'MAT',
  Mark: 'MRK', Luke: 'LUK', John: 'JHN', Acts: 'ACT', Rom: 'ROM', '1Cor': '1CO', '2Cor': '2CO', Gal: 'GAL', Eph: 'EPH', Phil: 'PHP',
  Col: 'COL', '1Thess': '1TH', '2Thess': '2TH', '1Tim': '1TI', '2Tim': '2TI', Titus: 'TIT', Phlm: 'PHM', Heb: 'HEB', Jas: 'JAS',
  '1Pet': '1PE', '2Pet': '2PE', '1John': '1JN', '2John': '2JN', '3John': '3JN', Jude: 'JUD', Rev: 'REV',
};

const bible = Object.fromEntries(
  readdirSync('./public/scripture').map((f) => [f.replace('.json', ''), JSON.parse(readFileSync(join('./public/scripture', f), 'utf8'))]),
);

/** "Dan.3.25" as the place that holds those words here, or null when this edition has no such verse. */
function placeOf(osis) {
  const [book, c, v] = osis.split('.');
  const code = CODES[book];
  let chapter = Number(c);
  let verse = Number(v);
  // The Song of the Three stands inside Daniel 3, and the closing blessing of Romans follows chapter 14.
  if (code === 'DAG' && chapter === 3 && verse >= 24) verse += 67;
  if (code === 'ROM' && chapter === 16 && verse >= 25) [chapter, verse] = [14, verse - 1];
  return bible[code]?.[chapter - 1]?.[verse - 1] ? { code, chapter, verse } : null;
}

const links = new Map();
let read = 0;
let homeless = 0;
for (const line of readFileSync(source, 'utf8').split('\n')) {
  const [from, to, votes] = line.trim().split('\t');
  if (!/^\w+\.\d+\.\d+$/.test(from ?? '')) continue;
  read += 1;
  if (Number(votes) < MIN_VOTES) continue;
  const [first, last = first] = to.split('-');
  const at = placeOf(from);
  const start = placeOf(first);
  let end = placeOf(last);
  if (!at || !start) {
    homeless += 1;
    continue;
  }
  // A link that runs into the next chapter is kept to the chapter it begins in.
  if (!end || end.code !== start.code) end = start;
  else if (end.chapter !== start.chapter) end = { ...start, verse: bible[start.code][start.chapter - 1].length };
  const key = `${at.code} ${at.chapter} ${at.verse}`;
  if (!links.has(key)) links.set(key, []);
  links.get(key).push({
    votes: Number(votes),
    text: `${start.code}${start.chapter}:${start.verse}${end.verse > start.verse ? `-${end.verse}` : ''}`,
  });
}
if (links.size < 20000) throw new Error(`Only ${links.size} verses have links. Is this the right file?`);

const target = './public/cross-references';
rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
let kept = 0;
for (const code of Object.values(CODES)) {
  const chapters = bible[code].map((verses, c) =>
    verses.map((_, v) => {
      const best = (links.get(`${code} ${c + 1} ${v + 1}`) ?? []).sort((a, b) => b.votes - a.votes).map((l) => l.text);
      const unique = [...new Set(best)].slice(0, LINKS_PER_VERSE);
      kept += unique.length;
      return unique.join(' ');
    }),
  );
  writeFileSync(join(target, `${code}.json`), JSON.stringify(chapters));
}
console.log(`Read ${read} links, kept ${kept} for ${links.size} verses. ${homeless} pointed at verses this edition does not have.`);
