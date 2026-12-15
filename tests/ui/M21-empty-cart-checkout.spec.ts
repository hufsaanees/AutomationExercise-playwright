import { expect, test } from './fixtures';

test('M21 - Attempt checkout with an empty cart', async ({ page }) => {
  await page.goto('/view_cart', { waitUntil: 'domcontentloaded' });
  await expect(page.getByText('Cart is empty!')).toBeVisible();
  await expect(page.getByText('Proceed To Checkout')).not.toBeVisible();
});
