import type { YearNote } from './note';
import { LAW_AND_HISTORY } from './law-and-history';
import { PSALMS_AND_WISDOM } from './psalms-and-wisdom';
import { PROPHETS } from './prophets';
import { GOSPELS } from './gospels';
import { LETTERS } from './letters';

export const YEAR_NOTES: YearNote[] = [
  ...LAW_AND_HISTORY,
  ...PSALMS_AND_WISDOM,
  ...PROPHETS,
  ...GOSPELS,
  ...LETTERS,
];
