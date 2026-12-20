# QE-4 Shopping Cart Management Test Plan

## Scope

This plan covers Jira story QE-4, **Shopping Cart Management**, against the
Sauce Demo application.

- Approved automation scope: AC1 through AC7
- Browser coverage: Chromium, Firefox, and WebKit
- Authentication: reuse `tests/setup/auth.setup.ts` and its saved
  `playwright/.auth/user.json` authentication state
- Existing Playwright projects: use the corresponding `authenticated-tests-*`
  project for each browser
- Seed test: not used as a business-test dependency
- Isolation: every approved automation scenario creates an independent browser
  context and verifies that the cart is empty before adding or removing any
  product

## Approved Test Data

| ID | Product | Price |
|---|---|---:|
| P1 | Sauce Labs Backpack | $29.99 |
| P2 | Sauce Labs Bike Light | $9.99 |
| P3 | Sauce Labs Bolt T-Shirt | $15.99 |

The authentication setup creates the authenticated state using
`standard_user` / `secret_sauce`. Use the existing setup rather than
duplicating login logic in every scenario.

## Approved Automation Scenarios

### QE4-CART-001: Add one product and verify cart details

**Acceptance criteria:** AC1, AC2, AC3

**Test data:** P1

**Preconditions and setup:**

1. Create a fresh browser context using the saved authentication state.
2. Navigate to `/inventory.html`.
3. Reset application cart state using **Reset App State**.
4. Verify the cart badge has no numeric value.
5. Open the cart and verify that no product rows are displayed.
6. Return to the inventory page.

**Steps and expected results:**

1. Verify P1 is displayed with an **Add to cart** button.
   - P1 name is `Sauce Labs Backpack`.
   - P1 price is `$29.99`.
2. Click **Add to cart** for P1.
   - P1 button changes to **Remove**.
   - Cart badge changes to `1`.
3. Open the cart.
   - Exactly one product row is displayed.
   - Quantity is `1`.
   - Product name is `Sauce Labs Backpack`.
   - Price is `$29.99`.
   - No other product is displayed.

**Postcondition:** P1 remains in the cart for test cleanup or isolation teardown.

### QE4-CART-002: Add multiple different products

**Acceptance criteria:** AC2, AC4

**Test data:** P1, P2, P3

**Preconditions and setup:**

1. Create a fresh browser context using the saved authentication state.
2. Navigate to `/inventory.html`.
3. Reset application cart state using **Reset App State**.
4. Verify the cart badge has no numeric value.
5. Open the cart and verify that no product rows are displayed.
6. Return to the inventory page.

**Steps and expected results:**

1. Add P1.
   - P1 button changes to **Remove**.
   - Cart badge changes to `1`.
2. Add P2.
   - P2 button changes to **Remove**.
   - Cart badge changes to `2`.
3. Add P3.
   - P3 button changes to **Remove**.
   - Cart badge changes to `3`.
4. Open the cart.
   - Exactly three product rows are displayed.
   - P1 appears once with quantity `1` and price `$29.99`.
   - P2 appears once with quantity `1` and price `$9.99`.
   - P3 appears once with quantity `1` and price `$15.99`.

**Postcondition:** The test context is discarded after execution.

### QE4-CART-003: Remove one product and update cart state

**Acceptance criteria:** AC5, AC6

**Test data:** P1, P2

**Preconditions and setup:**

1. Create a fresh browser context using the saved authentication state.
2. Navigate to `/inventory.html`.
3. Reset application cart state using **Reset App State**.
4. Verify the cart badge has no numeric value.
5. Open the cart and verify that no product rows are displayed.
6. Return to inventory.
7. Add P1 and P2.
8. Verify the badge is `2` before proceeding.

**Steps and expected results:**

1. Open the cart.
   - P1 and P2 are both displayed.
   - Each product has quantity `1`.
2. Remove P1.
   - P1 row is removed.
   - P2 remains with quantity `1` and price `$9.99`.
   - Cart badge changes from `2` to `1`.
3. Return to the inventory page.
   - P1 button is **Add to cart**.
   - P2 button remains **Remove**.
   - Cart badge remains `1`.

**Postcondition:** The test context is discarded after execution.

### QE4-CART-004: Remove all products and verify empty cart

**Acceptance criteria:** AC5, AC6, AC7

**Test data:** P1, P2

**Preconditions and setup:**

1. Create a fresh browser context using the saved authentication state.
2. Navigate to `/inventory.html`.
3. Reset application cart state using **Reset App State**.
4. Verify the cart badge has no numeric value.
5. Open the cart and verify that no product rows are displayed.
6. Return to inventory.
7. Add P1 and P2.
8. Open the cart and verify both products are present with quantity `1`.

**Steps and expected results:**

1. Remove P1.
   - P1 row is removed.
   - P2 remains.
   - Cart badge changes from `2` to `1`.
2. Remove P2.
   - No product rows remain.
   - Cart badge has no numeric value.
   - The cart control displays `Cart, empty`.
3. Click **Continue Shopping**.
   - P1 and P2 both display **Add to cart**.
   - Returning to the cart shows no product rows.

**Postcondition:** The test context is discarded after execution.

## Acceptance Criteria Traceability

| Acceptance criterion | Approved scenario |
|---|---|
| AC1: Add a product | QE4-CART-001 |
| AC2: Badge reflects added products | QE4-CART-001, QE4-CART-002 |
| AC3: Cart displays name, price, and quantity | QE4-CART-001 |
| AC4: Add multiple different products | QE4-CART-002 |
| AC5: Remove a product | QE4-CART-003, QE4-CART-004 |
| AC6: Badge updates after removal | QE4-CART-003, QE4-CART-004 |
| AC7: Empty cart after all removals | QE4-CART-004 |

This traceability table is documentation only and is not an executable test.

## Cross-Browser Execution

The approved scenarios are written as behavior scenarios without
Chromium-only interactions or selectors. Future automation should use
Playwright locators based on stable accessibility roles and labels, and should
run through the corresponding existing browser project:

- `authenticated-tests-chromium`
- `authenticated-tests-firefox`
- `authenticated-tests-webkit`

Each project must reuse the setup-created authentication state.

## Assumptions

- **Reset App State** is the approved mechanism for starting with an empty cart.
- A cart is considered empty only after both checks pass: no product rows and
  no numeric badge.
- No cart quantity is greater than `1` in the approved scenarios because the
  observed UI does not provide quantity-increment controls.
- The name, price, and quantity fields shown in the cart are the required
  AC3 verification points.
- The same approved scenarios can be executed independently in Chromium,
  Firefox, and WebKit.
- The existing authentication setup is successful and creates a valid
  `playwright/.auth/user.json`.

These assumptions must remain separate from acceptance requirements until
confirmed as product behavior or explicitly added to the Jira story.

## Requirement Gaps

- No maximum quantity or duplicate-add behavior is defined.
- No cart total requirement is defined.
- No checkout behavior is defined for this story.
- Persistence across refresh or navigation is not specified.
- Unauthenticated cart access is not specified.
- AC3 does not specify row ordering or cart totals.
- UI reset behavior is assumed to isolate cart state; confirm this remains
  stable before relying on it for a full suite.

## Exploratory Scenarios — Not Approved Automation

The following scenarios are not mandatory acceptance tests and must not be
added to the approved automation scope until the corresponding requirement is
confirmed.

### EX-001: Duplicate-add behavior

Observe whether an already-added product can be re-added or creates duplicate
cart data. Record the actual behavior without converting it into a pass/fail
acceptance assertion.

### EX-002: Refresh persistence

Optionally refresh the inventory or cart page and record whether state persists.
Refresh persistence is not an approved AC1-AC7 scenario.

### EX-003: Unauthenticated cart access

Optionally navigate directly to `/cart.html` without authentication and record
whether login is required or cart data is visible. This is not an approved
AC1-AC7 scenario.

### EX-004: Lowest and highest-price products

Optionally inspect the `$7.99` Sauce Labs Onesie and `$49.99` Sauce Labs
Fleece Jacket for presentation issues. These are redundant for the approved
name, price, quantity, add, and remove coverage.
