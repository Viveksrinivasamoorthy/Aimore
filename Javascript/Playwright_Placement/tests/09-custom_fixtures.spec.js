const { test, expect } = require('../fixtures/base');

test('valid user sees products', async ({ loggedInPage }) => {
  await expect(loggedInPage.locator('.title')).toHaveText('Products');
});

test('locked user sees an error', async ({ loginPage }) => {
  await loginPage.login('locked_out_user');
  await expect(loginPage.error).toContainText('locked out');
});