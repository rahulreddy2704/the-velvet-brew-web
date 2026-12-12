import { test, expect } from '@playwright/test';

test.describe('footer', () => {
  test('wordmark, concept note, agency credit, photo credit and year', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer).toContainText('The Velvet');
    await expect(footer.getByText('Concept website by Smanv Info Tech')).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Website by Smanv Info Tech' })).toHaveAttribute('href', 'https://smanvit.com');
    await expect(footer.getByText('Photos: Unsplash')).toBeVisible();
    await expect(footer).toContainText(/© \d{4}/);
  });

  test('back to top link is present', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('footer a[href="#"]')).toBeVisible();
  });
});
