import { expect, test } from './fixtures';

import { createTestUser, loginUser, logoutUser, registerUser } from './helpers';

test('M13 - Cart state across signup/login transition; validate persistence', async ({ page }) => {
  const user = createTestUser('M13');
  await registerUser(page, user);
  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  const product = page.locator('.single-products').filter({ hasText: 'Blue Top' }).first();
  await product.getByText('Add to cart', { exact: true }).first().click();
  const cartModal = page.locator('#cartModal');
  if (await cartModal.isVisible()) {
    await cartModal.getByRole('button', { name: /Continue Shopping/i }).click();
    await expect(cartModal).toBeHidden();
  }
  await logoutUser(page);
  await loginUser(page, user);
  await page.getByRole('link', { name: /Cart/i }).click();
  await expect(page.locator('#cart_info_table tbody tr').filter({ hasText: 'Blue Top' })).toHaveCount(1);
});
