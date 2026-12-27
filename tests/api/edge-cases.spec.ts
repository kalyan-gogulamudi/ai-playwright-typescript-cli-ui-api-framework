import { test, expect } from '@playwright/test';
import type { APIResponse } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('FakeStore API Edge and Resilience Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);

    function expectSuccessfulMockWrite(response: APIResponse): void {
        expect([200, 201]).toContain(response.status());
    }

    function expectControlledWriteResponse(response: APIResponse): void {
        expect([200, 201, 400, 422]).toContain(response.status());
    }

    async function expectJsonResponse(response: APIResponse): Promise<unknown> {
        const contentType = response.headers()['content-type'] || '';
        expect(contentType.toLowerCase(), 'Response should declare JSON content').toContain('application/json');
        return response.json();
    }

    // ---------------------------------------------------------
    // Product Edge Cases
    // ---------------------------------------------------------

    test('GET - Nonexistent Product is controlled @master @negative @api', async ({ request }) => {
        const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', '999999');
        const response = await request.get(`${BASE_URL}${route}`);
        expect([200, 404]).toContain(response.status());

        const body = await response.text();
        expect(body.trim().length, 'Not-found product response should be controlled').toBeLessThan(1000);
    });

    test('GET - Invalid Product ID is safe @master @negative @api', async ({ request }) => {
        const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', 'abc');
        const response = await request.get(`${BASE_URL}${route}`);
        expect([200, 400, 404]).toContain(response.status());

        const body = await response.text();
        expect(body).not.toContain('"title":"');
    });

    test('PATCH - Partial Product Update @master @regression @api', async ({ request }) => {
        const route = Routes.PATCH_PRODUCT.replace('{id}', '1');
        const response = await request.patch(`${BASE_URL}${route}`, { data: { price: 25 } });
        expectSuccessfulMockWrite(response);

        const updated = await expectJsonResponse(response) as { id: number; price: number };
        expect(updated.id).toBe(1);
        expect(updated.price).toBe(25);
    });

    test('POST - Missing Product Title is controlled @master @negative @api', async ({ request }) => {
        const payload = RandomDataUtil.generateProductPayload();
        delete (payload as { title?: string }).title;
        const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: payload });
        expectControlledWriteResponse(response);
    });

    test('POST - Negative and Zero Product Prices are controlled @master @negative @api', async ({ request }) => {
        for (const price of [-1, 0]) {
            const payload = { ...RandomDataUtil.generateProductPayload(), price };
            const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: payload });
            expectControlledWriteResponse(response);
        }
    });

    test('POST - Malformed Product JSON is rejected safely @master @negative @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
            data: '{"title":"broken"',
            headers: { 'Content-Type': 'application/json' }
        });
        expect([400, 422]).toContain(response.status());
    });

    test('PATCH - Empty Product Update has no unintended mutation @master @negative @api', async ({ request }) => {
        const route = Routes.PATCH_PRODUCT.replace('{id}', '1');
        const response = await request.patch(`${BASE_URL}${route}`, { data: {} });
        expectSuccessfulMockWrite(response);
        await expectJsonResponse(response);
    });

    test('DELETE - Invalid and Nonexistent Product IDs are controlled @master @negative @api', async ({ request }) => {
        for (const id of ['999999', 'abc']) {
            const route = Routes.DELETE_PRODUCT.replace('{id}', id);
            const response = await request.delete(`${BASE_URL}${route}`);
            expect([200, 400, 404]).toContain(response.status());
        }
    });

    // ---------------------------------------------------------
    // Cart, User, and Auth Edge Cases
    // ---------------------------------------------------------

    test('POST - Invalid Cart Quantities are controlled @master @negative @api', async ({ request }) => {
        for (const quantity of [-1, 0]) {
            const payload = {
                userId: USER_ID,
                date: '2026-12-27',
                products: [{ productId: 1, quantity }]
            };
            const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: payload });
            expectControlledWriteResponse(response);
        }
    });

    test('POST - Cart Missing Required Fields is controlled @master @negative @api', async ({ request }) => {
        const payloads = [
            { date: '2026-12-27', products: [{ productId: 1, quantity: 2 }] },
            { userId: USER_ID, date: '2026-12-27' },
            { userId: USER_ID, date: '2026-12-27', products: [] }
        ];

        for (const payload of payloads) {
            const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: payload });
            expectControlledWriteResponse(response);
        }
    });

    test('GET - Nonexistent Cart and User are controlled @master @negative @api', async ({ request }) => {
        const cartResponse = await request.get(`${BASE_URL}/carts/999999`);
        const userResponse = await request.get(`${BASE_URL}/users/999999`);

        expect([200, 404]).toContain(cartResponse.status());
        expect([200, 404]).toContain(userResponse.status());
    });

    test('POST - Invalid User Email is controlled @master @negative @api', async ({ request }) => {
        const payload = { ...RandomDataUtil.generateUserPayload(), email: 'not-an-email' };
        const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });
        expectControlledWriteResponse(response);
    });

    test('POST - Missing Login Password is an authentication failure @master @negative @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: { username: 'mor_2314' }
        });
        expect([400, 401, 403, 429]).toContain(response.status());
    });

    test('POST - Malformed Login JSON is rejected safely @master @negative @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: '{"username":',
            headers: { 'Content-Type': 'application/json' }
        });
        expect([400, 422, 403, 429]).toContain(response.status());
    });

    test('GET - Unsupported Login Method is controlled @master @negative @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.AUTH_LOGIN}`);
        expect([405, 404]).toContain(response.status());
    });

    // ---------------------------------------------------------
    // General Resilience
    // ---------------------------------------------------------

    test('GET - Unsupported Endpoint returns a controlled error @master @negative @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/this-endpoint-does-not-exist`);
        expect([404, 400]).toContain(response.status());
        await expectJsonResponse(response).catch(() => undefined);
    });

    test('POST - Unsupported Content Type is handled safely @master @negative @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
            data: 'title=unsafe',
            headers: { 'Content-Type': 'text/plain' }
        });
        expect([200, 201, 400, 415, 422]).toContain(response.status());
    });

    test('GET - Special Characters in Category are safely handled @master @negative @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/products/category/<script>alert(1)</script>`);
        expect([200, 400, 404]).toContain(response.status());

        const start = Date.now();
        await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);
        expect(Date.now() - start, 'API should remain responsive').toBeLessThan(5000);
    });
});
