import { Locator, Page } from '@playwright/test';

import { BasePage } from './BasePage';
import { UiActions } from '../UiActions';

export class PaymentPage extends BasePage {
  readonly nameOnCard: Locator;
  readonly cardNumber: Locator;
  readonly cvc: Locator;
  readonly expiryMonth: Locator;
  readonly expiryYear: Locator;
  readonly payButton: Locator;
  readonly orderPlacedMessage: Locator;

  constructor(page: Page, actions: UiActions) {
    super(page, actions);
    this.nameOnCard = page.locator('[data-qa="name-on-card"]');
    this.cardNumber = page.locator('[data-qa="card-number"]');
    this.cvc = page.locator('[data-qa="cvc"]');
    this.expiryMonth = page.locator('[data-qa="expiry-month"]');
    this.expiryYear = page.locator('[data-qa="expiry-year"]');
    this.payButton = page.locator('[data-qa="pay-button"]');
    this.orderPlacedMessage = page.getByText(/ORDER PLACED!/i);
  }

  async pay(name: string, cardNumber: string, cvc: string, month: string, year: string): Promise<void> {
    await this.actions.fill(this.nameOnCard, name);
    await this.actions.fill(this.cardNumber, cardNumber);
    await this.actions.fill(this.cvc, cvc);
    await this.actions.fill(this.expiryMonth, month);
    await this.actions.fill(this.expiryYear, year);
    await this.actions.click(this.payButton);
  }
}
