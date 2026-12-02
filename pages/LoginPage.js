const { By, until } = require('selenium-webdriver');

class LoginPage {
    constructor(driver) {
        this.driver = driver;
        this.emailInput = By.id('Email');
        this.passwordInput = By.id('Password');
        this.loginButton = By.css('input.button-1.login-button');
        this.errorMessage = By.css('div.validation-summary-errors');
    }

    async login(email, password) {
        await this.driver.wait(until.elementLocated(this.emailInput), 10000);
        await this.driver.findElement(this.emailInput).sendKeys(email);
        await this.driver.findElement(this.passwordInput).sendKeys(password);
        await this.driver.findElement(this.loginButton).click();
    }

    async getErrorMessage() {
        const errorEl = await this.driver.wait(
            until.elementLocated(this.errorMessage),
            10000
        );
        return await errorEl.getText();
    }
}

module.exports = LoginPage;