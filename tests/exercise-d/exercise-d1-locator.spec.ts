import { expect, test } from '@playwright/test';

test('Exercise D1 - Search an existing product (baseline locator)', async ({ page }) => {
  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  const search = page.getByPlaceholder('Search Product');
  await expect(search).toBeVisible();
  await search.fill('Blue Top');
  await page.locator('#submit_search').click(); // Fixed from injected #wrong_submit_search to actual button ID (#submit_search)
  await expect(page.getByText('Searched Products')).toBeVisible();
  await expect(page.getByText('Blue Top', { exact: true }).first()).toBeVisible();
});