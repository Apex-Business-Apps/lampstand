import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { chooseVoice, isReadingAloud, readWithDevice } from '@/lib/voice/deviceVoice';
import { formatForVoice, sentencesForVoice } from '@/lib/voice/spokenText';
import { isInTheMiddleOfSomething } from '@/lib/pwa/appUpdates';
import { CONTENT_PASSAGES, DAILY_LIGHT_LIBRARY } from '@/data/contentLibrary';

const voice = (name: string, lang = 'en-US', localService = true, isDefault = false) =>
  ({ name, lang, localService, voiceURI: name, default: isDefault }) as SpeechSynthesisVoice;

describe('choosing a voice', () => {
  it.each([
    ['Windows', [voice('Microsoft Zira - English (United States)', 'en-US', true, true), voice('Microsoft David - English (United States)'), voice('Microsoft Andrew (Natural) - English (United States)')], 'Andrew'],
    ['Mac', [voice('Albert', 'en-US', true, true), voice('Fred'), voice('Daniel', 'en-GB'), voice('Evan (Enhanced)'), voice('Samantha')], 'Evan'],
    ['Linux', [voice('eSpeak English', 'en-US', true, true), voice('English (America)')], 'English (America)'],
  ])('prefers the natural one on %s', (_, voices, expected) => {
    expect(chooseVoice(voices, 'male')?.name).toContain(expected);
  });

  it('follows the choice of a female voice', () => {
    const voices = [voice('Microsoft Andrew (Natural)'), voice('Microsoft Jenny (Natural)')];
    expect(chooseVoice(voices, 'female')?.name).toContain('Jenny');
  });

  it('never uses a voice that sends the words away, however good', () => {
    const voices = [voice('Google UK English Male', 'en-GB', false), voice('Daniel', 'en-GB')];
    expect(chooseVoice(voices, 'male')?.name).toBe('Daniel');
    expect(chooseVoice([voices[0]], 'male')).toBeNull();
  });

  it('never reads English with a voice made for another language', () => {
    expect(chooseVoice([voice('Thomas', 'fr-FR')], 'male')).toBeNull();
  });
});

describe('words made ready to be spoken', () => {
  it.each([
    ['John 3:16', 'John, chapter 3, verse 16'],
    ['1 John 4:9-10 (WEB)', 'First John, chapter 4, verses 9 to 10'],
    ['Psalm 23:1-4', 'Psalm 23, verses 1 to 4'],
    ['Song of Solomon 2:1', 'Song of Solomon, chapter 2, verse 1'],
    ['"The LORD is my shepherd; I shall lack nothing."', 'The Lord is my shepherd; I shall lack nothing.'],
    ['He said, \u2018Peace! Be still!\u2019 It\u2019s done.', 'He said, Peace! Be still! It\u2019s done.'],
    ['It bears fruit (karpos). Three virtues (faith, hope, love) remain.', 'It bears fruit, karpos. Three virtues, faith, hope, love, remain.'],
  ])('says "%s" the way a person would', (written, spoken) => expect(formatForVoice(written)).toBe(spoken));

  it('breaks everything in the library into short breaths, and loses no word', () => {
    const letters = (text: string) => text.replace(/[^\p{L}\p{N}]/gu, '');
    const texts = [...CONTENT_PASSAGES.map((p) => p.text), ...DAILY_LIGHT_LIBRARY.flatMap((d) => [d.reflection, d.prayer])];
    for (const text of texts) {
      const spoken = formatForVoice(text);
      const pieces = sentencesForVoice(spoken);
      expect(letters(pieces.join(' '))).toBe(letters(spoken));
      for (const piece of pieces) expect(piece.length, piece).toBeLessThan(400);
    }
  });
});

describe('reading', () => {
  let spoken: Array<{ text: string; pitch: number; onend: () => void; onerror: () => void; onstart?: () => void }>;
  const cancel = vi.fn();
  let voices = [voice('Daniel', 'en-GB')];
  beforeEach(() => {
    voices = [voice('Daniel', 'en-GB')];
    vi.useFakeTimers();
    spoken = [];
    cancel.mockClear();
    vi.stubGlobal('SpeechSynthesisUtterance', class { constructor(public text: string) {} });
    vi.stubGlobal('speechSynthesis', { speak: (u: never) => spoken.push(u), cancel, getVoices: () => voices, speaking: false });
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });
  const finishAll = () => {
    for (let i = 0; i < 20 && i < spoken.length; i += 1) {
      spoken[i].onend();
      vi.advanceTimersByTime(1000);
    }
  };

  it('reads each thought in turn, with a natural pitch, and says when it is done', () => {
    const onEnd = vi.fn();
    readWithDevice({ sections: ['John 11:35', 'Jesus wept.', 'He knew. He came.'], onEnd });
    expect(spoken).toHaveLength(1);
    finishAll();
    expect(spoken.map((u) => u.text)).toEqual(['John, chapter 11, verse 35', 'Jesus wept.', 'He knew.', 'He came.']);
    expect(spoken.every((u) => u.pitch === 1)).toBe(true);
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(onEnd).toHaveBeenCalledWith(true);
  });

  it('says so when the device has no voice of its own', () => {
    voices = [voice('Google UK English Male', 'en-GB', false)];
    const onEnd = vi.fn();
    readWithDevice({ sections: ['One.'], onEnd });
    // Not before the caller holds the way to stop, or it would hold on to a reading that is over.
    expect(onEnd).not.toHaveBeenCalled();
    vi.advanceTimersByTime(0);
    expect(spoken).toHaveLength(0);
    expect(onEnd).toHaveBeenCalledWith(false);
    expect(isReadingAloud()).toBe(false);
  });

  it('waits for a browser that lists its voices late', () => {
    voices = [];
    readWithDevice({ sections: ['One.'] });
    expect(spoken).toHaveLength(0);
    voices = [voice('Daniel', 'en-GB')];
    vi.advanceTimersByTime(1500);
    expect(spoken).toHaveLength(1);
  });

  it('gives up on a voice that never makes a sound', () => {
    const onEnd = vi.fn();
    readWithDevice({ sections: ['One. Two.'], onEnd });
    vi.advanceTimersByTime(8001);
    expect(onEnd).toHaveBeenCalledWith(false);
    expect(isReadingAloud()).toBe(false);
  });

  it('holds back an app update through the pauses as well', () => {
    const stop = readWithDevice({ sections: ['One.', 'Two.'] });
    spoken[0].onend();
    expect(isReadingAloud()).toBe(true);
    expect(isInTheMiddleOfSomething({ ignoreScroll: true })).toBe(true);
    stop();
    expect(isReadingAloud()).toBe(false);
  });

  it('stops at once and stays stopped', () => {
    const onEnd = vi.fn();
    const stop = readWithDevice({ sections: ['One. Two.'], onEnd });
    spoken[0].onend();
    stop();
    vi.advanceTimersByTime(5000);
    expect(spoken).toHaveLength(1);
    expect(onEnd).not.toHaveBeenCalled();
    expect(cancel).toHaveBeenCalled();
  });

  it('goes on after a sentence the voice cannot say', () => {
    readWithDevice({ sections: ['One. Two.'] });
    spoken[0].onerror();
    vi.advanceTimersByTime(1000);
    expect(spoken[1].text).toBe('Two.');
  });
});
