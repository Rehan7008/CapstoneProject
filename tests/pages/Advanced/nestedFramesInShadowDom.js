const { expect } = require("@playwright/test");

exports.NestedFramesInShadowDomPage = class NestedFramesInShadowDomPage {

    constructor(page){
        this.page = page;
        this.nestedFramesInShadowDomPageheading = page.getByRole('heading', { name: /Nested Frames in Shadow DOM/i }).first();
        this.shadowContextText = page.getByText(/Shadow Root Context/i).first();

        this.parentFrame = page.frameLocator('iframe#parent-frame').first();
        this.parentFrameLabel = this.parentFrame.locator('p', { hasText: /Parent Iframe/i }).first();

        this.childFrame = this.parentFrame.locator('iframe').first();
        this.childFrameLocator = this.parentFrame.frameLocator('iframe').first();
        this.childFrameLabel = this.childFrameLocator.locator('p', { hasText: /Child Iframe \(Deepest\)/i }).first();
    }

    async verifyNestedFramesInShadowDomPage() {
        await expect(this.page).toHaveURL(/nested-frames-in-shadow-dom/i);
        await expect(this.nestedFramesInShadowDomPageheading).toBeVisible();
        await expect(this.shadowContextText).toBeVisible();//verify shadow dom text
    }

    async verifyNestedFrames() {
        await expect(this.parentFrameLabel).toBeVisible();
        await expect(this.parentFrameLabel).toHaveText('Parent Iframe');

        await expect(this.childFrame).toBeVisible();
        await expect(this.childFrameLabel).toBeVisible();
        await expect(this.childFrameLabel).toHaveText('Child Iframe (Deepest)');
    }


}