import fs from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { isInTheMiddleOfSomething } from '@/lib/pwa/appUpdates';
import { forgetStoredCode } from '@/lib/pwa/appCode';

afterEach(() => {
  document.body.innerHTML = '';
  Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  vi.unstubAllGlobals();
});

describe('an update never interrupts', () => {
  it.each([
    ['a conversation', '<div data-in-progress="true"></div>'],
    ['half-written words', '<textarea></textarea>'],
    ['a name being typed', '<input type="text" />'],
  ])('waits for %s', (_, html) => {
    expect(isInTheMiddleOfSomething()).toBe(false);
    document.body.innerHTML = html;
    const field = document.querySelector<HTMLInputElement>('textarea, input');
    if (field) {
      expect(isInTheMiddleOfSomething()).toBe(false);
      field.value = 'Lord, hear me';
    }
    expect(isInTheMiddleOfSomething()).toBe(true);
  });

  it('is not held up by settings that always have a value', () => {
    document.body.innerHTML = '<input type="time" value="08:00" /><input type="range" value="1" /><input type="checkbox" value="on" />';
    expect(isInTheMiddleOfSomething()).toBe(false);
  });

  it('is not held up by words that are already saved', () => {
    document.body.innerHTML = '<input type="text" data-kept="true" value="Ana" />';
    expect(isInTheMiddleOfSomething()).toBe(false);
  });

  it('keeps the place someone has read down to, except when they are leaving the page', () => {
    Object.defineProperty(window, 'scrollY', { value: 900, configurable: true });
    expect(isInTheMiddleOfSomething()).toBe(true);
    expect(isInTheMiddleOfSomething({ ignoreScroll: true })).toBe(false);
  });

  it('waits while something is read aloud', () => {
    vi.stubGlobal('speechSynthesis', { speaking: true });
    expect(isInTheMiddleOfSomething({ ignoreScroll: true })).toBe(true);
  });
});

describe('recovering from a broken release', () => {
  const deleted: string[] = [];
  beforeEach(() => {
    deleted.length = 0;
    const paths = ['/', '/assets/App-1.js', '/scripture/JHN.json', '/cross-references/JHN.json'];
    vi.stubGlobal('caches', {
      keys: async () => ['shell'],
      open: async () => ({
        keys: async () => paths.map((p) => new Request(`https://thelampstand.icu${p}`)),
        delete: async (r: Request) => deleted.push(new URL(r.url).pathname),
      }),
    });
  });

  it('replaces the code and keeps the Bible someone saved', async () => {
    await forgetStoredCode();
    expect(deleted).toEqual(['/', '/assets/App-1.js']);
  });

  it('removes nothing when there is no connection to replace it', async () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    await forgetStoredCode();
    expect(deleted).toEqual([]);
    vi.restoreAllMocks();
  });
});

it('never lets the version, the worker, or its list be cached', () => {
  const headers = fs.readFileSync('public/_headers', 'utf8');
  for (const path of ['/sw.js', '/precache-assets.js', '/version.json']) {
    expect(headers).toContain(`${path}\n  Cache-Control: no-cache, no-store, must-revalidate`);
  }
});
