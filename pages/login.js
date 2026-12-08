class Login {
    constructor(page) {
        this.page = page;
        this.email = page.getByRole('textbox', { name: 'Email' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.button = page.getByRole('button', { name: 'Login' });
    }
async goto() {
    await this.page.goto('https://qa.mysalesorders.com/en-US/login');
    await this.email.waitFor({ state: 'visible', timeout: 30000 });
}

    async loginuser(email, password) {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.button.click();
        console.log("User logged in successfully");
    }
}

module.exports = Login;