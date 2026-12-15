# Automation Exercise Playwright tests

Week 1 established the functional test-analysis baseline, and Week 2 delivers
the Playwright + TypeScript automation suite for the
[Automation Exercise](https://automationexercise.com/) practice store.

## Prerequisites

- Node.js 18 or newer
- A network connection to `https://automationexercise.com`

Install dependencies and browsers from the repository root:

```powershell
npm.cmd ci
npx.cmd playwright install chromium
```

`npm.cmd` is used in PowerShell environments where execution of `npm.ps1` is
disabled by policy.

## Week 1 - test analysis

Week 1 covered the core customer journeys before automation:

- Account registration, duplicate-email handling, and required-field validation.
- Valid and invalid login, logout, and session state.
- Product listing, product search, unmatched search, and product details.
- Cart quantity, multiple products, removal, persistence, and totals.
- Checkout address, order summary, synthetic purchase, empty-cart behavior, and contact-form feedback.
- Optional products-list API validation.

The Week 1 analysis is preserved in [`docs/week-1-summary.md`](docs/week-1-summary.md),
and the current ordered implementation is mapped in [`docs/feature-map.md`](docs/feature-map.md).

## Week 2 - Playwright automation

### Reproducible runs

```powershell
# TypeScript validation
npm.cmd run build

# Week 2 smoke coverage: signup, login, search, product details, cart, checkout
npm.cmd run test:week2

# CI coverage: Week 2 smoke + Exercise C E2E purchase + M18 products/brands API (single HTML report)
npm.cmd run test:ci

# Run the full automated M01-M21 catalog
npm.cmd test

# Run with a visible browser
npm.cmd run test:headed

# Validate the optional products/brands API
npm.cmd run test:api

# Run the two isolated, expected-failure RCA scenarios
npm.cmd run test:failures

# Open the latest HTML report
npx.cmd playwright show-report
```

The Week 2 command intentionally uses synthetic accounts and covers the six
required areas:

| Area | Test |
| --- | --- |
| Signup | M01 - New account registration |
| Login | M03 - Valid login identity |
| Search | M07 - Existing product search |
| Product details | M09 - Product detail information |
| Cart | M11 - Add two products |
| Checkout | M14 - Checkout address and order summary |

### Test organization

- `tests/ui/M*.spec.ts`: the ordered mandatory M01-M17 and M19-M21 UI catalog.
- `tests/ui/fixtures.ts`: screenshot/video checkpoint fixture with
  sensitive-field masking.
- `tests/ui/helpers.ts`: reusable synthetic-user, authentication,
  product, and cart helpers.
- `tests/ui/rca-*.spec.ts`: isolated RCA scenarios.
- `tests/api/`: optional API coverage, including M18 (the only non-UI catalog item).
- `playwright.config.ts`: Chromium project, base URL, retries, and failure
  artifact settings.

## Week 3 - validation and evidence

### Assertions and artifacts

Tests use Playwright role, label, text, URL, and data-attribute locators with
explicit `expect` assertions for page state and business outcomes. On failure,
Playwright retains a screenshot and trace in `test-results/`; open a trace with:

```powershell
npx.cmd playwright show-trace test-results/<failed-test>/trace.zip
```

The custom fixture also stores checkpoint screenshots under `screenshots/` and
videos under `videos/`. The HTML report is written to `playwright-report/`.

### Assignment documentation (in delivery order)

- [Week 1 test analysis summary](docs/week-1-summary.md)
- [Test cases](docs/test-cases.md)
- [Exercise B — Manual exploratory testing](docs/Exercise%20B%20%E2%80%94%20Manual%20exploratory%20testing.md)
- [Exercise C — First Playwright journey](docs/Exercise%20C%20%E2%80%94%20First%20Playwright%20journey.md)
- [Exercise D — AI-assisted debugging](docs/Exercise%20D%20%E2%80%94%20AI-assisted%20debugging.md)
- [Feature map](docs/feature-map.md)
- [AI usage log](docs/ai-usage-log.md)
- [Defects and observations](docs/defects-and-observations.md)
- [Failure RCA records](docs/week%203%20-%20failure%20RCA.md)
- [Exercise E — CI and management reporting](docs/Exercise%20E%20%E2%80%94%20CI%20and%20management%20reporting.md)
- [Final test summary & Exercise E management report](docs/week%203%20-%20final%20test%20summary.md)
- [10-minute live demonstration](docs/week%203%20-%20live%20demonstration.md)
- [Pre-refactor GitHub Actions run #1](https://github.com/hufsaanees/AutomationExercise-playwright/actions/runs/48106878678) (push or trigger `workflow_dispatch` to run the updated `test:ci` workflow)

The current documentation and M01-M21 suite use the same naming convention.

### AI prompt-to-code examples

1. Prompt: “Create a Playwright test for a new user registration with a unique
   synthetic email. Verify the account-created message, logged-in state, and
   clean up by deleting the account.”

   Resulting pattern: `M01-new-account-registration.spec.ts` creates a timestamped
   email and asserts each state transition.

2. Prompt: “Automate product search and verify every visible result matches the
   search term. Use resilient locators and assert the results heading.”

   Resulting pattern: `M07-existing-product-search.spec.ts` submits the search
   and verifies the matching product cards.

3. Prompt: “Verify checkout shows the saved delivery address, order summary,
   and comments field after adding a product.”

   Resulting pattern: `M14-checkout-address-order-summary.spec.ts` adds a product,
   opens checkout, and asserts those checkout sections.

### Known manual finding

M20 documents a manual failure: pressing Enter in the product search field did
not trigger search. Its automated test keeps the expected behavior and should
remain visible as a regression signal; the assertion must not be weakened just
to force a pass.

Manual results and exploratory findings are recorded separately in
[`docs/test-cases.md`](docs/test-cases.md) and
[`docs/Exercise B — Manual exploratory testing.md`](docs/Exercise%20B%20%E2%80%94%20Manual%20exploratory%20testing.md), under the
Exercise B heading.
