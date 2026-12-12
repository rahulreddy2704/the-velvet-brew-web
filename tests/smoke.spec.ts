import { test, expect } from '@playwright/test';

test('home page loads with title and hero', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Velvet Brew/);
  await expect(page.locator('h1')).toBeVisible();
});

test('no console errors on load', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto('/');
  expect(errors).toEqual([]);
});

// Open-now badge. Expected labels are Asia/Kolkata (UTC+05:30); the clock is mocked to an exact UTC instant.
// Each describe runs in a browser whose own timezone differs, to prove the logic ignores the visitor's clock.
const openCases: Array<[string, string, string]> = [
  ['2026-12-12T03:30:00Z', 'Open now', '09:00 IST mid-morning'],
  ['2026-12-12T02:29:00Z', 'Opens 8 AM', '07:59 IST, one minute before opening'],
  ['2026-12-12T02:30:00Z', 'Open now', '08:00 IST, exactly at opening'],
  ['2026-12-12T16:29:00Z', 'Open now', '21:59 IST, one minute before closing'],
  ['2026-12-12T16:30:00Z', 'Opens tomorrow 8 AM', '22:00 IST, exactly at closing'],
  ['2026-12-11T19:00:00Z', 'Opens 8 AM', '00:30 IST, after midnight, before opening'],
];

for (const timezoneId of ['America/New_York', 'Asia/Kolkata']) {
  test.describe(`open-now badge in browser timezone ${timezoneId}`, () => {
    test.use({ timezoneId });
    for (const [instant, expected, label] of openCases) {
      test(`${label} → "${expected}"`, async ({ page }) => {
        await page.clock.setFixedTime(new Date(instant));
        await page.goto('/');
        await expect(page.locator('[data-open-status]')).toHaveText(expected);
      });
    }
  });
}

test.describe('mobile menu', () => {
  test('opens as a dialog, traps focus, closes on Escape and returns focus', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile-only: the toggle is hidden at desktop widths');
    await page.goto('/');
    const toggle = page.locator('[data-menu-toggle]');
    const dialog = page.locator('[data-menu-panel]');

    await expect(dialog).toBeHidden();
    await toggle.click();
    await expect(dialog).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');

    // Tab through more stops than the dialog holds; focus must stay inside it.
    for (let i = 0; i < 12; i++) await page.keyboard.press('Tab');
    const insideDialog = await page.evaluate(() => !!document.activeElement?.closest('[data-menu-panel]'));
    expect(insideDialog).toBe(true);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(toggle).toBeFocused();
  });
});

test('primary nav links point at sections on the page', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.locator('nav[aria-label="Primary"] a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    expect(href).toMatch(/^#/);
  }
});
