import { Page } from '@playwright/test';

import { AccountInformationPage } from './pages/AccountInformationPage';
import { CartModal } from './pages/CartModal';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { HomePage } from './pages/HomePage';
import { PaymentPage } from './pages/PaymentPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { ProductsPage } from './pages/ProductsPage';
import { SignupLoginPage } from './pages/SignupLoginPage';
import { UiActions } from './UiActions';

export type PageObjects = {
  home: HomePage;
  signupLogin: SignupLoginPage;
  account: AccountInformationPage;
  products: ProductsPage;
  productDetails: ProductDetailsPage;
  cartModal: CartModal;
  cart: CartPage;
  checkout: CheckoutPage;
  payment: PaymentPage;
  contact: ContactUsPage;
};

export function createPageObjects(page: Page, actions: UiActions): PageObjects {
  return {
    home: new HomePage(page, actions),
    signupLogin: new SignupLoginPage(page, actions),
    account: new AccountInformationPage(page, actions),
    products: new ProductsPage(page, actions),
    productDetails: new ProductDetailsPage(page, actions),
    cartModal: new CartModal(page, actions),
    cart: new CartPage(page, actions),
    checkout: new CheckoutPage(page, actions),
    payment: new PaymentPage(page, actions),
    contact: new ContactUsPage(page, actions),
  };
}
