import { expect, test } from './fixtures';

test('TC22 - Add a recommended item to the cart', async ({ pages }) => {
  const { home, cartModal: modal, cart } = pages;

  await home.goto();
  await expect(home.recommendedItems).toBeVisible();
  const recommendedProductName = await home.getFirstRecommendedProductName();
  expect(recommendedProductName).not.toBe('');

  await home.addFirstRecommendedProduct();
  await modal.viewCart();
  await expect(cart.row(recommendedProductName)).toHaveCount(1);
});
