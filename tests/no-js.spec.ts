import { test, expect } from '@playwright/test';

// With JavaScript disabled: every section readable, no horizontal scroll, the WhatsApp path still works.
for (const [name, viewport] of [['390px', { width: 390, height: 844 }], ['1440px', { width: 1440, height: 900 }]] as const) {
  test.describe(`no JavaScript at ${name}`, () => {
    test.use({ javaScriptEnabled: false, viewport });

    test('no horizontal scroll', async ({ page }) => {
      await page.goto('/');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test('every section heading and the menu categories are readable', async ({ page }) => {
      await page.goto('/');
      for (const id of ['story', 'menu', 'beans', 'space', 'workshops', 'reviews', 'reserve', 'visit', 'faq']) {
        await expect(page.locator(`#${id}`)).toBeVisible();
      }
      for (const dish of ['Velvet latte', 'Masala chai', 'Butter croissant', 'Akuri on toast']) {
        await expect(page.getByRole('heading', { name: dish })).toBeVisible();
      }
    });

    test('the WhatsApp path works and the JS-only form is hidden', async ({ page }) => {
      await page.goto('/#reserve');
      await expect(page.getByRole('link', { name: 'Prefer WhatsApp? Message us directly' })).toBeVisible();
      await expect(page.locator('[data-reserve-form]')).toBeHidden();
    });

    test('FAQ opens without JavaScript', async ({ page }) => {
      await page.goto('/#faq');
      const first = page.locator('#faq details').first();
      await first.locator('summary').click();
      await expect(first).toHaveAttribute('open', '');
    });
  });
}
