import { expect, test } from './fixtures';

test('M09 - Product detail: name, category, price and availability information', async ({ page }) => {
  await page.goto('/product_details/1', { waitUntil: 'domcontentloaded' });
  await expect(page.getByText('Blue Top', { exact: true }).last()).toBeVisible();
  await expect(page.getByText('Rs. 500', { exact: true }).last()).toBeVisible();
  await expect(page.getByText(/Category: Women > Tops/i)).toBeVisible();
  await expect(page.getByText(/Availability: In Stock/i)).toBeVisible();
});
