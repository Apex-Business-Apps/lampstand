import type { ToneStyle } from '@/types';

/** The line that closes a sermon reflection, in the tone the reader chose. */
export const TONE_SUFFIX: Record<ToneStyle, string> = {
  gentle: 'Read this passage slowly. Its weight is not meant to crush you, but to steady you.',
  balanced: 'The passage is not a slogan. It is a claim about reality, and it asks to be trusted in ordinary life.',
  traditional: 'The Church has received this kind of word by praying it, keeping it, and allowing it to correct the heart over time.',
};
