const { test, expect } = require("@playwright/test");

test('Handling frames', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const frame = page.frameLocator("#courses-iframe");
    // await page.pause();
    // await frame.getByRole('link', { name: 'Home' }).click();
    await frame.getByRole('link', { name: 'Courses', exact: true }).click();
    await frame.getByRole('button', { name: 'More' }).isVisible();
    await frame.getByRole('button', { name: 'More' }).click();
    // await page.waitForLoadState('networkidle');
    // await frame.getByRole('link', { name: 'Blog' }).click();
    //     await frame.getByRole('link', { name: 'Blog' }).waitFor({ state: 'visible', timeout: 30000 });

})

test("Handling shadow doms", async ({ page }) => {
    await page.goto("https://selectorshub.com/xpath-practice-page/");
    const shadowhostOpen = page.locator("#userName");
    // await page.pause();
    //open shadow dom elements
    await shadowhostOpen.locator("#kils").fill("Qasim");
    await shadowhostOpen.locator("#pizza").fill("Pepperoni");
    //closed shadow dom elements
    // const shadowhostclose2 = page.locator("#concepts"); shadowhostclose2
    // await shadowhostclose2.locator("#training").fill("123 ABC");

    // const shadowhostClose = page.locator("#userPass");
    // await shadowhostClose.locator("#pwd").fill("123456");
})

test("Using JavaScript executor", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // Get page title
    const title = await page.evaluate(() => {return document.title;
    });
    console.log("Page title:", title);
    // Scroll to bottom
    await page.evaluate(() => { window.scrollTo(0, document.body.scrollHeight);
    });
    // Get element text using JavaScript
    await page.locator("#displayed-text").fill("Muhammad Qasim");
    const text = await page.locator("#displayed-text").evaluate(element => {return element.value;
    });
    console.log("Input value:", text);
});

test("Handling dynamic elements", async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // Scroll to bottom
    await page.evaluate(() => { window.scrollTo(0, document.body.scrollHeight);
    });
    // console.log(window.document.body.scrollHeight);
    const height = await page.evaluate(() => {return document.body.scrollHeight;
    });
    console.log("Page height:", height);
    const input = page.locator("#displayed-text");
    await expect(input).toBeVisible();
    await page.getByRole('button', { name: 'Hide' }).click();
    await expect(input).toBeHidden();
    // Show input again
    await page.getByRole('button', { name: 'Show' }).click();
    await expect(input).toBeVisible();
    // Interact with dynamically displayed element
    await input.fill("Muhammad Qasim");
});