import { Page, Locator } from '@playwright/test';

export class SearchPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;

    constructor(page: Page) {
        this.page = page;
        // Initialize locators with CSS selectors
        this.heading = page.locator('#content h1').filter({ hasText: /Search - / });
    }

    /** Verifies that search results are displayed. */
    async isSearchResultsPageExists(): Promise<boolean> {
        return this.heading.isVisible();
    }

    /** Checks whether a product name is present in the results. */
    async isProductVisible(productName: string): Promise<boolean> {
        return this.page.locator('#content h4 a').filter({ hasText: productName }).first().isVisible();
    }

    /** Opens a product from the search results. */
    async openProduct(productName: string): Promise<void> {
        await this.page.locator('#content h4 a').filter({ hasText: productName }).first().click();
    }
}
