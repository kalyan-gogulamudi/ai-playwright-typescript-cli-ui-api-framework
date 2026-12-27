import * as path from 'path';
import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';

type LoginDataRow = {
    testName: string;
    email: string;
    password: string;
    expected: 'success' | 'failure';
};

const loginDataPath = path.join(process.cwd(), 'testdata', 'opencart_logindata.json');
const loginData = DataProvider.readJson(loginDataPath) as LoginDataRow[];

for (const row of loginData) {
    test(`${row.testName} @master @datadriven @web`, async ({
        homePage,
        loginPage,
        accountPage,
    }) => {
        await test.step(`Open login and submit ${row.testName}`, async () => {
            await homePage.goto();
            await homePage.clickLogin();
            await loginPage.login(row.email ?? '', row.password ?? '');
        });

        await test.step('Validate login result', async () => {
            if (row.expected === 'success') {
                expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
            } else {
                expect(await loginPage.isInvalidLoginWarningVisible()).toBeTruthy();
            }
        });
    });
}
