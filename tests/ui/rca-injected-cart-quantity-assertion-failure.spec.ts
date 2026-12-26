import { expect, test } from './fixtures';
import testData from '../data/test-data.json';

test('Week 3: Investigate 2 injected failures - cart quantity assertion', async ({ page, pages }) => {
  test.fail(true, 'Injected failure: the expected cart quantity is intentionally incorrect.');

  const { productDetails: details, cartModal: modal, cart } = pages;
  await details.goto(testData.products.blueTop.id);
  await details.addToCart();
  await modal.continueShoppingIfVisible();
  await cart.openCart();
  await expect(cart.firstQuantity()).toHaveText('999');
});
