import { expect, test } from './fixtures';

test('M06 - Product listing: item names, prices and product links', async ({ page }) => {
  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  await expect(page.getByText('All Products')).toBeVisible();
  await expect(page.getByText('Blue Top', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('Rs. 500', { exact: true }).first()).toBeVisible();
  await page.getByRole('link', { name: /View Product/i }).first().click();
  await expect(page).toHaveURL(/product_details/);
  await expect(page.getByText('Blue Top', { exact: true }).last()).toBeVisible();
});
