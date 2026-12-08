# Week 3: AI QA workflow operator

## Purpose

This document records the Week 3 implementation steps, approvals, files changed,
commands run, validation results, and remaining work for the AI QA workflow
operator tasks.

## Week 3 task checklist

- [x] Create GitHub Actions pipeline.
- [x] Optionally validate a products/brands API.
- [x] Investigate 2 injected failures (locator + assertion).
- [x] Create 2 RCA records.
- [x] Compare AI suggestions to evidence and present results.
- [x] Complete the search-to-purchase business journey.
- [x] Add feature, risk, and test traceability.
- [x] Record a learning reflection.
- [x] Add final test summary and reproducible commands.
- [x] Prepare 10-min live demonstration.
- [x] Record CI run link — [GitHub Actions run #1](https://github.com/hufsaanees/AutomationExercise-playwright/actions/runs/48106878678).

## Activity log

### 1. Week 3 scope confirmed

The Week 2 review identified Week 3 as the remaining milestone. The approved
scope includes CI automation, API validation, controlled failures, root-cause
analysis, AI usage evidence, and final documentation.

### 2. Existing project configuration reviewed

Reviewed the project configuration before creating the CI workflow.

Findings:

- The project uses Playwright with TypeScript.
- The project has an `npm run build` TypeScript check.
- The project has an `npm run test:week2` Playwright suite.
- The Playwright project targets Chromium.
- The Playwright configuration retains traces, screenshots, and videos for test
  results.
- No `.github` workflow existed before this task.
- A `package-lock.json` file is present, so CI can use `npm ci`.

### 3. Create GitHub Actions pipeline

Created [`.github/workflows/playwright.yml`](../.github/workflows/playwright.yml).

The workflow:

- Runs on pushes and pull requests targeting `main` or `master`.
- Supports manual execution with `workflow_dispatch`.
- Uses Ubuntu and Node.js 20.
- Caches npm dependencies.
- Installs dependencies with `npm ci`.
- Installs Chromium and its system dependencies.
- Runs the TypeScript build check.
- Runs the Week 2 Playwright suite.
- Uploads the Playwright HTML report when available.
- Uploads test results when available.

Commands and validation status:

- `npm run build` — blocked by the Windows PowerShell execution policy because
  `npm.ps1` is disabled.
- `npm.cmd run build` — passed; TypeScript completed with `tsc --noEmit` and no
  errors.
- Workflow structural review — passed; required triggers, setup, install,
  browser installation, build, test, and artifact-upload steps are present.
- `actionlint` — not available in the local environment; structural review was
  used instead.

### 4. Optionally validate a products/brands API

Created [`API_Test_Cases/api-products-brands.spec.ts`](../API_Test_Cases/api-products-brands.spec.ts)
with two Playwright API tests:

- `GET /api/productsList` verifies HTTP status 200, API response code 200, a
  non-empty product array, and required product fields.
- `GET /api/brandsList` verifies HTTP status 200, API response code 200, a
  non-empty brand array, and required brand fields.

Added the reproducible command `npm.cmd run test:api` to `package.json`.

Validation results:

- `npm.cmd run build` — passed.
- `npm.cmd run test:api` — passed: 2 tests passed in 4.7 seconds.

### 5. Dedicated API automation folder created

Created `API_Test_Cases/` and moved the API script from
`Manual_Test_Cases/` to
[`API_Test_Cases/api-products-brands.spec.ts`](../API_Test_Cases/api-products-brands.spec.ts).
Updated `playwright.config.ts` so Playwright discovers the new folder and
updated the `test:api` npm command to use the new path.

Post-move validation:

- `npm.cmd run build` — passed.
- `npm.cmd run test:api` — passed: 2 tests passed in 3.1 seconds.

### 6. Investigate 2 injected failures (locator + assertion)

Created the isolated [Failure_Scenarios/](../Failure_Scenarios/) folder with the
two assignment-aligned expected-failure tests:

- [`injected-product-search-cart-locator-failure.spec.ts`](../Failure_Scenarios/injected-product-search-cart-locator-failure.spec.ts)
  intentionally breaks the product-search locator.
- [`injected-cart-quantity-assertion-failure.spec.ts`](../Failure_Scenarios/injected-cart-quantity-assertion-failure.spec.ts)
  intentionally expects an incorrect cart quantity.

Both tests use Playwright's `test.fail()` marker. This preserves the real failure
behavior for demonstration and RCA practice while keeping the failures out of
the normal CI command. The reproducible command is `npm.cmd run test:failures`.

Validation results:

- `npm.cmd run build` — passed.
- First failure-suite run exposed that the initial assertion target could pass
  against the live page; it was corrected to assert an impossible page title.
- Final `npm.cmd run test:failures` — passed: both expected-failure scenarios
  executed and were reported as expected failures in 11.2 seconds.

### 7. 2 RCA records

Created [week 3 - failure RCA.md](week%203%20-%20failure%20RCA.md) with separate
records for the locator and assertion failures. Each record includes the
symptom, root cause, evidence, remediation guidance, and whether the failure
represents an application defect. Both are intentionally injected test issues,
not product defects.

### 8. Compare AI suggestions to evidence and present results

Created [week 3 - AI usage log.md](week%203%20-%20AI%20usage%20log.md), mapping
the main AI suggestions to implementation files, command results, failure
artifacts, and the decision taken for each suggestion.

### 9. Final test summary and reproducible commands

Created [week 3 - final test summary.md](week%203%20-%20final%20test%20summary.md),
recording assignment status, local validation results, scope boundaries, and
submission evidence locations.

### 10. 10-min live demonstration

Created [week 3 - live demonstration.md](week%203%20-%20live%20demonstration.md)
with a timed sequence, presenter commands, and evidence to show. A CI run URL
was recorded in the final test summary after the successful remote workflow run.

### 11. Missing evidence completed

The evidence review identified three documentation gaps and one journey gap.
They are now addressed by:

- [feature risk traceability](week%203%20-%20feature%20risk%20traceability.md),
- [learning reflection](week%203%20-%20learning%20reflection.md),
- structured metadata and an additional decision in the [AI usage log](week%203%20-%20AI%20usage%20log.md), and
- the updated `TC18` search → details → cart → checkout flow.

The injected-failure scripts remain isolated in `Failure_Scenarios/`; this is the
dedicated Exercise D evidence area and is documented in the RCA records. The
implementation is preserved on the dedicated branch
`exercise-d-injected-failures` before being merged into the submission branch.

## Files created or changed

| File | Purpose | Status |
|---|---|---|
| `.github/workflows/playwright.yml` | GitHub Actions Playwright CI workflow | Created |
| `docs/week 3 - AI QA workflow operator.md` | Week 3 activity log and final reference | Created |
| `API_Test_Cases/api-products-brands.spec.ts` | Products and Brands API validation | Moved here from `Manual_Test_Cases/` |
| `API_Test_Cases/` | Dedicated API automation scripts folder | Created |
| `Failure_Scenarios/injected-product-search-cart-locator-failure.spec.ts` | Product-search/cart locator RCA scenario | Created |
| `Failure_Scenarios/injected-cart-quantity-assertion-failure.spec.ts` | Cart quantity assertion RCA scenario | Created |
| `docs/week 3 - failure RCA.md` | Root-cause analysis for both failures | Created |
| `package.json` | Added the `test:api` command | Updated |
| `docs/week 3 - AI usage log.md` | AI suggestion-to-evidence comparison | Created |
| `docs/week 3 - final test summary.md` | Assignment status and validation summary | Created |
| `docs/week 3 - live demonstration.md` | 10-minute presentation checklist | Created |
| `docs/week 3 - feature risk traceability.md` | Risk-ranked feature-to-test traceability | Created |
| `docs/week 3 - learning reflection.md` | Learning and evidence-review reflection | Created |

## Completion status

All Week 3 assignment items are complete. The successful remote CI run is
recorded in the [final test summary](week%203%20-%20final%20test%20summary.md)
and the [10-min live demonstration](week%203%20-%20live%20demonstration.md).
The GitHub Actions page reports one non-blocking Node.js runtime warning; no
test failure resulted from it.

