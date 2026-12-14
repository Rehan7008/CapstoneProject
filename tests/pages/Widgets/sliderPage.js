const { expect } = require('@playwright/test');

exports.SliderPage = class SliderPage {
    constructor(page) {
        this.page = page;
        this.sliderHeading = page.getByRole('heading', { name: /Slider/i }).first();
        this.sliderInput = page.locator('#sliderValue');
        this.valueBadge = page.locator('.w-16.h-10.flex.items-center.justify-center.bg-blue-600.text-white.font-bold.rounded.shadow-sm');
    }

    async verifySliderPage() {
        await expect(this.page).toHaveURL(/slider/i);
        await expect(this.sliderHeading).toBeVisible();
    }

    async verifyInitialValue(expectedValue) {
        await expect(this.sliderInput).toHaveValue(String(expectedValue));
        await expect(this.valueBadge).toHaveText(String(expectedValue));
        await this.page.waitForTimeout(1000);
    }

    async setSliderValueAndVerify(targetValue) {
        const valueStr = String(targetValue);
        await this.sliderInput.fill(valueStr);
        await this.sliderInput.dispatchEvent('input');
        await this.sliderInput.dispatchEvent('change');

        await expect(this.sliderInput).toHaveValue(valueStr);
        await expect(this.valueBadge).toHaveText(valueStr);
    }
};