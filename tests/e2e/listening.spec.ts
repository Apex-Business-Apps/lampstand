import { test, expect, type Page } from '@playwright/test';

/** A real recording of four words, in place of the readings, which are added only when the app is deployed. */
const RECORDING = 'tests/e2e/fixtures/reading.mp3';
const withRecordings = async (page: Page) => {
  const asked: string[] = [];
  await page.route('**/recordings/**', (route) => {
    asked.push(new URL(route.request().url()).pathname);
    return route.fulfill({ path: RECORDING, contentType: 'audio/mpeg' });
  });
  return asked;
};

test.use({ serviceWorkers: 'block' });

test.describe('Listening', () => {
  test('Daily Light is read from its recording, and says when it is over', async ({ page }) => {
    const asked = await withRecordings(page);
    await page.goto('/daily');
    await page.getByTitle('Listen aloud').click();
    await expect(page.getByTitle('Stop reading').locator('.lucide-square')).toBeVisible();
    expect(await page.evaluate(() => navigator.mediaSession.metadata?.title)).toMatch(/^Daily Light: /);
    await expect(page.getByTitle('Listen aloud')).toBeVisible({ timeout: 10_000 });
    expect(asked).toHaveLength(1);
    expect(asked[0]).toMatch(/^\/recordings\/michael\/[0-9a-z]+-[0-9a-z]+\.mp3$/);
  });

  test('a sermon is read through all its parts, and stops when another is opened', async ({ page }) => {
    const asked = await withRecordings(page);
    await page.goto('/sermon');
    await page.getByTitle('Read sermon aloud').click();
    await expect.poll(() => asked.length, { timeout: 15_000 }).toBeGreaterThanOrEqual(3);
    await expect(page.getByTitle('Read sermon aloud')).toBeVisible({ timeout: 15_000 });
    await page.getByTitle('Read sermon aloud').click();
    await expect(page.getByTitle('Stop reading')).toBeVisible();
    await page.getByRole('button', { name: 'traditional' }).click();
    await expect(page.getByTitle('Read sermon aloud')).toBeVisible();
  });

  test('the companion shows its voice is off, and turning it on reads the reply already there', async ({ page }) => {
    const spoken: string[] = [];
    await page.route('**/functions/v1/groq-guidance', (route) => route.fulfill({ status: 502, body: '{}' }));
    await page.route('**/functions/v1/elevenlabs-tts', (route) => {
      spoken.push(route.request().postDataJSON().text);
      return route.fulfill({ path: RECORDING, contentType: 'audio/mpeg' });
    });
    await page.goto('/app');
    await page.getByTitle('Open companion').click();
    await page.getByTitle('Fullscreen mode').click();
    await page.getByRole('button', { name: 'Help me pray' }).click();
    await expect(page.getByTestId('agent-turn')).toHaveCount(1);
    await expect(page.getByText('Voice is off. Tap the speaker below')).toBeVisible();
    expect(spoken).toHaveLength(0);

    await page.getByTitle('Enable voice playback').click();
    await expect.poll(() => spoken.length).toBe(1);
    await expect(page.getByTitle('Stop generating')).toBeVisible();
    await expect(page.getByTitle('Mute voice playback')).toBeVisible();
  });

  test('with no recording and no voice, it says so instead of pretending', async ({ page }) => {
    await page.route('**/recordings/**', (route) => route.abort());
    await page.addInitScript(() => { SpeechSynthesis.prototype.getVoices = () => []; });
    await page.goto('/daily');
    await page.getByTitle('Listen aloud').click();
    await expect(page.getByText('No voice could be reached', { exact: true })).toBeVisible();
    await expect(page.getByTitle('Listen aloud')).toBeVisible();
  });
});
