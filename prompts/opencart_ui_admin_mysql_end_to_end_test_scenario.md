# OpenCart UI + Admin + MySQL End-to-End Test Scenario

Follow the project standards and conventions outlined in `playwright-mcp-context.md` when implementing this test.

## Goal

Verify end-to-end customer registration data consistency across three system layers:

1. Storefront Customer UI
2. OpenCart Admin Portal
3. MySQL Database

Every test run must generate fresh, unique customer details dynamically so that runs remain isolated and repeatable.

## Environment & Connection Details

### Storefront UI
* **URL:** `http://localhost/opencart/upload/`

### Admin Portal
* **URL:** `http://localhost/opencart/upload/admin/index.php`
* **Credentials:** Use the configured administrator login from the environment setup.

### MySQL Database
* **Host:** `localhost`
* **Port:** `3306`
* **Database:** `openshop`
* **Username:** `root`
* **Password:** *(empty)*
* **Target Table:** `oc_customer`

## End-to-End Test Flow

Implement this as a single, self-contained end-to-end test covering the three phases below.

### Phase 1: Customer Registration (Storefront UI)
1. Launch `http://localhost/opencart/upload/`.
2. Open **My Account -> Register** and confirm the registration form loads.
3. Dynamically generate unique customer details:
   * First Name
   * Last Name
   * Unique Email Address
   * Telephone
   * Password and Password Confirmation
4. Complete all required form fields and check the Privacy Policy agreement.
5. Submit the form and confirm registration succeeds (e.g., verify the **"Your Account Has Been Created!"** heading).
6. Retain the generated customer details in memory for the subsequent Admin and database checks.

### Phase 2: Customer Verification (Admin Portal)
1. Navigate to the OpenCart Admin Portal and sign in with the configured admin credentials.
2. Open the **Customers** management section.
3. Filter or search for the newly registered customer by their unique email address.
4. Confirm the customer record appears and open the record details if needed.
5. Assert that:
   * First Name matches the generated value.
   * Last Name matches the generated value.
   * Email matches the generated value.
   * Customer status reflects the expected active/registered state.

### Phase 3: Customer Verification (MySQL Database)
1. Connect to the MySQL instance using the configured environment variables.
2. Execute a parameterized query against `oc_customer` filtering by the registered email address.
3. Assert that the query returns the single expected customer row.
4. Validate the database columns:
   * `firstname` matches the generated first name.
   * `lastname` matches the generated last name.
   * `email` matches the generated email.
   * `status` matches the expected registration status.
   * `date_added` is populated when present in the schema.
5. Ensure the MySQL connection is always closed cleanly (even if an assertion fails).

## Acceptance Criteria

The test should pass only when the same dynamically created customer is verified across all three layers:

1. Successfully registered via the storefront UI.
2. Located and matched in the OpenCart Admin Portal.
3. Persisted accurately in the `oc_customer` MySQL table.

Any discrepancy across these layers must cause the test to fail with a descriptive assertion message.