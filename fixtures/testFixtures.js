const base = require('@playwright/test');
const { ScreenshotHelper } = require('../utils/screenshotHelper');

const test = base.test.extend({
  screenshotHelper: async ({ page }, use) => {
    const helper = new ScreenshotHelper(page);
    await use(helper);
  },

  autoFailureScreenshot: [
    async ({ screenshotHelper }, use, testInfo) => {
      await use();
      await screenshotHelper.captureOnFailure(testInfo);
    },
    { auto: true },
  ],
});

module.exports = { test, expect: base.expect };