# Exercise D — AI-assisted debugging

## Objective

On a separate branch (`exercise-d-ai-assisted-debugging`), intentionally break a
product-search locator and a cart-quantity assertion, run the Exercise D suite
to capture Playwright traces, screenshots, and error context, diagnose each
failure from observed evidence, correct both specs, compare evidence-based
diagnosis against AI guesses, and document prevention actions.

## Setup and branch context

- **Branch:** `exercise-d-ai-assisted-debugging` (pre-merge reference branch `exercise-d-injected-failures` also exists).
- **Config:** [`playwright.exercise-d.config.ts`](../playwright.exercise-d.config.ts) (`testDir: './tests/exercise-d'`, `outputDir: 'test-results/exercise-d/run'`, `trace: 'retain-on-failure'`, `screenshot: 'only-on-failure'`, `video: 'on'`).
- **Specs:**
  - [`tests/exercise-d/exercise-d1-locator.spec.ts`](../tests/exercise-d/exercise-d1-locator.spec.ts)
  - [`tests/exercise-d/exercise-d2-assertion.spec.ts`](../tests/exercise-d/exercise-d2-assertion.spec.ts)
- **Related Week 3 RCA specs:** [`tests/ui/rca-injected-product-search-cart-locator-failure.spec.ts`](../tests/ui/rca-injected-product-search-cart-locator-failure.spec.ts) and [`tests/ui/rca-injected-cart-quantity-assertion-failure.spec.ts`](../tests/ui/rca-injected-cart-quantity-assertion-failure.spec.ts) keep `test.fail()` active for live RCA demonstrations (`npm.cmd run test:failures`).

## Case 1 (D1) — Broken product-search locator

### Injected failure

Line 8 of `tests/exercise-d/exercise-d1-locator.spec.ts` targeted `#wrong_submit_search` instead of `#submit_search`:

```ts
await page.locator('#wrong_submit_search').click();
```

### Observed failure evidence

- **Command:** `npx.cmd playwright test --config=playwright.exercise-d.config.ts tests/exercise-d/exercise-d1-locator.spec.ts`
- **Result:** Failed in `18.1s` (`TimeoutError: locator.click: Timeout 15000ms exceeded. - waiting for locator('#wrong_submit_search')`).
- **Artifacts captured (under `test-results/exercise-d/run/exercise-d1-locator-Exerci-4950f-g-product-baseline-locator--chromium/`):** `test-failed-1.png`, `trace.zip`, `video.webm`, `error-context.md`.
- **Evidence inspection:**
  - `test-failed-1.png` shows `/products` loaded normally with `"Blue Top"` entered in the `"Search Product"` input and the magnifying-glass search button rendered beside it.
  - `error-context.md` confirms `- textbox "Search Product" [active] [ref=e40]: Blue Top` followed by `- button "" [ref=e41] [cursor=pointer]`, proving the page and search control loaded and only the `#wrong_submit_search` selector was invalid.

### Fix and verification

- **Fix applied:** Updated `tests/exercise-d/exercise-d1-locator.spec.ts` line 8 to `await page.locator('#submit_search').click();`.
- **Post-fix verification:** Passed in `3.4s` during the full Exercise D suite run (`npx.cmd playwright test --config=playwright.exercise-d.config.ts`).

## Case 2 (D2) — Incorrect cart quantity assertion

### Injected failure

Line 15 of `tests/exercise-d/exercise-d2-assertion.spec.ts` asserted `'5'` after adding a single default-quantity item from `/product_details/1`:

```ts
await expect(blueTop.locator('.cart_quantity button')).toHaveText('5');
```

### Observed failure evidence

- **Command:** `npx.cmd playwright test --config=playwright.exercise-d.config.ts tests/exercise-d/exercise-d2-assertion.spec.ts`
- **Result:** Failed in `9.1s` (`Expected: "5"`, `Received: "1"`, `14 × locator resolved to <button class="disabled">1</button>`).
- **Artifacts captured (under `test-results/exercise-d/run/exercise-d2-assertion-Exer-1f540-uantity-baseline-assertion--chromium/`):** `test-failed-1.png`, `trace.zip`, `video.webm`, `error-context.md`.
- **Evidence inspection:**
  - `test-failed-1.png` shows the Shopping Cart table with **Blue Top**, Price `Rs. 500`, Quantity `1`, and Total `Rs. 500`.
  - `error-context.md` shows `- button "1"`, confirming the application added quantity `1` as requested on `/product_details/1` and the test expectation `'5'` was wrong.

### Fix and verification

- **Fix applied:** Updated `tests/exercise-d/exercise-d2-assertion.spec.ts` line 15 to `await expect(blueTop.locator('.cart_quantity button')).toHaveText('1');`.
- **Post-fix verification (`npx.cmd playwright test --config=playwright.exercise-d.config.ts`):** Both D1 (`3.4s`) and D2 (`3.1s`) passed (`2 passed (7.2s)`).

## Evidence-based diagnosis vs AI guesses

| Failure | Plausible AI guess without artifacts | Actual cause proved by trace, screenshot, and error context | Decision |
|---|---|---|---|
| D1 (`#wrong_submit_search`) | Site `/products` failed to load, search was removed, or network timed out | Screenshot & DOM snapshot showed `"Blue Top"` already typed in `"Search Product"` and the search button present; only the test ID was wrong | Fixed selector to `#submit_search`; did not add artificial waits |
| D2 (quantity `'5'` vs `'1'`) | Cart failed to update quantity, or stale cart state existed | Cart screenshot & `<button class="disabled">1</button>` proved the app recorded `1` item (`Rs. 500` total) because `#quantity` was never set to `5` | Fixed assertion to `'1'`; did not alter cart application logic or weaken locator |

## Prevention actions

1. **Prefer accessible or stable attributes:** Use `getByRole`, `getByPlaceholder`, or `data-qa` attributes where available, and verify selectors against live DOM snapshots before merging.
2. **Isolate intentional failure demos:** Keep permanent RCA demos in `tests/ui/rca-injected-*.spec.ts` marked with `test.fail()`, and keep un-flagged Exercise D debugging specs in `tests/exercise-d/` under `playwright.exercise-d.config.ts` so unfinished debugging experiments cannot accidentally break `M07` or `npm test`.
3. **Require pre-push verification:** Run `npm.cmd run build` and `npm.cmd run test:ci` locally before pushing; never adjust an assertion (`'1'` vs `'5'`) without checking the rendered UI and business requirement first.
4. **Separate transient site load from test bugs:** Check `error-context.md` for `This website is under heavy load (queue full)` (`R6`) before changing test code on flaky runs.

## Exercise D activity time log (`+05:00`)

| Activity | Start time (`+05:00`) | End time (`+05:00`) | Duration | Result |
|---|---|---|---|---|
| 1. Run D1 broken locator & inspect screenshot/DOM snapshot | `2026-12-15 20:01:38` | `2026-12-15 20:02:41` | `~1m 03s` | Failed as expected (`18.1s`); `#wrong_submit_search` timeout confirmed |
| 2. Fix D1 locator & run D2 broken assertion (`'5'` vs `'1'`) | `2026-12-15 20:02:41` | `2026-12-15 20:03:02` | `21s` | D1 fixed to `#submit_search`; D2 failed (`9.1s`, expected `'5'`, got `'1'`) |
| 3. Inspect D2 artifacts, fix assertion, & run full Exercise D suite | `2026-12-15 20:03:02` | `2026-12-15 20:03:42` | `40s` | `2 passed (7.2s)` (`D1: 3.4s`, `D2: 3.1s`) |
| 4. Create `Exercise D` report & update Week 3 / Exercise E docs | `2026-12-15 20:03:42` | `2026-12-15 20:04:30` | `~48s` | Documented evidence, diagnosis comparison, prevention actions, and timestamps |
