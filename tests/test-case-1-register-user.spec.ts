import { expect, test } from '@playwright/test';

test('Test Case 1: Register User', async ({ page }) => {
  const timestamp = Date.now();
  const username = `Playwright User ${timestamp}`;
  const email = `playwright.${timestamp}@example.com`;
  const password = 'Playwright@123';

  await test.step('Launch browser and verify the home page', async () => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Automation Exercise/i);
    await expect(
      page.locator('h2:visible').filter({ hasText: 'Full-Fledged practice website for Automation Engineers' }).first(),
    ).toBeVisible();
  });

  await test.step('Open signup and create a new user', async () => {
    await page.getByRole('link', { name: /Signup \/ Login/i }).click();
    await expect(page.getByText('New User Signup!')).toBeVisible();
    await page.locator('[data-qa="signup-name"]').fill(username);
    await page.locator('[data-qa="signup-email"]').fill(email);
    await page.locator('[data-qa="signup-button"]').click();
  });

  await test.step('Fill account information', async () => {
    await expect(page.getByText(/ENTER ACCOUNT INFORMATION/i)).toBeVisible();
    await page.locator('#id_gender1').check();
    await page.locator('[data-qa="password"]').fill(password);
    await page.locator('[data-qa="days"]').selectOption('10');
    await page.locator('[data-qa="months"]').selectOption('5');
    await page.locator('[data-qa="years"]').selectOption('1990');
    await page.locator('#newsletter').check();
    await page.locator('#optin').check();
  });

  await test.step('Fill address information and create the account', async () => {
    await page.locator('[data-qa="first_name"]').fill('Playwright');
    await page.locator('[data-qa="last_name"]').fill('Tester');
    await page.locator('[data-qa="company"]').fill('Automation Company');
    await page.locator('[data-qa="address"]').fill('123 Test Street');
    await page.locator('[data-qa="address2"]').fill('Suite 4');
    await page.locator('[data-qa="country"]').selectOption({ label: 'United States' });
    await page.locator('[data-qa="state"]').fill('California');
    await page.locator('[data-qa="city"]').fill('San Francisco');
    await page.locator('[data-qa="zipcode"]').fill('94105');
    await page.locator('[data-qa="mobile_number"]').fill('5551234567');
    await page.locator('[data-qa="create-account"]').click();
  });

  await test.step('Verify the account, then delete it', async () => {
    await expect(page.getByText(/ACCOUNT CREATED!/i)).toBeVisible();
    await page.locator('[data-qa="continue-button"]').click();
    await expect(page.getByText(`Logged in as ${username}`)).toBeVisible();
    await page.getByRole('link', { name: /Delete Account/i }).click();
    await expect(page.getByText(/ACCOUNT DELETED!/i)).toBeVisible();
    await page.locator('[data-qa="continue-button"]').click();
  });
});
