# Week 3: 10-min live demonstration

| Time | Demonstration | Evidence to show |
|---|---|---|
| 0:00-1:00 | Introduce the Week 3 objective and repository layout. | This summary and `README.md`. |
| 1:00-2:30 | Show the GitHub Actions workflow structure. | `.github/workflows/playwright.yml`. |
| 2:30-4:00 | Run the API validation. | `npm.cmd run test:api`; show the 2 passing tests. |
| 4:00-6:00 | Run the two controlled failure scenarios. | `npm.cmd run test:failures`; show expected failures and `test-results/`. |
| 6:00-7:30 | Explain both root causes. | `docs/week 3 - failure RCA.md`. |
| 7:30-9:00 | Compare AI suggestions with implementation evidence. | `docs/week 3 - AI usage log.md`. |
| 9:00-10:00 | Close with coverage, known risk, and CI handoff. | `docs/week 3 - final test summary.md`; add the remote CI URL after workflow execution. |

## Presenter commands

```powershell
npm.cmd run build
npm.cmd run test:api
npm.cmd run test:failures
npx.cmd playwright show-report
```

## Talking points

- The two failures are intentionally injected and are not product defects.
- `test.fail()` preserves the failure signal while keeping the normal CI suite
  meaningful.
- Evidence from test output and artifacts determines whether an AI suggestion
  is accepted.
- The CI run link is the only remaining submission field requiring a remote
  GitHub Actions execution.

