import { Locator, Page } from '@playwright/test';

import { BasePage } from './BasePage';
import { UiActions } from '../UiActions';

export class HomePage extends BasePage {
  readonly signupLoginLink: Locator;
  readonly accountDeletedMessage: Locator;
  readonly recommendedItems: Locator;
  readonly recommendedProductCards: Locator;

  constructor(page: Page, actions: UiActions) {
    super(page, actions);
    this.signupLoginLink = page.getByRole('link', { name: /Signup \/ Login/i });
    this.accountDeletedMessage = page.getByText(/ACCOUNT DELETED!/i);
    this.recommendedItems = page.locator('.recommended_items');
    this.recommendedProductCards = this.recommendedItems.locator('.single-products');
  }

  async goto(): Promise<void> {
    await this.actions.goto('/');
  }

  async openSignupLogin(): Promise<void> {
    await this.actions.click(this.signupLoginLink);
  }

  firstRecommendedProductName(): Locator {
    return this.recommendedProductCards.first().locator('.productinfo p').first();
  }

  async getFirstRecommendedProductName(): Promise<string> {
    return (await this.firstRecommendedProductName().innerText()).trim();
  }

  async addFirstRecommendedProduct(): Promise<void> {
    await this.actions.click(this.recommendedProductCards.first().getByText('Add to cart', { exact: true }));
  }

  loggedInAs(username: string): Locator {
    return this.page.getByText(`Logged in as ${username}`);
  }
}
