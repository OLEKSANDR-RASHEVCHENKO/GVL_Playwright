# GVL Public Website – Web UI Test Scenarios

**Application URL:** `https://gvl.de/`

**Framework:** Playwright + TypeScript

**Testing Scope:** Public website only (Web UI).

Implement the following scenarios using the existing framework conventions defined in `playwright-mcp-context.md`, if that file exists.

Use the existing Page Object Model (POM) structure and environment configuration.

Do not implement API tests, database tests, authentication, or account registration.

---

## 1. Homepage Verification

Validate that the GVL homepage loads successfully.

**Test Steps:**

1. Open the application using `WEB_APP_URL`.
2. Verify that the homepage is displayed.
3. Verify that the GVL logo is visible.
4. Verify that the main navigation is available.
5. Verify that the main page content is visible.

**Expected Result:**

The GVL homepage loads successfully and its main elements are displayed.

---

## 2. Main Navigation

Validate navigation between the main sections of the GVL website.

**Test Steps:**

1. Open the homepage.
2. Locate the main navigation.
3. Navigate to the Künstler*innen section.
4. Verify that the corresponding page is displayed.
5. Return to the homepage.
6. Navigate to the Hersteller*innen section.
7. Verify that the corresponding page is displayed.

**Expected Result:**

Navigation works correctly and the selected sections are displayed.

---

## 3. Valid Search

Validate website search using a known search term.

**Test Steps:**

1. Open the homepage.
2. Locate the search functionality.
3. Enter the configured `SEARCH_QUERY` value (`Künstler`).
4. Submit the search.
5. Verify that the search results page is displayed.
6. Verify that relevant results are available.

**Expected Result:**

The website returns relevant search results for the entered search term.

---

## 4. Invalid Search

Validate website behavior when searching for a nonexistent term.

**Test Steps:**

1. Open the homepage.
2. Open the search functionality.
3. Enter the configured `SEARCH_QUERY_INVALID`.
4. Submit the search.
5. Verify that the search results page is displayed.
6. Verify that no matching results are found or that the website displays its appropriate empty-results message.

**Expected Result:**

The website handles a search without matching results correctly.

---

## 5. FAQ Navigation

Validate that users can access the FAQ section.

**Test Steps:**

1. Open the homepage.
2. Navigate to the FAQ section using the website navigation.
3. Verify that the FAQ page is displayed.
4. Verify that the FAQ content is visible.
5. If expandable FAQ questions are available, open one question.
6. Verify that the corresponding answer becomes visible.

**Expected Result:**

The FAQ section is accessible and its content can be viewed correctly.

---

## 6. Documents Section

Validate that users can access documents on the GVL website.

**Test Steps:**

1. Open the homepage.
2. Navigate to the documents section.
3. Verify that the documents page is displayed.
4. Verify that document links are available.
5. Select a document link.
6. Verify that the link opens or initiates a download as expected.

**Expected Result:**

The documents section is accessible and document links work correctly.

---

## 7. End-to-End Website Navigation

Validate a complete public website navigation journey.

**Test Steps:**

1. Open the GVL homepage.
2. Verify that the homepage loads.
3. Navigate to the Künstler*innen section.
4. Verify that the selected section is displayed.
5. Return to the homepage.
6. Perform a search using the configured search term.
7. Verify that search results are displayed.
8. Navigate to the FAQ section.
9. Verify that FAQ content is accessible.
10. Return to the homepage.
11. Verify that the homepage is displayed correctly.

**Expected Result:**

The complete navigation journey succeeds without unexpected errors.

---

## Implementation Requirements

1. Use Playwright with TypeScript.
2. Follow the existing Page Object Model architecture.
3. Place test specifications inside `tests/web/`.
4. Store reusable selectors and page interactions in `pages/`.
5. Read configuration and search data from `.env`.
6. Prefer Playwright locators such as `getByRole()` and `getByLabel()`.
7. Avoid fixed timeouts and unnecessary `waitForTimeout()`.
8. Use Playwright assertions with `expect()`.
9. Keep each scenario independent.
10. Do not hard-code selectors without inspecting the actual website.
11. Reuse existing framework components where possible.
12. Do not modify unrelated project files.
13. Keep tests read-only and safe for the public production website.
14. Use screenshots and traces on failure according to the existing Playwright configuration.

## Final Output

After implementation:

- Show the created or modified files.
- Explain which Page Objects were used.
- Run the tests using Chromium.
- Report passed and failed scenarios.
- Explain any failures without hiding or weakening assertions.

**Important:** Keep the implementation simple, maintainable, and suitable for a junior QA automation portfolio project. Avoid unnecessary abstractions or overengineering.