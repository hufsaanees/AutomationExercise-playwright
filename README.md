# Automation Exercise Playwright tests

Week 2 deliverable: a Playwright + TypeScript automation suite for the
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

## Reproducible runs

```powershell
# TypeScript validation
npm.cmd run build

# Week 2 smoke coverage: signup, login, search, product details, cart, checkout
npm.cmd run test:week2

# Run the full automated catalog (TC01-TC20 plus the original practice specs)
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
| Signup | TC01 - Register a new user |
| Login | TC04 - Login with valid credentials |
| Search | TC08 - Search for an existing product |
| Product details | TC11 - Verify product details |
| Cart | TC13 - Add two different products to the cart |
| Checkout | TC16 - Verify checkout address and order summary |

## Test organization

- `Manual_Test_Cases/TC*.spec.ts`: the documented TC01-TC20 catalog.
- `Manual_Test_Cases/fixtures.ts`: screenshot/video checkpoint fixture with
  sensitive-field masking.
- `Manual_Test_Cases/helpers.ts`: reusable synthetic-user, authentication,
  product, and cart helpers.
- `tests/`: the original signup/login learning examples.
- `playwright.config.ts`: Chromium project, base URL, retries, and failure
  artifact settings.

## Assertions and artifacts

Tests use Playwright role, label, text, URL, and data-attribute locators with
explicit `expect` assertions for page state and business outcomes. On failure,
Playwright retains a screenshot and trace in `test-results/`; open a trace with:

```powershell
npx.cmd playwright show-trace test-results/<failed-test>/trace.zip
```

The custom fixture also stores checkpoint screenshots under `screenshots/` and
videos under `videos/`. The HTML report is written to `playwright-report/`.

## Week 3 evidence

- [Week 3 activity log](docs/week%203%20-%20AI%20QA%20workflow%20operator.md)
- [AI usage log](docs/week%203%20-%20AI%20usage%20log.md)
- [Final test summary](docs/week%203%20-%20final%20test%20summary.md)
- [Failure RCA records](docs/week%203%20-%20failure%20RCA.md)
- [10-minute live demonstration](docs/week%203%20-%20live%20demonstration.md)
- [Feature/risk traceability](docs/week%203%20-%20feature%20risk%20traceability.md)
- [Learning reflection](docs/week%203%20-%20learning%20reflection.md)
- [Successful GitHub Actions run #1](https://github.com/hufsaanees/AutomationExercise-playwright/actions/runs/48106878678)

Week 3 assignment status: complete. The CI workflow passed the TypeScript
check and the Week 2 smoke suite, and uploaded the Playwright report and test
results as artifacts.

## AI prompt-to-code examples

1. Prompt: “Create a Playwright test for a new user registration with a unique
   synthetic email. Verify the account-created message, logged-in state, and
   clean up by deleting the account.”

   Resulting pattern: `TC01-register-new-user.spec.ts` creates a timestamped
   email and asserts each state transition.

2. Prompt: “Automate product search and verify every visible result matches the
   search term. Use resilient locators and assert the results heading.”

   Resulting pattern: `TC08-search-existing-product.spec.ts` submits the search
   and verifies the matching product cards.

3. Prompt: “Verify checkout shows the saved delivery address, order summary,
   and comments field after adding a product.”

   Resulting pattern: `TC16-checkout-address-summary.spec.ts` adds a product,
   opens checkout, and asserts those checkout sections.

## Known manual finding

TC10 documents a manual failure: pressing Enter in the product search field did
not trigger search. Its automated test keeps the expected behavior and should
remain visible as a regression signal; the assertion must not be weakened just
to force a pass.

Manual results and exploratory findings are recorded separately in
`docs/manual-test-cases.md`.
