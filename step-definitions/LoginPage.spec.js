const { Given, When, Then } = require('@cucumber/cucumber');
const { LoginPage } = require('../pages/LoginPage');
import LoginPageEX from '../pages/LoginBlaze.js';


let loginPage;

Given('I navigate to the login page', async function () {
  loginPage = new LoginPage(this.page);
  await loginPage.goto();
});

When('I enter valid credentials', async function () {
  await loginPage.login('testuser', 'password123');
});

Then('I should see the dashboard', async function () {
  await loginPage.verifyDashboard();
});
