const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const test = base.test.extend({
  // Fixture 1: a ready login page
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);          // the test runs here
  },

  // Fixture 2: depends on Fixture 1
  loggedInPage: async ({ loginPage, page }, use) => {
    await loginPage.login('standard_user');
    await page.waitForURL(/inventory/);
    await use(page);
  },
});

module.exports = { test, expect: base.expect };