# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: NewItem.spec.js >> Adding a new Item : Alberta address 1
- Location: tests\NewItem.spec.js:10:1

# Error details

```
Error: Playwright Test did not expect test() to be called here.
Most common reasons include:
- You are calling test() in a configuration file.
- You are calling test() in a file that is imported by the configuration file.
- You have two different versions of @playwright/test. This usually happens
  when one of the dependencies in your package.json depends on @playwright/test.
- You are calling test() from an async test.describe() block. Only sync ones are supported.
```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - generic [ref=f1e2]:
    - banner [ref=f1e3]:
      - generic [ref=f1e6]:
        - navigation "Main" [ref=f1e7]:
          - list [ref=f1e8]:
            - listitem [ref=f1e9]:
              - link "Home" [ref=f1e10] [cursor=pointer]:
                - /url: /
            - listitem [ref=f1e16]:
              - link "Manage Controls" [ref=f1e17] [cursor=pointer]:
                - /url: /manage-control/dealerships
            - listitem [ref=f1e20]:
              - link "Manage Account" [ref=f1e21] [cursor=pointer]:
                - /url: /users
            - listitem [ref=f1e28]:
              - link "Manage Products" [ref=f1e29] [cursor=pointer]:
                - /url: /product-catalogue-dashboard
            - listitem [ref=f1e34]:
              - link "Automation" [ref=f1e35] [cursor=pointer]:
                - /url: /automation
            - listitem [ref=f1e39]:
              - link "Reports" [ref=f1e40] [cursor=pointer]:
                - /url: /reporting-and-analytics
        - generic [ref=f1e43]:
          - button "Help" [ref=f1e44] [cursor=pointer]
          - link "Report an Issue (39)" [ref=f1e48] [cursor=pointer]:
            - /url: /en-US/report-an-issue
            - generic [aria-hidden] [ref=f1e51]: "39"
            - text: Report an Issue (39)
          - group "Language" [ref=f1e52]:
            - button "English" [pressed] [ref=f1e53]: EN
            - button "Français" [ref=f1e54] [cursor=pointer]: FR
          - button "Logout" [ref=f1e55] [cursor=pointer]
      - generic [ref=f1e62]:
        - link [ref=f1e63] [cursor=pointer]:
          - /url: /
          - img "TELUS" [ref=f1e64]
        - generic [ref=f1e65]:
          - generic [ref=f1e66]: Welcome,
          - button "Asfand Yar" [ref=f1e67] [cursor=pointer]
    - generic [ref=f1e69]:
      - generic [ref=f1e71]:
        - heading "Order Summary" [level=2] [ref=f1e75]
        - progressbar [ref=f1e78]:
          - list [ref=f1e80]:
            - listitem "Quote" [level=2] [ref=f1e81]:
              - generic [ref=f1e86]:
                - generic [ref=f1e87]: Step 1
                - generic [ref=f1e88]: Quote
            - listitem "Additional Customer Information" [level=2] [ref=f1e90]:
              - generic [ref=f1e95]:
                - generic [ref=f1e96]: Step 2
                - generic [ref=f1e97]: Additional Customer Information
            - listitem "Installation" [level=2] [ref=f1e99]:
              - generic [ref=f1e104]:
                - generic [ref=f1e105]: Step 3
                - generic [ref=f1e106]: Installation
            - listitem "Order Summary" [level=2] [ref=f1e108]:
              - generic [ref=f1e114]:
                - generic [ref=f1e115]: Step 4
                - generic [ref=f1e116]: Order Summary
        - separator [ref=f1e119]
      - generic "orderSummaryVul Panel" [ref=f1e127]:
        - button "Order Summary" [expanded] [ref=f1e129] [cursor=pointer]
        - generic "orderSummaryVul SubPanel" [ref=f1e133]:
          - generic [ref=f1e134]:
            - text: Attachments
            - generic [ref=f1e142]:
              - paragraph [ref=f1e143]:
                - generic [ref=f1e144]:
                  - strong [ref=f1e145]: "Note:"
                  - text: Please use this section to upload the required Approvals & Documentation.
              - paragraph [ref=f1e146]:
                - strong [ref=f1e148]: Required Approvals & Documentation
              - paragraph [ref=f1e149]:
                - generic [ref=f1e150]:
                  - text: If Fibre Internet 5G selected please attach the eligibility approval
                  - strong [ref=f1e151]: (mandatory)
                  - text: Click
                  - link [ref=f1e152] [cursor=pointer]:
                    - /url: https://docs.google.com/forms/d/e/1FAIpQLScGWTjdYboFEZwom1sFvezKZrsKOBHq4sIX-S8Du2XMzUlStw/viewform
                    - strong [ref=f1e154]: here
                  - text: for Fibre Internet 5G request form.
                  - strong [ref=f1e155]: HBB Director Approval
              - paragraph [ref=f1e156]: "Home-Based Business (HBB) orders involving a Consumer to Business conversion require Director approval for both:"
              - list [ref=f1e158]:
                - listitem [ref=f1e159]:
                  - paragraph [ref=f1e168]: Move-In Move-Out (MIMO)
                - listitem [ref=f1e169]:
                  - paragraph [ref=f1e178]: Order Base Drop (OBD)
              - paragraph [ref=f1e179]:
                - strong [ref=f1e181]: 2nd Path Director Approval
              - paragraph [ref=f1e182]: Any order requiring a second path (A second path is an extra fibre connection added to an address that already has fibre in use) must receive Director approval.
              - paragraph [ref=f1e183]:
                - strong [ref=f1e185]: Sales Order Confirmation (SOC) / First 90 Quote
              - paragraph [ref=f1e186]: "A Sales Order Confirmation (SOC) / First 90 Quote that includes the customer's approval is:"
              - list [ref=f1e188]:
                - listitem [ref=f1e189]:
                  - paragraph [ref=f1e198]: Mandatory for TDE SMB Sales
                - listitem [ref=f1e199]:
                  - paragraph [ref=f1e208]: Optional for all other sales channels
              - paragraph
            - generic [ref=f1e209]:
              - separator [ref=f1e210]
              - generic [ref=f1e212]:
                - generic [ref=f1e214]:
                  - button "Choose File :"
                  - generic [ref=f1e215] [cursor=pointer]: "Choose File :"
                - button "Upload" [ref=f1e220] [cursor=pointer]
          - generic [ref=f1e222]:
            - generic "customerInformationVulcan Panel" [ref=f1e223]:
              - button "Customer Information" [ref=f1e225] [cursor=pointer]
            - generic "Fibre Internet Panel" [ref=f1e226]:
              - button "Fibre Internet" [ref=f1e228] [cursor=pointer]
            - generic "additionalCustomerInformation Panel" [ref=f1e229]:
              - button "Additional Customer Information" [ref=f1e231] [cursor=pointer]
            - generic "vulcanInstallation Panel" [ref=f1e232]:
              - button "Installation" [ref=f1e234] [cursor=pointer]
    - generic [ref=f1e235]:
      - img "Telus logo" [ref=f1e236]
      - generic [ref=f1e237]: © 2026 TELUS Communications Inc.
  - generic [ref=f1e241]:
    - generic [ref=f1e243]:
      - generic [ref=f1e244]: Due Monthly
      - generic [ref=f1e245]: $0.00
      - generic [ref=f1e247]: Before taxes
    - generic [ref=f1e249]:
      - generic [ref=f1e250]: Due Now
      - generic [ref=f1e251]: $0.00
      - generic [ref=f1e253]: Before taxes
    - button "Back" [ref=f1e254] [cursor=pointer]
    - button "Submit" [active] [ref=f1e255] [cursor=pointer]
```

# Test source

```ts
  1  | // const test = require("@playwright/test");
  2  | const { test } = require('./fixtures/loginfixture.js');
  3  | const expect = require("@playwright/test");
  4  | const users = require('../data/NewItem.json');
  5  | //importing class
  6  | const Dashboard = require('../pages/dashboard');
  7  | //import for process.env values
  8  | require('dotenv').config();
  9  | for (const user of users ){
  10 | test(`Adding a new Item : ${user.name}`, async ({ loggedinPage }) => {
  11 |     test.setTimeout(90000);
  12 |     // creating class variables 
  13 |     // const login = new Login(page);
  14 |     // await login.goto();
  15 |     // await login.loginuser(`${process.env.USER_EMAIL}`, `${process.env.USER_PASSWORD}`);
  16 |     const page = loggedinPage;
  17 |     const dashboard = new Dashboard(page);
  18 |     const check = await dashboard.isloaded();
  19 |     console.log("Dashboard is loaded", check);
  20 |     //assuming user is logged in 
  21 |     await dashboard.completefirststep(user);
  22 |     //first step completed
  23 |     await dashboard.completeSecondStep(user);
  24 |     //second step completed
  25 |     // await page.pause();
  26 |     await dashboard.completeThirdStep(user);
  27 |     //third step completed
  28 |     await dashboard.completeFourthStep();
  29 |     
  30 |     console.log("All steps completed");
> 31 |     expect(await page.getByRole('button', { name: 'New Order' })).toBeVisible({timeout:50000});
     |     ^ Error: Playwright Test did not expect test() to be called here.
  32 | 
  33 | })}
```