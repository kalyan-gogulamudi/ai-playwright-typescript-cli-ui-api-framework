import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import Ajv from 'ajv';
import { Routes } from '../../api/endpoints/routes';
import { DataProvider } from '../../utils/DataReader';

dotenv.config();

test.describe('API JSON Schema Validation', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const CART_ID = Number(process.env.CART_ID ?? 1);

    function validateSchema(schemaPath: string, responseBody: unknown): string[] {
        const ajv = new Ajv({ allErrors: true, unknownFormats: 'ignore' });
        const schema = DataProvider.readJson(schemaPath);
        const validate = ajv.compile(schema);
        const isValid = validate(responseBody);
        return isValid ? [] : (validate.errors || []).map(error =>
            `${error.dataPath || 'response'} ${error.message}`
        );
    }

    test('GET - Product Response Schema @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        const validationErrors = validateSchema('./api/schemas/product_api_schema.json', body);
        expect(validationErrors, `Product schema errors: ${validationErrors.join(', ')}`).toEqual([]);
    });

    test('GET - User Response Schema @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        const validationErrors = validateSchema('./api/schemas/user_api_schema.json', body);
        expect(validationErrors, `User schema errors: ${validationErrors.join(', ')}`).toEqual([]);
    });

    test('GET - Cart Response Schema @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        const validationErrors = validateSchema('./api/schemas/cart_api_schema.json', body);
        expect(validationErrors, `Cart schema errors: ${validationErrors.join(', ')}`).toEqual([]);
    });
});
