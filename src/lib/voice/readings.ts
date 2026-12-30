/**
 * What is read aloud on each page, and the name of the recording that holds it.
 *
 * These texts never change from one listener to the next, so each was recorded once with an open
 * synthetic voice (scripts/record-readings.py). A recording is named after the exact words it holds. When a
 * text is edited its old recording is no longer found, and the voice on the device reads the new
 * words until they are recorded, so nobody ever hears something other than what is on the page.
 */
import { hashString } from '@/data/contentLibrary';
import { TONE_SUFFIX } from '@/data/toneSuffix';
import type { VoiceGender } from '@/lib/voice/deviceVoice';
import type { DailyLight, ScripturePassage, Sermon } from '@/types';

/** One recording. Each entry is a thought of its own: a verse, a reflection, a prayer. */
export type ReadingPart = string[];
export type Reading = ReadingPart[];

export const RECORDED_VOICES: Record<VoiceGender, string> = { male: 'michael', female: 'heart' };

const paragraphs = (text: string) => text.split(/\n{2,}/).filter(Boolean);
const asSentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);

export function dailyLightReading({ passage, reflection, prayer }: Pick<DailyLight, 'passage' | 'reflection' | 'prayer'>): Reading {
  return [[asSentence(passage.reference), passage.text, ...paragraphs(reflection), `Let us pray. ${prayer}`]];
}

export function kidsReading({ passage, story, activity }: { passage: ScripturePassage; story: string; activity: string }): Reading {
  return [[asSentence(passage.reference), passage.text, 'What does this mean?', story, 'Try this!', activity]];
}

/** The closing line that follows the listener's tone is a recording of its own, shared by every sermon. */
export function sermonReading({ title, passage, reflection, relevance, prayer }: Sermon): Reading {
  const closing = Object.values(TONE_SUFFIX).find((line) => reflection.endsWith(line));
  const body = closing ? reflection.slice(0, -closing.length).trim() : reflection;
  return [
    [asSentence(title.replace(/^Meditation: /, '')), asSentence(passage.reference), passage.text],
    paragraphs(body),
    ...(closing ? [[closing]] : []),
    ['Why this matters today.', ...paragraphs(relevance), ...(prayer ? [`Let us pray. ${prayer}`] : [])],
  ];
}

export function recordingName(part: ReadingPart): string {
  const words = part.join('\n');
  return `${(hashString(words) >>> 0).toString(36)}-${words.length.toString(36)}`;
}

export const recordingPath = (part: ReadingPart, gender: VoiceGender) => `/recordings/${RECORDED_VOICES[gender]}/${recordingName(part)}.mp3`;
