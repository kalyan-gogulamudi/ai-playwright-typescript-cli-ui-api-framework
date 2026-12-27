import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('Products API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);

    test('GET - All Products @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);
        expect(response.status(), 'Get all products should return 200').toBe(200);

        const body = await response.json();
        expect(Array.isArray(body), 'Product response should be an array').toBeTruthy();
        expect(body.length, 'Product response should not be empty').toBeGreaterThan(0);

        for (const product of body) {
            expect(typeof product.id, 'Product id should be a number').toBe('number');
            expect(typeof product.title, 'Product title should be a string').toBe('string');
            expect(typeof product.price, 'Product price should be a number').toBe('number');
            expect(typeof product.category, 'Product category should be a string').toBe('string');
            expect(typeof product.image, 'Product image should be a string').toBe('string');
        }
    });

    test('GET - Product by ID @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Get product by id should return 200').toBe(200);

        const product = await response.json();
        expect(product.id, 'Returned product id should match requested id').toBe(PRODUCT_ID);
        expect(typeof product.title).toBe('string');
        expect(typeof product.price).toBe('number');
        expect(typeof product.category).toBe('string');
        expect(typeof product.image).toBe('string');
        expect(typeof product.description).toBe('string');
    });

    test('GET - Products with Limit @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(Array.isArray(body), 'Limited products response should be an array').toBeTruthy();
        expect(body.length, 'Limited product count should match requested limit').toBe(LIMIT);
    });

    for (const { order, direction } of [
        { order: 'asc', direction: 'ascending' },
        { order: 'desc', direction: 'descending' }
    ]) {
        test(`GET - Products Sorted ${direction} @master @sanity @api`, async ({ request }) => {
            const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', order);
            const response = await request.get(`${BASE_URL}${route}`);
            expect(response.status()).toBe(200);

            const body = await response.json();
            expect(Array.isArray(body), 'Sorted products response should be an array').toBeTruthy();
            const ids = body.map((product: { id: number }) => product.id);
            const sortedIds = [...ids].sort((a, b) => order === 'asc' ? a - b : b - a);
            expect(ids, `Product ids should follow ${direction} order`).toEqual(sortedIds);
        });
    }

    test('GET - All Product Categories @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);
        expect(response.status()).toBe(200);

        const categories = await response.json();
        expect(Array.isArray(categories), 'Categories response should be an array').toBeTruthy();
        expect(categories.length, 'Category list should not be empty').toBeGreaterThan(0);
    });

    test('GET - Products by Category @master @sanity @api', async ({ request }) => {
        const category = 'electronics';
        const route = Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', category);
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const products = await response.json();
        expect(Array.isArray(products), 'Category products response should be an array').toBeTruthy();
        expect(products.length, 'Category should contain at least one product').toBeGreaterThan(0);
        for (const product of products) {
            expect(product.category, 'Every product should belong to requested category').toBe(category);
        }
    });

    test('POST - Create Product @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateProductPayload();
        const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: payload });
        expect(response.status(), 'Create product should return 201').toBe(201);

        const created = await response.json();
        expect(typeof created.id, 'Created product id should be returned').toBe('number');
        expect(created.title).toBe(payload.title);
        expect(created.price).toBe(payload.price);
        expect(created.category).toBe(payload.category);
    });

    test('PUT - Update Product @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUpdatedProductPayload();
        const route = Routes.UPDATE_PRODUCT.replace('{id}', String(PRODUCT_ID));
        const response = await request.put(`${BASE_URL}${route}`, { data: payload });
        expect(response.status(), 'Update product should return 200').toBe(200);

        const updated = await response.json();
        expect(updated.id, 'Updated product id should match requested id').toBe(PRODUCT_ID);
        expect(updated.title).toBe(payload.title);
        expect(updated.price).toBe(payload.price);
        expect(updated.category).toBe(payload.category);
    });

    test('DELETE - Product @master @regression @api', async ({ request }) => {
        const route = Routes.DELETE_PRODUCT.replace('{id}', String(PRODUCT_ID));
        const response = await request.delete(`${BASE_URL}${route}`);
        expect(response.status(), 'Delete product should return 200').toBe(200);

        const body = await response.json();
        expect(body, 'Delete response should be an object').toBeTruthy();
    });
});
