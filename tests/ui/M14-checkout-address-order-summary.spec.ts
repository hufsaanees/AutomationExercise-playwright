import { expect, test } from './fixtures';

import { createTestUser, registerUser } from './helpers';
import testData from '../data/test-data.json';

test('M14 - Proceed to checkout and verify address + order summary', async ({ pages }) => {
  const user = createTestUser('M14');
  const { products, cartModal: modal, cart, checkout } = pages;
  await registerUser(pages, user);
  await products.goto();
  await products.addProduct(testData.products.blueTop.name);
  await modal.continueShoppingIfVisible();
  await cart.openCart();
  await cart.proceedToCheckout();
  await expect(checkout.addressDetailsHeading).toBeVisible();
  await expect(checkout.reviewOrderHeading).toBeVisible();
  await expect(checkout.message).toBeVisible();
});
