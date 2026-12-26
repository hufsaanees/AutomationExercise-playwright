import { Locator, Page } from '@playwright/test';

import { BasePage } from './BasePage';
import { UiActions } from '../UiActions';

export class CartPage extends BasePage {
  readonly emptyCartMessage: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly cartRows: Locator;

  constructor(page: Page, actions: UiActions) {
    super(page, actions);
    this.emptyCartMessage = page.getByText('Cart is empty!');
    this.proceedToCheckoutButton = page.getByText('Proceed To Checkout');
    this.cartRows = page.locator('#cart_info_table tbody tr');
  }

  async goto(): Promise<void> {
    await this.actions.goto('/view_cart');
  }

  row(productName: string): Locator {
    return this.cartRows.filter({ hasText: productName });
  }

  quantity(row: Locator): Locator {
    return row.locator('.cart_quantity button');
  }

  total(row: Locator): Locator {
    return row.locator('.cart_total_price, .cart_total').first();
  }

  quantityFor(productName: string): Locator {
    return this.quantity(this.row(productName));
  }

  totalFor(productName: string): Locator {
    return this.total(this.row(productName));
  }

  firstQuantity(): Locator {
    return this.quantity(this.cartRows.first());
  }

  async remove(productName: string): Promise<void> {
    await this.actions.click(this.row(productName).locator('.cart_quantity_delete'));
  }

  async proceedToCheckout(): Promise<void> {
    await this.actions.click(this.proceedToCheckoutButton);
  }
}
