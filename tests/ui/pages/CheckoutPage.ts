import { Locator, Page } from '@playwright/test';

import { BasePage } from './BasePage';
import { UiActions } from '../UiActions';

export class CheckoutPage extends BasePage {
  readonly addressDetailsHeading: Locator;
  readonly reviewOrderHeading: Locator;
  readonly deliveryAddress: Locator;
  readonly orderSummary: Locator;
  readonly message: Locator;
  readonly placeOrderButton: Locator;

  constructor(page: Page, actions: UiActions) {
    super(page, actions);
    this.addressDetailsHeading = page.getByText('Address Details');
    this.reviewOrderHeading = page.getByText('Review Your Order');
    this.deliveryAddress = page.locator('#address_delivery');
    this.orderSummary = page.locator('#cart_info');
    this.message = page.locator('textarea[name="message"]');
    this.placeOrderButton = page.getByText('Place Order');
  }

  async addComment(comment: string): Promise<void> {
    await this.actions.fill(this.message, comment);
  }

  async placeOrder(): Promise<void> {
    await this.actions.click(this.placeOrderButton);
  }

  orderItem(productName: string): Locator {
    return this.orderSummary.filter({ hasText: productName });
  }
}
