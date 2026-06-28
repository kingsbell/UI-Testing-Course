const { By } = require("selenium-webdriver")
const addToCartButtonLocator = require("../locator/addToCart.locator");

class AddToCartPage {
    constructor(driver) {
        this.driver = driver;
    }

    async enterUsername(username) {
        const element = await this.driver.findElement(By.id(addToCartButtonLocator.selectors.usernameInput.value));
        await element.sendKeys(username);
        await this.driver.sleep(500);
    }

    async enterPassword(password) {
        const element = await this.driver.findElement(By.id(addToCartButtonLocator.selectors.passwordInput.value));
        await element.sendKeys(password);
        await this.driver.sleep(500);
    }

    async clickLoginButton() {
        const element = await this.driver.findElement(By.id(addToCartButtonLocator.selectors.loginButton.value));
        await element.click();
        await this.driver.sleep(500);
    }

    async clickAddToCartButton() {
        const element = await this.driver.findElement(By.id(addToCartButtonLocator.selectors.addToCartButton.value));
        await element.click();
        await this.driver.sleep(500);
    }

    async clickRemoveAddToCartButton() {
        const element = await this.driver.findElement(By.id(addToCartButtonLocator.selectors.removeAddtoCart.value));
        await element.click();
        await this.driver.sleep(500);
    }
}
module.exports = AddToCartPage;