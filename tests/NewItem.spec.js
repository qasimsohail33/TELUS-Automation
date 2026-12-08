const test = require("@playwright/test");
//imporing class
const Login = require('../pages/login');
const Dashboard = require('../pages/dashboard');
//import for process.env values
require('dotenv').config();

test('Adding a new Item', async ({ page }) => {
    // creating class variables 
    const login = new Login(page);
    await login.goto();
    await login.loginuser(`${process.env.USER_EMAIL}`, `${process.env.USER_PASSWORD}`);
    
    const dashboard = new Dashboard(page);
    const check = await dashboard.isloaded();
    console.log("Dashboard is loaded", check);
    //assuming user is logged in 
    await dashboard.completefirststep();
    //first step completed
    await dashboard.completeSecondStep();
    //second step completed
    // await page.pause();
    await dashboard.completeThirdStep();
    //third step completed
    await dashboard.completeFourthStep();
    console.log("All steps completed");
})