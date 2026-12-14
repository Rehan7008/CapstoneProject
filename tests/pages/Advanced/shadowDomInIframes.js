const { expect } = require("@playwright/test");

exports.ShadowDomInIframePage = class ShadowDomInIframePage{

    constructor(page){
        this.page = page;
        this.heading = page.getByRole('heading', { name: /Shadow DOM in Iframe/i }).first();
        this.iframe = page.frameLocator('iframe').first();
        this.iframeHeading = this.iframe.getByRole('heading', { name: /Iframe Content Area/i });
        this.shadowHost = this.iframe.locator('#shadow-host');
        this.shadowContextHeading = this.iframe.locator('.shadow-box h4');
        this.destinyButton = this.iframe.locator('#destiny');
    }

    async verifyShadowDomInIframePage() {

        await expect(this.page).toHaveURL(/shadow-dom-in-iframe/i);
        await expect(this.heading).toBeVisible();
        await expect(this.iframeHeading).toBeVisible();
        await expect(this.shadowHost).toBeVisible();

    }

    async clickDestinyAndVerifyAlert(expectedMessage) {
        await expect(this.shadowContextHeading).toHaveText(/Shadow DOM Context/i);
        await expect(this.destinyButton).toBeVisible();
        await expect(this.destinyButton).toHaveText(/Click Destiny/i);

        let dialogMessage = '';
        this.page.once('dialog', async (dialog) => {
            dialogMessage = dialog.message();
            await this.page.waitForTimeout(1500);
            await dialog.accept();
        });

        await this.destinyButton.click();
        expect(dialogMessage).toBe(expectedMessage);
    }
} 