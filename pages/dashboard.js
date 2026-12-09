const { expect } = require("@playwright/test");

const data = {
    streetNumber: "123",
    streetName: "random street",
    unitNumber: "123",
    unitType: "Basement",
    city: "Lahore",
    province: "Alberta",
    postalCode: "R5G 0A1",
    useremail: `qasnovia+${Date.now()}@gmail.com`,
}
class Dashboard {
    constructor(page) {
        this.page = page;
        this.accessNowButton = page.getByRole('button', { name: 'Access Now' }).first();
    }

    async isloaded() {
        await this.accessNowButton.waitFor({ state: 'visible', timeout: 30000 });
        await expect(this.accessNowButton).toBeVisible();
        return await this.accessNowButton.isVisible();
    }
    async completefirststep() {
        const page = this.page;
        await page.getByRole('button', { name: 'Access Now' }).first().click();
        await page.getByRole('button', { name: 'Initial Details' }).isVisible();
        await page.getByRole('radio', { name: 'No' }).click();
        await page.getByText('Service Address').isVisible();
        await page.locator('#streetNumber_VUL').fill(data.streetNumber);
        await page.locator('#streetName_VUL').fill(data.streetName);
        await page.locator('#unitNumber_VUL').fill(data.unitNumber);
        await page.locator('#unitType_VUL').selectOption(data.unitType);
        await page.locator('#city_VUL').fill(data.city);
        await page.locator('#province_VUL').selectOption(data.province);
        await page.locator('#postalCode_VUL').fill(data.postalCode);
        await page.getByRole('button', { name: 'New Order' }).click();
    };
    async completeSecondStep() {
        const page = this.page;
        await page.getByText('Business Type*').waitFor({ state: 'visible', timeout: 30000 });
        await expect(page.getByText('Business Type*')).toBeVisible();

        await page.getByRole('radio', { name: 'Business Personal / Sole' }).click();
        await page.locator('#firstNameVulcan').fill('QA');
        await page.locator('#lastNameVulcan').fill('Test');
        await page.locator('#tradeNameORoAName').fill('QA Test Business');
        await page.locator('#driverLicenseNumberVulcan').fill('123456789');
        await page.getByRole('textbox').nth(4).fill('04/07/2003');
        await page.getByRole('checkbox', { name: 'Customer authorized TELUS to' }).check();
        await page.locator('#firstNameVUL').fill('QA');
        await page.locator('#lastNameVUL').fill('Test');
        await page.locator('#telephoneNumberVUL').fill('1234567890');
        // await page.getByRole('button', { name: 'Next' }).click();
        await page.locator('fieldset[name="isThisaMobileNumberVUL"]').getByRole('radio', { name: 'Yes' }).click();
        await page.locator('#emailAddressVUL').fill(data.useremail);
        await page.locator('#reEnterEmailVUL').fill(data.useremail);
        await page.getByRole('radio', { name: 'New' }).click();
        await page.getByRole('checkbox', { name: 'Fibre Internet' }).check();
        await page.locator('fieldset[name="commercialPremise"]').getByRole('radio', { name: 'No' }).click();
        // await page.locator('fieldset[name="newWirelineService"]').getByRole('radio', { name: 'No' }).click();
        await page.getByRole('radio', { name: 'English' }).click();
        await expect(page.getByRole('button', { name: 'Fibre Internet' })).toBeVisible();
        await page.getByRole('button', { name: 'Continue', exact: true }).click();

        await page.getByRole('button', { name: 'Proceed with order' }).waitFor({ state: 'visible', timeout: 30000 });
        await expect(page.getByRole('button', { name: 'Proceed with order' })).toBeVisible();
        await page.getByRole('button', { name: 'Proceed with order' }).click();
        await expect(page.getByRole('button', { name: 'Additional Customer' })).toBeVisible();
    }
    async completeThirdStep() {
        const page = this.page;
        await page.getByRole('checkbox', { name: 'Same as Signing Authority' }).check();
        await expect(page.locator('#firstName_administratorContactVulcan')).toHaveValue('QA');
        await expect(page.locator('#lastName_administratorContactVulcan')).toHaveValue('Test');
        await expect(page.locator('#phoneNumber_administratorContactVulcan')).toHaveValue('1234567890');
        await expect(page.locator('fieldset[name="isThisaMobileNumberVUL_administratorContactVulcan"]').getByRole('radio', { name: 'Yes' })).toBeChecked();
        await expect(page.locator('#customerEmailAddress_administratorContactVulcan')).toHaveValue(data.useremail);
        console.log("Email is", data.useremail);
        await page.getByRole('checkbox', { name: 'Same as Admin Contact' }).check();

        await expect(page.locator('#firstName_onSiteContactVulcan')).toHaveValue('QA');
        await expect(page.locator('#lastName_onSiteContactVulcan')).toHaveValue('Test');
        await expect(page.locator('#phoneNumber_onSiteContactVulcan')).toHaveValue('1234567890');
        await expect(page.locator('fieldset[name="isThisaMobileNumberVUL_onSiteContactVulcan"]').getByRole('radio', { name: 'Yes' })).toBeChecked();
        console.log("Email is", data.useremail);
        console.log(
            await page.locator('#customerEmailAddress_onSiteContactValcun').count()
        );
        await expect(page.locator('#customerEmailAddress_onSiteContactValcun')).toHaveValue(data.useremail);
        await page.locator('#hoursOfOperation_onSiteContactVulcan').fill('9:00 AM - 5:00 PM');
        // await page.pause();
        await page.locator('#firstName_emergencyContactDetailsVulcan').fill('QA'

        );
        await page.locator('#lastName_emergencyContactDetailsVulcan').fill('Test');
        await page.locator('#positionOrTitle_emergencyContactDetailsVulcan').fill('Manager');
        await page.locator('#premiseContactNumber_emergencyContactDetailsVulcan').fill('1234567890');
        await page.locator('#extension_emergencyContactDetailsVulcan').fill('123');
        await page.locator('#secondaryContact_emergencyVulcan').fill('9876543210');
        // await page.pause();
        await page.getByRole('checkbox', { name: 'Same as Service Address' }).click();


        await expect(page.locator('#locationTbawUrpIS3MSMAiuqDnPTstreetNumber_serviceOrShippingAddressVulcan')).toHaveValue('123');
        await expect(page.locator('#streetName_serviceOrShippingAddressVulcan')).toHaveValue('random street');
        await expect(page.locator('#unitNumber_serviceOrShippingAddressVulcan')).toHaveValue('123');
        await expect(page.locator('#city_serviceOrShippingAddressVulcan')).toHaveValue('Lahore');
        await expect(page.locator('#province_serviceOrShippingAddressVulcan')).toHaveValue('Alberta');
        await expect(page.locator('#postalCode_serviceOrShippingAddressVulcan')).toHaveValue('R5G 0A1');

        await page.getByRole('checkbox', { name: 'Same as Shipping Address' }).click();


        await expect(page.locator('#location4gQcz3TZCBwqNvtP8lAwgQstreetNumber_billingAddressVulcan')).toHaveValue('123');
        await expect(page.locator('#streetName_billingAddressVulcan')).toHaveValue('random street');
        await expect(page.locator('#unitNumber_billingAddressVulcan')).toHaveValue('123');
        await expect(page.locator('#city_billingAddressVulcan')).toHaveValue('Lahore');
        await expect(page.locator('#province_billingAddressVulcan')).toHaveValue('Alberta');
        await expect(page.locator('#postalCode_billingAddressVulcan')).toHaveValue('R5G 0A1');
        await page.getByRole('button', { name: 'Continue', exact: true }).click();
        await expect(await page.getByRole('button', { name: 'Installation' })).toBeVisible();

    }
    async completeFourthStep() {
        const page = this.page;
        await page.getByRole('textbox').first().click();
        // await page.pause();
        
       const availableDates = page.getByRole('option').and(page.locator('[aria-disabled="false"]')
);

        await availableDates.first().click();

        await page.getByRole('textbox').nth(1).click();
        
        await availableDates.nth(2).click();

        // await page.getByRole('option', { name: 'Choose Thursday, December 17th,' }).click();
        await page.locator('#customerHoursOfAvailabilityVulcan').fill('9');
        await page.getByRole('radio', { name: 'Morning 8:00AM - 12:00PM' }).click();
        await page.getByRole('button', { name: 'Continue', exact: true }).click();
        await expect(page.getByRole('button', { name: 'Order Summary' })).toBeVisible();
        await page.getByRole('button', { name: 'Submit' }).click();
    };
}
module.exports = Dashboard;
// Dropdowns , flow automate , iframes , shadow dom , executer , dynamic elements