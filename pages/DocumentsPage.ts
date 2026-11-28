import { Buffer } from 'node:buffer';
import type { Locator, Page } from '@playwright/test';

export class DocumentsPage {
  readonly heading: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { level: 1, name: 'Dokumente und Formulare', exact: true });
  }

  document(name: string): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }

  async openCategory(category: string, documentName: string): Promise<void> {
    if (!await this.document(documentName).isVisible()) {
      await this.page.getByRole('link', { name: category, exact: true }).click();
    }
  }

  async openPdf(name: string) {
    const link = this.document(name);
    const row = this.page.getByRole('listitem').filter({ has: link });
    const sizeLabel = await row.locator('.m-download__fileitem__mime').innerText();
    const url = await link.evaluate((anchor: HTMLAnchorElement) => anchor.href);
    const [navigation, popup] = await Promise.all([
      this.page.context().waitForEvent('response', {
        predicate: (response) => response.url() === url && response.request().isNavigationRequest(),
      }),
      this.page.waitForEvent('popup'),
      link.click(),
    ]);

    try {
      // The Chromium PDF viewer exposes an HTML wrapper as the navigation body.
      const file = await this.page.evaluate(async (url) => {
        const response = await fetch(url);
        return {
          url: response.url,
          status: response.status,
          contentType: response.headers.get('content-type'),
          bytes: Array.from(new Uint8Array(await response.arrayBuffer())),
        };
      }, url);
      return {
        tabUrl: popup.url(),
        navigationStatus: navigation.status(),
        navigationType: await navigation.headerValue('content-type'),
        sizeLabel,
        ...file,
        bytes: Buffer.from(file.bytes),
      };
    } finally {
      await popup.close();
    }
  }
}
