const { test, expect } = require('@playwright/test');

exports.PracticePage = class PracticePage {
    constructor(page) {
        this.page = page;
        this.practicePageHeading = page.getByRole('heading', { name: /Welcome to the Practice Area/i }).first();
        this.elementsLink = page.getByRole('link', { name: /Elements/i }).first();
        this.webTablesLink = page.getByRole('link', { name: /Web Tables/i }).first();
        this.dynamicPropertiesLink = page.getByRole('link', { name: /Dynamic Properties/i }).first();
        this.shadowDomInIFrameLink = page.getByRole('link', {name: /Shadow DOM in Iframe/i }).first();
        this.nestedFramesInShadowDomLink = page.getByRole('link', {name: /Nested Frames in Shadow DOM/i }).first();
        this.spinnersAndWaitLink = page.getByRole('link', {name: /Spinners & Wait/i }).first();
        this.practiceFormPageLink = page.getByRole('link', {name: /Practice Form/i }).first();
        this.browserWindowPageLink = page.getByRole('link', {name: /Browser Windows/i }).first();
        this.alertsLink = page.getByRole('link', {name: /Alerts/i }).first();
        this.accordianPageLink = page.getByRole('link', {name: /Accordian/i }).first();
        this.autoCompleteLink = page.getByRole('link', { name: /Auto Complete/i }).first();
        this.sliderLink = page.getByRole('link', { name: /Slider/i }).first();
        this.progressBarLink = page.getByRole('link', { name: /Progress Bar/i }).first();
        this.tooltipLink = page.getByRole('link', { name: /Tool Tips/i }).first();
        this.menuLink = page.getByRole('link', { name: /Menu/i }).first();
        this.selectMenuLink = page.getByRole('link', { name: /Select Menu/i }).first();
        this.sortableLink = page.getByRole('link', { name : /Sortable/i}).first();
        this.selectableLink = page.getByRole('link', { name: /Selectable/i }).first();
        this.resizableLink = page.getByRole('link', { name: /Resizable/i }).first();
        this.contextMenuPageLink = page.getByRole('link', { name: /Context Menu/i }).first();
        this.infiniteScrollLink = page.getByRole('link', { name: /Infinite Scroll/i }).first();
        this.loginPageLink = page.getByRole('link', { name: /Login/i }).first();
        this.keyboardNavigationLink = page.getByRole('link', { name: /Keyboard Navigation/i }).first();
        this.lazyLoadingLink = page.getByRole('link', { name: /Lazy Loading/i }).first();
        this.responsiveAdsLink = page.getByRole('link', { name: /Responsive Ads/i }).first();
    }   

    async gotoAndVerifyPracticePage() {
        await this.page.goto('https://www.xqa.io/practice');
        await expect(this.page).toHaveURL(/practice/i);
        await expect(this.practicePageHeading).toBeVisible();
    }

    async scrollToBottomAndBackToTop() {
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await this.page.waitForTimeout(1000); // Wait for 1 second at the bottom
        await this.page.evaluate(() => window.scrollTo(0, 0));
        await this.page.waitForTimeout(1000); // Wait for 1 second at the top
    }

    async openWebTablesPage() {
        await this.webTablesLink.scrollIntoViewIfNeeded();
        await expect(this.webTablesLink).toBeVisible();
        await this.webTablesLink.click();
        await expect(this.page).toHaveURL(/web-tables/i);
    }

    async openDynamicPropertiesPage() {

        await this.dynamicPropertiesLink.scrollIntoViewIfNeeded();
        await expect(this.dynamicPropertiesLink).toBeVisible();
        await this.dynamicPropertiesLink.click();
        await expect(this.page).toHaveURL(/dynamic-properties/i);

    }


    async openShadowDomInIframePage(){
        await this.shadowDomInIFrameLink.scrollIntoViewIfNeeded();
        await expect(this.shadowDomInIFrameLink).toBeVisible();
        await this.shadowDomInIFrameLink.click();
        await expect(this.page).toHaveURL(/shadow-dom-in-iframe/i);
    }

    async openNestedFramesInShadowDomPage(){
        await this.nestedFramesInShadowDomLink.scrollIntoViewIfNeeded();
        await expect(this.nestedFramesInShadowDomLink).toBeVisible();
        await this.nestedFramesInShadowDomLink.click();
        await expect(this.page).toHaveURL(/nested-frames-in-shadow-dom/i);
    }

    async openSpinnersAndWaitPage() {
        await this.spinnersAndWaitLink.scrollIntoViewIfNeeded();
        await expect(this.spinnersAndWaitLink).toBeVisible();
        await this.spinnersAndWaitLink.click();
        await expect(this.page).toHaveURL(/spinners/i);

    }

    async openPracticeFormPage() {
        await this.practiceFormPageLink.scrollIntoViewIfNeeded();
        await expect(this.practiceFormPageLink).toBeVisible();
        await this.practiceFormPageLink.click();
        await expect(this.page).toHaveURL(/practice-form/i);

    }

    async openBrowserWindowPage() {
        await this.browserWindowPageLink.scrollIntoViewIfNeeded();
        await expect(this.browserWindowPageLink).toBeVisible();
        await this.browserWindowPageLink.click();
        await expect(this.page).toHaveURL(/browser-windows/i);

    }

    async openAlertsPage() {
        await this.alertsLink.scrollIntoViewIfNeeded();
        await expect(this.alertsLink).toBeVisible();
        await this.alertsLink.click();
        await expect(this.page).toHaveURL(/alerts/i);

    }

    async openAccordianPage() {
        await this.accordianPageLink.scrollIntoViewIfNeeded();
        await expect(this.accordianPageLink).toBeVisible();
        await this.accordianPageLink.click();
        await expect(this.page).toHaveURL(/accordian/i);
    }

    async openAutoCompletePage() {
        await this.autoCompleteLink.scrollIntoViewIfNeeded();
        await expect(this.autoCompleteLink).toBeVisible();
        await this.autoCompleteLink.click();
        await expect(this.page).toHaveURL(/auto-complete/i);
    }

    async openSliderPage() {
        await this.sliderLink.scrollIntoViewIfNeeded();
        await expect(this.sliderLink).toBeVisible();
        await this.sliderLink.click();
        await expect(this.page).toHaveURL(/slider/i);
    }

    async openProgressBarPage() {
        await this.progressBarLink.scrollIntoViewIfNeeded();
        await expect(this.progressBarLink).toBeVisible();
        await this.progressBarLink.click();
        await expect(this.page).toHaveURL(/progress-bar/i);
    }

    async openTooltipsPage() {
        await this.tooltipLink.scrollIntoViewIfNeeded();
        await expect(this.tooltipLink).toBeVisible();
        await this.tooltipLink.click();
        await expect(this.page).toHaveURL(/tool-tips/i);
    }

    async openMenuPage() {
        await this.menuLink.scrollIntoViewIfNeeded();
        await expect(this.menuLink).toBeVisible();
        await this.menuLink.click();
        await expect(this.page).toHaveURL(/menu/i);
    }

    async openSelectMenuPage() {
        await this.selectMenuLink.scrollIntoViewIfNeeded();
        await expect(this.selectMenuLink).toBeVisible();
        await this.selectMenuLink.click();
        await expect(this.page).toHaveURL(/select-menu/i);
    }

    async openSortablePage() {
        await this.sortableLink.scrollIntoViewIfNeeded();
        await expect(this.sortableLink).toBeVisible();
        await this.sortableLink.click();
        await expect(this.page).toHaveURL(/sortable/i);
    }

    async openSelectablePage() {
        await this.selectableLink.scrollIntoViewIfNeeded();
        await expect(this.selectableLink).toBeVisible();
        await this.selectableLink.click();
        await expect(this.page).toHaveURL(/selectable/i);
    }

    async openResizablePage() {
        await this.resizableLink.scrollIntoViewIfNeeded();
        await expect(this.resizableLink).toBeVisible();
        await this.resizableLink.click();
        await expect(this.page).toHaveURL(/resizable/i);
    }

    async openContextMenuPage() {
        await this.contextMenuPageLink.scrollIntoViewIfNeeded();
        await expect(this.contextMenuPageLink).toBeVisible();
        await this.contextMenuPageLink.click();
        await expect(this.page).toHaveURL(/context-menu/i);
    }

    async openInfiniteScrollPage() {
        await this.infiniteScrollLink.scrollIntoViewIfNeeded();
        await expect(this.infiniteScrollLink).toBeVisible();
        await this.infiniteScrollLink.click();
        await expect(this.page).toHaveURL(/infinite-scroll/i);
    }

    async openLoginPage() {
        await this.loginPageLink.scrollIntoViewIfNeeded();
        await expect(this.loginPageLink).toBeVisible();
        await this.loginPageLink.click();
        await expect(this.page).toHaveURL(/login/i);
    }

    async openKeyboardNavigationPage() {
        await this.keyboardNavigationLink.scrollIntoViewIfNeeded();
        await expect(this.keyboardNavigationLink).toBeVisible();
        await this.keyboardNavigationLink.click();
        await expect(this.page).toHaveURL(/keyboard-navigation/i);
    }

    async openLazyLoadingPage() {
        await this.lazyLoadingLink.scrollIntoViewIfNeeded();
        await expect(this.lazyLoadingLink).toBeVisible();
        await this.lazyLoadingLink.click();
        await expect(this.page).toHaveURL(/lazy-loading/i);
    }

    async openResponsiveAdsPage() {
        await this.responsiveAdsLink.scrollIntoViewIfNeeded();
        await expect(this.responsiveAdsLink).toBeVisible();
        await this.responsiveAdsLink.click();
        await expect(this.page).toHaveURL(/responsive-ads/i);
    }

  
}