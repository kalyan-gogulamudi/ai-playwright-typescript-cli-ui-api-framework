import { Page, Locator } from '@playwright/test';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly myAccountLink: Locator;
    private readonly registerLink: Locator;
    private readonly loginLink: Locator;
    private readonly searchInput: Locator;
    private readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.myAccountLink = page.getByRole('link', { name: /My Account/ }).first();
        this.registerLink = page.locator('#top-links a[href*="route=account/register"]');
        this.loginLink = page.locator('#top-links a[href*="route=account/login"]');
        this.searchInput = page.getByRole('textbox', { name: 'Search' });
        this.searchButton = page.locator('#search button');
    }

    /** Opens the application home page. */
    async goto(): Promise<void> {
        await this.page.goto('./');
    }

    /** Opens the My Account menu. */
    async clickMyAccount(): Promise<void> {
        await this.myAccountLink.click();
    }

    /** Navigates to the registration page. */
    async clickRegister(): Promise<void> {
        await this.page.goto('index.php?route=account/register');
    }

    /** Navigates to the login page. */
    async clickLogin(): Promise<void> {
        await this.page.goto('index.php?route=account/login');
    }

    /** Searches for a product. */
    async search(productName: string): Promise<void> {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    /** Checks whether an authenticated account menu is visible. */
    async isAuthenticatedMenuVisible(): Promise<boolean> {
        await this.page.goto('./');
        return this.page.getByRole('link', { name: 'Logout', exact: true }).isVisible().catch(() => false);
    }
}
