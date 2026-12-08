import { expect, test } from '@playwright/test';

test('Test Case 2: Login User with correct email and password', async ({ page }) => {
  const timestamp = Date.now();
  const username = `Test User ${timestamp}`;
  const email = `test.user.${timestamp}@example.com`;
  const password = 'Playwright@123';

  await test.step('Launch browser and verify the home page', async () => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Automation Exercise/i);
    await expect(
      page.locator('h2:visible').filter({ hasText: 'Full-Fledged practice website for Automation Engineers' }).first(),
    ).toBeVisible();
  });

  await test.step('Create a registered user for the login flow', async () => {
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
    await page.locator('[data-qa="first_name"]').fill('Test');
    await page.locator('[data-qa="last_name"]').fill('User');
    await page.locator('[data-qa="address"]').fill('123 Test Street');
    await page.locator('[data-qa="country"]').selectOption({ label: 'United States' });
    await page.locator('[data-qa="state"]').fill('California');
    await page.locator('[data-qa="city"]').fill('San Francisco');
    await page.locator('[data-qa="zipcode"]').fill('94105');
    await page.locator('[data-qa="mobile_number"]').fill('5551234567');
    await page.locator('[data-qa="create-account"]').click();

    await expect(page.getByText(/ACCOUNT CREATED!/i)).toBeVisible();
    await page.locator('[data-qa="continue-button"]').click();
    await expect(page.getByText(`Logged in as ${username}`)).toBeVisible();
    await page.getByRole('link', { name: /Logout/i }).click();
  });

  await test.step('Log in with the correct email and password', async () => {
    await expect(page.getByText('Login to your account')).toBeVisible();
    await page.locator('[data-qa="login-email"]').fill(email);
    await page.locator('[data-qa="login-password"]').fill(password);
    await page.locator('[data-qa="login-button"]').click();
  });

  await test.step('Verify login and delete the account', async () => {
    await expect(page.getByText(`Logged in as ${username}`)).toBeVisible();
    await page.getByRole('link', { name: /Delete Account/i }).click();
    await expect(page.getByText(/ACCOUNT DELETED!/i)).toBeVisible();
  });
});
