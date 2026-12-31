<div align="center">

# 🎭 Playwright + TypeScript Hybrid Automation Framework (AI Playwright CLI)

**A full-stack, AI-assisted test automation framework built with Playwright, TypeScript, and `@playwright/cli` for end-to-end validation of OpenCart UI, REST APIs, and MySQL persistence.**

[![Playwright](https://img.shields.io/badge/Playwright-1.66.1-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![AI CLI](https://img.shields.io/badge/AI%20Tooling-@playwright%2Fcli-6E40C9?style=for-the-badge)](https://playwright.dev/docs/getting-started-cli)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions%20%7C%20Jenkins-D24939?style=for-the-badge&logo=jenkins&logoColor=white)](https://www.jenkins.io/)

[Overview](#-overview) • [Architecture](#-framework-architecture) • [Repository Layout](#-repository-layout) • [AI Playwright CLI](#-configuring-ai-playwright-cli) • [Running Tests](#-running-tests) • [Reporting](#-reporting--artifacts) • [CI/CD](#-cicd--container-execution) • [Author](#-author)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [What This Project Covers](#-what-this-project-covers)
- [Key Capabilities](#-key-capabilities)
- [Framework Architecture](#-framework-architecture)
- [Repository Layout](#-repository-layout)
- [Technology Stack](#-technology-stack)
- [Prerequisites & Setup](#-prerequisites--setup)
- [Configuring AI Playwright CLI](#-configuring-ai-playwright-cli)
- [Environment Configuration](#-environment-configuration)
- [Test Selection & Execution](#-test-selection--execution)
- [Runner Configuration](#-runner-configuration)
- [Page Object Model & Fixtures](#-page-object-model--fixtures)
- [API & Database Validation](#-api--database-validation)
- [External & Synthetic Test Data](#-external--synthetic-test-data)
- [Reporting & Artifacts](#-reporting--artifacts)
- [CI/CD & Container Execution](#-cicd--container-execution)
- [Coding Standards](#-coding-standards)
- [Troubleshooting](#-troubleshooting)
- [Author](#-author)

---

## 📖 Overview

This repository provides a production-grade **TypeScript hybrid test automation framework** designed to validate an **OpenCart** e-commerce platform across three layers—**Browser UI**, **REST API**, and **MySQL Database**—within a unified workflow.

Engineered for both local development and repeatable CI/CD pipelines, the framework combines modular Page Objects, custom type-safe fixtures, `@playwright/cli` agentic browser exploration, schema validation, accessibility auditing, multi-format reporting, and containerized execution.

---

## 🎯 What This Project Covers

| Layer | Core Tools | Validation Scope |
| :--- | :--- | :--- |
| **Browser UI** | Playwright, TypeScript, POM | Customer registration, login/logout, product search, product details, shopping cart flows, and admin customer verification |
| **REST API** | Playwright `request` fixture, AJV, FakeStoreAPI | Product, user, and cart CRUD operations, authentication flows, and JSON Schema contract validation |
| **Database** | `mysql2/promise` | Direct MySQL persistence checks verifying customer records created via UI journeys |
| **Reporting** | Playwright HTML, Allure, Custom Dashboard, JUnit | Pass/fail metrics, step breakdowns, failure screenshots, videos, traces, charts, and historical run logs |
| **Delivery & CI/CD** | GitHub Actions, Docker Compose, Jenkins | Automated PR/push pipelines, isolated container runs, and Windows Jenkins builds with email alerts |

---

## ✨ Key Capabilities

### Architecture & Design
- **Page Object Model (POM):** Encapsulates selectors, page actions, and state queries inside dedicated page classes.
- **Type-Safe Custom Fixtures:** Injects pre-initialized page objects directly into tests via `fixtures/pageFixtures.ts`.
- **Cross-Layer E2E Validation:** Combines UI actions, admin portal verification, API calls, and MySQL queries in cohesive test flows.

### Data, Contracts & Quality Gates
- **Tag-Based Test Filtering:** Supports granular execution via `@master`, `@sanity`, `@regression`, `@web`, `@api`, `@e2e`, and `@datadriven`.
- **Multi-Format Data-Driven Testing:** Reads external datasets from **CSV**, **JSON**, and **Excel (`.xlsx`)** files.
- **Synthetic Data Generation:** Uses **Faker.js** and **Luxon** for dynamic names, emails, addresses, passwords, and date values.
- **Schema & Accessibility Checks:** Enforces API response contracts with **AJV** and runs WCAG accessibility audits with **axe-core**.

### Execution, Reporting & Delivery
- **Parallelism & Failure Diagnostics:** Supports concurrent workers, CI retries, failure-only screenshots/videos, and first-retry traces.
- **Multi-Reporter Output:** Generates console list output, Playwright HTML, Allure results, JUnit XML, and a timestamped custom HTML dashboard.
- **Turnkey CI/CD & Containers:** Ships ready-to-run configurations for **Docker Compose**, **GitHub Actions**, and **Windows Jenkins** pipelines.

---

## 🏗 Framework Architecture

### Execution Pipeline

```mermaid
flowchart LR
    A[Playwright Runner] --> B[Config & .env Loader]
    B --> C[Tag Filter / Grep]
    C --> D[Web, API, or DB Spec]
    D --> E[Custom Fixtures & POM]
    E --> F[OpenCart / API / MySQL]
    F --> G[Assertions & Failure Artifacts]
    G --> H[HTML, Allure, JUnit & Custom Reports]
```

The runner loads `playwright.config.ts`, applies tag filters, initializes custom fixtures, and executes browser, API, or database actions against the target environment. On failure, screenshots, videos, and traces are captured automatically before the reporter layer writes final outputs.

### Runtime Interaction Sequence

```mermaid
sequenceDiagram
    participant User
    participant Runner
    participant Fixture
    participant PageObject
    participant Application
    participant Reporter

    User->>Runner: Trigger Playwright test
    Runner->>Runner: Load config & environment variables
    Runner->>Runner: Filter specs by tag (@master, @sanity, etc.)
    Runner->>Fixture: Initialize test context
    Fixture->>PageObject: Instantiate Page Objects
    PageObject->>Application: Navigate & perform user actions
    Application-->>PageObject: Return DOM state / API response
    PageObject-->>Fixture: Return state for assertions
    Fixture-->>Runner: Record pass/fail & failure artifacts
    Runner->>Reporter: Generate HTML, Allure, JUnit & custom reports
    Reporter-->>User: Output summary & report links
```

---

## 📂 Repository Layout

```text
.
├── api/
│   ├── endpoints/              # Centralized REST endpoint constants
│   └── schemas/                # AJV JSON Schema definitions
├── fixtures/                   # Custom Playwright fixtures (pageFixtures.ts)
├── pages/                      # Page Object Model classes
├── tests/
│   ├── api/                    # REST API & schema validation specs
│   ├── db/                     # MySQL & cross-layer E2E specs
│   └── web/                    # Browser UI specs
├── testdata/                   # CSV, JSON, and Excel test datasets
├── utils/                      # Data readers, Faker helpers, DB client, custom reporter
├── docs/                       # Supplementary framework guides
├── prompts/                    # Structured requirement prompts for AI test generation
├── reports/                    # Playwright HTML & JUnit XML outputs
├── allure-results/             # Raw Allure execution results
├── custom-report/              # Timestamped custom HTML dashboard & run history
├── test-results/               # Failure screenshots, videos, and traces
├── playwright.config.ts        # Playwright runner, projects & reporter configuration
├── tsconfig.json               # TypeScript compiler configuration
├── package.json                # Dependencies and npm test scripts
├── Dockerfile                  # Container image definition
├── docker-compose.yml          # Containerized test execution setup
├── Jenkinsfile                 # Windows declarative CI/CD pipeline
├── .github/
│   └── workflows/
│       └── playwright.yml      # GitHub Actions CI workflow
└── env_setup.bat               # Windows environment bootstrap helper
```

---

## 🛠 Technology Stack

| Category | Tool / Package | Details |
| :--- | :--- | :--- |
| **Test Framework** | Playwright Test (`1.66.1`) | Browser automation, fixtures, assertions, API client, and HTML reporting |
| **Language & Runtime** | TypeScript / Node.js (`20+`) | Strongly typed test suites, page objects, and utilities |
| **Test Data** | Faker.js, Luxon, `csv-parse`, `xlsx` | Dynamic synthetic data, date/time handling, and CSV/Excel parsing |
| **Validation & Audits** | AJV, `@axe-core/playwright` | JSON Schema contract validation and automated accessibility checks |
| **Database** | `mysql2` | Promise-based parameterized MySQL queries |
| **Configuration** | `dotenv` | Environment variable management via `.env` |
| **Reporting** | Allure Playwright, Custom Reporter | Interactive Allure dashboards, JUnit XML, and custom run history |
| **Containers & CI** | Docker Compose, GitHub Actions, Jenkins | Cross-platform CI/CD orchestration and isolated container runs |

> **Version Note:** This repository's `package.json` uses **Playwright Test `1.66.1`**.

---

## 🚀 Prerequisites & Setup

### Prerequisites

- **Node.js** `20` or newer and **npm** `9` or newer
- **Git**
- **Playwright Browser Binaries** (Chromium, Firefox, WebKit)
- **Docker Desktop** *(optional — for containerized test runs)*
- **Java 11+** *(optional — only required if generating Allure reports locally via CLI)*

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd Playwright_OpenCart_AI
   ```

2. **Install npm dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browser binaries:**
   ```bash
   npx playwright install --with-deps
   ```
   *(On workstations where OS dependencies are already present, `npx playwright install` is sufficient.)*

4. **Create your local `.env` file:**
   ```bash
   # Windows
   copy .env.example .env

   # macOS / Linux
   cp .env.example .env
   ```
   Update `.env` with your target OpenCart URL, API base URL, database credentials, and admin login details.

---

## 🤖 Configuring AI Playwright CLI

This framework integrates **`@playwright/cli`** for AI-assisted live browser exploration, accessibility-tree snapshotting, locator verification, and token-efficient Playwright TypeScript test generation.

### 1. Install the Playwright CLI Globally

```bash
npm install -g @playwright/cli@latest
```

### 2. Initialize the CLI Runtime & Agent Skills

```bash
playwright-cli install
playwright-cli install --skills
```

- `playwright-cli install` prepares the CLI runtime and browser dependencies.
- `playwright-cli install --skills` installs or updates the structured skill guides for supported AI coding agents. The repository already includes a workspace skill folder at `.claude/skills/playwright-cli/`.

### 3. Verify Installation

```bash
playwright-cli --version
```

### 4. Configure AI Agent Project Context

The AI-assisted generation workflow relies on two context files:

| Input | File Path | Responsibility |
| :--- | :--- | :--- |
| **Framework Architecture Guide** | `playwright-mcp-context.md` | Defines folder conventions, fixture patterns, POM rules, tagging, and coding standards |
| **Feature / Test Requirements** | `prompt.md` or `prompts/*.md` | Specifies the target OpenCart UI, API, or database scenarios to automate |

**Recommended AI Agent Workflow:**

1. Open the repository root in your AI coding tool.
2. Instruct the agent to read `playwright-mcp-context.md` and the target requirement file (e.g., `prompts/opencart_web_test_prompts.md`).
3. Have the agent use `playwright-cli` to inspect live pages and verify locators against the actual DOM.
4. Require the agent to reuse existing Page Objects, fixtures, routes, schemas, and utilities before creating new files.
5. Run the narrowest relevant Playwright spec to verify tests pass before committing.

```text
Read playwright-mcp-context.md and prompts/opencart_web_test_prompts.md.
Use playwright-cli to inspect the live application and verify locators.
Reuse existing framework components.
Generate or update only the required Playwright + TypeScript tests.
Run the narrowest relevant Playwright test after the changes.
```

### 5. Live Browser Inspection & Named Sessions

Run standalone inspection commands or isolate browser state using a named session (`-s=opencart`):

```bash
# Open a named session pointing to your OpenCart instance
playwright-cli -s=opencart open [https://example.test/store/](https://example.test/store/)

# Capture an accessibility-style snapshot with element references
playwright-cli -s=opencart snapshot

# Navigate directly to the login route
playwright-cli -s=opencart goto [https://example.test/store/index.php?route=account/login](https://example.test/store/index.php?route=account/login)

# Close the session when finished
playwright-cli -s=opencart close
```

Run `playwright-cli --help` to inspect additional commands (`click`, `fill`, `select`, `press`, `screenshot`, `console`, `network`, and `tracing-start`).

### 6. AI CLI Safety Guardrails

- **Never store secrets in prompts:** Keep real passwords, API keys, DB credentials, and tokens strictly inside `.env` or CI secret stores.
- **Verify every locator:** Validate AI-suggested locators against live `playwright-cli snapshot` output; never accept guessed selectors.
- **Prevent hallucinated flows:** Require the agent to ask for missing test data or routes rather than inventing application behavior.
- **Gate with Playwright Test:** Always execute generated specs with `npx playwright test` prior to committing.

---

## 🔐 Environment Configuration

The framework reads runtime settings from `.env` via `dotenv`:

```env
APP_ENV=qa

# Web Application (OpenCart Storefront)
WEB_APP_URL=[https://example.test/store/](https://example.test/store/)
APP_EMAIL=qa@example.test
APP_PASSWORD=change-me

# Sample Order / Product Data
PRODUCT_NAME=Example Product
PRODUCT_QUANTITY=1
TOTAL_PRICE=$0.00

# REST API Configuration
API_BASE_URL=[https://api.example.test](https://api.example.test)
USERNAME=api-user
PASSWORD=change-me
USER_ID=1
PRODUCT_ID=1
CART_ID=1
LIMIT=3
START_DATE=2024-01-01
END_DATE=2024-12-31

# MySQL Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=change-me
DB_NAME=opencart

# OpenCart Admin Portal
ADMIN_URL=http://localhost/store/admin/index.php
ADMIN_USERNAME=admin
ADMIN_PASSWORD=change-me
```

> **Security Reminder:** Keep `.env` untracked in Git and inject secrets via GitHub Actions Secrets or Jenkins Credentials in CI.

---

## ▶ Test Selection & Execution

### Tagging Strategy

Tags are embedded directly in test titles and filtered via Playwright's `--grep` flag:

```typescript
test("Valid login @master @sanity @regression @web", async ({ ... }) => {
  // Browser journey
});

test("Read all products @master @sanity @api", async ({ request }) => {
  // REST API request
});

test("Register customer and verify UI, admin, and MySQL @master @e2e @db", async ({ ... }) => {
  // Cross-layer E2E workflow
});
```

### Preconfigured `npm` Scripts

| Script | Description |
| :--- | :--- |
| `npm run test:master` | Execute tests tagged `@master` |
| `npm run test:sanity` | Execute tests tagged `@sanity` |
| `npm run test:regression` | Execute tests tagged `@regression` |
| `npm run test:web` | Execute browser UI tests tagged `@web` |
| `npm run test:api` | Execute REST API tests tagged `@api` |
| `npm run test:e2e` | Execute end-to-end tests tagged `@e2e` |
| `npm run test:datadriven` | Execute data-driven tests tagged `@datadriven` |
| `npm run test:master:headed` | Run the `@sanity` selector in a visible browser window |
| `npm run test:sanity:debug` | Launch Playwright Inspector for `@sanity` tests |

> **Default Filter:** `playwright.config.ts` sets `grep: /@master/`, so running `npx playwright test` executes `@master` tests unless overridden.

### CLI Execution Examples

```bash
# Run default configured suite (@master)
npx playwright test

# Run a single specification file
npx playwright test tests/web/valid-login.spec.ts

# Run on a specific browser project
npx playwright test --project=chromium

# Custom tag filtering
npx playwright test --grep "@sanity"
npx playwright test --grep "@api|@web"

# Run in CI mode (headless, retries enabled)
# Windows CMD / PowerShell:
set CI=true && npx playwright test
# macOS / Linux:
CI=true npx playwright test
```

---

## ⚙ Runner Configuration

`playwright.config.ts` configures the execution lifecycle as follows:

- **Test Directory:** `./tests`
- **Parallelism & Workers:** `fullyParallel: true` with `1` worker by default
- **Retries:** `2` automatic retries when `CI` is set
- **Default Grep:** `/@master/`
- **Browser Projects:** `chromium` active by default (`firefox` and `webkit` included as commented templates)
- **Execution Mode:** Headless in CI; headed locally
- **Failure Diagnostics:** Traces recorded on first retry; screenshots and videos retained only on failure
- **Reporters:** Console list, Playwright HTML, Custom HTML reporter, and Allure Playwright (`junit` included as a commented option)

---

## 🧩 Page Object Model & Fixtures

Each page object in `pages/` encapsulates element locators, user interactions, and page-state assertions, initialized automatically through `fixtures/pageFixtures.ts`.

| Page Object | Responsibility |
| :--- | :--- |
| `HomePage` | Storefront navigation, product search, and account menu actions |
| `LoginPage` | Credential submission and authentication error handling |
| `RegisterPage` | Customer registration form submission |
| `MyAccountPage` | Authenticated account verification and logout navigation |
| `SuccessPage` | Registration confirmation verification |
| `LogoutPage` | Logout confirmation and continuation flow |
| `SearchResultsPage` | Search result listing and product selection |
| `ProductPage` | Product metadata checks and add-to-cart actions |
| `CartPage` | Cart line items, quantities, and total verification |
| `AdminLoginPage` | OpenCart admin portal authentication |
| `AdminCustomersPage` | Admin customer search and record lookup |
| `AdminCustomerEditPage` | Customer profile field verification in the admin panel |

### Fixture Usage Example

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

---

## 🔌 API & Database Validation

### REST API Testing & Schema Validation

API specs in `tests/api/` leverage Playwright's `request` fixture, centralized route definitions (`api/endpoints/routes.ts`), and **AJV** JSON Schema validation (`api/schemas/`).

| Domain | Endpoints & Coverage |
| :--- | :--- |
| **Products** | Fetch all, fetch by ID, create, update, and delete products |
| **Users** | Fetch all, fetch by ID, create, update, and delete users |
| **Carts** | Fetch all, fetch by ID, create, update, and delete carts |
| **Authentication** | Credential submission and token/status validation |
| **Contract Schemas** | AJV validation of product, user, and cart JSON payloads |
| **CRUD Workflows** | Chained create → read → update → delete end-to-end API flows |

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

### MySQL Database Validation

Cross-layer specs in `tests/db/` use `mysql2/promise` with parameterized queries to verify that storefront registrations persist accurately in OpenCart's `oc_customer` table:

```typescript
const rows = await executeQuery(
  "SELECT * FROM oc_customer WHERE email = ?",
  [email],
);

expect(rows.length).toBe(1);
expect(rows[0].firstname).toBe(firstName);
expect(rows[0].lastname).toBe(lastName);
```

---

## 📊 External & Synthetic Test Data

- **File-Based Readers (`DataProvider`):** Supports `readCsv()`, `readJson()`, and `readExcel()` loading datasets from `testdata/`.
- **Random Data Generator (`RandomDataUtil`):** Generates unique first/last names, email addresses, passwords, phone numbers, street addresses, and formatted dates to keep parallel runs isolated.

---

## 📈 Reporting & Artifacts

### Generated Report Outputs

| Report / Artifact | Path | Description |
| :--- | :--- | :--- |
| **Console List** | Terminal `stdout` | Live test titles, durations, retries, and error summaries |
| **Playwright HTML** | `reports/index.html` | Interactive report with steps, retries, screenshots, videos, and trace viewer links |
| **Custom Dashboard** | `custom-report/index.html` | Auto-redirects to the latest timestamped run report |
| **Custom Run Snapshot** | `custom-report/report_YYYYMMDD_HHMMSS.html` | Standalone HTML dashboard with charts, timelines, console logs, and failure media |
| **Custom Run History** | `custom-report/history.html` | Index linking all historical timestamped test runs |
| **Allure Results** | `allure-results/` | Raw Allure JSON/attachment results |
| **Allure Site** | `allure-report/` | Generated static Allure web report |
| **Failure Artifacts** | `test-results/` | Raw failure screenshots, `.webm` videos, and `.zip` traces |
| **JUnit XML** | `reports/results.xml` | Generated when the JUnit reporter is uncommented in `playwright.config.ts` |

### Viewing Reports Locally

```bash
# Open Playwright HTML report
npx playwright show-report reports
# Or on Windows:
start reports/index.html

# Open the latest Custom HTML Dashboard (Windows)
start custom-report/index.html

# Generate and open Allure Report
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

To enable JUnit XML generation for Jenkins or other CI parsers, uncomment the JUnit entry in `playwright.config.ts`:

```typescript
['junit', { outputFile: 'reports/results.xml' }]
```

### Reporting Behavior Across Platforms

| Platform | Reporting & Artifact Handling |
| :--- | :--- |
| **Local Execution** | Writes Playwright HTML, custom HTML dashboard, Allure results, and failure artifacts directly to local folders |
| **GitHub Actions** | Uploads `playwright-report` (`reports/`), `custom-report` (`custom-report/`), `allure-results` (`allure-results/`), and `playwright-test-results` (`test-results/`) on every run (`30-day` retention) |
| **Docker Compose** | Bind-mounts report and artifact directories so all outputs persist on the host after container exit |
| **Jenkins Pipeline** | `post { always }` archives `reports/**`, `custom-report/**`, and `allure-results/**`; publishes Playwright HTML, Custom Report, Allure, and JUnit (`allowEmptyResults: true`) |

---

## 🔄 CI/CD & Container Execution

| Platform | Trigger / Entrypoint | Selection Controls | Outputs |
| :--- | :--- | :--- | :--- |
| **GitHub Actions** | Push/PR to `master` or manual `workflow_dispatch` | Manual dispatch selects suite, browser (`chromium`/`firefox`/`webkit`), and mode; push/PR runs `test:e2e` on Chromium headless | Uploaded artifacts (`30-day` retention) |
| **Docker Compose** | `docker compose run --rm playwright-tests <suite>` | Suite name + forwarded Playwright CLI flags | Host-mounted HTML, Allure, and trace artifacts |
| **Jenkins** | Windows declarative `Jenkinsfile` | Build parameters for suite, browser, and headless/headed mode | Archived artifacts, Allure, HTML reports, JUnit, and email notifications |

### GitHub Actions (`.github/workflows/playwright.yml`)

- Runs on a Windows GitHub-hosted runner on pushes/PRs to `master` or manual dispatch.
- Provisions `.env` from `.env.example` (or `.env_example`), installs dependencies, and installs Playwright browsers.
- For `test:e2e` and `test:master`, runs the database/admin/customer E2E suite first, followed by the remaining tagged specs.
- Uploads all report directories via `actions/upload-artifact@v4` even when tests fail.

### Docker & Docker Compose

```bash
# Build the test runner image
docker compose build

# Run the default suite
docker compose run --rm playwright-tests

# Run a specific suite (all, sanity, regression, web, api, master, e2e, datadriven)
docker compose run --rm playwright-tests sanity
docker compose run --rm playwright-tests api

# Forward extra Playwright CLI options
docker compose run --rm playwright-tests web --headed --workers 2
```

The container entrypoint enables `CI=true`, maps the host MySQL database via `host.docker.internal`, and mounts report directories back to the host filesystem.

### Jenkins (`Jenkinsfile`)

- Executes on Windows agents using PowerShell steps (`npm ci`, `npx playwright install --with-deps`, and automatic `.env` initialization).
- Exposes parameterized choices for **Test Suite**, **Browser** (`Chromium`, `Firefox`, `WebKit`), and **Mode** (`headless` / `headed`).
- Publishes HTML, Allure, and JUnit reports in `post { always }` and dispatches build status emails via **Email Extension** (with built-in `mail` fallback). *(Ensure Jenkins SMTP is configured; Gmail accounts with 2FA require an App Password.)*

---

## 📐 Coding Standards

- **Strict POM Separation:** Keep all locators and low-level DOM interactions inside `pages/`; keep `tests/` focused on user journeys and assertions.
- **Fixture Injection:** Always inject Page Objects via `fixtures/pageFixtures.ts` rather than instantiating them manually inside specs.
- **Mandatory Tagging:** Tag every `test()` block with relevant suite identifiers (`@master`, `@sanity`, `@regression`, `@web`, `@api`, `@e2e`, `@datadriven`).
- **Readable Reporting Steps:** Group multi-step business journeys inside `test.step()` blocks with clear titles.
- **Parameterized SQL Only:** Never concatenate raw variables into SQL strings; always use `?` placeholders with `mysql2`.
- **Zero Committed Secrets:** Store all credentials in `.env` locally and encrypted secret stores in CI.
- **Documented Utilities:** Maintain JSDoc comments on shared helper functions in `utils/`.
- **Incremental Verification:** Run the narrowest affected spec during development and the full suite before merging.

---

## 🔧 Troubleshooting

| Issue | Resolution |
| :--- | :--- |
| **Browser executable missing** | Run `npx playwright install` to download browser binaries |
| **Missing OS browser dependencies** | Run `npx playwright install --with-deps` |
| **`.env` variables undefined** | Verify `.env` exists in the repository root and keys match `.env.example` |
| **Unexpected test subset runs** | Check `grep: /@master/` in `playwright.config.ts`, `package.json` scripts, and CLI `--grep` flags |
| **MySQL connection failure** | Verify `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and that MySQL accepts connections (use `host.docker.internal` in Docker) |
| **Report file not generated** | Confirm the reporter is uncommented in `playwright.config.ts` and inspect console logs for reporter errors |
| **Slow or timing-out tests** | Check network latency to `WEB_APP_URL`, action/test timeouts in `playwright.config.ts`, and target selector visibility |
| **Parallel test state collisions** | Use `RandomDataUtil` for unique emails/usernames and avoid sharing mutable accounts across concurrent specs |

---

## 👨‍💻 Author

**Gogulamudi Kalyan Kumar**  
*QA Tech Lead & Test Automation Engineer*

- **GitHub:** [@kalyan-gogulamudi](https://github.com/kalyan-gogulamudi)
