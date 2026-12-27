## Prompt for Project strcuture
Create the required folder and file structure for the project root `Playwright_OpenCart_AI`.

Use the target structure shown in the supplied project context/document.    

Requirements:
- Create only the required folders and placeholder files.
- Preserve all existing project files unless they must be created or updated.
- Do not delete or overwrite existing implementation files unnecessarily.
- Keep the structure organized for Playwright + TypeScript automation covering Web, API, and DB testing.
- Use the existing project naming conventions.
- After creating the structure, show the final directory tree and briefly identify any files that were newly created.

Target structure:

Playwright_OpenCart_AI/
├── .env
├── .gitignore
├── api/
│   ├── endpoints/
│   └── schemas/
├── custom-report/
├── fixtures/
├── pages/
├── prompts/
├── tests/
│   ├── web/
│   ├── api/
│   └── db/
├── testdata/
├── utils/
└── reports/

## Create Utilities files
Read and follow all instructions in `prompts/utilitis_prompt.md`.

Create or update the required helper and utility files under the `utils/` folder.

Requirements:
- Follow every requirement defined in `utilitis_prompt.md`.
- Reuse existing utilities when appropriate instead of creating duplicate functionality.
- Keep the implementation compatible with Playwright + TypeScript.
- Use the existing project structure, aliases, naming conventions, and dependencies.
- Do not modify unrelated files.
- Do not create unnecessary utilities.
- If a required utility already exists, update it only when necessary.
- After implementation, list the utility files created or updated and briefly explain their purpose.

utils/
├── dataGenerator.ts
├── DataReader.ts
├── dbClient.ts
└── helper.ts


## Web application
Using the configured Playwright MCP/CLI setup and `playwright_mcp_context.md` as your implementation guide, review the web test scenarios in `prompts/opencart_web_test_prompts.md` and build the corresponding Playwright + TypeScript web test suite.

Guidelines:
- Implement all test scenarios as specified in the prompt file.
- Use Playwright MCP or Playwright CLI to inspect the live application whenever browser interaction or locator verification is needed.
- Adhere to the project's folder structure, naming conventions, Page Object Model (POM) design, and fixture patterns defined in the context document.
- Leverage existing helper utilities, configuration files, fixtures, and external test data instead of writing duplicate code.
- Avoid altering any unrelated files in the repository.
- Include relevant test tags and clear assertions so the suite remains clean, maintainable, and reliable across repeated runs.
- Once finished, provide a concise summary listing every file created or modified along with what was implemented.


## Playwrigt CLI installation
# Installation
npm install -g @playwright/cli@latest
playwright-cli install
playwright-cli install --skills

# Verify
playwright-cli --version