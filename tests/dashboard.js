const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const assert = require('assert')

describe("Dashboard - Saucedemo.com", () => {
    let driver;

    beforeEach(async function () {
        options = new chrome.Options();
        options.addArguments('--headless');
        driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
    })

    afterEach(async function () {
        await driver.quit()
    })

    it('[Positive] See dashboard and sort name from Z-A', async function () {
        // Go to saucedemo
        await driver.get("https://www.saucedemo.com")

        // Login
        await driver.findElement(By.id('user-name')).sendKeys("standard_user")
        await driver.findElement(By.id('password')).sendKeys("secret_sauce")
        await driver.findElement(By.id('login-button')).click()
        await driver.findElement(By.css('[data-test="inventory-container"]')).isDisplayed()

        // Sort from Z-A
        await driver.findElement(By.css('[data-test="product-sort-container"]')).isDisplayed()
        await driver.findElement(By.css('[data-test="product-sort-container"]')).click()
        await driver.findElement(By.css('[value="za"]')).click()
        await driver.findElement(By.id('item_3_title_link')).isDisplayed()
    })
})