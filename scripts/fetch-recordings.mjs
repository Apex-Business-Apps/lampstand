// Puts the recorded readings into dist/recordings, after a build and before a deploy.
//
// They are kept as release files instead of in git, where they would weigh down every clone for good.
// scripts/recordings.lock.json names each file and its fingerprint, so a deploy can only ever ship the
// recordings that were checked. A file that is missing or altered stops the deploy, and the release
// that is already live stays as it is.
//
// Usage: node scripts/fetch-recordings.mjs [folder with the files, instead of the release]

import { createHash } from 'crypto';
import { execFileSync } from 'child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { listReadings } from './list-readings.mjs';

const TRIES = 4;
const { release, files, voices } = JSON.parse(readFileSync('scripts/recordings.lock.json', 'utf8'));
const local = process.argv[2];

async function bring(name) {
  if (local) return readFileSync(join(local, name));
  const url = `https://github.com/Apex-Business-Apps/lampstand/releases/download/${release}/${name}`;
  for (let attempt = 1; ; attempt += 1) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${res.status} for ${url}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (error) {
      if (attempt === TRIES) throw error;
      await new Promise((resolve) => setTimeout(resolve, 2000 * 2 ** attempt));
    }
  }
}

if (!existsSync('dist/index.html')) throw new Error('Build the app first: npm run build');
mkdirSync('dist/recordings', { recursive: true });
const work = mkdtempSync(join(tmpdir(), 'recordings-'));
try {
  for (const { name, sha256 } of files) {
    const bytes = await bring(name);
    const found = createHash('sha256').update(bytes).digest('hex');
    if (found !== sha256) throw new Error(`${name} is not the file that was checked: ${found}`);
    writeFileSync(join(work, name), bytes);
    execFileSync('tar', ['-xf', join(work, name), '-C', 'dist/recordings']);
    console.log(`[recordings] ${name}: ${(bytes.length / 1e6).toFixed(0)} MB`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}

// A reading edited since the last recording is read by the device until it is recorded again.
const readings = await listReadings();
for (const group of new Set(readings.map((reading) => reading.group))) {
  const wanted = readings.filter((reading) => reading.group === group);
  const missing = wanted.filter(({ name }) => !voices.every((voice) => existsSync(`dist/recordings/${voice}/${name}.mp3`)));
  console.log(`[recordings] ${group}: ${wanted.length - missing.length} of ${wanted.length} recorded`);
}
