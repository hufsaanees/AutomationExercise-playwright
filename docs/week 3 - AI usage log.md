# Week 3: AI usage log

This log records how AI suggestions were used, what evidence was checked, and
which suggestions were accepted, changed, or rejected. AI suggestions were
treated as hypotheses; the Playwright implementation, test output, and stored
artifacts were the source of truth.

## Session metadata

- **Task:** Week 3: AI QA workflow operator
- **Evidence period:** 2026-12-01 to 2026-12-08
- **Repository:** `hufsaanees/AutomationExercise-playwright`
- **Review rule:** no suggestion was accepted without a matching test, command,
  application observation, or stored artifact.

| AI suggestion or prompt | Evidence checked | Decision and result |
|---|---|---|
| Create a Playwright registration test with a unique synthetic email and cleanup. | `Manual_Test_Cases/TC01-register-new-user.spec.ts`, `npm.cmd run build`, and the Week 2 suite. | Accepted. The test uses generated data, explicit state assertions, and account cleanup. |
| Use resilient role, label, text, and data-attribute locators for product search and cart flows. | `Manual_Test_Cases/TC08-search-existing-product.spec.ts`, `Manual_Test_Cases/TC13-add-two-products.spec.ts`, and the locator-failure RCA. | Accepted where the accessible or stable locator matched the live page. The intentionally broken locator was retained only in the controlled failure scenario. |
| Validate products and brands through the public API. | `API_Test_Cases/api-products-brands.spec.ts` and the recorded API run: 2 tests passed. | Accepted. The tests verify HTTP status, response code, non-empty arrays, and required fields. |
| Mark injected locator and assertion failures with `test.fail()` so they remain demonstrable without breaking the normal suite. | `Failure_Scenarios/`, `docs/week 3 - failure RCA.md`, and `npm.cmd run test:failures`: 2 expected failures passed. | Accepted. The failures are intentionally isolated from the Week 2 CI command and documented as test defects, not product defects. |
| Treat the Enter-key search behavior as a regression signal. | `docs/manual-test-cases.md` and `Manual_Test_Cases/TC10-search-enter-key.spec.ts`. | Accepted with qualification. The automated assertion preserves the observed manual finding instead of weakening the test to force a pass. |
| Complete the purchase journey from search through product details, cart, and payment. | `Manual_Test_Cases/TC18-complete-purchase.spec.ts`, `npm.cmd run build`, and the purchase test result. | Accepted after refinement. The original flow skipped search/details; TC18 was changed to cover the complete business journey. |
| Build a risk-ranked feature-to-test traceability matrix. | `docs/week 3 - feature risk traceability.md`, Week 1/2 summaries, and the TC01–TC20 catalog. | Accepted. The matrix links customer risk, coverage, evidence, and result. |

## Evidence rules used

1. Suggestions were checked against application behavior and assignment wording.
2. A passing command was recorded only after it completed locally.
3. Failure artifacts in `test-results/` were used to classify injected failures.
4. No AI-generated assertion was accepted without a corresponding business
   outcome or observable UI/API state.

