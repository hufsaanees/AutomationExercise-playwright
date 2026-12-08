import { expect, test } from './fixtures';

import { createTestUser, registerUser } from './helpers';

test('TC16 - Verify checkout address and order summary', async ({ page }) => {
  const user = createTestUser('TC16');
  await registerUser(page, user);
  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  await page.locator('.single-products').filter({ hasText: 'Blue Top' }).first().getByText('Add to cart', { exact: true }).first().click();
  const continueShopping = page.getByRole('button', { name: /Continue Shopping/i });
  if (await continueShopping.isVisible()) {
    await continueShopping.click();
    await expect(page.locator('#cartModal')).toBeHidden();
  }
  await page.getByRole('link', { name: /Cart/i }).click();
  await page.getByText('Proceed To Checkout').click();
  await expect(page.getByText('Address Details')).toBeVisible();
  await expect(page.getByText('Review Your Order')).toBeVisible();
  await expect(page.locator('textarea[name="message"]')).toBeVisible();
});
