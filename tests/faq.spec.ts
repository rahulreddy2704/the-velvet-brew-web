import { test, expect } from '@playwright/test';

test.describe('faq accordion', () => {
  test('five native details, closed by default, opened by click and by keyboard', async ({ page }) => {
    await page.goto('/#faq');
    const items = page.locator('#faq details');
    await expect(items).toHaveCount(5);
    await expect(items.first()).not.toHaveAttribute('open', '');

    await items.first().locator('summary').click();
    await expect(items.first()).toHaveAttribute('open', '');
    await expect(items.first().locator('p')).toBeVisible();

    await items.nth(1).locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(items.nth(1)).toHaveAttribute('open', '');
    await page.keyboard.press('Space');
    await expect(items.nth(1)).not.toHaveAttribute('open', '');
  });

  test('questions are numbered 01 to 05', async ({ page }) => {
    await page.goto('/#faq');
    await expect(page.locator('#faq summary').first()).toContainText('01');
    await expect(page.locator('#faq summary').nth(4)).toContainText('05');
  });
});
