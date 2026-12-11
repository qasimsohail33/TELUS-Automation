# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.js >> Login test
- Location: tests\Login.spec.js:7:1

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://qa.mysalesorders.com/en-US/login", waiting until "load"

```

# Test source

```ts
  1  | class Login {
  2  |     constructor(page) {
  3  |         this.page = page;
  4  |         this.email = page.getByRole('textbox', { name: 'Email' });
  5  |         this.password = page.getByRole('textbox', { name: 'Password' });
  6  |         this.button = page.getByRole('button', { name: 'Login' });
  7  |     }
  8  | async goto() {
> 9  |     await this.page.goto('https://qa.mysalesorders.com/en-US/login');
     |                     ^ Error: page.goto: Target page, context or browser has been closed
  10 |     await this.email.waitFor({ state: 'visible', timeout: 30000 });
  11 | }
  12 | 
  13 |     async loginuser(email, password) {
  14 |         await this.email.fill(email);
  15 |         await this.password.fill(password);
  16 |         await this.button.click();
  17 |         console.log("User logged in successfully");
  18 |     }
  19 | }
  20 | 
  21 | module.exports = Login;
```