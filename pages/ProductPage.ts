import { Page, Locator, expect } from '@playwright/test';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly quantityInput: Locator;
    private readonly addToCartButton: Locator;
    private readonly successAlert: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.locator('#content h1');
        this.quantityInput = page.locator('#input-quantity');
        this.addToCartButton = page.getByRole('button', { name: 'Add to Cart', exact: true });
        this.successAlert = page.locator('.alert-success');
    }

    /** Verifies that a product details page is displayed. */
    async isProductPageExists(productName: string): Promise<boolean> {
        const headingText = (await this.heading.textContent())?.trim() ?? '';
        return headingText.includes(productName);
    }

    /** Sets the requested quantity and adds the product to the cart. */
    async addToCart(quantity: number): Promise<void> {
        await this.quantityInput.fill(String(quantity));
        await this.addToCartButton.click();
        await expect(
            this.page.getByRole('button', { name: /[1-9]\d*\s+item/i }).first()
        ).toBeVisible({ timeout: 10000 });
    }

    /** Verifies the product-added confirmation. */
    async isSuccessMessageVisible(): Promise<boolean> {
        const alertVisible = await this.page.locator('#content .alert-success').isVisible().catch(() => false);
        if (alertVisible) return true;
        return this.page.getByRole('button', { name: /[1-9]\d*\s+item/i }).isVisible().catch(() => false);
    }
}
