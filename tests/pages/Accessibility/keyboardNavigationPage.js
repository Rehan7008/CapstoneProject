const { expect } = require('@playwright/test');

exports.KeyboardNavigationPage = class KeyboardNavigationPage {
    constructor(page) {
        this.page = page;
        this.keyboardNavigationPageHeading = page.getByRole('heading', { name: /Keyboard Navigation Practice/i }).first();
        this.statusBox = page.locator('div.bg-blue-50').first();
        this.navList = page.getByTestId('keyboard-nav-list');
        this.dashboardItem = this.navList.locator('[data-testid="nav-item-1"]');

        this.tab1Button = page.getByTestId('tab-1');
        this.tab2Button = page.getByTestId('tab-2');
        this.skippedTabButton = page.getByTestId('tab-skip');
        this.tab3Button = page.getByTestId('tab-3');
    }

    async verifyKeyboardNavigationPage() {
        await expect(this.page).toHaveURL(/keyboard-navigation/i);
        await expect(this.keyboardNavigationPageHeading).toBeVisible();
    }

    async getCurrentFocusValue() {
        const focusLine = this.page.locator('p', { hasText: /Current Focus:/i }).first();
        const rawText = (await focusLine.textContent()) || '';
        return rawText
            .replace(/Current Focus\s*:/i, '')
            .replace(/["']/g, '')
            .trim();
    }

    async getSelectedItemsValue() {
        const selectedLine = this.page.locator('p', { hasText: /Selected Items:/i }).first();
        const rawText = (await selectedLine.textContent()) || '';
        return rawText
            .replace(/Selected Items\s*:/i, '')
            .replace(/["']/g, '')
            .trim();
    }

    async selectAndUnselectDashboard() {
        // Focus Dashboard and select with Enter
        await this.dashboardItem.scrollIntoViewIfNeeded();
        await this.dashboardItem.focus();
        await expect(this.dashboardItem).toBeFocused();
        await this.page.keyboard.press('Enter');
        await expect(this.dashboardItem).toHaveAttribute('aria-selected', 'true');

        // Verify Selected Items is Dashboard (and check Current Focus)
        await expect.poll(async () => this.getSelectedItemsValue()).toMatch(/Dashboard/i);
        await expect.poll(async () => this.getCurrentFocusValue()).toMatch(/Dashboard|None/i);

        // Unselect Dashboard with Space bar and verify Selected Items text is None
        await this.dashboardItem.focus();
        await this.page.keyboard.press('Space');
        await expect(this.dashboardItem).toHaveAttribute('aria-selected', 'false');
        await expect.poll(async () => this.getSelectedItemsValue()).toMatch(/^None$/i);
    }

    async traverseAndVerifySkipNegativeTabIndex() {
        await this.tab1Button.scrollIntoViewIfNeeded();
        await this.tab1Button.focus();
        await expect(this.tab1Button).toBeFocused();
        
        // Traverse with Tab to Second (Tab 2)
        await this.page.keyboard.press('Tab');
        await expect(this.tab2Button).toBeFocused();
        
        // Traverse with Tab: tabIndex="-1" is skipped, moving directly to Third (Tab 3)
        await this.page.keyboard.press('Tab');
        await expect(this.skippedTabButton).not.toBeFocused();
        await expect(this.tab3Button).toBeFocused();
        
    }
}