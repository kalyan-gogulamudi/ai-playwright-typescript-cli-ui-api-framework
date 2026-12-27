# FakeStoreAPI Comprehensive Test Plan

**Base URL:** `https://fakestoreapi.com`  
**Source:** <https://fakestoreapi.com/docs>

> FakeStoreAPI is simulated, so write operations may return mock responses without persistent mutation.

## 1. Smoke Tests

| ID | Scenario | Steps | Expected Result |
|---|---|---|---|
| SMOKE-01 | API availability | `GET /products` | `200`, valid JSON array |
| SMOKE-02 | Product details | `GET /products/1` | `200`, product object |
| SMOKE-03 | Categories | `GET /products/categories` | `200`, category array |
| SMOKE-04 | Cart availability | `GET /carts` | `200`, cart array |
| SMOKE-05 | User availability | `GET /users` | `200`, user array |
| SMOKE-06 | Login | `POST /auth/login` with valid credentials | `200`, nonempty token |
| SMOKE-07 | Product creation | `POST /products` with valid product | `200/201`, created-product response |

## 2. Products

### 2.1 Retrieval and filtering

| ID | Scenario | Steps | Expected Result |
|---|---|---|---|
| PROD-01 | Get all products | `GET /products` | `200`; array with id, title, price, description, category, image |
| PROD-02 | Get valid product | `GET /products/1` | `200`; ID is 1 |
| PROD-03 | Get nonexistent product | `GET /products/999999` | Empty/null or controlled not-found response |
| PROD-04 | Invalid product ID | `GET /products/abc` | No unrelated product; safely handled |
| PROD-05 | Limit products | `GET /products?limit=5` | No more than five products |
| PROD-06 | Sort ascending | `GET /products?sort=asc` | Ascending ID order |
| PROD-07 | Sort descending | `GET /products?sort=desc` | Descending ID order |
| PROD-08 | Get categories | `GET /products/categories` | Unique category strings |
| PROD-09 | Valid category | `GET /products/category/electronics` | Only electronics products |
| PROD-10 | Nonexistent category | `GET /products/category/not-a-category` | Empty or controlled response |

### 2.2 Create product

Valid payload:

```json
{
  "title": "Test keyboard",
  "price": 29.99,
  "description": "Mechanical test keyboard",
  "category": "electronics",
  "image": "https://example.com/keyboard.jpg"
}
```

| ID | Scenario | Expected Result |
|---|---|---|
| PROD-11 | Valid product | `200/201`; generated ID and submitted fields |
| PROD-12 | Missing title | Rejected or validation response |
| PROD-13 | Missing price | Rejected or validation response |
| PROD-14 | Negative price | Rejected or explicit business validation |
| PROD-15 | Zero price | Rejected or explicitly handled |
| PROD-16 | Empty body | No valid product created |
| PROD-17 | Malformed JSON | JSON parsing or `400`-class response |
| PROD-18 | Oversized text | Rejected or safely handled; service responsive |

### 2.3 Update and delete product

| ID | Scenario | Steps | Expected Result |
|---|---|---|---|
| PROD-19 | Full update | `PUT /products/1` with valid complete payload | `200`; updated fields |
| PROD-20 | Partial update | `PATCH /products/1` with `{"price":25}` | `200`; price is 25 |
| PROD-21 | Update nonexistent product | `PUT/PATCH /products/999999` | No valid product or controlled not-found |
| PROD-22 | Update invalid ID | `PUT/PATCH /products/abc` | Safely rejected or handled |
| PROD-23 | Empty update body | `PUT/PATCH /products/1` with `{}` | No unintended mutation |
| PROD-24 | Delete existing product | `DELETE /products/1` | `200`; deleted product returned |
| PROD-25 | Delete nonexistent product | `DELETE /products/999999` | No unrelated product deleted |
| PROD-26 | Delete invalid ID | `DELETE /products/abc` | Controlled response |

## 3. Carts

### 3.1 Retrieval and filtering

| ID | Scenario | Steps | Expected Result |
|---|---|---|---|
| CART-01 | Get all carts | `GET /carts` | `200`; cart array |
| CART-02 | Get valid cart | `GET /carts/1` | `200`; ID 1, userId, date, products |
| CART-03 | Get nonexistent cart | `GET /carts/999999` | Empty/null or controlled not-found |
| CART-04 | Limit carts | `GET /carts?limit=5` | No more than five carts |
| CART-05 | Sort ascending | `GET /carts?sort=asc` | Ascending ID order |
| CART-06 | Sort descending | `GET /carts?sort=desc` | Descending ID order |
| CART-07 | Carts by valid user | `GET /carts/user/1` | Every cart has userId 1 |
| CART-08 | Carts by nonexistent user | `GET /carts/user/999999` | Empty or controlled response |
| CART-09 | Date range | `GET /carts?startdate=2019-12-10&enddate=2020-10-10` | Dates within requested range |

### 3.2 Create, update, and delete cart

Valid payload:

```json
{
  "userId": 1,
  "date": "2026-12-27",
  "products": [{ "productId": 1, "quantity": 2 }]
}
```

| ID | Scenario | Expected Result |
|---|---|---|
| CART-10 | Valid cart | `200/201`; generated ID and submitted fields |
| CART-11 | Empty products array | Rejected or explicit business-rule handling |
| CART-12 | Missing userId | Rejected or validation response |
| CART-13 | Missing products | Rejected or validation response |
| CART-14 | Duplicate product entries | No invalid state; combined or handled consistently |
| CART-15 | Negative quantity | Rejected or validation response |
| CART-16 | Zero quantity | Rejected or validation response |
| CART-17 | Excessive quantity | Safely rejected or handled |
| CART-18 | Unknown product ID | Rejected or controlled mock response |
| CART-19 | Update existing cart | `200`; updated fields |
| CART-20 | Delete existing cart | `200`; deleted cart returned |
| CART-21 | Update/delete nonexistent cart | No unrelated cart affected |

## 4. Users

### 4.1 Retrieval

| ID | Scenario | Steps | Expected Result |
|---|---|---|---|
| USER-01 | Get all users | `GET /users` | `200`; user array |
| USER-02 | Get valid user | `GET /users/1` | `200`; complete user object |
| USER-03 | Get nonexistent user | `GET /users/999999` | Empty/null or controlled not-found |
| USER-04 | Limit users | `GET /users?limit=5` | No more than five users |
| USER-05 | Sort ascending | `GET /users?sort=asc` | Ascending ID order |
| USER-06 | Sort descending | `GET /users?sort=desc` | Descending ID order |
| USER-07 | Address structure | `GET /users/1` | Address and geolocation fields present |

### 4.2 Create, update, and delete user

Valid payload:

```json
{
  "email": "test.user@example.com",
  "username": "testuser",
  "password": "Password123!",
  "name": { "firstname": "Test", "lastname": "User" },
  "address": {
    "city": "Hyderabad",
    "street": "Main Road",
    "number": 10,
    "zipcode": "500001",
    "geolocation": { "lat": "17.385", "long": "78.4867" }
  },
  "phone": "9999999999"
}
```

| ID | Scenario | Expected Result |
|---|---|---|
| USER-08 | Valid user | `200/201`; generated ID and submitted fields |
| USER-09 | Missing email | Rejected or validation response |
| USER-10 | Invalid email | Rejected or validation response |
| USER-11 | Missing username | Rejected or validation response |
| USER-12 | Missing password | Rejected or validation response |
| USER-13 | Missing name | Rejected or validation response |
| USER-14 | Missing address | Rejected or validation response |
| USER-15 | Duplicate email or username | Duplicate prevention or documented mock behavior |
| USER-16 | Update existing user | `200`; updated fields |
| USER-17 | Update nonexistent user | No unrelated user modified |
| USER-18 | Delete existing user | `200`; deleted user returned |
| USER-19 | Delete nonexistent user | No unrelated user deleted |

## 5. Authentication

Known valid credentials:

```json
{
  "username": "mor_2314",
  "password": "83r5^_"
}
```

| ID | Scenario | Expected Result |
|---|---|---|
| AUTH-01 | Valid credentials | `200`; nonempty token string |
| AUTH-02 | Invalid password | Authentication failure |
| AUTH-03 | Invalid username | Authentication failure |
| AUTH-04 | Empty username | Validation or authentication failure |
| AUTH-05 | Empty password | Validation or authentication failure |
| AUTH-06 | Missing username | Validation or authentication failure |
| AUTH-07 | Missing password | Validation or authentication failure |
| AUTH-08 | Empty body | Controlled validation response |
| AUTH-09 | Malformed JSON | Parsing or `400`-class response |
| AUTH-10 | SQL/script payload | Rejected or safely handled |
| AUTH-11 | Unsupported login method | Method-not-allowed or controlled response |

## 6. Negative and Resilience Tests

| ID | Scenario | Expected Result |
|---|---|---|
| NEG-01 | Unsupported HTTP method | No mutation; controlled error |
| NEG-02 | Unsupported endpoint | `404` or controlled error |
| NEG-03 | Missing content type | No successful write or controlled parsing response |
| NEG-04 | Unsupported content type | Controlled rejection; no server crash |
| NEG-05 | Very large body | Safely rejected or handled within limits |
| NEG-06 | Rapid repeated requests | No crash or data corruption |
| NEG-07 | Special characters | Safely encoded; no unintended behavior |
| NEG-08 | Extreme numeric values | No overflow or corruption |
| NEG-09 | Null required values | Validation or controlled response |
| NEG-10 | Incorrect data types | Rejected or documented as safely coerced |
| NEG-11 | Unexpected fields | Ignored or documented as accepted |

## 7. Contract and Schema Tests

### Product schema

```json
{
  "id": "integer",
  "title": "string",
  "price": "number",
  "description": "string",
  "category": "string",
  "image": "string"
}
```

### Cart schema

```json
{
  "id": "integer",
  "userId": "integer",
  "date": "string",
  "products": [{ "productId": "integer", "quantity": "integer" }]
}
```

### User schema

```json
{
  "address": {
    "geolocation": { "lat": "string", "long": "string" },
    "city": "string",
    "street": "string",
    "number": "integer",
    "zipcode": "string"
  },
  "id": "integer",
  "email": "string",
  "username": "string",
  "password": "string",
  "name": { "firstname": "string", "lastname": "string" },
  "phone": "string"
}
```

## 8. End-to-End Regression Flows

### 8.1 Product and cart journey

1. `GET /products`
2. Select a valid product
3. `GET /products/{id}`
4. `POST /carts` with the selected product
5. `GET /carts/{createdCartId}`
6. `PUT/PATCH /carts/{createdCartId}` with updated quantity
7. `GET /carts/user/{userId}`
8. `DELETE /carts/{createdCartId}`

Expected: IDs and values remain consistent and no unrelated data is affected.

### 8.2 User and authentication journey

1. `POST /users`
2. `POST /auth/login`
3. `GET /users/{createdUserId}`
4. `PATCH /users/{createdUserId}`
5. `GET /users`
6. `DELETE /users/{createdUserId}`

Expected: Fields remain consistent and delete cannot affect another user.

## 9. Execution Matrix

| Test Layer | Frequency | Purpose |
|---|---|---|
| Smoke | Every deployment and CI run | Verify availability and primary operations |
| Sanity | After API/environment changes | Verify affected endpoints |
| Contract | Every CI build | Detect response schema changes |
| Regression | Nightly and before release | Verify all endpoint families and negative flows |
| Security | After authentication/data changes | Check unsafe input and exposure |
| Resilience | Before major releases | Check malformed, large, and repeated requests |

## 10. Automation Assertions

Every API test should assert:

- HTTP status code
- Response time
- Content-Type header
- Valid JSON
- Required fields
- Field data types
- Unique and valid IDs
- Sorting and limit behavior
- Relationship consistency
- No sensitive-data exposure
- No unintended mutation
- No unhandled server exceptions
