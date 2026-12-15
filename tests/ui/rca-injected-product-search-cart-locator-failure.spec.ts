import { test } from '@playwright/test';

test('Week 3: Investigate 2 injected failures - product-search/cart locator', async ({ page }) => {
  test.fail(true, 'Injected failure: the product-search locator is intentionally broken.');

  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  await page.getByPlaceholder('Search Product').fill('Blue Top');
  await page.locator('#submit_search_broken').click({ timeout: 3000 });
});
