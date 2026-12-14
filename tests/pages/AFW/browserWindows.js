const { expect } = require('@playwright/test');

exports.BrowserWindowsPage = class BrowserWindowsPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: /Browser Windows/i }).first();
        this.tabButton = page.locator('#tabButton');
        this.windowButton = page.locator('#windowButton');
    }

    async verifyBrowserWindowsPage() {
        await expect(this.page).toHaveURL(/browser-windows/i);
        await expect(this.heading).toBeVisible();
    }

    async verifyNewTab() {
        const [newTab] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.tabButton.click(),
        ]);

        await newTab.waitForLoadState('domcontentloaded');
        await expect(newTab).toHaveURL(/practice/i);
        await newTab.close();
        console.log('The tab has been verified and closed!');
    }

    async verifyNewWindow() {
        const [newWindow] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.windowButton.click(),
        ]);

        await newWindow.waitForLoadState('domcontentloaded');
        await expect(newWindow).toHaveURL(/practice/i);
        await newWindow.close();
        console.log('The window has been verified and closed!');
    }
};