import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

// Öffnet vor jedem Suchtest die Startseite, lehnt optionale Cookies ab und prüft den Suchlink.
test.beforeEach(async ({ homePage }) => {
  await test.step('1) Open the homepage and locate search', async () => {
    await homePage.open(Helper.getWebsiteUrl());
    await homePage.rejectOptionalCookies();
    await expect(homePage.searchLink).toBeVisible();
  });
});

// Prüft, ob ein bekannter Suchbegriff mindestens einen sichtbaren passenden Treffer liefert.
test('GVL search returns relevant results for a known query @master @regression @web', async ({ homePage, searchResultsPage }) => {
  // Liest den erforderlichen Suchbegriff aus der Konfiguration.
  const { validSearch } = Helper.getSearchDetails();
  if (!validSearch?.trim()) {
    throw new Error('SEARCH_QUERY must be set.');
  }

  // Öffnet die Suche und sendet den Suchbegriff ab.
  await test.step('2) Open search and submit the configured valid query', async () => {
    await homePage.openSearch();
    await homePage.submitSearch(validSearch);
  });

  // Prüft die Ergebnisüberschriften und den ersten sichtbaren Treffer mit dem Suchbegriff im Linktext.
  await test.step('3) Verify the results page contains a relevant result', async () => {
    await expect(searchResultsPage.heading).toBeVisible();
    await expect(searchResultsPage.headingForQuery(validSearch)).toBeVisible();
    const relevantResults = searchResultsPage.resultLinks.filter({ hasText: validSearch });
    await expect(relevantResults.first()).toBeVisible();
  });
});

// Prüft, ob eine erfolglose Suche einen Hinweis und keine Ergebnislinks anzeigt.
test('GVL search displays an empty state for a nonexistent query @master @regression @web', async ({ homePage, searchResultsPage }) => {
  // Liest den erforderlichen Suchbegriff ohne erwartete Treffer aus der Konfiguration.
  const { invalidSearch } = Helper.getSearchDetails();
  if (!invalidSearch?.trim()) {
    throw new Error('SEARCH_QUERY_INVALID must be set.');
  }

  // Öffnet die Suche und sendet den Suchbegriff ohne erwartete Treffer ab.
  await test.step('2) Open search and submit the configured nonexistent query', async () => {
    await homePage.openSearch();
    await homePage.submitSearch(invalidSearch);
  });

  // Prüft die Überschriften, den Hinweis auf fehlende Treffer und die Anzahl der Ergebnislinks.
  await test.step('3) Verify the results page shows no matches', async () => {
    await expect(searchResultsPage.heading).toBeVisible();
    await expect(searchResultsPage.headingForQuery(invalidSearch)).toBeVisible();
    await expect(searchResultsPage.emptyMessage).toBeVisible();
    await expect(searchResultsPage.resultLinks).toHaveCount(0);
  });
});
