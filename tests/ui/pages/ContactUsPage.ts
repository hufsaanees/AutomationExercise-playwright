import { Locator, Page } from '@playwright/test';

import { BasePage } from './BasePage';
import { UiActions } from '../UiActions';

export class ContactUsPage extends BasePage {
  readonly getInTouchHeading: Locator;
  readonly name: Locator;
  readonly email: Locator;
  readonly invalidEmail: Locator;
  readonly subject: Locator;
  readonly message: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page, actions: UiActions) {
    super(page, actions);
    this.getInTouchHeading = page.getByText('Get In Touch');
    this.name = page.locator('[data-qa="name"]');
    this.email = page.locator('[data-qa="email"]');
    this.invalidEmail = page.locator('[data-qa="email"]:invalid');
    this.subject = page.locator('[data-qa="subject"]');
    this.message = page.locator('[data-qa="message"]');
    this.submitButton = page.locator('[data-qa="submit-button"]');
    this.successMessage = page.locator('#contact-page').getByText(/Success! Your details have been submitted successfully/i);
  }

  async goto(): Promise<void> {
    await this.actions.goto('/contact_us');
  }

  async fillForm(name: string, email: string, subject: string, message: string): Promise<void> {
    await this.actions.fill(this.name, name);
    await this.actions.fill(this.email, email);
    await this.actions.fill(this.subject, subject);
    await this.actions.fill(this.message, message);
  }

  async submit(): Promise<void> {
    await this.actions.click(this.submitButton);
  }

  async fillIncompleteForm(name: string, subject: string, message: string): Promise<void> {
    await this.actions.fill(this.name, name);
    await this.actions.fill(this.subject, subject);
    await this.actions.fill(this.message, message);
  }
}
