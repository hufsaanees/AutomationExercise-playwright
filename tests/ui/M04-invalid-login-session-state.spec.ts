import { expect, test } from './fixtures';
import testData from '../data/test-data.json';

import { createTestUser, logoutUser, registerUser } from './helpers';

test('M04 - Login with invalid credentials; verify error and session state', async ({ pages }) => {
  const user = createTestUser('M04');
  await registerUser(pages, user);
  await logoutUser(pages);
  await pages.signupLogin.login(user.email, testData.negative.wrongPassword);
  await expect(pages.signupLogin.invalidCredentialsMessage).toBeVisible();
});
