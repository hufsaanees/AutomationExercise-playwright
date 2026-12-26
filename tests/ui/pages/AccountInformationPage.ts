import { Locator, Page } from '@playwright/test';

import { BasePage } from './BasePage';
import { UiActions } from '../UiActions';

export type AccountDetails = {
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  country: string;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  address2: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
  newsletter?: boolean;
  optin?: boolean;
};

export class AccountInformationPage extends BasePage {
  readonly heading: Locator;
  readonly genderMale: Locator;
  readonly password: Locator;
  readonly invalidPassword: Locator;
  readonly days: Locator;
  readonly months: Locator;
  readonly years: Locator;
  readonly newsletter: Locator;
  readonly optin: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly company: Locator;
  readonly address: Locator;
  readonly address2: Locator;
  readonly country: Locator;
  readonly state: Locator;
  readonly city: Locator;
  readonly zipcode: Locator;
  readonly mobileNumber: Locator;
  readonly createAccountButton: Locator;
  readonly accountCreatedMessage: Locator;
  readonly continueButton: Locator;

  constructor(page: Page, actions: UiActions) {
    super(page, actions);
    this.heading = page.getByText(/ENTER ACCOUNT INFORMATION/i);
    this.genderMale = page.locator('#id_gender1');
    this.password = page.locator('[data-qa="password"]');
    this.invalidPassword = page.locator('[data-qa="password"]:invalid');
    this.days = page.locator('[data-qa="days"]');
    this.months = page.locator('[data-qa="months"]');
    this.years = page.locator('[data-qa="years"]');
    this.newsletter = page.locator('#newsletter');
    this.optin = page.locator('#optin');
    this.firstName = page.locator('[data-qa="first_name"]');
    this.lastName = page.locator('[data-qa="last_name"]');
    this.company = page.locator('[data-qa="company"]');
    this.address = page.locator('[data-qa="address"]');
    this.address2 = page.locator('[data-qa="address2"]');
    this.country = page.locator('[data-qa="country"]');
    this.state = page.locator('[data-qa="state"]');
    this.city = page.locator('[data-qa="city"]');
    this.zipcode = page.locator('[data-qa="zipcode"]');
    this.mobileNumber = page.locator('[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('[data-qa="create-account"]');
    this.accountCreatedMessage = page.getByText(/ACCOUNT CREATED!/i);
    this.continueButton = page.locator('[data-qa="continue-button"]');
  }

  async fillAccount(password: string, details: AccountDetails): Promise<void> {
    await this.actions.check(this.genderMale);
    await this.actions.fill(this.password, password);
    await this.actions.select(this.days, details.birthDay);
    await this.actions.select(this.months, details.birthMonth);
    await this.actions.select(this.years, details.birthYear);
    if (details.newsletter) await this.actions.check(this.newsletter);
    if (details.optin) await this.actions.check(this.optin);
    await this.actions.fill(this.firstName, details.firstName);
    await this.actions.fill(this.lastName, details.lastName);
    await this.actions.fill(this.company, details.company);
    await this.actions.fill(this.address, details.address);
    await this.actions.fill(this.address2, details.address2);
    await this.actions.select(this.country, details.country);
    await this.actions.fill(this.state, details.state);
    await this.actions.fill(this.city, details.city);
    await this.actions.fill(this.zipcode, details.zipcode);
    await this.actions.fill(this.mobileNumber, details.mobileNumber);
  }

  async createAccount(): Promise<void> {
    await this.actions.click(this.createAccountButton);
  }

  async continueAfterCreation(): Promise<void> {
    await this.actions.click(this.continueButton);
  }
}
