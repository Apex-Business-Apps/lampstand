import { test, expect, type BrowserContext } from '@playwright/test';

/** What MISSION.md and the policies promise, checked in the app itself. */
const PROFILE = {
  id: 'guest', firstName: 'Seeker', toneStyle: 'balanced', faithFamiliarity: 'familiar', preferredUses: ['daily'],
  kidsMode: true, readingPreference: 'balanced', voiceGender: 'male', notificationsEnabled: false,
  notificationTime: '08:00', onboardingComplete: true, createdAt: '2026-01-01T00:00:00.000Z',
};
const returning = (context: BrowserContext, days: number) =>
  context.addInitScript(([profile, streak]) => {
    if (localStorage.getItem('lampstand_profile')) return;
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const yesterday = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    localStorage.setItem('lampstand_profile', JSON.stringify(profile));
    if (streak) localStorage.setItem('lampstand_knowledge', JSON.stringify({ streak, lastStreakDate: yesterday }));
  }, [PROFILE, days] as const);
const spirit = () => Number(getComputedStyle(document.documentElement).getPropertyValue('--spirit'));

test.describe('Streaks are strictly opt-in', () => {
  test('a new person is shown no streak and asked nothing', async ({ page, context }) => {
    await returning(context, 0);
    await page.goto('/app');
    await expect(page.getByRole('heading', { name: 'TheLampStand' })).toBeVisible();
    await expect(page.getByRole('region', { name: 'An invitation' })).toBeHidden();
    expect(await page.evaluate(spirit)).toBe(0);
  });

  test('someone returning is asked once, and a yes lights the room at once', async ({ page, context }) => {
    await returning(context, 6);
    await page.goto('/app');
    const invitation = page.getByRole('region', { name: 'An invitation' });
    await expect(invitation).toBeVisible();
    expect(await page.evaluate(spirit)).toBe(0);
    await page.getByRole('button', { name: 'Brighten the Room' }).click();
    await expect(invitation).toBeHidden();
    await expect.poll(() => page.evaluate(spirit)).toBe(1);
    await page.goto('/daily');
    await expect.poll(() => page.evaluate(spirit)).toBe(1);
  });

  test('a no is kept, and Settings can change it', async ({ page, context }) => {
    await returning(context, 6);
    await page.goto('/app');
    await page.getByRole('button', { name: 'Keep It Still' }).click();
    await page.reload();
    await expect(page.getByRole('heading', { name: 'TheLampStand' })).toBeVisible();
    await expect(page.getByRole('region', { name: 'An invitation' })).toBeHidden();
    expect(await page.evaluate(spirit)).toBe(0);
    await page.goto('/settings');
    await page.getByText('Gentle Mode (Hide streaks & pressure)').locator('..').getByRole('button').click();
    await expect.poll(() => page.evaluate(spirit)).toBe(1);
  });
});

test('Kids Corner has stories and nothing that could take anything from a child', async ({ page, context }) => {
  await returning(context, 0);
  await page.goto('/app');
  await page.getByRole('button', { name: 'Kids Corner' }).click();
  await expect(page.getByText('For a grown-up and a child to read together.')).toBeVisible();
  await page.waitForTimeout(500);
  await expect(page.locator('input, textarea, [contenteditable], a[href], nav')).toHaveCount(0);
  const buttons = await page.getByRole('button').evaluateAll((all) => all.map((b) => b.textContent?.trim() || b.title));
  expect(buttons.sort()).toEqual(['Another Story!', 'Leave', 'Listen to the story']);
  await page.getByRole('button', { name: 'Leave' }).click();
  await expect(page).toHaveURL(/\/app$/);
  await expect(page.getByTitle('Open companion')).toBeVisible();
});
