import { expect, test } from './fixtures';

import { createTestUser, logoutUser, registerUser } from './helpers';

test('TC06 - Logout', async ({ page }) => {
  const user = createTestUser('TC06');
  await registerUser(page, user);
  await logoutUser(page);
  await expect(page.getByText('Login to your account')).toBeVisible();
});
