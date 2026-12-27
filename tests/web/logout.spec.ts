import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Logout flow @master @sanity @regression @web', async ({
    homePage,
    loginPage,
    accountPage,
    logoutPage,
}) => {
    await test.step('1) Log in with valid credentials', async () => {
        await homePage.goto();
        await homePage.clickLogin();
        const credentials = Helper.getLoginDetails();
        await loginPage.login(credentials.email, credentials.password);
        expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('2) Open logout', async () => {
        await accountPage.clickLogout();
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
    });

    await test.step('3) Continue and verify logout', async () => {
        await logoutPage.clickContinue();
        await homePage.goto();
        expect(await homePage.isAuthenticatedMenuVisible()).toBeFalsy();
    });

    console.log('✅ Logout completed successfully!');
});
