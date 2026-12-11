const { expect } = require("@playwright/test");

// const user = {
//     // streetNumber: "123",
//     // streetName: "random street",
//     // unitNumber: "123",
//     // unitType: "Basement",
//     // city: "Lahore",
//     // province: "Alberta",
//     // postalCode: "R5G 0A1",
// //     useremail: `qasnovia+${Date.now()}@gmail.com`,
// // }
class Dashboard {
    constructor(page) {
        this.page = page;
        this.useremail = `qasnovia+${Date.now()}@gmail.com`;
        this.accessNowButton = page.getByRole('button', { name: 'Access Now' }).first();
    }

    async isloaded() {
        await this.accessNowButton.waitFor({ state: 'visible', timeout: 30000 });
        await expect(this.accessNowButton).toBeVisible();
        return await this.accessNowButton.isVisible();
    }
    async completefirststep(data) {
        // const page = this.page;
        await this.page.getByRole('button', { name: 'Access Now' }).first().click();
        await this.page.getByRole('button', { name: 'Initial Details' }).isVisible();
        await this.page.getByRole('radio', { name: 'No' }).click();
        await this.page.getByText('Service Address').isVisible();
        await this.page.locator('#streetNumber_VUL').fill(data.streetNumber);
        await this.page.locator('#streetName_VUL').fill(data.streetName);
        await this.page.locator('#unitNumber_VUL').fill(data.unitNumber);
        await this.page.locator('#unitType_VUL').selectOption(data.unitType);
        await this.page.locator('#city_VUL').fill(data.city);
        await this.page.locator('#province_VUL').selectOption(data.province);
        await this.page.locator('#postalCode_VUL').fill(data.postalCode);
        await this.page.getByRole('button', { name: 'New Order' }).click();
    }
    async completeSecondStep(data) {
        // const page = this.page;
        await this.page.getByText('Business Type*').waitFor({ state: 'visible', timeout: 30000 });
        await expect(this.page.getByText('Business Type*')).toBeVisible();

        await this.page.getByRole('radio', { name: 'Business Personal / Sole' }).click();
        await this.page.locator('#firstNameVulcan').fill('QA');
        await this.page.locator('#lastNameVulcan').fill('Test');
        await this.page.locator('#tradeNameORoAName').fill('QA Test Business');
        await this.page.locator('#driverLicenseNumberVulcan').fill('123456789');
        await this.page.getByRole('textbox').nth(4).fill('04/07/2003');
        await this.page.getByRole('checkbox', { name: 'Customer authorized TELUS to' }).check();
        await this.page.locator('#firstNameVUL').fill('QA');
        await this.page.locator('#lastNameVUL').fill('Test');
        await this.page.locator('#telephoneNumberVUL').fill('1234567890');
        // await this.page.getByRole('button', { name: 'Next' }).click();
        await this.page.locator('fieldset[name="isThisaMobileNumberVUL"]').getByRole('radio', { name: 'Yes' }).click();
        await this.page.locator('#emailAddressVUL').fill(this.useremail);
        await this.page.locator('#reEnterEmailVUL').fill(this.useremail);
        await this.page.getByRole('radio', { name: 'New' }).click();
        await this.page.getByRole('checkbox', { name: 'Fibre Internet' }).check();
        await this.page.locator('fieldset[name="commercialPremise"]').getByRole('radio', { name: 'No' }).click();
        // await this.page.locator('fieldset[name="newWirelineService"]').getByRole('radio', { name: 'No' }).click();
        await this.page.getByRole('radio', { name: 'English' }).click();
        await expect(this.page.getByRole('button', { name: 'Fibre Internet' })).toBeVisible();
        await this.page.getByRole('button', { name: 'Continue', exact: true }).click();

        await this.page.getByRole('button', { name: 'Proceed with order' }).waitFor({ state: 'visible', timeout: 30000 });
        await expect(this.page.getByRole('button', { name: 'Proceed with order' })).toBeVisible();
        await this.page.getByRole('button', { name: 'Proceed with order' }).click();
        await expect(this.page.getByRole('button', { name: 'Additional Customer' })).toBeVisible();
    }
    async completeThirdStep(data) {
        // const page = this.page;
        await this.page.getByRole('checkbox', { name: 'Same as Signing Authority' }).check();
        await expect(this.page.locator('#firstName_administratorContactVulcan')).toHaveValue('QA');
        await expect(this.page.locator('#lastName_administratorContactVulcan')).toHaveValue('Test');
        await expect(this.page.locator('#phoneNumber_administratorContactVulcan')).toHaveValue('1234567890');
        await expect(this.page.locator('fieldset[name="isThisaMobileNumberVUL_administratorContactVulcan"]').getByRole('radio', { name: 'Yes' })).toBeChecked();
        await expect(this.page.locator('#customerEmailAddress_administratorContactVulcan')).toHaveValue(this.useremail);
        console.log("Email is", this.useremail);
        await this.page.getByRole('checkbox', { name: 'Same as Admin Contact' }).check();

        await expect(this.page.locator('#firstName_onSiteContactVulcan')).toHaveValue('QA');
        await expect(this.page.locator('#lastName_onSiteContactVulcan')).toHaveValue('Test');
        await expect(this.page.locator('#phoneNumber_onSiteContactVulcan')).toHaveValue('1234567890');
        await expect(this.page.locator('fieldset[name="isThisaMobileNumberVUL_onSiteContactVulcan"]').getByRole('radio', { name: 'Yes' })).toBeChecked();
        console.log("Email is", this.useremail);
        console.log(
            await this.page.locator('#customerEmailAddress_onSiteContactValcun').count()
        );
        await expect(this.page.locator('#customerEmailAddress_onSiteContactValcun')).toHaveValue(this.useremail);
        await this.page.locator('#hoursOfOperation_onSiteContactVulcan').fill('9:00 AM - 5:00 PM');
        // await page.pause();
        await this.page.locator('#firstName_emergencyContactDetailsVulcan').fill('QA'

        );
        await this.page.locator('#lastName_emergencyContactDetailsVulcan').fill('Test');
        await this.page.locator('#positionOrTitle_emergencyContactDetailsVulcan').fill('Manager');
        await this.page.locator('#premiseContactNumber_emergencyContactDetailsVulcan').fill('1234567890');
        await this.page.locator('#extension_emergencyContactDetailsVulcan').fill('123');
        await this.page.locator('#secondaryContact_emergencyVulcan').fill('9876543210');
        // await page.pause();
        await this.page.getByRole('checkbox', { name: 'Same as Service Address' }).click();


        await expect(this.page.locator('#locationTbawUrpIS3MSMAiuqDnPTstreetNumber_serviceOrShippingAddressVulcan')).toHaveValue(data.streetNumber);
        await expect(this.page.locator('#streetName_serviceOrShippingAddressVulcan')).toHaveValue(data.streetName);
        await expect(this.page.locator('#unitNumber_serviceOrShippingAddressVulcan')).toHaveValue(data.unitNumber);
        await expect(this.page.locator('#city_serviceOrShippingAddressVulcan')).toHaveValue(data.city);
        await expect(this.page.locator('#province_serviceOrShippingAddressVulcan')).toHaveValue(data.province);
        await expect(this.page.locator('#postalCode_serviceOrShippingAddressVulcan')).toHaveValue(data.postalCode);

        await this.page.getByRole('checkbox', { name: 'Same as Shipping Address' }).click();


        await expect(this.page.locator('#location4gQcz3TZCBwqNvtP8lAwgQstreetNumber_billingAddressVulcan')).toHaveValue(data.streetNumber);
        await expect(this.page.locator('#streetName_billingAddressVulcan')).toHaveValue(data.streetName);
        await expect(this.page.locator('#unitNumber_billingAddressVulcan')).toHaveValue(data.unitNumber);
        await expect(this.page.locator('#city_billingAddressVulcan')).toHaveValue(data.city);
        await expect(this.page.locator('#province_billingAddressVulcan')).toHaveValue(data.province);
        await expect(this.page.locator('#postalCode_billingAddressVulcan')).toHaveValue(data.postalCode);
        await this.page.getByRole('button', { name: 'Continue', exact: true }).click();
        await expect(await this.page.getByRole('button', { name: 'Installation' })).toBeVisible();

    }
    async completeFourthStep() {
        // const page = this.page;
        await this.page.getByRole('textbox').first().click();
        // await this.page.pause();

        const availableDates = this.page.getByRole('option').and(this.page.locator('[aria-disabled="false"]')
        );

        await availableDates.first().click();

        await this.page.getByRole('textbox').nth(1).click();

        await availableDates.nth(2).click();

        // await this.page.getByRole('option', { name: 'Choose Thursday, December 17th,' }).click();
        await this.page.locator('#customerHoursOfAvailabilityVulcan').fill('9');
        await this.page.getByRole('radio', { name: 'Morning 8:00AM - 12:00PM' }).click();
        await this.page.getByRole('button', { name: 'Continue', exact: true }).click();
        // await this.page.pause();
        await expect(this.page.getByRole('button', { name: 'Order Summary' })).toBeVisible();
        await this.page.getByRole('button', { name: 'Submit' }).click();
        // await this.page.pause();
        expect(await this.page.getByRole('button', { name: 'New Order' })).toBeVisible({ timeout: 100000 });

    };
}
module.exports = Dashboard;
// Dropdowns , flow automate , iframes , shadow dom , executer , dynamic elements