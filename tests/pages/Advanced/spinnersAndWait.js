const { expect } = require('@playwright/test');

exports.SpinnersAndWaitPage = class SpinnersAndWaitPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: /Spinners & Wait Conditions/i }).first();
        this.startLoaderButton = page.locator('#start-loader');
        this.spinner = page.locator('#spinner');
        this.delayedText = page.locator('#delayed-text');
    }

    async verifyPage() {
        await expect(this.page).toHaveURL(/spinners|wait/i);
        await expect(this.heading).toBeVisible();
        await expect(this.startLoaderButton).toBeVisible();
        await expect(this.startLoaderButton).toBeEnabled();
        await expect(this.startLoaderButton).toHaveText(/Start Loading/i);
    }

    async verifyBeforeLoading() {
        // Before clicking: button is ready and delayed result is not shown yet
        await expect(this.startLoaderButton).toBeEnabled();
        await expect(this.startLoaderButton).toHaveText(/Start Loading/i);
        await expect(this.delayedText).toBeHidden();

        // Click to start loading
        await this.startLoaderButton.click();
    }

    async verifyDuringLoading() {
        // During loading: button shows "Loading..." / is disabled and spinner is visible
        await expect(this.startLoaderButton).toHaveText(/Loading\.\.\./i);
        await expect(this.startLoaderButton).toBeDisabled();
        await expect(this.spinner).toBeVisible();
    }

    async verifyAfterLoading(timeout) {
        // After loading completes: spinner disappears, button resets, and success message appears
        await expect(this.spinner).toBeHidden({ timeout });
        await expect(this.startLoaderButton).toBeEnabled({ timeout });
        await expect(this.startLoaderButton).toHaveText(/Start Loading/i);
        await expect(this.delayedText).toBeVisible({ timeout });
        await expect(this.delayedText).toContainText(/Success! The loading is complete\./i);
    }
};