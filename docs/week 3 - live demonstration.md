# Week 3: 10-min live demonstration

| Time | Demonstration | Evidence to show |
|---|---|---|
| 0:00-1:00 | Introduce the Week 3 objective and repository layout. | This summary and `README.md`. |
| 1:00-2:30 | Show the GitHub Actions workflow structure. | `.github/workflows/playwright.yml` (`npm run build` + `npm run test:ci`). |
| 2:30-4:00 | Run the CI suite or API validation. | `npm.cmd run test:ci` (9 tests: UI + Exercise C + API) or `npm.cmd run test:api` (2 passing API tests). |
| 4:00-6:00 | Run the two controlled failure scenarios. | `npm.cmd run test:failures`; show expected failures on `tests/ui/rca-injected-*.spec.ts` and `test-results/`. |
| 6:00-7:30 | Explain both root causes. | `docs/week 3 - failure RCA.md`. |
| 7:30-9:00 | Compare AI suggestions with implementation evidence. | `docs/ai-usage-log.md`. |
| 9:00-10:00 | Close with coverage, known risk, and CI handoff. | `docs/week 3 - final test summary.md`, `docs/Exercise E — CI and management reporting.md`, and [GitHub Actions run #6 (`main`)](https://github.com/hufsaanees/AutomationExercise-playwright/actions/runs/49572919546). |

## Presenter commands

```powershell
npm.cmd run build
npm.cmd run test:ci
npm.cmd run test:api
npm.cmd run test:failures
npx.cmd playwright show-report
```

## Talking points

- The two failures are intentionally injected in `tests/ui/rca-injected-*.spec.ts`
  and are not product defects.
- `test.fail()` preserves the failure signal while keeping the normal CI suite
  meaningful.
- Evidence from test output and artifacts determines whether an AI suggestion
  is accepted.
- `npm.cmd run test:ci` combines registration, login, search, product details,
  cart, checkout, full Exercise C journey, and `M18` products/brands API checks
  into a single HTML report (`playwright-report/`).
- Remote CI run `#6` ([actions/runs/49572919546](https://github.com/hufsaanees/AutomationExercise-playwright/actions/runs/49572919546)) on `main` succeeded in `1m 41s` on the updated `test:ci` suite and uploaded the `playwright-report` (`6.09 MB`) artifact.
- GitHub displays a non-blocking Node.js 20 deprecation notice for v4 action wrappers; it did not affect the passing run.

## Completion checklist

- [x] GitHub Actions workflow published and executed.
- [x] Products and Brands API validation demonstrated.
- [x] Locator and assertion failures demonstrated as expected failures.
- [x] Two RCA records explained and linked.
- [x] AI suggestions compared with implementation evidence.
- [x] Final summary and CI run link recorded.


