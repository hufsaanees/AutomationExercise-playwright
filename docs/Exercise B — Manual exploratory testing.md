# Exercise B — Manual exploratory testing

This document records the manual exploratory testing evidence completed during
Week 1. No Playwright execution is claimed here; automation belongs to
Exercise C. The findings below were transcribed from the Week 1 testing summary
provided for this assignment.

## Execution summary

| Result | Count |
|---|---:|
| PASS | 19 |
| FAIL | 1 |
| **Total manual cases** | **20** |
| Exploratory sessions | 2 |
| Exploratory findings | 15 |

The failed case was **M20 — Search using the Enter key**. Enter did not trigger
search, while clicking the Search button worked. The expected behavior remains
unchanged, so this is retained as a manual failure and regression signal.

## Charter 1 — Product discovery and cart persistence

**Objective:** Explore product discovery, search, product details, cart
contents, quantities, removal, layout, and cart state during navigation and
authentication transitions.

**Related scenarios:** M06–M13 and M20.

**Charter duration:** 30 minutes (assignment target; exact elapsed time was not
recorded in the supplied testing summary).

**Results and observations:**

- Product listing, product links, matching search, unmatched search, and
  product details behaved as expected in the recorded cases.
- Cart quantity and item totals were checked for quantities 2 and 3.
- Two products could be added and one product could be removed while the
  remaining product stayed in the cart.
- Cart contents remained available across the recorded logout/login transition.
- Findings F02, F03, and F05–F11, F14, and F15 were recorded during this
  charter.

## Charter 2 — Registration, checkout, and validation

**Objective:** Explore registration, authentication, logout, checkout address
and order summary, empty-cart behavior, payment validation using synthetic
values, order confirmation, and Contact Us validation.

**Related scenarios:** M01–M05, M14–M19, and M21.

**Charter duration:** 30 minutes (assignment target; exact elapsed time was not
recorded in the supplied testing summary).

**Results and observations:**

- New registration, duplicate-email handling, required registration fields,
  valid/invalid login, logout, checkout summary, empty-cart prevention,
  synthetic purchase confirmation, and Contact Us submission were recorded as
  passing manual cases.
- Findings F01, F04, F12, and F13 were recorded during this charter.
- No real account, payment, or personal data was used or claimed.

## Exploratory findings register

| ID | Area | Finding | Classification / follow-up | Priority |
|---|---|---|---|---|
| F01 | Login | No Forgot Password option was found. | Confirm whether the feature is required. | Medium–High |
| F02 | Product search | Enter did not trigger search; clicking Search worked. | Observed functional defect; linked to M20. | Medium |
| F03 | Cart | A combined grand total was not observed. | Confirm the expected requirement. | Medium |
| F04 | Contact Us | Email was mandatory, but no visible required indicator was shown. | Usability observation. | Low–Medium |
| F05 | Products | Hover overlay covered part of the product image. | UI/UX observation. | Medium |
| F06 | Cart | Product description overlapped the product image. | UI layout observation. | Medium–High |
| F07 | Cart | No success message appeared after product removal. | Usability observation. | Low–Medium |
| F08 | Cart/navigation | No visible cart item count was found. | Enhancement opportunity. | Low |
| F09 | Add to cart | Confirmation overlay had no visible close button. | UI/UX observation. | Low–Medium |
| F10 | Cart | No confirmation prompt appeared before deleting an item. | Usability/error-prevention observation. | Medium |
| F11 | Cart | No pagination was observed for a longer cart list. | Confirm the expected requirement. | Low–Medium |
| F12 | Checkout | Delivery address could not be edited during checkout. | Usability/enhancement observation. | Medium |
| F13 | Payment | Empty required fields were blocked, but invalid-format values were reported as accepted. | Potential functional issue; reproduce with exact synthetic inputs. | High |
| F14 | Cart | No +/- controls were available to increase or decrease the quantity of a product in the shopping cart. | Cart usability observation; confirm whether direct quantity editing is the intended requirement. | Medium |
| F15 | Product details | The quantity value is cut off in the individual product view. | UI layout/readability defect; reproduce across supported viewport sizes. | Medium |

## Exploratory finding images

### F01 — Forgot Password flow is missing

![F01 — Login page has no Forgot Password option](Exploratory%20finding%20images/f01-login-page-no-forgot-password.png)

The login page shows email and password fields with a Login button, but no
Forgot Password option.

### F05 — Product hover overlay

![F05 — Product hover overlay](Exploratory%20finding%20images/f05-product-hover-overlay.png)

The screenshot shows the yellow hover overlay covering the product card.

### F06 — Cart description overlaps product image

![F06 — Cart description overlaps product image](Exploratory%20finding%20images/f06-cart-description-overlap.png)

The screenshot shows cart description text rendered over the product image.

### F09 — Add-to-cart overlay has no close button

![F09 — Add-to-cart confirmation overlay](Exploratory%20finding%20images/f09-add-to-cart-overlay.png)

The confirmation overlay provides View Cart and Continue Shopping actions, but
no visible close button.

### F11 — Cart has no pagination

![F11 — Long cart list without pagination](Exploratory%20finding%20images/f11-cart-no-pagination.png)

The screenshot shows multiple cart items continuing down the page without a
pagination control.

### F14 — Cart quantity has no +/- controls

![F14 — Cart quantity field has no +/- controls](Exploratory%20finding%20images/cart-quantity-no-plus-minus.png)

The screenshot shows the cart quantity field for the Blue Top product with a
numeric value and no visible plus or minus controls.

### F15 — Product quantity value is cut off

![F15 — Product quantity value is cut off](Exploratory%20finding%20images/f15-product-quantity-cut-off.png)

The screenshot shows the quantity value in the individual product view.

The classifications above are based on the recorded manual observations.
Items requiring requirement confirmation or reproduction are not treated as
confirmed defects until that follow-up is completed.

## Evidence and limitations

- Exploratory finding images are stored in [`Exploratory finding images/`](Exploratory%20finding%20images/).
- Supporting videos are stored in [`videos/`](../videos/).
- Available evidence includes product hover behavior, cart layout and
  quantity, login, multiple products, a longer cart list, the add-to-cart
  overlay, and the payment form context.
- The available screenshots do not directly demonstrate the Enter-key action
  or prove invalid payment formats were accepted; those observations came from
  the manual execution notes.
- Exact session dates, times, durations, browser, and operating-system details
  were not recorded in the supplied summary.
- Exact minimum and maximum cart quantity boundaries were not established.
- F01, F03, and F11 require product-requirement confirmation. F13 requires
  reproduction before severity is finalized.

## Exercise B completion status

Exercise B now contains the two exploratory charters, the 20-case manual result
summary, all 15 findings, priorities, follow-up classifications, evidence
locations, and known limitations. The findings are carried into the Week 1
risk register and remain separate from Exercise C automation results.
