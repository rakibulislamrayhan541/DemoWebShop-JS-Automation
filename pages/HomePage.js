const { By, until } = require('selenium-webdriver');

class HomePage {
    constructor(driver) {
        this.driver = driver;
        this.loginLink = By.className('ico-login');
        this.registerLink = By.className('ico-register');
        this.searchBox = By.id('small-searchterms');
        this.searchButton = By.css('input.button-1.search-box-button');
        this.accountEmail = By.css('div.header-links a.account');
    }

    async open() {
        await this.driver.get('https://demowebshop.tricentis.com/');
    }

    async clickLogin() {
        await this.driver.findElement(this.loginLink).click();
    }

    async clickRegister() {
        await this.driver.findElement(this.registerLink).click();
    }

    async searchProduct(productName) {
        const input = await this.driver.findElement(this.searchBox);
        await input.clear();
        await input.sendKeys(productName);
        await this.driver.findElement(this.searchButton).click();
    }

    async getLoggedInUserEmail() {
        const element = await this.driver.wait(
            until.elementLocated(this.accountEmail),
            10000
        );
        return await element.getText();
    }
}

module.exports = HomePage;