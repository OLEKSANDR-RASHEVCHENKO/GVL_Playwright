import { test as base } from '@playwright/test';
import { ArtistVideoPage } from '../pages/ArtistVideoPage';
import { DocumentsPage } from '../pages/DocumentsPage';
import { FaqPage } from '../pages/FaqPage';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

export const test = base.extend<{
  homePage: HomePage;
  searchResultsPage: SearchResultsPage;
  faqPage: FaqPage;
  artistVideoPage: ArtistVideoPage;
  documentsPage: DocumentsPage;
}>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  searchResultsPage: async ({ page }, use) => {
    await use(new SearchResultsPage(page));
  },
  faqPage: async ({ page }, use) => {
    await use(new FaqPage(page));
  },
  artistVideoPage: async ({ page }, use) => {
    await use(new ArtistVideoPage(page));
  },
  documentsPage: async ({ page }, use) => {
    await use(new DocumentsPage(page));
  },
});

export { expect } from '@playwright/test';
