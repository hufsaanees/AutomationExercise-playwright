import { expect, test } from './fixtures';

import { createTestUser, registerUser } from './helpers';

test('M15 - Complete synthetic-account purchase; verify order confirmation', async ({ page }) => {
  const user = createTestUser('M15');
  await registerUser(page, user);

  // Business journey: search for a product, inspect its details, then purchase it.
  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  await page.getByPlaceholder('Search Product').fill('Blue Top');
  await page.locator('#submit_search').click();
  await expect(page.getByText('Searched Products')).toBeVisible();
  await page.getByRole('link', { name: /View Product/i }).first().click();
  await expect(page).toHaveURL(/product_details\/1/);
  await expect(page.getByText('Blue Top', { exact: true }).last()).toBeVisible();
  await expect(page.getByText('Rs. 500', { exact: true }).last()).toBeVisible();
  await page.getByRole('button', { name: /Add to cart/i }).click();
  const continueShopping = page.getByRole('button', { name: /Continue Shopping/i });
  if (await continueShopping.isVisible()) await continueShopping.click();
  await page.getByRole('link', { name: /Cart/i }).click();
  await page.getByText('Proceed To Checkout').click();
  await page.locator('textarea[name="message"]').fill('M15 synthetic order');
  await page.getByText('Place Order').click();
  await page.locator('[data-qa="name-on-card"]').fill('M15 Synthetic Buyer');
  await page.locator('[data-qa="card-number"]').fill('4111111111111111');
  await page.locator('[data-qa="cvc"]').fill('123');
  await page.locator('[data-qa="expiry-month"]').fill('12');
  await page.locator('[data-qa="expiry-year"]').fill('2030');
  await page.locator('[data-qa="pay-button"]').click();
  await expect(page.getByText(/ORDER PLACED!/i)).toBeVisible();
});
