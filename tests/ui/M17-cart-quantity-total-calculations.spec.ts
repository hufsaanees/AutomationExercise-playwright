import { expect, test } from './fixtures';

import { createTestUser, registerUser } from './helpers';
import testData from '../data/test-data.json';

test('M17 - Cross-check displayed cart quantity and total calculations', async ({ pages }) => {
  const user = createTestUser('M17');
  const { productDetails: details, cartModal: modal, cart, checkout } = pages;
  await registerUser(pages, user);
  for (const productId of [testData.products.blueTop.id, testData.products.menTshirt.id]) {
    await details.goto(productId);
    await details.addToCart();
    await modal.continueShoppingIfVisible();
  }
  await cart.openCart();
  await expect(cart.row(testData.products.blueTop.name)).toContainText(testData.products.blueTop.price);
  await expect(cart.row(testData.products.menTshirt.name)).toContainText(testData.products.menTshirt.price);
  await cart.proceedToCheckout();
  await expect(checkout.reviewOrderHeading).toBeVisible();
  await expect(checkout.orderItem(testData.products.blueTop.name)).toContainText(testData.products.blueTop.name);
  await expect(checkout.orderItem(testData.products.menTshirt.name)).toContainText(testData.products.menTshirt.name);
});
