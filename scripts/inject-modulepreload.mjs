// 1. Lists every page chunk in dist/precache-assets.js so all pages open offline after one visit.
// 2. Injects <link rel="modulepreload"> for entry chunks into dist/index.html.
// Runs automatically as the postbuild npm hook.

import { readFileSync, writeFileSync, readdirSync, existsSync } from 'fs';
import { join } from 'path';

const distAssetsDir = './dist/assets';
if (!existsSync(distAssetsDir)) {
  console.log('[modulepreload] No dist/assets directory found: skipping.');
  process.exit(0);
}

const distAssets = readdirSync(distAssetsDir);

// Workers and the WASM runtime stay out: they are large and only dictation needs them.
const offlineAssets = distAssets
  .filter((f) => /\.(js|css)$/.test(f) || f.startsWith('burning-bush-'))
  .filter((f) => !f.includes('.worker-'))
  .map((f) => `/assets/${f}`);
const listPath = join('./dist', 'precache-assets.js');
const list = readFileSync(listPath, 'utf8');
if (!list.includes('self.BUILD_ASSETS = [];')) {
  throw new Error('[precache] BUILD_ASSETS placeholder missing from dist/precache-assets.js');
}
const { build } = JSON.parse(readFileSync(join('./dist', 'version.json'), 'utf8'));
writeFileSync(
  listPath,
  list
    .replace('self.BUILD_ASSETS = [];', `self.BUILD_ASSETS = ${JSON.stringify(offlineAssets)};`)
    .replace("self.BUILD_ID = '';", `self.BUILD_ID = ${JSON.stringify(build)};`),
);
console.log(`[precache] Listed ${offlineAssets.length} assets for offline use.`);

// One index.html serves every route. Only what all of them need belongs here: preloading HomePage
// made visitors to the public pages download the whole Scripture library.
const chunks = ['App-'];

const preloads = chunks
  .map((prefix) => {
    const file = distAssets.find((f) => f.startsWith(prefix) && f.endsWith('.js'));
    return file ? `  <link rel="modulepreload" href="/assets/${file}" />` : null;
  })
  .filter(Boolean)
  .join('\n');

if (!preloads) {
  console.log('[modulepreload] No matching chunks found: skipping.');
  process.exit(0);
}

const htmlPath = join('./dist', 'index.html');
const html = readFileSync(htmlPath, 'utf8');
if (!html.includes('link rel="modulepreload" href="/assets/App-')) {
  const updated = html.replace('</head>', `${preloads}\n</head>`);
  writeFileSync(htmlPath, updated);
  console.log('[modulepreload] Injected:\n' + preloads);
}
