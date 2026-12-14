# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test\projectTest.spec.js >> About page Test
- Location: tests\test\projectTest.spec.js:53:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'About XQA' }).first()
Expected: visible
Timeout: 6000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'About XQA' }).first() with timeout 6000ms
  - waiting for getByRole('heading', { name: 'About XQA' }).first()

```

```yaml
- 'heading "Application error: a client-side exception has occurred while loading www.xqa.io (see the browser console for more information)." [level=2]'
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | exports.AboutPage = class AboutPage {
  4  |     constructor(page) {
  5  |         this.page = page;
  6  |         this.aboutPageHeading = page.getByRole('heading', { name: 'About XQA' }).first();
  7  |         this.contactInfoHeading = page.getByRole('heading', { name: /contact info/i }).first();
  8  |         this.contactEmailText = page.getByText(/contact@xqa\.io/i).first();
  9  |     }
  10 | 
  11 |     async gotoAndVerifyAboutPage() {
  12 |         await this.page.goto('https://www.xqa.io/about');
  13 |         await expect(this.page).toHaveURL(/about/i);
  14 |     }
  15 | 
  16 |     async verifyAboutPageHeading() {
> 17 |         await expect(this.aboutPageHeading).toBeVisible();
     |                                             ^ Error: expect(locator).toBeVisible() failed
  18 |     }
  19 | 
  20 |     async verifyContactInfoHeadingAndEmailText() {
  21 |         await this.contactInfoHeading.scrollIntoViewIfNeeded();
  22 |         await expect(this.contactInfoHeading).toBeVisible();
  23 |         await expect(this.contactEmailText).toBeVisible();
  24 |     }
  25 | 
  26 |   
  27 | }
  28 | 
```