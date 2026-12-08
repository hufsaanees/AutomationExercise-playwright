import { expect, test } from './fixtures';

test('TC11 - Verify product details', async ({ page }) => {
  await page.goto('/product_details/1', { waitUntil: 'domcontentloaded' });
  await expect(page.getByText('Blue Top', { exact: true }).last()).toBeVisible();
  await expect(page.getByText('Rs. 500', { exact: true }).last()).toBeVisible();
  await expect(page.getByText(/Category: Women > Tops/i)).toBeVisible();
  await expect(page.getByText(/Availability: In Stock/i)).toBeVisible();
});
