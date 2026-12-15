import { expect, test } from './fixtures';

test('M07 - Search an existing product; verify relevant results', async ({ page }) => {
  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  await page.getByPlaceholder('Search Product').fill('Blue Top');
  await page.locator('#submit_search').click();
  await expect(page.getByText('Searched Products')).toBeVisible();
  await expect(page.getByText('Blue Top', { exact: true }).first()).toBeVisible();
});

