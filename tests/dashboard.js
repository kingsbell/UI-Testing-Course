const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert')

describe("Dashbaord - Saucedemo.com", () => {
    let driver;


    it('[Positive] See dashboard and sort name from Z-A', async function () {
        driver = await new Builder().forBrowser('chrome').build();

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
        await driver.quit()
    })
})