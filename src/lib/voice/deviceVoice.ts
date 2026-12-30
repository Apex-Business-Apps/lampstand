/**
 * Reads aloud with the voices a device already has, as naturally as it can. No service and no cost.
 *
 * Left alone, a browser uses its default voice, often the oldest one installed, and is handed a wall
 * of text it reads without breathing. This chooses the best voice there is, says references and
 * names the way a person would, and pauses between thoughts. Short pieces also avoid a fault in
 * Chrome that cuts a long reading off after a few seconds.
 */
import { formatForVoice, sentencesForVoice } from '@/lib/voice/spokenText';

export type VoiceGender = 'male' | 'female';

const FEMALE = /\b(female|woman|samantha|ava|allison|susan|zoe|karen|moira|tessa|fiona|serena|kate|stephanie|matilda|catherine|nora|joelle|aria|jenny|michelle|emma|sonia|libby|clara|natasha|neerja|zira|hazel|heera|sfg|tpf|iob|iog|gba|gbc|gbg|fis|\S*smtf\w*)\b/i;
const MALE = /\b(male|man|daniel|alex|tom|aaron|evan|nathan|oliver|arthur|gordon|lee|rishi|fred|guy|davis|andrew|brian|christopher|eric|roger|steffan|ryan|thomas|liam|william|prabhat|david|mark|george|james|iol|iom|tpd|rjs|gbb|gbd|\S*smtm\w*)\b/i;
/** Jokes and relics that ship with some systems. */
const UNFIT = /espeak|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|compact/i;

function scoreVoice(voice: SpeechSynthesisVoice, gender: VoiceGender, language: string): number {
  const name = `${voice.name} ${voice.voiceURI}`;
  const locale = voice.lang.replace('_', '-').toLowerCase();
  let score = 0;
  if (/natural|neural/i.test(name)) score += 60;
  if (/premium/i.test(name)) score += 55;
  if (/enhanced/i.test(name)) score += 45;
  if (/-network\b|online/i.test(name) || !voice.localService) score += 30;
  if (/google/i.test(name)) score += 15;
  if (/siri/i.test(name)) score += 40;
  if (UNFIT.test(name)) score -= 100;
  if (locale === language.toLowerCase()) score += 12;
  else if (/^en-(us|gb|ca)/.test(locale)) score += 8;
  if ((gender === 'female' ? FEMALE : MALE).test(name)) score += 20;
  else if ((gender === 'female' ? MALE : FEMALE).test(name)) score -= 20;
  if (voice.default) score += 1;
  return score;
}

/**
 * The most natural English voice for this gender. With `isPrivate`, voices that send the words to a
 * server are passed over, because a reply to someone's trouble should not travel further than it has.
 */
export function chooseVoice(
  voices: SpeechSynthesisVoice[],
  gender: VoiceGender,
  { isPrivate = false, language = 'en-US' } = {},
): SpeechSynthesisVoice | null {
  const english = voices.filter((voice) => /^en\b/i.test(voice.lang.replace('_', '-')));
  const allowed = isPrivate ? english.filter((voice) => voice.localService) : english;
  return [...allowed].sort((a, b) => scoreVoice(b, gender, language) - scoreVoice(a, gender, language))[0] ?? null;
}

// Most browsers fill the list a moment after it is first asked for, so ask early.
if (typeof window !== 'undefined') window.speechSynthesis?.getVoices?.();

let reading: symbol | null = null;
/** True from the first word to the last, through the pauses in between. */
export const isReadingAloud = () => reading !== null;

const PAUSE_AFTER_SENTENCE_MS = 180;
const PAUSE_AFTER_SECTION_MS = 750;

export interface DeviceReading {
  /** Each section is a thought of its own: a verse, a reflection, a prayer. */
  sections: string[];
  gender?: VoiceGender;
  rate?: number;
  isPrivate?: boolean;
  onStart?: () => void;
  onEnd?: () => void;
}

/** Starts reading, and returns a way to stop. Stopping does not call `onEnd`. */
export function readWithDevice({ sections, gender = 'male', rate = 0.95, isPrivate, onStart, onEnd }: DeviceReading): () => void {
  const synth = typeof window === 'undefined' ? undefined : window.speechSynthesis;
  const pieces = sections
    .map((section) => sentencesForVoice(formatForVoice(section)))
    .filter((sentences) => sentences.length > 0)
    .flatMap((sentences) => sentences.map((text, i) => ({ text, endsSection: i === sentences.length - 1 })));
  if (!synth || pieces.length === 0) {
    onEnd?.();
    return () => {};
  }

  synth.cancel();
  const voice = chooseVoice(synth.getVoices?.() ?? [], gender, { isPrivate, language: navigator.language || 'en-US' });
  const mine = Symbol('reading');
  reading = mine;
  const finish = () => {
    if (reading === mine) reading = null;
  };
  let isStopped = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const say = (index: number) => {
    if (isStopped) return;
    const piece = pieces[index];
    if (!piece) {
      finish();
      onEnd?.();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(piece.text);
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang ?? 'en-US';
    utterance.rate = rate;
    utterance.pitch = 1;
    if (index === 0) utterance.onstart = () => onStart?.();
    let isDone = false;
    const next = () => {
      if (isDone || isStopped) return;
      isDone = true;
      timer = setTimeout(() => say(index + 1), piece.endsSection ? PAUSE_AFTER_SECTION_MS : PAUSE_AFTER_SENTENCE_MS);
    };
    utterance.onend = next;
    // One sentence that a voice cannot say should not end the prayer.
    utterance.onerror = next;
    synth.speak(utterance);
  };
  say(0);

  return () => {
    isStopped = true;
    clearTimeout(timer);
    finish();
    synth.cancel();
  };
}
