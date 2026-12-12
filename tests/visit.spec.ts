import { test, expect } from '@playwright/test';

test.describe('visit', () => {
  test.describe('New York browser', () => {
    test.use({ timezoneId: 'America/New_York' });
    test('live badge reads Open now at 09:00 Kolkata time', async ({ page }) => {
      await page.clock.setFixedTime(new Date('2026-12-12T03:30:00Z'));
      await page.goto('/#visit');
      await expect(page.locator('[data-visit-label]')).toHaveText('Open now');
    });
  });

  test('live badge reads Opens tomorrow 8 AM at 22:00 Kolkata time', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-12T16:30:00Z'));
    await page.goto('/#visit');
    await expect(page.locator('[data-visit-label]')).toHaveText('Opens tomorrow 8 AM');
  });

  test('address, hours, contact and directions are present', async ({ page }) => {
    await page.goto('/#visit');
    await expect(page.locator('address')).toContainText('Jubilee Hills');
    await expect(page.locator('#visit dd', { hasText: 'Until 4 PM' })).toBeVisible();
    await expect(page.locator('a[href^="tel:"]')).toHaveCount(1);
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(1);
    await expect(page.getByRole('link', { name: /Get directions/ })).toHaveAttribute('href', /google\.com\/maps/);
    await expect(page.locator('#visit').getByText('illustrative', { exact: false })).toBeVisible();
  });
});
