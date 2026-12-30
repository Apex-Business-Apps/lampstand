// Turns the World English Bible (Catholic) USFM files into one small JSON file per book.
//
// Source: https://ebible.org/Scriptures/eng-web-c_usfm.zip (public domain, 73 books).
// Usage:  node scripts/build-scripture.mjs <folder with the unzipped .usfm files>
//
// Output: public/scripture/<CODE>.json, an array of chapters, each an array of verse texts.
// The words are never edited. Only markup, footnotes, and section headings are removed.

import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'fs';
import { join } from 'path';

const source = process.argv[2];
if (!source) {
  console.error('Usage: node scripts/build-scripture.mjs <usfm folder>');
  process.exit(1);
}
const target = './public/scripture';
rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });

const HEADINGS = /^\\(id|ide|h|toc\d|mt\d?|ms\d?|s\d?|d|sp|r|is\d?|ip|cl|cp|cd)\b/;

let verses = 0;
let books = 0;
for (const file of readdirSync(source).filter((f) => f.endsWith('.usfm')).sort()) {
  const code = file.match(/^\d+-([A-Z0-9]{3})/)?.[1];
  if (!code || code === 'FRT' || code === 'GLO') continue;

  const chapters = [];
  let chapter = null;
  let verse = 0;
  const body = readFileSync(join(source, file), 'utf8')
    .replace(/\\f .*?\\f\*/gs, '')
    .replace(/\\x .*?\\x\*/gs, '')
    .replace(/\\\+?w ([^|\\]*)(?:\|[^\\]*)?\\\+?w\*/g, '$1');

  for (const rawLine of body.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || HEADINGS.test(line)) continue;
    const chapterStart = line.match(/^\\c (\d+)/);
    if (chapterStart) {
      chapter = chapters[Number(chapterStart[1]) - 1] = [];
      verse = 0;
      continue;
    }
    if (!chapter) continue;
    for (const part of line.split(/(?=\\v \d)/)) {
      const start = part.match(/^\\v (\d+)\S*\s*/);
      if (start) verse = Number(start[1]);
      if (!verse) continue;
      const text = part.replace(/^\\v \S+\s*/, '').replace(/\\\+?[a-z]+\d*\*?/g, ' ');
      chapter[verse - 1] = `${chapter[verse - 1] ?? ''} ${text}`;
    }
  }

  const clean = Array.from(chapters, (c) =>
    Array.from(c ?? [], (t) => (t ?? '').replace(/\s+/g, ' ').replace(/ ([,.;:!?”’])/g, '$1').trim()),
  );
  verses += clean.flat().filter(Boolean).length;
  books += 1;
  writeFileSync(join(target, `${code}.json`), JSON.stringify(clean));
}
console.log(`[scripture] ${books} books, ${verses} verses`);
