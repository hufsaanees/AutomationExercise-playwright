# Week 3: AI QA workflow operator — 2 RCA records

These failures are intentionally injected test failures used to demonstrate
failure analysis. They are not reported application defects.

## RCA-01: Product-search/cart locator failure

### Test

[injected-product-search-cart-locator-failure.spec.ts](../Failure_Scenarios/injected-product-search-cart-locator-failure.spec.ts)

### Symptom

Playwright timed out while waiting for a button named `Intentional missing
button`.

### Root cause

The test uses an intentionally broken product-search locator
`#submit_search_broken` instead of the verified `#submit_search` locator. The
failure is caused by an intentionally invalid locator, not by a broken
application workflow.

### Evidence

- Failure type: locator resolution timeout
- Locator: `#submit_search_broken`
- Playwright produced a screenshot, video, trace, and error context in
  `test-results/`.

### Recommended remediation

Replace the locator with a role/name combination that matches a real control,
then verify the control's behavior. If the control is dynamic, use a stable
accessible name or test identifier.

## RCA-02: Cart quantity assertion failure

### Test

[injected-cart-quantity-assertion-failure.spec.ts](../Failure_Scenarios/injected-cart-quantity-assertion-failure.spec.ts)

### Symptom

The test adds a product to the cart and expects the cart quantity to be `999`,
which intentionally does not match the application’s actual quantity.

### Root cause

The expected cart quantity was intentionally changed to an incorrect value. The
product and cart workflow loaded successfully, but the assertion compared the
actual quantity against the wrong expected quantity.

### Evidence

- Failure type: assertion mismatch
- Expected value: `999`
- Actual value: the quantity displayed for the added cart item
- Playwright produced failure artifacts in `test-results/`.

### Recommended remediation

Confirm the expected value from the product requirement or verified application
behavior. Keep the assertion specific, and update it only when the requirement
or intended UI behavior changes.

## Analysis summary

| RCA | Failure category | Root cause | Application defect? |
|---|---|---|---|
| RCA-01 | Product-search/cart locator failure | Locator intentionally targets a broken search control | No |
| RCA-02 | Cart quantity assertion failure | Expected cart quantity intentionally does not match the actual quantity | No |
