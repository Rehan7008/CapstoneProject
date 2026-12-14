const { expect } = require('@playwright/test');

exports.AccordianPage = class AccordianPage {
    constructor(page) {
        this.page = page;
        this.accordianPageHeading = page.getByRole('heading', { name: /Accordian/i }).first();
        this.accordianHeading = page.locator('#section1-heading');
        this.accordianContent = page.locator('#section1-content');
    }

    async verifyAccordianPage() {
        await expect(this.page).toHaveURL(/accordian/i);
        await expect(this.accordianPageHeading).toBeVisible();
        await expect(this.accordianHeading).toBeVisible();
    }

    async toggleFirstAccordian() {
        // Collapse if currently expanded, then expand again
        await this.accordianHeading.click();
        await expect(this.accordianContent).toBeHidden();

        await this.accordianHeading.click();
        await expect(this.accordianContent).toBeVisible();
        await expect(this.accordianContent).toContainText(/Lorem Ipsum is simply dummy text/i);
    }
};