import { expect, test } from './fixtures';
import testData from '../data/test-data.json';

test('M07 - Search an existing product; verify relevant results', async ({ page, pages }) => {
  const { products } = pages;
  await products.goto();
  await products.search(testData.search.existing);
  await expect(products.searchedProductsHeading).toBeVisible();
  await expect(products.productName(testData.products.blueTop.name)).toBeVisible();
});

