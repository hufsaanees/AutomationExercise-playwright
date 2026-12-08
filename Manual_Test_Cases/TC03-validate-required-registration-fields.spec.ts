import { randomUUID } from 'node:crypto';

import { expect, test } from './fixtures';

test('TC03 - Validate required registration fields', async ({ page }) => {
  const email = `tc03.${Date.now()}.${randomUUID()}@example.com`;

  await test.step('Open signup and provide only the initial signup details', async () => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(/Automation Exercise/i);
    await page.getByRole('link', { name: /Signup \/ Login/i }).click();
    await expect(page.getByText('New User Signup!')).toBeVisible();
    await page.locator('[data-qa="signup-name"]').fill('TC03 Synthetic User');
    await page.locator('[data-qa="signup-email"]').fill(email);
    await page.locator('[data-qa="signup-button"]').click();
  });

  await test.step('Attempt to submit the account form without required information', async () => {
    await expect(page.getByText(/ENTER ACCOUNT INFORMATION/i)).toBeVisible();
    await page.locator('[data-qa="create-account"]').click();
  });

  await test.step('Verify incomplete registration is prevented and required fields are invalid', async () => {
    await expect(page.getByText(/ENTER ACCOUNT INFORMATION/i)).toBeVisible();
    await expect(page.getByText(/ACCOUNT CREATED!/i)).not.toBeVisible();
    await expect(page.locator('[data-qa="password"]:invalid')).toBeVisible();
  });
});
