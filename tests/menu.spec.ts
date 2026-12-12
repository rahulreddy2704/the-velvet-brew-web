import { test, expect } from '@playwright/test';

test.describe('menu tabs and dietary filters', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#menu');
  });

  test('tabs follow the WAI-ARIA pattern and switch panels and images', async ({ page }) => {
    const tabs = page.getByRole('tab');
    await expect(tabs).toHaveCount(4);
    await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');

    await page.getByRole('tab', { name: 'Not coffee' }).click();
    await expect(page.getByRole('tab', { name: 'Not coffee' })).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#panel-not-coffee')).toBeVisible();
    await expect(page.locator('#panel-coffee')).toBeHidden();
    await expect(page.getByRole('heading', { name: 'Ceremonial matcha latte' })).toBeVisible();
    await expect(page.locator('[data-tab-image="not-coffee"]')).toHaveClass(/opacity-100/);
    await expect(page.locator('[data-tab-image="coffee"]')).toHaveClass(/opacity-0/);
  });

  test('arrow keys, Home and End move between tabs', async ({ page }) => {
    await page.locator('#tab-coffee').focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#tab-not-coffee')).toBeFocused();
    await expect(page.locator('#panel-not-coffee')).toBeVisible();
    await page.keyboard.press('End');
    await expect(page.locator('#tab-brunch')).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#tab-coffee')).toBeFocused(); // wraps
    await page.keyboard.press('Home');
    await expect(page.locator('#tab-coffee')).toBeFocused();
  });

  test('dietary filters are aria-pressed and combine with AND', async ({ page }) => {
    const v = page.getByRole('button', { name: /^V · Vegetarian$/ });
    const gf = page.getByRole('button', { name: /^GF · Gluten-free$/ });
    await v.click();
    await expect(v).toHaveAttribute('aria-pressed', 'true');
    await gf.click();
    // Coffee: V and GF → latte, flat white, cortado, South Indian filter. Pour-over is VG (no V tag) and hidden.
    await expect(page.locator('#panel-coffee [data-item]:visible')).toHaveCount(4);
    await expect(page.getByRole('status').filter({ hasText: 'Showing 4 of 6 dishes.' })).toBeAttached();
    await expect(page.locator('#panel-coffee [data-item]:visible').filter({ hasText: 'Pour-over' })).toHaveCount(0);
  });

  test('empty state and live count when no item matches', async ({ page }) => {
    await page.getByRole('tab', { name: 'Brunch' }).click();
    await page.getByRole('button', { name: /^VG · Vegan$/ }).click();
    await expect(page.locator('#panel-brunch [data-empty]')).toBeVisible();
    await expect(page.locator('[data-filter-status]')).toHaveText('No items match these filters.');
    await page.getByRole('button', { name: /^VG · Vegan$/ }).click();
    await expect(page.locator('#panel-brunch [data-empty]')).toBeHidden();
    await expect(page.locator('[data-filter-status]')).toHaveText('Showing all 4 dishes.');
  });

  test('prices are rupee-formatted and the illustrative note is visible', async ({ page }) => {
    await expect(page.locator('#panel-coffee').getByText('₹260').first()).toBeVisible();
    await expect(page.locator('#menu').getByText(/Prices are illustrative/)).toBeVisible();
  });
});
