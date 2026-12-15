import { expect, test } from './fixtures';

import { createTestUser, logoutUser, registerUser } from './helpers';

test('M05 - Logout; verify signed-out state', async ({ page }) => {
  const user = createTestUser('M05');
  await registerUser(page, user);
  await logoutUser(page);
  await expect(page.getByText('Login to your account')).toBeVisible();
});
