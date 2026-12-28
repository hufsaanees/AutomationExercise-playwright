import { expect, test } from './fixtures';

import { createTestUser, registerUser } from './helpers';
import testData from '../data/test-data.json';

test('M23 - Reject invalid payment formats before placing an order', async ({ pages }) => {
  test.fail(true, 'Known product defect: the payment form accepts invalid-format values.');

  const user = createTestUser('M23');
  const { productDetails: details, cartModal: modal, cart, checkout, payment } = pages;
  await registerUser(pages, user);
  await details.goto(testData.products.blueTop.id);
  await details.addToCart();
  await modal.viewCart();
  await cart.proceedToCheckout();
  await checkout.placeOrder();

  await payment.pay(
    testData.payment.name,
    testData.payment.invalidCardNumber,
    testData.payment.invalidCvc,
    testData.payment.invalidExpiryMonth,
    testData.payment.invalidExpiryYear,
  );

  await expect(payment.orderPlacedMessage).not.toBeVisible();
});
