# Week 3: final test summary

## Assignment status

| Assignment item | Result | Evidence |
|---|---|---|
| Create GitHub Actions pipeline | Complete | `.github/workflows/playwright.yml` |
| Investigate 2 injected failures (locator + assertion) | Complete | `docs/week 3 - failure RCA.md` |
| Optionally validate a products/brands API | Complete | `API_Test_Cases/api-products-brands.spec.ts` |
| Compare AI suggestions to evidence and present results | Complete | `docs/week 3 - AI usage log.md` |
| Feature, risk, and test traceability | Complete | `docs/week 3 - feature risk traceability.md` |
| Complete search-to-purchase journey | Complete | `Manual_Test_Cases/TC18-complete-purchase.spec.ts` |
| Learning reflection | Complete | `docs/week 3 - learning reflection.md` |
| Exercise D dedicated branch | Complete | `exercise-d-injected-failures` contains the injected-failure evidence before merge. |
| CI run link | Complete | [GitHub Actions run #1](https://github.com/hufsaanees/AutomationExercise-playwright/actions/runs/48106878678) — successful in 1m 22s. |

## Local validation results

| Command | Result | Notes |
|---|---|---|
| `npm.cmd run build` | Passed | TypeScript completed with no errors. |
| `npm.cmd run test:api` | Passed | 2 API tests passed. |
| `npm.cmd run test:failures` | Passed | 2 intentionally failing scenarios were reported as expected failures. |
| `npm.cmd run test:week2` | Passed in CI | Six required Week 2 flows completed successfully in GitHub Actions run #1. |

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
- Feature/risk traceability: `docs/week 3 - feature risk traceability.md`
- Learning reflection: `docs/week 3 - learning reflection.md`
- RCA records: `docs/week 3 - failure RCA.md`
- CI run: [GitHub Actions run #1](https://github.com/hufsaanees/AutomationExercise-playwright/actions/runs/48106878678)

## Final status

All Week 3 assignment items are complete. The only noted follow-up is the
non-blocking GitHub warning that action wrappers targeting Node.js 20 are being
forced to run on Node.js 24 by the hosted runner.

