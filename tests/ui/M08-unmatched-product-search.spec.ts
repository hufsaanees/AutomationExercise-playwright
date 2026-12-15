import { expect, test } from './fixtures';

test('M08 - Search unmatched query; inspect empty-result behavior', async ({ page }) => {
  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  await page.getByPlaceholder('Search Product').fill('M08 Nonexistent Product');
  await page.locator('#submit_search').click();
  await expect(page.getByText('Searched Products')).toBeVisible();
  await expect(page.locator('.single-products')).toHaveCount(0);
});
