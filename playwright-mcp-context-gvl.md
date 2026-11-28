# Playwright MCP Context — GVL Public Website Automation

> Project-specific coding and automation guidelines for AI coding agents.
>
> **Application under test:** https://gvl.de/  
> **Framework:** Playwright Test + TypeScript  
> **Scope:** Public Web UI only  
> **Required architecture:** Page Object Model (POM) with custom Playwright fixtures

## 1. Purpose and sources of truth

This document defines **how** AI agents should implement and maintain the GVL public website test framework. It applies to Codex, GitHub Copilot, Claude Code, Playwright MCP/CLI, and similar agents.

The project-specific Web test scenario prompt defines **what** to test. This document must not be treated as a source of invented scenarios or expected application behavior.

Read in this order:

1. This context document.
2. The relevant Web test scenario prompt in `prompts/`.
3. The existing repository and its `package.json`, `playwright.config.ts`, `tsconfig.json` (if present), `.env` / `.env.example` (if present), `pages/`, `fixtures/`, `tests/`, `testdata/`, and `utils/`.
4. The live public website, using available browser tools when needed.

If instructions conflict, preserve existing working code and explicitly report the conflict; follow the user's latest explicit request for the current task. Never silently overwrite unrelated code.

## 2. Scope and boundaries

**In scope**

- Public GVL pages and their visible UI behavior.
- Homepage, navigation, website search, FAQ, documents and public links, when confirmed to exist and requested by the scenario prompt.
- Read-only end-to-end browsing journeys.
- Cross-browser testing, data-driven UI tests and Playwright reporting when requested or already configured.

**Out of scope**

- OpenCart-specific flows, products, checkout, carts and customer accounts.
- Login, registration and authenticated GVL portals such as `meine.gvl`.
- API tests, API route/schema generation, database tests and SQL utilities.
- Submitting real contact forms or performing actions that create, modify or delete production data.
- Adding dependencies, test scenarios, tools or layers without a concrete requirement.

A public link leading to another site or portal may be checked as a link, but do not authenticate or perform write actions there.

## 3. Mandatory inspect-before-edit workflow

Before changing any file:

1. Read the task and identify the specific scenario or utility requested.
2. Inspect the actual repository structure and relevant existing files.
3. Search for equivalent Page Objects, components, fixtures, data readers and helpers.
4. Check the installed dependencies and current TypeScript/Playwright configuration.
5. Inspect the required live pages and UI elements using Playwright MCP/CLI or another available browser mechanism.
6. Identify the smallest necessary set of files to create or change.
7. Reuse existing functionality; avoid duplicate files and parallel patterns.
8. Implement in dependency order, run appropriate checks, and report verified results.

**Never invent** locators, routes, labels, URL paths, element text, search results, file downloads, application behavior, test data or test outcomes. If a page or browser cannot be accessed, say what could not be verified. Do not mark a test as passed without executing it.

## 4. Project layout

Use the actual project structure as the source of truth. The following is a **target layout, not a requirement to create every file**:

```text
Playwright_Opencart_Ai/
├── fixtures/
│   └── pageFixtures.ts
├── pages/
│   ├── HomePage.ts
│   ├── SearchPage.ts
│   └── NavigationComponent.ts
├── tests/
│   └── web/
│       ├── homepage.spec.ts
│       ├── navigation.spec.ts
│       ├── search.spec.ts
│       ├── faq.spec.ts
│       ├── documents.spec.ts
│       └── e2e-navigation.spec.ts
├── testdata/
├── utils/
│   ├── helper.ts
│   ├── dataGenerator.ts
│   └── DataReader.ts
├── prompts/
│   ├── playwright-mcp-context.md
│   └── gvl-web-test-scenarios.md
├── .env
├── package.json
├── playwright.config.ts
└── tsconfig.json                 # only if already present or actually needed
```

Only create a page, component, test or utility when an actual scenario requires it. Do not create API/DB folders or `dbClient.ts` for this project. Existing unrelated files must not be deleted without explicit authorization.

Naming conventions:

| Artifact | Location | Naming |
| --- | --- | --- |
| Page Object | `pages/` | `XxxPage.ts`, class `XxxPage` |
| Shared UI component | `pages/` or existing component folder | `XxxComponent.ts` |
| Web test | `tests/web/` | `kebab-case.spec.ts` |
| Custom fixtures | `fixtures/` | Reuse `pageFixtures.ts` if present; avoid competing fixture files |
| External test data | `testdata/` | `.json`, `.csv` or `.xlsx` |
| Utilities | `utils/` | Match existing file naming and exports |

## 5. Mandatory Web test implementation sequence

Follow this order for each new scenario:

1. **Scenario analysis:** goal, preconditions, user actions, expected results and required pages.
2. **Live page analysis:** inspect real navigation, accessible roles, text, links, form controls and browser behavior.
3. **Page Objects/components:** reuse or create only what is needed; put UI locators and interactions here.
4. **Custom fixtures:** expose the required Page Objects through the existing fixture layer.
5. **Test data/utilities:** reuse existing data and utilities; add only missing functionality.
6. **Web spec:** write readable independent tests using fixtures, POM, `test.step()` and meaningful assertions.
7. **Execution:** run the relevant test(s) with the configured Playwright runner.
8. **Diagnosis and repair:** inspect traces, screenshots and error stacks; fix the root cause, then rerun.
9. **Report:** state what changed, what ran, what passed/failed and what could not be verified.

Do not write tests first and fabricate Page Objects afterward. Do not alter application behavior or weaken correct assertions merely to make a failing test green.

## 6. Locator strategy and browser analysis

Preferred locator priority:

1. `page.getByRole()`
2. `page.getByLabel()`
3. `page.getByText()` where text is stable and sufficiently specific
4. `page.getByPlaceholder()`
5. `page.getByTestId()` when supported by the actual DOM
6. Short, stable CSS selectors only when semantic locators are unavailable

Avoid fragile XPath, long CSS chains, `nth-child`, guessed IDs and unverified selectors. Check uniqueness and visibility in the live DOM. Handle cookie banners or other overlays only if observed; do not assume their existence or behavior.

Prefer Playwright auto-waiting and web-first assertions such as `await expect(locator).toBeVisible()`. Use `waitForURL()` when navigation matters. Do not use arbitrary `waitForTimeout()` sleeps.

When using MCP/CLI, verify important interactions and selectors against the live application where tools permit. If those tools are unavailable, use the regular Playwright runner/browser inspection where possible and disclose any validation limitations. Do not install or switch browser tooling without authorization.

## 7. Page Object Model (mandatory)

All application-specific selectors, navigation and UI actions belong in Page Objects or reusable UI components. Tests should express the user journey, not duplicate low-level click/fill logic.

Conventions:

- One exported PascalCase class per Page Object file.
- Use Playwright `Page` and `Locator` types.
- Keep fields `private readonly` where appropriate.
- Initialize locators from empirically verified UI elements.
- Give public methods descriptive names and return types such as `Promise<void>`, `Promise<boolean>` or a next Page Object when useful.
- Add concise JSDoc to non-obvious public methods; do not generate verbose boilerplate.
- Keep assertions in test specs; Page Objects may expose locators or simple existence helpers.
- Use shared components for repeated navigation/header interactions only when reuse justifies them.
- Avoid blanket `try/catch` blocks that hide Playwright's useful error stacks.
- Do not introduce a second architecture or bypass POM for convenience.

Illustrative structure (not verified selectors):

```ts
import type { Page, Locator } from '@playwright/test';

export class HomePage {
  private readonly page: Page;
  private readonly logo: Locator;

  constructor(page: Page) {
    this.page = page;
    // Replace this example with a locator verified against the live DOM.
    this.logo = page.getByRole('img', { name: 'GVL' });
  }

  async isLogoVisible(): Promise<boolean> {
    return this.logo.isVisible();
  }
}
```

**Important:** The example is illustrative, not evidence that the live site exposes an image with accessible name `GVL`.

## 8. Custom Playwright fixtures

Use `fixtures/pageFixtures.ts` if that is the established fixture entry point. If the project already uses another working fixture file, reuse it and report the naming difference instead of creating a duplicate.

- Extend `test` from `@playwright/test` with typed Page Object fixtures.
- Expose only Page Objects needed by implemented scenarios.
- Construct Page Objects using Playwright's provided `page` fixture.
- Load `.env` once in the existing configuration/fixture initialization path; avoid duplicate environment loaders.
- Use `WEB_APP_URL` or the already-established base URL configuration for navigation.
- Re-export `expect` from the fixture entry point when that is the project convention.
- Let Playwright manage `page` and `context` lifecycles; do not add redundant manual cleanup.

Example test import when `pageFixtures.ts` is used:

```ts
import { test, expect } from '../../fixtures/pageFixtures';
```

## 9. Web test conventions

- Place UI specs in `tests/web/`.
- Import `test` and `expect` from the custom fixture entry point, not directly from `@playwright/test`, when using custom page fixtures.
- Destructure only required fixtures.
- Use `test.step('1) ...', async () => { ... })` for meaningful journey stages; do not split every trivial action into its own step.
- Keep tests independent and repeatable; do not depend on execution order.
- Use assertions that verify the actual scenario outcome, not merely the absence of thrown errors.
- Never use `test.only`, leave debug statements, or skip failures without explanation.
- Do not add obligatory `console.log` success messages; the runner and reports provide execution status.

Tags are placed in test titles where this matches the existing project:

| Tag | Meaning |
| --- | --- |
| `@master` | Core suite |
| `@sanity` | Critical smoke checks |
| `@regression` | Broader regression coverage |
| `@datadriven` | Data-driven test |
| `@end-to-end` | Multi-step public browsing journey |
| `@web` | Optional Web UI identifier if already used |

Do not change existing `grep`, npm scripts or tag conventions without a reason. A test may carry more than one tag.

## 10. Environment and test data

Check `.env`, `.env.example` (if present) and `playwright.config.ts` before introducing or reading variables. Reuse existing names; never invent credentials or application-specific configuration values.

Relevant GVL Web UI values may include:

```dotenv
WEB_APP_URL=https://gvl.de/
SEARCH_QUERY=Künstler
SEARCH_QUERY_INVALID=xyz987notfound
```

These are example values from the project's planned configuration; verify the actual `.env` and live site before relying on them. The absence of a variable must not silently turn into an invented URL or assertion.

- `.env`: environment-specific configuration and secrets, if any.
- `testdata/`: static and data-driven test cases.
- `utils/helper.ts`: small reusable known-value helpers when required.
- `utils/dataGenerator.ts`: Faker-backed dynamic data only when a scenario needs it.
- `utils/DataReader.ts`: JSON/CSV/Excel reading when external datasets are required.

Do not generate random data merely to use Faker. Do not add API payload builders, OpenCart product data or database helpers. Never commit or log secrets.

For data-driven tests, load the requested dataset via an existing reader and create one independent Playwright test per row. Preserve empty fields as empty when the scenario requires them; do not silently replace values.

## 11. Scenario-specific guidance

The GVL Web test scenario prompt may request homepage, navigation, search, FAQ, documents and a public E2E navigation journey. Implement only those explicitly requested.

Before implementing a scenario, verify whether its UI feature actually exists and how it works. For example:

- **Homepage:** identify real, stable homepage indicators.
- **Navigation:** verify actual menu labels, destinations and page headings.
- **Search:** confirm the site provides the expected search entry point, results and empty-state behavior.
- **FAQ:** confirm the actual page and whether questions expand or are simply linked.
- **Documents:** verify document links and distinguish navigation from browser downloads.
- **E2E navigation:** compose verified public steps without registration, authentication or write actions.

If a requested feature differs from the live site, report the mismatch and propose the smallest scenario adjustment. Do not silently invent a replacement feature or fake a passing assertion.

## 12. TypeScript, dependencies and configuration

- Use TypeScript compatible with the repository's existing configuration.
- Prefer explicit types for exported methods and avoid unnecessary `any`.
- Reuse imports, path aliases and dependency versions already present.
- Do not install packages without approval.
- Do not rewrite `package.json`, `tsconfig.json` or `playwright.config.ts` unless the task genuinely requires it.
- Use the configured Playwright projects, browsers, retries, reporter, screenshots, traces and videos rather than building competing setups.
- Never launch duplicate browsers manually inside tests when Playwright fixtures provide `page`.

## 13. Validation and iterative fixing

For each requested implementation:

1. Verify new/updated files exist and imports resolve.
2. Run the repository's existing TypeScript check, if configured (for example, `npx tsc --noEmit`).
3. Run the specific Playwright spec or relevant subset with the existing config.
4. On failure, inspect the actual error and available trace/screenshot.
5. Distinguish test-code defects from genuine application defects, unavailable environments and unsupported assumptions.
6. Fix the smallest relevant test-code problem and rerun.
7. Preserve legitimate failures; do not weaken assertions, hide errors, introduce broad skips or fabricate a 100% pass rate.
8. If execution is blocked, state the blocker and the checks that were actually completed.

Avoid infinite retry loops. A reproducible application defect or environmental blocker is a valid reported outcome, not a reason to falsify success.

## 14. File change rules

- Make the smallest necessary changes.
- Preserve working behavior and existing naming conventions.
- Do not duplicate Page Objects, fixtures, readers or helpers.
- Do not modify unrelated files.
- Do not remove existing code unless explicitly requested or necessary for the scoped task, and report removals.
- Do not create files for hypothetical future scenarios.
- Do not generate unrelated documentation or reports unless requested.

## 15. Definition of Done

A task is complete when:

- The requested functionality is implemented in the existing POM architecture.
- Required selectors and behaviors were verified to the extent available tools allow.
- Custom fixtures, imports, test data and utilities are connected correctly.
- Relevant TypeScript checks and Playwright tests have been run where possible.
- No unnecessary dependencies or unrelated files were added.
- No secrets, `test.only` or unexplained skipped tests were introduced.
- Failures and validation limitations are accurately reported.

**A successful implementation does not require falsely claiming all tests pass.** If the website is defective, unavailable or different from the scenario, explain the evidence and leave the meaningful failure visible.

## 16. Required final response from the coding agent

After each implementation, report concisely:

1. **Created/updated files** and their purposes.
2. **Reused existing components** rather than duplicating them.
3. **Validation commands executed** and their actual outcomes.
4. **Test results:** passed, failed, blocked or not run; never invent results.
5. **Outstanding issues** requiring clarification or live-site verification.

Do not claim to have inspected a page, executed a test or validated a selector unless that action actually occurred.

---

**Final rule:** Build a maintainable, beginner-friendly Playwright + TypeScript **Web UI-only** framework for the public GVL website. **POM is mandatory.** Inspect first, reuse existing code, implement only requested functionality, validate against real behavior and report results truthfully.
