import { test, expect } from '@playwright/test';

/**
 * Phones cut app icons into their own shapes: a squircle on Samsung, a circle on Pixel, a rounded
 * square on iPhone. An icon with a frame, bars, or see-through corners shows them as ragged edges.
 */
test('icons that phones reshape are dark and solid to every edge, with the art in the middle', async ({ page, request }) => {
  const manifest = await (await request.get('/manifest.json')).json();
  type Icon = { src: string; purpose?: string };
  const maskable = [...manifest.icons, ...manifest.shortcuts.flatMap((s: { icons: Icon[] }) => s.icons)]
    .filter((icon: Icon) => icon.purpose === 'maskable')
    .map((icon: Icon) => icon.src);
  expect(maskable.length).toBeGreaterThan(4);

  await page.goto('/');
  const apple = await page.locator('link[rel="apple-touch-icon"]').getAttribute('href');
  for (const src of new Set([...maskable, apple!])) {
    const icon = await page.evaluate(async (path) => {
      const image = new Image();
      image.src = path;
      await image.decode();
      const n = image.naturalWidth;
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = n;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(image, 0, 0);
      const { data } = ctx.getImageData(0, 0, n, n);
      let clearest = 255;
      let brightestRim = 0;
      let brightestArt = 0;
      for (let y = 0; y < n; y += 1) {
        for (let x = 0; x < n; x += 1) {
          const i = (y * n + x) * 4;
          clearest = Math.min(clearest, data[i + 3]);
          const light = Math.max(data[i], data[i + 1], data[i + 2]);
          const rim = Math.min(x, y, n - 1 - x, n - 1 - y) < n * 0.08;
          // Every phone shows at least the middle circle, 80% across.
          const alwaysShown = Math.hypot(x - n / 2, y - n / 2) < n * 0.4;
          if (rim) brightestRim = Math.max(brightestRim, light);
          if (alwaysShown) brightestArt = Math.max(brightestArt, light);
        }
      }
      return { clearest, brightestRim, brightestArt };
    }, src);
    expect(icon.clearest, `${src} has see-through pixels`).toBe(255);
    expect(icon.brightestRim, `${src} has a frame or a bar at its edge`).toBeLessThan(70);
    expect(icon.brightestArt, `${src} lost its flame`).toBeGreaterThan(200);
  }
});
