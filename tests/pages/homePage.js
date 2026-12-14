const {expect} = require('@playwright/test')

exports.HomePage = class HomePage {
    constructor(page) {
        this.page = page;
        this.startPracticingLink = page.getByRole('link', { name: 'Start Practicing Free →'}).first();
        this.blogSectionHeading = page.getByRole('heading', { name: 'Latest from our blog' }).first();
    }

    async gotoHomePage() {
        await this.page.goto('/');
    }

    async verifyTitle() {
        await expect(this.page).toHaveTitle(/XQA - Free Selenium & Automation Testing Practice Website/i);
    }

    async clickStartPracticingLink() {
        await this.startPracticingLink.click();
        await expect(this.page).toHaveURL(/practice/i);
        // await expect(this.page).toHaveURL(/learn/i);
    }

    async scrollToAndVerifyBlogSectionHeading() {
        await this.blogSectionHeading.scrollIntoViewIfNeeded();
        await expect(this.blogSectionHeading).toBeVisible();
    }

}   