# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: concepts.spec.js >> Handling shadow doms
- Location: tests\concepts.spec.js:18:1

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://selectorshub.com/xpath-practice-page/", waiting until "load"

```

# Test source

```ts
  1  | const { test, expect } = require("@playwright/test");
  2  | 
  3  | test('Handling frames', async ({ page }) => {
  4  | 
  5  |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  6  |     const frame = page.frameLocator("#courses-iframe");
  7  |     // await page.pause();
  8  |     // await frame.getByRole('link', { name: 'Home' }).click();
  9  |     await frame.getByRole('link', { name: 'Courses', exact: true }).click();
  10 |     await frame.getByRole('button', { name: 'More' }).isVisible();
  11 |     await frame.getByRole('button', { name: 'More' }).click();
  12 |     // await page.waitForLoadState('networkidle');
  13 |     // await frame.getByRole('link', { name: 'Blog' }).click();
  14 |     //     await frame.getByRole('link', { name: 'Blog' }).waitFor({ state: 'visible', timeout: 30000 });
  15 | 
  16 | })
  17 | 
  18 | test("Handling shadow doms", async ({ page }) => {
> 19 |     await page.goto("https://selectorshub.com/xpath-practice-page/");
     |                ^ Error: page.goto: Target page, context or browser has been closed
  20 |     const shadowhostOpen = page.locator("#userName");
  21 |     // await page.pause();
  22 |     //open shadow dom elements
  23 |     await shadowhostOpen.locator("#kils").fill("Qasim");
  24 |     await shadowhostOpen.locator("#pizza").fill("Pepperoni");
  25 |     //closed shadow dom elements
  26 |     // const shadowhostclose2 = page.locator("#concepts"); shadowhostclose2
  27 |     // await shadowhostclose2.locator("#training").fill("123 ABC");
  28 | 
  29 |     // const shadowhostClose = page.locator("#userPass");
  30 |     // await shadowhostClose.locator("#pwd").fill("123456");
  31 | })
  32 | 
  33 | test("Using JavaScript executor", async ({ page }) => {
  34 |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  35 |     // Get page title
  36 |     const title = await page.evaluate(() => {return document.title;
  37 |     });
  38 |     console.log("Page title:", title);
  39 |     // Scroll to bottom
  40 |     await page.evaluate(() => { window.scrollTo(0, document.body.scrollHeight);
  41 |     });
  42 |     // Get element text using JavaScript
  43 |     await page.locator("#displayed-text").fill("Muhammad Qasim");
  44 |     const text = await page.locator("#displayed-text").evaluate(element => {return element.value;
  45 |     });
  46 |     console.log("Input value:", text);
  47 | });
  48 | 
  49 | test("Handling dynamic elements", async ({ page }) => {
  50 | 
  51 |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  52 |     // Scroll to bottom
  53 |     await page.evaluate(() => { window.scrollTo(0, document.body.scrollHeight);
  54 |     });
  55 |     // console.log(window.document.body.scrollHeight);
  56 |     const height = await page.evaluate(() => {return document.body.scrollHeight;
  57 |     });
  58 |     console.log("Page height:", height);
  59 |     const input = page.locator("#displayed-text");
  60 |     await expect(input).toBeVisible();
  61 |     await page.getByRole('button', { name: 'Hide' }).click();
  62 |     await expect(input).toBeHidden();
  63 |     // Show input again
  64 |     await page.getByRole('button', { name: 'Show' }).click();
  65 |     await expect(input).toBeVisible();
  66 |     // Interact with dynamically displayed element
  67 |     await input.fill("Muhammad Qasim");
  68 | });
```