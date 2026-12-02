const { Builder } = require('selenium-webdriver');
const assert = require('assert');
const HomePage = require('../pages/HomePage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

describe('Demo Web Shop - End-to-End Order Automation', function () {
    let driver;
    let homePage;
    let cartPage;
    let checkoutPage;

    beforeEach(async function () {
        driver = await new Builder().forBrowser('chrome').build();
        await driver.manage().window().maximize();
        homePage = new HomePage(driver);
        cartPage = new CartPage(driver);
        checkoutPage = new CheckoutPage(driver);
        await homePage.open();
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it('TC_ORDER_01: Should search product, add to cart, and complete order successfully', async function () {
        await homePage.searchProduct('Computing and Internet');
        await cartPage.addFirstProductToCart();
        await cartPage.goToCartAndCheckoutAsGuest();
        await checkoutPage.fillBillingAddress();
        await checkoutPage.completeRemainingCheckoutSteps();

        const confirmationText = await checkoutPage.getOrderConfirmationText();
        assert.strictEqual(
            confirmationText,
            'Your order has been successfully processed!',
            `Order failed! Message shown: ${confirmationText}`
        );
    });
});