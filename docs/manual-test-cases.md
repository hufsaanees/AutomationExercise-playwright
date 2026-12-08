# Automation Exercise – Manual Test Case Reference

**Final manual execution summary: 19 PASS · 1 FAIL · 20 total**

Use this file as the reference for Playwright automation. Keep the TC IDs and scenario names consistent in the test filenames and test titles. Record automated execution results separately from the manual results.

## Manual test cases and actual results

### TC01 – Register a new user
- **Priority:** High
- **Manual result:** PASS
- **Steps:** Enter a new name and unique email, complete the Account Information form and submit.
- **Expected result:** The account is created and a successful registration state is displayed.
- **Actual result:** Registration completed successfully and the account was created.

### TC02 – Register using an existing email address
- **Priority:** Medium
- **Manual result:** PASS
- **Steps:** Attempt registration using an email address that is already registered.
- **Expected result:** Registration is blocked with an appropriate duplicate-email message.
- **Actual result:** Registration was blocked and “Email Address already exist!” was displayed.

### TC03 – Validate required registration fields
- **Priority:** High
- **Manual result:** PASS
- **Steps:** Attempt to continue or submit registration while required information is missing.
- **Expected result:** Incomplete registration is prevented and required information is indicated.
- **Actual result:** The form prevented submission when required information was missing.

### TC04 – Login with valid credentials
- **Priority:** High
- **Manual result:** PASS
- **Steps:** Enter a registered email and correct password, then submit.
- **Expected result:** The user is authenticated and the logged-in state is displayed.
- **Actual result:** Login succeeded and the authenticated state was displayed.

### TC05 – Login with invalid credentials
- **Priority:** High
- **Manual result:** PASS
- **Steps:** Enter a registered email with an incorrect password and submit.
- **Expected result:** Login is rejected and an error message is displayed.
- **Actual result:** Login was rejected and an invalid-login error message was displayed.

### TC06 – Logout
- **Priority:** Medium
- **Manual result:** PASS
- **Steps:** Log in and select Logout.
- **Expected result:** The session ends and the user is redirected to the Login page.
- **Actual result:** Logout ended the session and redirected to the Login page.

### TC07 – Verify product listing
- **Priority:** Medium
- **Manual result:** PASS
- **Steps:** Open Products and review product names, prices and links.
- **Expected result:** Product names and prices are displayed and product links open product details.
- **Actual result:** Product names and prices were displayed; product links opened the corresponding details.

### TC08 – Search for an existing product
- **Priority:** High
- **Manual result:** PASS
- **Steps:** Enter an existing product name and click the search button.
- **Expected result:** Matching product results are displayed.
- **Actual result:** Matching products were displayed after clicking the search button.

### TC09 – Search for a product with no matches
- **Priority:** Medium
- **Manual result:** PASS
- **Steps:** Enter a term that does not match any product and submit.
- **Expected result:** No matching products are displayed.
- **Actual result:** No products were displayed for the unmatched search term.

### TC10 – Search using the Enter key
- **Priority:** Medium
- **Manual result:** FAIL
- **Steps:** Enter an existing product name and press Enter in the search field.
- **Expected result:** Search executes and matching products are displayed.
- **Actual result:** Pressing Enter did not trigger search. Clicking the search button successfully performed it. Finding F02.

### TC11 – Verify product details
- **Priority:** Medium
- **Manual result:** PASS
- **Steps:** Open a product details page and review its key information.
- **Expected result:** Product name, price, category and availability are displayed.
- **Actual result:** Product name, price, category and availability were displayed.

### TC12 – Verify cart quantity and item total
- **Priority:** High
- **Manual result:** PASS
- **Steps:** Set a product quantity before adding it to the cart; verify quantity and item total for different quantities.
- **Expected result:** Cart reflects the selected quantity and calculates the item total correctly.
- **Actual result:** Quantities 2 and 3 were checked; the cart displayed the selected quantity and corresponding item total.

### TC13 – Add two different products to the cart
- **Priority:** High
- **Manual result:** PASS
- **Steps:** Add two different products and review each cart row.
- **Expected result:** Both products appear with their names, prices and quantities.
- **Actual result:** Both products appeared separately with their respective names, prices and quantities.

### TC14 – Remove a product from the cart
- **Priority:** Medium
- **Manual result:** PASS
- **Steps:** Add two products, remove one and review the cart.
- **Expected result:** The selected product is removed and the other remains.
- **Actual result:** The selected product was removed and the other product remained.

### TC15 – Verify cart persistence after logout and login
- **Priority:** High
- **Manual result:** PASS
- **Steps:** Add products, log out, log back in and inspect the cart.
- **Expected result:** Cart contents persist across the logout/login transition.
- **Actual result:** Cart contents remained available after logging out and logging back in.

### TC16 – Verify checkout address and order summary
- **Priority:** High
- **Manual result:** PASS
- **Steps:** Proceed to checkout and review delivery address, order summary and comments area.
- **Expected result:** Checkout displays the delivery address and order summary and provides the comments area.
- **Actual result:** Delivery address and order summary were displayed; comments/additional instructions were available.

### TC17 – Attempt checkout with an empty cart
- **Priority:** High
- **Manual result:** PASS
- **Steps:** Ensure the cart is empty and attempt checkout.
- **Expected result:** Checkout is prevented when there are no cart items.
- **Actual result:** Checkout could not proceed while the cart was empty.

### TC18 – Complete synthetic purchase and verify order confirmation
- **Priority:** High
- **Manual result:** PASS
- **Steps:** Complete checkout using synthetic test details and verify the final confirmation.
- **Expected result:** The application displays an order confirmation.
- **Actual result:** An order confirmation message was displayed. No real payment processing is claimed.

### TC19 – Verify multiple-product checkout summary
- **Priority:** High
- **Manual result:** PASS
- **Steps:** Add multiple products with different quantities, proceed to checkout and compare the summary with the cart.
- **Expected result:** Checkout summary accurately reflects selected products, quantities and prices.
- **Actual result:** The multiple-product checkout summary matched the expected product and order details.

### TC20 – Validate Contact Us form
- **Priority:** Medium
- **Manual result:** PASS
- **Steps:** Submit valid details, then submit with the Email field empty.
- **Expected result:** Valid submission shows success feedback; missing required Email prevents submission and shows validation.
- **Actual result:** Valid submission showed a success message. Leaving Email empty prevented submission and displayed validation.

## Exploratory findings (F01–F13)

- **F01 – Login:** Forgot Password option was not available; confirm whether it is required. Missing functionality / requirement confirmation; medium-high.
- **F02 – Product Search:** Pressing Enter did not trigger search; clicking the search button worked. Functional defect; medium. Related to TC10.
- **F03 – Cart:** No combined grand total across cart products was observed. Confirm requirement before classifying as a defect.
- **F04 – Contact Us:** Email was mandatory, but no visible required indicator appeared beside its label.
- **F05 – Products:** Hover overlay covered part of the product image and interfered with browsing.
- **F06 – Cart:** Product description overlapped the product image, including when the page was maximized.
- **F07 – Cart:** No success message appeared after removing a product.
- **F08 – Cart/navigation:** No visible cart item count was shown.
- **F09 – Add to Cart:** Confirmation overlay had no close button.
- **F10 – Cart:** No confirmation prompt appeared before deleting an item.
- **F11 – Cart:** No pagination was available for a longer cart list; confirm expected behavior.
- **F12 – Checkout:** No option to edit the delivery address during checkout.
- **F13 – Payment:** Form accepted invalid-format card-number, CVC and expiration values. Potential functional defect; high.

## Automation guidance

- Create one Playwright spec file for each TC01–TC20, using the same ID and scenario name shown above.
- Existing code can be reused, but ensure all 20 document cases have consistently named tests.
- TC10 is a known manual failure. Keep the expected behavior that Enter should trigger search; do not weaken the assertion to force a pass.
- Keep automation results separate from manual results.
- Use synthetic account details and payment values only. TC18 confirms the demo site's order-confirmation message, not real payment processing.