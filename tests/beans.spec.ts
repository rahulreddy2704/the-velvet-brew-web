import { test, expect } from '@playwright/test';

test.describe('beans and brew calculator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#beans');
  });

  test('default is 20 g at 1:16 = 320 ml', async ({ page }) => {
    await expect(page.locator('[data-water]')).toHaveText('320 ml');
    await expect(page.locator('[data-time]')).toHaveText('3:00');
    await expect(page.locator('[data-grams-out]')).toHaveText('20 g');
  });

  test('changing the ratio updates water and brew time', async ({ page }) => {
    await page.getByText('1:17', { exact: true }).click();
    await expect(page.getByLabel('1:17')).toBeChecked();
    await expect(page.locator('[data-water]')).toHaveText('340 ml');
    await expect(page.locator('[data-time]')).toHaveText('3:15');
    await page.getByText('1:15', { exact: true }).click();
    await expect(page.locator('[data-water]')).toHaveText('300 ml');
  });

  test('keyboard on the dose slider updates grams and water', async ({ page }) => {
    const slider = page.getByRole('slider');
    await slider.focus();
    await page.keyboard.press('ArrowRight');
    await expect(slider).toHaveValue('21');
    await expect(page.locator('[data-grams-out]')).toHaveText('21 g');
    await expect(page.locator('[data-water]')).toHaveText('336 ml');
  });

  test('the dose slider is bounded to the configured range', async ({ page }) => {
    const slider = page.getByRole('slider');
    await expect(slider).toHaveAttribute('min', '10');
    await expect(slider).toHaveAttribute('max', '60');
  });

  test('region cards and the tasting-notes caveat are present', async ({ page }) => {
    await expect(page.locator('#beans h3').filter({ hasNotText: 'calculator' })).toHaveCount(4);
    await expect(page.locator('#beans').getByText('Tasting notes are illustrative.')).toBeVisible();
  });
});
