const test = require("@playwright/test");

class NewUser {
    constructor(page) {
        this.page = page;
        this.userRole = page.getByRole('combobox');
        this.userEmail = page.getByRole('textbox', { name: 'Email', exact: true });
        this.contactInfo = page.getByRole('textbox', { name: 'Contact Number*', exact: true });
        this.firstName = page.getByRole('textbox', { name: 'First Name*' });
        this.lastName = page.getByRole('textbox', { name: 'Last Name*' });
        this.userPassword = page.getByRole('textbox', { name: 'Enter your password' });
        this.province = page.locator('select[name="provinces"]');
        this.channel = page.getByRole('combobox', { name: 'Select Channel' });
        this.channelCode = page.getByRole('textbox', { name: 'Channel Organization Code' });
        this.outlet = page.getByRole('textbox', { name: 'Outlet*' });
        this.manager = page.getByRole('textbox', { name: 'Manager', exact: true });
        this.managerEmail = page.getByRole('textbox', { name: 'Manager Email' });
        this.button = page.getByRole('button', { name: 'Confirm' })

    }
    async goto() {
        await this.page.goto('https://qa.mysalesorders.com/en-US/registration');
        await this.userEmail.waitFor({ state: 'visible', timeout: 30000 });
    }
    async createNewUser(userRole, firstName, lastName, userEmail, contactInfo, userPassword, userprovince, channel, channelCode, outlet, manager, managerEmail) {
        await this.userRole.click();
        await this.userRole.selectOption(userRole);
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.userEmail.fill(userEmail);
        await this.userPassword.fill(userPassword);
        await this.province.click();
        await this.province.selectOption(userprovince);
        await this.contactInfo.fill(contactInfo);
        await this.channel.fill(channel);
        await this.page.getByRole('option', { name: channel }).click();
        await this.channelCode.fill(channelCode);
        await this.manager.fill(manager);
        await this.managerEmail.fill(managerEmail);
        await this.outlet.fill(outlet);
    }
    // async handleRecaptcha(page) {
    //     const captchaFrame = page.frameLocator('iframe[title*="reCAPTCHA"]');

    //     await captchaFrame.locator('.recaptcha-checkbox-border').waitFor({
    //         state: 'visible'
    //     });
    // }
}
module.exports = NewUser;