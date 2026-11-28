import type { Locator, Page, Response } from '@playwright/test';

export class HomePage {
  readonly logo: Locator;
  readonly mainNavigation: Locator;
  readonly mainContentHeading: Locator;
  readonly searchLink: Locator;
  private readonly homeLink: Locator;
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;
  private readonly rejectCookiesButton: Locator;

  constructor(private readonly page: Page) {
    const logo = page.getByRole('img', {
      name: 'Logo der GESELLSCHAFT ZUR VERWERTUNG VON LEISTUNGSSCHUTZRECHTEN',
      exact: true,
    });
    const banner = page.getByRole('banner');
    this.logo = banner.locator(logo);
    this.homeLink = banner.getByRole('link').filter({ has: logo });
    this.mainNavigation = page.getByRole('navigation', {
      name: 'Hauptnavigation',
      exact: true,
    });
    this.mainContentHeading = page.getByRole('article').getByRole('heading', {
      name: 'Aktuelles',
      exact: true,
      level: 2,
    });
    this.searchLink = banner.getByRole('link', { name: 'Suche', exact: true });
    this.searchInput = page.getByRole('textbox', { name: 'Suchebegriff', exact: true });
    this.searchButton = page.getByRole('button', { name: 'Suche', exact: true });
    this.rejectCookiesButton = page.getByRole('dialog').getByRole('button', {
      name: 'Nicht unbedingt erforderliche ablehnen',
      exact: true,
    });
  }

  async open(url: string): Promise<Response | null> {
    return this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async rejectOptionalCookies(): Promise<void> {
    await this.rejectCookiesButton.click();
    await this.rejectCookiesButton.waitFor({ state: 'hidden' });
  }

  sectionHeading(section: 'Künstler*innen' | 'Hersteller*innen'): Locator {
    const name = section === 'Künstler*innen' ? section : 'Tonträgerhersteller*innen';
    return this.page.getByRole('heading', { name, exact: true, level: 1 });
  }

  async openSection(section: 'Künstler*innen' | 'Hersteller*innen'): Promise<void> {
    const overview = this.page.getByRole('menuitem', { name: `Allgemeines für ${section}`, exact: true });
    await this.mainNavigation.getByRole('menuitem', { name: section, exact: true }).click();

    // The top-level link can open its submenu or navigate directly to the section.
    await overview.or(this.sectionHeading(section)).waitFor({ state: 'visible' });
    if (await overview.isVisible()) {
      await overview.click();
    }
  }

  async returnHome(): Promise<void> {
    await this.homeLink.click();
  }

  async openArtistAudiencePage(): Promise<void> {
    await this.page.getByRole('link').filter({ hasText: 'Ich bin Künstler*in' }).click();
  }

  async openDocumentsQuickLink(): Promise<void> {
    await this.page.getByRole('link', { name: /^Dokumente Dokumente, Formulare/ }).click();
  }

  async openSearch(): Promise<void> {
    await this.page.waitForLoadState('load');
    await this.searchLink.click();
  }

  async submitSearch(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.searchButton.click();
  }
}
