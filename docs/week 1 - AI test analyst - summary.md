# Week 1 – Manual QA and Exploratory Testing Summary

## 1. Week 1 overview

This document records the Week 1 manual QA work completed on [Automation Exercise](https://automationexercise.com/). The focus was to understand the application, review its main user journeys, execute manual test cases, and explore the product to identify issues and areas that may need improvement.

**Testing period:** November 27, 2026 – December 4, 2026  
**Test environment:** Google Chrome on Windows

The work documented for Week 1 includes:

- A feature map of the main application areas.
- Twenty manual test cases covering registration, login, product discovery, cart, checkout, payment and Contact Us.
- Two exploratory testing sessions.
- Thirteen exploratory findings (F01–F13).
- Screenshots and video evidence saved in the repository.

The detailed manual test cases and their recorded actual results are maintained in [`manual-test-cases.md`](manual-test-cases.md).

## 2. Application areas covered

The following areas were reviewed during the manual and exploratory testing:

- Registration and account creation
- Login and logout
- Product listing and product details
- Product search
- Shopping cart
- Cart quantity and item totals
- Cart persistence after logout and login
- Checkout, delivery address and order summary
- Payment form and order confirmation
- Contact Us form

## 3. Exploratory testing sessions

**Testing period and environment**

- Testing period: November 27, 2026 – December 4, 2026
- Browser: Google Chrome
- Operating system: Windows
- Session-specific start/end times and durations were not recorded.

### Session 1 – Product Discovery and Cart Behavior

**Objective**

Explore how a customer finds products, views product information, adds products to the cart, changes cart contents and quantities, and navigates around the cart.

**Areas explored**

- Product listing, names, prices and product links
- Product search, including matching and unmatched searches
- Product details and product-card hover behavior
- Adding one or more products to the cart
- Cart quantities and displayed item totals
- Removing products from the cart
- Cart layout, navigation and persistence

**Related manual test cases**

TC07, TC08, TC09, TC10, TC11, TC12, TC13, TC14 and TC15.

**Relevant exploratory findings**

- **F02 – Product Search:** Pressing Enter did not trigger the search; clicking the Search button worked.
- **F03 – Cart:** A combined grand total was not observed. This needs confirmation against the expected requirements.
- **F05 – Product listing:** The hover overlay covered part of the product image.
- **F06 – Cart layout:** The product description overlapped the product image.
- **F07 – Cart:** No success message was displayed after removing a product.
- **F08 – Cart/navigation:** No visible cart item count was observed.
- **F09 – Add to Cart:** The confirmation overlay did not show a visible close button.
- **F10 – Cart:** There was no confirmation prompt before removing an item.
- **F11 – Cart:** No pagination was observed for a longer cart list; this may need requirement confirmation.

### Session 2 – Registration, Checkout and Validation

**Objective**

Explore account registration and access, required-field validation, checkout information, payment form behavior and the Contact Us form.

**Areas explored**

- New account registration and duplicate-email handling
- Required registration fields
- Login with valid and invalid credentials
- Logout behavior
- Checkout delivery address and order summary
- Checkout comments/additional instructions
- Empty-cart checkout behavior
- Payment form validation using synthetic test data
- Order confirmation
- Contact Us form submission and required-field validation

**Related manual test cases**

TC01, TC02, TC03, TC04, TC05, TC06, TC16, TC17, TC18, TC19 and TC20.

**Relevant exploratory findings**

- **F01 – Login:** A Forgot Password option was not found on the login page. Confirm whether this is expected functionality.
- **F04 – Contact Us:** Email was mandatory, but no visible required indicator was shown beside the field.
- **F12 – Checkout:** The delivery address could not be edited from the checkout page.
- **F13 – Payment:** Empty required fields were blocked, but invalid-format values were reported as accepted. This is a potential functional issue and should be investigated further using synthetic data.

**Session record note**

The session objectives, areas explored, related test cases and observations are recorded above. The overall testing period and environment are documented above; exact session-specific start/end times and durations were not recorded.

## 4. Manual test execution summary

Twenty manual test cases were recorded.

| Result | Count |
|---|---:|
| PASS | 19 |
| FAIL | 1 |
| **Total** | **20** |

### Failed test

**TC10 – Search using the Enter key**

- **Expected:** Entering a search term and pressing Enter should trigger the search and display matching products.
- **Actual:** Pressing Enter did not trigger the search. Clicking the Search button worked.
- **Result:** FAIL
- **Related finding:** F02

TC10 remains failed because the observed behavior did not meet the expected result. The expected behavior has not been changed to make the test pass.

The final PASS results include TC01, TC03, TC12 and TC19, which were confirmed after their earlier status was partial or not run.

For the full test steps, expected results and actual results, see [`manual-test-cases.md`](manual-test-cases.md).

## 5. Exploratory findings register

The following findings were recorded during the two exploratory sessions.

| ID | Area | Observation | Classification / follow-up | Priority |
|---|---|---|---|---|
| F01 | Login | No Forgot Password option was found. | Confirm expected functionality. | Medium–High |
| F02 | Product Search | Pressing Enter did not trigger search; clicking Search worked. | Functional defect observed. | Medium |
| F03 | Cart | A combined grand total was not observed. | Confirm expected requirements. | Medium |
| F04 | Contact Us | Email was mandatory, but no visible required indicator was shown. | Usability observation. | Low–Medium |
| F05 | Products | Hover overlay covered part of the product image. | UI/UX observation. | Medium |
| F06 | Cart | Product description overlapped the product image, including at maximized page size. | UI layout issue. | Medium–High |
| F07 | Cart | No success message appeared after removing a product. | Usability observation. | Low–Medium |
| F08 | Cart/navigation | No visible cart item count was found. | Enhancement opportunity. | Low |
| F09 | Add to Cart | Confirmation overlay had no visible close button. | UI/UX observation. | Low–Medium |
| F10 | Cart | No confirmation prompt appeared before deleting an item. | Usability / error-prevention observation. | Medium |
| F11 | Cart | No pagination was observed for a longer cart list. | Confirm expected requirements. | Low–Medium |
| F12 | Checkout | Delivery address could not be edited during checkout. | Usability / enhancement observation. | Medium |
| F13 | Payment | Empty required fields were blocked, but invalid-format values were reported as accepted. | Potential functional issue; investigate further. | High |

These classifications reflect the observations recorded during testing. Items marked for requirement confirmation or further investigation should not be treated as confirmed defects without that follow-up.

## 6. Evidence

Screenshots and videos are stored in the project repository:

- Screenshots: `screenshots/`
- Videos: `videos/`

Use the files in those folders as supporting evidence for the relevant test cases and exploratory findings. The screenshot and video filenames should be used when attaching evidence to a particular finding or test result.

The available screenshot evidence includes examples of:

- Product-card hover behavior (F05)
- Cart item quantity and displayed total (cart exploration)
- Login page (F01)
- Multiple products in the cart (TC13)
- A longer cart list (F11)
- Cart image/description overlap (F06)
- Add to Cart confirmation overlay (F09)
- Checkout payment form (F13 context)

The payment-form screenshot provides context for the payment exploration. By itself, it does not prove that invalid-format values were accepted. The Enter-key search observation (F02) was recorded from test execution, but the available screenshot set does not directly capture the Enter-key action and its result.

## 7. Testing techniques used

- **Equivalence Partitioning:** Valid and duplicate registration emails, valid and invalid login credentials, matching and unmatched search terms, and valid versus missing Contact Us fields.
- **Boundary-Value Analysis:** Cart quantities of 2 and 3 were checked. Exact minimum and maximum quantity limits were not established in the recorded evidence.
- **Negative Testing:** Duplicate registration, invalid login, unmatched search, missing required fields, checkout with an empty cart and invalid-format payment input.
- **Risk-based test selection:** Attention was given to account access, cart contents and totals, checkout, payment validation and order confirmation because these areas affect important customer journeys.

## 8. Outstanding observations and limitations

- TC10 remains a known failure: Enter does not trigger product search.
- F01, F03 and F11 need to be checked against the product requirements before deciding whether they are defects.
- F13 should be reproduced and documented with the exact synthetic input and resulting behavior before its severity is finalized. Do not use real payment details.
- Exact exploratory session-specific start/end times and durations were not recorded. The overall testing period and environment are documented in Section 3.
- Exact minimum and maximum cart quantity boundaries were not established.
- The screenshots available for F02 and F13 do not directly demonstrate the reported behavior; those observations are recorded from the test execution notes.

## 9. Week 1 completion summary

The Week 1 manual QA activities documented in this repository include twenty manual test cases, two exploratory testing sessions and thirteen exploratory findings. The manual execution results are nineteen PASS and one FAIL.

The failed case, TC10, has been retained as a failure because the application did not behave as expected when the Enter key was used to search. Screenshots and videos are available in the repository's `screenshots/` and `videos/` folders.

This file is the Week 1 summary and session record. It should be kept alongside the detailed manual test cases in `docs/`.
