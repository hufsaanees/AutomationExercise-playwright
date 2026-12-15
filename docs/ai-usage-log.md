# AI interaction log

## Scope and evidence rules

This log covers the AI-assisted work for Exercises A, B, and C, plus the related failure-investigation and reporting workflows shown in Task 7. Historical entries are backfilled from repository artifacts and the available conversation context. Unless stated otherwise, prompt summaries and AI-suggestion summaries are retrospective paraphrases, not verbatim prompts or outputs. Exact dates and elapsed authoring time were not preserved for the Week 1 and Week 3 work; those values are marked unknown rather than estimated from file timestamps.

AI suggestions are recorded as suggestions, not QA evidence. Validation and final decisions below point to observed behavior, executed tests, saved artifacts, or explicitly identified gaps. Raw AI output is not presented as verified test evidence.

## Task 7 workflow coverage map

Coverage describes how well the current project artifacts demonstrate each workflow. It is separate from whether an original AI transcript was retained.

| Required workflow | Current evidence | Coverage | Reusable prompt starter |
|---|---|---|---|
| Requirements analyst | [Exercise A analysis](<./Exercise A — AI-assisted test analysis.md>), [risk register](./risk-register.md) | **Partial** — journeys, risks, traceability, and evidence categories are documented; the analysis itself says many behavior assumptions still require live validation. | Map registration, login, product discovery, cart, and checkout risks. Separate live-confirmed behavior, published expectations, and hypotheses; produce testable acceptance criteria. |
| Test designer | [M01–M21 feature map](./feature-map.md), [UI/API tests](../tests/) and [Exercise B findings](<./Exercise B — Manual exploratory testing.md>) | **Partial** — negative scenarios exist for duplicate signup, invalid login, unmatched search, required fields, and empty-cart checkout. Exact minimum/maximum cart-quantity boundaries were not established. | Generate negative and boundary scenarios for signup, login, search, and cart quantity. Identify which expectations need a live-site check. |
| Playwright mentor | [Exercise C spec](../tests/ui/Exercise%20C%20-%20Playwright%20journey.spec.ts), [Exercise C result and evidence](<./Exercise C — First Playwright journey.md>) | **Partial** — a complete journey with checkpoints was implemented and passed headed Chromium; a separate manual-QA explanation of locator/assertion choices is not recorded. | Explain this Playwright signup/search/cart test to a manual QA engineer. Improve selectors and assertions without assuming application state. |
| Failure investigator | [Week 3 RCA records](./week%203%20-%20failure%20RCA.md), [Exercise D debugging report](<./Exercise D — AI-assisted debugging.md>), and the injected-failure / Exercise D specs | **Covered as an artifact** — both Week 3 RCA scenarios and Exercise D (`D1` locator + `D2` assertion) have captured failure traces/screenshots, evidence-based root causes, fixes, post-fix verification (`2 passed (7.2s)`), and prevention actions. | Given a failure trace, screenshot, and error, rank plausible causes, identify missing evidence, and propose verification steps before a code fix. |
| Quality reporter | [Exercise B report](<./Exercise B — Manual exploratory testing.md>), [Exercise C report](<./Exercise C — First Playwright journey.md>), [Exercise E report](<./Exercise E — CI and management reporting.md>), [final test summary](./week%203%20-%20final%20test%20summary.md), and [live-demo notes](./week%203%20-%20live%20demonstration.md) | **Covered as an artifact** — [Exercise E — CI and management reporting.md](<./Exercise E — CI and management reporting.md>) and [week 3 - final test summary.md](./week%203%20-%20final%20test%20summary.md) consolidate latest suite coverage, local execution results, activity timestamps, known limitations, failure classifications, and human review decisions. | Summarize only observed test-run evidence: coverage, failures, confidence, limitations, and follow-ups. Do not infer results. |

**Coverage count:** 2 of 5 workflows are fully represented by corresponding artifacts (`Failure investigator` and `Quality reporter`); 3 of 5 are partial. All 5 are mapped here. Historic prompt and time details remain unavailable for earlier backfilled entries where noted.

## Backfilled activity records

### Mandatory suite mapping and CI reporting

- **Date:** Week 2/3 work; exact date not recorded.
- **Objective:** Map the mandatory scenario catalog to executable Playwright specs and preserve evidence from CI runs.
- **Prompt summary:** Retrospectively summarized from the former AI-log note and repository artifacts; not verbatim. The prior note records mapping the M01–M18 catalog to existing implementations, preserving existing test files, and adding ordered UI/API specs.
- **Input evidence:** Assignment scenario catalog; repository test implementations; [feature map](./feature-map.md); [Playwright workflow](../.github/workflows/playwright.yml); `package.json`; [Week 3 demo notes](<./week 3 - live demonstration.md>).
- **AI suggestion:** Maintain an ordered scenario-to-spec map, reuse existing implementations where applicable, and run a repeatable CI subset with build checks and uploaded reports/results.
- **Validation performed:** Cross-checked the feature map against test files and workflow configuration. The demo notes record a successful CI run in 1m 22s. The configured CI suite is a selected Week 2 subset, not evidence that every M01–M21 scenario ran in CI.
- **Accepted/rejected decision:** Accepted the traceability and CI artifact approach. The earlier log statement is preserved here; later M19–M21 coverage is represented in the current feature map, but its original AI prompt history is unavailable.
- **Approximate time spent:** Not recorded in the source materials.
### Exercise A — Requirements analysis

- **Date:** Week 1; exact date not recorded.
- **Objective:** Map the five in-scope customer journeys, identify risks, create requirement-to-test traceability, and distinguish verified behavior from published expectations and hypotheses.
- **Prompt summary:** Retrospectively reconstructed from the analysis deliverable; not a verbatim prompt.
- **Input evidence:** Assignment brief; Automation Exercise live site and published UI/API catalogs referenced by the analysis; repository planning and test-case documents.
- **AI suggestion:** Document registration, login/logout, product discovery, cart, and checkout flows; rank risks; map 21 candidate scenarios to requirements; label evidence as live-confirmed, published, or hypothesis.
- **Validation performed:** Reviewed the analysis and matrix against the repository. The document records initial live checks of navigation, home-page product content, and catalog availability, while explicitly leaving many detailed behaviors for later validation.
- **Accepted/rejected decision:** Accepted the maps, risk ranking, and uncertainty labels. Do not treat unvalidated behavior as confirmed; the “every assumption” live-check expectation remains a gap.
- **Approximate time spent:** Not recorded in the source materials.

### Exercise A/B — Test design and manual test coverage

- **Date:** Week 1; exact date not recorded.
- **Objective:** Turn the analysis into test ideas and manual exploratory charters for product/cart behavior and registration/checkout validation.
- **Prompt summary:** Retrospectively reconstructed from the assignment and resulting files; not verbatim.
- **Input evidence:** Assignment scenarios; [Exercise A analysis](<./Exercise A — AI-assisted test analysis.md>); [test cases](./test-cases.md); [Exercise B report](<./Exercise B — Manual exploratory testing.md>); [feature map](./feature-map.md).
- **AI suggestion:** Cover positive and negative paths, including duplicate registration, invalid login, unmatched search, required registration fields, cart changes/persistence, empty-cart checkout, and payment validation. Separate observations from confirmed defects.
- **Validation performed:** Confirmed that the mapped M01–M21 scenarios and manual report include the listed negative cases. Exercise B records 19 PASS and 1 FAIL (M20), 15 findings, two charters, and limitations. Its report says each charter had a 30-minute target but exact elapsed time was not recorded; it also says min/max cart quantity boundaries were not established.
- **Accepted/rejected decision:** Accepted the recorded case outcomes and kept M20 as a failure/regression signal. Kept un-reproduced findings such as invalid payment formats as hypotheses/observations, not confirmed defects. Boundary coverage remains incomplete.
- **Approximate time spent:** Assignment target was about 30 minutes per charter; actual time is not recorded and cannot be verified from available evidence.

### Exercise B — Manual exploratory execution and reporting

- **Date:** Week 1; exact date not recorded.
- **Objective:** Explore product discovery/cart persistence and registration/checkout/validation, recording observations rather than assumed defects.
- **Prompt summary:** Retrospectively reconstructed from the two charter descriptions and the supplied Week 1 testing summary; original AI interaction is unavailable.
- **Input evidence:** [Exercise B report](<./Exercise B — Manual exploratory testing.md>), its exploratory screenshots, supporting `videos/` artifacts, and the Week 1 summary.
- **AI suggestion:** Use separate charters, capture visible user behavior, classify findings, preserve failures, and list evidence limitations and follow-ups.
- **Validation performed:** Checked the report’s counts, M20 outcome, findings register, screenshot/video references, and explicit limitations. The report notes that some findings (including Enter-key behavior and invalid payment formats) are not directly demonstrated by saved screenshots.
- **Accepted/rejected decision:** Accepted documented PASS/FAIL outcomes as transcribed from the supplied summary; did not upgrade unverified observations to confirmed defects. Session dates, exact times, browser/OS, and actual charter durations remain unknown.
- **Approximate time spent:** Actual manual duration not recorded; 30 minutes per charter was the target, not verified elapsed time.

### Exercise C — Playwright journey design, implementation, and run

- **Date:** 2026-12-10 (headed-run artifact timestamp).
- **Objective:** Add and run one complete Exercise C journey as a new standalone test, without modifying existing test scripts.
- **Prompt summary:** Create a synthetic-account purchase journey; following clarification, save it as `Exercise C - Playwright journey.spec.ts`, show it in headed Chromium, and retain screenshots, a reference video, and results in the existing project locations.
- **Input evidence:** Assignment’s Exercise C brief; existing Playwright config, fixtures, helpers, and M15 purchase flow; user-provided exercise reference image; existing screenshot/video conventions.
- **AI suggestion:** Register a unique synthetic user, search and inspect Blue Top, add it to cart, check quantity/price, verify checkout address/order summary, submit fictional payment values, verify confirmation, and delete the account. Use explicit UI checkpoints and robust modal/cart waits.
- **Validation performed:** Initial locator/cart timing issues were corrected in the new spec. The final focused run passed in headless mode; the requested headed Chromium run passed **1 test in 28.7 seconds**. The run produced 14 screenshots and a reference video. Results/evidence are documented in [Exercise C](<./Exercise C — First Playwright journey.md>), with files in [screenshots/](../screenshots/) and [videos/](../videos/).
- **Accepted/rejected decision:** Accepted the standalone spec and evidence workflow. Existing test scripts were left untouched. Fictional payment data and a synthetic account were used; the journey deletes the account after order confirmation.
- **Approximate time spent:** Test runtime is recorded as 28.7 seconds. Total authoring/debugging time was not tracked.

### Week 3 — Failure investigator workflow

- **Date:** Week 3; exact date not recorded.
- **Objective:** Diagnose two intentionally injected Playwright failures and distinguish test defects from application defects.
- **Prompt summary:** Retrospectively summarized from the Task 7 failure-investigator starter and the RCA artifacts; original prompt/response is unavailable.
- **Input evidence:** The locator-failure and incorrect-cart-quantity specs, Playwright failure artifacts referenced in the [RCA document](./week%203%20-%20failure%20RCA.md), and the recorded error symptoms.
- **AI suggestion:** Check the failing locator/assertion against implementation and observed UI state, state the root cause, identify evidence, and propose targeted remediation.
- **Validation performed:** RCA-01 traces the failure to `#submit_search_broken` versus `#submit_search`; RCA-02 traces it to an intentionally incorrect expected quantity of 999. Both are explicitly classified as injected test failures, not product defects.
- **Accepted/rejected decision:** Accepted the two evidence-based RCA conclusions and remediation directions; no application defect was claimed.
- **Approximate time spent:** Not recorded in the source materials.

### Task 7 — Quality reporting and log backfill

- **Date:** 2026-12-10.
- **Objective:** Maintain the required AI interaction log and map the five Task 7 workflows to evidence across the exercises.
- **Prompt summary:** Record date, objective, prompt summary, input evidence, AI suggestion, validation, accepted/rejected decision, and approximate time; include the Task 7 workflow map and count.
- **Input evidence:** User-provided Task 7 image; current A/B/C documents, test specs, screenshots/video references, Week 3 RCA and demo notes, and this conversation.
- **AI suggestion:** Backfill only supportable summaries, mark missing historical details plainly, distinguish AI suggestions from verified QA evidence, and identify coverage gaps.
- **Validation performed:** Cross-checked each workflow against the listed files and compared coverage counts to the five Task 7 workflow rows.
- **Accepted/rejected decision:** Applied as a retrospective log with provenance caveats. The user has not yet reviewed the resulting coverage assessment.
- **Approximate time spent:** About 10 minutes for this backfill (rough estimate; no timer was used).

### Week 3 & Exercise E — Alignment with latest test scripts and management report

- **Date:** 2026-12-15.
- **Objective:** Update completed Week 3 tasks and complete Exercise E using the latest `tests/ui/`, `tests/api/`, and `Exercise C` scripts.
- **Prompt summary:** Review completed tasks from Sections 4 and 6, complete Week 3 tasks with Exercise E, and modify completed Week 3 artifacts to use the latest test scripts.
- **Input evidence:** `package.json`, `.github/workflows/playwright.yml`, `playwright.config.ts`, `tests/ui/M01–M21`, `tests/ui/Exercise C - Playwright journey.spec.ts`, `tests/ui/rca-injected-*.spec.ts`, `tests/api/M18-products-list-api.spec.ts`, `docs/week 3 - failure RCA.md`, `docs/week 3 - live demonstration.md`, and live test outputs.
- **AI suggestion:** Fix `#wrong_submit_search` in `M07`, fix the `test:failures` pattern in `package.json` (glob didn't match Playwright regex CLI args), combine `test:week2` + `Exercise C` + `M18` API into `test:ci` so `playwright-report/` is not overwritten, upload `test-results/` on failure in GitHub Actions, restore `docs/week 3 - final test summary.md` as the Exercise E management report, and correct stale RCA-01 symptom text.
- **Validation performed:** Ran `npm.cmd run build` (passed), `npm.cmd run test:api` (2 passed in 3.7s), `npm.cmd run test:failures` (2 passed as expected failures in 17.4s), `npm.cmd run test:ci` (7 passed, 2 flaky due to site queue-full/blank response on retry #1, total 1.4m), `npm.cmd test` (all 25 tests: 24 passed, 1 failed on `M10` due to `R6` queue-full in 3.5m), focused `M10` re-run (1 passed in 4.4s), Exercise D (`2 passed (7.2s)`), and GitHub Actions CI run `#6` on `main` (`https://github.com/hufsaanees/AutomationExercise-playwright/actions/runs/49572919546`, succeeded in `1m 41s`, `playwright-report` `6.09 MB`).
- **Accepted/rejected decision:** Accepted all updates and recorded observed limitations and transient queue-full flakes explicitly. Completed Exercise D (`2026-12-15 20:01:38 +05:00` to `2026-12-15 20:04:30 +05:00`), merged PR #1 (`#5`, `2m 33s`), verified `main` push CI run `#6` (`1m 41s`), and recorded the live CI run link across all Week 3 / Exercise E docs.
- **Start / end time:** `2026-12-15 19:39:35 +05:00` to `2026-12-15 20:19:00 +05:00` (detailed per-activity timestamps recorded in [Exercise E — CI and management reporting.md](<./Exercise E — CI and management reporting.md>) and [Exercise D — AI-assisted debugging.md](<./Exercise D — AI-assisted debugging.md>)).
- **Approximate time spent:** ~39 minutes across session turns including GitHub PR/CI run verification (observed from session start and command/file timestamps).

## Ongoing entry template

For future AI-assisted activities, add one record with these fields while the prompt and validation context are available. Record a rough time estimate at completion; if unknown, write `not recorded` instead of reconstructing it later.

- **Date:**
- **Objective:**
- **Prompt summary:**
- **Input evidence:**
- **AI suggestion:**
- **Validation performed:**
- **Accepted/rejected decision:**
- **Approximate time spent:**

