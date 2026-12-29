# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web/opencart-ui-admin-mysql-customer.spec.ts >> Registered customer is consistent across storefront, admin, and MySQL @master @e2e @web @db
- Location: tests/web/opencart-ui-admin-mysql-customer.spec.ts:9:1

# Error details

```
Error: OpenCart admin login form was not found. Tried: https://tutorialsninja.com/upload/admin/index.php, https://tutorialsninja.com/opencart/upload/admin/index.php, https://tutorialsninja.com/admin/index.php
```

# Page snapshot

```yaml
- generic [ref=f5e1]:
  - heading "Log In" [level=1] [ref=f5e2]
  - generic [ref=f5e3]:
    - link "Powered by WordPress" [ref=f5e4] [cursor=pointer]:
      - /url: https://wordpress.org/
    - generic [ref=f5e5]:
      - paragraph [ref=f5e6]:
        - generic [ref=f5e7]: Username or Email Address
        - textbox "Username or Email Address" [active] [required] [ref=f5e8]
      - generic [ref=f5e9]:
        - generic [ref=f5e10]: Password
        - generic [ref=f5e11]:
          - textbox "Password" [required] [ref=f5e12]
          - button "Show password" [ref=f5e13] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e14]: 
      - paragraph [ref=f5e15]:
        - checkbox "Remember Me" [ref=f5e16] [cursor=pointer]
        - generic [ref=f5e17]: Remember Me
        - generic [ref=f5e18]:
          - button "Help" [ref=f5e19] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e20]: 
          - text: 
      - paragraph:
        - button "Log In" [ref=f5e21] [cursor=pointer]
    - paragraph [ref=f5e22]:
      - link "Lost your password?" [ref=f5e23] [cursor=pointer]:
        - /url: /wp-login.php?action=lostpassword
    - paragraph [ref=f5e24]:
      - link "← Go to Tutorialsninja" [ref=f5e25] [cursor=pointer]:
        - /url: /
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
  26 |         const candidates = [url];
  27 |         try {
  28 |             const configured = new URL(url);
  29 |             candidates.push(
  30 |                 new URL('/opencart/upload/admin/index.php', configured.origin).toString(),
  31 |                 new URL('/upload/admin/index.php', configured.origin).toString(),
  32 |                 new URL('/admin/index.php', configured.origin).toString(),
  33 |             );
  34 |         } catch {
  35 |             // The configured URL itself is already the only candidate.
  36 |         }
  37 | 
  38 |         const uniqueCandidates = [...new Set(candidates)];
  39 |         for (const candidate of uniqueCandidates) {
  40 |             await this.page.goto(candidate, { waitUntil: 'domcontentloaded', timeout: 30_000 });
  41 |             if (await this.usernameInput.isVisible().catch(() => false)) {
  42 |                 return;
  43 |             }
  44 |         }
  45 | 
> 46 |         throw new Error(`OpenCart admin login form was not found. Tried: ${uniqueCandidates.join(', ')}`);
     |               ^ Error: OpenCart admin login form was not found. Tried: https://tutorialsninja.com/upload/admin/index.php, https://tutorialsninja.com/opencart/upload/admin/index.php, https://tutorialsninja.com/admin/index.php
  47 |     }
  48 | 
  49 |     async login(username: string, password: string): Promise<void> {
  50 |         await this.usernameInput.fill(username);
  51 |         await this.passwordInput.fill(password);
  52 |         await this.loginButton.click();
  53 |     }
  54 | 
  55 |     async openCustomerList(): Promise<void> {
  56 |         await this.customersMenu.click();
  57 |         await this.page.locator('#menu-customer li a[href*="customer/customer"]').first().click();
  58 |     }
  59 | 
  60 |     async findCustomerByEmail(email: string): Promise<void> {
  61 |         await this.emailFilter.fill(email);
  62 |         await this.filterButton.click();
  63 |     }
  64 | 
  65 |     async openFirstCustomerEditPage(): Promise<string[]> {
  66 |         await this.customerRows.first().waitFor({ state: 'visible' });
  67 |         const editLink = this.customerRows.first().locator('a[href*="customer/customer/edit"]').first();
  68 |         const href = await editLink.getAttribute('href');
  69 |         await editLink.click();
  70 |         return href ? [href] : [];
  71 |     }
  72 | 
  73 |     async getCustomerDetails(): Promise<{ firstName: string; lastName: string; email: string; status: string }> {
  74 |         return {
  75 |             firstName: await this.page.locator('#input-firstname').inputValue(),
  76 |             lastName: await this.page.locator('#input-lastname').inputValue(),
  77 |             email: await this.page.locator('#input-email').inputValue(),
  78 |             status: await this.page.locator('#input-status').inputValue(),
  79 |         };
  80 |     }
  81 | }
  82 | 
```