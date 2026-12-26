import { Locator, Page } from '@playwright/test';

import { BasePage } from './BasePage';
import { UiActions } from '../UiActions';

export class HomePage extends BasePage {
  readonly signupLoginLink: Locator;
  readonly accountDeletedMessage: Locator;

  constructor(page: Page, actions: UiActions) {
    super(page, actions);
    this.signupLoginLink = page.getByRole('link', { name: /Signup \/ Login/i });
    this.accountDeletedMessage = page.getByText(/ACCOUNT DELETED!/i);
  }

  async goto(): Promise<void> {
    await this.actions.goto('/');
  }

  async openSignupLogin(): Promise<void> {
    await this.actions.click(this.signupLoginLink);
  }

  loggedInAs(username: string): Locator {
    return this.page.getByText(`Logged in as ${username}`);
  }
}
