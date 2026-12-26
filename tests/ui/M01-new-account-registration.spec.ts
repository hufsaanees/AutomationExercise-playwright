import { expect, test } from './fixtures';
import testData from '../data/test-data.json';
import { createTestUser, getAccountDetails } from './helpers';

test('M01 - New account registration with unique synthetic email; verify success', async ({ pages }) => {
  const { home, signupLogin, account } = pages;
  const user = createTestUser('M01');

  await test.step('Open the home page', async () => {
    await home.goto();
    await expect(home.page).toHaveTitle(new RegExp(testData.site.title, 'i'));
  });

  await test.step('Enter a new name and unique email', async () => {
    await home.openSignupLogin();
    await expect(signupLogin.newUserSignupHeading).toBeVisible();
    await signupLogin.startSignup(user.username, user.email);
  });

  await test.step('Complete the Account Information form', async () => {
    await expect(account.heading).toBeVisible();
    await account.fillAccount(user.password, getAccountDetails('M01'));
    await account.createAccount();
  });

  await test.step('Verify that the account was created', async () => {
    await expect(account.accountCreatedMessage).toBeVisible();
  });
});
