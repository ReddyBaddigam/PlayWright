const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const testData = require('../test-data/testData');

test('Login to Saucedemo using external test data', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Go to login page (using baseURL from testData)
    await loginPage.goTo(testData.baseURL);

    // Perform login (using username & password from testData)
    await loginPage.validLogin(testData.username, testData.password);

    // Verify successful login
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await expect(page.locator(".title")).toHaveText("Products");
});
