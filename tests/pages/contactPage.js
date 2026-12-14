const {test, expect} = require('@playwright/test');
const { faker } = require('@faker-js/faker');

exports.ContactPage = class ContactPage {
    constructor(page) {
        this.page = page;
        this.contactPageHeading = page.getByRole('heading', { name: /contact us/i }).first();
        this.nameInput = page.locator('#fullName');
        this.emailInput = page.locator('#email');
        this.subjectInput = page.locator('#subject');
        this.messageInput = page.locator('#message');
        this.submitButton = page.getByRole('button', { name: /Send Message/i }).first();
        this.successMessage = page.getByText('Thank you for your message! We\'ll get back to you soon.').first();
        this.SUBJECT_VALUES = ['general', 'business', 'support', 'feedback'];
    }

    async gotoAndVerifyContactPage() {
        await this.page.goto('https://www.xqa.io/contact');
        await expect(this.page).toHaveURL(/contact/i);
        await expect(this.contactPageHeading).toBeVisible();
    }

    async verifyContactFormFields() {
        await expect(this.nameInput).toBeVisible();
        await expect(this.emailInput).toBeVisible();
        await expect(this.subjectInput).toBeVisible();
        await expect(this.messageInput).toBeVisible();
        await expect(this.submitButton).toBeVisible();
    }

    async generateContactForm() {
        await this.nameInput.fill(faker.person.fullName());
        await this.emailInput.fill(faker.internet.email());
        await this.subjectInput.selectOption(faker.helpers.arrayElement(this.SUBJECT_VALUES));
        await this.messageInput.fill(faker.lorem.paragraph());
        
    }

    async clickSubmitButton() {
        await this.submitButton.click();
    }

    async verifySuccessMessage() {
        await this.page.waitForSelector('text=Thank you for your message! We\'ll get back to you soon.', { timeout: 5000 });
        await expect(this.successMessage).toBeVisible();
        
        const message =  await this.successMessage.textContent();
        console.log('Success message:', message);
    }
}