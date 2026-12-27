import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe.serial('FakeStore API End-to-End Regression Flows', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);

    test('Product to Cart Journey @master @end-to-end @api', async ({ request }) => {
        const productsResponse = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);
        expect(productsResponse.status()).toBe(200);

        const products = await productsResponse.json() as Array<{ id: number; category: string }>;
        expect(products.length).toBeGreaterThan(0);
        const selectedProduct = products[0];

        const detailRoute = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(selectedProduct.id));
        const detailResponse = await request.get(`${BASE_URL}${detailRoute}`);
        expect(detailResponse.status()).toBe(200);

        const detail = await detailResponse.json();
        expect(detail.id).toBe(selectedProduct.id);

        const createPayload = {
            userId: USER_ID,
            date: '2026-12-27',
            products: [{ productId: selectedProduct.id, quantity: 2 }]
        };
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: createPayload });
        expect([200, 201]).toContain(createResponse.status());

        const createdCart = await createResponse.json() as { id: number };
        expect(typeof createdCart.id).toBe('number');

        const cartRoute = Routes.GET_CART_BY_ID.replace('{id}', String(createdCart.id));
        const cartResponse = await request.get(`${BASE_URL}${cartRoute}`);
        expect([200, 404]).toContain(cartResponse.status());

        const updatePayload = {
            userId: USER_ID,
            date: '2026-12-27',
            products: [{ productId: selectedProduct.id, quantity: 3 }]
        };
        const updateRoute = Routes.UPDATE_CART.replace('{id}', String(createdCart.id));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatePayload });
        expect([200, 201]).toContain(updateResponse.status());

        const updatedCart = await updateResponse.json();
        expect(updatedCart.id).toBe(createdCart.id);
        expect(updatedCart.products[0].quantity).toBe(3);

        const userCartsRoute = Routes.GET_USER_CART.replace('{userId}', String(USER_ID));
        const userCartsResponse = await request.get(`${BASE_URL}${userCartsRoute}`);
        expect(userCartsResponse.status()).toBe(200);
        expect(Array.isArray(await userCartsResponse.json())).toBeTruthy();

        const deleteResponse = await request.delete(`${BASE_URL}${updateRoute}`);
        expect(deleteResponse.status()).toBe(200);
    });

    test('User and Authentication Configuration Journey @master @end-to-end @api', async ({ request }) => {
        const createPayload = RandomDataUtil.generateUserPayload();
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: createPayload });
        expect([200, 201]).toContain(createResponse.status());

        const createdUser = await createResponse.json() as { id: number };
        expect(typeof createdUser.id).toBe('number');

        const loginResponse = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: {
                username: process.env.USERNAME,
                password: process.env.PASSWORD
            }
        });
        expect([200, 201, 400, 401, 403, 429]).toContain(loginResponse.status());
        if ([200, 201].includes(loginResponse.status())) {
            const loginBody = await loginResponse.json();
            expect(typeof loginBody.token).toBe('string');
            expect(loginBody.token.trim().length).toBeGreaterThan(0);
        }

        const userRoute = Routes.GET_USER_BY_ID.replace('{id}', String(createdUser.id));
        const getResponse = await request.get(`${BASE_URL}${userRoute}`);
        expect([200, 404]).toContain(getResponse.status());

        const patchRoute = Routes.PATCH_USER.replace('{id}', String(createdUser.id));
        const patchResponse = await request.patch(`${BASE_URL}${patchRoute}`, {
            data: { phone: '9999999999' }
        });
        expect([200, 201]).toContain(patchResponse.status());

        const deleteResponse = await request.delete(`${BASE_URL}${Routes.DELETE_USER.replace('{id}', String(createdUser.id))}`);
        expect(deleteResponse.status()).toBe(200);
    });
});
