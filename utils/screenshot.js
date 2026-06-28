const path = require('path');
const fs = require('fs');
const { By } = require('selenium-webdriver');

class ScreenshotPage {
    constructor(driver) {
        this.driver = driver;
        this.screenshotDir = path.join(__dirname, '..', 'screenshots');
    }

    async takeFullScreenshot(filename) {
        const screenshot = await this.driver.takeScreenshot();
        const screenshotPath = path.resolve(__dirname, filename);

        fs.writeFileSync(screenshotPath, screenshot, 'base64');
        return screenshotPath;
    }

    async takeElementScreenshot(selector, filename) {
        const element = await this.driver.findElement(By.css(selector));
        const screenshot = await element.takeScreenshot(true);
        const screenshotPath = path.resolve(__dirname, filename);

        fs.writeFileSync(screenshotPath, screenshot, 'base64');
        return screenshotPath;
    }
}

module.exports = ScreenshotPage;