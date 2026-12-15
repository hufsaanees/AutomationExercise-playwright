# Week 1 risk register

This is an analysis-time register created before Playwright automation. The
risks are ranked from the business impact and likelihood of a failure; they are
not claims that a defect has already been proven.

| ID | Journey | Risk statement | Impact (1-5) | Likelihood (1-5) | Priority | Planned investigation |
|---|---|---|---:|---:|---|---|
| R1 | Checkout | The order could show an incorrect address, total, or confirmation state. | 5 | 3 | High | M14, M15, M17; Exercise B then C |
| R2 | Login/logout | Invalid credentials could create a session or logout could leave access active. | 5 | 3 | High | M03, M04, M05 |
| R3 | Cart | Items, quantities, or totals could be lost or changed across login and checkout. | 5 | 3 | High | M10, M11, M12, M13, M17 |
| R4 | Search | Search results could be incomplete, irrelevant, or unavailable through keyboard input. | 4 | 4 | High | M07, M08, M20; manual investigation |
| R5 | Registration | Duplicate accounts or incomplete account data could be accepted. | 4 | 3 | High | M01, M02, M19 |
| R6 | Availability | The public practice site could return queue-full or slow responses during testing. | 4 | 4 | High | Record environment conditions during Exercise B/C |
| R7 | Product discovery | Listing data could disagree with product-detail data or links could be broken. | 3 | 3 | Medium | M06, M09 |
| R8 | Contact | Required fields, dialogs, upload, or success feedback could be misleading. | 3 | 3 | Medium | M16 and exploratory charter |
| R9 | API | Product or brand responses could have unexpected status, schema, or field types. | 3 | 2 | Medium | M18; optional API exercise |
| R10 | Test safety | Real personal or payment information could be used accidentally. | 5 | 1 | Medium | Use synthetic accounts and fictitious payment-only values |

## Scoring guidance

- **Impact:** 1 = cosmetic, 5 = data loss, incorrect order, security, or
  blocked core journey.
- **Likelihood:** 1 = unusual or difficult to trigger, 5 = likely during normal
  use or repeated execution.
- **Priority:** High risks affect registration, authentication, cart, search, or
  checkout; Medium risks affect supporting behavior or safety controls.

## Week 1 status

- Risk register: created.
- Feature map and traceability analysis: created in
  [`Exercise A — AI-assisted test analysis.md`](<./Exercise A — AI-assisted test analysis.md>).
- Manual execution results: recorded in
  [`Exercise B â€” Manual exploratory testing.md`](./Exercise%20B%20%E2%80%94%20Manual%20exploratory%20testing.md): 19 PASS, 1 FAIL,
  with findings F01â€“F13.
- Playwright automation: intentionally deferred to Exercise C.
- Defect classification: not assigned until behavior is reproduced and
  evidence is captured.


