import { test, expect } from '@playwright/test';

test.describe('the space', () => {
  test('eyebrow, amenities with icons, and two photos', async ({ page }) => {
    await page.goto('/#space');
    await expect(page.locator('#space-title')).toContainText('004 • The space');
    const amenities = page.locator('#space ul[role="list"] > li');
    await expect(amenities).toHaveCount(5);
    await expect(amenities.first()).toContainText('Fast Wi-Fi');
    // Every amenity chip carries a decorative icon.
    await expect(page.locator('#space ul[role="list"] > li > svg')).toHaveCount(5);
    await expect(page.locator('#space img')).toHaveCount(2);
  });
});
