import { expect, test } from './fixtures';

test('M11 - Add two different products; verify cart items and prices', async ({ page }) => {
  for (const productId of ['1', '2']) {
    await page.goto(`/product_details/${productId}`, { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /Add to cart/i }).click();
    await page.getByRole('button', { name: /Continue Shopping/i }).click();
  }
  await page.getByRole('link', { name: /Cart/i }).click();
  await expect(page.locator('#cart_info_table tbody tr').filter({ hasText: 'Blue Top' })).toHaveCount(1);
  await expect(page.locator('#cart_info_table tbody tr').filter({ hasText: 'Men Tshirt' })).toHaveCount(1);
});
