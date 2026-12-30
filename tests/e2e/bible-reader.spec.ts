import { test, expect } from '@playwright/test';

const PROFILE = {
  id: 'guest', firstName: 'Seeker', toneStyle: 'balanced', faithFamiliarity: 'familiar', preferredUses: ['daily'],
  kidsMode: false, readingPreference: 'balanced', voiceGender: 'male', notificationsEnabled: false,
  notificationTime: '08:00', hideStreakVisuals: false, onboardingComplete: true, createdAt: '2026-01-01T00:00:00.000Z',
};

test.describe('Bible reader', () => {
  test.beforeEach(async ({ context }) => {
    await context.addInitScript((p) => {
      if (!localStorage.getItem('lampstand_profile')) localStorage.setItem('lampstand_profile', JSON.stringify(p));
    }, PROFILE);
  });

  test('opens John 1, turns the page, and remembers the place', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/read');
    await expect(page).toHaveURL(/\/read\/john\/1$/);
    await expect(page.getByTestId('verse-1')).toContainText('In the beginning was the Word');
    await page.getByRole('link', { name: 'John 2' }).click();
    await expect(page.getByRole('heading', { name: 'John 2', level: 1 })).toBeVisible();
    await page.goto('/app');
    await page.getByRole('button', { name: 'Continue Reading' }).click();
    await expect(page).toHaveURL(/\/read\/john\/2$/);
    expect(errors).toEqual([]);
  });

  test('chooses a book and chapter', async ({ page }) => {
    await page.goto('/read');
    await page.getByRole('button', { name: 'John 1', exact: true }).click();
    await page.getByRole('button', { name: 'Psalms' }).click();
    await page.getByRole('button', { name: 'Chapter 23' }).click();
    await expect(page.getByRole('heading', { name: 'Psalm 23', level: 1 })).toBeVisible();
    await expect(page.getByTestId('verse-1')).toContainText('shepherd');
  });

  test('chooses verses and saves them, then reopens them from the library', async ({ page }) => {
    await page.goto('/read/psalms/23');
    await page.getByRole('button', { name: 'Choose verse 1', exact: true }).click();
    await page.getByTestId('verse-3').click();
    await expect(page.getByText('Psalm 23:1-3')).toBeVisible();
    await page.getByRole('button', { name: 'Save passage' }).click();
    await expect(page.getByRole('button', { name: 'Saved', exact: true }).last()).toBeVisible();
    await page.goto('/saved');
    await page.getByText('Psalm 23:1-3').click();
    await expect(page).toHaveURL(/\/read\/psalms\/23\?verse=1-3$/);
    await expect(page.getByRole('button', { name: 'Choose verse 2', exact: true })).toHaveAttribute('aria-pressed', 'true');
  });

  test('searches every book, opens the verse, and comes back to the results', async ({ page }) => {
    await page.goto('/read');
    await page.getByLabel('Search the Bible').fill('Jesus wept');
    await page.getByRole('button', { name: 'Search', exact: true }).click();
    const verse = page.getByRole('link', { name: /John 11:35/ });
    await expect(verse).toBeVisible();
    await expect(verse.locator('mark').first()).toHaveText('Jesus');
    await verse.click();
    await expect(page.getByTestId('verse-35')).toBeInViewport();
    await page.goBack();
    await expect(verse).toBeVisible();
  });

  test('goes straight to a reference, and recovers from an address that leads nowhere', async ({ page }) => {
    await page.goto('/read');
    await page.getByLabel('Search the Bible').fill('rom 8:28');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/read\/romans\/8\?verse=28$/);
    await expect(page.getByTestId('verse-28')).toBeInViewport();
    await page.goto('/read/hezekiah/3');
    await expect(page).toHaveURL(/\/read\/romans\/8$/);
  });

  test('keeps the whole Bible for offline reading once it has been searched', async ({ page, context }) => {
    await page.goto('/read');
    await page.waitForFunction(() => navigator.serviceWorker.controller?.state === 'activated');
    await page.goto('/read?q=lampstand');
    await expect(page.getByRole('status')).toContainText(/\d+ verses/);
    await context.setOffline(true);
    await page.goto('/read/obadiah/1');
    await expect(page.getByTestId('verse-1')).toContainText('Obadiah');
    await page.goto('/read?q=shepherd');
    await expect(page.getByRole('status')).toContainText(/\d+ verses/);
  });

  test('says so when a book cannot be opened, and opens it once the connection is back', async ({ page, context }) => {
    await context.route('**/scripture/JOB.json', (route) => route.abort());
    await page.goto('/read/job/1');
    await expect(page.getByText('Job cannot be opened right now.')).toBeVisible();
    await context.unroute('**/scripture/JOB.json');
    await page.getByRole('button', { name: 'Try Again' }).click();
    await expect(page.getByTestId('verse-1')).toContainText('Job');
  });
});
