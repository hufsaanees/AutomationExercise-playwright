import { expect, test } from './fixtures';
import testData from '../data/test-data.json';

test('M22 - Enforce the minimum product quantity and document the maximum boundary', async ({ pages }) => {
  const { productDetails: details } = pages;

  await details.goto(testData.products.blueTop.id);
  await expect(details.quantity).toHaveAttribute('min', '1');
  await expect(details.quantity).not.toHaveAttribute('max');

  await details.setQuantity(0);
  await expect(details.isQuantityValid()).resolves.toBe(false);

  await details.setQuantity(Number(testData.products.blueTop.quantityThree));
  await expect(details.isQuantityValid()).resolves.toBe(true);
});
