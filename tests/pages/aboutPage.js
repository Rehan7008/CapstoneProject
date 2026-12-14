const { test, expect } = require('@playwright/test');

exports.AboutPage = class AboutPage {
    constructor(page) {
        this.page = page;
        this.aboutPageHeading = page.getByRole('heading', { name: 'About XQA' }).first();
        this.contactInfoHeading = page.getByRole('heading', { name: /contact info/i }).first();
        this.contactEmailText = page.getByText(/contact@xqa\.io/i).first();
    }

    async gotoAndVerifyAboutPage() {
        await this.page.goto('https://www.xqa.io/about');
        await expect(this.page).toHaveURL(/about/i);
    }

    async verifyAboutPageHeading() {
        await expect(this.aboutPageHeading).toBeVisible();
    }

    async verifyContactInfoHeadingAndEmailText() {
        await this.contactInfoHeading.scrollIntoViewIfNeeded();
        await expect(this.contactInfoHeading).toBeVisible();
        await expect(this.contactEmailText).toBeVisible();
    }

  
}
