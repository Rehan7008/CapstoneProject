const {expect} = require('@playwright/test');


exports.WebTablesPage = class WebTablesPage {
    constructor(page) {
        this.page = page;
        this.webTablesPageHeading = page.getByRole('heading', { name: /Web Tables/i }).first();
        this.addButton = page.getByRole('button', { name: /Add/i }).first();
        this.searchBox = page.locator('#searchBox');
        this.grid = page.locator('div[role="grid"]');
        this.rows = this.grid.locator('div[role="row"]');
    }

    async verifyWebTablesPage() {
        await expect(this.page).toHaveURL(/web-tables/i);
        await expect(this.webTablesPageHeading).toBeVisible();
        await expect(this.addButton).toBeVisible();
        await expect(this.searchBox).toBeVisible();
        await expect(this.grid).toBeVisible();
    }

    async searchInWebTables(searchTerm) {
        await this.searchBox.fill(searchTerm);
        await this.page.waitForTimeout(1000); // Wait for 1 second to allow the table to update
    }

    async verifySearchResults(searchTerm) {
        const rowCount = await this.rows.count();
        for (let i = 0; i < rowCount; i++) {
            const rowText = await this.rows.nth(i).innerText();
            expect(rowText.toLowerCase()).toContain(searchTerm.toLowerCase());
        }
        
    }

}