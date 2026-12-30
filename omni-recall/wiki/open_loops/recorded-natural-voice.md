# Open Loop: Recorded Natural Voice

## Status: Open, waiting for the owner to choose voices
## Opened: 2026-12-30

## Finding
The texts of Daily Light, Sermon Mode, and Kids Corner are fixed, so they can be recorded once with an open voice and served as plain files. No service is called when someone listens, and it sounds the same on every phone.

- **Voice**: Kokoro-82M, Apache-2.0 (https://huggingface.co/hexgrad/Kokoro-82M, read 2026-12-30).
- **Measured on 4 cores**: about 3 times faster than real time. Five voices read one Daily Light text; a speech recogniser matched 98.5 to 100% of the words.
- **Size**: about 14 hours of audio for each voice, about 200 MB at 32 kbps. Daily Light and Kids Corner alone are about 4 hours, about 58 MB.
- **Hosting**: Cloudflare says static assets cost nothing to store or request, up to 20,000 files of 25 MB each on the free plan (https://developers.cloudflare.com/workers/static-assets/billing-and-limitations, read as a search extract).
- **Keep recordings out of git**: they would weigh down every clone for good. Hold them as release files and add them at deploy.

## Not covered by recording
The companion's replies are new each time. ElevenLabs answers them until its allowance runs out. Groq lists 3,600 tokens a day for its voice model on the free tier, for the whole app (https://console.groq.com/docs/rate-limits), which is too little. An open voice that runs on the phone is possible as an optional download of about 90 MB.
