# Week 2 - AI Automation Practitioner Summary

## 1. Week 2 overview

This document records the Week 2 Playwright and TypeScript automation work
completed for the Automation Exercise practice website.

The Week 2 objectives were to learn the essential Playwright and TypeScript
patterns, automate at least six tests across the required customer journeys,
use AI as an automation mentor, and verify every assertion with a reproducible
test run.

## 2. Assignment alignment

| Week 2 requirement | Repository evidence | Status |
|---|---|---|
| Learn Playwright and TypeScript essentials | TypeScript configuration, Playwright configuration, typed helpers and test fixtures | Complete |
| Automate signup | `Manual_Test_Cases/TC01-register-new-user.spec.ts` | Complete |
| Automate login | `Manual_Test_Cases/TC04-login-valid-credentials.spec.ts` | Complete |
| Automate product search | `Manual_Test_Cases/TC08-search-existing-product.spec.ts` | Complete |
| Automate product details | `Manual_Test_Cases/TC11-verify-product-details.spec.ts` | Complete |
| Automate cart behavior | `Manual_Test_Cases/TC13-add-two-products.spec.ts` | Complete |
| Automate checkout | `Manual_Test_Cases/TC16-checkout-address-summary.spec.ts` | Complete |
| Verify assertions with a reproducible run | `npm.cmd run build` and `npm.cmd run test:week2` | Complete |
| Provide repository documentation | `README.md` and this summary | Complete |
| Provide screenshots/traces on failure | `playwright.config.ts`, `screenshots/`, `test-results/` | Complete |
| Provide prompt-to-code examples | `README.md`, Section 6 of this summary | Complete |

## 3. Automated coverage

The focused Week 2 suite covers these six required areas:

| Area | Test case | Verification focus |
|---|---|---|
| Signup | TC01 | Create a unique synthetic account, verify creation and delete the account |
| Login | TC04 | Register a synthetic user, log out, log back in and verify the authenticated state |
| Search | TC08 | Search for an existing product and verify matching results |
| Product details | TC11 | Verify product name, price, category and availability |
| Cart | TC13 | Add two different products and verify their cart rows |
| Checkout | TC16 | Verify delivery address, order summary and comments area |

The repository also contains the complete TC01-TC20 automation catalog in
`Manual_Test_Cases/`, plus the original signup/login learning examples in
`tests/`.

## 4. Verification results

The following commands were run from `C:\Projects`:

```powershell
npm.cmd run build
npm.cmd run test:week2
```

Results:

- TypeScript build: PASS (`tsc --noEmit`)
- Week 2 focused suite: 6 PASS, 0 FAIL
- Execution time: 41.1 seconds
- Playwright test discovery: 23 tests across 23 files

The six focused tests ran successfully against the live
`https://automationexercise.com` site using the Chromium project.

## 5. Test design and implementation

- Tests use Playwright `expect` assertions for page titles, visible states,
  URLs, account status, product information and checkout content.
- Locators use roles, visible text and stable `data-qa` attributes where
  available.
- Synthetic users use timestamped email addresses so registration tests do not
  depend on real user data.
- Reusable authentication, product and cart operations are in
  `Manual_Test_Cases/helpers.ts`.
- Screenshots and videos are captured by the custom fixture in
  `Manual_Test_Cases/fixtures.ts`.
- Password and payment fields are masked in captured screenshots.

## 6. AI prompt-to-code examples

### Signup

Prompt: “Create a Playwright test for a new user registration with a unique
synthetic email. Verify the account-created message, logged-in state, and clean
up by deleting the account.”

Implementation evidence: `TC01-register-new-user.spec.ts` creates a timestamped
user, verifies each registration state, confirms the logged-in state and deletes
the account.

### Product search

Prompt: “Automate product search and verify that matching product results are
displayed. Use resilient locators and explicit assertions.”

Implementation evidence: `TC08-search-existing-product.spec.ts` opens the
products search, submits a known product name and verifies the matching result.

### Checkout

Prompt: “Verify that checkout shows the saved delivery address, order summary
and comments field after adding a product.”

Implementation evidence: `TC16-checkout-address-summary.spec.ts` creates a
synthetic account, adds a product, opens checkout and verifies the checkout
sections.

AI suggestions were treated as starting points. Locators and assertions were
reviewed against the live page behavior, and the focused suite was executed to
verify the resulting code.

## 7. Reproducible commands and evidence

From `C:\Projects`:

```powershell
# Install dependencies and the Chromium browser if needed
npm.cmd ci
npx.cmd playwright install chromium

# Validate TypeScript
npm.cmd run build

# Run the Week 2 suite
npm.cmd run test:week2

# Run the complete catalog
npm.cmd test

# Run with a visible browser
npm.cmd run test:headed

# Open the HTML report
npx.cmd playwright show-report
```

Evidence locations:

- Checkpoint screenshots: `screenshots/`
- Test videos: `videos/`
- Failure screenshots and traces: `test-results/`
- HTML report: `playwright-report/`

The Playwright configuration retains traces and screenshots when a test fails.
The custom fixture also records checkpoint screenshots and videos for the
documented manual-case automation.

## 8. Known behavior carried from Week 1

TC10 remains documented as a manual failure because pressing Enter in the
product search field did not trigger search during manual testing. The expected
behavior was retained rather than weakening the assertion to force a pass.

## 9. Week 2 completion summary

Week 2 is complete. The repository contains Playwright + TypeScript automation
for all six required customer journeys, verified assertions, reproducible run
commands, failure-artifact configuration, test evidence, and AI prompt-to-code
documentation.
