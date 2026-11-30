const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const test = base.test.extend({
  // Dish 1: the login screen, already open
  loginPage: async ({ page }, use) => {
    console.log('KITCHEN  [loginPage]    preparing the login screen...');
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    console.log('KITCHEN  [loginPage]    login screen is ready');

    await use(loginPage);   // dish goes to the table, the test runs

    console.log('CLEANUP  [loginPage]    closing the login screen');
  },

  // Dish 2: needs Dish 1 first
  loggedInPage: async ({ loginPage, page }, use) => {
    console.log('KITCHEN  [loggedInPage] logging in...');
    await loginPage.login('standard_user');
    await page.waitForURL(/inventory/);
    console.log('KITCHEN  [loggedInPage] logged in, dish is ready');

    await use(page);        // dish goes to the table, the test runs

    console.log('CLEANUP  [loggedInPage] customer leaves the table');
  },
});

module.exports = { test, expect: base.expect };