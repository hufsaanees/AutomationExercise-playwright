# Daily test case automation

The `Daily Playwright live-site tests` workflow runs the repository-safe Playwright UI/API suite on weekdays at **08:00 Asia/Karachi** (`03:00 UTC`, cron `0 3 * * 1-5`) and can also be started with `workflow_dispatch`.

## Tracking and reports

- [`tests/data/test-case-tracking.json`](../tests/data/test-case-tracking.json) is the source of truth for official Automation Exercise Test Cases 1–26. It records mappings, status, execution status, duration, and failure details.
- `npm.cmd run report:daily` consumes Playwright's JSON result file, updates matching `TC##` records, and creates `stakeholder-report.html`.
- The workflow always uploads the standard Playwright HTML report, the stakeholder report, and retained failure evidence (`test-results/`, `screenshots/`, and `videos/`).
- Before running the suite, the workflow uses `scripts/automate-next-test-cases.cjs` to generate one new Playwright spec per selected pending case. Generated code is restricted to test-related paths, compiled, tested, and pushed to `main` only when the full suite passes. A failed generation, build, or test run produces reports but does not push code.

Test Cases 22 and 23 are the two newly automated cases. Other official cases remain `Pending` only where no existing spec or newly added spec provides the required behavior; partial overlap is not counted as full coverage (for example, M14 checks checkout headings, while TC23 asserts the actual address values).

## Email setup

## Coding-agent setup

Add an encrypted repository secret named `OPENAI_API_KEY` before the next
scheduled run. The workflow uses it only during code generation and never
writes it to the repository. An optional repository variable named
`OPENAI_MODEL` can select the model; it defaults to `gpt-4o-mini`. Without the
secret, the workflow remains safe: it reports the configuration error and does
not generate or push files.

Email is deliberately disabled until repository settings provide all of these encrypted GitHub Actions secrets:

- `SMTP_SERVER` — SMTP host
- `SMTP_PORT` — optional; defaults to `587`
- `SMTP_USERNAME`
- `SMTP_PASSWORD`
- `SMTP_FROM` — approved sender address

The default recipients are `hufsaanees@gmail.com,hufsa.anees@contour-software.com`. Set the repository variable `DAILY_REPORT_RECIPIENTS` to override them. No credentials or personal secrets are stored in this repository. The email includes the summary report as an attachment and a link to the workflow run where the HTML report and evidence artifacts can be downloaded.

To stop sending, open the repository's **Actions → Daily Playwright live-site tests** workflow page, use the three-dot menu, and choose **Disable workflow**. This is the GitHub-provided control; the workflow does not fabricate a public unsubscribe endpoint. To stop only email while retaining test execution, remove or blank the SMTP secrets (the workflow will log that email was not sent) or set the recipient variable to the approved recipient set.
