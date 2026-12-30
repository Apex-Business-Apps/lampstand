import { formatLocalDate } from '@/lib/date';

/** Easter Sunday in the Gregorian calendar (Meeus, Jones, Butcher). */
export function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

const FIXED_DAYS: Record<string, string> = {
  '01-01': 'Numbers 6:24-26',
  '01-06': 'Matthew 2:9-11',
  '11-01': '1 John 3:1-2',
  '11-02': 'Wisdom 3:1-3',
  '12-24': 'Luke 1:78-79',
  '12-25': 'Luke 2:10-14',
  '12-31': '1 Samuel 7:12',
};

/** Days counted from Easter Sunday. */
const EASTER_DAYS: Record<number, string> = {
  [-46]: 'Joel 2:12-13', // Ash Wednesday
  [-7]: 'Philippians 2:8-11', // Palm Sunday
  [-3]: 'John 13:14-15', // Holy Thursday
  [-2]: 'Isaiah 53:4-6', // Good Friday
  [-1]: 'Psalm 130:5-6', // Holy Saturday
  0: 'Matthew 28:5-6', // Easter Sunday
  1: 'John 20:15-16',
  39: 'Matthew 28:18-20', // Ascension
  49: 'Acts 2:1-4', // Pentecost
};

/** The four Sundays before Christmas. */
const ADVENT_SUNDAYS = ['Isaiah 9:2', 'Isaiah 40:3-5', 'Isaiah 35:3-6', 'Matthew 1:20-23'];

const shiftDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

/** The passage that belongs to a day of the church year, or null on an ordinary day. */
export function getSeasonalReference(date = new Date()): string | null {
  const today = formatLocalDate(date);
  const fixed = FIXED_DAYS[today.slice(5)];
  if (fixed) return fixed;

  const easter = easterSunday(date.getFullYear());
  for (const [offset, reference] of Object.entries(EASTER_DAYS)) {
    if (formatLocalDate(shiftDays(easter, Number(offset))) === today) return reference;
  }

  const christmas = new Date(date.getFullYear(), 11, 25);
  const lastAdventSunday = shiftDays(christmas, -(christmas.getDay() || 7));
  const week = ADVENT_SUNDAYS.findIndex((_, i) => formatLocalDate(shiftDays(lastAdventSunday, (i - 3) * 7)) === today);
  return week === -1 ? null : ADVENT_SUNDAYS[week];
}

export const SEASONAL_REFERENCES = [...Object.values(FIXED_DAYS), ...Object.values(EASTER_DAYS), ...ADVENT_SUNDAYS];
