# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\homepage.spec.ts >> GVL homepage displays its main elements @master @sanity @web
- Location: tests\web\homepage.spec.ts:5:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://gvl.de/"
Error: Target page, context or browser has been closed

Call log:
  - Expect "toHaveURL" with timeout 5000ms
  - Target page, context or browser has been closed

```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/pageFixtures';
  2  | import { Helper } from '../../utils/helper';
  3  | 
  4  | // Prüft, ob die GVL-Startseite erreichbar ist und ihre wichtigsten Elemente sichtbar sind.
  5  | test('GVL homepage displays its main elements @master @sanity @web', async ({ page, homePage }) => {
  6  |   const homepageUrl = Helper.getWebsiteUrl();
  7  | 
  8  |   // Prüft beim Laden der Startseite den HTTP-Erfolg, die URL und den Seitentitel.
  9  |   await test.step('1) Open the GVL homepage', async () => {
  10 |     const response = await homePage.open(homepageUrl);
  11 |     expect(response?.ok(), 'The homepage request should succeed').toBe(true);
> 12 |     await expect(page).toHaveURL(homepageUrl);
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  13 |     await expect(page).toHaveTitle(/^GVL \| Verwertungsgesellschaft/);
  14 |   });
  15 | 
  16 |   // Prüft die Sichtbarkeit von Logo und Hauptnavigation.
  17 |   await test.step('2) Verify that the logo and main navigation are visible', async () => {
  18 |     await expect(homePage.logo).toBeVisible();
  19 |     await expect(homePage.mainNavigation).toBeVisible();
  20 |   });
  21 | 
  22 |   // Prüft die Sichtbarkeit der Überschrift im Hauptinhalt.
  23 |   await test.step('3) Verify that the main page content is visible', async () => {
  24 |     await expect(homePage.mainContentHeading).toBeVisible();
  25 |   });
  26 | });
  27 | 
```