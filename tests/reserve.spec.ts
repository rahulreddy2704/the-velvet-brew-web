import { test, expect } from '@playwright/test';

// 2026-12-12 12:00 in Kolkata (06:30 UTC). Used for every test that depends on "today".
const NOON_IST = new Date('2026-12-12T06:30:00Z');
// 2026-12-12 19:00 in Kolkata: the 7 PM slot has just passed, 8 PM is still open.
const SEVEN_PM_IST = new Date('2026-12-12T13:30:00Z');

async function openReserve(page: import('@playwright/test').Page, now: Date) {
  await page.clock.setFixedTime(now);
  await page.goto('/#reserve');
}

test.describe('reserve form', () => {
  test('empty submit shows inline errors and opens nothing', async ({ page }) => {
    let popups = 0;
    page.on('popup', () => popups++);
    await openReserve(page, NOON_IST);
    await page.getByRole('button', { name: 'Send request on WhatsApp' }).click();
    await expect(page.locator('[data-form-status]')).toHaveText('Please fix the highlighted fields.');
    await expect(page.locator('[data-err="date"]')).toHaveText('Choose a date.');
    await expect(page.locator('[data-err="time"]')).toHaveText('Choose a time.');
    await expect(page.locator('[data-err="name"]')).toHaveText('Enter your name.');
    await expect(page.locator('[data-err="phone"]')).toHaveText('Enter a 10-digit Indian mobile number.');
    await expect(page.locator('#res-date')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#res-date')).toBeFocused();
    expect(popups).toBe(0);
  });

  test('past dates and dates beyond the booking window are rejected', async ({ page }) => {
    await openReserve(page, NOON_IST);
    await page.locator('#res-date').fill('2026-12-10');
    await page.getByRole('button', { name: 'Send request on WhatsApp' }).click();
    await expect(page.locator('[data-err="date"]')).toHaveText('Choose today or a later date.');
    await page.locator('#res-date').fill('2027-03-01');
    await page.getByRole('button', { name: 'Send request on WhatsApp' }).click();
    await expect(page.locator('[data-err="date"]')).toHaveText('Bookings open up to 60 days ahead.');
  });

  test('phone must be a 10-digit Indian mobile; spaces and +91 are accepted', async ({ page }) => {
    await openReserve(page, NOON_IST);
    await page.locator('#res-phone').fill('12345');
    await page.getByRole('button', { name: 'Send request on WhatsApp' }).click();
    await expect(page.locator('[data-err="phone"]')).toHaveText('Enter a 10-digit Indian mobile number.');
    await page.locator('#res-phone').fill('+91 98765-43210');
    await page.getByRole('button', { name: 'Send request on WhatsApp' }).click();
    await expect(page.locator('[data-err="phone"]')).toHaveText('');
  });

  test('a valid request opens a WhatsApp message with every detail, and POSTs nothing', async ({ page }) => {
    await page.context().route('https://wa.me/**', (route) =>
      route.fulfill({ status: 200, contentType: 'text/html', body: '<p>ok</p>' }));
    const posts: string[] = [];
    page.on('request', (r) => { if (r.method() === 'POST') posts.push(r.url()); });

    await openReserve(page, NOON_IST);
    await page.locator('#res-date').fill('2026-12-14');
    await page.getByText('7 PM', { exact: true }).click();
    await page.locator('#res-guests').selectOption('4');
    await page.locator('#res-seating').selectOption('Terrace');
    await page.locator('#res-name').fill('Asha Rao');
    await page.locator('#res-phone').fill('98765 43210');
    await page.locator('#res-note').fill('Birthday');

    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('button', { name: 'Send request on WhatsApp' }).click();
    const popup = await popupPromise;
    await popup.waitForURL(/wa\.me/);

    const url = new URL(popup.url());
    expect(url.origin + url.pathname).toMatch(/^https:\/\/wa\.me\/\d+$/);
    const text = url.searchParams.get('text') ?? '';
    expect(text).toContain('Hi The Velvet Brew, I would like to save a table.');
    expect(text).toMatch(/Date: .*14 Dec 2026/);
    expect(text).toContain('Time: 7 PM');
    expect(text).toContain('Guests: 4');
    expect(text).toContain('Seating: Terrace');
    expect(text).toContain('Name: Asha Rao');
    expect(text).toContain('Phone: 9876543210');
    expect(text).toContain('Note: Birthday');

    await expect(page.locator('[data-success]')).toBeVisible();
    await expect(page.locator('[data-success-link]')).toHaveAttribute('href', /^https:\/\/wa\.me\//);
    expect(posts).toEqual([]);
  });

  test('today’s slots that have already passed in Kolkata are disabled', async ({ page }) => {
    await openReserve(page, SEVEN_PM_IST);
    await page.locator('#res-date').fill('2026-12-12');
    await expect(page.locator('input[name="time"][value="19:00"]')).toBeDisabled();
    await expect(page.locator('input[name="time"][value="20:00"]')).toBeEnabled();
    await expect(page.locator('input[name="time"][value="08:00"]')).toBeDisabled();
  });
});

test.describe('reserve dates use Asia/Kolkata, not the visitor’s clock', () => {
  // 03:30 UTC on 12 Dec is 09:00 IST on 12 Dec, but still 11 Dec in New York.
  const EARLY_IST = new Date('2026-12-12T03:30:00Z');

  test.describe('New York browser', () => {
    test.use({ timezoneId: 'America/New_York' });
    test('date minimum is the Kolkata date', async ({ page }) => {
      await openReserve(page, EARLY_IST);
      await expect(page.locator('#res-date')).toHaveAttribute('min', '2026-12-12');
      await expect(page.locator('#res-date')).toHaveAttribute('max', '2027-02-10');
    });
  });

  test.describe('Kolkata browser', () => {
    test.use({ timezoneId: 'Asia/Kolkata' });
    test('date minimum is the Kolkata date', async ({ page }) => {
      await openReserve(page, EARLY_IST);
      await expect(page.locator('#res-date')).toHaveAttribute('min', '2026-12-12');
    });
  });
});
