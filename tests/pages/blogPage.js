const { test, expect } = require('@playwright/test');

exports.BlogPage = class BlogPage {
  constructor(page) {
    this.page = page;
    this.blogHeading = page.getByRole('heading', { name: /our blog/i }).first();
    this.readFullArticleLink = page.getByRole('link', { name: /read full article/i }).first();
    this.nextButton = page.getByRole('button', { name: /next/i }).first();
    this.previousButton = page.getByRole('button', { name: /previous/i }).first();
  }

  async gotoBlogPage() {
    await this.page.goto('https://www.xqa.io/blog');
  }

  async verifyBlogPage() {
    await expect(this.page).toHaveURL(/blog/i);
    await expect(this.blogHeading).toBeVisible();
  }

  async clickReadFullArticleLink() {
    await this.readFullArticleLink.click();
    await expect(this.page).toHaveURL(/gtu-education/i);
    await this.page.goBack();
    await expect(this.page).toHaveURL(/blog/i);
  }

  async clickNextButtonAndPreviousButton() {
    await this.nextButton.scrollIntoViewIfNeeded();
    await this.nextButton.click();
    await this.previousButton.scrollIntoViewIfNeeded();
    await expect(this.previousButton).toBeVisible();
    await this.previousButton.click();
  }



}