import { expect, test } from './fixtures';

test('M16 - Review contact form required data and feedback behavior', async ({ page }) => {
  await page.goto('/contact_us', { waitUntil: 'domcontentloaded' });
  await expect(page.getByText('Get In Touch')).toBeVisible();
  await page.locator('[data-qa="name"]').fill('M16 Synthetic User');
  await page.locator('[data-qa="email"]').fill(`m16.${Date.now()}@example.com`);
  await page.locator('[data-qa="subject"]').fill('M16 synthetic subject');
  await page.locator('[data-qa="message"]').fill('M16 synthetic message');
  // Both the valid and invalid submissions can show the site's native alert.
  // Accept every dialog so it cannot block the page or fixture teardown.
  page.on('dialog', dialog => dialog.accept());
  await page.locator('[data-qa="submit-button"]').click();
  await expect(page.locator('#contact-page').getByText(/Success! Your details have been submitted successfully/i)).toBeVisible();

  await page.goto('/contact_us', { waitUntil: 'domcontentloaded' });
  await page.locator('[data-qa="name"]').fill('M16 Synthetic User');
  await page.locator('[data-qa="subject"]').fill('M16 missing email');
  await page.locator('[data-qa="message"]').fill('Email is intentionally empty');
  await page.locator('[data-qa="submit-button"]').click();
  await expect(page.locator('[data-qa="email"]:invalid')).toBeVisible();
});
