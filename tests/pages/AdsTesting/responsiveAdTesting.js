const { expect } = require('@playwright/test');

exports.ResponsiveAdsPage = class ResponsiveAdsPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: /Responsive Ads/i }).first();
        this.mobileButton = page.getByRole('button', { name: /Mobile \(350px\)/i }).first();
        this.desktopButton = page.getByRole('button', { name: /Desktop \(Full\)/i }).first();
        this.adContainer = page.getByTestId('responsive-ad-container').first();
    }

    async verifyResponsiveAdsPage() {
        await expect(this.page).toHaveURL(/responsive-ads/i);
        await expect(this.heading).toBeVisible();
    }

    async scrollFirstAdCompletelyIntoView() {
        await this.adContainer.scrollIntoViewIfNeeded();
        await this.adContainer.evaluate((el) => {
            el.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'nearest' });
        });
        await expect(this.adContainer).toBeVisible();
    }

    async verifyMobileAndDesktopResponsiveness() {
        const initialViewport = this.page.viewportSize();

        // 1. Mobile button click (once) -> scroll first ad completely into view -> verify size & viewport
        await this.mobileButton.scrollIntoViewIfNeeded();
        await this.mobileButton.click();
        await expect(this.adContainer).toHaveAttribute('data-width', 'mobile');
        await this.scrollFirstAdCompletelyIntoView();
        const mobileBox = await this.adContainer.boundingBox();
        expect(mobileBox).not.toBeNull();
        expect(this.page.viewportSize()).toEqual(initialViewport);

        // 2. Desktop button click (once) -> scroll first ad completely into view -> verify size increases & viewport stays same
        await this.desktopButton.scrollIntoViewIfNeeded();
        await this.desktopButton.click();
        await expect(this.adContainer).toHaveAttribute('data-width', 'full');
        await this.scrollFirstAdCompletelyIntoView();
        const desktopBox = await this.adContainer.boundingBox();
        expect(desktopBox).not.toBeNull();
        expect(desktopBox.width).toBeGreaterThan(mobileBox.width);
        expect(this.page.viewportSize()).toEqual(initialViewport);
    }
};