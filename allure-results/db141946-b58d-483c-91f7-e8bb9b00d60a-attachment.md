# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: NewItem.spec.js >> Adding a new Item
- Location: tests\NewItem.spec.js:8:1

# Error details

```
Error: locator.waitFor: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: 'Access Now' }).first() to be visible
    - waiting for "https://qa.mysalesorders.com/en-US/" navigation to finish...
    - navigated to "https://qa.mysalesorders.com/en-US/"

```

```
Error: browserContext._wrapApiCall: Target page, context or browser has been closed
```