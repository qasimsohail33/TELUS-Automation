# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: NewItem.spec.js >> Adding a new Item
- Location: tests\NewItem.spec.js:8:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  getByRole('button', { name: 'Order Summary' })
Expected: visible
Received: undefined

```

# Test source

```ts
  44  |         await page.getByRole('radio', { name: 'Business Personal / Sole' }).click();
  45  |         await page.locator('#firstNameVulcan').fill('QA');
  46  |         await page.locator('#lastNameVulcan').fill('Test');
  47  |         await page.locator('#tradeNameORoAName').fill('QA Test Business');
  48  |         await page.locator('#driverLicenseNumberVulcan').fill('123456789');
  49  |         await page.getByRole('textbox').nth(4).fill('04/07/2003');
  50  |         await page.getByRole('checkbox', { name: 'Customer authorized TELUS to' }).check();
  51  |         await page.locator('#firstNameVUL').fill('QA');
  52  |         await page.locator('#lastNameVUL').fill('Test');
  53  |         await page.locator('#telephoneNumberVUL').fill('1234567890');
  54  |         // await page.getByRole('button', { name: 'Next' }).click();
  55  |         await page.locator('fieldset[name="isThisaMobileNumberVUL"]').getByRole('radio', { name: 'Yes' }).click();
  56  |         await page.locator('#emailAddressVUL').fill(data.useremail);
  57  |         await page.locator('#reEnterEmailVUL').fill(data.useremail);
  58  |         await page.getByRole('radio', { name: 'New' }).click();
  59  |         await page.getByRole('checkbox', { name: 'Fibre Internet' }).check();
  60  |         await page.locator('fieldset[name="commercialPremise"]').getByRole('radio', { name: 'No' }).click();
  61  |         // await page.locator('fieldset[name="newWirelineService"]').getByRole('radio', { name: 'No' }).click();
  62  |         await page.getByRole('radio', { name: 'English' }).click();
  63  |         await expect(page.getByRole('button', { name: 'Fibre Internet' })).toBeVisible();
  64  |         await page.getByRole('button', { name: 'Continue', exact: true }).click();
  65  | 
  66  |         await page.getByRole('button', { name: 'Proceed with order' }).waitFor({ state: 'visible', timeout: 30000 });
  67  |         await expect(page.getByRole('button', { name: 'Proceed with order' })).toBeVisible();
  68  |         await page.getByRole('button', { name: 'Proceed with order' }).click();
  69  |         await expect(page.getByRole('button', { name: 'Additional Customer' })).toBeVisible();
  70  |     }
  71  |     async completeThirdStep() {
  72  |         const page = this.page;
  73  |         await page.getByRole('checkbox', { name: 'Same as Signing Authority' }).check();
  74  |         await expect(page.locator('#firstName_administratorContactVulcan')).toHaveValue('QA');
  75  |         await expect(page.locator('#lastName_administratorContactVulcan')).toHaveValue('Test');
  76  |         await expect(page.locator('#phoneNumber_administratorContactVulcan')).toHaveValue('1234567890');
  77  |         await expect(page.locator('fieldset[name="isThisaMobileNumberVUL_administratorContactVulcan"]').getByRole('radio', { name: 'Yes' })).toBeChecked();
  78  |         await expect(page.locator('#customerEmailAddress_administratorContactVulcan')).toHaveValue(data.useremail);
  79  |         console.log("Email is", data.useremail);
  80  |         await page.getByRole('checkbox', { name: 'Same as Admin Contact' }).check();
  81  | 
  82  |         await expect(page.locator('#firstName_onSiteContactVulcan')).toHaveValue('QA');
  83  |         await expect(page.locator('#lastName_onSiteContactVulcan')).toHaveValue('Test');
  84  |         await expect(page.locator('#phoneNumber_onSiteContactVulcan')).toHaveValue('1234567890');
  85  |         await expect(page.locator('fieldset[name="isThisaMobileNumberVUL_onSiteContactVulcan"]').getByRole('radio', { name: 'Yes' })).toBeChecked();
  86  |         console.log("Email is", data.useremail);
  87  |         console.log(
  88  |             await page.locator('#customerEmailAddress_onSiteContactValcun').count()
  89  |         );
  90  |         await expect(page.locator('#customerEmailAddress_onSiteContactValcun')).toHaveValue(data.useremail);
  91  |         await page.locator('#hoursOfOperation_onSiteContactVulcan').fill('9:00 AM - 5:00 PM');
  92  |         // await page.pause();
  93  |         await page.locator('#firstName_emergencyContactDetailsVulcan').fill('QA'
  94  | 
  95  |         );
  96  |         await page.locator('#lastName_emergencyContactDetailsVulcan').fill('Test');
  97  |         await page.locator('#positionOrTitle_emergencyContactDetailsVulcan').fill('Manager');
  98  |         await page.locator('#premiseContactNumber_emergencyContactDetailsVulcan').fill('1234567890');
  99  |         await page.locator('#extension_emergencyContactDetailsVulcan').fill('123');
  100 |         await page.locator('#secondaryContact_emergencyVulcan').fill('9876543210');
  101 |         // await page.pause();
  102 |         await page.getByRole('checkbox', { name: 'Same as Service Address' }).click();
  103 | 
  104 | 
  105 |         await expect(page.locator('#locationTbawUrpIS3MSMAiuqDnPTstreetNumber_serviceOrShippingAddressVulcan')).toHaveValue('123');
  106 |         await expect(page.locator('#streetName_serviceOrShippingAddressVulcan')).toHaveValue('random street');
  107 |         await expect(page.locator('#unitNumber_serviceOrShippingAddressVulcan')).toHaveValue('123');
  108 |         await expect(page.locator('#city_serviceOrShippingAddressVulcan')).toHaveValue('Lahore');
  109 |         await expect(page.locator('#province_serviceOrShippingAddressVulcan')).toHaveValue('Alberta');
  110 |         await expect(page.locator('#postalCode_serviceOrShippingAddressVulcan')).toHaveValue('R5G 0A1');
  111 | 
  112 |         await page.getByRole('checkbox', { name: 'Same as Shipping Address' }).click();
  113 | 
  114 | 
  115 |         await expect(page.locator('#location4gQcz3TZCBwqNvtP8lAwgQstreetNumber_billingAddressVulcan')).toHaveValue('123');
  116 |         await expect(page.locator('#streetName_billingAddressVulcan')).toHaveValue('random street');
  117 |         await expect(page.locator('#unitNumber_billingAddressVulcan')).toHaveValue('123');
  118 |         await expect(page.locator('#city_billingAddressVulcan')).toHaveValue('Lahore');
  119 |         await expect(page.locator('#province_billingAddressVulcan')).toHaveValue('Alberta');
  120 |         await expect(page.locator('#postalCode_billingAddressVulcan')).toHaveValue('R5G 0A1');
  121 |         await page.getByRole('button', { name: 'Continue', exact: true }).click();
  122 |         await expect(await page.getByRole('button', { name: 'Installation' })).toBeVisible();
  123 | 
  124 |     }
  125 |     async completeFourthStep() {
  126 |         const page = this.page;
  127 |         await page.getByRole('textbox').first().click();
  128 |         // await page.pause();
  129 |         
  130 |        const availableDates = page.getByRole('option').and(page.locator('[aria-disabled="false"]')
  131 | );
  132 | 
  133 |         await availableDates.first().click();
  134 | 
  135 |         await page.getByRole('textbox').nth(1).click();
  136 |         
  137 |         await availableDates.nth(2).click();
  138 | 
  139 |         // await page.getByRole('option', { name: 'Choose Thursday, December 17th,' }).click();
  140 |         await page.locator('#customerHoursOfAvailabilityVulcan').fill('9');
  141 |         await page.getByRole('radio', { name: 'Morning 8:00AM - 12:00PM' }).click();
  142 |         await page.getByRole('button', { name: 'Continue', exact: true }).click();
  143 |         await page.pause();
> 144 |         await expect(page.getByRole('button', { name: 'Order Summary' })).toBeVisible();
      |                                                                           ^ Error: expect(locator).toBeVisible() failed
  145 |         await page.getByRole('button', { name: 'Submit' }).click();
  146 |         await page.pause();
  147 |     };
  148 | }
  149 | module.exports = Dashboard;
  150 | // Dropdowns , flow automate , iframes , shadow dom , executer , dynamic elements
```