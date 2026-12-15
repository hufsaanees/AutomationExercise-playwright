import { expect, test } from './fixtures';
import { createTestUser, registerUser } from './helpers';

test('Exercise C - Playwright journey', async ({ page }) => {
  const user = createTestUser('ExerciseC');

  await test.step('Register a new synthetic account', async () => {
    await registerUser(page, user);
    await expect(page.getByText(`Logged in as ${user.username}`)).toBeVisible();
  });

  await test.step('Search for a product and inspect its details', async () => {
    await page.goto('/products', { waitUntil: 'domcontentloaded' });
    await page.getByPlaceholder('Search Product').fill('Blue Top');
    await page.locator('#submit_search').click();
    await expect(page.getByText('Searched Products')).toBeVisible();
    const product = page.locator('.single-products').filter({ hasText: 'Blue Top' }).first();
    await expect(product).toBeVisible();
    await page.getByRole('link', { name: /View Product/i }).first().click();
    await expect(page).toHaveURL(/product_details\/1/);
    await expect(page.getByText('Blue Top', { exact: true }).last()).toBeVisible();
    await expect(page.getByText('Rs. 500', { exact: true }).last()).toBeVisible();
    await expect(page.locator('#quantity')).toHaveValue('1');
  });

  await test.step('Add item and verify cart quantity and price', async () => {
    await page.getByRole('button', { name: /Add to cart/i }).click();
    const cartModal = page.locator('#cartModal');
    await expect(cartModal).toBeVisible();
    await cartModal.getByRole('button', { name: /Continue Shopping/i }).click();
    await expect(cartModal).toBeHidden();
    await page.getByRole('link', { name: /Cart/i }).click();
    const cartItem = page.locator('#cart_info_table tbody tr').filter({ hasText: 'Blue Top' });
    await expect(cartItem).toBeVisible();
    await expect(cartItem).toContainText('Rs. 500');
    await expect(cartItem.locator('.cart_quantity')).toHaveText('1');
    await expect(cartItem.locator('.cart_total')).toHaveText('Rs. 500');
  });

  await test.step('Review checkout details and order summary', async () => {
    await page.getByText('Proceed To Checkout').click();
    await expect(page.getByText('Address Details')).toBeVisible();
    await expect(page.getByText('Review Your Order')).toBeVisible();
    await expect(page.locator('#address_delivery')).toContainText('Synthetic Tester');
    const orderItem = page.locator('#cart_info').filter({ hasText: 'Blue Top' });
    await expect(orderItem).toContainText('Blue Top');
    await expect(orderItem).toContainText('Rs. 500');
    await expect(page.locator('textarea[name="message"]')).toBeVisible();
  });

  await test.step('Place the order with fictional test-only payment details', async () => {
    await page.locator('textarea[name="message"]').fill('Exercise C synthetic test order');
    await page.getByText('Place Order').click();
    await page.locator('[data-qa="name-on-card"]').fill('Exercise C Synthetic Buyer');
    await page.locator('[data-qa="card-number"]').fill('4111111111111111');
    await page.locator('[data-qa="cvc"]').fill('123');
    await page.locator('[data-qa="expiry-month"]').fill('12');
    await page.locator('[data-qa="expiry-year"]').fill('2030');
    await page.locator('[data-qa="pay-button"]').click();
    await expect(page.getByText(/ORDER PLACED!/i)).toBeVisible();
  });

  await test.step('Delete the synthetic account', async () => {
    await page.getByRole('link', { name: /Delete Account/i }).click();
    await expect(page.getByText(/ACCOUNT DELETED!/i)).toBeVisible();
  });
});


