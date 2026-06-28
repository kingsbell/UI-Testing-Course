const { By } = require("selenium-webdriver")
const checkoutLocator = require("../locator/checkout.locator.js");

class CheckoutPage {
    constructor(driver) {
        this.driver = driver;
    }

    async enterUsername(username) {
        const element = await this.driver.findElement(By.id(checkoutLocator.selectors.usernameInput.value));
        await element.sendKeys(username);
        await this.driver.sleep(500);
    }

    async enterPassword(password) {
        const element = await this.driver.findElement(By.id(checkoutLocator.selectors.passwordInput.value));
        await element.sendKeys(password);
        await this.driver.sleep(500);
    }

    async clickLoginButton() {
        const element = await this.driver.findElement(By.id(checkoutLocator.selectors.loginButton.value));
        await element.click();
        await this.driver.sleep(500);
    }

    async clickAddToCartButton() {
        const element = await this.driver.findElement(By.id(checkoutLocator.selectors.addToCartButton.value));
        await element.click();
        await this.driver.sleep(500);
        console.log("click add to cart")
    }

    async clickShoppingCartIcon() {
        const element = await this.driver.findElement(By.css(`[data-test="${checkoutLocator.selectors.shoppingCartIcon.value}"]`));
        await element.click();
        await this.driver.sleep(500);
    }

    async clickCheckoutButton() {
        const element = await this.driver.findElement(By.id(checkoutLocator.selectors.checkoutButton.value));
        await element.click();
        await this.driver.sleep(500);
    }

    async enterFirstName(firstName) {
        const element = await this.driver.findElement(By.id(checkoutLocator.selectors.firstNameInput.value));
        await element.sendKeys(firstName);
        await this.driver.sleep(500);
    }

    async enterLastName(lastName) {
        const element = await this.driver.findElement(By.id(checkoutLocator.selectors.lastNameInput.value));
        await element.sendKeys(lastName);
        await this.driver.sleep(500);
    }

    async enterPostalCode(postalCode) {
        const element = await this.driver.findElement(By.id(checkoutLocator.selectors.postalCode.value));
        await element.sendKeys(postalCode);
        await this.driver.sleep(500);
    }

    async clickContinueButton() {
        const element = await this.driver.findElement(By.id(checkoutLocator.selectors.continueButton.value));
        await element.click();
        await this.driver.sleep(500);
    }

    async clickFinishButton() {
        const element = await this.driver.findElement(By.id(checkoutLocator.selectors.finish.value));
        await element.click();
    }
}
module.exports = CheckoutPage;