import type { Locator, Page } from '@playwright/test';

export class FaqPage {
  readonly heading: Locator;
  readonly artistsTopic: Locator;
  private readonly footerLink: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: 'Häufig gestellte Fragen', level: 1, exact: true });
    this.artistsTopic = page.getByRole('heading', {
      name: 'Sie sind ausübende*r Künstler*in und haben eine Frage?',
      level: 2,
      exact: true,
    });
    this.footerLink = page.getByRole('contentinfo').getByRole('link', {
      name: 'Häufige Fragen',
      exact: true,
    });
  }

  async openFromFooter(): Promise<void> {
    await this.footerLink.click();
  }
}
