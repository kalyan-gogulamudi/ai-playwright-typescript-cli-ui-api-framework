# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: db/oc-customer-persistence.spec.ts >> OpenCart oc_customer Persistence Tests @db >> oc_customer row matches the registered customer @master @e2e @db
- Location: tests/db/oc-customer-persistence.spec.ts:9:5

# Error details

```
Error: connect ECONNREFUSED 127.0.0.1:3306
```

# Test source

```ts
  1  | import mysql from 'mysql2/promise';
  2  | import dotenv from 'dotenv';
  3  | 
  4  | dotenv.config();
  5  | 
  6  | export async function executeQuery(sql: string, params?: any[]) {
> 7  |     const connection = await mysql.createConnection({
     |                                    ^ Error: connect ECONNREFUSED 127.0.0.1:3306
  8  |         host: process.env.DB_HOST,
  9  |         port: process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined,
  10 |         user: process.env.DB_USER ?? process.env.DB_USERNAME,
  11 |         password: process.env.DB_PASSWORD,
  12 |         database: process.env.DB_NAME
  13 |     });
  14 | 
  15 |     try {
  16 |         const [result] = await connection.execute(sql, params);
  17 |         return result;
  18 |     } finally {
  19 |         await connection.end();
  20 |     }
  21 | }
```