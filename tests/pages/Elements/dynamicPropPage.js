const { expect } = require("@playwright/test");

exports.DynamicPropertiesPage = class DynamicPropertiesPage{
    constructor(page){
        this.page = page;
        this.dynamicPageHeading = page.getByRole('heading', {name: /dynamic properties/i }).first();
        this.enableAfterButton = page.locator('#enableAfter');

    }

    async verifyDynamicPropertyPage() {
        await expect(this.page).toHaveURL(/dynamic-properties/i);
        await expect(this.dynamicPageHeading).toBeVisible();

    }

    async verifyEnableAfter(timeout) {
        await expect(this.enableAfterButton).toBeVisible();
        await expect(this.enableAfterButton).toHaveText('Disabled');
        await expect(this.enableAfterButton).toBeEnabled({ timeout });
        await expect(this.enableAfterButton).toHaveText('Enabled');
        await this.enableAfterButton.click();
    }
}