const { expect } = require('@playwright/test');

exports.ProgressBarPage = class ProgressBarPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: /Progress Bar/i }).first();
        this.progressBar = page.locator("div[role='progressbar']").first();
        this.startStopButton = page.locator('#startStopButton');
    }

    async verifyProgressBarPage() {
        await expect(this.page).toHaveURL(/progress-bar/i);
        await expect(this.heading).toBeVisible();

    }

    async verifyInitialState() {
        await expect(this.startStopButton).toBeEnabled();
        await expect(this.startStopButton).toHaveText(/Start/i);
        await expect(this.progressBar).toHaveAttribute('aria-valuenow', '0');
        await expect(this.progressBar).toHaveText('');
    }

    async clickStartButton(){
        await this.startStopButton.click();
    }

    async verifyRunningState() {
        await expect(this.startStopButton).toBeDisabled();
        await expect(this.startStopButton).toHaveText(/Running\.\.\./i);
    }

    async verifyCompletedState(timeout) {
        await expect(this.progressBar).toHaveAttribute('aria-valuenow', '100', { timeout });
        await expect(this.progressBar).toHaveText('100%', { timeout });
        await expect(this.startStopButton).toBeEnabled({ timeout });
        await expect(this.startStopButton).toHaveText(/Reset/i, { timeout });
    }

};