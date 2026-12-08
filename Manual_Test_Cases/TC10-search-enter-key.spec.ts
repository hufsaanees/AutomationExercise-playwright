import { expect, test } from './fixtures';

test('TC10 - Search using the Enter key', async ({ page }) => {
  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  await page.getByPlaceholder('Search Product').fill('Blue Top');
  await page.getByPlaceholder('Search Product').press('Enter');
  await expect(page.getByText('Searched Products')).toBeVisible();
  await expect(page.getByText('Blue Top', { exact: true }).first()).toBeVisible();
});
