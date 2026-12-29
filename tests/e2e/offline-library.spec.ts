import { test, expect } from '@playwright/test';

const PROFILE = {
  id: 'guest', firstName: 'Seeker', toneStyle: 'balanced', faithFamiliarity: 'familiar', preferredUses: ['daily'],
  kidsMode: false, readingPreference: 'balanced', voiceGender: 'male', notificationsEnabled: false,
  notificationTime: '08:00', hideStreakVisuals: false, onboardingComplete: true, createdAt: '2026-01-01T00:00:00.000Z',
};

test.describe('Offline library', () => {
  test.beforeEach(async ({ context }) => {
    await context.addInitScript((p) => {
      if (!localStorage.getItem('lampstand_profile')) localStorage.setItem('lampstand_profile', JSON.stringify(p));
    }, PROFILE);
  });

  test('pages never visited before open offline after a single visit', async ({ page, context }) => {
    await page.goto('/app');
    await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
    await context.setOffline(true);

    for (const [route, heading] of [['/daily', 'Begin here.'], ['/sermon', 'Sermon Mode'], ['/journal', 'Journal']]) {
      await page.goto(route);
      await expect(page.getByRole('heading', { name: heading, level: 1 })).toBeVisible();
    }
  });

  test('opening the journal contacts no speech model host until dictation is asked for', async ({ page }) => {
    const hosts: string[] = [];
    page.on('request', (r) => hosts.push(new URL(r.url()).host));
    await page.goto('/journal');
    await expect(page.getByTitle('Start Dictation')).toBeEnabled();
    await page.waitForTimeout(1000);
    expect(hosts.filter((h) => h.includes('huggingface'))).toEqual([]);
  });
});
