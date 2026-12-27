import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('End-to-end shopping journey @master @sanity @regression @web', async ({
    homePage,
    registrationPage,
    accountPage,
    loginPage,
    logoutPage,
    searchPage,
    productPage,
    cartPage,
}) => {
    await test.step('1) Register a new customer', async () => {
        await homePage.goto();
        await homePage.clickRegister();
        const uniqueEmail = `e2e_${Date.now()}_${RandomDataUtil.getNumber()}@example.com`;
        await registrationPage.register({
            firstName: RandomDataUtil.getFirstName(),
            lastName: RandomDataUtil.getLastName(),
            email: uniqueEmail,
            telephone: '1234567890',
            password: 'Test@123456',
        });
        expect(await accountPage.isAccountCreatedPageExists()).toBeTruthy();
        await accountPage.clickContinue();
        expect(await accountPage.isMyAccountPageExists()).toBeTruthy();

        await accountPage.clickLogout();
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
        await logoutPage.clickContinue();

        await homePage.goto();
        await homePage.clickLogin();
        await loginPage.login(uniqueEmail, 'Test@123456');
        expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('2) Search and add MacBook', async () => {
        await homePage.goto();
        await homePage.search('MacBook');
        await searchPage.openProduct('MacBook');
        await productPage.addToCart(1);
        expect(await productPage.isSuccessMessageVisible()).toBeTruthy();
    });

    await test.step('3) Validate complete cart journey', async () => {
        await cartPage.goto();
        expect(await cartPage.isProductVisible('MacBook')).toBeTruthy();
        expect(await cartPage.getQuantity('MacBook')).toBe('1');
        expect(await cartPage.getUnitPrice('MacBook')).toBe('$602.00');
        expect(await cartPage.getCartTotal()).not.toBe('');
    });

    console.log('✅ End-to-end OpenCart shopping journey completed successfully!');
});
