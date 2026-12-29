# Playwright + TypeScript Automation Framework using AI Playwright CLI

This repository contains a TypeScript automation toolkit for checking an OpenCart e-commerce application with Playwright. It brings browser journeys, REST calls, database checks, reusable page objects, test data, reports, and container execution into one workflow.

The framework is intended for both local development and repeatable CI runs. It supports tagged test selection, parallel execution, failure artifacts, randomized test records, schema checks, accessibility checks, and several reporting options.

## What This Project Covers

| Area | Main tools | Typical checks |
| --- | --- | --- |
| Browser UI | Playwright, TypeScript, Page Object Model | Registration, sign-in, logout, searching, product details, basket behavior, admin customer records |
| REST API | Playwright request fixture, FakeStoreAPI | Product, user, cart, authentication, CRUD, and response schema checks |
| Database | mysql2 | Customer persistence and values after UI registration |
| Reports | Playwright HTML, Allure, JUnit, custom dashboard | Test outcome, steps, errors, screenshots, videos, traces, charts |
| Delivery | GitHub Actions, Docker Compose, and Jenkins | Automated runs, isolated containers, and Windows CI agents |

## Main Capabilities

- Browser interactions are separated from test logic through page object classes.
- Custom Playwright fixtures provide page objects to tests with type-safe initialization.
- UI, API, and database validation can be used in a single project.
- Tests use tags such as `@master`, `@sanity`, `@regression`, `@web`, `@api`, `@e2e`, and `@datadriven`.
- CSV, JSON, and Excel files can supply test records.
- Faker.js creates names, addresses, dates, passwords, and other random values.
- AJV validates JSON responses against stored schemas.
- Axe-core can check accessibility behavior.
- The runner can execute tests concurrently and retry failed cases in CI.
- Screenshots, videos, and traces are retained for failed cases where configured.
- HTML, Allure, JUnit, and custom HTML reports are available.
- Docker Compose can run selected suites without requiring the host to install all project dependencies.
- GitHub Actions can run tests on push, pull request, or manual workflow dispatch.
- Jenkins can run selected suites on Windows agents and publish reports with automatic email notifications.

## Framework Flow

```mermaid
flowchart LR
    A[Playwright runner] --> B[Configuration and environment]
    B --> C[Test selection by tag]
    C --> D[Browser, API, or database test]
    D --> E[Fixtures and page objects]
    E --> F[Application or database]
    F --> G[Assertions and artifacts]
    G --> H[HTML, Allure, JUnit, and custom reports]
```

The runner reads `playwright.config.ts`, applies the configured tag filter, creates a test context, initializes fixtures, and sends browser or request actions to the target application. A failed test can capture a screenshot, retain a video, and save a trace. The reporter layer then writes the selected outputs.

### Execution Sequence

```mermaid
sequenceDiagram
    participant User
    participant Runner
    participant Fixture
    participant PageObject
    participant Application
    participant Reporter

    User->>Runner: Start Playwright test
    Runner->>Runner: Load config and environment
    Runner->>Runner: Filter tests by tag
    Runner->>Fixture: Create test context
    Fixture->>PageObject: Initialize page objects
    PageObject->>Application: Navigate and interact
    Application-->>PageObject: Render or respond
    PageObject-->>Fixture: Return page state
    Fixture-->>Runner: Assertions pass or fail
    Runner->>Reporter: Write reports and artifacts
    Reporter-->>User: Summary and report links
```

## Repository Layout

```text
.
├── api/
│   ├── endpoints/       # Shared route values
│   └── schemas/         # JSON schemas for API responses
├── fixtures/            # Custom Playwright fixtures
├── pages/               # Page object classes
├── tests/
│   ├── api/             # REST API specifications
│   ├── db/              # Database and cross-layer specifications
│   └── web/             # Browser specifications
├── testdata/            # CSV, JSON, and Excel inputs
├── utils/               # Readers, random data, DB client, helper, reporter
├── docs/                # Additional project documentation
├── prompts/             # AI-assisted test generation prompts
├── reports/             # Playwright HTML and JUnit output
├── allure-results/      # Allure result files
├── custom-report/       # Custom HTML dashboard output
├── test-results/        # Playwright artifacts
├── playwright.config.ts # Runner configuration
├── tsconfig.json        # TypeScript settings
├── package.json         # Dependencies and test scripts
├── Dockerfile           # Container image
├── docker-compose.yml   # Container test runner
├── Jenkinsfile          # Windows Jenkins pipeline
├── .github/
│   └── workflows/
│       └── playwright.yml  # GitHub Actions workflow
└── env_setup.bat        # Windows environment setup helper
```

## Technology Used

- Playwright Test: browser automation, fixtures, assertions, API requests, and reports
- TypeScript: typed test and utility code
- Node.js: JavaScript runtime
- Faker.js: generated test records
- AJV: JSON Schema validation
- axe-core: accessibility analysis
- mysql2: MySQL connection and query execution
- csv-parse: CSV input
- xlsx: spreadsheet input
- dotenv: environment configuration
- Luxon: date and time operations
- Allure Playwright: Allure integration
- Docker Compose: isolated test execution

The current repository package uses Playwright Test `1.66.1`. The source README used an older Playwright version, so this README reflects the current package manifest.

## Requirements

Install the following before running the suite:

- Node.js 20 or newer
- npm 9 or newer
- Git
- A compatible browser installed by Playwright
- Docker Desktop if container execution is needed
- Java 11 or newer only if Allure command-line generation is needed

## Setup

### 1. Obtain the Repository

```bash
git clone <repository-url>
cd Playwright_OpenCart_AI
```

### 2. Install Packages

```bash
npm install
```

### 3. Install Browser Binaries

```bash
npx playwright install --with-deps
```

On systems where browser dependencies are already managed, the shorter command may be sufficient:

```bash
npx playwright install
```

### 4. Create a Local Environment File

```bash
copy .env.example .env
```

On macOS or Linux:

```bash
cp .env.example .env
```

Open `.env` and replace the example values with your application, API, database, and admin portal settings.

## How to Configure AI Playwright CLI

The repository uses `playwright-cli` as an AI-assisted browser exploration and automation tool. It can inspect live pages, create snapshots, identify elements, run browser actions, and provide Playwright TypeScript code for test generation.

### 1. Install the Playwright CLI

Run the following from any terminal:

```bash
npm install -g @playwright/cli@latest
```

This installs the global `playwright-cli` command.

### 2. Install the CLI Runtime

```bash
playwright-cli install
```

This prepares the Playwright CLI runtime and browser dependencies required by the command.

### 3. Install AI Agent Skills

```bash
playwright-cli install --skills
```

This installs the Playwright CLI skills that AI coding agents can use for browser automation instructions.

The repository already contains a local `.claude/skills/playwright-cli/` skill folder. The global `--skills` installation adds or updates the CLI skills available to supported AI agents.

### 4. Verify the Installation

```bash
playwright-cli --version
```

The command should print the installed Playwright CLI version. Also confirm that `playwright-cli` is available from the terminal used by your AI coding agent.

### 5. Configure the Project Context

The AI Playwright CLI workflow uses two inputs:

| Input | File | Purpose |
| --- | --- | --- |
| Framework instructions | `playwright-mcp-context.md` | Defines how the Playwright + TypeScript framework should be structured and extended |
| Test requirements | `prompt.md` or a file under `prompts/` | Defines what application behavior, test scenario, API, or database flow should be automated |

Before asking an AI agent to generate or update tests:

1. Open the repository root in your AI coding tool.
2. Ask the agent to read `playwright-mcp-context.md`.
3. Ask the agent to read the relevant requirement prompt, such as `prompt.md` or `prompts/opencart_web_test_prompts.md`.
4. Instruct the agent to use `playwright-cli` for live browser inspection and locator verification.
5. Instruct the agent to reuse existing Page Objects, fixtures, utilities, routes, schemas, test data, and configuration before creating new files.
6. Ask the agent to run the narrowest relevant Playwright test after implementation.

Example AI instruction:

```text
Read playwright-mcp-context.md and prompts/opencart_web_test_prompts.md.
Use playwright-cli to inspect the live application and verify locators.
Reuse existing framework components.
Generate or update only the required Playwright + TypeScript tests.
Run the narrowest relevant Playwright test after the changes.
```

### 6. Use the CLI for Live Browser Inspection

Open a browser session:

```bash
playwright-cli open https://example.test/store/
```

Take an accessibility-style page snapshot:

```bash
playwright-cli snapshot
```

Navigate to another page:

```bash
playwright-cli goto https://example.test/store/index.php?route=account/login
```

Close the browser:

```bash
playwright-cli close
```

The CLI can also click, fill, select, press keys, run code, capture screenshots, inspect console messages, and manage named browser sessions. Use `playwright-cli --help` to see the available commands.

### 7. Use a Named Session for OpenCart

A named session keeps browser state separate from other CLI work:

```bash
playwright-cli -s=opencart open https://example.test/store/
playwright-cli -s=opencart snapshot
playwright-cli -s=opencart close
```

Replace the example URL with the `WEB_APP_URL` value from `.env`.

### 8. Keep AI CLI Work Safe

- Never place real passwords, API keys, database passwords, or tokens in prompt files.
- Use `.env` for secrets and environment-specific values.
- Review generated locators against the live application.
- Do not accept guessed locators or invented application behavior.
- Ask the AI agent to explain any missing information instead of hallucinating it.
- Run generated tests with the Playwright runner before committing changes.

## Environment Values

The project reads configuration from `.env`. A typical setup includes:

```env
APP_ENV=qa

WEB_APP_URL=https://example.test/store/
APP_EMAIL=qa@example.test
APP_PASSWORD=change-me

PRODUCT_NAME=Example Product
PRODUCT_QUANTITY=1
TOTAL_PRICE=$0.00

API_BASE_URL=https://api.example.test
USERNAME=api-user
PASSWORD=change-me
USER_ID=1
PRODUCT_ID=1
CART_ID=1
LIMIT=3
START_DATE=2024-01-01
END_DATE=2024-12-31

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=change-me
DB_NAME=opencart

ADMIN_URL=http://localhost/store/admin/index.php
ADMIN_USERNAME=admin
ADMIN_PASSWORD=change-me
```

Never commit real credentials. Keep `.env` untracked and use CI secret variables for shared runners.

## Test Selection

Tags are placed in test titles and are matched by Playwright's `--grep` option. A test can carry more than one tag.

```typescript
test("Valid login @master @sanity @regression @web", async ({ ... }) => {
  // Browser journey
});

test("Read all products @master @sanity @api", async ({ request }) => {
  // REST request
});

test("Register customer and verify UI, admin, and MySQL @master @e2e @db", async ({ ... }) => {
  // Cross-layer workflow
});
```

The current `package.json` provides these npm selectors:

| Script | Purpose |
| --- | --- |
| `npm run test:master` | Run tests tagged `@master` |
| `npm run test:sanity` | Run tests tagged `@sanity` |
| `npm run test:regression` | Run tests tagged `@regression` |
| `npm run test:web` | Run tests tagged `@web` |
| `npm run test:api` | Run tests tagged `@api` |
| `npm run test:e2e` | Run tests tagged `@e2e` |
| `npm run test:datadriven` | Run tests tagged `@datadriven` |
| `npm run test:master:headed` | Run the `@sanity` selector with a visible browser |
| `npm run test:sanity:debug` | Open the Playwright inspector for `@sanity` tests |

The current Playwright configuration also sets `grep: /@master/`, so a plain `npx playwright test` runs master-tagged tests unless another filter overrides that behavior.

## Running Tests

Run the complete configured selection:

```bash
npx playwright test
```

Run a tag through npm:

```bash
npm run test:sanity
npm run test:regression
npm run test:web
npm run test:api
npm run test:e2e
npm run test:master
npm run test:datadriven
```

Run one specification:

```bash
npx playwright test tests/web/valid-login.spec.ts
```

Run a specific project:

```bash
npx playwright test --project=chromium
```

Use a custom grep expression:

```bash
npx playwright test --grep "@sanity"
npx playwright test --grep "@api|@web"
```

Open a visible browser:

```bash
npm run test:master:headed
```

Start debugging:

```bash
npm run test:sanity:debug
```

For CI mode:

```bash
set CI=true && npx playwright test
```

On macOS or Linux:

```bash
CI=true npx playwright test
```

## Runner Configuration

The current `playwright.config.ts` includes:

- Test directory: `./tests`
- Fully parallel execution
- One worker by default
- Two retries when `CI` is set
- A master-tag grep by default
- Chromium project
- Headless mode in CI and headed mode locally
- Trace recording on the first retry
- Failure-only screenshots
- Failure-only retained videos
- HTML, list, Allure, and custom reporter output

The Firefox and WebKit projects are present as commented examples and can be enabled when their browser binaries are installed.

## Page Object Model

Each browser page has a class that owns its locators, page actions, and state checks. Tests should describe behavior rather than repeating selectors.

Typical page object methods include:

- Navigate to a page
- Fill credentials or personal details
- Submit a form
- Search for a product
- Add an item to the basket
- Read a heading or price
- Check whether a page or record is visible
- Log out or continue to another page

The repository page objects include:

| Page object | Responsibility |
| --- | --- |
| `HomePage` | Open the application, search, and reach account actions |
| `LoginPage` | Submit credentials and read login warnings |
| `RegisterPage` | Complete customer registration |
| `MyAccountPage` | Confirm authentication and reach logout |
| `SuccessPage` | Confirm successful registration |
| `LogoutPage` | Confirm logout and continue |
| `SearchResultsPage` | Confirm product search results |
| `ProductPage` | Read product details and add items to the basket |
| `CartPage` | Confirm basket contents and totals |
| `AdminLoginPage` | Sign in to the admin portal |
| `AdminCustomersPage` | Search for and open customer records |
| `AdminCustomerEditPage` | Read customer values in the admin edit view |

Custom fixtures in `fixtures/pageFixtures.ts` initialize these objects and pass them into tests. This keeps setup consistent and avoids manually constructing page objects inside specifications.

Example:

```typescript
import { test, expect } from "../../fixtures/pageFixtures";

test("Successful login @master @sanity @web", async ({
  homePage,
  loginPage,
  myAccountPage,
}) => {
  await homePage.navigateTo(process.env.WEB_APP_URL!);
  await homePage.clickMyAccount();
  await homePage.clickLogin();
  await loginPage.login(
    process.env.APP_EMAIL!,
    process.env.APP_PASSWORD!,
  );

  expect(await myAccountPage.isAuthenticated()).toBeTruthy();
});
```

## API Checks

REST specifications use Playwright's `request` fixture and centralized routes from `api/endpoints/routes.ts`.

Common coverage includes:

- Fetch all products
- Fetch one product
- Create, update, and delete products
- Fetch all users or one user
- Create, update, and delete users
- Fetch all carts or one cart
- Authenticate a user
- Validate response shape with JSON Schema
- Execute complete CRUD workflows

The schema files under `api/schemas/` are used by AJV-based validation checks.

### API Specification Coverage

| Specification area | Typical endpoints |
| --- | --- |
| Products | Fetch all, fetch by ID, create, update, delete |
| Users | Fetch all, fetch by ID, create, update, delete |
| Carts | Fetch all, fetch by ID, create, update, delete |
| Authentication | Submit login credentials |
| Schema validation | Validate product, user, and cart response structures |
| CRUD workflows | Run complete create/read/update/delete sequences |

Example:

```typescript
import { test, expect } from "@playwright/test";
import { Routes } from "../../api/endpoints/routes";

test("Get all products @master @sanity @api", async ({ request }) => {
  const response = await request.get(
    `${process.env.API_BASE_URL}${Routes.GET_ALL_PRODUCTS}`,
  );

  expect(response.status()).toBe(200);
  const products = await response.json();
  expect(Array.isArray(products)).toBeTruthy();
  expect(products.length).toBeGreaterThan(0);
});
```

## Database Validation

The database utility uses `mysql2/promise` and environment values to open a connection, execute a parameterized query, and close the connection.

An end-to-end customer workflow can validate the same record across three layers:

1. Register a customer through the browser.
2. Search for the customer in the OpenCart admin portal.
3. Query the MySQL customer table for the same email.
4. Compare the stored first name, last name, and other fields with the submitted values.

Use parameter placeholders and arguments rather than concatenating values into SQL.

```typescript
const rows = await executeQuery(
  "SELECT * FROM oc_customer WHERE email = ?",
  [email],
);

expect(rows.length).toBe(1);
expect(rows[0].firstname).toBe(firstName);
expect(rows[0].lastname).toBe(lastName);
```

## External Test Data

The `DataProvider` utility can load:

- CSV with `readCsv()`
- JSON with `readJson()`
- Excel with `readExcel()`

Files live under `testdata/`. Keep the data format consistent and avoid storing live credentials in shared files.

Random data can be created through `RandomDataUtil`, including:

- First and last names
- Email addresses
- Passwords
- Phone numbers
- Street addresses
- Dates

## Reports

The runner creates reports through the reporters configured in `playwright.config.ts`. The current configuration enables console list output, Playwright HTML, the custom HTML reporter, and Allure Playwright results.

The JUnit reporter is present as a commented example in `playwright.config.ts`. Therefore, `reports/results.xml` is not generated by the current configuration unless the JUnit reporter is enabled.

### Report Outputs

| Output | Location | Details |
| --- | --- | --- |
| Console list | Terminal | Test titles, status, duration, errors, and retry information |
| Playwright HTML | `reports/index.html` | Interactive results, errors, retries, attachments, and artifact links |
| Custom dashboard | `custom-report/index.html` | Redirects to the latest timestamped custom report |
| Custom report history | `custom-report/report_YYYYMMDD_HHMMSS.html` | Timestamped report for each run |
| Custom history page | `custom-report/history.html` | Links to previous timestamped reports |
| Allure results | `allure-results/` | Raw Allure-compatible result files |
| Allure site | `allure-report/` | Generated site after running Allure generate |
| Playwright artifacts | `test-results/` | Failure screenshots, videos, traces, and other Playwright output |
| JUnit XML | `reports/results.xml` | Created only when the commented JUnit reporter is enabled |

The custom reporter writes the current run to a timestamped file such as `custom-report/report_20261229_141500.html`. It also writes `custom-report/index.html` as a redirect to the latest report and maintains `custom-report/history.html`.

The custom report can contain:

- Passed, failed, skipped, timed-out, and total test counts
- Test file and describe-path grouping
- Step-by-step execution details
- Console output captured for test steps
- Failure errors and stack traces
- Failure screenshots
- Video links
- Trace links
- Timeline and chart visualizations
- Links to previous runs

### Local Report Generation

Run tests normally:

```bash
npx playwright test
```

Open the Playwright HTML report:

```bash
start reports/index.html
```

Open the latest custom report:

```bash
start custom-report/index.html
```

Generate and open Allure:

```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

To enable JUnit XML, uncomment the JUnit reporter in `playwright.config.ts`:

```typescript
['junit', { outputFile: 'reports/results.xml' }]
```

Then run tests again. Jenkins and other CI systems can consume `reports/results.xml`.

### Reports by Execution Platform

| Platform | Report behavior |
| --- | --- |
| Local run | Playwright HTML, custom HTML, Allure results, console output, and failure artifacts are written to the repository paths above |
| GitHub Actions | Every run, including failed runs, uploads `reports/`, `custom-report/`, `allure-results/`, and `test-results/` as separate artifacts with 30-day retention |
| Docker Compose | Report and artifact directories are bind-mounted to the host, so files remain in the repository paths after the container exits |
| Jenkins | `post { always }` archives `reports/**`, `custom-report/**`, and `allure-results/**`; publishes JUnit from `reports/results.xml` with empty results allowed; runs the Allure publisher against `allure-results`; and publishes Playwright HTML and custom HTML reports |

GitHub Actions artifact names:

- `playwright-report` → `reports/`
- `custom-report` → `custom-report/`
- `allure-results` → `allure-results/`
- `playwright-test-results` → `test-results/`

Jenkins report names:

- `Playwright HTML Report` → `reports/index.html`
- `Custom Test Report` → `custom-report/*.html`
- Allure publisher → `allure-results`
- JUnit publisher → `reports/results.xml` when the JUnit reporter is enabled

The Jenkins pipeline uses `allowEmptyResults: true` for JUnit. Because JUnit is disabled in the current Playwright configuration, Jenkins may publish an empty JUnit result until the JUnit reporter is enabled.

## CI and Container Execution

The project can run tests through three execution paths:

| Platform | Trigger or command | Browser / suite selection | Outputs |
| --- | --- | --- | --- |
| GitHub Actions | Push to `master`, pull request to `master`, or manual dispatch | Manual dispatch chooses suite, browser, and mode; push/PR defaults to `test:e2e`, Chromium, headless | HTML report, custom report, Allure results, and Playwright test results uploaded as artifacts |
| Docker Compose | `docker compose run --rm playwright-tests <suite>` | Suite argument and extra Playwright arguments | Reports and artifacts mounted to the host |
| Jenkins | Jenkins build with the pipeline parameters | Test suite, browser, and headless/headed mode | Archived reports, JUnit, Allure, published HTML reports, and automatic email notification |

### GitHub Actions

The workflow at `.github/workflows/playwright.yml` runs on a Windows GitHub-hosted runner.

- Pushes to `master` start the workflow.
- Pull requests targeting `master` start the workflow.
- Manual dispatch allows selection of:
  - `test:master`
  - `test:sanity`
  - `test:regression`
  - `test:e2e`
  - `test:api`
  - `test:web`
  - `test:datadriven`
  - Chromium, Firefox, or WebKit
  - Headless or headed mode
- Push and pull-request runs use `test:e2e`, Chromium, and headless mode by default.
- The workflow installs Node.js, dependencies, and Playwright browser binaries.
- It creates `.env` from `.env.example` or `.env_example`.
- For `test:e2e` and `test:master`, it first runs the database/admin/customer E2E specification, then runs the remaining selected tag tests while excluding that specification.
- The workflow uploads reports and test results with `actions/upload-artifact@v4`, even when tests fail.

To start a manual GitHub Actions run:

1. Open the repository on GitHub.
2. Select **Actions**.
3. Select **Playwright Tests**.
4. Choose **Run workflow**.
5. Select the suite, browser, and mode.
6. Start the workflow.

### Docker

The repository contains a Dockerfile and Docker Compose configuration. A container run can provide a consistent browser and Node environment.

Build the image:

```bash
docker compose build
```

Run the default test command:

```bash
docker compose run --rm playwright-tests
```

Run a named suite when the entrypoint supports it:

```bash
docker compose run --rm playwright-tests sanity
docker compose run --rm playwright-tests regression
docker compose run --rm playwright-tests web
docker compose run --rm playwright-tests api
docker compose run --rm playwright-tests master
docker compose run --rm playwright-tests e2e
docker compose run --rm playwright-tests datadriven
```

Pass extra Playwright arguments after the suite:

```bash
docker compose run --rm playwright-tests web --headed --workers 2
```

Docker Compose uses the `Dockerfile` and `docker-entrypoint.sh`:

- `all` runs all tests.
- `sanity`, `regression`, `web`, `api`, `master`, `e2e`, and `datadriven` map to the matching npm script.
- Extra arguments after the suite are forwarded to Playwright.
- CI mode is enabled inside the container.
- The host MySQL address is mapped through `host.docker.internal`.
- Reports and artifacts are mounted back to the host.

### Jenkins

The repository includes a Windows declarative pipeline in `Jenkinsfile`.

- The pipeline runs on any available Jenkins agent, but its commands use Windows PowerShell.
- It checks out the repository.
- It installs dependencies with `npm ci`.
- It installs Playwright browsers and system dependencies.
- It copies `.env.example` to `.env` when `.env` is missing.
- The build parameters select:
  - Test suite
  - Browser: Chromium, Firefox, or WebKit
  - Mode: headless or headed
- In `post { always }`, it archives reports and artifacts, publishes JUnit results, generates Allure results, and publishes HTML reports.
- It sends an automatic email notification for every build result.
- Email Extension is attempted first; the built-in `mail` step is used as a fallback.
- SMTP/plugin failures are written to the Jenkins console and build description.
- The recipient and sender addresses are automatic environment values in the pipeline, so they do not need to be entered when a build is triggered.

Jenkins SMTP must be configured with a valid sender account. Gmail may require an app password when 2-factor authentication is enabled.

## Coding Practices

- Keep page selectors inside page object classes.
- Keep test files focused on scenario flow and assertions.
- Use fixtures for page object injection.
- Add tags to every test.
- Use clear test titles and `test.step()` for multi-step journeys.
- Use parameterized SQL.
- Keep secrets in `.env` or CI secret stores.
- Add JSDoc to public utility methods.
- Run the narrowest relevant test command during development.
- Run the complete configured suite before a release.

## Troubleshooting

### Browser Missing

```bash
npx playwright install
```

### Browser System Dependencies Missing

```bash
npx playwright install --with-deps
```

### Environment Values Not Loaded

Confirm `.env` exists in the repository root and that the variable names match the code.

### Tests Run the Wrong Selection

Check `grep` in `playwright.config.ts`, the npm script, and the `--grep` argument. The current config defaults to `@master`.

### Database Connection Fails

Verify the host, port, database name, account, password, and that MySQL accepts the current connection method.

### Report Not Created

Confirm the reporter is enabled in `playwright.config.ts` and inspect the runner output for reporter errors.

### Test Is Slow or Times Out

Check the global timeout, page-specific waits, network availability, application response time, and whether the test is waiting on a selector that never appears.

### Parallel Test Has Shared-State Problems

Use unique test data, isolate database records, and avoid shared account or cart state between concurrently running specifications.


## Author

Gogulamudi Kalyan Kumar
