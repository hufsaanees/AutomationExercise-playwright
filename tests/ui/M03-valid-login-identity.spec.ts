import { expect, test } from './fixtures';

import { createTestUser, loginUser, logoutUser, registerUser } from './helpers';

test('M03 - Login with valid test account and verify account identity', async ({ pages }) => {
  const user = createTestUser('M03');
  await registerUser(pages, user);
  await logoutUser(pages);
  await loginUser(pages, user);
  await expect(pages.home.loggedInAs(user.username)).toBeVisible();
});
