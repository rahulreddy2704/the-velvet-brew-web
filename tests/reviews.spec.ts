import { test, expect } from '@playwright/test';

test.describe('reviews region', () => {
  test('is labelled illustrative and keyboard-scrollable', async ({ page }) => {
    await page.goto('/#reviews');
    await expect(page.getByText('Illustrative guest reviews')).toBeVisible();
    const region = page.locator('[data-scroller]');
    await expect(region).toHaveAttribute('tabindex', '0');
    await region.focus();
    const before = await region.evaluate((el) => el.scrollLeft);
    for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowRight');
    const after = await region.evaluate((el) => el.scrollLeft);
    expect(after).toBeGreaterThan(before);
  });

  test('mouse drag scrolls the region (desktop)', async ({ page, isMobile }) => {
    test.skip(isMobile, 'mouse drag is the desktop extra; touch scrolls natively');
    await page.goto('/#reviews');
    const region = page.locator('[data-scroller]');
    await region.scrollIntoViewIfNeeded();
    const box = (await region.boundingBox())!;
    const y = box.y + box.height / 2;
    await page.mouse.move(box.x + box.width - 80, y);
    await page.mouse.down();
    await page.mouse.move(box.x + 80, y, { steps: 8 });
    await page.mouse.up();
    expect(await region.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  });
});
