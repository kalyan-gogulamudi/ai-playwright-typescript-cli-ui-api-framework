import dotenv from 'dotenv';
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { executeQuery } from '../../utils/dbClient';
import { saveTestCustomer } from '../../utils/testCustomerState';

dotenv.config();

test('Registered customer is consistent across storefront, admin, and MySQL @master @e2e @web @db', async ({
    page,
    homePage,
    registrationPage,
    accountPage,
    adminCustomerPage,
}) => {
    const storefrontUrl = process.env.OPENCART_STORE_URL;
    const adminUrl = process.env.OPENCART_ADMIN_URL;
    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;

    expect(storefrontUrl, 'OPENCART_STORE_URL must be configured').toBeTruthy();
    expect(adminUrl, 'OPENCART_ADMIN_URL must be configured').toBeTruthy();
    expect(adminUsername, 'ADMIN_USERNAME must be configured').toBeTruthy();
    expect(adminPassword, 'ADMIN_PASSWORD must be configured').toBeTruthy();

    const customer = {
        firstName: `QA${RandomDataUtil.getFirstName()}`,
        lastName: `Tester${RandomDataUtil.getLastName()}`,
        email: `copilot_${Date.now()}_${RandomDataUtil.getNumber()}@example.com`,
        telephone: '1234567890',
        password: 'Test@123456',
    };

    await test.step('1) Register a unique customer in the storefront', async () => {
        await page.goto(storefrontUrl!);
        await homePage.clickRegister();
        expect(await registrationPage.isRegistrationPageExists()).toBeTruthy();

        await registrationPage.register(customer);
        expect(
            await accountPage.isAccountCreatedPageExists(),
            `Registration confirmation was not shown for ${customer.email}`,
        ).toBeTruthy();
        saveTestCustomer(customer);
    });

    await test.step('2) Verify the customer in the OpenCart admin portal', async () => {
        await adminCustomerPage.goto(adminUrl!);
        await adminCustomerPage.login(adminUsername!, adminPassword!);
        await adminCustomerPage.openCustomerList();
        await adminCustomerPage.findCustomerByEmail(customer.email);
        await adminCustomerPage.openFirstCustomerEditPage();

        const adminCustomer = await adminCustomerPage.getCustomerDetails();
        expect(adminCustomer.firstName, 'Admin first name mismatch').toBe(customer.firstName);
        expect(adminCustomer.lastName, 'Admin last name mismatch').toBe(customer.lastName);
        expect(adminCustomer.email, 'Admin email mismatch').toBe(customer.email);
        expect(adminCustomer.status, 'Admin customer status mismatch').toBe('1');
    });

    await test.step('3) Verify the customer in the oc_customer MySQL table', async () => {
        const rows = await executeQuery(
            'SELECT firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ? LIMIT 2',
            [customer.email],
        ) as Array<{
            firstname: string;
            lastname: string;
            email: string;
            status: number;
            date_added: Date | string | null;
        }>;

        expect(rows, `Expected exactly one database row for ${customer.email}`).toHaveLength(1);
        expect(rows[0].firstname, 'Database first name mismatch').toBe(customer.firstName);
        expect(rows[0].lastname, 'Database last name mismatch').toBe(customer.lastName);
        expect(rows[0].email, 'Database email mismatch').toBe(customer.email);
        expect(Number(rows[0].status), 'Database customer status mismatch').toBe(1);
        expect(rows[0].date_added, 'Database date_added must be populated').not.toBeNull();
    });
});
