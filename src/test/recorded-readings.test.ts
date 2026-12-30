import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CONTENT_PASSAGES, DAILY_LIGHT_LIBRARY } from '@/data/contentLibrary';
import { KIDS_STORIES } from '@/data/kidsStories';
import { buildGroundedSermon } from '@/data/sermonLibrary';
import { isReadingAloud } from '@/lib/voice/deviceVoice';
import { readAloud } from '@/lib/voice/readAloud';
import { dailyLightReading, kidsReading, recordingName, recordingPath, sermonReading } from '@/lib/voice/readings';
import type { ToneStyle } from '@/types';

const TONES: ToneStyle[] = ['gentle', 'balanced', 'traditional'];
const letters = (text: string) => text.replace(/[^\p{L}\p{N}]/gu, '');

describe('what is recorded', () => {
  it('says every word that the page shows', () => {
    for (const day of DAILY_LIGHT_LIBRARY) {
      expect(letters(dailyLightReading(day).flat().join(''))).toBe(letters(`${day.passage.reference}${day.passage.text}${day.reflection}Let us pray${day.prayer}`));
    }
    for (const passage of CONTENT_PASSAGES) {
      for (const tone of TONES) {
        const sermon = buildGroundedSermon(passage, tone);
        const said = letters(sermonReading(sermon).flat().join(''));
        expect(said).toBe(letters(`${sermon.title.replace('Meditation: ', '')}${passage.reference}${passage.text}${sermon.reflection}Why this matters today${sermon.relevance}Let us pray${sermon.prayer}`));
      }
    }
    for (const story of KIDS_STORIES) expect(letters(kidsReading(story).flat().join(''))).toContain(letters(story.story));
  });

  it('gives different words different names, and shares what a change of tone does not touch', () => {
    const names = new Map<string, string>();
    const parts = [
      ...DAILY_LIGHT_LIBRARY.flatMap(dailyLightReading),
      ...KIDS_STORIES.flatMap(kidsReading),
      ...CONTENT_PASSAGES.flatMap((p) => TONES.flatMap((tone) => sermonReading(buildGroundedSermon(p, tone)))),
    ];
    for (const part of parts) {
      const words = part.join('\n');
      expect(names.get(recordingName(part)) ?? words).toBe(words);
      names.set(recordingName(part), words);
    }
    const [gentle, traditional] = (['gentle', 'traditional'] as const).map((tone) => sermonReading(buildGroundedSermon(CONTENT_PASSAGES[0], tone)).map(recordingName));
    expect(gentle.filter((name) => !traditional.includes(name))).toHaveLength(1);
  });

  it('is listed with a fingerprint, so a deploy ships only what was checked', () => {
    const lock = JSON.parse(readFileSync('scripts/recordings.lock.json', 'utf8'));
    expect(lock.voices).toEqual(['michael', 'heart']);
    for (const { name, sha256 } of lock.files) {
      expect(name).toMatch(/^[a-z0-9-]+\.tar$/);
      expect(sha256).toMatch(/^[0-9a-f]{64}$/);
    }
  });
});

describe('reading aloud', () => {
  const reading = [['One.', 'Two.'], ['Three.']];
  let sounds: string[];
  let playing: { onended: (() => void) | null; onplaying: (() => void) | null; onerror: (() => void) | null; pause: () => void } | null;
  const hold = (audio: NonNullable<typeof playing>) => { playing = audio; };
  const spoken: string[] = [];
  const fetched = vi.fn();
  const settled = () => new Promise((resolve) => setTimeout(resolve, 0));

  beforeEach(() => {
    sounds = [];
    spoken.length = 0;
    playing = null;
    fetched.mockReset().mockImplementation(async () => new Response(new Blob(['sound'], { type: 'audio/mpeg' }), { headers: { 'content-type': 'audio/mpeg' } }));
    let url = 0;
    vi.stubGlobal('fetch', fetched);
    vi.stubGlobal('URL', Object.assign(URL, { createObjectURL: () => `blob:${(url += 1)}`, revokeObjectURL: () => {} }));
    vi.stubGlobal('Audio', class {
      src = '';
      onended = null;
      onplaying = null;
      onerror = null;
      pause = vi.fn();
      constructor() { hold(this); }
      play() { sounds.push(this.src); return Promise.resolve(); }
    });
    vi.stubGlobal('SpeechSynthesisUtterance', class { onstart?: () => void; onend?: () => void; constructor(public text: string) {} });
    vi.stubGlobal('speechSynthesis', {
      cancel: () => {},
      getVoices: () => [{ name: 'Daniel', lang: 'en-GB', localService: true, voiceURI: 'd', default: true }],
      speak: (u: { text: string; onstart?: () => void; onend?: () => void }) => {
        if (!u.text) return;
        spoken.push(u.text);
        u.onstart?.();
        u.onend?.();
      },
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it('plays each recording in turn, in the voice that was chosen', async () => {
    const [onStart, onEnd] = [vi.fn(), vi.fn()];
    readAloud({ reading, title: 'T', gender: 'female', onStart, onEnd });
    // A phone lets sound begin only during the tap itself, so something plays before any file arrives.
    expect(sounds).toHaveLength(1);
    await settled();
    expect(onStart).not.toHaveBeenCalled();
    expect(fetched.mock.calls.map(([path]) => path)).toEqual(reading.map((part) => recordingPath(part, 'female')));
    expect(fetched.mock.calls[0][0]).toMatch(/^\/recordings\/heart\/[0-9a-z]+-[0-9a-z]+\.mp3$/);
    playing!.onplaying!();
    expect(onStart).toHaveBeenCalledTimes(1);
    expect(isReadingAloud()).toBe(true);
    playing!.onended!();
    await settled();
    expect(sounds).toHaveLength(3);
    playing!.onended!();
    await settled();
    expect(onEnd).toHaveBeenCalledWith(true);
    expect(isReadingAloud()).toBe(false);
    expect(spoken).toEqual([]);
  });

  it.each([
    ['offline', async () => { throw new TypeError('offline'); }],
    ['it was never recorded', async () => new Response('', { status: 404 })],
    ['the page itself is sent instead', async () => new Response('<html>', { headers: { 'content-type': 'text/html' } })],
  ])('hands over to the device when %s', async (_, answer) => {
    fetched.mockImplementation(answer);
    const onEnd = vi.fn();
    readAloud({ reading, title: 'T', onEnd });
    await vi.waitFor(() => expect(onEnd).toHaveBeenCalledWith(true), { timeout: 4000 });
    expect(spoken).toEqual(['One.', 'Two.', 'Three.']);
  });

  it('stops at once, and stays stopped', async () => {
    const onEnd = vi.fn();
    const stop = readAloud({ reading, title: 'T', onEnd });
    await settled();
    stop();
    await settled();
    expect(playing!.pause).toHaveBeenCalled();
    expect(sounds).toHaveLength(2);
    expect(spoken).toEqual([]);
    expect(onEnd).not.toHaveBeenCalled();
    expect(isReadingAloud()).toBe(false);
  });

  it('stops while a file is still on its way', async () => {
    let arrive = () => {};
    fetched.mockImplementation(() => new Promise((resolve) => { arrive = () => resolve(new Response(new Blob(['s']), { headers: { 'content-type': 'audio/mpeg' } })); }));
    const stop = readAloud({ reading, title: 'T' });
    stop();
    arrive();
    await settled();
    expect(sounds).toHaveLength(1);
  });
});
