import { Page, Locator } from '@playwright/test';

export class LogoutPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.locator('#content h1').filter({ hasText: 'Account Logout' });
        this.continueButton = page.getByRole('link', { name: 'Continue', exact: true });
    }

    /** Verifies that the logout confirmation page is displayed. */
    async isLogoutPageExists(): Promise<boolean> {
        return this.heading.isVisible();
    }

    /** Continues from the logout confirmation page. */
    async clickContinue(): Promise<void> {
        await this.continueButton.click();
    }
}
