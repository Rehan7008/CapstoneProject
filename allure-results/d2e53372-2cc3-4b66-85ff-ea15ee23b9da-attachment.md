# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test\projectTest.spec.js >> Practice Page  >> activites inside practice page
- Location: tests\test\projectTest.spec.js:86:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /Welcome to the Practice Area/i }).first()
Expected: visible
Timeout: 6000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: /Welcome to the Practice Area/i }).first() with timeout 6000ms
  - waiting for getByRole('heading', { name: /Welcome to the Practice Area/i }).first()

```

```yaml
- 'heading "Application error: a client-side exception has occurred while loading www.xqa.io (see the browser console for more information)." [level=2]'
```

# Test source

```ts
  1   | const { test, expect } = require('@playwright/test');
  2   | 
  3   | exports.PracticePage = class PracticePage {
  4   |     constructor(page) {
  5   |         this.page = page;
  6   |         this.practicePageHeading = page.getByRole('heading', { name: /Welcome to the Practice Area/i }).first();
  7   |         this.elementsLink = page.getByRole('link', { name: /Elements/i }).first();
  8   |         this.webTablesLink = page.getByRole('link', { name: /Web Tables/i }).first();
  9   |         this.dynamicPropertiesLink = page.getByRole('link', { name: /Dynamic Properties/i }).first();
  10  |         this.shadowDomInIFrameLink = page.getByRole('link', {name: /Shadow DOM in Iframe/i }).first();
  11  |         this.nestedFramesInShadowDomLink = page.getByRole('link', {name: /Nested Frames in Shadow DOM/i }).first();
  12  |         this.spinnersAndWaitLink = page.getByRole('link', {name: /Spinners & Wait/i }).first();
  13  |         this.practiceFormPageLink = page.getByRole('link', {name: /Practice Form/i }).first();
  14  |         this.browserWindowPageLink = page.getByRole('link', {name: /Browser Windows/i }).first();
  15  |         this.alertsLink = page.getByRole('link', {name: /Alerts/i }).first();
  16  |         this.accordianPageLink = page.getByRole('link', {name: /Accordian/i }).first();
  17  |         this.autoCompleteLink = page.getByRole('link', { name: /Auto Complete/i }).first();
  18  |         this.sliderLink = page.getByRole('link', { name: /Slider/i }).first();
  19  |         this.progressBarLink = page.getByRole('link', { name: /Progress Bar/i }).first();
  20  |         this.tooltipLink = page.getByRole('link', { name: /Tool Tips/i }).first();
  21  |         this.menuLink = page.getByRole('link', { name: /Menu/i }).first();
  22  |         this.selectMenuLink = page.getByRole('link', { name: /Select Menu/i }).first();
  23  |         this.sortableLink = page.getByRole('link', { name : /Sortable/i}).first();
  24  |         this.selectableLink = page.getByRole('link', { name: /Selectable/i }).first();
  25  |         this.resizableLink = page.getByRole('link', { name: /Resizable/i }).first();
  26  |         this.contextMenuPageLink = page.getByRole('link', { name: /Context Menu/i }).first();
  27  |         this.infiniteScrollLink = page.getByRole('link', { name: /Infinite Scroll/i }).first();
  28  |         this.loginPageLink = page.getByRole('link', { name: /Login/i }).first();
  29  |         this.keyboardNavigationLink = page.getByRole('link', { name: /Keyboard Navigation/i }).first();
  30  |         this.lazyLoadingLink = page.getByRole('link', { name: /Lazy Loading/i }).first();
  31  |         this.responsiveAdsLink = page.getByRole('link', { name: /Responsive Ads/i }).first();
  32  |     }   
  33  | 
  34  |     async gotoAndVerifyPracticePage() {
  35  |         await this.page.goto('https://www.xqa.io/practice');
  36  |         await expect(this.page).toHaveURL(/practice/i);
> 37  |         await expect(this.practicePageHeading).toBeVisible();
      |                                                ^ Error: expect(locator).toBeVisible() failed
  38  |     }
  39  | 
  40  |     async scrollToBottomAndBackToTop() {
  41  |         await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  42  |         await this.page.waitForTimeout(1000); // Wait for 1 second at the bottom
  43  |         await this.page.evaluate(() => window.scrollTo(0, 0));
  44  |         await this.page.waitForTimeout(1000); // Wait for 1 second at the top
  45  |     }
  46  | 
  47  |     async openWebTablesPage() {
  48  |         await this.webTablesLink.scrollIntoViewIfNeeded();
  49  |         await expect(this.webTablesLink).toBeVisible();
  50  |         await this.webTablesLink.click();
  51  |         await expect(this.page).toHaveURL(/web-tables/i);
  52  |     }
  53  | 
  54  |     async openDynamicPropertiesPage() {
  55  | 
  56  |         await this.dynamicPropertiesLink.scrollIntoViewIfNeeded();
  57  |         await expect(this.dynamicPropertiesLink).toBeVisible();
  58  |         await this.dynamicPropertiesLink.click();
  59  |         await expect(this.page).toHaveURL(/dynamic-properties/i);
  60  | 
  61  |     }
  62  | 
  63  | 
  64  |     async openShadowDomInIframePage(){
  65  |         await this.shadowDomInIFrameLink.scrollIntoViewIfNeeded();
  66  |         await expect(this.shadowDomInIFrameLink).toBeVisible();
  67  |         await this.shadowDomInIFrameLink.click();
  68  |         await expect(this.page).toHaveURL(/shadow-dom-in-iframe/i);
  69  |     }
  70  | 
  71  |     async openNestedFramesInShadowDomPage(){
  72  |         await this.nestedFramesInShadowDomLink.scrollIntoViewIfNeeded();
  73  |         await expect(this.nestedFramesInShadowDomLink).toBeVisible();
  74  |         await this.nestedFramesInShadowDomLink.click();
  75  |         await expect(this.page).toHaveURL(/nested-frames-in-shadow-dom/i);
  76  |     }
  77  | 
  78  |     async openSpinnersAndWaitPage() {
  79  |         await this.spinnersAndWaitLink.scrollIntoViewIfNeeded();
  80  |         await expect(this.spinnersAndWaitLink).toBeVisible();
  81  |         await this.spinnersAndWaitLink.click();
  82  |         await expect(this.page).toHaveURL(/spinners/i);
  83  | 
  84  |     }
  85  | 
  86  |     async openPracticeFormPage() {
  87  |         await this.practiceFormPageLink.scrollIntoViewIfNeeded();
  88  |         await expect(this.practiceFormPageLink).toBeVisible();
  89  |         await this.practiceFormPageLink.click();
  90  |         await expect(this.page).toHaveURL(/practice-form/i);
  91  | 
  92  |     }
  93  | 
  94  |     async openBrowserWindowPage() {
  95  |         await this.browserWindowPageLink.scrollIntoViewIfNeeded();
  96  |         await expect(this.browserWindowPageLink).toBeVisible();
  97  |         await this.browserWindowPageLink.click();
  98  |         await expect(this.page).toHaveURL(/browser-windows/i);
  99  | 
  100 |     }
  101 | 
  102 |     async openAlertsPage() {
  103 |         await this.alertsLink.scrollIntoViewIfNeeded();
  104 |         await expect(this.alertsLink).toBeVisible();
  105 |         await this.alertsLink.click();
  106 |         await expect(this.page).toHaveURL(/alerts/i);
  107 | 
  108 |     }
  109 | 
  110 |     async openAccordianPage() {
  111 |         await this.accordianPageLink.scrollIntoViewIfNeeded();
  112 |         await expect(this.accordianPageLink).toBeVisible();
  113 |         await this.accordianPageLink.click();
  114 |         await expect(this.page).toHaveURL(/accordian/i);
  115 |     }
  116 | 
  117 |     async openAutoCompletePage() {
  118 |         await this.autoCompleteLink.scrollIntoViewIfNeeded();
  119 |         await expect(this.autoCompleteLink).toBeVisible();
  120 |         await this.autoCompleteLink.click();
  121 |         await expect(this.page).toHaveURL(/auto-complete/i);
  122 |     }
  123 | 
  124 |     async openSliderPage() {
  125 |         await this.sliderLink.scrollIntoViewIfNeeded();
  126 |         await expect(this.sliderLink).toBeVisible();
  127 |         await this.sliderLink.click();
  128 |         await expect(this.page).toHaveURL(/slider/i);
  129 |     }
  130 | 
  131 |     async openProgressBarPage() {
  132 |         await this.progressBarLink.scrollIntoViewIfNeeded();
  133 |         await expect(this.progressBarLink).toBeVisible();
  134 |         await this.progressBarLink.click();
  135 |         await expect(this.page).toHaveURL(/progress-bar/i);
  136 |     }
  137 | 
```