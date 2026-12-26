import { expect, test } from './fixtures';
import testData from '../data/test-data.json';

test('M10 - Increase product quantity; verify cart quantity matches', async ({ page, pages }) => {
  const { productDetails: details, cartModal, cart } = pages;
  await details.goto(testData.products.blueTop.id);
  await details.setQuantity(Number(testData.products.blueTop.quantityThree));
  await details.addToCart();
  await cartModal.viewCart();
  await expect(cart.quantityFor(testData.products.blueTop.name)).toHaveText('3');
  await expect(cart.totalFor(testData.products.blueTop.name)).toHaveText(testData.products.blueTop.totalForQuantityThree);
});
