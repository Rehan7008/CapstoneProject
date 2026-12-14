const {test, expect} = require('@playwright/test');

exports.LearnPage = class LearnPage {
    constructor(page) {
        this.page = page;
        this.learnHeading = page.getByRole('heading', { name: /learn programming for free/i }).first();
        this.exploreTopicHeading = page.getByRole('heading', { name: /explore topics/i }).first();
        this.pythonTopicLink = page.getByRole('link', { name: /python/i }).first();
    }

    async gotoLearnPage() {
        await this.page.goto('https://www.xqa.io/learn');
    }

    async verifyLearnPage() {
        await expect(this.page).toHaveURL(/learn/i);
        await expect(this.learnHeading).toBeVisible();
    }

    async verifyExploreTopicHeading() {
        await expect(this.exploreTopicHeading).toBeVisible();
    }

    async clickPythonTopicLink() {
        await this.pythonTopicLink.click();
        await expect(this.page).toHaveURL(/python/i);
        await this.page.goBack();
        await expect(this.page).toHaveURL(/learn/i);
    }
}