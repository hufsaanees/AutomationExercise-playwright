import { Locator, Page } from '@playwright/test';

import { BasePage } from './BasePage';
import { UiActions } from '../UiActions';

export class ProductsPage extends BasePage {
  readonly allProductsHeading: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly brokenSearchButton: Locator;
  readonly searchedProductsHeading: Locator;
  readonly productCards: Locator;

  constructor(page: Page, actions: UiActions) {
    super(page, actions);
    this.allProductsHeading = page.getByText('All Products');
    this.searchInput = page.getByPlaceholder('Search Product');
    this.searchButton = page.locator('#submit_search');
    this.brokenSearchButton = page.locator('#submit_search_broken');
    this.searchedProductsHeading = page.getByText('Searched Products');
    this.productCards = page.locator('.single-products');
  }

  async goto(): Promise<void> {
    await this.actions.goto('/products');
  }

  async search(query: string): Promise<void> {
    await this.actions.fill(this.searchInput, query);
    await this.actions.click(this.searchButton);
  }

  async searchWithEnter(query: string): Promise<void> {
    await this.actions.fill(this.searchInput, query);
    await this.actions.press(this.searchInput, 'Enter');
  }

  async searchWithBrokenButton(query: string): Promise<void> {
    await this.actions.fill(this.searchInput, query);
    await this.actions.click(this.brokenSearchButton);
  }

  productCard(name: string): Locator {
    return this.productCards.filter({ hasText: name }).first();
  }

  productName(name: string): Locator {
    return this.productCard(name).getByText(name, { exact: true }).first();
  }

  productPrice(name: string): Locator {
    return this.productCard(name).locator('.productinfo h2').first();
  }

  firstProductName(name: string): Locator {
    return this.productCards.getByText(name, { exact: true }).first();
  }

  firstProductPrice(price: string): Locator {
    return this.productCards.getByText(price, { exact: true }).first();
  }

  async addProduct(name: string): Promise<void> {
    await this.actions.click(this.productCard(name).getByText('Add to cart', { exact: true }).first());
  }

  async viewFirstProduct(): Promise<void> {
    await this.actions.click(this.page.getByRole('link', { name: /View Product/i }).first());
  }
}
