const { expect } = require('@playwright/test');

exports.SelectMenuPage = class SelectMenuPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: /Select Menu/i }).first();
        this.customSelectWrapper = page.locator('#withOptGroup');
        this.customSelectTrigger = this.customSelectWrapper.locator('> div').first();
        this.customSelectMenu = this.customSelectWrapper.locator('div.absolute.top-full').first();
    }

    async verifySelectMenuPage() {
        await expect(this.page).toHaveURL(/select-menu/i);
        await expect(this.heading).toBeVisible();
        await expect(this.customSelectWrapper).toBeVisible();
        await expect(this.customSelectTrigger).toBeVisible();
        await expect(this.customSelectTrigger).toContainText(/Select Option/i);
    }

    async verifyGroup1AndSelectOption1() {
        await this.customSelectTrigger.scrollIntoViewIfNeeded();
        await this.customSelectTrigger.click();
        await expect(this.customSelectMenu).toBeVisible();

        const group1Heading = this.customSelectMenu.getByText(/Group 1/i).first();
        await expect(group1Heading).toBeVisible();
        await expect(group1Heading).toHaveText('Group 1');

        const option1 = this.customSelectMenu.locator('div.cursor-pointer').filter({ hasText: /Group 1, Option 1/i }).first();
        await expect(option1).toBeVisible();
        await option1.click();

        await expect(this.customSelectMenu).toBeHidden();
        await expect(this.customSelectTrigger).toContainText('Group 1, Option 1');
    }
};