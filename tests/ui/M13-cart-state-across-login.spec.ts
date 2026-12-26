import { expect, test } from './fixtures';

import { createTestUser, loginUser, logoutUser, registerUser } from './helpers';
import testData from '../data/test-data.json';

test('M13 - Cart state across signup/login transition; validate persistence', async ({ pages }) => {
  const user = createTestUser('M13');
  await registerUser(pages, user);
  const { products, cartModal: modal, cart } = pages;
  await products.goto();
  await products.addProduct(testData.products.blueTop.name);
  await modal.continueShoppingIfVisible();
  await logoutUser(pages);
  await loginUser(pages, user);
  await cart.openCart();
  await expect(cart.row(testData.products.blueTop.name)).toHaveCount(1);
});
