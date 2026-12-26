import { test } from './fixtures';
import testData from '../data/test-data.json';

test('Week 3: Investigate 2 injected failures - product-search/cart locator', async ({ page, pages }) => {
  test.fail(true, 'Injected failure: the product-search locator is intentionally broken.');

  const { products } = pages;
  await products.goto();
  await products.searchWithBrokenButton(testData.products.blueTop.name);
});
