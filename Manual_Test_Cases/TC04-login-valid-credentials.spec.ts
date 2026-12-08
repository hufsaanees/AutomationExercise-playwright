import { expect, test } from './fixtures';

import { createTestUser, loginUser, logoutUser, registerUser } from './helpers';

test('TC04 - Login with valid credentials', async ({ page }) => {
  const user = createTestUser('TC04');
  await registerUser(page, user);
  await logoutUser(page);
  await loginUser(page, user);
  await expect(page.getByText(`Logged in as ${user.username}`)).toBeVisible();
});
