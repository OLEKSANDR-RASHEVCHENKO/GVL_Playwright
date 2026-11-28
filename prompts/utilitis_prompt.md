# GVL Web UI Automation – Utility Files

**Target folder:** `utils/`

Adapt the original OpenCart utility file requirements for the GVL public website automation project.

**Application:** https://gvl.de/

**Framework:** Playwright + TypeScript

**Scope:** Web UI testing only.

## General Requirements

- Use the existing `utils/` folder.
- Use existing dependencies only.
- Preserve useful reusable methods.
- Do not implement API or database functionality.
- Do not add unnecessary abstractions.
- Do not overwrite unrelated files.
- Keep the implementation simple and beginner-friendly.

---

## 1. helper.ts

Create or update `utils/helper.ts`.

Export a class named `Helper`.

Implement exactly these static methods:

### getWebsiteUrl(): string

- Read `WEB_APP_URL` from environment variables.
- Return the configured website URL.

### getSearchDetails()

Return an object containing:

- `validSearch`: value from `SEARCH_QUERY`
- `invalidSearch`: value from `SEARCH_QUERY_INVALID`

Use the existing dotenv dependency to load environment variables.

Do not include OpenCart product prices, shopping cart details, or login credentials.

---

## 2. dataGenerator.ts

Create or update `utils/dataGenerator.ts`.

Use the existing `@faker-js/faker` dependency.

Export a class named `RandomDataUtil`.

Implement these static methods:

### Person

- getFirstName(): string
- getLastName(): string
- getFullName(): string
- getEmail(): string
- getPhoneNumber(): string
- getUsername(): string
- getPassword(length: number = 10): string
- getCountry(): string
- getState(): string
- getCity(): string
- getStreet(): string
- getStreetAddress(): string
- getZipCode(): string

### Date & Time

- getCurrentDate(): string
- getRecentDate(days: number = 10): string
- getFutureDate(years: number = 1): string
- getPastDate(years: number = 1): string

Use ISO date formatting (YYYY-MM-DD).

Use corresponding Faker APIs and reuse existing class methods wherever applicable.

Do not implement commerce data generators or API payload generators.

---

## 3. DataReader.ts

Create or update `utils/DataReader.ts`.

Export a class named `DataProvider`.

Implement exactly these three static methods:

### readJson(filePath: string)

- Read the file using fs.readFileSync(filePath, 'utf8').
- Parse using JSON.parse().
- Return the parsed data.

### readCsv(filePath: string)

- Read the file using fs.readFileSync(filePath).
- Parse using csv-parse/sync.
- Use columns: true and skip_empty_lines: true.
- Return the parsed data.

### readExcel(filePath: string)

- Read the workbook using XLSX.readFile(filePath).
- Select the first worksheet.
- Convert the worksheet using XLSX.utils.sheet_to_json(worksheet, { header: 1 }).
- Return the resulting data.

---

## 4. dbClient.ts

Do not create `dbClient.ts`.

If this file already exists, leave it unchanged and report its presence. Do not delete existing implementation files without confirmation.

---

## Final Requirements

1. Create or update only the three requested utility files.
2. Preserve the exact specified class and method names.
3. Do not install additional dependencies.
4. Do not create tests, Page Objects, or configuration files.
5. Verify TypeScript compilation using the existing project setup, if available.
6. Report which files were created or modified.
7. Do not implement unnecessary functionality.
