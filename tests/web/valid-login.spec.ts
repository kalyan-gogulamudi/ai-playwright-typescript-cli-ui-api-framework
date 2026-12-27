import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Valid login flow @master @sanity @regression @web', async ({
    homePage,
    loginPage,
    accountPage,
}) => {
    await test.step('1) Navigate to login', async () => {
        await homePage.goto();
        await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    await test.step('2) Submit valid credentials', async () => {
        const credentials = Helper.getLoginDetails();
        await loginPage.login(credentials.email, credentials.password);
    });

    await test.step('3) Verify My Account dashboard', async () => {
        expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
    });

    console.log('✅ Valid login completed successfully!');
});
