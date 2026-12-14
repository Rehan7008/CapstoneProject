const { expect } = require('@playwright/test');

exports.MenuPage = class MenuPage {
    constructor(page) {
        this.page = page;
        this.menuPageHeading = page.getByRole('heading', { name: /Menu/i }).first();
        this.nav = page.locator('#nav');
        this.mainItem2 = this.nav.getByRole('link', { name: /Main Item 2/i }).first();
        this.subSubList = this.nav.getByRole('link', { name: /SUB SUB LIST/i }).first();
        this.subSubItem1 = this.nav.getByRole('link', { name: /Sub Sub Item 1/i }).first();
    }

    async verifyMenuPage() {
        await expect(this.page).toHaveURL(/menu/i);
        await expect(this.menuPageHeading).toBeVisible();
        await expect(this.nav).toBeVisible();
        await expect(this.mainItem2).toBeVisible();
        await expect(this.mainItem2).toHaveText('Main Item 2');
    }

    async hoverMainItem2ToSubSubItem1() {
        await this.mainItem2.hover();
        await expect(this.subSubList).toBeVisible();
        await expect(this.subSubList).toHaveText('SUB SUB LIST »');

        await this.subSubList.hover();
        await expect(this.subSubItem1).toBeVisible();
        await expect(this.subSubItem1).toHaveText('Sub Sub Item 1');

        await this.subSubItem1.hover();
    }
};