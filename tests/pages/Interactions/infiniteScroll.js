const { expect } = require('@playwright/test');

exports.InfiniteScrollPage = class InfiniteScrollPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: /Infinite Scroll/i }).first();
        this.scrollContainer = page.getByTestId('infinite-scroll-container');
        this.items = this.scrollContainer.locator('[data-testid^="scroll-item-"]');
        this.itemsCount = page.getByTestId('items-count');
    }

    async verifyInfiniteScrollPage() {
        await expect(this.page).toHaveURL(/infinite-scroll/i);
        await expect(this.heading).toBeVisible();
        await expect(this.scrollContainer).toBeVisible();
        await expect(this.itemsCount).toBeVisible();
    }

    async getCountValue() {
        const textInside = await this.itemsCount.textContent();
        return Number((textInside || '').trim());
    }

    async scrollContainerAndVerifyNewCount(wait = 1500) {
        // 1. Check and verify initial item count
        await this.itemsCount.scrollIntoViewIfNeeded();
        await expect(this.itemsCount).toBeVisible();
        const oldCount = await this.getCountValue();
        expect(oldCount).toBeGreaterThan(0);
        console.log('Initial item count:', oldCount);

        // 2. Scroll down by scrolling the last item into view
        await this.scrollContainer.scrollIntoViewIfNeeded();
        const totalItems = await this.items.count();
        expect(totalItems).toBeGreaterThan(0);
        await this.items.nth(totalItems - 1).scrollIntoViewIfNeeded();


        // 3. Wait till new items load using waitForTimeout()
        await this.page.waitForTimeout(wait);

        // 4. Go back to items-count, check and verify new item count, and compare with old count
        await this.itemsCount.scrollIntoViewIfNeeded();
        await expect(this.itemsCount).toBeVisible();

        const newCount = await this.getCountValue();
        expect(newCount).toBeGreaterThan(0);
        expect(newCount).not.toBe(oldCount);
        expect(newCount).toBeGreaterThan(oldCount);
        console.log('New item count:', newCount);
    }
};