import { Locator, Page } from '@playwright/test';

import { UiActions } from '../UiActions';

export class CartModal {
  readonly root: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartLink: Locator;

  private readonly actions: UiActions;

  constructor(page: Page, actions: UiActions) {
    this.actions = actions;
    this.root = page.locator('#cartModal');
    this.continueShoppingButton = this.root.getByRole('button', { name: /Continue Shopping/i });
    this.viewCartLink = this.root.getByText('View Cart', { exact: true });
  }

  async continueShoppingIfVisible(): Promise<void> {
    try {
      await this.root.waitFor({ state: 'visible', timeout: 3000 });
    } catch {
      return;
    }
    await this.actions.click(this.continueShoppingButton);
    await this.root.waitFor({ state: 'hidden', timeout: 5000 });
  }

  async continueShopping(): Promise<void> {
    await this.actions.click(this.continueShoppingButton);
    await this.actions.waitFor(this.root, 'hidden', 5000);
  }

  async viewCart(): Promise<void> {
    await this.actions.click(this.viewCartLink);
  }
}
