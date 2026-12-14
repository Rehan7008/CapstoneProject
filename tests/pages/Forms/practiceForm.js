const path = require('path');
const { expect } = require('@playwright/test');

exports.PracticeFormPage = class PracticeFormPage {
    constructor(page) {
        this.page = page;
        this.practiceFormHeading = page.getByRole('heading', {name:/Practice Form/i}).first();
        this.firstNameInput = page.locator('#firstName');
        this.lastNameInput = page.locator('#lastName');
        this.emailInput = page.locator('#userEmail');
        this.mobileInput = page.locator('#userNumber');
        this.dobInput = page.locator('#dateOfBirthInput');
        this.uploadInput = page.locator('#uploadPicture');
        this.currentAddressInput = page.locator('#currentAddress');
        this.stateSelect = page.locator('#state');
        this.citySelect = page.locator('#city');
        this.submitButton = page.locator('#submit');

        this.modalContainer = page.locator('//*[@id="example-modal-sizes-title-lg"]');
        this.modalHeading = this.modalContainer.getByRole('heading', {name: /Thanks for submitting the form/i,});
        this.modalTable = this.modalContainer.locator('table.item-table');
        this.closeModalButton = this.modalContainer.locator('#close-modal');
    }

    async verifyPracticeFormPage() {
        await expect(this.page).toHaveURL(/practice-form/i);
        await expect(this.practiceFormHeading).toBeVisible();
    }

    async fillAndSubmitForm(data, projectRoot = path.resolve(__dirname, '../../..')) {
        await this.firstNameInput.fill(data.firstName);
        await this.lastNameInput.fill(data.lastName);
        await this.emailInput.fill(data.email);

        if (data.gender) {
            const genderOption = this.page.getByLabel(new RegExp(`^${data.gender}$`, 'i')).first();
            if (await genderOption.count()) {
                await genderOption.check();
            } else {
                await this.page.locator('#gender-radio-1').check();
            }
        }

        await this.mobileInput.fill(data.mobile);
        await this.dobInput.fill(data.dateOfBirth);

        if (Array.isArray(data.hobbies)) {
            for (const hobby of data.hobbies) {
                const hobbyOption = this.page.getByLabel(new RegExp(`^${hobby}$`, 'i')).first();
                if (await hobbyOption.count()) {
                    await hobbyOption.check();
                }
            }
        }

        if (data.pictureRelativePath) {
            const fullPath = path.resolve(projectRoot, data.pictureRelativePath);
            await this.uploadInput.setInputFiles(fullPath);
        }

        await this.currentAddressInput.fill(data.currentAddress);

        if (data.state && (await this.stateSelect.count())) {
            const tagName = await this.stateSelect.evaluate((el) => el.tagName.toLowerCase());
            if (tagName === 'select') {
                await this.stateSelect.selectOption({ label: data.state }).catch(async () => {
                    await this.stateSelect.selectOption(data.state);
                });
            }
        }

        if (data.city && (await this.citySelect.count())) {
            const tagName = await this.citySelect.evaluate((el) => el.tagName.toLowerCase());
            if (tagName === 'select') {
                await this.citySelect.selectOption({ label: data.city }).catch(async () => {
                    await this.citySelect.selectOption(data.city);
                });
            }
        }

        await this.submitButton.scrollIntoViewIfNeeded();
        await this.submitButton.click();
    }

    async verifySubmission(expectedName, holdModalMs) {
        await expect(this.modalContainer).toBeVisible({ timeout: 10000 });
        await expect(this.modalHeading).toBeVisible();
        await expect(this.modalTable).toBeVisible();

        if (expectedName) {
            await expect(this.modalTable).toContainText(expectedName);
        }

        if (holdModalMs > 0) {
            await this.page.waitForTimeout(holdModalMs);
        }

        await expect(this.closeModalButton).toBeVisible();
        await this.closeModalButton.click();
        await expect(this.modalContainer).toBeHidden();
        console.log('The modal has been verified and closed!');
    }
}; 