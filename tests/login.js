const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const assert = require('assert')

describe("Login - Saucedemo.com", () => {
    let driver;

    beforeEach(async function () {
        options = new chrome.Options();
        options.addArguments('--headless');
        driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
    })

    afterEach(async function () {
        await driver.quit()
    })


    it('[Positive] Login with valid credentials', async function () {
        await driver.get("https://www.saucedemo.com")

        await driver.findElement(By.id('user-name')).sendKeys("standard_user")
        await driver.findElement(By.id('password')).sendKeys("secret_sauce")
        await driver.findElement(By.id('login-button')).click()
        await driver.findElement(By.css('[data-test="inventory-container"]')).isDisplayed()
    })
})