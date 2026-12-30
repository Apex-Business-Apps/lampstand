const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/**
 * The next entries of a library for a given day, in a scattered order that lands on every entry once
 * per cycle. Taking one a day, nothing returns until everything has been read. Taking twelve a day,
 * an entry cannot come up again until the other groups have had their turn.
 */
export function inRotation<T>(library: T[], date = new Date(), perDay = 1): T[] {
  const size = library.length;
  let stride = Math.max(1, Math.round(size * 0.618));
  while (gcd(stride, size) !== 1) stride += 1;
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
  return Array.from({ length: Math.min(perDay, size) }, (_, i) => library[(((day * perDay + i) % size) * stride) % size]);
}
