# SauceDemo – Test Management & Test Automation

![Testing](https://img.shields.io/badge/Testing-Functional%20%7C%20Regression-blue)
![Application](https://img.shields.io/badge/Application-SauceDemo-green)
![Framework](https://img.shields.io/badge/Automation-Playwright-45ba4b)
![Language](https://img.shields.io/badge/Language-TypeScript-blue)
![Status](https://img.shields.io/badge/Project-Test%20Design-orange)

A structured QA Engineering project for testing the [SauceDemo](https://www.saucedemo.com/) e-commerce web application.

This repository contains a detailed Test Plan, Test Suites, Test Scenarios, Test Cases, Test Data and a test automation strategy.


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

## 1.1 Project Objectives

- Design comprehensive test scenarios based on the actual application functionality.
- Organize test cases into structured test suites.
- Document preconditions, test data, execution steps, and expected results.
- Cover positive, negative, and boundary conditions.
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
    +-- TS-008: End-to-End Shopping Workflow
        +-- SC-023: Complete Shopping Journey
        +-- SC-024: Shopping Workflow with Cart Modifications
    
   
    
 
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


# 4 Product Catalog

The following six products form the initial reference dataset for inventory, cart, sorting, and checkout tests.

| Product ID | Product Name | Price (USD) | Category |
|---|---|---:|---|
| PROD-001 | Sauce Labs Backpack | $29.99 | Backpack |
| PROD-002 | Sauce Labs Bike Light | $9.99 | Accessory |
| PROD-003 | Sauce Labs Bolt T-Shirt | $15.99 | Clothing |
| PROD-004 | Sauce Labs Fleece Jacket | $49.99 | Clothing |
| PROD-005 | Sauce Labs Onesie | $7.99 | Clothing |
| PROD-006 | Test.allTheThings() T-Shirt (Red) | $15.99 | Clothing |





# 5. Test Suites & Test Cases

## TS-001: Authentication & Login

**Test Suite ID:** TS-001

**Objective:** Verify login functionality, authentication validation, error messages, and login form interaction.

### Test Scenario SC-001: Valid Authentication

| Test Case ID | Test Case Name | Preconditions | Test Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-LOGIN-001 | Login with standard user | Login page is open. | 1. Enter `standard_user`.<br>2. Enter `secret_sauce`.<br>3. Click Login. | User is redirected to `/inventory.html`. Products page is displayed. | High |
| TC-LOGIN-002 | Login with problem user | Login page is open. | 1. Enter `problem_user`.<br>2. Enter password.<br>3. Click Login. | Authentication succeeds and Inventory page opens. | High |
| TC-LOGIN-003 | Login with performance user | Login page is open. | 1. Enter `performance_glitch_user`.<br>2. Enter password.<br>3. Click Login. | Authentication succeeds and Inventory page eventually loads. | High |
| TC-LOGIN-004 | Login with error user | Login page is open. | 1. Enter `error_user`.<br>2. Enter password.<br>3. Click Login. | Authentication succeeds and Inventory page opens. | High |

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


## TS-008: End-to-End Shopping Workflow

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


## Author

**Abolfazl Heidari**

**Project:** SauceDemo – Test Management & Test Automation

**Application Under Test:** https://www.saucedemo.com/
