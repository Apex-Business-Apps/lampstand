import { test, expect, type Page } from '@playwright/test';

const PROFILE = {
  id: 'guest', firstName: 'Seeker', toneStyle: 'balanced', faithFamiliarity: 'familiar', preferredUses: ['daily'],
  kidsMode: false, readingPreference: 'balanced', voiceGender: 'male', notificationsEnabled: false,
  notificationTime: '08:00', onboardingComplete: true, createdAt: '2026-01-01T00:00:00.000Z',
};

/** Counts how often the page has been loaded, and lets a test publish a release. */
async function open(page: Page, path: string) {
  let build = '';
  let loads = 0;
  page.on('load', () => { loads += 1; });
  await page.addInitScript((p) => {
    if (!localStorage.getItem('lampstand_profile')) localStorage.setItem('lampstand_profile', JSON.stringify(p));
  }, PROFILE);
  await page.route('**/version.json', async (route) => {
    if (!build) return route.continue();
    return route.fulfill({ json: { build } });
  });
  // Checks are at most a minute apart, so tests move the clock instead of waiting.
  await page.clock.install();
  await page.goto(path);
  await page.locator('h1').first().waitFor();
  const setVisibility = (state: 'hidden' | 'visible') =>
    page.evaluate((s) => {
      Object.defineProperty(document, 'visibilityState', { value: s, configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
    }, state).catch(() => { /* the app reloaded into the release before it could answer */ });
  return {
    loads: () => loads,
    publish: (id: string) => { build = id; },
    leaveAndReturn: async () => {
      await setVisibility('hidden');
      await page.clock.fastForward(120_000);
      await setVisibility('visible');
    },
    setVisibility,
  };
}

test.use({ serviceWorkers: 'block' });

test.describe('The app updates itself', () => {
  test('says which version it is, and publishes the same one', async ({ page, request }) => {
    const { build, date } = await (await request.get('/version.json')).json();
    expect(build).toMatch(/^\w{8,}$/);
    expect(Date.parse(date)).not.toBeNaN();
    const app = await open(page, '/settings');
    await page.getByRole('button', { name: 'Check for Updates' }).click();
    await expect(page.getByText('You have the latest version.')).toBeVisible();
    expect(app.loads()).toBe(1);
  });

  test('takes a new release when someone comes back to it, once', async ({ page }) => {
    const app = await open(page, '/app');
    await app.leaveAndReturn();
    expect(app.loads()).toBe(1);
    app.publish('release-two');
    await app.leaveAndReturn();
    await expect.poll(app.loads).toBe(2);
    await page.locator('h1').first().waitFor();
    // The server still sends the old page here, as it can for a moment after a release. No circles.
    await app.leaveAndReturn();
    await page.waitForTimeout(500);
    expect(app.loads()).toBe(2);
  });

  test('never takes words away: it waits, and settles in on the way to another page', async ({ page }) => {
    const app = await open(page, '/journal');
    const words = page.locator('textarea').first();
    await words.fill('Lord, I do not know what to do.');
    app.publish('release-two');
    await app.leaveAndReturn();
    await app.setVisibility('hidden');
    await app.setVisibility('visible');
    await page.waitForTimeout(500);
    expect(app.loads()).toBe(1);
    await expect(words).toHaveValue('Lord, I do not know what to do.');
    await page.getByRole('button', { name: 'Daily Light' }).click();
    await expect.poll(app.loads).toBe(2);
    await expect(page).toHaveURL(/\/daily$/);
    await expect(page.getByRole('heading', { name: 'Begin here.' })).toBeVisible();
  });

  test('is not held up by a saved name or a finished search', async ({ page }) => {
    const app = await open(page, '/settings');
    await expect(page.locator('input[type=text], input:not([type])').first()).toHaveValue('Seeker');
    app.publish('release-two');
    await app.leaveAndReturn();
    await expect.poll(app.loads).toBe(2);

    await page.goto('/read');
    const search = page.getByLabel('Search the Bible');
    await search.fill('lampstand');
    await search.press('Enter');
    await expect(page.getByText(/^\d+ verses$/)).toBeVisible();
    const before = app.loads();
    app.publish('release-three');
    await app.leaveAndReturn();
    await expect.poll(app.loads).toBe(before + 1);
    await expect(search).toHaveValue('lampstand');
    await expect(page.getByText(/^\d+ verses$/)).toBeVisible();
  });

  test('tries again on the next return when a release had to wait', async ({ page }) => {
    const app = await open(page, '/journal');
    const words = page.locator('textarea').first();
    await words.fill('Not yet.');
    app.publish('release-two');
    await app.leaveAndReturn();
    await page.waitForTimeout(400);
    expect(app.loads()).toBe(1);
    await words.fill('');
    await app.setVisibility('visible');
    await expect.poll(app.loads).toBe(2);
  });

  test('does not reload under someone who is already using the page', async ({ page }) => {
    const app = await open(page, '/app');
    app.publish('release-two');
    await page.clock.fastForward(61_000);
    await page.locator('h1').first().click();
    await page.evaluate(() => window.dispatchEvent(new Event('online')));
    await page.waitForTimeout(500);
    expect(app.loads()).toBe(1);
    await app.setVisibility('hidden');
    await expect.poll(app.loads).toBe(2);
  });
});
