import { expect, test } from './fixtures';

import { createTestUser, logoutUser, registerUser } from './helpers';

test('M04 - Login with invalid credentials; verify error and session state', async ({ page }) => {
  const user = createTestUser('M04');
  await registerUser(page, user);
  await logoutUser(page);
  await page.locator('[data-qa="login-email"]').fill(user.email);
  await page.locator('[data-qa="login-password"]').fill('WrongPassword@123');
  await page.locator('[data-qa="login-button"]').click();
  await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
});
