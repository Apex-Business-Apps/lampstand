/**
 * Reads aloud with the voices a device already has, as naturally as it can. No service and no cost.
 * This is the voice of the companion when its own is out of reach, and of a reading that has no
 * recording at hand. Some browsers also offer voices that send the words to their maker's servers.
 * Those are never used.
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

/** The most natural English voice for this gender that runs on the device itself. */
export function chooseVoice(voices: SpeechSynthesisVoice[], gender: VoiceGender, language = 'en-US'): SpeechSynthesisVoice | null {
  const allowed = voices.filter((voice) => voice.localService && /^en\b/i.test(voice.lang.replace('_', '-')));
  return allowed.sort((a, b) => scoreVoice(b, gender, language) - scoreVoice(a, gender, language))[0] ?? null;
}

// Most browsers fill the list a moment after it is first asked for, so ask early.
if (typeof window !== 'undefined') window.speechSynthesis?.getVoices?.();

let reading: symbol | null = null;
/** True from the first word to the last, through the pauses in between. */
export const isReadingAloud = () => reading !== null;

/** Says that a reading is under way. Call what it returns when the reading is over. */
export function beginReading(): () => void {
  const mine = Symbol('reading');
  reading = mine;
  return () => {
    if (reading === mine) reading = null;
  };
}

const PAUSE_AFTER_SENTENCE_MS = 180;
const PAUSE_AFTER_SECTION_MS = 750;
const WAIT_FOR_VOICES_MS = 1500;
/** A voice that has not made a sound by now is not going to. */
const WAIT_FOR_SOUND_MS = 8000;

export interface DeviceReading {
  /** Each section is a thought of its own: a verse, a reflection, a prayer. */
  sections: string[];
  gender?: VoiceGender;
  rate?: number;
  onStart?: () => void;
  /** `wasHeard` is false when the device has no voice of its own, or its voice never made a sound. */
  onEnd?: (wasHeard: boolean) => void;
}

/** Some browsers list their voices only a moment after they are first asked. */
function whenVoicesAreKnown(synth: SpeechSynthesis, then: () => void): () => void {
  if ((synth.getVoices?.() ?? []).length > 0) {
    then();
    return () => {};
  }
  let isDone = false;
  const go = () => {
    if (isDone) return;
    isDone = true;
    clearTimeout(timer);
    synth.removeEventListener?.('voiceschanged', go);
    then();
  };
  const timer = setTimeout(go, WAIT_FOR_VOICES_MS);
  synth.addEventListener?.('voiceschanged', go);
  return () => {
    isDone = true;
    clearTimeout(timer);
    synth.removeEventListener?.('voiceschanged', go);
  };
}

/** Starts reading, and returns a way to stop. Stopping does not call `onEnd`. */
export function readWithDevice({ sections, gender = 'male', rate = 0.95, onStart, onEnd }: DeviceReading): () => void {
  const synth = typeof window === 'undefined' ? undefined : window.speechSynthesis;
  const pieces = sections
    .map((section) => sentencesForVoice(formatForVoice(section)))
    .filter((sentences) => sentences.length > 0)
    .flatMap((sentences) => sentences.map((text, i) => ({ text, endsSection: i === sentences.length - 1 })));

  const finish = beginReading();
  let voice: SpeechSynthesisVoice | null = null;
  let isStopped = false;
  let isGivenUp = false;
  let wasHeard = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let stopWaiting = () => {};

  const stop = () => {
    isStopped = true;
    stopWaiting();
    clearTimeout(timer);
    finish();
    synth?.cancel();
  };
  // Never before this function has returned, so that a caller can hold on to the way to stop.
  const end = () => {
    finish();
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!isStopped) onEnd?.(wasHeard);
    }, 0);
  };
  if (!synth || pieces.length === 0) {
    end();
    return stop;
  }
  const heard = () => {
    if (wasHeard || isStopped || isGivenUp) return;
    wasHeard = true;
    clearTimeout(timer);
    onStart?.();
  };

  const say = (index: number) => {
    if (isStopped) return;
    const piece = pieces[index];
    if (!piece || !voice) {
      end();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(piece.text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = rate;
    utterance.pitch = 1;
    utterance.onstart = heard;
    let isDone = false;
    const next = () => {
      if (isDone || isStopped || isGivenUp) return;
      isDone = true;
      clearTimeout(timer);
      timer = setTimeout(() => say(index + 1), piece.endsSection ? PAUSE_AFTER_SECTION_MS : PAUSE_AFTER_SENTENCE_MS);
    };
    utterance.onend = () => {
      heard();
      next();
    };
    // One sentence that a voice cannot say should not end the prayer.
    utterance.onerror = next;
    synth.speak(utterance);
    if (!wasHeard) {
      timer = setTimeout(() => {
        synth.cancel();
        isGivenUp = true;
        end();
      }, WAIT_FOR_SOUND_MS);
    }
  };
  synth.cancel();
  stopWaiting = whenVoicesAreKnown(synth, () => {
    voice = chooseVoice(synth.getVoices?.() ?? [], gender, navigator.language || 'en-US');
    say(0);
  });

  return stop;
}
