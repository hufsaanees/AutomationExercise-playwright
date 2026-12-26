import { Locator, Page } from '@playwright/test';

export class UiActions {
  constructor(private readonly page: Page) {}

  async goto(path: string): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async click(target: Locator): Promise<void> {
    await target.click();
  }

  async fill(target: Locator, value: string): Promise<void> {
    await target.fill(value);
  }

  async check(target: Locator): Promise<void> {
    await target.check();
  }

  async select(target: Locator, value: string): Promise<void> {
    await target.selectOption(value);
  }

  async press(target: Locator, key: string): Promise<void> {
    await target.press(key);
  }

  async waitFor(target: Locator, state: 'attached' | 'detached' | 'visible' | 'hidden', timeout?: number): Promise<void> {
    await target.waitFor({ state, timeout });
  }
}
