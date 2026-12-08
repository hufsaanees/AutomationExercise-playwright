# Week 3: feature, risk, and traceability matrix

This matrix connects the highest-risk customer journeys to test cases, automation
evidence, and the outcome used for the Week 3 submission.

| Feature / risk | Risk | Test coverage | Evidence | Result |
|---|---|---|---|---|
| Registration and account state | A broken signup flow prevents all authenticated journeys. | TC01, TC02, TC03 | `Manual_Test_Cases/TC01-register-new-user.spec.ts`, Week 2 summary | Covered; synthetic account creation and validation pass. |
| Login and session access | Users may be unable to access saved cart and checkout. | TC04, TC05, TC06, TC15 | `Manual_Test_Cases/TC04-login-valid-credentials.spec.ts`, Week 2 CI run | Covered; invalid credentials and logout are also exercised. |
| Product search and details | Search or details errors can cause customers to buy the wrong product. | TC08, TC09, TC10, TC11, TC18 | `Manual_Test_Cases/TC18-complete-purchase.spec.ts` | Covered; TC10 remains a known Enter-key regression signal. |
| Cart quantity and totals | Incorrect quantity or totals directly affect order value. | TC12, TC13, TC14, TC17, TC19 | `Manual_Test_Cases/TC12-cart-quantity-and-total.spec.ts`, TC19 | Covered; an incorrect quantity is also used in the controlled RCA scenario. |
| Checkout and payment | Address, order summary, or payment errors block revenue. | TC16, TC18, TC19 | `Manual_Test_Cases/TC16-checkout-address-summary.spec.ts`, TC18 | Covered through summary assertions and synthetic payment completion. |
| API product catalog | A broken catalog response can make UI product data unreliable. | API products/brands tests | `API_Test_Cases/api-products-brands.spec.ts` | Covered; 2 API tests passed. |
| Failure observability | Test defects can be mistaken for product defects without artifacts and RCA. | Injected locator and assertion failures | `Failure_Scenarios/`, `docs/week 3 - failure RCA.md` | Covered; both are expected failures with trace/screenshot/video settings. |

## Traceability conclusion

The risk-ranked coverage prioritizes account access, product selection, cart
value, checkout, and failure diagnosis. The normal CI path protects the core
smoke journey, while the optional API and expected-failure suites provide
additional evidence without hiding known defects.
