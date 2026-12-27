import { test, expect } from '../../fixtures/pageFixtures';

test('Add product to cart @master @sanity @regression @web', async ({
    homePage,
    searchPage,
    productPage,
    cartPage,
}) => {
    await test.step('1) Find and open MacBook', async () => {
        await homePage.goto();
        await homePage.search('MacBook');
        await searchPage.openProduct('MacBook');
        expect(await productPage.isProductPageExists('MacBook')).toBeTruthy();
    });

    await test.step('2) Add one MacBook to the cart', async () => {
        await productPage.addToCart(1);
        expect(await productPage.isSuccessMessageVisible()).toBeTruthy();
    });

    await test.step('3) Verify the cart', async () => {
        await cartPage.goto();
        expect(await cartPage.isCartPageExists()).toBeTruthy();
        expect(await cartPage.isProductVisible('MacBook')).toBeTruthy();
        expect(await cartPage.getQuantity('MacBook')).toBe('1');
        expect(await cartPage.getUnitPrice('MacBook')).toBe('$602.00');
    });

    console.log('✅ MacBook was added to the cart with quantity 1!');
});
