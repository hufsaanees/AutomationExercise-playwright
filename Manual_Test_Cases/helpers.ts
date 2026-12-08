import { randomUUID } from 'node:crypto';

import { expect, Page } from '@playwright/test';

export type TestUser = {
  username: string;
  email: string;
  password: string;
};

export function createTestUser(prefix: string): TestUser {
  const id = `${Date.now()}.${randomUUID()}`;
  return {
    username: `${prefix} Synthetic User`,
    email: `${prefix.toLowerCase()}.${id}@example.com`,
    password: `${prefix}Synthetic@123`,
  };
}

export async function registerUser(page: Page, user: TestUser): Promise<void> {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveTitle(/Automation Exercise/i);
  await page.getByRole('link', { name: /Signup \/ Login/i }).click();
  await expect(page.getByText('New User Signup!')).toBeVisible();
  await page.locator('[data-qa="signup-name"]').fill(user.username);
  await page.locator('[data-qa="signup-email"]').fill(user.email);
  await page.locator('[data-qa="signup-button"]').click();
  await expect(page.getByText(/ENTER ACCOUNT INFORMATION/i)).toBeVisible();
  await page.locator('#id_gender1').check();
  await page.locator('[data-qa="password"]').fill(user.password);
  await page.locator('[data-qa="days"]').selectOption('10');
  await page.locator('[data-qa="months"]').selectOption('5');
  await page.locator('[data-qa="years"]').selectOption('1990');
  await page.locator('[data-qa="first_name"]').fill('Synthetic');
  await page.locator('[data-qa="last_name"]').fill('Tester');
  await page.locator('[data-qa="company"]').fill('Automation Exercise QA');
  await page.locator('[data-qa="address"]').fill('123 Synthetic Street');
  await page.locator('[data-qa="address2"]').fill('Suite 1');
  await page.locator('[data-qa="country"]').selectOption({ label: 'United States' });
  await page.locator('[data-qa="state"]').fill('California');
  await page.locator('[data-qa="city"]').fill('San Francisco');
  await page.locator('[data-qa="zipcode"]').fill('94105');
  await page.locator('[data-qa="mobile_number"]').fill('5550100199');
  await page.locator('[data-qa="create-account"]').click();
  await expect(page.getByText(/ACCOUNT CREATED!/i)).toBeVisible();
  await page.locator('[data-qa="continue-button"]').click();
  await expect(page.getByText(`Logged in as ${user.username}`)).toBeVisible();
}

export async function loginUser(page: Page, user: TestUser): Promise<void> {
  await page.goto('/login', { waitUntil: 'domcontentloaded' });
  await expect(page.getByText('Login to your account')).toBeVisible();
  await page.locator('[data-qa="login-email"]').fill(user.email);
  await page.locator('[data-qa="login-password"]').fill(user.password);
  await page.locator('[data-qa="login-button"]').click();
  await expect(page.getByText(`Logged in as ${user.username}`)).toBeVisible();
}

export async function logoutUser(page: Page): Promise<void> {
  await page.getByRole('link', { name: /Logout/i }).click();
  await expect(page.getByText('Login to your account')).toBeVisible();
}

export async function addProduct(page: Page, productName: string, quantity = 1): Promise<void> {
  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  await expect(page.getByText('All Products')).toBeVisible();
  const product = page.locator('.single-products').filter({ hasText: productName }).first();
  await expect(product).toBeVisible();
  await product.getByText('Add to cart', { exact: true }).click();
  if (quantity > 1) {
    await page.goto('/product_details/1', { waitUntil: 'domcontentloaded' });
    await page.locator('#quantity').fill(String(quantity));
    await page.getByRole('button', { name: /Add to cart/i }).click();
  }
  const continueShopping = page.getByRole('button', { name: /Continue Shopping/i });
  if (await continueShopping.isVisible()) {
    await continueShopping.click();
  }
}

export async function openCart(page: Page): Promise<void> {
  await page.getByRole('link', { name: /Cart/i }).click();
  await expect(page).toHaveURL(/view_cart/);
}
