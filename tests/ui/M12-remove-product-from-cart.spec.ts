import { expect, test } from './fixtures';

test('M12 - Remove product from cart; verify state updates', async ({ page }) => {
  for (const productId of ['1', '2']) {
    await page.goto(`/product_details/${productId}`, { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /Add to cart/i }).click();
    await page.getByRole('button', { name: /Continue Shopping/i }).click();
  }
  await page.getByRole('link', { name: /Cart/i }).click();
  await page.locator('#cart_info_table tbody tr').filter({ hasText: 'Blue Top' }).locator('.cart_quantity_delete').click();
  await expect(page.locator('#cart_info_table tbody tr').filter({ hasText: 'Blue Top' })).toHaveCount(0);
  await expect(page.locator('#cart_info_table tbody tr').filter({ hasText: 'Men Tshirt' })).toHaveCount(1);
});
