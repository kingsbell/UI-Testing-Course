const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert')

describe("Login - Saucedemo.com", () => {
    let driver;


    it('[Positive] Login with valid credentials', async function () {
        driver = await new Builder().forBrowser('chrome').build();

        await driver.get("https://www.saucedemo.com")

        await driver.findElement(By.id('user-name')).sendKeys("standard_user")
        await driver.findElement(By.id('password')).sendKeys("secret_sauce")
        await driver.findElement(By.id('login-button')).click()
        await driver.findElement(By.css('[data-test="inventory-container"]')).isDisplayed()

        await driver.quit()
    })
})