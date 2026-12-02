const { By, until } = require('selenium-webdriver');

class CheckoutPage {
    constructor(driver) {
        this.driver = driver;
        this.firstName = By.id('BillingNewAddress_FirstName');
        this.lastName = By.id('BillingNewAddress_LastName');
        this.email = By.id('BillingNewAddress_Email');
        this.countryDropdown = By.id('BillingNewAddress_CountryId');
        this.city = By.id('BillingNewAddress_City');
        this.address1 = By.id('BillingNewAddress_Address1');
        this.zipCode = By.id('BillingNewAddress_ZipPostalCode');
        this.phone = By.id('BillingNewAddress_PhoneNumber');

        this.billingContinueBtn = By.css('#billing-buttons-container input.new-address-next-step-button');
        this.shippingContinueBtn = By.css('#shipping-buttons-container input.new-address-next-step-button');
        this.shippingMethodContinueBtn = By.css('#shipping-method-buttons-container input.shipping-method-next-step-button');
        this.paymentMethodContinueBtn = By.css('#payment-method-buttons-container input.payment-method-next-step-button');
        this.paymentInfoContinueBtn = By.css('#payment-info-buttons-container input.payment-info-next-step-button');
        this.confirmOrderBtn = By.css('#confirm-order-buttons-container input.confirm-order-next-step-button');
        this.orderSuccessMessage = By.css('div.section.order-completed div.title strong');
    }

    async fillBillingAddress() {
        await this.driver.wait(until.elementLocated(this.firstName), 10000);
        await this.driver.findElement(this.firstName).sendKeys('Test');
        await this.driver.findElement(this.lastName).sendKeys('User');
        await this.driver.findElement(this.email).sendKeys('testorder@example.com');

        // Country সিলেক্ট (United States)
        const country = await this.driver.findElement(this.countryDropdown);
        await country.sendKeys('United States');

        await this.driver.findElement(this.city).sendKeys('New York');
        await this.driver.findElement(this.address1).sendKeys('123 Automation Street');
        await this.driver.findElement(this.zipCode).sendKeys('10001');
        await this.driver.findElement(this.phone).sendKeys('01700000000');

        await this.driver.findElement(this.billingContinueBtn).click();
    }

    async completeRemainingCheckoutSteps() {
        // ২. Shipping Address
        const shipBtn = await this.driver.wait(until.elementLocated(this.shippingContinueBtn), 10000);
        await this.driver.wait(until.elementIsVisible(shipBtn), 10000);
        await shipBtn.click();

        // ৩. Shipping Method
        const shipMethodBtn = await this.driver.wait(until.elementLocated(this.shippingMethodContinueBtn), 10000);
        await this.driver.wait(until.elementIsVisible(shipMethodBtn), 10000);
        await shipMethodBtn.click();

        // ৪. Payment Method (Cash On Delivery ডিফল্ট থাকে)
        const payMethodBtn = await this.driver.wait(until.elementLocated(this.paymentMethodContinueBtn), 10000);
        await this.driver.wait(until.elementIsVisible(payMethodBtn), 10000);
        await payMethodBtn.click();

        // ৫. Payment Information
        const payInfoBtn = await this.driver.wait(until.elementLocated(this.paymentInfoContinueBtn), 10000);
        await this.driver.wait(until.elementIsVisible(payInfoBtn), 10000);
        await payInfoBtn.click();

        // ৬. Confirm Order
        const confirmBtn = await this.driver.wait(until.elementLocated(this.confirmOrderBtn), 10000);
        await this.driver.wait(until.elementIsVisible(confirmBtn), 10000);
        await confirmBtn.click();
    }

    async getOrderConfirmationText() {
        const msg = await this.driver.wait(until.elementLocated(this.orderSuccessMessage), 15000);
        await this.driver.wait(until.elementIsVisible(msg), 10000);
        return await msg.getText();
    }
}

module.exports = CheckoutPage;