const { test, expect } = require('../fixtures/restaurant_base.js');

test('see products', async ({ loggedInPage }) => {
  console.log('TABLE    [test] customer is eating: checking the Products title');
  await expect(loggedInPage.locator('.title')).toHaveText('Products');
  console.log('TABLE    [test] customer finished eating');
});

test('locked user sees an error', async ({ loginPage }) => {
  console.log('TABLE    [test] customer ordered only the login screen');
  await loginPage.login('locked_out_user');
  await expect(loginPage.error).toContainText('locked out');
});