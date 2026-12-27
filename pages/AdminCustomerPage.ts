import { Page, Locator } from '@playwright/test';

export class AdminCustomerPage {
    private readonly page: Page;
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly customersMenu: Locator;
    private readonly emailFilter: Locator;
    private readonly filterButton: Locator;
    private readonly customerRows: Locator;

    constructor(page: Page) {
        this.page = page;
        // OpenCart admin uses name attributes, not IDs for login form
        this.usernameInput = page.locator('input[name="username"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.loginButton = page.locator('button[type="submit"]');
        this.customersMenu = page.locator('#menu-customer > a');
        this.emailFilter = page.locator('#input-email');
        this.filterButton = page.locator('#button-filter');
        this.customerRows = page.locator('#content table tbody tr');
    }

    async goto(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async openCustomerList(): Promise<void> {
        await this.customersMenu.click();
        await this.page.locator('#menu-customer li a[href*="customer/customer"]').first().click();
    }

    async findCustomerByEmail(email: string): Promise<void> {
        await this.emailFilter.fill(email);
        await this.filterButton.click();
    }

    async openFirstCustomerEditPage(): Promise<string[]> {
        await this.customerRows.first().waitFor({ state: 'visible' });
        const editLink = this.customerRows.first().locator('a[href*="customer/customer/edit"]').first();
        const href = await editLink.getAttribute('href');
        await editLink.click();
        return href ? [href] : [];
    }

    async getCustomerDetails(): Promise<{ firstName: string; lastName: string; email: string; status: string }> {
        return {
            firstName: await this.page.locator('#input-firstname').inputValue(),
            lastName: await this.page.locator('#input-lastname').inputValue(),
            email: await this.page.locator('#input-email').inputValue(),
            status: await this.page.locator('#input-status').inputValue(),
        };
    }
}
