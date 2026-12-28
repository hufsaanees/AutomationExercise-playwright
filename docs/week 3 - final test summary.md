# Week 3 & Exercise E: Final Test Summary and Management Report

## 1. Scope and Latest Test Inventory

All Week 3 and Exercise E artifacts are aligned to the current ordered `M01–M21`
Playwright suite, the standalone Exercise C journey, and the API validation
suite:

| Area | Latest test scripts | Coverage status |
|---|---|---|
| Registration & account validation | `tests/ui/M01-new-account-registration.spec.ts`, `M02-existing-email-registration.spec.ts`, `M19-required-registration-fields.spec.ts` | Automated |
| Authentication (login / logout) | `tests/ui/M03-valid-login-identity.spec.ts`, `M04-invalid-login-session-state.spec.ts`, `M05-logout-signed-out-state.spec.ts` | Automated |
| Product listing, search & details | `tests/ui/M06-product-listing.spec.ts`, `M07-existing-product-search.spec.ts`, `M08-unmatched-product-search.spec.ts`, `M09-product-detail-information.spec.ts`, `M20-search-enter-key.spec.ts` | Automated (`M20` marked `test.fail()` for known defect) |
| Cart behavior & totals | `tests/ui/M10-increase-product-quantity.spec.ts`, `tests/ui/M11-add-two-products.spec.ts`, `M12-remove-product-from-cart.spec.ts`, `M13-cart-state-across-login.spec.ts`, `M17-cart-quantity-total-calculations.spec.ts` | Automated |
| Checkout & end-to-end purchase | `tests/ui/M14-checkout-address-order-summary.spec.ts`, `M15-synthetic-account-purchase.spec.ts`, `M21-empty-cart-checkout.spec.ts`, `tests/ui/Exercise C - Playwright journey.spec.ts` | Automated (synthetic user & fictitious payment) |
| Contact form feedback | `tests/ui/M16-contact-form-feedback.spec.ts` | Automated |
| Quantity boundaries | `tests/ui/M22-cart-quantity-boundaries.spec.ts` | Automated; minimum enforced, maximum is not defined by the product input |
| Payment-format validation | `tests/ui/M23-invalid-payment-format.spec.ts` | Automated regression signal (`test.fail()` for known defect) |
| Optional API validation | `tests/api/M18-products-list-api.spec.ts` (`GET /api/productsList`, `GET /api/brandsList`) | Automated |
| Controlled RCA scenarios | `tests/ui/rca-injected-product-search-cart-locator-failure.spec.ts`, `tests/ui/rca-injected-cart-quantity-assertion-failure.spec.ts` | Automated with `test.fail()` |

## 2. CI Configuration (Exercise E)

[`.github/workflows/playwright.yml`](../.github/workflows/playwright.yml) is
configured to:

- Trigger on `push` (`main`, `master`), `pull_request` (`main`, `master`), and
  `workflow_dispatch`.
- Run `npm run build` (`tsc --noEmit`) and `npm run test:ci` on `ubuntu-latest`
  with Node.js 22 and Chromium.
- Execute a single combined Playwright invocation (`npm run test:ci`) covering
  registration (`M01`), login (`M03`), search (`M07`), product details (`M09`),
  cart (`M11`), checkout (`M14`), full end-to-end purchase + cleanup
  (`Exercise C`), and optional products/brands API checks (`M18` + `brandsList`)
  so one unified HTML report is produced in `playwright-report/`.
- Upload `playwright-report/` on every run (`if: always()`) and upload failure
  traces/screenshots from `test-results/` on failure (`if: failure()`).

> **CI run status:** [GitHub Actions run #6 (`main` push)](https://github.com/hufsaanees/AutomationExercise-playwright/actions/runs/49572919546)
> succeeded in `1m 41s` (`test` job `1m 37s`) on the updated `test:ci` workflow
> after merging PR #1, uploading `playwright-report` (`6.09 MB`). (Earlier
> pre-refactor [run #1](https://github.com/hufsaanees/AutomationExercise-playwright/actions/runs/48106878678)
> completed in `1m 22s` on `test:week2`.)

## 3. Observed Local Verification Results (2026-12-15)

| Command | Scope | Result | Observed details |
|---|---|---|---|
| `npm.cmd run build` | TypeScript compilation (`tsc --noEmit`) | Passed | 0 errors. |
| `npm.cmd run test:api` | `tests/api/M18-products-list-api.spec.ts` | Passed (`2 passed`, `3.7s`) | `GET /api/productsList` and `GET /api/brandsList` returned HTTP 200 and expected schema. |
| `npm.cmd run test:failures` | `tests/ui/rca-injected-*.spec.ts` | Passed (`2 passed`, `17.4s`) | Both injected failures failed as expected under `test.fail()`. |
| `npm.cmd run test:ci` | `M01`, `M03`, `M07`, `M09`, `M11`, `M14`, `Exercise C`, `M18` API | Passed (`7 passed`, `2 flaky`, `1.4m`) | All 9 tests passed. Initial attempt of `Exercise C` (empty title on `/`) and `M09` (`This website is under heavy load (queue full)`) failed transiently and passed on retry #1. |
| `npm.cmd test` | Full catalog (`25 tests` across `tests/ui/` & `tests/api/`) | `24 passed`, `1 failed` (`3.5m`) | `M01–M09`, `M11–M21`, `Exercise C`, `M18` API, and both `rca-*` expected failures passed; `M10` hit transient `R6` queue-full / blank response. |
| `npx.cmd playwright test tests/ui/M10-increase-product-quantity.spec.ts` | Focused re-run of `M10` | Passed (`1 passed`, `4.4s`) | Confirmed `M10` works cleanly outside site load spike. |

## 4. Failure Classification

| Item | Classification | App defect? | Evidence & disposition |
|---|---|---|---|
| `M20` — Search using Enter key | Known functional defect (regression signal) | Yes | Retained with `test.fail(true, ...)` in `tests/ui/M20-search-enter-key.spec.ts` and documented in Exercise B. |
| `RCA-01` — `#submit_search_broken` click timeout | Intentionally injected test locator failure | No | Isolated in `tests/ui/rca-injected-product-search-cart-locator-failure.spec.ts` with `test.fail()`; documented in [failure RCA](<./week 3 - failure RCA.md>). |
| `RCA-02` — Cart quantity `.toHaveText('999')` | Intentionally injected test assertion failure | No | Isolated in `tests/ui/rca-injected-cart-quantity-assertion-failure.spec.ts` with `test.fail()`; documented in [failure RCA](<./week 3 - failure RCA.md>). |
| `M09` & `Exercise C` retry #1 | Transient external environment load (`R6`) | No | `automationexercise.com` returned a queue-full / blank page on initial request and succeeded on retry #1. |
| `F01–F15` (except `F02`/`M20`) | Manual exploratory observations / hypotheses | Unconfirmed | Recorded in [Exercise B](<./Exercise B — Manual exploratory testing.md>); `F01`, `F03`, `F11` need requirement confirmation, `F13` needs reproduction. |

## 5. Known Limitations

- **Public test site rate/load limits (`R6`):** `automationexercise.com` can
  return `This website is under heavy load (queue full)` under concurrent or
  repeated traffic. `playwright.config.ts` limits execution to `workers: 1` with
  retries (`2` in CI, `1` locally).
- **CI subset scope:** `npm run test:ci` runs 9 core UI, E2E, and API tests
  rather than all 23 specs on every push to keep CI runtime fast and reduce
  queue-full errors. Run `npm.cmd test` locally for the full `tests/ui` +
  `tests/api` catalog.
- **Known product limitations:** M22 records the enforced minimum quantity and
  the absence of a maximum attribute. M23 reproduces the invalid-payment-format
  issue from F13 and keeps it visible as an expected failure.
- **Exercise D branch work:** `tests/exercise-d/` is completed and verified (`2 passed (7.2s)`) under `playwright.exercise-d.config.ts` on branch `exercise-d-ai-assisted-debugging` (see [Exercise D — AI-assisted debugging.md](<./Exercise D — AI-assisted debugging.md>)), and remains separate from `playwright.config.ts`.

## 6. Human Review Decisions

1. **Preserved `M20` regression signal:** Rejected weakening `M20` to click the
   Search button; kept the Enter-key expectation with `test.fail(true, ...)`.
2. **Restored `M07` search locator:** Fixed `#wrong_submit_search` back to
   `#submit_search` in `tests/ui/M07-existing-product-search.spec.ts` so valid
   product search runs accurately in `test:week2` and `test:ci`.
3. **Unified CI Playwright command (`test:ci`):** Combined Week 2 UI,
   Exercise C E2E, and `M18` API checks into one `playwright test` command so
   Playwright does not overwrite `playwright-report/` across separate runs.
4. **Targeted failure artifact uploads:** Configured GitHub Actions to upload
   `playwright-report/` on every run and `test-results/` (traces/screenshots)
   only on failure (`if: failure()`).
5. **Isolated Exercise D unfinished specs:** Removed `tests/exercise-d/**` from
   the default `playwright.config.ts` `testMatch` (keeping `playwright.exercise-d.config.ts`)
   so broken debugging-practice files do not fail the main suite.
6. **Synthetic test data guardrail:** Kept unique synthetic emails
   (`createTestUser`), fictitious card values, sensitive-field masking in
   `tests/ui/fixtures.ts`, and post-order account deletion in `Exercise C`.
