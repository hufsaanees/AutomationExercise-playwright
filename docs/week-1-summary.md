# Week 1: test analysis summary

Week 1 established the functional coverage baseline for the Automation Exercise
store. The resulting scenarios were carried forward into the ordered M01–M21
Playwright suite.

## Coverage baseline

- Account creation, duplicate-email handling, and required-field validation.
- Valid and invalid login, logout, and session state.
- Product listing, product search, unmatched search, and product details.
- Cart quantity, multiple products, removal, persistence, and totals.
- Checkout address, order summary, synthetic purchase, empty-cart behavior, and contact form feedback.
- Optional products-list API validation.

## Current ordered implementation

The executable scenarios are maintained in [`tests/ui/`](../tests/ui/) and
[`tests/api/`](../tests/api/). The complete mapping is recorded in
[`feature-map.md`](./feature-map.md).

## Known observation

The Enter-key product search behavior remains a documented regression signal in
M20. The expected behavior is retained in the test rather than weakened to
force a pass.
