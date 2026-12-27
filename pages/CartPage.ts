import { Page, Locator } from '@playwright/test';

export class CartPage {
    private readonly page: Page;

    // Locators
    private readonly cartHeading: Locator;

    constructor(page: Page) {
        this.page = page;
        // Initialize locators with CSS selectors
        this.cartHeading = page.locator('#content h1').filter({ hasText: /Shopping Cart/ });
    }

    /** Opens the shopping cart. */
    async goto(): Promise<void> {
        await this.page.goto('index.php?route=checkout/cart');
    }

    /** Verifies that the cart page is displayed. */
    async isCartPageExists(): Promise<boolean> {
        return this.cartHeading.isVisible();
    }

    /** Gets a cart row for the requested product. */
    private getProductRow(productName: string): Locator {
        return this.page.locator('#content table tr').filter({ hasText: productName });
    }

    /** Verifies that the requested product is present in the cart. */
    async isProductVisible(productName: string): Promise<boolean> {
        return this.getProductRow(productName).isVisible();
    }

    /** Verifies the cart quantity for the requested product. */
    async getQuantity(productName: string): Promise<string> {
        return this.getProductRow(productName).getByRole('textbox').inputValue();
    }

    /** Gets the unit price for the requested product. */
    async getUnitPrice(productName: string): Promise<string> {
        const cells = this.getProductRow(productName).getByRole('cell');
        return (await cells.nth(4).textContent())?.trim() ?? '';
    }

    /** Gets the cart total from the totals table. */
    async getCartTotal(): Promise<string> {
        const totalRow = this.page.locator('#content table.table-bordered tr').filter({ hasText: 'Total:' }).last();
        return (await totalRow.locator('td').last().textContent())?.trim() ?? '';
    }
}
