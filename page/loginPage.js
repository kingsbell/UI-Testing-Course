const { By } = require("selenium-webdriver")
const loginLocators = require("../locator/loginPage.locator");

class LoginPage {
    constructor(driver) {
        this.driver = driver;
    }

    async enterUsername(username) {
        const element = await this.driver.findElement(By.id(loginLocators.selectors.usernameInput.value));
        await element.sendKeys(username);
        await this.driver.sleep(500);
    }

    async enterPassword(password) {
        const element = await this.driver.findElement(By.id(loginLocators.selectors.passwordInput.value));
        await element.sendKeys(password);
        await this.driver.sleep(500);
    }

    async clickLoginButton() {
        const element = await this.driver.findElement(By.id(loginLocators.selectors.loginButton.value));
        await element.click();
        await this.driver.sleep(500);
    }

    async getErrorMessage() {
        const element = await this.driver.findElement(By.css(loginLocators.selectors.errorMessage.value));
        return await element.getText();
    }
}
module.exports = LoginPage;