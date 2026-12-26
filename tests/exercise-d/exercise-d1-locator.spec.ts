import { test, expect } from '../ui/fixtures';
import testData from '../data/test-data.json';

test('Exercise D1 - Search an existing product (baseline locator)', async ({ page, pages }) => {
  const { products } = pages;
  await products.goto();
  await expect(products.searchInput).toBeVisible();
  await products.search(testData.products.blueTop.name); // Fixed from injected #wrong_submit_search to actual button ID (#submit_search)
  await expect(products.searchedProductsHeading).toBeVisible();
  await expect(products.productName(testData.products.blueTop.name)).toBeVisible();
});
