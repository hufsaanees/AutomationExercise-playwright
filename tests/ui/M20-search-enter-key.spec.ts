import { expect, test } from './fixtures';

test('M20 - Search existing product using Enter key', async ({ page }) => {
  test.fail(true, 'Known application defect: Enter does not submit product search');
  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  await page.getByPlaceholder('Search Product').fill('Blue Top');
  await page.getByPlaceholder('Search Product').press('Enter');
  await expect(page.getByText('Searched Products')).toBeVisible();
  await expect(page.getByText('Blue Top', { exact: true }).first()).toBeVisible();
});
