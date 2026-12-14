const { expect } = require('@playwright/test');

exports.LazyLoadingPage = class LazyLoadingPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: /Lazy Loading/i }).first();
        this.loadedCount = page.getByTestId('loaded-count');
        this.lazyImages = page.locator('[data-testid^="lazy-image-"]');
    }

    async verifyLazyLoadingPage() {
        await expect(this.page).toHaveURL(/lazy-loading/i);
        await expect(this.heading).toBeVisible();
        await expect(this.loadedCount).toBeVisible();
    }

    async getLoadedCountText() {
        const rawText = (await this.loadedCount.textContent()) || '';
        return rawText.replace(/\s+/g, '').trim();
    }

    async verifyInitialLoad() {
        // 1. Check that initial loaded value is 12/20
        await this.loadedCount.scrollIntoViewIfNeeded();
        await expect(this.loadedCount).toBeVisible();
        const initialText = await this.getLoadedCountText();
        expect(initialText).toBe('12/20');
        console.log('Initial loaded count:', initialText);
    }

    async ScrollBottom(waitMs) {
        // 2. Scroll to the bottom of the page and wait for lazy images to load
        const totalImages = await this.lazyImages.count();
        expect(totalImages).toBeGreaterThan(0);

        const lastImageCard = this.lazyImages.nth(totalImages - 1);
        await lastImageCard.scrollIntoViewIfNeeded();
        await expect(lastImageCard).toBeVisible();
        await this.page.waitForTimeout(waitMs);
    }

    async CheckFinalLoad(){
        // 3. Go back to loaded value and check that it became 20/20
        await this.loadedCount.scrollIntoViewIfNeeded();
        await expect(this.loadedCount).toBeVisible();
        await expect.poll(async () => this.getLoadedCountText()).toBe('20/20');
        const finalText = await this.getLoadedCountText();
        console.log('Updated loaded count:', finalText);
    }
};