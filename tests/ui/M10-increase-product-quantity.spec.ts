import { expect, test } from './fixtures';

test('M10 - Increase product quantity; verify cart quantity matches', async ({ page }) => {
  await page.goto('/product_details/1', { waitUntil: 'domcontentloaded' });
  await page.locator('#quantity').fill('3');
  await page.getByRole('button', { name: /Add to cart/i }).click();
  await page.getByText('View Cart', { exact: true }).click();
  const row = page.locator('#cart_info_table tbody tr').filter({ hasText: 'Blue Top' });
  await expect(row.locator('.cart_quantity button')).toHaveText('3');
  await expect(row.locator('.cart_total_price')).toHaveText('Rs. 1500');
});
