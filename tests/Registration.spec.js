const { test } = require('@playwright/test');

const NewUser = require('../pages/newuser');

// require('dotenv').config();
//COmment2

test('Registration', async ({ page }) => {

    const newuser = new NewUser(page);

    await newuser.goto();

    await newuser.createNewUser(
        "Sales Manager",
        "QA",
        "Qasim",
        `sqatester277+${Date.now()}@gmail.com`,
        "0312345678",
        "Test1092",
        "Alberta",
        "7X",
        "XDTD2",
        "Outlet6611",
        "QA manager",
        "qamanager@gmail.com"
    )

    // await newuser.handleRecaptcha(page);
 await page.pause();
});