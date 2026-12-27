# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\opencart-ui-admin-mysql-customer.spec.ts >> Registered customer is consistent across storefront, admin, and MySQL @master @e2e @web @db
- Location: tests\web\opencart-ui-admin-mysql-customer.spec.ts:8:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('input[name="username"]')

```

# Page snapshot

```yaml
- generic [active] [ref=f3e1]:
  - link "Skip to content" [ref=f3e2] [cursor=pointer]:
    - /url: "#content"
  - generic [ref=f3e3]:
    - banner
    - generic [ref=f3e8]:
      - heading "This page doesn't seem to exist." [level=1] [ref=f3e10]
      - generic [ref=f3e11]:
        - heading "It looks like the link pointing here was faulty. Maybe try searching?" [level=3] [ref=f3e12]
        - search [ref=f3e15]:
          - generic [ref=f3e16]:
            - generic [ref=f3e17]: "Search for:"
            - 'searchbox "Search for: Search Submit" [ref=f3e18]'
            - button "Search Submit" [ref=f3e19] [cursor=pointer]
          - button "Search" [ref=f3e24] [cursor=pointer]
    - contentinfo [ref=f3e25]:
      - paragraph [ref=f3e32]:
        - text: Copyright © 2026 Tutorialsninja | Powered by
        - link "Astra WordPress Theme" [ref=f3e33] [cursor=pointer]:
          - /url: https://wpastra.com/
```

# Test source

```ts
  1  | import { Page, Locator } from '@playwright/test';
  2  | 
  3  | export class AdminCustomerPage {
  4  |     private readonly page: Page;
  5  |     private readonly usernameInput: Locator;
  6  |     private readonly passwordInput: Locator;
  7  |     private readonly loginButton: Locator;
  8  |     private readonly customersMenu: Locator;
  9  |     private readonly emailFilter: Locator;
  10 |     private readonly filterButton: Locator;
  11 |     private readonly customerRows: Locator;
  12 | 
  13 |     constructor(page: Page) {
  14 |         this.page = page;
  15 |         // OpenCart admin uses name attributes, not IDs for login form
  16 |         this.usernameInput = page.locator('input[name="username"]');
  17 |         this.passwordInput = page.locator('input[name="password"]');
  18 |         this.loginButton = page.locator('button[type="submit"]');
  19 |         this.customersMenu = page.locator('#menu-customer > a');
  20 |         this.emailFilter = page.locator('#input-email');
  21 |         this.filterButton = page.locator('#button-filter');
  22 |         this.customerRows = page.locator('#content table tbody tr');
  23 |     }
  24 | 
  25 |     async goto(url: string): Promise<void> {
  26 |         await this.page.goto(url);
  27 |     }
  28 | 
  29 |     async login(username: string, password: string): Promise<void> {
> 30 |         await this.usernameInput.fill(username);
     |                                  ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  31 |         await this.passwordInput.fill(password);
  32 |         await this.loginButton.click();
  33 |     }
  34 | 
  35 |     async openCustomerList(): Promise<void> {
  36 |         await this.customersMenu.click();
  37 |         await this.page.locator('#menu-customer li a[href*="customer/customer"]').first().click();
  38 |     }
  39 | 
  40 |     async findCustomerByEmail(email: string): Promise<void> {
  41 |         await this.emailFilter.fill(email);
  42 |         await this.filterButton.click();
  43 |     }
  44 | 
  45 |     async openFirstCustomerEditPage(): Promise<string[]> {
  46 |         await this.customerRows.first().waitFor({ state: 'visible' });
  47 |         const editLink = this.customerRows.first().locator('a[href*="customer/customer/edit"]').first();
  48 |         const href = await editLink.getAttribute('href');
  49 |         await editLink.click();
  50 |         return href ? [href] : [];
  51 |     }
  52 | 
  53 |     async getCustomerDetails(): Promise<{ firstName: string; lastName: string; email: string; status: string }> {
  54 |         return {
  55 |             firstName: await this.page.locator('#input-firstname').inputValue(),
  56 |             lastName: await this.page.locator('#input-lastname').inputValue(),
  57 |             email: await this.page.locator('#input-email').inputValue(),
  58 |             status: await this.page.locator('#input-status').inputValue(),
  59 |         };
  60 |     }
  61 | }
  62 | 
```