const { expect } = require('@playwright/test');

exports.ContextMenuPage = class ContextMenuPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: /Context Menu/i }).first();
        this.contextMenuArea = page.getByTestId('context-menu-area');
        this.contextMenu = page.getByTestId('context-menu');
        this.editButton = page.getByTestId('context-menu-edit');
        this.resultMessage = page.getByTestId('context-menu-result');
    }

    async verifyContextMenuPage() {
        await expect(this.page).toHaveURL(/context-menu/i);
        await expect(this.heading).toBeVisible();
        await expect(this.contextMenuArea).toBeVisible();
    }

    async clickEditAndVerifyMessage() {
        await this.contextMenuArea.scrollIntoViewIfNeeded();
        await this.contextMenuArea.click({ button: 'right' });
        await expect(this.contextMenu).toBeVisible();

        await expect(this.editButton).toBeVisible();
        await expect(this.editButton).toBeEnabled();
        await this.editButton.click();

        await expect(this.resultMessage).toBeVisible();
        await expect(this.resultMessage).toContainText(/Last Action: You clicked "Edit"/i);

        const result =  await this.resultMessage.textContent();
        console.log('Result message:', result);

    }
};