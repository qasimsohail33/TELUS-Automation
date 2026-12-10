
const { test: base, expect } = require('@playwright/test');
const Login = require('../../pages/login');
require('dotenv').config();

exports.test = base.extend({
    loggedinPage: async ({ page }, use) => {
        const loginPage = new Login(page);
        await loginPage.goto();
        await loginPage.loginuser(
            process.env.USER_EMAIL,
            process.env.USER_PASSWORD
        );
        await use(page);
    }

});

exports.expect = expect;
