import { expect, test } from './fixtures';
import testData from '../data/test-data.json';

test('M09 - Product detail: name, category, price and availability information', async ({ page, pages }) => {
  const { productDetails: details } = pages;
  await details.goto(testData.products.blueTop.id);
  await expect(details.productName).toBeVisible();
  await expect(details.productPrice).toBeVisible();
  await expect(details.category).toBeVisible();
  await expect(details.availability).toBeVisible();
});
