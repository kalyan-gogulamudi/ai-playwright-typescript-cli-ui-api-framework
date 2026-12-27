import dotenv from 'dotenv';
import { test, expect } from '@playwright/test';
import { executeQuery } from '../../utils/dbClient';
import { loadTestCustomer } from '../../utils/testCustomerState';

dotenv.config();

test.describe('OpenCart oc_customer Persistence Tests @db', () => {
    test('oc_customer row matches the registered customer @master @e2e @db', async () => {
        const customer = loadTestCustomer();
        const email = customer?.email;
        const firstName = customer?.firstName;
        const lastName = customer?.lastName;

        expect(email, 'TEST_CUSTOMER_EMAIL must contain the dynamically registered customer email').toBeTruthy();
        expect(firstName, 'TEST_CUSTOMER_FIRST_NAME must contain the dynamically registered first name').toBeTruthy();
        expect(lastName, 'TEST_CUSTOMER_LAST_NAME must contain the dynamically registered last name').toBeTruthy();

        const rows = await executeQuery(
            'SELECT firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ? LIMIT 2',
            [email],
        ) as Array<{
            firstname: string;
            lastname: string;
            email: string;
            status: number;
            date_added: Date | string | null;
        }>;

        expect(rows, `Expected exactly one database row for ${email}`).toHaveLength(1);
        expect(rows[0].firstname, 'Database first name mismatch').toBe(firstName);
        expect(rows[0].lastname, 'Database last name mismatch').toBe(lastName);
        expect(rows[0].email, 'Database email mismatch').toBe(email);
        expect(Number(rows[0].status), 'Database customer status mismatch').toBe(1);
        expect(rows[0].date_added, 'Database date_added must be populated').not.toBeNull();
    });

    test('oc_customer contains the required persistence columns @master @sanity @db', async () => {
        const columns = await executeQuery(
            `SELECT COLUMN_NAME
             FROM INFORMATION_SCHEMA.COLUMNS
             WHERE TABLE_SCHEMA = ?
               AND TABLE_NAME = 'oc_customer'
               AND COLUMN_NAME IN ('firstname', 'lastname', 'email', 'status', 'date_added')`,
            [process.env.DB_NAME],
        ) as Array<{ COLUMN_NAME: string }>;

        const columnNames = new Set(columns.map((column) => column.COLUMN_NAME));
        expect(columnNames).toEqual(
            new Set(['firstname', 'lastname', 'email', 'status', 'date_added']),
        );
    });

    test('email lookup in oc_customer is unique for the registered customer @master @regression @db', async () => {
        const email = loadTestCustomer()?.email;
        expect(email, 'TEST_CUSTOMER_EMAIL must contain the dynamically registered customer email').toBeTruthy();

        const rows = await executeQuery(
            'SELECT customer_id, email FROM oc_customer WHERE email = ?',
            [email],
        ) as Array<{ customer_id: number; email: string }>;

        expect(rows.length, `Expected one oc_customer row for ${email}, found ${rows.length}`).toBe(1);
        expect(rows[0].email, 'Database lookup returned the wrong email').toBe(email);
    });
});
