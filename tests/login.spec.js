const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

async function login(page, username, password) {
  await page.locator('#user-name').fill(username);
  await page.locator('#password').fill(password);
  await page.locator('#login-button').click();
}

async function verifyInventory(page) {
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.locator('.title')).toHaveText('Products');
  await expect(page.locator('.inventory_item').first()).toBeVisible();
}

test('ATC-01: Valid login and session persistence', async ({ page }) => {
  await login(page, 'standard_user', 'secret_sauce');
  await verifyInventory(page);

  await page.reload();
  await verifyInventory(page);
});

test('ATC-02: Locked account and unauthorized access', async ({ page }) => {
  await login(page, 'locked_out_user', 'secret_sauce');

  await expect(page.locator('[data-test="error"]'))
    .toHaveText('Epic sadface: Sorry, this user has been locked out.');

  await page.goto('/inventory.html');
  await expect(page.locator('#login-button')).toBeVisible();
  await expect(page).not.toHaveURL(/\/inventory\.html$/);
});

test('ATC-03: Invalid password and successful recovery', async ({ page }) => {
  await login(page, 'standard_user', 'wrong_password');

  await expect(page.locator('[data-test="error"]'))
    .toHaveText('Epic sadface: Username and password do not match any user in this service');

  await expect(page).not.toHaveURL(/\/inventory\.html$/);

  await login(page, 'standard_user', 'secret_sauce');
  await verifyInventory(page);
});