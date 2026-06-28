const { Builder } = require('selenium-webdriver');
const { expect } = require('chai');
const chrome = require('selenium-webdriver/chrome');
const ScreenshotPage = require('../utils/screenshot');
const VisualRegressionHelper = require('../utils/visualRegrssionHelper');
const LoginPage = require('../page/loginPage');

describe("Login - Saucedemo.com", () => {
    let driver;
    let loginPage;
    let screenshotPage;
    let visualRegressionHelper;

    beforeEach(async function () {
        options = new chrome.Options();
        options.addArguments('--headless');
        driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
        screenshotPage = new ScreenshotPage(driver);
        loginPage = new LoginPage(driver);
        visualRegressionHelper = new VisualRegressionHelper(driver);
    })

    afterEach(async function () {
        await driver.quit()
    })

    it('[Positive] Login with valid credentials', async function () {
        await driver.get("https://www.saucedemo.com")
        await loginPage.enterUsername("standard_user");
        await loginPage.enterPassword("secret_sauce");
        await loginPage.clickLoginButton();
        const title = await driver.getTitle()

        // Assertion
        expect(title).to.be.equal("Swag Labs")

        // Screenshot
        await screenshotPage.takeFullScreenshot('../screenshots/current/login.png');

        // Visual Regression
        const result = await visualRegressionHelper.compareImages('login.png');

        if (!result.hasBaseline) {
            console.log('Baseline created');
        } else if (result.match) {
            console.log('Visual regression passed!');
        } else {
            console.log(`Difference: ${result.matchPercentage}%`);
        }
    })


    it('[Negative] Login with invalid username', async function () {
        await driver.get("https://www.saucedemo.com")
        await loginPage.enterUsername("testing");
        await loginPage.enterPassword("secret_sauce");
        await loginPage.clickLoginButton();
        const error = await loginPage.getErrorMessage();

        // Assertion
        expect(error).to.be.equal("Epic sadface: Username and password do not match any user in this service")

        // Screenshot
        await screenshotPage.takeFullScreenshot('../screenshots/current/login.png');

        // Visual Regression
        const result = await visualRegressionHelper.compareImages('login.png');

        if (!result.hasBaseline) {
            console.log('Baseline created');
        } else if (result.match) {
            console.log('Visual regression passed!');
        } else {
            console.log(`Difference: ${result.matchPercentage}%`);
        }
    })


    it('[Negative] Login with locked user', async function () {
        await driver.get("https://www.saucedemo.com")
        await loginPage.enterUsername("standard_user");
        await loginPage.enterPassword("invalid");
        await loginPage.clickLoginButton();
        const error = await loginPage.getErrorMessage();

        // Assertion
        expect(error).to.be.equal("Epic sadface: Username and password do not match any user in this service")

        // Screenshot
        await screenshotPage.takeFullScreenshot('../screenshots/current/login.png');

        // Visual Regression
        const result = await visualRegressionHelper.compareImages('login.png');

        if (!result.hasBaseline) {
            console.log('Baseline created');
        } else if (result.match) {
            console.log('Visual regression passed!');
        } else {
            console.log(`Difference: ${result.matchPercentage}%`);
        }
    })

    it('[Negative] Login with invalid password', async function () {
        await driver.get("https://www.saucedemo.com")
        await loginPage.enterUsername("locked_out_user");
        await loginPage.enterPassword("secret_sauce");
        await loginPage.clickLoginButton();
        const error = await loginPage.getErrorMessage();

        // Assertion
        expect(error).to.be.equal("Epic sadface: Sorry, this user has been locked out.")

        // Screenshot
        await screenshotPage.takeFullScreenshot('../screenshots/current/login.png');

        // Visual Regression
        const result = await visualRegressionHelper.compareImages('login.png');

        if (!result.hasBaseline) {
            console.log('Baseline created');
        } else if (result.match) {
            console.log('Visual regression passed!');
        } else {
            console.log(`Difference: ${result.matchPercentage}%`);
        }
    })
})