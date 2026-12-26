import { expect, test } from './fixtures';
import testData from '../data/test-data.json';

test('M12 - Remove product from cart; verify state updates', async ({ page, pages }) => {
  const { productDetails: details, cartModal: modal, cart } = pages;
  for (const productId of [testData.products.blueTop.id, testData.products.menTshirt.id]) {
    await details.goto(productId);
    await details.addToCart();
    await modal.continueShoppingIfVisible();
  }
  await cart.openCart();
  await cart.remove(testData.products.blueTop.name);
  await expect(cart.row(testData.products.blueTop.name)).toHaveCount(0);
  await expect(cart.row(testData.products.menTshirt.name)).toHaveCount(1);
});
