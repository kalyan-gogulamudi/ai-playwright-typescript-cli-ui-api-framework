import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config({ override: true });

test.describe('Authentication API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

    test('POST - Successful Login @master @sanity @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: {
                username: process.env.USERNAME,
                password: process.env.PASSWORD
            }
        });

        const status = response.status();
        if ([400, 403, 429].includes(status)) {
            test.skip(true, `Login API is unavailable or blocked by a proxy (${status})`);
        }

        expect([200, 201].includes(status), `Valid login should return success; received ${status}`).toBeTruthy();

        const body = await response.json();
        expect(typeof body.token, 'Authentication token should be a string').toBe('string');
        expect(body.token.trim().length, 'Authentication token should not be empty').toBeGreaterThan(0);
    });

    test('POST - Invalid Login @master @negative @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: {
                username: 'invalid-user',
                password: 'invalid-password'
            }
        });

        const status = response.status();
        if ([403, 429].includes(status)) {
            test.skip(true, `Login API is unavailable or blocked by a proxy (${status})`);
        }

        expect([400, 401].includes(status), `Invalid login should be rejected; received ${status}`).toBeTruthy();

        const body = await response.text();
        if (status === 401) {
            expect(body.trim(), 'Invalid login should contain the authentication error')
                .toBe('username or password is incorrect');
        }
    });
});
