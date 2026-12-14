const { expect } = require('@playwright/test');

exports.SortablePage = class SortablePage {
    constructor(page) {
        this.page = page;
        this.sortablePageHeading = page.getByRole('heading', { name: /Sortable/i }).first();
        this.sortableList = page.locator('div.space-y-2.max-w-md').first();
        this.items = this.sortableList.locator('> div[draggable="true"]');
    }

    async verifySortablePage() {
        await expect(this.page).toHaveURL(/sortable/i);
        await expect(this.sortablePageHeading).toBeVisible();
        await expect(this.items).toHaveCount(6);
    }

    async getItemsOrder() {
        const texts = await this.items.allInnerTexts();
        return texts.map((text) => text.trim());
    }

    async dragItem2ToItem1AndVerify() {
        // Verify Item 2 is initially at position 2 (index 1) and print initial order
        await expect(this.items.nth(1)).toContainText(/Item 2/i);
        const initialOrder = await this.getItemsOrder();
        console.log('Initial order:', initialOrder);

        const item2 = this.items.filter({ hasText: /Item 2/i }).first();
        const item1 = this.items.filter({ hasText: /Item 1/i }).first();

        await item2.scrollIntoViewIfNeeded();
        await item2.dragTo(item1);

        // Verify Item 2 moved to position 1 (index 0) and print new order
        await expect(this.items.nth(0)).toContainText(/Item 2/i);
        const newOrder = await this.getItemsOrder();
        console.log('New order:', newOrder);
    }
};