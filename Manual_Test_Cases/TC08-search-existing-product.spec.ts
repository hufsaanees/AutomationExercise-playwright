import { expect, test } from './fixtures';

test('TC08 - Search for an existing product', async ({ page }) => {
  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  await page.getByPlaceholder('Search Product').fill('Blue Top');
  await page.locator('#submit_search').click();
  await expect(page.getByText('Searched Products')).toBeVisible();
  await expect(page.getByText('Blue Top', { exact: true }).first()).toBeVisible();
});
