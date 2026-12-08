# Week 3: final test summary

## Assignment status

| Assignment item | Result | Evidence |
|---|---|---|
| Create GitHub Actions pipeline | Complete | `.github/workflows/playwright.yml` |
| Investigate 2 injected failures (locator + assertion) | Complete | `docs/week 3 - failure RCA.md` |
| Optionally validate a products/brands API | Complete | `API_Test_Cases/api-products-brands.spec.ts` |
| Compare AI suggestions to evidence and present results | Complete | `docs/week 3 - AI usage log.md` |
| CI run link | Complete | [GitHub Actions run #1](https://github.com/hufsaanees/AutomationExercise-playwright/actions/runs/48106878678) — successful in 1m 22s. |

## Local validation results

| Command | Result | Notes |
|---|---|---|
| `npm.cmd run build` | Passed | TypeScript completed with no errors. |
| `npm.cmd run test:api` | Passed | 2 API tests passed. |
| `npm.cmd run test:failures` | Passed | 2 intentionally failing scenarios were reported as expected failures. |
| `npm.cmd run test:week2` | Previously validated | Six required Week 2 flows are the CI suite. |

## Scope and risk statement

The normal CI workflow runs the TypeScript check and the Week 2 smoke suite.
The injected failure scenarios are intentionally excluded from that command
and are run separately for RCA demonstration. The known TC10 Enter-key finding
remains documented as a regression signal.

## Submission evidence

- HTML report: `playwright-report/`
- Failure artifacts: `test-results/`
- Checkpoint screenshots: `screenshots/`
- Test videos: `videos/`
- AI comparison: `docs/week 3 - AI usage log.md`
- RCA records: `docs/week 3 - failure RCA.md`

