import { expect, test } from '@playwright/test';

test('Week 3: Investigate 2 injected failures - cart quantity assertion', async ({ page }) => {
  test.fail(true, 'Injected failure: the expected cart quantity is intentionally incorrect.');

  await page.goto('/product_details/1', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /Add to cart/i }).click();
  await page.getByRole('button', { name: /Continue Shopping/i }).click();
  await page.getByRole('link', { name: /Cart/i }).click();
  await expect(page.locator('.cart_quantity button').first()).toHaveText('999');
});
