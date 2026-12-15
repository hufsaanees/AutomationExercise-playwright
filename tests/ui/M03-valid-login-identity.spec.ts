import { expect, test } from './fixtures';

import { createTestUser, loginUser, logoutUser, registerUser } from './helpers';

test('M03 - Login with valid test account and verify account identity', async ({ page }) => {
  const user = createTestUser('M03');
  await registerUser(page, user);
  await logoutUser(page);
  await loginUser(page, user);
  await expect(page.getByText(`Logged in as ${user.username}`)).toBeVisible();
});
