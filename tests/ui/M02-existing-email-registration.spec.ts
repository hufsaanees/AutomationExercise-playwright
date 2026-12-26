import { expect, test } from './fixtures';
import testData from '../data/test-data.json';
import { createTestUser, getAccountDetails } from './helpers';

test('M02 - Registration with already-existing email: appropriate error', async ({ pages }) => {
  const { home, signupLogin, account } = pages;
  const user = createTestUser('M02');

  await test.step('Create a fresh account for the duplicate-email precondition', async () => {
    await home.goto();
    await expect(home.page).toHaveTitle(new RegExp(testData.site.title, 'i'));
    await home.openSignupLogin();
    await expect(signupLogin.newUserSignupHeading).toBeVisible();
    await signupLogin.startSignup(user.username, user.email);

    await expect(account.heading).toBeVisible();
    await account.fillAccount(user.password, getAccountDetails('M02'));
    await account.createAccount();
    await expect(account.accountCreatedMessage).toBeVisible();
  });

  await test.step('Attempt registration with the existing email address', async () => {
    await account.continueAfterCreation();
    await expect(home.loggedInAs(user.username)).toBeVisible();
    await home.logout();
    await expect(signupLogin.loginHeading).toBeVisible();

    await signupLogin.startSignup(`${user.username} Duplicate`, user.email);
  });

  await test.step('Verify that registration is blocked with a duplicate-email message', async () => {
    await expect(signupLogin.duplicateEmailMessage).toBeVisible();
  });
});
