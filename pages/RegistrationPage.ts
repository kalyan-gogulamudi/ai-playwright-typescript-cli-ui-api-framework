import { Page, Locator } from '@playwright/test';

export interface RegistrationData {
    firstName: string;
    lastName: string;
    email: string;
    telephone: string;
    password: string;
}

export class RegistrationPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly emailInput: Locator;
    private readonly telephoneInput: Locator;
    private readonly passwordInput: Locator;
    private readonly passwordConfirmInput: Locator;
    private readonly privacyCheckbox: Locator;
    private readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.getByRole('heading', { name: 'Register Account', exact: true });
        this.firstNameInput = page.locator('#input-firstname');
        this.lastNameInput = page.locator('#input-lastname');
        this.emailInput = page.locator('#input-email');
        this.telephoneInput = page.locator('#input-telephone');
        this.passwordInput = page.locator('#input-password');
        this.passwordConfirmInput = page.locator('#input-confirm');
        this.privacyCheckbox = page.locator('input[name="agree"]');
        this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
    }

    /** Opens the registration page. */
    async goto(): Promise<void> {
        await this.page.goto('index.php?route=account/register');
    }

    /** Registers a new customer. */
    async register(data: RegistrationData): Promise<void> {
        await this.firstNameInput.fill(data.firstName);
        await this.lastNameInput.fill(data.lastName);
        await this.emailInput.fill(data.email);
        await this.telephoneInput.fill(data.telephone);
        await this.passwordInput.fill(data.password);
        await this.passwordConfirmInput.fill(data.password);
        await this.privacyCheckbox.check();
        await this.continueButton.click();
    }

    /** Verifies that the registration page is displayed. */
    async isRegistrationPageExists(): Promise<boolean> {
        return this.heading.isVisible();
    }
}
