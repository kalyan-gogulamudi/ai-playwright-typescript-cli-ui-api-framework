import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('Successful customer registration @master @sanity @regression @web', async ({
    homePage,
    registrationPage,
    accountPage,
}) => {
    await test.step('1) Open the application and navigate to registration', async () => {
        await homePage.goto();
        await homePage.clickRegister();
        expect(await registrationPage.isRegistrationPageExists()).toBeTruthy();
    });

    await test.step('2) Submit valid registration details', async () => {
        await registrationPage.register({
            firstName: RandomDataUtil.getFirstName(),
            lastName: RandomDataUtil.getLastName(),
            email: `copilot_${Date.now()}_${RandomDataUtil.getNumber()}@example.com`,
            telephone: '1234567890',
            password: 'Test@123456',
        });
    });

    await test.step('3) Verify registration success', async () => {
        expect(await accountPage.isAccountCreatedPageExists()).toBeTruthy();
        await accountPage.clickContinue();
        expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
    });

    console.log('✅ Customer registration completed successfully!');
});
