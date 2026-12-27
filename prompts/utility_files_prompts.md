# Utility Files – Prompts

**Target folder:** `utils/`

## Common Requirements

For every prompt below:

* Create the file inside the existing `utils/` directory using TypeScript.
* Rely strictly on the dependencies already installed in `package.json` (`@faker-js/faker`, `mysql2`, `dotenv`, `csv-parse`, `xlsx`).
* Do not introduce extra methods, classes, interfaces, types, constants, packages, validation, logging, or behaviors not explicitly listed.
* Keep all specified class names, method names, parameter names, return shapes, values, and logic unchanged.
* Write clean, readable TypeScript suitable for a Playwright automation framework.
* Do not generate any extra files.
* Output only the complete source code for the requested file.

---

## 1. Create `helper.ts`

### Prompt

Create or update `helper.ts` in the existing `utils/` folder.

Define and export a class named `Helper` containing these exact static methods:

#### 1.1 `convertPriceToNumber(price: string): number`

* Strip every character from the input string other than digits (`0-9`) and the decimal point (`.`).
* Parse the cleaned string into a `number` and return it.

#### 1.2 `getProductDetails()`

Return an object with this exact shape and values:

* `productName`: `"MacBook"`
* `productQuantity`: `"1"`
* `totalPrice`: `"$602.00"`

#### 1.3 `getLoginDetails()`

Return an object with this exact shape and values:

* `email`: `"pavanol@xyz.com"`
* `password`: `"test@123"`

### Expected Result

A `utils/helper.ts` module exporting the `Helper` class with the three static methods above for price parsing and static fixture data.

---

## 2. Create `dataGenerator.ts`

### Prompt

Create or update `dataGenerator.ts` in the existing `utils/` folder.

Use the existing `@faker-js/faker` package and import Faker directly from `@faker-js/faker`.

Define and export a class named `RandomDataUtil`.

#### 2.1 Person

Implement these exact static methods using the corresponding Faker person, internet, and location APIs:

* `getFirstName(): string`
* `getLastName(): string`
* `getFullName(): string`
* `getEmail(): string`
* `getPhoneNumber(): string`
* `getUsername(): string`
* `getPassword(length: number = 10): string`
* `getCountry(): string`
* `getState(): string`
* `getCity(): string`
* `getStreet(): string`
* `getStreetAddress(): string`
* `getZipCode(): string`
* `getLatitude(): string`
* `getLongitude(): string`

#### 2.2 Date & Time

Implement these exact static methods formatted as ISO dates (`YYYY-MM-DD`):

* `getCurrentDate(): string`
* `getRecentDate(days: number = 10): string`
* `getFutureDate(years: number = 1): string`
* `getPastDate(years: number = 1): string`

#### 2.3 Commerce

Implement these exact static methods:

* `getProductName(): string`
* `getProductDescription(): string`
* `getProductPrice(): string` — generate a Faker commerce price between `1` and `500` with `2` decimal places.
* `getDepartment(): string`
* `getImageUrl(): string`
* `getNumber(): number` — generate a random integer between `1` and `999`.

#### 2.4 API Payload Generators

Reference link: `https://documenter.getpostman.com/view/4790112/2sBY4WnGCZ`

Implement these exact static methods, reusing existing `RandomDataUtil` helper methods instead of repeating Faker calls:

* `generateInvalidLoginPayload()` — returns `{ username, password }` using `getUsername()` and `getPassword()`.
* `generateProductPayload()` — returns `{ title, price, description, image, category }` where `price` is a `number` and `category` is lowercase.
* `generateUpdatedProductPayload()` — returns the same structure as `generateProductPayload()`, with `title` prefixed with `"Updated "`.
* `generateUserPayload()` — returns:
  * `email`
  * `username`
  * `password`
  * `name`: `{ firstname, lastname }`
  * `address`: `{ city, street, number, zipcode, geolocation: { lat, long } }`
  * `phone`
* `generateUserUpdatePayload()` — returns the same user structure as `generateUserPayload()`, with `username` prefixed with `"updated-"`.
* `generateCartPayload(userId: number)` and `generateUpdatedCartPayload(userId: number)` — return:
  * `userId`
  * `date` in `YYYY-MM-DD` format
  * `products`: array containing `{ productId, quantity }`

### Expected Result

A `utils/dataGenerator.ts` module exporting the `RandomDataUtil` class for generating person, date, commerce, and API request payloads.

---

## 3. Create `dbClient.ts`

### Prompt

Create a new file named `dbClient.ts` in the existing `utils/` folder using the installed `mysql2` and `dotenv` packages.

* Import `mysql` from `mysql2/promise` and `dotenv` from `dotenv`.
* Invoke `dotenv.config()`.
* Define and export a single asynchronous function: `executeQuery(sql: string, params?: any[])`.

Inside `executeQuery`:

1. Open a single MySQL connection using `mysql.createConnection()` populated from these environment variables:
   * `DB_HOST`
   * `DB_PORT` (convert to `number` if present; otherwise `undefined`)
   * `DB_USER`
   * `DB_PASSWORD`
   * `DB_NAME`
2. Run the query via `connection.execute(sql, params)` and store the result.
3. Close the connection with `await connection.end()`.
4. Return the stored result.

Constraints:

* Open and close a dedicated connection per `executeQuery()` invocation (no connection pooling).
* Do not add transactions, retries, logging, custom error handling, validation, classes, interfaces, types, or extra functions.

### Expected Result

A `utils/dbClient.ts` module exporting `executeQuery()` to run parameterized SQL queries against the configured MySQL database.

---

## 4. Create `DataReader.ts`

### Prompt

Create a new file named `DataReader.ts` in the existing `utils/` folder using `fs`, `csv-parse`, and `xlsx`.

Define and export a class named `DataProvider` with these three static methods:

#### 4.1 `readJson(filePath: string)`

* Read the file synchronously via `fs.readFileSync(filePath, 'utf8')`.
* Parse with `JSON.parse()` and return the result.

#### 4.2 `readCsv(filePath: string)`

* Read the file synchronously via `fs.readFileSync(filePath)`.
* Parse using `parse()` from `csv-parse/sync` with `{ columns: true, skip_empty_lines: true }` and return the result.

#### 4.3 `readExcel(filePath: string)`

* Load the workbook via `XLSX.readFile(filePath)`.
* Read the first sheet name from `workbook.SheetNames[0]` and retrieve `workbook.Sheets[sheetName]`.
* Convert the worksheet with `XLSX.utils.sheet_to_json(worksheet, { header: 1 })` and return the result.

Constraints:

* Do not add extra file formats, sheet-name arguments, methods, classes, interfaces, types, constants, validation, logging, or error handling.

### Expected Result

A `utils/DataReader.ts` module exporting `DataProvider` with three static methods for reading JSON, CSV, and Excel test datasets.

---

## Final Implementation Quality Criteria

The generated utility files must:

* Reside inside `utils/` with the exact filenames specified (`helper.ts`, `dataGenerator.ts`, `dbClient.ts`, `DataReader.ts`).
* Export the exact symbols (`Helper`, `RandomDataUtil`, `executeQuery`, `DataProvider`).
* Match all method signatures and return structures accurately.
* Use only pre-installed dependencies without adding new packages.
* Reuse internal `RandomDataUtil` helpers instead of duplicating Faker calls.
* Remain straightforward for beginners and free of unrequested logging, validation, or error handling.