# Exercise E — CI and management reporting

## Objective

Configure GitHub Actions to run Playwright on `push` and `workflow_dispatch`,
upload the HTML report and failure traces/screenshots, and provide a concise
management report covering registration, search, cart, checkout, optional API
coverage, known limitations, failure classification, human review decisions,
and logged start/end timestamps for Week 3 and Exercise E activities.

## 1. CI pipeline configuration

[`.github/workflows/playwright.yml`](../.github/workflows/playwright.yml) runs on:

- `push` (`main`, `master`)
- `pull_request` (`main`, `master`)
- `workflow_dispatch`

Pipeline steps:

1. Check out repository (`actions/checkout@v4`) and set up Node.js `22` (`actions/setup-node@v4` with npm cache).
2. Install dependencies (`npm ci`) and Chromium (`npx playwright install --with-deps chromium`).
3. Run TypeScript validation (`npm run build`).
4. Run the unified CI suite (`npm run test:ci`) covering registration, login, search, product details, cart, checkout, full `Exercise C` journey, and optional API checks (`M18` products + brands) in one Playwright invocation so `playwright-report/` is not overwritten across runs.
5. Upload `playwright-report/` (`if: always()`) and failure traces/screenshots from `test-results/` (`if: failure()`).

> **Remote CI status:** [GitHub Actions run #6 (`main` push)](https://github.com/hufsaanees/AutomationExercise-playwright/actions/runs/49572919546)
> succeeded in `1m 41s` (`test` job `1m 37s`) on `test:ci` after merging PR #1, uploading the `playwright-report` artifact (`6.09 MB`). (Earlier pre-refactor [run #1](https://github.com/hufsaanees/AutomationExercise-playwright/actions/runs/48106878678) completed in `1m 22s` on `test:week2`.)

## 2. Coverage summary (latest test scripts)

| Area | Latest test scripts | Included in `test:ci` |
|---|---|---|
| Registration | `tests/ui/M01-new-account-registration.spec.ts`, `M02-existing-email-registration.spec.ts`, `M19-required-registration-fields.spec.ts` | `M01` (+ `Exercise C`) |
| Authentication | `tests/ui/M03-valid-login-identity.spec.ts`, `M04-invalid-login-session-state.spec.ts`, `M05-logout-signed-out-state.spec.ts` | `M03` |
| Search & product details | `tests/ui/M06-product-listing.spec.ts`, `M07-existing-product-search.spec.ts`, `M08-unmatched-product-search.spec.ts`, `M09-product-detail-information.spec.ts`, `M20-search-enter-key.spec.ts` | `M07`, `M09` |
| Cart | `tests/ui/M10-increase-product-quantity.spec.ts`, `M11-add-two-products.spec.ts`, `M12-remove-product-from-cart.spec.ts`, `M13-cart-state-across-login.spec.ts`, `M17-cart-quantity-total-calculations.spec.ts` | `M11` (+ `Exercise C`) |
| Checkout & E2E purchase | `tests/ui/M14-checkout-address-order-summary.spec.ts`, `M15-synthetic-account-purchase.spec.ts`, `M21-empty-cart-checkout.spec.ts`, `tests/ui/Exercise C - Playwright journey.spec.ts` | `M14`, `Exercise C` |
| Contact form | `tests/ui/M16-contact-form-feedback.spec.ts` | Full suite (`npm test`) |
| Optional API | `tests/api/M18-products-list-api.spec.ts` (`GET /api/productsList`, `GET /api/brandsList`) | `M18` + `brandsList` |
| Controlled RCA failures | `tests/ui/rca-injected-product-search-cart-locator-failure.spec.ts`, `tests/ui/rca-injected-cart-quantity-assertion-failure.spec.ts` | Isolated (`npm run test:failures`) |

## 3. Observed verification results (2026-12-15)

| Command | Result | Notes |
|---|---|---|
| `npm.cmd run build` | Passed | `tsc --noEmit` exited with code `0`. |
| `npm.cmd run test:api` | `2 passed` (`3.7s`) | Verified `/api/productsList` and `/api/brandsList`. |
| `npm.cmd run test:failures` | `2 passed` (`17.4s`) | Verified both `rca-injected-*.spec.ts` expected failures live under `test.fail()`. |
| `npm.cmd run test:ci` | `7 passed, 2 flaky` (`1.4m`) | All 9 CI tests passed; `Exercise C` (empty title) and `M09` (`This website is under heavy load (queue full)`) retried once and passed. |
| `npm.cmd test` | `24 passed, 1 failed` (`3.5m`) | Executed all 25 tests (`M01–M21`, `Exercise C`, `M18` API, `rca-injected-*`). `M10` failed due to `automationexercise.com` queue-full / blank page (`R6`). |
| `npx.cmd playwright test tests/ui/M10-increase-product-quantity.spec.ts` | `1 passed` (`4.4s`) | Focused re-run confirmed `M10` passes when the live site responds normally. |

## 4. Failure classification

- **Known application defect (`M20`):** Pressing `Enter` in the product search input does not submit search. Preserved with `test.fail(true, ...)` as a regression signal.
- **Intentionally injected test failures (`RCA-01`, `RCA-02`):** `#submit_search_broken` click timeout and cart quantity assertion `999` vs `1` in `tests/ui/rca-injected-*.spec.ts`. Documented in [week 3 - failure RCA.md](<./week 3 - failure RCA.md>); not product defects.
- **Transient environment load (`R6`):** `automationexercise.com` queue-full / blank responses observed on the initial attempt of `M09` and `Exercise C` (resolved on retry #1) and on `M10` during the full 25-test sequential run (`M10` passed in `4.4s` on immediate focused re-run).
- **Exploratory observations (`F01–F15`):** Recorded in [Exercise B — Manual exploratory testing.md](<./Exercise B — Manual exploratory testing.md>); `F01`, `F03`, `F11` require requirement confirmation and `F13` requires reproduction.

## 5. Known limitations

- Public practice site concurrency/queue limits (`R6`) require `workers: 1` and retries (`2` in CI, `1` locally).
- `npm run test:ci` runs 9 representative UI, E2E, and API tests rather than all 23 specs on every CI trigger to limit runtime and queue-full failures.
- Min/max cart quantity boundary tests and invalid payment-format reproduction (`F13`) remain open from Week 1.
- **Exercise D isolation:** Fixed and verified `tests/exercise-d/` (`2 passed (7.2s)`) under [`playwright.exercise-d.config.ts`](../playwright.exercise-d.config.ts) on branch `exercise-d-ai-assisted-debugging`, documented in [Exercise D — AI-assisted debugging.md](<./Exercise D — AI-assisted debugging.md>), while keeping it separate from default `playwright.config.ts` so debugging experiments remain isolated from the main `M01–M21` suite.

## 6. Human review decisions

1. Kept `M20` assertion intact (`test.fail(true, ...)`) instead of weakening it to click `#submit_search`.
2. Restored `M07` (`#wrong_submit_search` → `#submit_search`) so valid search runs cleanly in `test:week2` and `test:ci`.
3. Added `test:ci` in `package.json` so UI, `Exercise C`, and API checks produce a single combined HTML report.
4. Configured `.github/workflows/playwright.yml` to upload `playwright-report/` always and `test-results/` only `if: failure()`.
5. Removed `tests/exercise-d/**` from default `playwright.config.ts` `testMatch` while keeping `playwright.exercise-d.config.ts` intact.
6. Enforced synthetic test accounts (`createTestUser`), fictitious payment data, sensitive-field masking, and post-order account deletion in `Exercise C`.

## 7. Week 3 & Exercise E activity time log

All timestamps below are in local time (`+05:00`), captured from session start and observed command/file timestamps on `2026-12-15`:

| Activity | Start time (`+05:00`) | End time (`+05:00`) | Duration | Output / evidence |
|---|---|---|---|---|
| 1. Review Sections 4 & 6 and audit test scripts & Week 3 docs | `2026-12-15 19:39:35` | `2026-12-15 19:45:13` | `5m 38s` | Identified gaps (`M07` broken locator, `test:failures` regex mismatch, missing final summary, stale `RCA-01` symptom, CI scope) |
| 2. Update CI workflow, `package.json`, `playwright.config.ts`, and `M07` | `2026-12-15 19:45:13` | `2026-12-15 19:45:13` | `< 1m` | Updated `.github/workflows/playwright.yml`, `package.json`, `playwright.config.ts`, `M07-existing-product-search.spec.ts` |
| 3. Run `npm.cmd run build` & `npm.cmd run test:api` | `2026-12-15 19:45:13` | `2026-12-15 19:47:24` | `~2m 11s` | Build passed (`0` errors); API suite `2 passed (3.7s)` |
| 4. Run `npm.cmd run test:failures` (live site) | `2026-12-15 19:47:24` | `2026-12-15 19:47:43` | `19s` (`17.4s` Playwright) | `2 passed` as expected failures (`rca-injected-*.spec.ts`) |
| 5. Run `npm.cmd run test:ci` (live site) | `2026-12-15 19:47:38` | `2026-12-15 19:49:02` | `1m 24s` (`1.4m` Playwright) | `7 passed, 2 flaky` (`Exercise C` and `M09` passed on retry #1) |
| 6. Update Week 3 docs (`failure RCA`, `final test summary`, `live demonstration`, `ai-usage-log`, `README`) | `2026-12-15 19:49:02` | `2026-12-15 19:49:45` | `43s` | Restored `week 3 - final test summary.md` and aligned existing Week 3 docs with latest scripts |
| 7. Create `Exercise E — CI and management reporting.md` with activity time log & cross-links | `2026-12-15 19:50:32` | `2026-12-15 19:51:06` | `34s` | Created this report, updated links in `README.md` and `docs/ai-usage-log.md`, and verified `npm.cmd run build` |
| 8. Run full 25-test Playwright suite (`npm.cmd test`) & focused `M10` re-run | `2026-12-15 19:53:22` | `2026-12-15 19:57:45` | `4m 23s` | Full suite: `24 passed, 1 failed` (`3.5m`, `M10` hit `R6` queue-full); `M10` re-run: `1 passed (4.4s)` |
| 9. Update reports with full-suite results & prepare GitHub handoff instructions | `2026-12-15 19:57:45` | `2026-12-15 19:58:25` | `40s` | Updated `Exercise E`, `week 3 - final test summary.md`, `ai-usage-log.md`; verified `npm.cmd run build` |
| 10. Complete Exercise D debugging (D1 + D2 fail → inspect → fix → pass) & document | `2026-12-15 20:01:38` | `2026-12-15 20:04:30` | `2m 52s` | Captured failure traces/screenshots, fixed D1 (`#submit_search`) & D2 (`'1'`), verified `2 passed (7.2s)`, created [Exercise D](<./Exercise D — AI-assisted debugging.md>) |
| 11. Push branch, merge PR #1, & verify remote GitHub Actions CI run (`#6` on `main`) | `2026-12-15 20:09:50` | `2026-12-15 20:17:45` | `~7m 55s` | PR run `#5` passed (`2m 33s`); merge push run `#6` ([actions/runs/49572919546](https://github.com/hufsaanees/AutomationExercise-playwright/actions/runs/49572919546)) passed in `1m 41s` with `playwright-report` (`6.09 MB`) uploaded |
| 12. Record live CI run `#6` link across Week 3 & Exercise E docs | `2026-12-15 20:17:45` | `2026-12-15 20:19:00` | `~1m 15s` | Updated `Exercise E`, `week 3 - final test summary.md`, `week 3 - live demonstration.md`, `ai-usage-log.md`, and `README.md` |
