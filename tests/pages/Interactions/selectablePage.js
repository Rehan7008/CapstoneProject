const { expect } = require('@playwright/test');

exports.SelectablePage = class SelectablePage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: /Selectable/i }).first();
        this.selectableList = page.locator('#selectable');
        this.items = this.selectableList.locator('> li');
    }

    async verifySelectablePage() {
        await expect(this.page).toHaveURL(/selectable/i);
        await expect(this.heading).toBeVisible();
        await expect(this.items).toHaveCount(5);
    }

    async selectFirstTwoItemsAndVerify() {
        const firstItem = this.items.nth(0);
        const secondItem = this.items.nth(1);

        await firstItem.scrollIntoViewIfNeeded();
        await firstItem.click();
        await expect(firstItem).toHaveClass(/bg-blue-600/);
        await expect(firstItem).toHaveClass(/text-white/);

        await secondItem.click();
        await expect(secondItem).toHaveClass(/bg-blue-600/);
        await expect(secondItem).toHaveClass(/text-white/);
    }
};