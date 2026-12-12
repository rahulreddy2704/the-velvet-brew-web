import { test, expect } from '@playwright/test';

test.describe('workshops', () => {
  test('three cards, each marked illustrative, each opening WhatsApp prefilled with its name', async ({ page }) => {
    await page.goto('/#workshops');
    const cards = page.locator('#workshops li');
    await expect(cards).toHaveCount(3);
    await expect(page.locator('#workshops').getByText('(illustrative)')).toHaveCount(3);

    const titles = ['Latte art basics', 'Brewing at home', 'Cupping session'];
    for (const [i, title] of titles.entries()) {
      const href = await cards.nth(i).getByRole('link').getAttribute('href');
      const url = new URL(href!);
      expect(url.origin).toBe('https://wa.me');
      expect(url.searchParams.get('text')).toContain(`"${title}"`);
    }
  });
});
