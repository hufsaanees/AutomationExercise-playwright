import { expect, test } from './fixtures';
import testData from '../data/test-data.json';

test('M20 - Search existing product using Enter key', async ({ page, pages }) => {
  test.fail(true, 'Known application defect: Enter does not submit product search');
  const { products } = pages;
  await products.goto();
  await products.searchWithEnter(testData.products.blueTop.name);
  await expect(products.searchedProductsHeading).toBeVisible();
  await expect(products.productName(testData.products.blueTop.name)).toBeVisible();
});
