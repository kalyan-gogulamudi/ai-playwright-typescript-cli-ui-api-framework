import { Page, Locator } from '@playwright/test';

export class AccountPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly successHeading: Locator;
    private readonly logoutLink: Locator;
    private readonly continueLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.locator('#content h2').filter({ hasText: 'My Account' });
        this.successHeading = page.locator('#content h1').filter({ hasText: 'Your Account Has Been Created!' });
        this.logoutLink = page.getByRole('link', { name: 'Logout', exact: true });
        this.continueLink = page.getByRole('link', { name: 'Continue', exact: true });
    }

    /** Verifies that the My Account dashboard is displayed. */
    async isMyAccountPageExists(): Promise<boolean> {
        return this.heading.isVisible();
    }

    /** Verifies the registration success page. */
    async isAccountCreatedPageExists(): Promise<boolean> {
        return this.successHeading.isVisible();
    }

    /** Logs out the current customer. */
    async clickLogout(): Promise<void> {
        await this.logoutLink.click();
    }

    /** Continues from the account-created confirmation page. */
    async clickContinue(): Promise<void> {
        await this.continueLink.click();
    }
}
