# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: NewItem.spec.js >> Adding a new Item : Alberta address 1
- Location: tests\NewItem.spec.js:9:1

# Error details

```
Test timeout of 50000ms exceeded.
```

```
Error: locator.fill: Test timeout of 50000ms exceeded.
Call log:
  - waiting for locator('#lastNameVulcan')
    - locator resolved to <input value="" type="Text" id="lastNameVulcan" name="lastNameVulcan" class="frg-input-field color-light"/>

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
        - heading "Quote" [level=2] [ref=f1e75]
        - progressbar [ref=f1e78]:
          - list [ref=f1e80]:
            - listitem "Quote" [level=2] [ref=f1e81]:
              - generic [ref=f1e87]:
                - generic [ref=f1e88]: Step 1
                - generic [ref=f1e89]: Quote
            - listitem "Additional Customer Information" [level=2] [ref=f1e91]:
              - generic [ref=f1e96]:
                - generic [ref=f1e97]: Step 2
                - generic [ref=f1e98]: Additional Customer Information
            - listitem "Installation" [level=2] [ref=f1e100]:
              - generic [ref=f1e105]:
                - generic [ref=f1e106]: Step 3
                - generic [ref=f1e107]: Installation
            - listitem "Order Summary" [level=2] [ref=f1e109]:
              - generic [ref=f1e114]:
                - generic [ref=f1e115]: Step 4
                - generic [ref=f1e116]: Order Summary
        - separator [ref=f1e119]
      - generic "customerInformationVulcan Panel" [ref=f1e127]:
        - button "Customer Information" [expanded] [ref=f1e129] [cursor=pointer]
        - generic "customerInformationVulcan SubPanel" [ref=f1e133]:
          - generic [ref=f1e134]:
            - heading "Business Type*" [level=4] [ref=f1e137]
            - radiogroup [ref=f1e140]:
              - radio "Business Regular" [ref=f1e141] [cursor=pointer]
              - radio "Business Personal / Sole Proprietor" [checked] [ref=f1e150] [cursor=pointer]
              - radio "Non-Profit Orgs" [ref=f1e160] [cursor=pointer]
          - generic [ref=f1e168]:
            - heading "First Name*" [level=4] [ref=f1e171]
            - textbox [active] [ref=f1e174]: QA
          - generic [ref=f1e175]:
            - heading "Last Name*" [level=4] [ref=f1e178]
            - textbox [ref=f1e181]
          - generic [ref=f1e182]:
            - heading "Trade Name or OA Name" [level=4] [ref=f1e185]
            - textbox [ref=f1e188]
          - generic [ref=f1e189]:
            - heading "Driver's License Number*" [level=4] [ref=f1e192]
            - textbox [ref=f1e195]
          - generic [ref=f1e196]:
            - heading "Date of Birth*" [level=4] [ref=f1e199]
            - generic [ref=f1e203]:
              - alert [ref=f1e204]
              - textbox [ref=f1e205]
          - generic [ref=f1e211]:
            - checkbox "Customer authorized TELUS to perform a Hard Credit Check" [ref=f1e212]
            - generic [ref=f1e213] [cursor=pointer]: Customer authorized TELUS to perform a Hard Credit Check
          - generic [ref=f1e214]:
            - generic [ref=f1e215]: Signing Authority
            - paragraph [ref=f1e225]:
              - generic [ref=f1e226]:
                - strong [ref=f1e227]: "Note:"
                - text: This is the person who will be responsible for signing the contract.
            - generic [ref=f1e228]:
              - heading "First Name*" [level=4] [ref=f1e231]
              - textbox [ref=f1e234]
            - generic [ref=f1e235]:
              - heading "Last Name*" [level=4] [ref=f1e238]
              - textbox [ref=f1e241]
            - generic [ref=f1e242]:
              - heading "Telephone Number*" [level=4] [ref=f1e245]
              - spinbutton [ref=f1e248]
            - generic [ref=f1e249]:
              - heading "Is this a Mobile Phone?*" [level=4] [ref=f1e252]
              - radiogroup [ref=f1e255]:
                - radio "Yes" [ref=f1e256] [cursor=pointer]
                - radio "No" [ref=f1e265] [cursor=pointer]
            - generic [ref=f1e273]:
              - heading "Email Address*" [level=4] [ref=f1e276]
              - textbox [ref=f1e279]
            - generic [ref=f1e280]:
              - heading "Re-enter E-mail*" [level=4] [ref=f1e283]
              - textbox [ref=f1e286]
          - generic [ref=f1e287]:
            - heading "Is this a new or existing customer? *" [level=4] [ref=f1e290]
            - radiogroup [ref=f1e293]:
              - radio "New" [ref=f1e294] [cursor=pointer]
              - radio "Existing" [ref=f1e303] [cursor=pointer]
          - generic [ref=f1e311]:
            - heading "Select the products to add*" [level=4] [ref=f1e313]
            - group [ref=f1e315]:
              - checkbox "Fibre Internet" [ref=f1e318] [cursor=pointer]
              - checkbox "Copper Internet" [ref=f1e327] [cursor=pointer]
              - checkbox "Business Wifi" [ref=f1e336] [cursor=pointer]
              - checkbox "TELUS Secure Business" [ref=f1e345] [cursor=pointer]
              - checkbox "Business Optik TV" [ref=f1e354] [cursor=pointer]
              - checkbox "Office Phone" [ref=f1e363] [cursor=pointer]
          - generic [ref=f1e370]:
            - heading "Is this a residential or commercial premise? *" [level=4] [ref=f1e373]
            - radiogroup [ref=f1e376]:
              - radio "No" [ref=f1e377] [cursor=pointer]
              - radio "Yes - residential" [ref=f1e386] [cursor=pointer]
              - radio "Yes - commercial" [ref=f1e395] [cursor=pointer]
          - generic [ref=f1e403]:
            - heading "Customer Activation Language*" [level=4] [ref=f1e406]
            - radiogroup [ref=f1e409]:
              - radio "English" [ref=f1e410] [cursor=pointer]
              - radio "French" [ref=f1e419] [cursor=pointer]
    - generic [ref=f1e427]:
      - img "Telus logo" [ref=f1e428]
      - generic [ref=f1e429]: © 2026 TELUS Communications Inc.
  - generic [ref=f1e433]:
    - generic [ref=f1e435]:
      - generic [ref=f1e436]: Due Monthly
      - generic [ref=f1e437]: $0.00
      - generic [ref=f1e439]: Before taxes
    - generic [ref=f1e441]:
      - generic [ref=f1e442]: Due Now
      - generic [ref=f1e443]: $0.00
      - generic [ref=f1e445]: Before taxes
    - button "Save and Continue later" [ref=f1e446] [cursor=pointer]
    - button "Continue" [ref=f1e447] [cursor=pointer]
```

# Test source

```ts
  1   | const { expect } = require("@playwright/test");
  2   | 
  3   | // const user = {
  4   | //     // streetNumber: "123",
  5   | //     // streetName: "random street",
  6   | //     // unitNumber: "123",
  7   | //     // unitType: "Basement",
  8   | //     // city: "Lahore",
  9   | //     // province: "Alberta",
  10  | //     // postalCode: "R5G 0A1",
  11  | // //     useremail: `qasnovia+${Date.now()}@gmail.com`,
  12  | // // }
  13  | class Dashboard {
  14  |     constructor(page) {
  15  |         this.page = page;
  16  |         this.useremail = `qasnovia+${Date.now()}@gmail.com`;
  17  |         this.accessNowButton = page.getByRole('button', { name: 'Access Now' }).first();
  18  |     }
  19  | 
  20  |     async isloaded() {
  21  |         await this.accessNowButton.waitFor({ state: 'visible', timeout: 30000 });
  22  |         await expect(this.accessNowButton).toBeVisible();
  23  |         return await this.accessNowButton.isVisible();
  24  |     }
  25  |     async completefirststep(data) {
  26  |         // const page = this.page;
  27  |         await this.page.getByRole('button', { name: 'Access Now' }).first().click();
  28  |         await this.page.getByRole('button', { name: 'Initial Details' }).isVisible();
  29  |         await this.page.getByRole('radio', { name: 'No' }).click();
  30  |         await this.page.getByText('Service Address').isVisible();
  31  |         await this.page.locator('#streetNumber_VUL').fill(data.streetNumber);
  32  |         await this.page.locator('#streetName_VUL').fill(data.streetName);
  33  |         await this.page.locator('#unitNumber_VUL').fill(data.unitNumber);
  34  |         await this.page.locator('#unitType_VUL').selectOption(data.unitType);
  35  |         await this.page.locator('#city_VUL').fill(data.city);
  36  |         await this.page.locator('#province_VUL').selectOption(data.province);
  37  |         await this.page.locator('#postalCode_VUL').fill(data.postalCode);
  38  |         await this.page.getByRole('button', { name: 'New Order' }).click();
  39  |     }
  40  |     async completeSecondStep(data) {
  41  |         // const page = this.page;
  42  |         await this.page.getByText('Business Type*').waitFor({ state: 'visible', timeout: 30000 });
  43  |         await expect(this.page.getByText('Business Type*')).toBeVisible();
  44  | 
  45  |         await this.page.getByRole('radio', { name: 'Business Personal / Sole' }).click();
  46  |         await this.page.locator('#firstNameVulcan').fill('QA');
> 47  |         await this.page.locator('#lastNameVulcan').fill('Test');
      |                                                    ^ Error: locator.fill: Test timeout of 50000ms exceeded.
  48  |         await this.page.locator('#tradeNameORoAName').fill('QA Test Business');
  49  |         await this.page.locator('#driverLicenseNumberVulcan').fill('123456789');
  50  |         await this.page.getByRole('textbox').nth(4).fill('04/07/2003');
  51  |         await this.page.getByRole('checkbox', { name: 'Customer authorized TELUS to' }).check();
  52  |         await this.page.locator('#firstNameVUL').fill('QA');
  53  |         await this.page.locator('#lastNameVUL').fill('Test');
  54  |         await this.page.locator('#telephoneNumberVUL').fill('1234567890');
  55  |         // await this.page.getByRole('button', { name: 'Next' }).click();
  56  |         await this.page.locator('fieldset[name="isThisaMobileNumberVUL"]').getByRole('radio', { name: 'Yes' }).click();
  57  |         await this.page.locator('#emailAddressVUL').fill(this.useremail);
  58  |         await this.page.locator('#reEnterEmailVUL').fill(this.useremail);
  59  |         await this.page.getByRole('radio', { name: 'New' }).click();
  60  |         await this.page.getByRole('checkbox', { name: 'Fibre Internet' }).check();
  61  |         await this.page.locator('fieldset[name="commercialPremise"]').getByRole('radio', { name: 'No' }).click();
  62  |         // await this.page.locator('fieldset[name="newWirelineService"]').getByRole('radio', { name: 'No' }).click();
  63  |         await this.page.getByRole('radio', { name: 'English' }).click();
  64  |         await expect(this.page.getByRole('button', { name: 'Fibre Internet' })).toBeVisible();
  65  |         await this.page.getByRole('button', { name: 'Continue', exact: true }).click();
  66  | 
  67  |         await this.page.getByRole('button', { name: 'Proceed with order' }).waitFor({ state: 'visible', timeout: 30000 });
  68  |         await expect(this.page.getByRole('button', { name: 'Proceed with order' })).toBeVisible();
  69  |         await this.page.getByRole('button', { name: 'Proceed with order' }).click();
  70  |         await expect(this.page.getByRole('button', { name: 'Additional Customer' })).toBeVisible();
  71  |     }
  72  |     async completeThirdStep(data) {
  73  |         // const page = this.page;
  74  |         await this.page.getByRole('checkbox', { name: 'Same as Signing Authority' }).check();
  75  |         await expect(this.page.locator('#firstName_administratorContactVulcan')).toHaveValue('QA');
  76  |         await expect(this.page.locator('#lastName_administratorContactVulcan')).toHaveValue('Test');
  77  |         await expect(this.page.locator('#phoneNumber_administratorContactVulcan')).toHaveValue('1234567890');
  78  |         await expect(this.page.locator('fieldset[name="isThisaMobileNumberVUL_administratorContactVulcan"]').getByRole('radio', { name: 'Yes' })).toBeChecked();
  79  |         await expect(this.page.locator('#customerEmailAddress_administratorContactVulcan')).toHaveValue(this.useremail);
  80  |         console.log("Email is", this.useremail);
  81  |         await this.page.getByRole('checkbox', { name: 'Same as Admin Contact' }).check();
  82  | 
  83  |         await expect(this.page.locator('#firstName_onSiteContactVulcan')).toHaveValue('QA');
  84  |         await expect(this.page.locator('#lastName_onSiteContactVulcan')).toHaveValue('Test');
  85  |         await expect(this.page.locator('#phoneNumber_onSiteContactVulcan')).toHaveValue('1234567890');
  86  |         await expect(this.page.locator('fieldset[name="isThisaMobileNumberVUL_onSiteContactVulcan"]').getByRole('radio', { name: 'Yes' })).toBeChecked();
  87  |         console.log("Email is", this.useremail);
  88  |         console.log(
  89  |             await this.page.locator('#customerEmailAddress_onSiteContactValcun').count()
  90  |         );
  91  |         await expect(this.page.locator('#customerEmailAddress_onSiteContactValcun')).toHaveValue(this.useremail);
  92  |         await this.page.locator('#hoursOfOperation_onSiteContactVulcan').fill('9:00 AM - 5:00 PM');
  93  |         // await page.pause();
  94  |         await this.page.locator('#firstName_emergencyContactDetailsVulcan').fill('QA'
  95  | 
  96  |         );
  97  |         await this.page.locator('#lastName_emergencyContactDetailsVulcan').fill('Test');
  98  |         await this.page.locator('#positionOrTitle_emergencyContactDetailsVulcan').fill('Manager');
  99  |         await this.page.locator('#premiseContactNumber_emergencyContactDetailsVulcan').fill('1234567890');
  100 |         await this.page.locator('#extension_emergencyContactDetailsVulcan').fill('123');
  101 |         await this.page.locator('#secondaryContact_emergencyVulcan').fill('9876543210');
  102 |         // await page.pause();
  103 |         await this.page.getByRole('checkbox', { name: 'Same as Service Address' }).click();
  104 | 
  105 | 
  106 |         await expect(this.page.locator('#locationTbawUrpIS3MSMAiuqDnPTstreetNumber_serviceOrShippingAddressVulcan')).toHaveValue(data.streetNumber);
  107 |         await expect(this.page.locator('#streetName_serviceOrShippingAddressVulcan')).toHaveValue(data.streetName);
  108 |         await expect(this.page.locator('#unitNumber_serviceOrShippingAddressVulcan')).toHaveValue(data.unitNumber);
  109 |         await expect(this.page.locator('#city_serviceOrShippingAddressVulcan')).toHaveValue(data.city);
  110 |         await expect(this.page.locator('#province_serviceOrShippingAddressVulcan')).toHaveValue(data.province);
  111 |         await expect(this.page.locator('#postalCode_serviceOrShippingAddressVulcan')).toHaveValue(data.postalCode);
  112 | 
  113 |         await this.page.getByRole('checkbox', { name: 'Same as Shipping Address' }).click();
  114 | 
  115 | 
  116 |         await expect(this.page.locator('#location4gQcz3TZCBwqNvtP8lAwgQstreetNumber_billingAddressVulcan')).toHaveValue(data.streetNumber);
  117 |         await expect(this.page.locator('#streetName_billingAddressVulcan')).toHaveValue(data.streetName);
  118 |         await expect(this.page.locator('#unitNumber_billingAddressVulcan')).toHaveValue(data.unitNumber);
  119 |         await expect(this.page.locator('#city_billingAddressVulcan')).toHaveValue(data.city);
  120 |         await expect(this.page.locator('#province_billingAddressVulcan')).toHaveValue(data.province);
  121 |         await expect(this.page.locator('#postalCode_billingAddressVulcan')).toHaveValue(data.postalCode);
  122 |         await this.page.getByRole('button', { name: 'Continue', exact: true }).click();
  123 |         await expect(await this.page.getByRole('button', { name: 'Installation' })).toBeVisible();
  124 | 
  125 |     }
  126 |     async completeFourthStep() {
  127 |         // const page = this.page;
  128 |         await this.page.getByRole('textbox').first().click();
  129 |         // await this.page.pause();
  130 | 
  131 |         const availableDates = this.page.getByRole('option').and(this.page.locator('[aria-disabled="false"]')
  132 |         );
  133 | 
  134 |         await availableDates.first().click();
  135 | 
  136 |         await this.page.getByRole('textbox').nth(1).click();
  137 | 
  138 |         await availableDates.nth(2).click();
  139 | 
  140 |         // await this.page.getByRole('option', { name: 'Choose Thursday, December 17th,' }).click();
  141 |         await this.page.locator('#customerHoursOfAvailabilityVulcan').fill('9');
  142 |         await this.page.getByRole('radio', { name: 'Morning 8:00AM - 12:00PM' }).click();
  143 |         await this.page.getByRole('button', { name: 'Continue', exact: true }).click();
  144 |         // await this.page.pause();
  145 |         await expect(this.page.getByRole('button', { name: 'Order Summary' })).toBeVisible();
  146 |         await this.page.getByRole('button', { name: 'Submit' }).click();
  147 |         // await this.page.pause();
```