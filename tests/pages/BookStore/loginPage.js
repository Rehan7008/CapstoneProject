const { readLoginDataFromExcel } = require("../../../utils/excelReader");
const { expect } = require('@playwright/test');

exports.LoginPage = class LoginPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: /Login/i }).first();
        this.usernameInput = page.locator('#userName');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login');
        this.newUserButton = page.locator('#newUser');
        this.errorMessage = page.locator('#name');
    }

    async verifyLoginPage() {
        await expect(this.page).toHaveURL(/login/i);
        await expect(this.heading).toBeVisible();
    }

    async verifyLoginPageElements(){
        // Verify textboxes
        await expect(this.usernameInput).toBeVisible();
        await expect(this.usernameInput).toHaveAttribute('placeholder', 'UserName');

        await expect(this.passwordInput).toBeVisible();
        await expect(this.passwordInput).toHaveAttribute('placeholder', 'Password');

        // Verify buttons
        await expect(this.loginButton).toBeVisible();
        await expect(this.loginButton).toHaveText('Login');

        await expect(this.newUserButton).toBeVisible();
        await expect(this.newUserButton).toHaveText('New User');
    }

    async loginWithExcelData(rowIndex = 0){

        const excelData = readLoginDataFromExcel();
        await this.usernameInput.scrollIntoViewIfNeeded();
        await this.usernameInput.fill(excelData[rowIndex].username);
        await expect(this.usernameInput).toHaveValue(excelData[rowIndex].username);

        await this.passwordInput.fill(excelData[rowIndex].password);
        await expect(this.passwordInput).toHaveValue(excelData[rowIndex].password);
        
        await this.loginButton.click();
    }

    async verifyErrorMessage() {
        // Verify invalid username and password message
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText(/invalid username or password/i);

        const messageText =  await this.errorMessage.textContent();
        console.log('Invalid login message:', messageText);
    }
};

