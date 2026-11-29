# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\navigation.spec.ts >> GVL main navigation opens the artists and producers sections @master @regression @web
- Location: tests\web\navigation.spec.ts:5:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('dialog').getByRole('button', { name: 'Nicht unbedingt erforderliche ablehnen', exact: true })

```

# Test source

```ts
  1  | import type { Locator, Page, Response } from '@playwright/test';
  2  | 
  3  | export class HomePage {
  4  |   readonly logo: Locator;
  5  |   readonly mainNavigation: Locator;
  6  |   readonly mainContentHeading: Locator;
  7  |   readonly searchLink: Locator;
  8  |   private readonly homeLink: Locator;
  9  |   private readonly searchInput: Locator;
  10 |   private readonly searchButton: Locator;
  11 |   private readonly rejectCookiesButton: Locator;
  12 | 
  13 |   constructor(private readonly page: Page) {
  14 |     const logo = page.getByRole('img', {
  15 |       name: 'Logo der GESELLSCHAFT ZUR VERWERTUNG VON LEISTUNGSSCHUTZRECHTEN',
  16 |       exact: true,
  17 |     });
  18 |     const banner = page.getByRole('banner');
  19 |     this.logo = banner.locator(logo);
  20 |     this.homeLink = banner.getByRole('link').filter({ has: logo });
  21 |     this.mainNavigation = page.getByRole('navigation', {
  22 |       name: 'Hauptnavigation',
  23 |       exact: true,
  24 |     });
  25 |     this.mainContentHeading = page.getByRole('article').getByRole('heading', {
  26 |       name: 'Aktuelles',
  27 |       exact: true,
  28 |       level: 2,
  29 |     });
  30 |     this.searchLink = banner.getByRole('link', { name: 'Suche', exact: true });
  31 |     this.searchInput = page.getByRole('textbox', { name: 'Suchebegriff', exact: true });
  32 |     this.searchButton = page.getByRole('button', { name: 'Suche', exact: true });
  33 |     this.rejectCookiesButton = page.getByRole('dialog').getByRole('button', {
  34 |       name: 'Nicht unbedingt erforderliche ablehnen',
  35 |       exact: true,
  36 |     });
  37 |   }
  38 | 
  39 |   async open(url: string): Promise<Response | null> {
  40 |     return this.page.goto(url, { waitUntil: 'domcontentloaded' });
  41 |   }
  42 | 
  43 |   async rejectOptionalCookies(): Promise<void> {
> 44 |     await this.rejectCookiesButton.click();
     |                                    ^ Error: locator.click: Target page, context or browser has been closed
  45 |     await this.rejectCookiesButton.waitFor({ state: 'hidden' });
  46 |   }
  47 | 
  48 |   sectionHeading(section: 'Künstler*innen' | 'Hersteller*innen'): Locator {
  49 |     const name = section === 'Künstler*innen' ? section : 'Tonträgerhersteller*innen';
  50 |     return this.page.getByRole('heading', { name, exact: true, level: 1 });
  51 |   }
  52 | 
  53 |   async openSection(section: 'Künstler*innen' | 'Hersteller*innen'): Promise<void> {
  54 |     const overview = this.page.getByRole('menuitem', { name: `Allgemeines für ${section}`, exact: true });
  55 |     await this.mainNavigation.getByRole('menuitem', { name: section, exact: true }).click();
  56 | 
  57 |     // The top-level link can open its submenu or navigate directly to the section.
  58 |     await overview.or(this.sectionHeading(section)).waitFor({ state: 'visible' });
  59 |     if (await overview.isVisible()) {
  60 |       await overview.click();
  61 |     }
  62 |   }
  63 | 
  64 |   async returnHome(): Promise<void> {
  65 |     await this.homeLink.click();
  66 |   }
  67 | 
  68 |   async openArtistAudiencePage(): Promise<void> {
  69 |     await this.page.getByRole('link').filter({ hasText: 'Ich bin Künstler*in' }).click();
  70 |   }
  71 | 
  72 |   async openDocumentsQuickLink(): Promise<void> {
  73 |     await this.page.getByRole('link', { name: /^Dokumente Dokumente, Formulare/ }).click();
  74 |   }
  75 | 
  76 |   async openSearch(): Promise<void> {
  77 |     await this.page.waitForLoadState('load');
  78 |     await this.searchLink.click();
  79 |   }
  80 | 
  81 |   async submitSearch(query: string): Promise<void> {
  82 |     await this.searchInput.fill(query);
  83 |     await this.searchButton.click();
  84 |   }
  85 | }
  86 | 
```