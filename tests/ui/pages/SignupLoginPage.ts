import { Locator, Page } from '@playwright/test';

import { BasePage } from './BasePage';
import { UiActions } from '../UiActions';

export class SignupLoginPage extends BasePage {
  readonly newUserSignupHeading: Locator;
  readonly loginHeading: Locator;
  readonly signupName: Locator;
  readonly signupEmail: Locator;
  readonly signupButton: Locator;
  readonly loginEmail: Locator;
  readonly loginPassword: Locator;
  readonly loginButton: Locator;
  readonly duplicateEmailMessage: Locator;
  readonly invalidCredentialsMessage: Locator;

  constructor(page: Page, actions: UiActions) {
    super(page, actions);
    this.newUserSignupHeading = page.getByText('New User Signup!');
    this.loginHeading = page.getByText('Login to your account');
    this.signupName = page.locator('[data-qa="signup-name"]');
    this.signupEmail = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
    this.loginEmail = page.locator('[data-qa="login-email"]');
    this.loginPassword = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.duplicateEmailMessage = page.getByText('Email Address already exist!');
    this.invalidCredentialsMessage = page.getByText('Your email or password is incorrect!');
  }

  async goto(): Promise<void> {
    await this.actions.goto('/login');
  }

  async startSignup(name: string, email: string): Promise<void> {
    await this.actions.fill(this.signupName, name);
    await this.actions.fill(this.signupEmail, email);
    await this.actions.click(this.signupButton);
  }

  async login(email: string, password: string): Promise<void> {
    await this.actions.fill(this.loginEmail, email);
    await this.actions.fill(this.loginPassword, password);
    await this.actions.click(this.loginButton);
  }
}
