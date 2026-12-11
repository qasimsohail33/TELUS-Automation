# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: NewItem.spec.js >> Adding a new Item : Alberta address 1
- Location: tests\NewItem.spec.js:9:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'New Order' })
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button', { name: 'New Order' }) with timeout 30000ms
  - waiting for getByRole('button', { name: 'New Order' })
    - waiting for "https://qa.mysalesorders.com/en-US/vulcan/Vulcan_Landing_Page" navigation to finish...
    - navigated to "https://qa.mysalesorders.com/en-US/vulcan/Vulcan_Landing_Page"
  - Test ended.

```

```yaml
- banner:
  - navigation "Main":
    - list:
      - listitem:
        - link "Home":
          - /url: /
      - listitem:
        - link "Manage Controls":
          - /url: /manage-control/dealerships
      - listitem:
        - link "Manage Account":
          - /url: /users
      - listitem:
        - link "Manage Products":
          - /url: /product-catalogue-dashboard
      - listitem:
        - link "Automation":
          - /url: /automation
      - listitem:
        - link "Reports":
          - /url: /reporting-and-analytics
  - button "Help"
  - link "Report an Issue (39)":
    - /url: /en-US/report-an-issue
  - group "Language":
    - button "English" [pressed]: EN
    - button "Français": FR
  - button "Logout"
  - link "TELUS":
    - /url: /
    - img "TELUS"
  - text: Welcome,
  - button "Asfand Yar"
- heading "Order Summary" [level=2]
- progressbar:
  - list:
    - listitem "Quote" [level=2]: Step 1 Quote
    - listitem "Additional Customer Information" [level=2]: Step 2 Additional Customer Information
    - listitem "Installation" [level=2]: Step 3 Installation
    - listitem "Order Summary" [level=2]: Step 4 Order Summary
- separator
- button "Order Summary" [expanded]
- text: Attachments
- paragraph:
  - strong: "Note:"
  - text: Please use this section to upload the required Approvals & Documentation.
- paragraph:
  - strong: Required Approvals & Documentation
- paragraph:
  - text: If Fibre Internet 5G selected please attach the eligibility approval
  - strong: (mandatory)
  - text: Click
  - link "here":
    - /url: https://docs.google.com/forms/d/e/1FAIpQLScGWTjdYboFEZwom1sFvezKZrsKOBHq4sIX-S8Du2XMzUlStw/viewform
    - strong: here
  - text: for Fibre Internet 5G request form.
  - strong: HBB Director Approval
- paragraph: "Home-Based Business (HBB) orders involving a Consumer to Business conversion require Director approval for both:"
- list:
  - listitem:
    - paragraph: Move-In Move-Out (MIMO)
  - listitem:
    - paragraph: Order Base Drop (OBD)
- paragraph:
  - strong: 2nd Path Director Approval
- paragraph: Any order requiring a second path (A second path is an extra fibre connection added to an address that already has fibre in use) must receive Director approval.
- paragraph:
  - strong: Sales Order Confirmation (SOC) / First 90 Quote
- paragraph: "A Sales Order Confirmation (SOC) / First 90 Quote that includes the customer's approval is:"
- list:
  - listitem:
    - paragraph: Mandatory for TDE SMB Sales
  - listitem:
    - paragraph: Optional for all other sales channels
- paragraph
- separator
- button "Choose File :"
- text: "Choose File :"
- button "Upload"
- button "Customer Information"
- button "Fibre Internet"
- button "Additional Customer Information"
- button "Installation"
- img "Telus logo"
- text: © 2026 TELUS Communications Inc. Due Monthly $0.00 Before taxes Due Now $0.00 Before taxes
- button "Back"
- button "Submit"
```

# Test source

```ts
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
> 148 |         expect(await this.page.getByRole('button', { name: 'New Order' })).toBeVisible();
      |                                                                            ^ Error: expect(locator).toBeVisible() failed
  149 | 
  150 |     };
  151 | }
  152 | module.exports = Dashboard;
  153 | // Dropdowns , flow automate , iframes , shadow dom , executer , dynamic elements
```