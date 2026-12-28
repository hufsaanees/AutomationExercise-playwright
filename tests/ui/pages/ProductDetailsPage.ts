import { Locator, Page } from '@playwright/test';

import { BasePage } from './BasePage';
import { UiActions } from '../UiActions';

export class ProductDetailsPage extends BasePage {
  readonly productName: Locator;
  readonly productPrice: Locator;
  readonly category: Locator;
  readonly availability: Locator;
  readonly quantity: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page, actions: UiActions) {
    super(page, actions);
    this.productName = page.locator('.product-information h2');
    this.productPrice = page.locator('.product-information span span');
    this.category = page.getByText(/Category: Women > Tops/i);
    this.availability = page.getByText(/Availability: In Stock/i);
    this.quantity = page.locator('#quantity');
    this.addToCartButton = page.getByRole('button', { name: /Add to cart/i });
  }

  async goto(productId: string): Promise<void> {
    await this.actions.goto(`/product_details/${productId}`);
  }

  async setQuantity(quantity: number): Promise<void> {
    await this.actions.fill(this.quantity, String(quantity));
  }

  async isQuantityValid(): Promise<boolean> {
    return this.quantity.evaluate((input) => (input as HTMLInputElement).validity.valid);
  }

  async addToCart(): Promise<void> {
    await this.actions.click(this.addToCartButton);
  }
}
