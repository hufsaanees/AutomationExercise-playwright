import { expect, test } from './fixtures';

import { createTestUser, logoutUser, registerUser } from './helpers';

test('M05 - Logout; verify signed-out state', async ({ pages }) => {
  const user = createTestUser('M05');
  await registerUser(pages, user);
  await logoutUser(pages);
  await expect(pages.signupLogin.loginHeading).toBeVisible();
});
