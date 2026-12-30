// Writes src/data/year/passages.json: the Scripture for every note in src/data/year,
// copied from the World English Bible files in public/scripture.
//
// Usage: node scripts/build-year-passages.mjs

import { readFileSync, writeFileSync } from 'fs';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
try {
  const { YEAR_NOTES } = await vite.ssrLoadModule('/src/data/year/notes.ts');
  const { parseReference, buildPassage } = await vite.ssrLoadModule('/src/lib/scripture.ts');
  const passages = YEAR_NOTES.map(({ reference }) => {
    const parsed = parseReference(reference);
    const chapters = parsed && JSON.parse(readFileSync(`./public/scripture/${parsed.code}.json`, 'utf8'));
    const passage = parsed && buildPassage(parsed, chapters);
    if (!passage || passage.reference !== reference) throw new Error(`Cannot build ${reference}`);
    return passage;
  });
  writeFileSync('./src/data/year/passages.json', `${JSON.stringify(passages, null, 1)}\n`);
  console.log(`[year] ${passages.length} passages`);
} finally {
  await vite.close();
}
