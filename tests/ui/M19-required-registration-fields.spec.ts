import { expect, test } from './fixtures';
import { createTestUser } from './helpers';

test('M19 - Registration required fields validation', async ({ pages }) => {
  const { home, signupLogin, account } = pages;
  const user = createTestUser('M19');

  await test.step('Open signup and provide only the initial signup details', async () => {
    await home.goto();
    await expect(home.page).toHaveTitle(/Automation Exercise/i);
    await home.openSignupLogin();
    await expect(signupLogin.newUserSignupHeading).toBeVisible();
    await signupLogin.startSignup(user.username, user.email);
  });

  await test.step('Attempt to submit the account form without required information', async () => {
    await expect(account.heading).toBeVisible();
    await account.createAccount();
  });

  await test.step('Verify incomplete registration is prevented and required fields are invalid', async () => {
    await expect(account.heading).toBeVisible();
    await expect(account.accountCreatedMessage).not.toBeVisible();
    await expect(account.invalidPassword).toBeVisible();
  });
});
