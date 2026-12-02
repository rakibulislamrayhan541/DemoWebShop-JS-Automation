# Demo Web Shop - QA Portfolio (Manual & Selenium JS Automation)

A complete Software Quality Assurance (SQA) project for [Demo Web Shop](https://demowebshop.tricentis.com/), combining comprehensive **Manual Test Cases** and an end-to-end **UI Automation Framework** built with **JavaScript (Node.js)**, **Selenium WebDriver**, and **Mocha** using the **Page Object Model (POM)** design pattern.

## Tech Stack & Tools
* **Language:** JavaScript (Node.js)
* **Automation Tool:** Selenium WebDriver
* **Test Runner:** Mocha
* **Design Pattern:** Page Object Model (POM)
* **Manual Test Documentation:** Microsoft Excel (`.xlsx`)

## Project Structure
```text
DemoWebShop-JS-Automation/
├── manual-test-cases/
│   └── DemoWebShop_TestCases.xlsx  # Detailed manual test cases
├── pages/
│   ├── HomePage.js                 # Home page locators & actions
│   ├── LoginPage.js                # Login page locators & actions
│   ├── CartPage.js                 # Product cart & guest checkout actions
│   └── CheckoutPage.js             # Billing, shipping & order confirmation actions
├── tests/
│   ├── loginTest.js                # Negative login validation test
│   └── orderTest.js                # End-to-End search-to-order automation test
├── .gitignore
└── package.json


## API & HTTP Testing (Postman)

* **Collection:** `api-testing-postman/DemoWebShop-API-HTTP-Tests.postman_collection.json` (6 HTTP requests covering `GET`, `POST`, `HEAD`, and `DELETE`)
* **Environment:** `api-testing-postman/DemoWebShop_Env.postman_environment.json`
* **Runner Report Screenshot:** `api-testing-postman/runner-results.png`

### Execution Summary & Key Observation
* **Test Run Result:** 11 total assertions — **10 passed**, **1 failed** (`06_Unsupported_DELETE_Method_Check`).
* **Security / HTTP Method Observation:** Sending a `DELETE` request returned HTTP `200 OK` instead of the expected `404 Not Found` or `405 Method Not Allowed`, indicating that unsupported/unexpected HTTP methods are not strictly blocked with `404`/`405` responses.