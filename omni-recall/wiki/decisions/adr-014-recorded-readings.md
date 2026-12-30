# ADR-014: Readings Are Recorded Once and Served as Files

## Status: Accepted

## Context
Listen on Daily Light and Sermon Mode used whatever voice the phone had, which was often robotic (debugging entry 22). ElevenLabs has an allowance too small for everyone's daily reading.

## Decision
1. `src/lib/voice/readings.ts` is the single list of what is read aloud. It names each recording after its words, so a recording can never say something other than what is on the page.
2. `scripts/list-readings.mjs` writes that list, and `scripts/record-readings.py` records it with Kokoro-82M (Apache-2.0). It holds the pronunciations that the voice would get wrong, such as Job, Colossians, and the Greek and Hebrew words.
3. The recordings live on the `recordings` branch, which holds nothing else (chosen by the owner, because the session that built this could not create releases). `scripts/recordings.lock.json` names one exact commit of it, and `scripts/fetch-recordings.mjs` puts that commit's files into `dist/recordings` during the production deploy. If it cannot, the deploy stops, and the live release stays.
4. `src/lib/voice/readAloud.ts` plays them. It plays a moment of silence during the tap itself, because phones let sound begin only then.
5. When a recording cannot be reached, a voice that runs on the device reads from there to the end. With neither, the page says so.

## Recording again after an edit
    node scripts/list-readings.mjs readings.json
    python scripts/record-readings.py readings.json MODEL_FOLDER OUT_FOLDER
Only readings with new words are recorded. Listen, add them to the `recordings` branch, and put the new commit in the lock file.

A speech recogniser cannot hear a word said the wrong one of two ways, such as the verb and the adjective "perfect". Read those words in their sentences, and write the right sound into `SAY_HERE` in `scripts/record-readings.py`. A corrected sound does not change a recording's name, so delete the old file first.

## Consequences
- The companion's replies are new each time and cannot be recorded. ElevenLabs reads them, then a voice on the device.
- Local builds, previews, and Capacitor builds have no recordings unless the fetch script is run, and use the device's voice.
- Ruled out: Groq's free voice (3,600 tokens a day for the whole app, https://console.groq.com/docs/rate-limits) and a voice model on the phone (about 90 MB to download).
