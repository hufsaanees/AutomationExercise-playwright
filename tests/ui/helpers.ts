import { randomUUID } from 'node:crypto';

import { expect } from '@playwright/test';

import { PageObjects } from './PageObjects';
import { AccountDetails } from './pages/AccountInformationPage';
import testData from '../data/test-data.json';

export type TestUser = {
  username: string;
  email: string;
  password: string;
};

type UserProfile = {
  username: string;
  password?: string;
  emailPrefix: string;
  firstName?: string;
  lastName?: string;
  company?: string;
  address2?: string;
  mobileNumber?: string;
  newsletter?: boolean;
  optin?: boolean;
};

function profileFor(prefix: string): UserProfile {
  const profiles = testData.users as Record<string, UserProfile>;
  const profile = Object.entries(profiles).find(([key]) => key.toLowerCase() === prefix.toLowerCase())?.[1];
  return profile ?? {
    username: `${prefix} Synthetic User`,
    password: `${prefix}Synthetic@123`,
    emailPrefix: prefix.toLowerCase(),
  };
}

export function getAccountDetails(prefix: string): AccountDetails {
  const profile = profileFor(prefix);
  return {
    birthDay: testData.account.birthDay,
    birthMonth: testData.account.birthMonth,
    birthYear: testData.account.birthYear,
    country: testData.account.country,
    ...testData.account.defaultDetails,
    firstName: profile.firstName ?? testData.account.defaultDetails.firstName,
    lastName: profile.lastName ?? testData.account.defaultDetails.lastName,
    company: profile.company ?? testData.account.defaultDetails.company,
    address2: profile.address2 ?? testData.account.defaultDetails.address2,
    mobileNumber: profile.mobileNumber ?? testData.account.defaultDetails.mobileNumber,
    newsletter: profile.newsletter,
    optin: profile.optin,
  };
}

export function createTestUser(prefix: string): TestUser {
  const id = `${Date.now()}.${randomUUID()}`;
  const profile = profileFor(prefix);
  return {
    username: profile.username,
    email: `${profile.emailPrefix}.${id}@example.com`,
    password: profile.password ?? `${prefix}Synthetic@123`,
  };
}

export async function registerUser(pages: PageObjects, user: TestUser): Promise<void> {
  const { home, signupLogin, account } = pages;
  await home.goto();
  await expect(home.page).toHaveTitle(/Automation Exercise/i);
  await home.openSignupLogin();
  await expect(signupLogin.newUserSignupHeading).toBeVisible();
  await signupLogin.startSignup(user.username, user.email);
  await expect(account.heading).toBeVisible();
  await account.fillAccount(user.password, getAccountDetails(user.email.split('.')[0]));
  await account.createAccount();
  await expect(account.accountCreatedMessage).toBeVisible();
  await account.continueAfterCreation();
  await expect(home.loggedInAs(user.username)).toBeVisible();
}

export async function loginUser(pages: PageObjects, user: TestUser): Promise<void> {
  const { signupLogin: login, home } = pages;
  await login.goto();
  await expect(login.loginHeading).toBeVisible();
  await login.login(user.email, user.password);
  await expect(home.loggedInAs(user.username)).toBeVisible();
}

export async function logoutUser(pages: PageObjects): Promise<void> {
  const { home, signupLogin: login } = pages;
  await home.logout();
  await expect(login.loginHeading).toBeVisible();
}

export async function addProduct(pages: PageObjects, productId: string, productName: string, quantity = 1): Promise<void> {
  const { products, productDetails: details, cartModal: modal } = pages;
  await products.goto();
  await expect(products.allProductsHeading).toBeVisible();
  await expect(products.productCard(productName)).toBeVisible();
  await products.addProduct(productName);
  if (quantity > 1) {
    await details.goto(productId);
    await details.setQuantity(quantity);
    await details.addToCart();
  }
  await modal.continueShoppingIfVisible();
}

export async function openCart(pages: PageObjects): Promise<void> {
  await pages.cart.openCart();
  await expect(pages.cart.page).toHaveURL(/view_cart/);
}
