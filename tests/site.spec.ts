import { test, expect } from '@playwright/test';

// Every URL in the head, structured data, robots.txt and sitemap must be absolute, with no env vars set.
test.describe('site-level SEO and URLs', () => {
  test('canonical, og:image and twitter:image are absolute URLs', async ({ page }) => {
    await page.goto('/');
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toMatch(/^https:\/\/[^/]+\/$/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https:\/\/[^/]+\/og-image\.png$/);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', /^https:\/\/[^/]+\/og-image\.png$/);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', /^https:\/\//);
  });

  test('og image is served as a 1200×630 PNG', async ({ request }) => {
    const res = await request.get('/og-image.png');
    expect(res.status()).toBe(200);
    const buf = await res.body();
    expect(buf.subarray(1, 4).toString('ascii')).toBe('PNG');
    expect(buf.readUInt32BE(16)).toBe(1200);
    expect(buf.readUInt32BE(20)).toBe(630);
  });

  test('JSON-LD is a CafeOrCoffeeShop with menu and opening hours', async ({ page }) => {
    await page.goto('/');
    const raw = await page.locator('script[type="application/ld+json"]').textContent();
    const ld = JSON.parse(raw!);
    expect(ld['@type']).toBe('CafeOrCoffeeShop');
    expect(ld.url).toMatch(/^https:\/\//);
    expect(ld.image).toMatch(/^https:\/\/.*og-image\.png$/);
    expect(ld.openingHoursSpecification[0]).toMatchObject({ opens: '08:00', closes: '22:00' });
    expect(ld.hasMenu['@type']).toBe('Menu');
    expect(ld.hasMenu.hasMenuSection).toHaveLength(4);
    expect(ld.hasMenu.hasMenuSection[0].hasMenuItem[0]).toMatchObject({ '@type': 'MenuItem', offers: { priceCurrency: 'INR' } });
    expect(ld.hasMenu.url).toMatch(/^https:\/\/.*#menu$/);
  });

  test('robots.txt points at an absolute sitemap', async ({ request }) => {
    const res = await request.get('/robots.txt');
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain('User-agent: *');
    expect(body).toMatch(/^Sitemap: https:\/\/\S+\/sitemap-index\.xml$/m);
  });

  test('sitemap lists absolute URLs', async ({ request }) => {
    const res = await request.get('/sitemap-index.xml');
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toMatch(/<loc>https:\/\//);
    expect(body).not.toMatch(/<loc>\/[^/]/);
  });

  test('unknown paths get the styled 404 page', async ({ page }) => {
    const res = await page.goto('/no-such-page-here');
    expect(res?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('went');
    await expect(page.getByRole('link', { name: 'Back to the café' })).toBeVisible();
  });

  test('skip link is the first focusable element and reaches main', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main')).toBeAttached();
  });
});
