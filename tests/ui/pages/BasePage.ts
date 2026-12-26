import { Locator, Page } from '@playwright/test';

import { UiActions } from '../UiActions';

export class BasePage {
  readonly page: Page;
  readonly cartLink: Locator;
  readonly logoutLink: Locator;
  readonly deleteAccountLink: Locator;
  protected readonly actions: UiActions;

  constructor(page: Page, actions: UiActions) {
    this.page = page;
    this.actions = actions;
    this.cartLink = page.getByRole('link', { name: /Cart/i });
    this.logoutLink = page.getByRole('link', { name: /Logout/i });
    this.deleteAccountLink = page.getByRole('link', { name: /Delete Account/i });
  }

  async openCart(): Promise<void> {
    await this.actions.click(this.cartLink);
  }

  async logout(): Promise<void> {
    await this.actions.click(this.logoutLink);
  }

  async deleteAccount(): Promise<void> {
    await this.actions.click(this.deleteAccountLink);
  }
}
