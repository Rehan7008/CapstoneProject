const { expect } = require('@playwright/test');

exports.AutoCompletePage = class AutoCompletePage {
    constructor(page) {
        this.page = page;
        this.autoCompleteHeading = page.getByRole('heading', { name: /Auto Complete/i }).first();
        this.colorInput = page.locator('#autoCompleteMultipleInput');
        this.suggestionsDropdown = page.locator('div.absolute.z-10').first();
    }

    async verifyAutoCompletePage() {
        await expect(this.page).toHaveURL(/auto-complete/i);
        await expect(this.autoCompleteHeading).toBeVisible();
    }

    async selectColor(queryText, exactColorName) {
        await this.colorInput.fill(queryText);
        await expect(this.suggestionsDropdown).toBeVisible();

        const optionColour = this.page.locator(`#react-select-option-${exactColorName}`);
        if (await optionColour.count()) {
            await expect(optionColour).toBeVisible();
            await optionColour.click();
        } 
        await expect(this.page.getByText(new RegExp(`^${exactColorName}$`, 'i')).first()).toBeVisible();
    }
};