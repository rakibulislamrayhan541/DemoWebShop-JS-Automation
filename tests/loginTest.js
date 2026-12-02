const { Builder } = require('selenium-webdriver');
const assert = require('assert');
const HomePage = require('../pages/HomePage');
const LoginPage = require('../pages/LoginPage');

describe('Demo Web Shop - Login Automation', function () {
    let driver;
    let homePage;
    let loginPage;

    beforeEach(async function () {
        driver = await new Builder().forBrowser('chrome').build();
        await driver.manage().window().maximize();
        homePage = new HomePage(driver);
        loginPage = new LoginPage(driver);
        await homePage.open();
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it('TC_LOGIN_02: Should show error message for invalid credentials', async function () {
        await homePage.clickLogin();
        await loginPage.login('wronguser@example.com', 'WrongPass123');

        const errorText = await loginPage.getErrorMessage();
        assert.ok(
            errorText.includes('Login was unsuccessful'),
            `Expected login failure message, but got: ${errorText}`
        );
    });
});