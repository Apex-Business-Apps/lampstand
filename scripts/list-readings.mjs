// Lists everything that is read aloud, with the name of its recording and the words as a voice should
// say them. scripts/record-readings.py records from this list, and scripts/fetch-recordings.mjs checks against it.
//
// Usage: node scripts/list-readings.mjs readings.json

import { writeFileSync } from 'fs';
import { pathToFileURL } from 'url';
import { createServer } from 'vite';

export async function listReadings() {
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
  try {
    const { CONTENT_PASSAGES, DAILY_LIGHT_LIBRARY } = await vite.ssrLoadModule('/src/data/contentLibrary.ts');
    const { buildGroundedSermon } = await vite.ssrLoadModule('/src/data/sermonLibrary.ts');
    const { KIDS_STORIES } = await vite.ssrLoadModule('/src/data/kidsStories.ts');
    const { dailyLightReading, kidsReading, sermonReading, recordingName } = await vite.ssrLoadModule('/src/lib/voice/readings.ts');
    const { formatForVoice, sentencesForVoice } = await vite.ssrLoadModule('/src/lib/voice/spokenText.ts');

    const groups = {
      daily: DAILY_LIGHT_LIBRARY.map(dailyLightReading),
      kids: KIDS_STORIES.map(kidsReading),
      sermons: CONTENT_PASSAGES.flatMap((passage) => ['gentle', 'balanced', 'traditional'].map((tone) => sermonReading(buildGroundedSermon(passage, tone)))),
    };
    const readings = new Map();
    for (const [group, list] of Object.entries(groups)) {
      for (const part of list.flat()) {
        const name = recordingName(part);
        const known = readings.get(name);
        if (known && known.words !== part.join('\n')) throw new Error(`Two texts share the name ${name}`);
        readings.set(name, known ?? { name, group, words: part.join('\n'), sections: part.map((thought) => sentencesForVoice(formatForVoice(thought))) });
      }
    }
    return [...readings.values()].map(({ name, group, sections }) => ({ name, group, sections }));
  } finally {
    await vite.close();
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const readings = await listReadings();
  writeFileSync(process.argv[2], JSON.stringify(readings));
  for (const group of new Set(readings.map((r) => r.group))) {
    const some = readings.filter((r) => r.group === group);
    console.log(`${group}: ${some.length} recordings, ${some.reduce((n, r) => n + r.sections.flat().join(' ').length, 0)} characters`);
  }
}
