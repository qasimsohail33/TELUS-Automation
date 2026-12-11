// const test = require("@playwright/test");
const { test,expect } = require('./fixtures/loginfixture.js');
const users = require('../data/NewItem.json');
//importing class
const Dashboard = require('../pages/dashboard');
//import for process.env values
require('dotenv').config();
for (const user of users ){
test(`Adding a new Item : ${user.name}`, async ({ loggedinPage }) => {
    test.setTimeout(90000);
    // creating class variables 
    // const login = new Login(page);
    // await login.goto();
    // await login.loginuser(`${process.env.USER_EMAIL}`, `${process.env.USER_PASSWORD}`);
    const page = loggedinPage;
    const dashboard = new Dashboard(page);
    const check = await dashboard.isloaded();
    console.log("Dashboard is loaded", check);
    //assuming user is logged in 
    await dashboard.completefirststep(user);
    //first step completed
    await dashboard.completeSecondStep(user);
    //second step completed
    // await page.pause();
    await dashboard.completeThirdStep(user);
    //third step completed
    await dashboard.completeFourthStep();
    
    console.log("All steps completed");
    await expect( page.getByRole('button', { name: 'New Order' })).toBeVisible({timeout:50000});

})}