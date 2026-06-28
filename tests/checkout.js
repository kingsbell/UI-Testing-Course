const { By, Builder } = require('selenium-webdriver');
const { expect } = require('chai');
const chrome = require('selenium-webdriver/chrome');
const ScreenshotPage = require('../utils/screenshot');
const VisualRegressionHelper = require('../utils/visualRegrssionHelper');
const CheckoutPage = require('../page/checkoutPage');

describe("Checkout - Saucedemo.com", () => {
    let driver;
    let checkout;
    let screenshotPage;
    let visualRegressionHelper;

    beforeEach(async function () {
        let options = new chrome.Options();
        options.addArguments('--headless');
        driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
        screenshotPage = new ScreenshotPage(driver);
        checkout = new CheckoutPage(driver);
        visualRegressionHelper = new VisualRegressionHelper(driver);
    })

    afterEach(async function () {
        await driver.quit()
    })

    it('[Positive] Checkout', async function () {
        await driver.get("https://www.saucedemo.com")
        await checkout.enterUsername("standard_user");
        await checkout.enterPassword("secret_sauce");
        await checkout.clickLoginButton();
        await checkout.clickAddToCartButton();
        await checkout.clickShoppingCartIcon();
        await checkout.clickCheckoutButton();
        await checkout.enterFirstName("Random");
        await checkout.enterLastName("Pepew");
        await checkout.enterPostalCode("61234");
        await checkout.clickContinueButton();
        await checkout.clickFinishButton();

        // Assertion
        const title = await driver.getTitle()
        expect(title).to.be.equal("Swag Labs")

        const checkoutSuccess = await driver.findElement(By.className("complete-text"))
        expect(await checkoutSuccess.getText()).to.equal("Your order has been dispatched, and will arrive just as fast as the pony can get there!");

        // Screenshot
        await screenshotPage.takeFullScreenshot('../screenshots/current/checkout.png');

        // Visual Regression
        const result = await visualRegressionHelper.compareImages('checkout.png');

        if (!result.hasBaseline) {
            console.log('Baseline created');
        } else if (result.match) {
            console.log('Visual regression passed!');
        } else {
            console.log(`Difference: ${result.matchPercentage}%`);
        }
    })
})