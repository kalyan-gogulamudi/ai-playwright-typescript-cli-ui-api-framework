import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('Users API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);

    test('GET - All Users @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);
        expect(response.status()).toBe(200);

        const users = await response.json();
        expect(Array.isArray(users), 'Users response should be an array').toBeTruthy();
        expect(users.length, 'Users response should not be empty').toBeGreaterThan(0);
    });

    test('GET - User by ID @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const user = await response.json();
        expect(user.id, 'Returned user id should match requested id').toBe(USER_ID);
        expect(typeof user.email).toBe('string');
        expect(typeof user.username).toBe('string');
        expect(user.address).toBeTruthy();
        expect(user.name).toBeTruthy();
    });

    test('GET - Users with Limit @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const users = await response.json();
        expect(Array.isArray(users)).toBeTruthy();
        expect(users.length, 'Returned user count should match limit').toBe(LIMIT);
    });

    for (const { order, direction } of [
        { order: 'asc', direction: 'ascending' },
        { order: 'desc', direction: 'descending' }
    ]) {
        test(`GET - Users Sorted ${direction} @master @sanity @api`, async ({ request }) => {
            const route = Routes.GET_USERS_SORTED.replace('{order}', order);
            const response = await request.get(`${BASE_URL}${route}`);
            expect(response.status()).toBe(200);

            const users = await response.json();
            const ids = users.map((user: { id: number }) => user.id);
            const sortedIds = [...ids].sort((a, b) => order === 'asc' ? a - b : b - a);
            expect(ids, `User ids should follow ${direction} order`).toEqual(sortedIds);
        });
    }

    test('POST - Create User @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUserPayload();
        const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });
        expect(response.status(), 'Create user should return 201').toBe(201);

        const created = await response.json();
        expect(typeof created.id, 'Created user id should be returned').toBe('number');
    });

    test('PUT - Update User @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUserUpdatePayload();
        const route = Routes.UPDATE_USER.replace('{id}', String(USER_ID));
        const response = await request.put(`${BASE_URL}${route}`, { data: payload });
        expect(response.status(), 'Update user should return 200').toBe(200);

        const updated = await response.json();
        expect(updated.email).toBe(payload.email);
        expect(updated.username).toBe(payload.username);
    });

    test('DELETE - User @master @regression @api', async ({ request }) => {
        const route = Routes.DELETE_USER.replace('{id}', String(USER_ID));
        const response = await request.delete(`${BASE_URL}${route}`);
        expect(response.status(), 'Delete user should return 200').toBe(200);

        const body = await response.json();
        expect(body, 'Delete response should be an object').toBeTruthy();
    });
});
