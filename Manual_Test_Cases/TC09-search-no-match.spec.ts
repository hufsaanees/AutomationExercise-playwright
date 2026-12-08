import { expect, test } from './fixtures';

test('TC09 - Search for a product with no matches', async ({ page }) => {
  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  await page.getByPlaceholder('Search Product').fill('TC09 Nonexistent Product');
  await page.locator('#submit_search').click();
  await expect(page.getByText('Searched Products')).toBeVisible();
  await expect(page.locator('.single-products')).toHaveCount(0);
});
