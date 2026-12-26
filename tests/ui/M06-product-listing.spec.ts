import { expect, test } from './fixtures';
import testData from '../data/test-data.json';

test('M06 - Product listing: item names, prices and product links', async ({ page, pages }) => {
  const { products, productDetails: details } = pages;
  await products.goto();
  await expect(products.allProductsHeading).toBeVisible();
  await expect(products.firstProductName(testData.products.blueTop.name)).toBeVisible();
  await expect(products.firstProductPrice(testData.products.blueTop.price)).toBeVisible();
  await products.viewFirstProduct();
  await expect(page).toHaveURL(/product_details/);
  await expect(details.productName).toBeVisible();
});
