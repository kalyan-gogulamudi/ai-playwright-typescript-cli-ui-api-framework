import fs from 'node:fs';
import path from 'node:path';

export type TestCustomer = {
    firstName: string;
    lastName: string;
    email: string;
};

const stateFile = path.join(process.cwd(), '.test-customer.json');

export function saveTestCustomer(customer: TestCustomer): void {
    fs.writeFileSync(stateFile, JSON.stringify(customer), 'utf8');

    process.env.TEST_CUSTOMER_EMAIL = customer.email;
    process.env.TEST_CUSTOMER_FIRST_NAME = customer.firstName;
    process.env.TEST_CUSTOMER_LAST_NAME = customer.lastName;
}

export function loadTestCustomer(): TestCustomer | undefined {
    if (fs.existsSync(stateFile)) {
        const customer = JSON.parse(fs.readFileSync(stateFile, 'utf8')) as TestCustomer;
        process.env.TEST_CUSTOMER_EMAIL = customer.email;
        process.env.TEST_CUSTOMER_FIRST_NAME = customer.firstName;
        process.env.TEST_CUSTOMER_LAST_NAME = customer.lastName;
        return customer;
    }

    if (process.env.TEST_CUSTOMER_EMAIL &&
        process.env.TEST_CUSTOMER_FIRST_NAME &&
        process.env.TEST_CUSTOMER_LAST_NAME) {
        return {
            email: process.env.TEST_CUSTOMER_EMAIL,
            firstName: process.env.TEST_CUSTOMER_FIRST_NAME,
            lastName: process.env.TEST_CUSTOMER_LAST_NAME,
        };
    }

    return undefined;
}
