import { expect, test } from './fixtures';

test('M21 - Attempt checkout with an empty cart', async ({ page, pages }) => {
  const { cart } = pages;
  await cart.goto();
  await expect(cart.emptyCartMessage).toBeVisible();
  await expect(cart.proceedToCheckoutButton).not.toBeVisible();
});
