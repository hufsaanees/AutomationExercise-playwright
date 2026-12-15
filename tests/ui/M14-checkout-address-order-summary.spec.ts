import { expect, test } from './fixtures';

import { createTestUser, registerUser } from './helpers';

test('M14 - Proceed to checkout and verify address + order summary', async ({ page }) => {
  const user = createTestUser('M14');
  await registerUser(page, user);
  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  await page.locator('.single-products').filter({ hasText: 'Blue Top' }).first().getByText('Add to cart', { exact: true }).first().click();
  const cartModal = page.locator('#cartModal');
  if (await cartModal.isVisible()) {
    await cartModal.getByRole('button', { name: /Continue Shopping/i }).click();
    await expect(cartModal).toBeHidden();
  }
  await page.getByRole('link', { name: /Cart/i }).click();
  await page.getByText('Proceed To Checkout').click();
  await expect(page.getByText('Address Details')).toBeVisible();
  await expect(page.getByText('Review Your Order')).toBeVisible();
  await expect(page.locator('textarea[name="message"]')).toBeVisible();
});
