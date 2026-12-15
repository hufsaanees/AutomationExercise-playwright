import { randomUUID } from 'node:crypto';

import { expect, test } from './fixtures';

test('M01 - New account registration with unique synthetic email; verify success', async ({ page }) => {
  const username = 'M01 Synthetic User';
  const email = `m01.${Date.now()}.${randomUUID()}@example.com`;
  const password = 'M01Synthetic@123';

  await test.step('Open the home page', async () => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Automation Exercise/i);
  });

  await test.step('Enter a new name and unique email', async () => {
    await page.getByRole('link', { name: /Signup \/ Login/i }).click();
    await expect(page.getByText('New User Signup!')).toBeVisible();
    await page.locator('[data-qa="signup-name"]').fill(username);
    await page.locator('[data-qa="signup-email"]').fill(email);
    await page.locator('[data-qa="signup-button"]').click();
  });

  await test.step('Complete the Account Information form', async () => {
    await expect(page.getByText(/ENTER ACCOUNT INFORMATION/i)).toBeVisible();
    await page.locator('#id_gender1').check();
    await page.locator('[data-qa="password"]').fill(password);
    await page.locator('[data-qa="days"]').selectOption('10');
    await page.locator('[data-qa="months"]').selectOption('5');
    await page.locator('[data-qa="years"]').selectOption('1990');
    await page.locator('#newsletter').check();
    await page.locator('#optin').check();
    await page.locator('[data-qa="first_name"]').fill('M01');
    await page.locator('[data-qa="last_name"]').fill('Tester');
    await page.locator('[data-qa="company"]').fill('M01 Synthetic Company');
    await page.locator('[data-qa="address"]').fill('123 Synthetic Street');
    await page.locator('[data-qa="address2"]').fill('Suite 1');
    await page.locator('[data-qa="country"]').selectOption({ label: 'United States' });
    await page.locator('[data-qa="state"]').fill('California');
    await page.locator('[data-qa="city"]').fill('San Francisco');
    await page.locator('[data-qa="zipcode"]').fill('94105');
    await page.locator('[data-qa="mobile_number"]').fill('5550100123');
    await page.locator('[data-qa="create-account"]').click();
  });

  await test.step('Verify that the account was created', async () => {
    await expect(page.getByText(/ACCOUNT CREATED!/i)).toBeVisible();
  });
});
