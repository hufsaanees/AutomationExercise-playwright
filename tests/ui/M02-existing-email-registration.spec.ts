import { randomUUID } from 'node:crypto';

import { expect, test } from './fixtures';

test('M02 - Registration with already-existing email: appropriate error', async ({ page }) => {
  const username = 'M02 Synthetic User';
  const email = `m02.${Date.now()}.${randomUUID()}@example.com`;
  const password = 'M02Synthetic@123';

  await test.step('Create a fresh account for the duplicate-email precondition', async () => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Automation Exercise/i);
    await page.getByRole('link', { name: /Signup \/ Login/i }).click();
    await expect(page.getByText('New User Signup!')).toBeVisible();
    await page.locator('[data-qa="signup-name"]').fill(username);
    await page.locator('[data-qa="signup-email"]').fill(email);
    await page.locator('[data-qa="signup-button"]').click();

    await expect(page.getByText(/ENTER ACCOUNT INFORMATION/i)).toBeVisible();
    await page.locator('#id_gender1').check();
    await page.locator('[data-qa="password"]').fill(password);
    await page.locator('[data-qa="days"]').selectOption('10');
    await page.locator('[data-qa="months"]').selectOption('5');
    await page.locator('[data-qa="years"]').selectOption('1990');
    await page.locator('[data-qa="first_name"]').fill('M02');
    await page.locator('[data-qa="last_name"]').fill('Tester');
    await page.locator('[data-qa="company"]').fill('M02 Synthetic Company');
    await page.locator('[data-qa="address"]').fill('123 Synthetic Street');
    await page.locator('[data-qa="address2"]').fill('Suite 2');
    await page.locator('[data-qa="country"]').selectOption({ label: 'United States' });
    await page.locator('[data-qa="state"]').fill('California');
    await page.locator('[data-qa="city"]').fill('San Francisco');
    await page.locator('[data-qa="zipcode"]').fill('94105');
    await page.locator('[data-qa="mobile_number"]').fill('5550100124');
    await page.locator('[data-qa="create-account"]').click();
    await expect(page.getByText(/ACCOUNT CREATED!/i)).toBeVisible();
  });

  await test.step('Attempt registration with the existing email address', async () => {
    await page.locator('[data-qa="continue-button"]').click();
    await expect(page.getByText(`Logged in as ${username}`)).toBeVisible();
    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page.getByText('Login to your account')).toBeVisible();

    await page.locator('[data-qa="signup-name"]').fill(`${username} Duplicate`);
    await page.locator('[data-qa="signup-email"]').fill(email);
    await page.locator('[data-qa="signup-button"]').click();
  });

  await test.step('Verify that registration is blocked with a duplicate-email message', async () => {
    await expect(page.getByText('Email Address already exist!')).toBeVisible();
  });
});
