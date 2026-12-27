import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('Carts API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const CART_ID = Number(process.env.CART_ID ?? 1);
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);
    const START_DATE = process.env.START_DATE ?? '2019-12-10';
    const END_DATE = process.env.END_DATE ?? '2020-10-10';

    test('GET - All Carts @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);
        expect(response.status()).toBe(200);

        const carts = await response.json();
        expect(Array.isArray(carts), 'Carts response should be an array').toBeTruthy();
        expect(carts.length, 'Carts response should not be empty').toBeGreaterThan(0);
    });

    test('GET - Cart by ID @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const cart = await response.json();
        expect(cart.id, 'Returned cart id should match requested id').toBe(CART_ID);
        expect(typeof cart.userId).toBe('number');
        expect(Array.isArray(cart.products)).toBeTruthy();
    });

    test('GET - Carts by Date Range @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CARTS_BY_DATE_RANGE
            .replace('{startdate}', START_DATE)
            .replace('{enddate}', END_DATE);
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const carts = await response.json();
        expect(Array.isArray(carts), 'Date-range carts response should be an array').toBeTruthy();

        const start = new Date(`${START_DATE}T00:00:00.000Z`).getTime();
        const end = new Date(`${END_DATE}T23:59:59.999Z`).getTime();
        for (const cart of carts) {
            const cartDate = new Date(cart.date).getTime();
            expect(cartDate, 'Cart date should be within the requested range').toBeGreaterThanOrEqual(start);
            expect(cartDate, 'Cart date should be within the requested range').toBeLessThanOrEqual(end);
        }
    });

    test('GET - Carts for User @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USER_CART.replace('{userId}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const carts = await response.json();
        expect(Array.isArray(carts), 'User carts response should be an array').toBeTruthy();
        for (const cart of carts) {
            expect(cart.userId, 'Every returned cart should belong to requested user').toBe(USER_ID);
        }
    });

    test('GET - Carts with Limit @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const carts = await response.json();
        expect(Array.isArray(carts)).toBeTruthy();
        expect(carts.length, 'Returned cart count should match limit').toBe(LIMIT);
    });

    for (const { order, direction } of [
        { order: 'asc', direction: 'ascending' },
        { order: 'desc', direction: 'descending' }
    ]) {
        test(`GET - Carts Sorted ${direction} @master @sanity @api`, async ({ request }) => {
            const route = Routes.GET_CARTS_SORTED.replace('{order}', order);
            const response = await request.get(`${BASE_URL}${route}`);
            expect(response.status()).toBe(200);

            const carts = await response.json();
            const ids = carts.map((cart: { id: number }) => cart.id);
            const sortedIds = [...ids].sort((a, b) => order === 'asc' ? a - b : b - a);
            expect(ids, `Cart ids should follow ${direction} order`).toEqual(sortedIds);
        });
    }

    test('POST - Create Cart @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateCartPayload(USER_ID);
        const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: payload });
        expect(response.status(), 'Create cart should return 201').toBe(201);

        const created = await response.json();
        expect(typeof created.id, 'Created cart id should be returned').toBe('number');
        expect(created.userId).toBe(payload.userId);
        expect(created.products).toEqual(payload.products);
    });

    test('PUT - Update Cart @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
        payload.products[0].quantity = 7;
        const route = Routes.UPDATE_CART.replace('{id}', String(CART_ID));
        const response = await request.put(`${BASE_URL}${route}`, { data: payload });
        expect(response.status(), 'Update cart should return 200').toBe(200);

        const updated = await response.json();
        expect(updated.id, 'Updated cart id should match requested id').toBe(CART_ID);
        expect(updated.userId).toBe(payload.userId);
        expect(updated.products[0].quantity).toBe(7);
    });

    test('DELETE - Cart @master @regression @api', async ({ request }) => {
        const route = Routes.DELETE_CART.replace('{id}', String(CART_ID));
        const response = await request.delete(`${BASE_URL}${route}`);
        expect(response.status(), 'Delete cart should return 200').toBe(200);

        const body = await response.json();
        expect(body, 'Delete response should be an object').toBeTruthy();
    });
});
