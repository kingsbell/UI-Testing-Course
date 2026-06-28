const { By, Builder } = require('selenium-webdriver');
const { expect } = require('chai');
const chrome = require('selenium-webdriver/chrome');
const ScreenshotPage = require('../utils/screenshot');
const VisualRegressionHelper = require('../utils/visualRegrssionHelper');
const AddToCartPage = require('../page/addToCartPage');

describe("Add To Cart - Saucedemo.com", () => {
    let driver;
    let addToCartPage;
    let screenshotPage;
    let visualRegressionHelper;

    beforeEach(async function () {
        options = new chrome.Options();
        options.addArguments('--headless');
        driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
        screenshotPage = new ScreenshotPage(driver);
        addToCartPage = new AddToCartPage(driver);
        visualRegressionHelper = new VisualRegressionHelper(driver);
    })

    afterEach(async function () {
        await driver.quit()
    })

    it('[Positive] Add to cart sauce labs backpack', async function () {
        await driver.get("https://www.saucedemo.com")
        await addToCartPage.enterUsername("standard_user");
        await addToCartPage.enterPassword("secret_sauce");
        await addToCartPage.clickLoginButton();
        await addToCartPage.clickAddToCartButton();
        await addToCartPage.clickRemoveAddToCartButton();

        // Assertion
        const title = await driver.getTitle()
        expect(title).to.be.equal("Swag Labs")

        // Screenshot
        await screenshotPage.takeFullScreenshot('../screenshots/current/addToCart.png');

        // Visual Regression
        const result = await visualRegressionHelper.compareImages('addToCart.png');

        if (!result.hasBaseline) {
            console.log('Baseline created');
        } else if (result.match) {
            console.log('Visual regression passed!');
        } else {
            console.log(`Difference: ${result.matchPercentage}%`);
        }
    })
})