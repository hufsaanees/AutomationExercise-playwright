import { expect, test } from './fixtures';

import { createTestUser, registerUser } from './helpers';
import testData from '../data/test-data.json';

test('M15 - Complete synthetic-account purchase; verify order confirmation', async ({ pages }) => {
  const user = createTestUser('M15');
  const { products, productDetails: details, cartModal: modal, cart, checkout, payment } = pages;
  await registerUser(pages, user);

  // Business journey: search for a product, inspect its details, then purchase it.
  await products.goto();
  await products.search(testData.products.blueTop.name);
  await expect(products.searchedProductsHeading).toBeVisible();
  await products.viewFirstProduct();
  await expect(pages.home.page).toHaveURL(/product_details\/1/);
  await expect(details.productName).toBeVisible();
  await expect(details.productPrice).toBeVisible();
  await details.addToCart();
  await modal.continueShoppingIfVisible();
  await cart.openCart();
  await cart.proceedToCheckout();
  await checkout.addComment(testData.comments.m15Order);
  await checkout.placeOrder();
  await payment.pay(testData.payment.name, testData.payment.cardNumber, testData.payment.cvc, testData.payment.expiryMonth, testData.payment.expiryYear);
  await expect(payment.orderPlacedMessage).toBeVisible();
});
