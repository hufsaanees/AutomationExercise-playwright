import { expect, test } from './fixtures';
import { createTestUser, registerUser } from './helpers';
import testData from '../data/test-data.json';

test('Exercise C - Playwright journey', async ({ pages }) => {
  const user = createTestUser('ExerciseC');
  const { home, products, productDetails: details, cartModal: modal, cart, checkout, payment } = pages;

  await test.step('Register a new synthetic account', async () => {
    await registerUser(pages, user);
    await expect(home.loggedInAs(user.username)).toBeVisible();
  });

  await test.step('Search for a product and inspect its details', async () => {
    await products.goto();
    await products.search(testData.search.existing);
    await expect(products.searchedProductsHeading).toBeVisible();
    await expect(products.productCard(testData.products.blueTop.name)).toBeVisible();
    await products.viewFirstProduct();
    await expect(home.page).toHaveURL(/product_details\/1/);
    await expect(details.productName).toBeVisible();
    await expect(details.productPrice).toBeVisible();
    await expect(details.quantity).toHaveValue(testData.products.blueTop.quantity);
  });

  await test.step('Add item and verify cart quantity and price', async () => {
    await details.addToCart();
    await expect(modal.root).toBeVisible();
    await modal.continueShopping();
    await expect(modal.root).toBeHidden();
    await cart.openCart();
    const cartItem = cart.row(testData.products.blueTop.name);
    await expect(cartItem).toBeVisible();
    await expect(cartItem).toContainText(testData.products.blueTop.price);
    await expect(cart.quantityFor(testData.products.blueTop.name)).toHaveText(testData.products.blueTop.quantity);
    await expect(cart.totalFor(testData.products.blueTop.name)).toHaveText(testData.products.blueTop.price);
  });

  await test.step('Review checkout details and order summary', async () => {
    await cart.proceedToCheckout();
    await expect(checkout.addressDetailsHeading).toBeVisible();
    await expect(checkout.reviewOrderHeading).toBeVisible();
    await expect(checkout.deliveryAddress).toContainText(testData.account.defaultDetails.lastName);
    const orderItem = checkout.orderItem(testData.products.blueTop.name);
    await expect(orderItem).toContainText(testData.products.blueTop.name);
    await expect(orderItem).toContainText(testData.products.blueTop.price);
    await expect(checkout.message).toBeVisible();
  });

  await test.step('Place the order with fictional test-only payment details', async () => {
    await checkout.addComment(testData.comments.exerciseCOrder);
    await checkout.placeOrder();
    await payment.pay(testData.payment.name, testData.payment.cardNumber, testData.payment.cvc, testData.payment.expiryMonth, testData.payment.expiryYear);
    await expect(payment.orderPlacedMessage).toBeVisible();
  });

  await test.step('Delete the synthetic account', async () => {
    await home.deleteAccount();
    await expect(home.accountDeletedMessage).toBeVisible();
  });
});


