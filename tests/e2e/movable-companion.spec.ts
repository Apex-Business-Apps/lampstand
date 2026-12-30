import { test, expect, type Page } from '@playwright/test';

const PROFILE = {
  id: 'guest', firstName: 'Seeker', toneStyle: 'balanced', faithFamiliarity: 'familiar', preferredUses: ['daily'],
  kidsMode: false, readingPreference: 'balanced', voiceGender: 'male', notificationsEnabled: false,
  notificationTime: '08:00', hideStreakVisuals: false, onboardingComplete: true, createdAt: '2026-01-01T00:00:00.000Z',
};
const bush = (page: Page) => page.getByTitle('Open companion');
const centre = async (page: Page) => {
  const box = (await bush(page).boundingBox())!;
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
};
async function dragBushTo(page: Page, x: number, y: number) {
  const from = await centre(page);
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move((from.x + x) / 2, (from.y + y) / 2, { steps: 4 });
  await page.mouse.move(x, y, { steps: 4 });
  await page.mouse.up();
}

test.describe('Movable companion', () => {
  test.beforeEach(async ({ context, page }) => {
    await context.addInitScript((p) => {
      if (!localStorage.getItem('lampstand_profile')) localStorage.setItem('lampstand_profile', JSON.stringify(p));
    }, PROFILE);
    await page.goto('/app');
    await expect(bush(page)).toBeVisible();
  });

  test('goes where it is dragged, does not open on the way, and stays there', async ({ page }) => {
    await dragBushTo(page, 300, 300);
    const at = await centre(page);
    expect(Math.abs(at.x - 300)).toBeLessThan(12);
    expect(Math.abs(at.y - 300)).toBeLessThan(12);
    await expect(page.getByText('Companion', { exact: true })).toBeHidden();

    await page.goto('/daily');
    await expect(bush(page)).toBeVisible();
    expect(Math.abs((await centre(page)).x - at.x)).toBeLessThan(3);

    await bush(page).click();
    await expect(page.getByText('Companion', { exact: true })).toBeVisible();
  });

  test('cannot be lost off the edge, even when the window shrinks', async ({ page }) => {
    await dragBushTo(page, 5000, 5000);
    await page.setViewportSize({ width: 360, height: 640 });
    const box = (await bush(page).boundingBox())!;
    expect(box.x + box.width).toBeLessThanOrEqual(360);
    expect(box.y + box.height).toBeLessThanOrEqual(640 - 60);
    await dragBushTo(page, -500, -500);
    const corner = (await bush(page).boundingBox())!;
    expect(corner.x).toBeGreaterThanOrEqual(0);
    expect(corner.y).toBeGreaterThanOrEqual(0);
  });

  test('tucks away to the nearer edge, stays tucked, and comes back to its place', async ({ page }) => {
    await dragBushTo(page, 200, 400);
    const at = await centre(page);
    await bush(page).hover();
    await page.getByTitle('Tuck away').click();
    const tab = page.getByTitle('Bring back the companion');
    expect((await tab.boundingBox())!.x).toBeLessThan(5);
    await page.goto('/journal');
    await expect(bush(page)).toBeHidden();
    await tab.click();
    await expect(bush(page)).toBeVisible();
    expect(Math.abs((await centre(page)).x - at.x)).toBeLessThan(3);
  });

  test('moves with the arrow keys and tucks away from the open panel', async ({ page }) => {
    const before = await centre(page);
    await bush(page).focus();
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowUp');
    const after = await centre(page);
    expect(after.x).toBeLessThan(before.x - 20);
    expect(after.y).toBeLessThan(before.y - 20);
    await bush(page).click();
    await page.getByTitle('Tuck away').click();
    await expect(page.getByTitle('Bring back the companion')).toBeVisible();
  });
});

test.describe('Movable companion by touch', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

  test('follows a finger without scrolling the page, and still opens with a tap', async ({ page, context }) => {
    await context.addInitScript((p) => localStorage.setItem('lampstand_profile', JSON.stringify(p)), PROFILE);
    await page.goto('/app');
    const from = await centre(page);
    const touch = await context.newCDPSession(page);
    const send = (type: 'touchStart' | 'touchMove' | 'touchEnd', x?: number, y?: number) =>
      touch.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y: y! }] });
    await send('touchStart', from.x, from.y);
    for (let i = 1; i <= 8; i += 1) await send('touchMove', from.x - i * 25, from.y - i * 40);
    await send('touchEnd');
    const at = await centre(page);
    expect(Math.abs(at.x - (from.x - 200))).toBeLessThan(12);
    expect(Math.abs(at.y - (from.y - 320))).toBeLessThan(12);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await bush(page).tap();
    await expect(page.getByText('Companion', { exact: true })).toBeVisible();
  });
});
