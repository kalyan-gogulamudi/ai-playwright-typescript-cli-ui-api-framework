import { test, expect } from '../../fixtures/pageFixtures';

test('Invalid login flow @master @sanity @regression @web', async ({
    homePage,
    loginPage,
}) => {
    await test.step('1) Navigate to login', async () => {
        await homePage.goto();
        await homePage.clickLogin();
    });

    await test.step('2) Submit invalid credentials', async () => {
        await loginPage.login('abcxyz@xyz.com', 'abcxyx');
    });

    await test.step('3) Verify authentication failure', async () => {
        expect(await loginPage.isInvalidLoginWarningVisible()).toBeTruthy();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    console.log('✅ Invalid login was rejected with the expected warning!');
});
