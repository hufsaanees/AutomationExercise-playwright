# Exercise A: AI-assisted test analysis

## Objective and evidence basis

This analysis maps the five in-scope customer journeys into testable
requirements, ranks the main risks, and separates three kinds of evidence. It
is an Exercise A analysis document: no Playwright automation or automated test
execution is claimed here. Playwright implementation belongs to Exercise C.

- **Live-confirmed:** observed directly on the live Automation Exercise site
  during initial analysis.
- **Published expectation:** behavior specified by the site's official test-case
  or API catalog, but not independently confirmed in this analysis.
- **Hypothesis:** a risk or behavior that needs targeted investigation before it
  is treated as a requirement.

Evidence sources reviewed:

- Live application: <https://automationexercise.com/>
- Official UI test cases: <https://automationexercise.com/test_cases>
- Official API catalog: <https://automationexercise.com/api_list>
- Proposed test targets: M01-M21 from the assignment and repository planning
  documents. These are traceability targets, not Exercise A execution results.

No automated tests were executed as part of Exercise A. Automated validation
is intentionally deferred to Exercise C and later exercises.

## Journey maps

### Account registration

1. Open the home page.
2. Select **Signup / Login**.
3. Submit a name and unique email.
4. Complete account information and address fields.
5. Confirm **ACCOUNT CREATED!**.
6. Continue and confirm the logged-in identity.
7. Delete the synthetic account when the scenario permits.

Risks: duplicate-email handling, required fields, account collisions, leaked
sessions, and incomplete cleanup.

### Login and logout

1. Open **Signup / Login**.
2. Submit valid or invalid credentials.
3. Confirm identity or the invalid-credentials message.
4. Log out and confirm the signed-out/login state.

Risks: incorrect authentication decisions, session leakage, and ambiguous
post-logout navigation.

### Product discovery

1. Open **Products**.
2. Confirm product cards, names, prices, and links.
3. Search for an existing product.
4. Inspect an unmatched search.
5. Open a product detail page and verify product attributes.

Risks: incomplete search results, stale product data, broken links, and
keyboard submission failure.

### Cart

1. Add one or more products.
2. Continue shopping or open the cart.
3. Change quantity and verify line totals.
4. Remove an item.
5. Log in or register and confirm cart persistence.

Risks: quantity/price calculation errors, lost cart state, duplicate items,
and modal state blocking navigation.

### Checkout

1. Proceed from a populated cart.
2. Confirm delivery address and order summary.
3. Enter comments and synthetic payment details.
4. Confirm order placement.
5. Clean up the synthetic account where feasible.

Risks: incorrect address or total, payment-flow failure, order confirmation
failure, and accidental use of real payment data.

## Risk ranking

| Rank | Risk | Impact | Likelihood | Priority | Planned coverage |
|---|---|---:|---:|---|---|
| R1 | Checkout places an order with an incorrect address, total, or confirmation state | 5 | 3 | High | Planned: M14, M15, M17 |
| R2 | Authentication accepts invalid credentials or leaks a session after logout | 5 | 3 | High | Planned: M03, M04, M05 |
| R3 | Cart contents or quantities are lost across login or checkout | 5 | 3 | High | Planned: M10, M11, M12, M13, M17 |
| R4 | Search does not return relevant products or cannot be submitted by keyboard | 4 | 4 | High | Planned: M07, M08, M20 |
| R5 | Registration creates duplicate accounts or leaves unusable accounts | 4 | 3 | High | Planned: M01, M02, M19 |
| R6 | Public-site load or queue behavior prevents reliable execution | 4 | 4 | High | Future execution concern |
| R7 | Product detail data disagrees with listing data | 3 | 3 | Medium | Planned: M06, M09 |
| R8 | Contact-form validation or success feedback is misleading | 3 | 3 | Medium | Planned: M16 |
| R9 | Products or brands API returns an invalid status, schema, or field type | 3 | 2 | Medium | Planned: M18 |
| R10 | Test data, payment-like values, or account artifacts expose real personal data | 5 | 1 | Medium | Test-data guardrail |

Risk scores use a 1–5 impact and likelihood scale. Priority is based on the
combined business impact, likelihood, and ability to block a complete purchase
journey.

The maintained Week 1 register is available in
[`risk-register.md`](./risk-register.md).

## Requirement-to-test traceability matrix

| Requirement / question | Evidence classification | Planned test target | Risk |
|---|---|---|---|
| A user can open signup and see the registration form | Live-confirmed navigation; detailed steps published in UI cases 1–5 | Planned: M01, M02, M03, M04, M19 | R5 |
| A unique synthetic user can register successfully | Published UI case 1; live result requires Exercise B/C validation | Planned: M01 | R5 |
| A duplicate email is rejected with a clear message | Published UI case 5; live result requires targeted validation | Planned: M02 | R5 |
| Required registration data prevents incomplete submission | Required-field behavior is a hypothesis | Planned: M19 | R5 |
| Valid credentials identify the account | Published UI case 2; live result requires targeted validation | Planned: M03 | R2 |
| Invalid credentials do not create a session | Published UI case 3; live result requires targeted validation | Planned: M04 | R2 |
| Logout returns the user to a signed-out state | Published UI case 4; live result requires targeted validation | Planned: M05 | R2 |
| Product listing exposes names, prices, and product links | Live-confirmed on the homepage; published UI case 8 expands the expectation | Planned: M06 | R7 |
| Existing product search returns relevant results | Published UI case 9; live result requires targeted validation | Planned: M07 | R4 |
| Unmatched search has an understandable empty-result behavior | Empty-result UX is a hypothesis | Planned: M08 | R4 |
| Product details show category, price, availability, condition, and brand | Published UI case 8; live result requires targeted validation | Planned: M09 | R7 |
| Increasing quantity updates cart quantity | Published UI case 13; live result requires targeted validation | Planned: M10 | R3 |
| Multiple products retain item, price, quantity, and total information | Published UI case 12; live result requires targeted validation | Planned: M11, M17 | R3 |
| Removing an item updates cart state | Published UI case 17; live result requires targeted validation | Planned: M12 | R3 |
| Cart contents persist across authentication transition | Published UI case 20; live result requires targeted validation | Planned: M13 | R3 |
| Checkout shows delivery address and order summary | Published UI cases 14–16 and 23; address matching is a hypothesis | Planned: M14 | R1 |
| A synthetic user can complete a purchase and see confirmation | Published UI cases 14–16; payment and cleanup require later validation | Planned: M15 | R1 |
| Cart quantity and totals remain consistent at checkout | Published UI case 12; calculation behavior requires later validation | Planned: M17 | R1/R3 |
| Contact form validates input and gives success feedback | Published UI case 6; upload requirement and invalid input behavior are hypotheses | Planned: M16 | R8 |
| Products and brands APIs return expected status and fields | Published API cases 1 and 3; schema details require later validation | Planned: M18 | R9 |
| Enter submits product search | Keyboard behavior is a hypothesis; published case specifies button submission | Planned: M20 | R4 |
| Empty-cart checkout has a safe, understandable outcome | Business expectation is a hypothesis | Planned: M21 | R1 |

The matrix contains 21 reviewed candidate test ideas, exceeding the Week 1
minimum of 20. They are risk-ranked analysis ideas only; none is recorded as a
manual execution result in this Exercise A document. Manual execution results
belong to Exercise B, and automated implementation belongs to Exercise C.

## Confirmed behavior, published behavior, and hypotheses

### Confirmed during initial live analysis

- The live site exposes Home, Products, Cart, Signup/Login, Test Cases, API
  Testing, and Contact Us navigation.
- The live home page exposes product cards, prices, categories, brands, and
  add-to-cart controls.
- The site's Test Cases and API Testing pages are reachable and publish the
  workflows and response expectations used as analysis references.

### Described in the published catalogs

- Registration includes account creation, identity confirmation, and deletion.
- Login, invalid login, logout, duplicate-email registration, product search,
  product details, cart, checkout, and removal have published step sequences.
- The published API catalog defines products and brands GET responses as 200
  and documents additional API methods and negative responses.

### Hypotheses requiring targeted investigation

- Exact empty-result UX for an unmatched search.
- Whether every required registration field has the intended validation rule,
  rather than only browser-level `required` behavior.
- Whether cart persistence is guaranteed for every login and registration path.
- Whether delivery and billing addresses always match the registered account.
- Whether checkout accepts only fictitious payment details and how payment
  errors are presented.
- Whether contact-form file upload is required and how upload failures behave.
- Whether API schemas remain stable across product/catalog changes.
- Whether the Enter-key search defect is browser-specific or affects all users.

## Decisions and follow-up questions

- Do not classify M20 as a defect during Exercise A; investigate the keyboard
  behavior manually first. If reproduced later, retain it as a regression
  signal rather than weakening the assertion.
- Keep test accounts synthetic and unique; delete them where feasible.
- Do not use real payment-card details.
- Add targeted exploratory coverage for the hypotheses before expanding the
  automated suite.
- Recheck the live site whenever its catalog, UI labels, or response schema
  changes.
