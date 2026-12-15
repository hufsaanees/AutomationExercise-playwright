# Week 3: AI QA workflow operator — 2 RCA records

These failures are intentionally injected test failures used to demonstrate
failure analysis. They are not reported application defects.

## RCA-01: Product-search/cart locator failure

### Test

[rca-injected-product-search-cart-locator-failure.spec.ts](../tests/ui/rca-injected-product-search-cart-locator-failure.spec.ts)

### Symptom

Playwright timed out after `3000 ms` while attempting to click
`locator('#submit_search_broken')` on `/products`.

### Root cause

The test uses an intentionally broken product-search locator
`#submit_search_broken` instead of the verified `#submit_search` locator. The
failure is caused by an intentionally invalid locator, not by a broken
application workflow.

### Evidence

- Failure type: locator resolution timeout (`3000 ms` click timeout)
- Locator: `#submit_search_broken`
- Verified via `npm.cmd run test:failures` (`test.fail()` expected failure
  matched on `tests/ui/rca-injected-product-search-cart-locator-failure.spec.ts`).
- When run without `test.fail()`, Playwright retains a screenshot, trace, and
  error context in `test-results/` (and video is recorded per `playwright.config.ts`).

### Recommended remediation

Replace the locator with a role/name combination that matches a real control,
then verify the control's behavior. If the control is dynamic, use a stable
accessible name or test identifier.

## RCA-02: Cart quantity assertion failure

### Test

[rca-injected-cart-quantity-assertion-failure.spec.ts](../tests/ui/rca-injected-cart-quantity-assertion-failure.spec.ts)

### Symptom

The test adds a product to the cart and expects the cart quantity to be `999`,
which intentionally does not match the application’s actual quantity.

### Root cause

The expected cart quantity was intentionally changed to an incorrect value. The
product and cart workflow loaded successfully, but the assertion compared the
actual quantity against the wrong expected quantity.

### Evidence

- Failure type: assertion mismatch (`expect(locator).toHaveText('999')`)
- Expected value: `999`
- Actual value: `1` (the quantity displayed for Blue Top added from `/product_details/1`)
- Verified via `npm.cmd run test:failures` (`test.fail()` expected failure
  matched on `tests/ui/rca-injected-cart-quantity-assertion-failure.spec.ts`).
- When run without `test.fail()`, Playwright retains failure artifacts in
  `test-results/`.

### Recommended remediation

Confirm the expected value from the product requirement or verified application
behavior. Keep the assertion specific, and update it only when the requirement
or intended UI behavior changes.

## Analysis summary

| RCA | Failure category | Root cause | Application defect? |
|---|---|---|---|
| RCA-01 | Product-search/cart locator failure | Locator intentionally targets a broken search control | No |
| RCA-02 | Cart quantity assertion failure | Expected cart quantity intentionally does not match the actual quantity | No |
