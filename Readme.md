# SauceDemo – Test Management & Test Automation

![Testing](https://img.shields.io/badge/Testing-Functional%20%7C%20Regression-blue)
![Application](https://img.shields.io/badge/Application-SauceDemo-green)
![Framework](https://img.shields.io/badge/Automation-Playwright-45ba4b)
![Language](https://img.shields.io/badge/Language-TypeScript-blue)
![Status](https://img.shields.io/badge/Project-Test%20Design-orange)

A structured QA Engineering project for testing the [SauceDemo](https://www.saucedemo.com/) e-commerce web application.

This repository contains a detailed Test Plan, Test Suites, Test Scenarios, Test Cases, Test Data, Expected Results, and a test automation strategy.

The test management approach is inspired by professional platforms such as Jira Xray, Azure DevOps Test Plans, and aqua.

The documentation is intended to serve as the functional testing specification and implementation reference for future Playwright automation.

---

# 1. Project Overview

| Attribute | Description |
|---|---|
| Project Name | SauceDemo Test Management & Automation |
| Test Plan ID | TP-SD-001 |
| Application | SauceDemo / Swag Labs |
| Application URL | https://www.saucedemo.com/ |
| Application Type | E-commerce Web Application |
| Test Level | System Testing |
| Test Types | Functional, UI, Negative, Regression, Exploratory |
| Automation Framework | Playwright |
| Programming Language | TypeScript |
| Test Management Reference | Jira Xray / Azure DevOps / aqua |
| Test Documentation Format | Markdown |
| Project Status | Test Design & Documentation |

## 1.1 Project Objectives

- Design comprehensive test scenarios based on the actual application functionality.
- Organize test cases into structured test suites.
- Document preconditions, test data, execution steps, and expected results.
- Cover positive, negative, and boundary conditions.
- Test different predefined user accounts and their specific behaviors.
- Validate the complete shopping and checkout workflow.
- Identify and document application defects.
- Establish traceability between Test Plans, Test Suites, Test Scenarios, Test Cases, and Test Scripts.
- Gradually implement automated tests using Playwright and TypeScript.

# 2. Test Management Hierarchy

The project follows this test management hierarchy:

```text
TEST PLAN
TP-SD-001
    |
    +-- TS-001: Authentication & Login
    |       +-- SC-001: Valid Authentication
    |       +-- SC-002: Invalid Credentials
    |       +-- SC-003: Empty Credentials
    |       +-- SC-004: Locked User
    |       +-- SC-005: Login Form Interaction
    |
    +-- TS-002: Inventory & Products
    |       +-- SC-006: Product Listing
    |       +-- SC-007: Product Information
    |       +-- SC-008: Product Sorting
    |
    +-- TS-003: Product Details
    |       +-- SC-009: Product Navigation
    |       +-- SC-010: Product Details Validation
    |
    +-- TS-004: Shopping Cart
    |       +-- SC-011: Add Products
    |       +-- SC-012: Remove Products
    |       +-- SC-013: Cart Validation
    |       +-- SC-014: Cart Navigation
    |
    +-- TS-005: Checkout Information
    |       +-- SC-015: Valid Customer Information
    |       +-- SC-016: Mandatory Field Validation
    |       +-- SC-017: Input Validation
    |
    +-- TS-006: Checkout Overview
    |       +-- SC-018: Order Summary
    |       +-- SC-019: Price Calculation
    |       +-- SC-020: Tax Calculation
    |
    +-- TS-007: Order Completion
    |       +-- SC-021: Complete Purchase
    |       +-- SC-022: Order Confirmation
    |
    +-- TS-008: Navigation & Session
    |       +-- SC-023: Navigation Menu
    |       +-- SC-024: Logout
    |       +-- SC-025: Application State
    |
    +-- TS-009: User-Specific Behavior
            +-- SC-026: Problem User
            +-- SC-027: Performance User
            +-- SC-028: Error User
            +-- SC-029: Visual User
```

# 3. Test Plan

| Field | Value |
|---|---|
| Test Plan ID | TP-SD-001 |
| Test Plan Name | SauceDemo Web Application |
| Test Objective | Validate core e-commerce functionality and user-specific application behavior. |
| Test Scope | Login, Inventory, Product Details, Cart, Checkout, Order Completion, Navigation |
| Test Approach | Manual Testing and Automated Testing |
| Entry Criteria | Application is accessible and test accounts are available. |
| Exit Criteria | Planned test cases have been executed and critical defects documented. |
| Test Environment | Web Browser |
| Test Data | Predefined SauceDemo accounts and product catalog |

# 4. Application Reference Data

## 4.1 Product Catalog

The following six products form the initial reference dataset for inventory, cart, sorting, and checkout tests.

| Product ID | Product Name | Price (USD) | Category |
|---|---|---:|---|
| PROD-001 | Sauce Labs Backpack | $29.99 | Backpack |
| PROD-002 | Sauce Labs Bike Light | $9.99 | Accessory |
| PROD-003 | Sauce Labs Bolt T-Shirt | $15.99 | Clothing |
| PROD-004 | Sauce Labs Fleece Jacket | $49.99 | Clothing |
| PROD-005 | Sauce Labs Onesie | $7.99 | Clothing |
| PROD-006 | Test.allTheThings() T-Shirt (Red) | $15.99 | Clothing |

### Product Sorting Reference

**Name A-Z**

1. Sauce Labs Backpack
2. Sauce Labs Bike Light
3. Sauce Labs Bolt T-Shirt
4. Sauce Labs Fleece Jacket
5. Sauce Labs Onesie
6. Test.allTheThings() T-Shirt (Red)

**Name Z-A**

1. Test.allTheThings() T-Shirt (Red)
2. Sauce Labs Onesie
3. Sauce Labs Fleece Jacket
4. Sauce Labs Bolt T-Shirt
5. Sauce Labs Bike Light
6. Sauce Labs Backpack

**Price Low-High**

1. Sauce Labs Onesie – $7.99
2. Sauce Labs Bike Light – $9.99
3. Sauce Labs Bolt T-Shirt – $15.99
4. Test.allTheThings() T-Shirt (Red) – $15.99
5. Sauce Labs Backpack – $29.99
6. Sauce Labs Fleece Jacket – $49.99

**Price High-Low**

1. Sauce Labs Fleece Jacket – $49.99
2. Sauce Labs Backpack – $29.99
3. Sauce Labs Bolt T-Shirt – $15.99
4. Test.allTheThings() T-Shirt (Red) – $15.99
5. Sauce Labs Bike Light – $9.99
6. Sauce Labs Onesie – $7.99

Note: The two $15.99 products have equal prices. Their relative order should be checked against the actual application behavior rather than assumed to be a functional requirement.

## 4.2 Checkout Calculation Reference

| Attribute | Value |
|---|---|
| Currency | USD |
| Tax Rate | 8% |
| Payment Information | SauceCard #31337 |
| Shipping Information | Free Pony Express Delivery |

### Calculation Test Data

| Data ID | Selected Products | Item Total | Tax | Final Total |
|---|---|---:|---:|---:|
| TD-PRICE-001 | Onesie | $7.99 | $0.64 | $8.63 |
| TD-PRICE-002 | Bike Light | $9.99 | $0.80 | $10.79 |
| TD-PRICE-003 | Backpack | $29.99 | $2.40 | $32.39 |
| TD-PRICE-004 | Backpack + Bike Light | $39.98 | $3.20 | $43.18 |
| TD-PRICE-005 | All six products | $129.94 | $10.40 | $140.34 |

Tax values are rounded to two decimal places.

# 5. Test User Accounts

SauceDemo provides predefined accounts for testing different application behaviors.

All six accounts use the following password:

`secret_sauce`

| User ID | Username | Account Type | Testing Purpose |
|---|---|---|---|
| USER-001 | standard_user | Standard | Baseline functional testing |
| USER-002 | locked_out_user | Locked Out | Authentication validation |
| USER-003 | problem_user | Problem | Functional and UI defect testing |
| USER-004 | performance_glitch_user | Performance | Response-time and timeout testing |
| USER-005 | error_user | Error | Error-related functional testing |
| USER-006 | visual_user | Visual | Visual regression testing |

Important: The accounts are not interchangeable. Tests should verify the intended behavior of each account independently. Known account-specific issues are documented in TS-009.

# 6. Test Suites & Test Cases

# TS-001: Authentication & Login

**Test Suite ID:** TS-001

**Objective:** Verify login functionality, authentication validation, error messages, and login form interaction.

### Test Scenario SC-001: Valid Authentication

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-LOGIN-001 | Login with standard user | Login page is open. | 1. Enter `standard_user`.<br>2. Enter `secret_sauce`.<br>3. Click Login. | User is redirected to `/inventory.html`. Products page is displayed. | High |
| TC-LOGIN-002 | Login with problem user | Login page is open. | 1. Enter `problem_user`.<br>2. Enter password.<br>3. Click Login. | Authentication succeeds and Inventory page opens. | High |
| TC-LOGIN-003 | Login with performance user | Login page is open. | 1. Enter `performance_glitch_user`.<br>2. Enter password.<br>3. Click Login. | Authentication succeeds and Inventory page eventually loads. | High |
| TC-LOGIN-004 | Login with error user | Login page is open. | 1. Enter `error_user`.<br>2. Enter password.<br>3. Click Login. | Authentication succeeds and Inventory page opens. | High |
| TC-LOGIN-005 | Login with visual user | Login page is open. | 1. Enter `visual_user`.<br>2. Enter password.<br>3. Click Login. | Authentication succeeds and Inventory page opens. | High |

### Test Scenario SC-002: Invalid Credentials

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-LOGIN-006 | Invalid username | Login page is open. | 1. Enter `invalid_user`.<br>2. Enter `secret_sauce`.<br>3. Click Login. | Error: `Epic sadface: Username and password do not match any user in this service` | High |
| TC-LOGIN-007 | Invalid password | Login page is open. | 1. Enter `standard_user`.<br>2. Enter `wrong_password`.<br>3. Click Login. | Invalid credentials error is displayed. | High |
| TC-LOGIN-008 | Username with incorrect case | Login page is open. | 1. Enter `STANDARD_USER`.<br>2. Enter password.<br>3. Click Login. | Authentication is rejected. | Medium |
| TC-LOGIN-009 | Username with leading/trailing spaces | Login page is open. | 1. Enter ` standard_user `.<br>2. Enter password.<br>3. Click Login. | Verify actual authentication behavior. Invalid credentials should not be accepted unless the application explicitly normalizes the input. | Medium |
| TC-LOGIN-010 | Both credentials invalid | Login page is open. | 1. Enter invalid username.<br>2. Enter invalid password.<br>3. Click Login. | Authentication error is displayed. | Medium |

### Test Scenario SC-003: Empty Credentials

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-LOGIN-011 | Empty username and password | Login page is open. | 1. Leave both fields empty.<br>2. Click Login. | Error: `Epic sadface: Username is required` | High |
| TC-LOGIN-012 | Empty username | Login page is open. | 1. Leave username empty.<br>2. Enter valid password.<br>3. Click Login. | Error: `Epic sadface: Username is required` | High |
| TC-LOGIN-013 | Empty password | Login page is open. | 1. Enter valid username.<br>2. Leave password empty.<br>3. Click Login. | Error: `Epic sadface: Password is required` | High |

### Test Scenario SC-004: Locked User

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-LOGIN-014 | Login with locked-out user | Login page is open. | 1. Enter `locked_out_user`.<br>2. Enter password.<br>3. Click Login. | Error: `Epic sadface: Sorry, this user has been locked out.` | High |
| TC-LOGIN-015 | Dismiss login error | An authentication error is displayed. | 1. Click error close icon. | Error notification disappears. | Low |
| TC-LOGIN-016 | Retry login after invalid attempt | Login page is open. | 1. Enter invalid credentials.<br>2. Submit.<br>3. Dismiss error.<br>4. Enter valid credentials.<br>5. Submit. | User successfully enters Inventory page. | Medium |

### Test Scenario SC-005: Login Form Interaction

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-LOGIN-017 | Login using Enter key | Login page is open. | 1. Enter valid username.<br>2. Enter valid password.<br>3. Press Enter. | Login form is submitted successfully. | Medium |
| TC-LOGIN-018 | Verify password masking | Login page is open. | 1. Enter password. | Password characters are masked. | Low |
| TC-LOGIN-019 | Verify login page initial state | Browser opens login page. | 1. Inspect username field.<br>2. Inspect password field.<br>3. Inspect Login button. | Login form elements are visible and usable. | Medium |

# TS-002: Inventory & Products

**Test Suite ID:** TS-002

**Objective:** Validate the inventory page, product catalog, product information, sorting, and inventory interactions.

### Test Scenario SC-006: Product Listing

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-INV-001 | Verify inventory page | User is logged in as standard_user. | 1. Open Inventory page.<br>2. Verify page heading. | Heading `Products` is displayed. | High |
| TC-INV-002 | Verify product count | Inventory page is open. | 1. Count displayed products. | Exactly six products are displayed. | High |
| TC-INV-003 | Verify product names | Inventory page is open. | 1. Read all displayed product names.<br>2. Compare with reference catalog. | All six product names match the product catalog. | High |
| TC-INV-004 | Verify product prices | Inventory page is open. | 1. Read all product prices.<br>2. Compare with reference data. | All six prices match the documented catalog. | High |
| TC-INV-005 | Verify product descriptions | Inventory page is open. | 1. Inspect each product description. | Each product displays its corresponding description. | Medium |
| TC-INV-006 | Verify product images | Inventory page is open. | 1. Inspect all six product images. | Each product displays the corresponding image. | Medium |

### Test Scenario SC-007: Product Information

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-INV-007 | Verify product name and price consistency | Inventory page is open. | 1. Select each product.<br>2. Compare its name and price with the reference catalog. | Product names and prices are consistent with the catalog. | High |
| TC-INV-008 | Verify Add to Cart buttons | Inventory page is open. | 1. Inspect each product card.<br>2. Verify its action button. | Each product has an available Add to Cart action. | High |

### Test Scenario SC-008: Product Sorting

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-INV-009 | Sort by Name A-Z | Inventory page is open. | 1. Open sort dropdown.<br>2. Select Name (A to Z). | Products are sorted alphabetically ascending. | Medium |
| TC-INV-010 | Sort by Name Z-A | Inventory page is open. | 1. Open sort dropdown.<br>2. Select Name (Z to A). | Products are sorted alphabetically descending. | Medium |
| TC-INV-011 | Sort by Price Low-High | Inventory page is open. | 1. Open sort dropdown.<br>2. Select Price (low to high). | Products are sorted by ascending price. | Medium |
| TC-INV-012 | Sort by Price High-Low | Inventory page is open. | 1. Open sort dropdown.<br>2. Select Price (high to low). | Products are sorted by descending price. | Medium |
| TC-INV-013 | Verify sorting with equal prices | Inventory page is open. | 1. Select Price Low-High.<br>2. Inspect the two $15.99 products. | Both products appear in the correct price group. Their relative order is not assumed. | Low |

# TS-003: Product Details

**Test Suite ID:** TS-003

**Objective:** Verify product detail navigation, displayed product information, and cart interactions from the detail page.

### Test Scenario SC-009: Product Navigation

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-PD-001 | Open Backpack details | Inventory page is open. | 1. Click Sauce Labs Backpack. | Backpack detail page opens. | High |
| TC-PD-002 | Open Bike Light details | Inventory page is open. | 1. Click Sauce Labs Bike Light. | Bike Light detail page opens. | High |
| TC-PD-003 | Open Bolt T-Shirt details | Inventory page is open. | 1. Click Sauce Labs Bolt T-Shirt. | Correct product detail page opens. | High |
| TC-PD-004 | Open Fleece Jacket details | Inventory page is open. | 1. Click Sauce Labs Fleece Jacket. | Correct product detail page opens. | High |
| TC-PD-005 | Open Onesie details | Inventory page is open. | 1. Click Sauce Labs Onesie. | Correct product detail page opens. | High |
| TC-PD-006 | Open Red T-Shirt details | Inventory page is open. | 1. Click Test.allTheThings() T-Shirt (Red). | Correct product detail page opens. | High |

### Test Scenario SC-010: Product Details Validation

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-PD-007 | Verify detail page information | Product detail page is open. | 1. Verify product name.<br>2. Verify description.<br>3. Verify price.<br>4. Verify image. | Information matches the selected product. | High |
| TC-PD-008 | Add product from detail page | Product detail page is open. | 1. Click Add to Cart. | Product is added and button state changes to Remove. | High |
| TC-PD-009 | Return to inventory | Product detail page is open. | 1. Click Back to products. | User returns to Inventory page. | Medium |
| TC-PD-010 | Verify detail page cart state | Product has been added from detail page. | 1. Navigate back to product details. | Product cart state is consistent with the shopping cart. | Medium |

# TS-004: Shopping Cart

**Test Suite ID:** TS-004

**Objective:** Validate product selection, cart quantity, product removal, and cart navigation.

### Test Scenario SC-011: Add Products to Cart

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-CART-001 | Add Backpack | Inventory page is open. | 1. Click Add to Cart on Backpack. | Backpack is added to cart. | High |
| TC-CART-002 | Add Bike Light | Inventory page is open. | 1. Click Add to Cart on Bike Light. | Bike Light is added to cart. | High |
| TC-CART-003 | Add multiple products | Inventory page is open. | 1. Add Backpack.<br>2. Add Bike Light.<br>3. Add Onesie. | All three products are added. | High |
| TC-CART-004 | Add all six products | Inventory page is open. | 1. Add all six products. | All six products are added to cart. | High |
| TC-CART-005 | Verify button state after adding | Product is added. | 1. Inspect selected product button. | Add to Cart changes to Remove. | Medium |

### Test Scenario SC-012: Remove Products from Cart

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-CART-006 | Remove one product | At least one product is in cart. | 1. Open cart.<br>2. Click Remove. | Selected product is removed. | High |
| TC-CART-007 | Remove all products | Multiple products are in cart. | 1. Open cart.<br>2. Remove each product. | Cart becomes empty. | High |
| TC-CART-008 | Remove product from inventory | Product has been added. | 1. Return to Inventory.<br>2. Click Remove on selected product. | Product is removed from cart. | Medium |

### Test Scenario SC-013: Cart Validation

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-CART-009 | Verify cart badge | Product has been added. | 1. Inspect cart badge. | Badge displays correct item count. | High |
| TC-CART-010 | Verify cart product details | Cart contains products. | 1. Open cart.<br>2. Inspect product names, quantities and prices. | Cart contents match selected products. | High |
| TC-CART-011 | Verify empty cart | Cart is empty. | 1. Open cart. | No product entries are displayed. | Medium |
| TC-CART-012 | Verify cart quantity after removal | Two products are in cart. | 1. Remove one product.<br>2. Inspect badge. | Badge reflects remaining quantity. | Medium |

### Test Scenario SC-014: Cart Navigation

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-CART-013 | Open cart page | User is on Inventory page. | 1. Click cart icon. | Cart page opens. | High |
| TC-CART-014 | Continue shopping | Cart page is open. | 1. Click Continue Shopping. | User returns to Inventory page. | Medium |
| TC-CART-015 | Start checkout from cart | Cart contains at least one product. | 1. Click Checkout. | Checkout Information page opens. | High |

# TS-005: Checkout Information

**Test Suite ID:** TS-005

**Objective:** Validate customer information input, mandatory fields, and checkout form behavior.

### Test Scenario SC-015: Valid Customer Information

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-CHK-001 | Checkout with valid information | Cart contains at least one product. | 1. Click Checkout.<br>2. Enter First Name: John.<br>3. Enter Last Name: Doe.<br>4. Enter Postal Code: 12345.<br>5. Click Continue. | User proceeds to Checkout Overview. | High |
| TC-CHK-002 | Verify entered customer information | Checkout Information page is open. | 1. Enter valid customer information.<br>2. Inspect field values before submitting. | All values appear in their corresponding fields. | High |

### Test Scenario SC-016: Mandatory Field Validation

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-CHK-003 | Empty first name | Checkout Information page is open. | 1. Leave First Name empty.<br>2. Fill Last Name and Postal Code.<br>3. Click Continue. | Error: `Error: First Name is required` | High |
| TC-CHK-004 | Empty last name | Checkout Information page is open. | 1. Fill First Name.<br>2. Leave Last Name empty.<br>3. Fill Postal Code.<br>4. Click Continue. | Error: `Error: Last Name is required` | High |
| TC-CHK-005 | Empty postal code | Checkout Information page is open. | 1. Fill First Name and Last Name.<br>2. Leave Postal Code empty.<br>3. Click Continue. | Error: `Error: Postal Code is required` | High |
| TC-CHK-006 | All fields empty | Checkout Information page is open. | 1. Leave all fields empty.<br>2. Click Continue. | Error: `Error: First Name is required` | High |

### Test Scenario SC-017: Input Validation

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-CHK-007 | Enter numeric first name | Checkout Information page is open. | 1. Enter numeric value in First Name.<br>2. Fill other fields.<br>3. Continue. | Record actual validation behavior. | Low |
| TC-CHK-008 | Enter special characters | Checkout Information page is open. | 1. Enter special characters in customer fields.<br>2. Submit. | Record actual input acceptance and behavior. | Low |
| TC-CHK-009 | Enter long customer names | Checkout Information page is open. | 1. Enter long strings in name fields.<br>2. Submit. | Application handles input without unexpected UI failure. | Low |
| TC-CHK-010 | Cancel checkout | Checkout Information page is open. | 1. Click Cancel. | User returns to Inventory page. | Medium |

# TS-006: Checkout Overview

**Test Suite ID:** TS-006

**Objective:** Validate order summary, product prices, payment information, tax calculation, and final total.

### Test Scenario SC-018: Order Summary

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-OV-001 | Verify selected products | Checkout Overview is open. | 1. Inspect displayed products.<br>2. Compare with cart contents. | All selected products are displayed. | High |
| TC-OV-002 | Verify product quantities | Checkout Overview is open. | 1. Inspect quantity for each item. | Each selected item has the expected quantity. | High |
| TC-OV-003 | Verify payment information | Checkout Overview is open. | 1. Inspect Payment Information. | Payment information displays `SauceCard #31337`. | Medium |
| TC-OV-004 | Verify shipping information | Checkout Overview is open. | 1. Inspect Shipping Information. | Shipping information displays `Free Pony Express Delivery`. | Medium |

### Test Scenario SC-019: Price Calculation

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-OV-005 | Verify single product subtotal | Backpack is selected. | 1. Complete checkout information.<br>2. Inspect Item Total. | Item Total is $29.99. | High |
| TC-OV-006 | Verify multiple product subtotal | Backpack and Bike Light are selected. | 1. Complete checkout information.<br>2. Inspect Item Total. | Item Total is $39.98. | High |
| TC-OV-007 | Verify all products subtotal | All six products are selected. | 1. Complete checkout information.<br>2. Inspect Item Total. | Item Total is $129.94. | High |

### Test Scenario SC-020: Tax Calculation

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-OV-008 | Verify tax for one product | Backpack is selected. | 1. Navigate to Checkout Overview.<br>2. Inspect tax. | Tax is $2.40. | High |
| TC-OV-009 | Verify tax for multiple products | Backpack and Bike Light are selected. | 1. Navigate to Checkout Overview.<br>2. Inspect tax. | Tax is $3.20. | High |
| TC-OV-010 | Verify tax for all products | All six products are selected. | 1. Navigate to Checkout Overview.<br>2. Inspect tax. | Tax is $10.40. | High |
| TC-OV-011 | Verify final total | All six products are selected. | 1. Inspect Item Total.<br>2. Inspect Tax.<br>3. Inspect Total. | Total is $140.34. | High |
| TC-OV-012 | Cancel checkout overview | Checkout Overview is open. | 1. Click Cancel. | User returns to Inventory page. | Medium |

# TS-007: Order Completion

**Test Suite ID:** TS-007

**Objective:** Validate successful order submission and order confirmation.

### Test Scenario SC-021: Complete Purchase

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-ORD-001 | Complete purchase with one product | Checkout Overview contains Backpack. | 1. Click Finish. | Order completion page opens. | High |
| TC-ORD-002 | Complete purchase with multiple products | Checkout Overview contains multiple products. | 1. Click Finish. | Order completion page opens successfully. | High |
| TC-ORD-003 | Complete purchase with all products | All six products are listed. | 1. Verify all products.<br>2. Click Finish. | Order is completed successfully. | High |

### Test Scenario SC-022: Order Confirmation

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-ORD-004 | Verify confirmation heading | Order has been completed. | 1. Inspect confirmation heading. | `Thank you for your order!` is displayed. | High |
| TC-ORD-005 | Verify confirmation message | Order has been completed. | 1. Inspect confirmation message. | `Your order has been dispatched, and will arrive just as fast as the pony can get there!` is displayed. | Medium |
| TC-ORD-006 | Verify Back Home button | Order completion page is open. | 1. Click Back Home. | User returns to Inventory page. | High |
| TC-ORD-007 | Verify cart after completion | Order has been completed. | 1. Inspect cart badge.<br>2. Open Inventory. | Completed cart is cleared. | Medium |

# TS-008: Navigation & Session

**Test Suite ID:** TS-008

**Objective:** Validate navigation menu functionality, logout, application reset, and session-related behavior.

### Test Scenario SC-023: Navigation Menu

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-NAV-001 | Open navigation menu | User is logged in. | 1. Click menu icon. | Navigation menu opens. | Medium |
| TC-NAV-002 | Close navigation menu | Navigation menu is open. | 1. Click Close Menu. | Navigation menu closes. | Low |
| TC-NAV-003 | Open About page | Navigation menu is open. | 1. Click About. | Sauce Labs website opens. | Medium |

### Test Scenario SC-024: Logout

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-NAV-004 | Logout from application | User is logged in. | 1. Open navigation menu.<br>2. Click Logout. | User is redirected to Login page. | High |
| TC-NAV-005 | Access inventory after logout | User has logged out. | 1. Navigate directly to `/inventory.html`. | Protected page is not accessible without authentication. | High |
| TC-NAV-006 | Login again after logout | User has logged out. | 1. Enter valid credentials.<br>2. Click Login. | User can log in again successfully. | Medium |

### Test Scenario SC-025: Application State

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-NAV-007 | Reset application state | At least one product is in cart. | 1. Open menu.<br>2. Click Reset App State. | Cart and application state return to their initial state. | High |
| TC-NAV-008 | Verify cart after reset | Application state was reset. | 1. Inspect cart badge.<br>2. Open cart. | Cart is empty. | High |
| TC-NAV-009 | Verify product buttons after reset | Application state was reset. | 1. Open Inventory page.<br>2. Inspect product buttons. | Product buttons return to Add to Cart. | Medium |
| TC-NAV-010 | Verify browser Back navigation | User navigated between application pages. | 1. Navigate to Product Details.<br>2. Use browser Back. | Previous page is displayed without unexpected application errors. | Low |

# TS-009: User-Specific Behavior & Defect Testing

**Test Suite ID:** TS-009

**Objective:** Validate account-specific application behavior and identify intentionally introduced functional and visual defects.

These tests are particularly important because SauceDemo provides different user personas with different application behavior.

A defect observed for one account should not automatically be assumed to affect all accounts.

## 9.1 Problem User

**Account:** `problem_user`

### Test Scenario SC-026: Problem User Behavior

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Observed Behavior to Verify | Priority |
|---|---|---|---|---|---|---|
| TC-PROB-001 | Login as problem user | Login page is open. | Enter problem_user and password. Click Login. | Authentication succeeds. | Account can access Inventory. | High |
| TC-PROB-002 | Verify product images | Logged in as problem_user. | Inspect all product images. | Images should correspond to products. | Image mismatches have been reported. | Medium |
| TC-PROB-003 | Verify product navigation | Inventory page is open. | Click each product name. | Correct product details should open. | Incorrect product-detail mappings have been reported. | High |
| TC-PROB-004 | Add all products to cart | Inventory page is open. | Attempt to add all six products. | Every product should be added. | Some products have been reported as unresponsive. | High |
| TC-PROB-005 | Remove product from cart | Cart contains a product. | Click Remove. | Product should be removed. | Removal problems have been reported. | High |
| TC-PROB-006 | Sort products | Inventory page is open. | Try all four sorting options. | Products should follow selected sort order. | Sorting defects have been reported. | Medium |
| TC-PROB-007 | Verify checkout Last Name field | Checkout Information is open. | Enter First Name, Last Name and Postal Code. | Each field should accept its own value. | Last Name input problems have been reported. | Critical |
| TC-PROB-008 | Verify About navigation | Logged in as problem_user. | Open menu and click About. | About link should navigate correctly. | Broken About navigation has been reported for this account. | Medium |

## 9.2 Performance Glitch User

**Account:** `performance_glitch_user`

### Test Scenario SC-027: Performance Behavior

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-PERF-001 | Login response time | Login page is open. | 1. Start timer.<br>2. Log in.<br>3. Measure time until Inventory is usable. | Login eventually succeeds within the defined test timeout. | High |
| TC-PERF-002 | Inventory loading | User is logged in. | 1. Measure Inventory loading time.<br>2. Wait for products to appear. | Inventory eventually becomes usable. | High |
| TC-PERF-003 | Product navigation under delay | Inventory page is open. | 1. Open product details.<br>2. Observe page loading. | Product detail page eventually becomes usable. | Medium |
| TC-PERF-004 | Add product under delayed behavior | Inventory page is open. | 1. Click Add to Cart.<br>2. Wait for cart update. | Product is added successfully. | High |
| TC-PERF-005 | Complete checkout under delayed behavior | Cart contains a product. | 1. Complete checkout.<br>2. Continue through all checkout steps. | Purchase workflow completes successfully. | High |

Performance assertions should use measured response times and an explicitly defined timeout. Avoid fixed sleep statements.

## 9.3 Error User

**Account:** `error_user`

### Test Scenario SC-028: Error User Behavior

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Observed Behavior to Verify | Priority |
|---|---|---|---|---|---|---|
| TC-ERR-001 | Login as error user | Login page is open. | Enter error_user and password. Click Login. | Authentication succeeds. | Inventory page opens. | High |
| TC-ERR-002 | Verify product details | Inventory page is open. | Open product details. | Correct product information should appear. | Product information inconsistencies have been reported. | Medium |
| TC-ERR-003 | Add products to cart | Inventory page is open. | Try adding all six products. | All products should be added. | Some Add to Cart failures have been reported. | High |
| TC-ERR-004 | Verify Last Name validation | Checkout Information is open. | Leave Last Name empty and submit valid other fields. | Last Name should be required. | Missing Last Name validation has been reported. | Critical |
| TC-ERR-005 | Finish purchase | Checkout Overview is open. | Click Finish. | Order confirmation should appear. | Finish action failures have been reported. | Critical |
| TC-ERR-006 | Verify checkout input behavior | Checkout Information is open. | Enter special characters into fields. | Actual validation behavior is documented. | Missing format validation has been reported. | Medium |

## 9.4 Visual User

**Account:** `visual_user`

### Test Scenario SC-029: Visual Behavior

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Observed Behavior to Verify | Priority |
|---|---|---|---|---|---|---|
| TC-VIS-001 | Verify product images | Logged in as visual_user. | Inspect all six product images. | Images correspond to product names. | Image inconsistencies have been reported. | Medium |
| TC-VIS-002 | Verify cart icon alignment | Inventory page is open. | Inspect cart icon position. | Cart icon is correctly positioned. | Layout inconsistencies have been reported. | Low |
| TC-VIS-003 | Verify price sorting Low-High | Inventory page is open. | Select Price Low-High. | Correct ascending price order. | Sorting issues have been reported. | Medium |
| TC-VIS-004 | Verify price sorting High-Low | Inventory page is open. | Select Price High-Low. | Correct descending price order. | Sorting issues have been reported. | Medium |
| TC-VIS-005 | Verify checkout layout | Checkout page is open. | Inspect Checkout button placement. | Layout is consistent with baseline. | Layout differences have been reported. | Low |
| TC-VIS-006 | Verify product price consistency | Inventory and Checkout Overview are available. | Compare selected product prices between pages. | Prices should remain consistent. | Price inconsistencies have been reported. | High |
| TC-VIS-007 | Visual regression comparison | User is logged in. | Capture screenshots of Inventory, Cart and Checkout. | Screenshots match approved baseline images, except documented intentional differences. | Differences are recorded for review. | Medium |

---

# 7. Additional Cross-Module Test Scenarios

These tests validate behavior across multiple application modules rather than testing only one page.

## TS-010: End-to-End Shopping Workflow

**Objective:** Validate complete user journeys from login to order confirmation.

| Test Case ID | Test Scenario | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-E2E-001 | Purchase one product | Standard user account. | Login → Add Backpack → Cart → Checkout → Enter information → Continue → Finish. | Purchase is completed and confirmation is displayed. | High |
| TC-E2E-002 | Purchase multiple products | Standard user account. | Login → Add Backpack and Bike Light → Complete checkout. | Both products appear in order summary and order completes. | High |
| TC-E2E-003 | Purchase all products | Standard user account. | Login → Add all six products → Complete checkout. | All six products appear and final total is $140.34. | High |
| TC-E2E-004 | Remove item before checkout | Standard user account. | Add two products → Remove one → Checkout. | Only remaining product is included in order. | High |
| TC-E2E-005 | Cancel checkout and continue shopping | Standard user account. | Add product → Open cart → Checkout → Cancel. | User returns to Inventory and can continue shopping. | Medium |
| TC-E2E-006 | Reset and perform new purchase | Standard user account. | Add products → Reset App State → Add a new product → Checkout. | Only newly selected products are included. | High |

# 8. Test Data Management

## 8.1 Login Test Data

| Data ID | Username | Password | Expected Result |
|---|---|---|---|
| TD-LOGIN-001 | standard_user | secret_sauce | Successful login |
| TD-LOGIN-002 | locked_out_user | secret_sauce | Login blocked |
| TD-LOGIN-003 | problem_user | secret_sauce | Successful login |
| TD-LOGIN-004 | performance_glitch_user | secret_sauce | Successful login with delay |
| TD-LOGIN-005 | error_user | secret_sauce | Successful login |
| TD-LOGIN-006 | visual_user | secret_sauce | Successful login |
| TD-LOGIN-007 | invalid_user | wrong_password | Invalid credentials |
| TD-LOGIN-008 | Empty | Empty | Username required |
| TD-LOGIN-009 | standard_user | Empty | Password required |

## 8.2 Checkout Test Data

| Data ID | First Name | Last Name | Postal Code | Test Purpose |
|---|---|---|---|---|
| TD-CHK-001 | John | Doe | 12345 | Valid checkout |
| TD-CHK-002 | Empty | Doe | 12345 | Missing first name |
| TD-CHK-003 | John | Empty | 12345 | Missing last name |
| TD-CHK-004 | John | Doe | Empty | Missing postal code |
| TD-CHK-005 | Empty | Empty | Empty | All fields empty |
| TD-CHK-006 | 12345 | Doe | 12345 | Numeric first name |
| TD-CHK-007 | John | 12345 | 12345 | Numeric last name |
| TD-CHK-008 | John | Doe | ABCDE | Alphabetic postal code |
| TD-CHK-009 | @#$% | !@#$ | 12345 | Special characters |
| TD-CHK-010 | Long string | Long string | 12345 | Long input values |

Note: For TD-CHK-006 through TD-CHK-010, the purpose is to document actual application behavior. These are exploratory validation cases, not assumptions that SauceDemo must reject every value.

# 9. Defect Management

Defects should be documented separately from test cases.

A test case describes expected behavior. A defect report documents an observed deviation from that behavior.

## 9.1 Defect Report Template

| Attribute | Description |
|---|---|
| Defect ID | Unique defect identifier |
| Summary | Short defect description |
| Related Test Case ID | Associated test case |
| Affected User | Relevant test account |
| Preconditions | Initial conditions |
| Steps to Reproduce | Reproducible instructions |
| Expected Result | Expected behavior |
| Actual Result | Observed behavior |
| Severity | Critical / High / Medium / Low |
| Priority | High / Medium / Low |
| Environment | Browser and operating system |
| Evidence | Screenshot, video, or trace |
| Status | New / Active / Resolved / Closed |

## 9.2 Known Defect Areas to Validate

The following are reported problem areas, not defects independently confirmed during this documentation exercise.

| Defect Reference | Affected User | Defect Area | Related Test Cases |
|---|---|---|---|
| BUG-SD-001 | problem_user | Product image mismatch | TC-PROB-002 |
| BUG-SD-002 | problem_user | Product detail navigation | TC-PROB-003 |
| BUG-SD-003 | problem_user | Add to Cart functionality | TC-PROB-004 |
| BUG-SD-004 | problem_user | Checkout Last Name field | TC-PROB-007 |
| BUG-SD-005 | error_user | Add to Cart functionality | TC-ERR-003 |
| BUG-SD-006 | error_user | Last Name validation | TC-ERR-004 |
| BUG-SD-007 | error_user | Finish button functionality | TC-ERR-005 |
| BUG-SD-008 | visual_user | Product sorting | TC-VIS-003 / TC-VIS-004 |
| BUG-SD-009 | visual_user | Product price consistency | TC-VIS-006 |

The defect references above are project tracking identifiers. They are not official Sauce Labs issue numbers.

# 10. Test Execution Management

## 10.1 Execution Status

| Status | Description |
|---|---|
| Not Run | Test has not been executed. |
| In Progress | Test execution is ongoing. |
| Passed | Actual result matches expected result. |
| Failed | Actual result differs from expected result. |
| Blocked | Test cannot be executed due to a blocking issue. |
| Not Applicable | Test is not applicable to the current execution. |

## 10.2 Test Execution Record

| Test Case ID | Execution Status | Actual Result | Tester | Defect ID |
|---|---|---|---|---|
| TC-LOGIN-001 | Not Run | - | - | - |
| TC-LOGIN-014 | Not Run | - | - | - |
| TC-INV-002 | Not Run | - | - | - |
| TC-INV-011 | Not Run | - | - | - |
| TC-PD-001 | Not Run | - | - | - |
| TC-CART-003 | Not Run | - | - | - |
| TC-CHK-001 | Not Run | - | - | - |
| TC-OV-011 | Not Run | - | - | - |
| TC-ORD-001 | Not Run | - | - | - |
| TC-PROB-004 | Not Run | - | - | - |
| TC-ERR-005 | Not Run | - | - | - |
| TC-VIS-007 | Not Run | - | - | - |
| TC-E2E-003 | Not Run | - | - | - |

# 11. Test Case Traceability

Every automated test should be traceable to its corresponding Test Case ID.

| Test Case ID | Test Case Name | Automation Reference |
|---|---|---|
| TC-LOGIN-001 | Login with valid credentials | Login test |
| TC-LOGIN-014 | Login with locked-out user | Login negative test |
| TC-INV-002 | Verify product count | Inventory test |
| TC-INV-011 | Sort products by price | Inventory sorting test |
| TC-PD-001 | Open product details | Product details test |
| TC-CART-003 | Add multiple products | Cart test |
| TC-CHK-001 | Checkout with valid information | Checkout test |
| TC-OV-011 | Verify final total | Checkout calculation test |
| TC-ORD-001 | Complete purchase | Order completion test |
| TC-PROB-004 | Problem user cart behavior | User-specific test |
| TC-E2E-003 | Purchase all six products | End-to-end test |

# 12. Automation Strategy

The test cases documented in this repository will gradually be implemented using Playwright and TypeScript.

The automation implementation will focus on:

- Page Object Model (POM)
- Reusable fixtures and test hooks
- Centralized test data
- Data-driven testing
- Positive and negative testing
- Assertions and validation
- Cross-browser execution
- Screenshot and trace collection
- Allure reporting
- Continuous Integration and Continuous Delivery (CI/CD)

## 12.1 Test Script Naming Convention

Each automated test should include its Test Case ID.

Example:

```typescript
test('TC-LOGIN-001: Login with valid credentials', async ({ page }) => {
    // Arrange
    await loginPage.navigateToLoginPage();

    // Act
    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );

    // Assert
    await expect(page).toHaveURL(/inventory/);
});
```

# 13. Test Coverage & Project Roadmap

| Area | Design Status | Automation Status |
|---|---|---|
| Authentication | Documented | Planned |
| Inventory | Documented | Planned |
| Product Details | Documented | Planned |
| Shopping Cart | Documented | Planned |
| Checkout Information | Documented | Planned |
| Checkout Overview | Documented | Planned |
| Order Completion | Documented | Planned |
| Navigation & Session | Documented | Planned |
| User-Specific Behavior | Documented | Planned |
| End-to-End Workflows | Documented | Planned |

## 13.1 Roadmap

- [x] Define Test Plan.
- [x] Identify Test Suites.
- [x] Define Test Scenarios.
- [x] Document Test Cases.
- [x] Identify predefined user accounts.
- [x] Document actual product catalog and prices.
- [x] Define checkout calculation reference data.
- [x] Define execution and defect management attributes.
- [ ] Execute all documented manual test cases.
- [ ] Verify and update known defect observations.
- [ ] Expand boundary and exploratory testing.
- [ ] Implement Playwright test scripts.
- [ ] Implement Page Object Model.
- [ ] Implement reusable fixtures.
- [ ] Integrate Allure reporting.
- [ ] Configure CI/CD pipeline.
- [ ] Establish regression test execution.

# 14. Project Status

**Current Phase:** Test Design and Documentation.

This repository is an evolving QA Engineering project.

The documentation serves as the initial reference for manual test execution, defect reporting, and future Playwright automation.

Test cases and expected results may be refined as the application is explored and actual execution results are collected.

---

## Author

**Abolfazl Heidari**

**Project:** SauceDemo – Test Management & Test Automation

**Application Under Test:** https://www.saucedemo.com/
