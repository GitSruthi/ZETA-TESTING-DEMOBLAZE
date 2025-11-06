import { $, driver } from "@wdio/globals";

class HomePage {
    public get backButton() { return $('~Navigate up') }
    get profile() { return $('//android.widget.TextView[@text="Profile"]') }

    public async tapShop() {
        await driver.waitUntil(
            this.shop.isDisplayed,
            {
                timeout: 10000,
                timeoutMsg: `Element "Shop menu item" is not found with in given time`,
                interval: 2000
            });
        await this.shop.click();
    }