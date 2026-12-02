const { By, until } = require('selenium-webdriver');

class CartPage {
    constructor(driver) {
        this.driver = driver;
        this.addToCartButton = By.css('input.button-2.product-box-add-to-cart-button');
        this.shoppingCartLink = By.css('li#topcartlink a.ico-cart');
        this.termsCheckbox = By.id('termsofservice');
        this.checkoutButton = By.id('checkout');
        this.checkoutAsGuestButton = By.css('input.button-1.checkout-as-guest-button');
    }

    async addFirstProductToCart() {
        const addBtn = await this.driver.wait(until.elementLocated(this.addToCartButton), 10000);
        await addBtn.click();
        // কার্ট আপডেট হওয়ার জন্য সামান্য অপেক্ষা
        await this.driver.sleep(1500);
    }

    async goToCartAndCheckoutAsGuest() {
        await this.driver.findElement(this.shoppingCartLink).click();
        const terms = await this.driver.wait(until.elementLocated(this.termsCheckbox), 10000);
        await terms.click();
        await this.driver.findElement(this.checkoutButton).click();

        const guestBtn = await this.driver.wait(until.elementLocated(this.checkoutAsGuestButton), 10000);
        await guestBtn.click();
    }
}

module.exports = CartPage;