# Cypress Tests for SauceDemo Login

This README explains the Cypress end‑to‑end tests written for validating the login functionality of **SauceDemo**. These tests are contained in the file `login.cy.js`.

## 📌 Test Overview

The test suite covers multiple login scenarios:

### ✔ 1. Successful Login

Validates that a user with correct credentials (`standard_user / secret_sauce`) can log in and is redirected to the products page.

### 🔒 2. Locked‑out User

Checks that attempting to log in with the `locked_out_user` displays the correct error message.

### ❌ 3. Invalid Credentials

Tests incorrect username and incorrect password cases, ensuring the app shows the appropriate error message.

### ⚠ 4. Empty Input Fields

Ensures that submitting the login form with empty username or empty password shows the correct validation errors.

### 🧪 5. Problem User

Logs in with `problem_user` and checks that item images attempt to load (known issue in SauceDemo test data).

### 🐢 6. Performance Glitch User

Logs in with `performance_glitch_user` and allows extended load time to verify page navigation.

---

## 📂 Project File Location

Your test file:

```
cypress/e2e/login.cy.js
```

## 🚀 Running the Tests

Open Cypress UI:

```bash
npx cypress open
```

Run tests headlessly:

```bash
npx cypress run
```

## 🧰 Example Test Snippet

Here’s one of the test patterns used:

```js
yt('Should login successfully with valid credentials', () => {
  cy.get('[data-test="username"]').type('standard_user');
  cy.get('[data-test="password"]').type('secret_sauce');
  cy.get('[data-test="login-button"]').click();
  cy.url().should('include', '/inventory.html');
});
```

## 🔧 Configuration

Ensure `cypress.config.js` includes your base URL:

```js
export default {
  e2e: {
    baseUrl: 'https://www.saucedemo.com/',
  },
};
```

## 📌 Recommended .gitignore

```
cypress/screenshots/
cypress/videos/
```

## 📚 Useful References

* Cypress Documentation
* SauceDemo Test App

---

If you'd like this README expanded with screenshots, CI integration (GitHub Actions), or additional test breakdowns, just tell me!
