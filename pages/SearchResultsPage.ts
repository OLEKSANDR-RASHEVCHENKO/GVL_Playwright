import type { Locator, Page } from '@playwright/test';

export class SearchResultsPage {
  readonly heading: Locator;
  readonly emptyMessage: Locator;
  readonly resultLinks: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Suche', exact: true, level: 1 });
    this.emptyMessage = page.getByText('Es wurden keine Suchergebnisse gefunden.', { exact: true });
    this.resultLinks = page.getByRole('listitem').getByRole('heading', { level: 3 }).getByRole('link');
  }

  headingForQuery(query: string): Locator {
    return this.page.getByRole('heading', { name: `Ergebnisse „${query}“`, exact: true, level: 3 });
  }
}
