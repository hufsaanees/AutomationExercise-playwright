# Mandatory scenario feature map

The Exercise A journey analysis, risk ranking, evidence classification, and
requirement-to-test traceability matrix are documented in
[`Exercise A — AI-assisted test analysis.md`](<./Exercise A — AI-assisted test analysis.md>).
The separate Week 1 risk register is documented in
[`risk-register.md`](./risk-register.md).

The ordered mandatory suite is in [`tests/ui/`](../tests/ui/) and the optional API case is in [`tests/api/`](../tests/api/).

| Mandatory ID | Scenario | Ordered test | Coverage |
|---|---|---|---|---|
| M01 | New account registration with unique synthetic email; verify success | `tests/ui/M01-new-account-registration.spec.ts` | Covered |
| M02 | Registration with already-existing email: appropriate error | `tests/ui/M02-existing-email-registration.spec.ts` | Covered |
| M03 | Login with valid test account and verify account identity | `tests/ui/M03-valid-login-identity.spec.ts` | Covered |
| M04 | Login with invalid credentials; verify error and session state | `tests/ui/M04-invalid-login-session-state.spec.ts` | Covered |
| M05 | Logout; verify signed-out state | `tests/ui/M05-logout-signed-out-state.spec.ts` | Covered |
| M06 | Product listing: item names, prices and product links | `tests/ui/M06-product-listing.spec.ts` | Covered |
| M07 | Search an existing product; verify relevant results | `tests/ui/M07-existing-product-search.spec.ts` | Covered |
| M08 | Search unmatched query; inspect empty-result behavior | `tests/ui/M08-unmatched-product-search.spec.ts` | Covered |
| M09 | Product detail: name, category, price and availability information | `tests/ui/M09-product-detail-information.spec.ts` | Covered |
| M10 | Increase product quantity; verify cart quantity matches | `tests/ui/M10-increase-product-quantity.spec.ts` | Covered |
| M11 | Add two different products; verify cart items and prices | `tests/ui/M11-add-two-products.spec.ts` | Covered |
| M12 | Remove product from cart; verify state updates | `tests/ui/M12-remove-product-from-cart.spec.ts` | Covered |
| M13 | Cart state across signup/login transition; validate persistence | `tests/ui/M13-cart-state-across-login.spec.ts` | Covered |
| M14 | Proceed to checkout and verify address + order summary | `tests/ui/M14-checkout-address-order-summary.spec.ts` | Covered |
| M15 | Complete synthetic-account purchase; verify order confirmation | `tests/ui/M15-synthetic-account-purchase.spec.ts` | Covered |
| M16 | Review contact form required data and feedback behavior | `tests/ui/M16-contact-form-feedback.spec.ts` | Covered |
| M17 | Cross-check displayed cart quantity and total calculations | `tests/ui/M17-cart-quantity-total-calculations.spec.ts` | Covered |
| M18 | GET /api/productsList: status, response schema and product fields | `tests/api/M18-products-list-api.spec.ts` | Covered |
| M19 | Registration required fields validation | `tests/ui/M19-required-registration-fields.spec.ts` | Covered |
| M20 | Search existing product using Enter key | `tests/ui/M20-search-enter-key.spec.ts` | Covered with known application defect |
| M21 | Attempt checkout with an empty cart | `tests/ui/M21-empty-cart-checkout.spec.ts` | Covered |
| M22 | Validate the product quantity minimum and document the missing maximum boundary | `tests/ui/M22-cart-quantity-boundaries.spec.ts` | Covered |
| M23 | Reject invalid payment-format values before order placement | `tests/ui/M23-invalid-payment-format.spec.ts` | Covered with known application defect |

## Scope notes

- Existing test implementations were consolidated under `tests/ui/` and `tests/api/`; the mandatory M01â€“M18 copies remain clearly named and ordered.
- M01â€“M23 form the complete ordered scenario suite. M20 and M23 remain documented regression signals for known application defects.
- The M10 and M17 implementations preserve the repository's existing quantity and checkout-summary assertions as two separate mandatory scenarios.


