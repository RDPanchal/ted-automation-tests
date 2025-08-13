const { test, expect } = require('@playwright/test');

test('Search and play video on TED', async ({ page }) => {
  // 1. Go to TED site
  await page.goto('https://www.ted.com', { waitUntil: 'domcontentloaded' });

  // 2. Accept cookies using stable XPath (handles dynamic attributes)
  const cookieButton = page.locator("//button[contains(., 'Confirm my choices')]");
  if (await cookieButton.isVisible({ timeout: 5000 }).catch(() => false)) {
    await cookieButton.click();
    console.log('✅ Cookie popup closed');
  } else {
    console.log('ℹ No cookie popup found');
  }

  // 3. Search for a talk
  await page.getByPlaceholder('Search talks').fill('technology');
  await page.keyboard.press('Enter');

  // 4. Wait for search results and click the first one
  const firstResult = page.locator('article').first();
  await firstResult.waitFor({ state: 'visible' });
  await firstResult.click();

  // 5. Click the play video button
  const playButton = page.locator('button[title="Play"]');
  await playButton.waitFor({ state: 'visible' });
  await playButton.click();

  // 6. Verify video is playing
  const videoElement = page.locator('video');
  await page.waitForTimeout(2000); // small delay for playback
  const isPlaying = await videoElement.evaluate(v => !v.paused);
  expect(isPlaying).toBe(true);

  // 7. Wait for 10 seconds before closing
  await page.waitForTimeout(10000);
});
