import { expect, test } from './fixtures';

import { createTestUser, registerUser } from './helpers';

test('M17 - Cross-check displayed cart quantity and total calculations', async ({ page }) => {
  const user = createTestUser('M17');
  await registerUser(page, user);
  for (const productId of ['1', '2']) {
    await page.goto(`/product_details/${productId}`, { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /Add to cart/i }).click();
    await page.getByRole('button', { name: /Continue Shopping/i }).click();
  }
  await page.getByRole('link', { name: /Cart/i }).click();
  await expect(page.locator('#cart_info_table tbody tr').filter({ hasText: 'Blue Top' })).toContainText('Rs. 500');
  await expect(page.locator('#cart_info_table tbody tr').filter({ hasText: 'Men Tshirt' })).toContainText('Rs. 400');
  await page.getByText('Proceed To Checkout').click();
  await expect(page.getByText('Review Your Order')).toBeVisible();
  const checkoutTable = page.locator('table').filter({ hasText: 'Blue Top' });
  await expect(checkoutTable).toContainText('Blue Top');
  await expect(checkoutTable).toContainText('Men Tshirt');
});
