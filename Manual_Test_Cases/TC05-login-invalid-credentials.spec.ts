import { expect, test } from './fixtures';

import { createTestUser, logoutUser, registerUser } from './helpers';

test('TC05 - Login with invalid credentials', async ({ page }) => {
  const user = createTestUser('TC05');
  await registerUser(page, user);
  await logoutUser(page);
  await page.locator('[data-qa="login-email"]').fill(user.email);
  await page.locator('[data-qa="login-password"]').fill('WrongPassword@123');
  await page.locator('[data-qa="login-button"]').click();
  await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
});
