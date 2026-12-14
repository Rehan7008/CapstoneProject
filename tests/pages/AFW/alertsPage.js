const { expect } = require('@playwright/test');

exports.AlertsPage = class AlertsPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: /Alerts/i }).first();
        this.promptButton = page.locator('#promtButton');
        this.promptResult = page.locator('#promptResult');
    }

    async verifyAlertsPage() {
        await expect(this.page).toHaveURL(/alerts/i);
        await expect(this.heading).toBeVisible();
    }

    async handlePromptAlert(inputText) {
        this.page.on("dialog", (dia) => {

            expect(dia.message()).toBe("Please enter your name");
            dia.accept(inputText);
        })

        await this.promptButton.click();
        await expect(this.promptResult).toHaveText(`You entered ${inputText}`);

        const promptMessage =  await this.promptResult.textContent();
        console.log('Prompt Message::', promptMessage); 
    }
};