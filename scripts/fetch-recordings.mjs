// Puts the recorded readings into dist/recordings, after a build and before a deploy.
//
// They live on the "recordings" branch, which holds nothing else, so that the code stays small.
// scripts/recordings.lock.json names the exact commit whose files were checked. Git proves that they
// are unaltered, and new audio on that branch changes nothing until the lock file names it. When the
// commit cannot be brought in, the deploy stops, and the release that is already live stays as it is.
//
// Usage: node scripts/fetch-recordings.mjs

import { execFileSync } from 'child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { listReadings } from './list-readings.mjs';

const TRIES = 4;
const { commit, voices } = JSON.parse(readFileSync('scripts/recordings.lock.json', 'utf8'));
const run = (command, ...args) => execFileSync(command, args, { stdio: ['ignore', 'inherit', 'inherit'] });

async function bring() {
  for (let attempt = 1; ; attempt += 1) {
    try {
      run('git', 'fetch', '--quiet', '--depth', '1', '--no-tags', 'origin', commit);
      return;
    } catch (error) {
      if (attempt === TRIES) throw error;
      await new Promise((resolve) => setTimeout(resolve, 2000 * 2 ** attempt));
    }
  }
}

if (!existsSync('dist/index.html')) throw new Error('Build the app first: npm run build');
if (commit) {
  await bring();
  const work = mkdtempSync(join(tmpdir(), 'recordings-'));
  try {
    const file = join(work, 'recordings.tar');
    run('git', 'archive', '--format=tar', `--output=${file}`, commit, ...voices);
    rmSync('dist/recordings', { recursive: true, force: true });
    mkdirSync('dist/recordings');
    run('tar', '-xf', file, '-C', 'dist/recordings');
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

// A reading edited since the last recording is read by the device until it is recorded again.
const readings = await listReadings();
for (const group of new Set(readings.map((reading) => reading.group))) {
  const wanted = readings.filter((reading) => reading.group === group);
  const missing = wanted.filter(({ name }) => !voices.every((voice) => existsSync(`dist/recordings/${voice}/${name}.mp3`)));
  console.log(`[recordings] ${group}: ${wanted.length - missing.length} of ${wanted.length} recorded`);
}
