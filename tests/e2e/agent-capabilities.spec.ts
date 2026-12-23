import { test, expect } from '@playwright/test';

test.describe('Agent Multi-Capability Router E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('lampstand_consent_given', 'true');
      localStorage.setItem(
        'lampstand_consent',
        JSON.stringify({
          localAdaptiveMemory: true,
          localJournalStorage: true,
          optionalCloudSync: false,
          notifications: false,
          microphone: false,
          voiceOutput: false,
          analyticsTelemetry: false,
          accountLinkedPersistence: false,
          updatedAt: new Date().toISOString(),
        }),
      );
      localStorage.setItem(
        'lampstand_profile',
        JSON.stringify({
          id: 'test-seeker',
          firstName: 'Seeker',
          toneStyle: 'balanced',
          faithFamiliarity: 'familiar',
          preferredUses: ['daily'],
          kidsMode: false,
          readingPreference: 'balanced',
          voiceGender: 'male',
          notificationsEnabled: false,
          notificationTime: '08:00',
          hideStreakVisuals: false,
          onboardingComplete: true,
          createdAt: new Date().toISOString(),
        }),
      );
    });

    await page.route('**/functions/v1/elevenlabs-tts', async (route) => {
      await route.abort();
    });
  });

  test('FullscreenAgent supports offline multi-turn thread, Examen steps, Save to Journal, scroll-to-top, and actionLink', async ({
    page,
  }) => {
    await page.route('**/functions/v1/groq-guidance', async (route) => {
      await route.fulfill({
        status: 502,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'unavailable' }),
      });
    });

    await page.goto('/app');
    await page.locator('button[title="Open companion"]').click();
    await page.locator('button[title="Fullscreen mode"]').click();

    await page.getByRole('button', { name: 'Give me a short Examen' }).click();

    const turns = page.locator('[data-testid="agent-turn"]');
    await expect(turns).toHaveCount(1);
    await expect(turns.first().getByTestId('offline-library-badge')).toBeVisible();
    await expect(turns.first().locator('[data-testid="agent-steps"] li')).toHaveCount(5);
    await expect(turns.first().getByRole('button', { name: 'Open Full Examen' })).toBeVisible();

    await turns.first().getByRole('button', { name: 'Save to Journal' }).click();
    await expect(turns.first().getByRole('button', { name: 'Saved to Journal' })).toBeDisabled();

    const journalCount = await page.evaluate(() => {
      const raw = localStorage.getItem('lampstand_journal');
      return raw ? JSON.parse(raw).length : 0;
    });
    expect(journalCount).toBe(1);

    await page.getByRole('button', { name: 'Help me with a sermon outline' }).click();
    await expect(turns).toHaveCount(2);

    const newestTurn = turns.nth(1);
    await expect(newestTurn.getByText('Sermon Movements')).toBeVisible();
    await expect(newestTurn.getByRole('button', { name: 'Open Sermon Mode' })).toBeVisible();

    // Wait one animation frame for scroll-to-top of newest turn
    await page.waitForTimeout(150);
    const offsetDiff = await page.evaluate(() => {
      const articles = document.querySelectorAll('[data-testid="agent-turn"]');
      const last = articles[articles.length - 1];
      const main = last?.closest('main');
      if (!main || !last) return 9999;
      return Math.abs(last.getBoundingClientRect().top - main.getBoundingClientRect().top);
    });
    expect(offsetDiff).toBeLessThan(80);

    await newestTurn.getByRole('button', { name: 'Open Sermon Mode' }).click();
    await expect(page).toHaveURL(/\/sermon/);
  });

  test('FullscreenAgent Make this a journal entry saves and navigates to /journal', async ({
    page,
  }) => {
    await page.route('**/functions/v1/groq-guidance', async (route) => {
      await route.fulfill({
        status: 502,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'unavailable' }),
      });
    });

    await page.goto('/app');
    await page.locator('button[title="Open companion"]').click();
    await page.locator('button[title="Fullscreen mode"]').click();

    await page.getByRole('button', { name: /Reflect on today.s passage/i }).click();
    await expect(page.locator('[data-testid="agent-turn"]')).toHaveCount(1);

    await page.getByRole('button', { name: 'Make this a journal entry' }).click();
    await expect(page.locator('[data-testid="agent-turn"]')).toHaveCount(2);
    await expect(page.getByText('Saved to Your Journal')).toBeVisible();

    await page.getByRole('button', { name: 'Open Journal' }).click();
    await expect(page).toHaveURL(/\/journal/);
    await expect(page.getByText('Reflection:')).toBeVisible();
  });

  test('GuidancePage renders offline badge, Examen steps, Save to Journal, and Open Full Examen actionLink', async ({
    page,
  }) => {
    await page.route('**/functions/v1/groq-guidance', async (route) => {
      await route.fulfill({
        status: 502,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'unavailable' }),
      });
    });

    await page.goto('/guidance');
    const textarea = page.locator('textarea[placeholder="What is weighing on you today?"]');
    await textarea.fill('Give me a short Examen');
    await page.locator('button:has-text("Seek Guidance")').click();

    await expect(page.getByTestId('offline-library-badge')).toBeVisible();
    await expect(page.locator('[data-testid="guidance-steps"] li')).toHaveCount(5);

    await page.getByRole('button', { name: 'Save to Journal' }).click();
    await expect(page.getByRole('button', { name: 'Saved to Journal' })).toBeDisabled();

    await page.getByRole('button', { name: 'Open Full Examen' }).click();
    await expect(page).toHaveURL(/\/examen/);
  });

  test('GuidancePage renders cloud JSON mode response without offline badge', async ({ page }) => {
    await page.route('**/functions/v1/groq-guidance', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          content: JSON.stringify({
            pastoralFraming: 'In Philippians 4:6-7, bring every heavy thought into honest prayer.',
            reflectionQuestions: ['What can you lay down before tonight?'],
            prayer: 'Lord, steady my heart in your peace. Amen.',
          }),
        }),
      });
    });

    await page.goto('/guidance');
    const textarea = page.locator('textarea[placeholder="What is weighing on you today?"]');
    await textarea.fill('I feel anxious about tomorrow');
    await page.locator('button:has-text("Seek Guidance")').click();

    await expect(
      page.getByText('In Philippians 4:6-7, bring every heavy thought into honest prayer.'),
    ).toBeVisible();
    await expect(page.getByTestId('offline-library-badge')).toHaveCount(0);
  });
});
