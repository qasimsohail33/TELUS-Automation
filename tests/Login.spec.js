const { test , expect } = require('@playwright/test');

const Login = require('../pages/login.js');

require('dotenv').config();

test('Login test', async ({ page }) => {

    const loginPage = new Login(page);

    await loginPage.goto();
    await expect(page).toHaveTitle("Welcome to TELUS Business Service Tool");

    await loginPage.loginuser(
        `${process.env.USER_EMAIL}`, `${process.env.USER_PASSWORD}`
    );
await page.pause();
});