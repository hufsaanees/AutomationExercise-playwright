import { expect, test } from './fixtures';

test('TC20 - Validate Contact Us form', async ({ page }) => {
  await page.goto('/contact_us', { waitUntil: 'domcontentloaded' });
  await expect(page.getByText('Get In Touch')).toBeVisible();
  await page.locator('[data-qa="name"]').fill('TC20 Synthetic User');
  await page.locator('[data-qa="email"]').fill(`tc20.${Date.now()}@example.com`);
  await page.locator('[data-qa="subject"]').fill('TC20 synthetic subject');
  await page.locator('[data-qa="message"]').fill('TC20 synthetic message');
  page.once('dialog', dialog => dialog.accept());
  await page.locator('[data-qa="submit-button"]').click();
  await expect(page.locator('#contact-page').getByText(/Success! Your details have been submitted successfully/i)).toBeVisible();

  await page.goto('/contact_us', { waitUntil: 'domcontentloaded' });
  await page.locator('[data-qa="name"]').fill('TC20 Synthetic User');
  await page.locator('[data-qa="subject"]').fill('TC20 missing email');
  await page.locator('[data-qa="message"]').fill('Email is intentionally empty');
  await page.locator('[data-qa="submit-button"]').click();
  await expect(page.locator('[data-qa="email"]:invalid')).toBeVisible();
});
