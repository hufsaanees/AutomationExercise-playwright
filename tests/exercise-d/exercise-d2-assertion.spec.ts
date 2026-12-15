import { expect, test } from '@playwright/test';

test('Exercise D2 - Add Blue Top and verify cart quantity (baseline assertion)', async ({ page }) => {
  await page.goto('/product_details/1', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /Add to cart/i }).click();

  const cartModal = page.locator('#cartModal');
  await expect(cartModal).toBeVisible();
  await cartModal.getByRole('button', { name: /Continue Shopping/i }).click();
  await expect(cartModal).toBeHidden();

  await page.getByRole('link', { name: /Cart/i }).click();
  const blueTop = page.locator('#cart_info_table tbody tr').filter({ hasText: 'Blue Top' });
  await expect(blueTop).toBeVisible();
  await expect(blueTop.locator('.cart_quantity button')).toHaveText('1'); // Fixed from injected '5' back to expected default quantity '1'
});
