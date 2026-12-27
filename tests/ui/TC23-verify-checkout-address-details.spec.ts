import { expect, test } from './fixtures';

import { createTestUser, getAccountDetails, registerUser } from './helpers';
import testData from '../data/test-data.json';

test('TC23 - Verify address details in the checkout page', async ({ pages }) => {
  const user = createTestUser('M14');
  const details = getAccountDetails(user.email.split('.')[0]);
  const { products, cartModal: modal, cart, checkout } = pages;

  await registerUser(pages, user);
  await products.goto();
  await products.addProduct(testData.products.blueTop.name);
  await modal.continueShoppingIfVisible();
  await cart.openCart();
  await cart.proceedToCheckout();

  await expect(checkout.addressDetailsHeading).toBeVisible();
  await expect(checkout.deliveryAddress).toContainText(details.firstName);
  await expect(checkout.deliveryAddress).toContainText(details.lastName);
  await expect(checkout.deliveryAddress).toContainText(details.address);
  await expect(checkout.deliveryAddress).toContainText(details.city);
  await expect(checkout.deliveryAddress).toContainText(details.zipcode);
  await expect(checkout.deliveryAddress).toContainText(details.mobileNumber);
});
