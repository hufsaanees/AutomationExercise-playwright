import { test, expect } from '../ui/fixtures';
import testData from '../data/test-data.json';

test('Exercise D2 - Add Blue Top and verify cart quantity (baseline assertion)', async ({ page, pages }) => {
  const { productDetails: details, cartModal: modal, cart } = pages;
  await details.goto(testData.products.blueTop.id);
  await details.addToCart();

  await expect(modal.root).toBeVisible();
  await modal.continueShopping();
  await expect(modal.root).toBeHidden();

  await cart.openCart();
  await expect(cart.row(testData.products.blueTop.name)).toBeVisible();
  await expect(cart.quantityFor(testData.products.blueTop.name)).toHaveText(testData.products.blueTop.quantity); // Fixed from injected '5' back to expected default quantity '1'
});
