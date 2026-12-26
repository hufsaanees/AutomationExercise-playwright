import { expect, test } from './fixtures';
import testData from '../data/test-data.json';

test('M08 - Search unmatched query; inspect empty-result behavior', async ({ page, pages }) => {
  const { products } = pages;
  await products.goto();
  await products.search(testData.search.unmatched);
  await expect(products.searchedProductsHeading).toBeVisible();
  await expect(products.productCards).toHaveCount(0);
});
