import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly warningAlert: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.emailInput = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
        this.warningAlert = page.getByText('Warning: No match for E-Mail Address and/or Password.');
    }

    /** Opens the login page. */
    async goto(): Promise<void> {
        await this.page.goto('index.php?route=account/login');
    }

    /** Logs in with the supplied credentials. */
    async login(email: string, password: string): Promise<void> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    /** Verifies that the login page is displayed. */
    async isLoginPageExists(): Promise<boolean> {
        return this.page.locator('#content h2').filter({ hasText: 'Returning Customer' }).isVisible();
    }

    /** Verifies the invalid login warning. */
    async isInvalidLoginWarningVisible(): Promise<boolean> {
        return this.warningAlert.isVisible();
    }
}
