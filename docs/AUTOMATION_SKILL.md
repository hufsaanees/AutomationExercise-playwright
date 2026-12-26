# Project Automation Skill

This document is the project-specific standard for all Playwright and TypeScript automation work in this repository. Read and apply it before creating, modifying, refactoring, or extending automation code.

## 1. Project Architecture

This repository uses Playwright Test with TypeScript against the Automation Exercise site.

| Area | Location | Responsibility |
| --- | --- | --- |
| UI tests | [`tests/ui/`](../tests/ui/) | Functional browser scenarios and assertions |
| API tests | [`tests/api/`](../tests/api/) | API response/status/schema validation |
| Page Objects | [`tests/ui/pages/`](../tests/ui/pages/) | Page-specific locators and workflows |
| Page Object registry | [`tests/ui/PageObjects.ts`](../tests/ui/PageObjects.ts) | One factory/type for all UI Page Objects |
| Shared fixtures | [`tests/ui/fixtures.ts`](../tests/ui/fixtures.ts) | `page`, `actions`, and `pages` fixtures plus artifacts |
| UI wrappers | [`tests/ui/UiActions.ts`](../tests/ui/UiActions.ts) | Common Playwright interaction wrappers |
| Workflow helpers | [`tests/ui/helpers.ts`](../tests/ui/helpers.ts) | Reusable registration, login, logout, product, and cart flows |
| Test data | [`tests/data/test-data.json`](../tests/data/test-data.json) | Users, account data, products, searches, payments, contact data, and comments |
| Playwright configuration | [`playwright.config.ts`](../playwright.config.ts) | Test discovery, browser, timeouts, retries, artifacts, and reporting |
| Exercise D configuration | [`playwright.exercise-d.config.ts`](../playwright.exercise-d.config.ts) | Separate discovery and execution for `tests/exercise-d/` |
| TypeScript configuration | [`tsconfig.json`](../tsconfig.json) | Strict compilation and JSON module support |

The UI fixture creates one `UiActions` instance and one `PageObjects` collection per test. The collection contains the shared instances for `HomePage`, `SignupLoginPage`, `AccountInformationPage`, `ProductsPage`, `ProductDetailsPage`, `CartModal`, `CartPage`, `CheckoutPage`, `PaymentPage`, and `ContactUsPage`.

## 2. Mandatory Workflow Before Coding

Before adding or changing automation:

1. Review the relevant existing test, Page Object, helper, fixture, and JSON data entry.
2. Search the repository for an existing locator, action, workflow, or data value that can be reused.
3. Reuse the fixture-provided `pages` and `actions`; do not instantiate Page Objects in a test.
4. Add or update JSON test data before writing test logic that consumes it.
5. Keep UI interactions in Page Objects or reusable helpers and leave test scripts focused on intent, steps, data references, and assertions.
6. Run `npm.cmd run build` after TypeScript changes and the narrowest relevant Playwright test set after each significant change.
7. Run the full suite before handing off a framework change: `npm.cmd test`.
8. Investigate failures at their root cause. Never delete, skip, weaken, or rewrite coverage only to obtain a passing report.

If a new implementation would change one of these standards, explain the reason and impact before making that change.

## 3. Page Object Model Standards

### Required design

- Use one Page Object class per application page or distinct UI component.
- Keep page-specific locators in that class and define each locator once.
- Keep page-specific actions in that class. Tests must call semantic methods such as `search`, `addToCart`, `proceedToCheckout`, or `fillForm`, not manipulate selectors directly.
- Extend [`BasePage`](../tests/ui/pages/BasePage.ts) when a page shares common navigation actions such as cart, logout, or account deletion.
- Use `Locator` properties for stable elements and methods for parameterized locators such as `row(productName)` or `productCard(name)`.
- Require data-dependent identifiers as method arguments. Do not hide a product ID, user value, search term, or other test input in a Page Object default.
- Use accessible locators (`getByRole`, `getByText`, `getByPlaceholder`) where reliable; use CSS/data attributes where the application requires them.
- Do not duplicate a locator in a test, helper, or second Page Object.

### Page Object example

```ts
export class ProductsPage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page, actions: UiActions) {
    super(page, actions);
    this.searchInput = page.getByPlaceholder('Search Product');
    this.searchButton = page.locator('#submit_search');
  }

  async search(query: string): Promise<void> {
    await this.actions.fill(this.searchInput, query);
    await this.actions.click(this.searchButton);
  }
}
```

The selector is declared once, and the test supplies the query from JSON:

```ts
const { products } = pages;
await products.goto();
await products.search(testData.search.existing);
await expect(products.searchedProductsHeading).toBeVisible();
```

## 4. Centralized Page Object Initialization

- All UI tests must import `test` and `expect` from [`tests/ui/fixtures.ts`](../tests/ui/fixtures.ts), unless a deliberate framework exception is documented.
- Obtain Page Objects through `({ pages })` and destructure only the objects needed by the test.
- Do not write `new HomePage(...)`, `new ProductsPage(...)`, or similar constructors in test scripts or workflow helpers.
- Do not create a second object for a Page Object already available in `pages`.
- `createPageObjects` in [`PageObjects.ts`](../tests/ui/PageObjects.ts) is the only normal construction point for UI Page Objects.
- The fixture-provided instances share the same Playwright `Page` and `UiActions` object for the test, avoiding inconsistent state and duplicate construction.

Correct:

```ts
test('searches for an existing product', async ({ pages }) => {
  const { products } = pages;
  await products.goto();
  await products.search(testData.search.existing);
});
```

Incorrect:

```ts
test('searches for an existing product', async ({ page }) => {
  const products = new ProductsPage(page, new UiActions(page));
});
```

## 5. Playwright Wrapper and Interaction Standards

[`UiActions.ts`](../tests/ui/UiActions.ts) centralizes the common low-level operations currently used by Page Objects:

- `goto`
- `click`
- `fill`
- `check`
- `select`
- `press`
- `waitFor`

Rules:

- Use `UiActions` from the Page Object constructor for common interactions.
- Do not repeat raw `locator.click()`, `locator.fill()`, `page.goto()`, or equivalent calls throughout test scripts.
- Add a wrapper only when it removes a repeated interaction pattern and keeps the underlying Playwright behavior clear.
- Do not create wrappers that merely rename every possible Playwright method or hide useful failure information.
- Keep semantic workflows in Page Objects and multi-page business flows in [`helpers.ts`](../tests/ui/helpers.ts).
- Tests should retain direct Playwright `expect` assertions at the test level when the assertion expresses scenario intent. Do not move every assertion into an opaque abstraction; create assertion helpers only for genuinely repeated, domain-level checks.
- If a wrapper needs special behavior, type its arguments and return `Promise<void>` or an appropriate explicit type.

## 6. Test Data Management

All reusable business/test input belongs in [`tests/data/test-data.json`](../tests/data/test-data.json), not in test scripts or Page Objects. Current data groups include:

- site title;
- account defaults and registration details;
- named user profiles and email prefixes;
- product IDs, names, prices, quantities, categories, and availability;
- existing and unmatched search terms;
- fictional payment values;
- contact form values;
- negative credentials;
- order comments.

Rules:

- Import JSON with `resolveJsonModule` support and reference values through `testData`.
- Reuse an existing entry before adding a new one.
- Keep data grouped by domain and use descriptive property names.
- Generate truly unique runtime values, such as email addresses, in a helper while keeping the prefix and other reusable values in JSON.
- Never place usernames, passwords, email addresses, product IDs, search keywords, prices, payment values, comments, or expected business values directly in a test.
- Do not put business test data in Page Object defaults. Page Objects may contain selectors and stable UI semantics; data-dependent methods must receive their values as arguments.
- Do not place test data in helper fallbacks unless the fallback is a documented generic mechanism and does not replace the canonical JSON entry.

Example:

```ts
import testData from '../data/test-data.json';

await products.search(testData.search.existing);
await details.goto(testData.products.blueTop.id);
await payment.pay(
  testData.payment.name,
  testData.payment.cardNumber,
  testData.payment.cvc,
  testData.payment.expiryMonth,
  testData.payment.expiryYear,
);
```

## 7. Helpers and DRY Standards

Use [`helpers.ts`](../tests/ui/helpers.ts) for reusable workflows that span multiple Page Objects, including:

- `createTestUser`
- `getAccountDetails`
- `registerUser`
- `loginUser`
- `logoutUser`
- `addProduct`
- `openCart`

When adding a workflow:

- First check whether an existing helper or Page Object method already performs it.
- Keep the helper parameterized with `PageObjects` and typed domain values.
- Do not copy a test’s sequence into another test; extract the stable reusable behavior.
- Keep scenario-specific steps and assertions in the test so the test still explains what it verifies.
- Avoid helper methods with hidden navigation, hidden data, or surprising side effects unless the method name and documentation make that behavior clear.
- Prefer one source of truth for locators, workflow logic, and data.

## 8. Test Script Standards

Test scripts should primarily contain:

1. a meaningful test name;
2. fixture-provided Page Objects;
3. test data references;
4. business-level steps, usually grouped with `test.step` for longer scenarios;
5. assertions that describe the expected behavior.

Maintain existing test cases, assertions, negative tests, known-defect tests, and RCA tests. A test marked as an expected failure must remain meaningful and must not be changed merely to make it pass.

Use stable, descriptive names that identify the business behavior and expected result. Keep comments limited to non-obvious reasoning, known application defects, or intentional test behavior.

Follow the repository’s scenario organization when applicable: the ordered UI catalog uses `M01`–`M17` and `M19`–`M21`, `M18` is API coverage, Exercise C is the full purchase journey, and `rca-injected-*` files are controlled RCA scenarios. Preserve the existing filename and test-name convention when adding a scenario to one of these groups.

## 9. TypeScript and Playwright Practices

- Maintain strict TypeScript compatibility with [`tsconfig.json`](../tsconfig.json).
- Prefer explicit domain types such as `TestUser`, `AccountDetails`, `PageObjects`, and typed fixture definitions.
- Avoid `any`; use interfaces, type aliases, generics, or safe narrowing instead.
- Use `async/await` consistently for Playwright operations.
- Return explicit `Promise` types from reusable methods.
- Prefer stable locators and Playwright auto-waiting over arbitrary sleeps.
- Use the configured `baseURL`; Page Objects should navigate with relative paths through `UiActions.goto`.
- Keep UI and API concerns separate. API tests may use Playwright's `request` fixture directly because they validate HTTP responses rather than page interactions.
- API tests should validate the HTTP status, the API response code, collection shape, and representative field types or required fields. Do not introduce UI Page Objects into API tests.
- Preserve the configured single-worker execution, retries, timeouts, trace behavior, screenshots, videos, and HTML reporting unless there is a documented reason to change them.

## 10. Validation and Evidence

Run the smallest relevant checks while iterating, then validate the complete framework change:

```powershell
npm.cmd run build
npm.cmd test
npx.cmd playwright test --config=playwright.exercise-d.config.ts
```

Useful focused commands from [`package.json`](../package.json) include:

```powershell
npm.cmd run test:ci
npm.cmd run test:all
npm.cmd run test:api
npm.cmd run test:failures
npm.cmd run test:headed
```

Validation requirements:

- Resolve TypeScript errors before handoff.
- Run affected tests after each significant change.
- Run the full suite before declaring a refactor complete.
- The main `npm.cmd test` command discovers `tests/ui/` and `tests/api/`; run the separate Exercise D command above when Exercise D files are affected.
- Investigate flaky or failed tests and distinguish framework regressions from external application instability.
- Do not remove test coverage, assertions, or failure diagnostics to improve the result.
- Preserve configured screenshots, videos, traces, and HTML reports. The shared fixture also captures navigation checkpoints and masks sensitive fields in screenshots.
- Report the exact commands and outcomes, including expected failures or environmental limitations.

### GitHub Actions execution model

- [`Playwright CI`](../.github/workflows/playwright.yml) runs the deterministic TypeScript build on every push and pull request.
- [`Playwright live-site tests`](../.github/workflows/playwright-live.yml) runs the live AutomationExercise smoke suite manually or on the weekly schedule.
- Keep live-site failures visible with their reports and traces; do not convert them into skipped tests or suppress their assertions.
- Treat Cloudflare challenges, DNS failures, queue-full pages, and other public-site outages as external-environment failures. Diagnose them from the retained artifacts before changing test logic.

## 11. Change Checklist

Before finalizing automation work, confirm:

- [ ] Existing Page Objects and methods were searched and reused.
- [ ] No Page Object was instantiated in a test script or helper.
- [ ] New locators live in the correct Page Object and are not duplicated.
- [ ] Common interactions use `UiActions` through Page Objects.
- [ ] Multi-page workflows use or extend shared helpers where appropriate.
- [ ] Test inputs and expected business values are in JSON.
- [ ] Test scripts remain readable and contain scenario intent and assertions.
- [ ] TypeScript types are explicit and no unnecessary `any` was introduced.
- [ ] Existing tests, assertions, RCA scenarios, and coverage were preserved.
- [ ] `npm.cmd run build` passed.
- [ ] Relevant tests and the full Playwright suite passed or have documented root-cause limitations.
- [ ] No unrelated framework or application files were modified.

## 12. Project Operational Conventions

### Environment setup

- Use Node.js 18 or newer.
- Install dependencies with `npm.cmd ci` and install the required browser with `npx.cmd playwright install chromium`.
- In PowerShell environments where `npm.ps1` execution is disabled, use `npm.cmd` consistently.
- The configured browser project is Chromium. Do not add another browser project or change the base URL without an explicit requirement and validation plan.

### Public-site execution constraints

The suite targets the public practice site `https://automationexercise.com/`. It can return queue-full or blank responses under load. Preserve the existing protections in [`playwright.config.ts`](../playwright.config.ts):

- `fullyParallel: false`;
- `workers: 1`;
- configured navigation/action timeouts;
- local retries and CI retries;
- the existing failure-artifact settings.

Treat a queue-full or blank-page failure as an environment signal first. Inspect the trace, screenshot, and error context, then rerun the affected test in isolation before changing framework code. Do not hide recurring application or environment failures by weakening assertions.

### Synthetic account safety

- Generate unique synthetic email addresses for account-creation scenarios; never reuse a fixed email that can collide with a previous run.
- Keep fictional credentials and payment values in [`tests/data/test-data.json`](../tests/data/test-data.json).
- Delete a synthetic account at the end of a journey when the scenario owns the account lifecycle and deletion is part of the intended flow, as demonstrated by Exercise C.
- Do not use real credentials, payment data, or personal data in source, JSON, screenshots, videos, traces, or reports.
- Preserve the fixture’s sensitive-field masking when changing screenshots or artifact handling.

### Known regression and controlled RCA tests

- M20 intentionally records the known product-search Enter-key defect. Keep its expected behavior and regression signal visible; do not weaken the assertion to make the test pass.
- The `rca-injected-*.spec.ts` tests intentionally use `test.fail()` to preserve controlled failure demonstrations. Run them with `npm.cmd run test:failures` and do not convert them into ordinary passing tests unless the RCA purpose is explicitly changed.
- Exercise D has its own configuration. Run it with `npx.cmd playwright test --config=playwright.exercise-d.config.ts`; do not assume `npm.cmd test` discovers `tests/exercise-d/`.

### Failure evidence and reports

- The main Playwright run writes the HTML report to `playwright-report/` and failure output to `test-results/`.
- The shared UI fixture additionally writes checkpoint screenshots to `screenshots/` and videos to `videos/`.
- Open the latest report with `npx.cmd playwright show-report`.
- Open a retained trace with `npx.cmd playwright show-trace test-results/<failed-test>/trace.zip`.
- When diagnosing a failure, use artifacts and the actual error context to distinguish locator errors, assertion mismatches, application defects, and public-site instability. Record the root cause rather than guessing.

### Coverage and command scope

- `npm.cmd run test:ci` is an intentionally selected smoke/CI subset covering representative UI, Exercise C, and API checks; it is not a replacement for `npm.cmd test`.
- `npm.cmd run test:all` runs the complete main UI/API catalog and the separate Exercise D configuration.
- `npm.cmd test` covers the main `tests/ui/` and `tests/api/` catalog under [`playwright.config.ts`](../playwright.config.ts).
- Run the Exercise D command separately when its files are changed.
- `npm.cmd run test:api` validates the optional products/brands API coverage and should be run when API contracts or API test utilities change.

This file is the authoritative project guideline for future automation development. When a request conflicts with it, identify the conflict and explain the required exception before implementing the change.
