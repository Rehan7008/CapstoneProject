const { expect } = require('@playwright/test');

exports.ToolTipsPage = class ToolTipsPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: /Tool Tips/i }).first();
        this.toolTipButton = page.locator('#toolTipButton');
        this.buttonToolTip = page.locator('#buttonToolTip');
    }

    async verifyToolTipsPage() {
        await expect(this.page).toHaveURL(/tool-tips/i);
        await expect(this.heading).toBeVisible();
    }

    async verifyButtonTooltipOnHover() {
        await this.toolTipButton.scrollIntoViewIfNeeded();
        await this.toolTipButton.hover();
        await expect(this.buttonToolTip).toBeVisible();
        await expect(this.buttonToolTip).toHaveText('You hovered over the Button');
    }
};