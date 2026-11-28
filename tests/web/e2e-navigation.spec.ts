import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

// Prüft den Weg von der GVL-Startseite über den Künstler*innenbereich, die Suche und die FAQ zurück zur Startseite.
test('GVL end-to-end website navigation @master @regression @end-to-end @web', async ({
  page,
  homePage,
  searchResultsPage,
  faqPage,
}, testInfo) => {
  // Liest die Startseiten-URL und stellt sicher, dass ein Suchbegriff konfiguriert ist.
  const homepageUrl = Helper.getWebsiteUrl();
  const { validSearch } = Helper.getSearchDetails();
  if (!validSearch?.trim()) {
    throw new Error('SEARCH_QUERY must be set.');
  }

  // Bündelt die Prüfung von URL, Titel, Logo, Hauptnavigation und Inhaltsüberschrift der Startseite.
  const verifyHomepage = async (): Promise<void> => {
    await expect(page).toHaveURL(homepageUrl);
    await expect(page).toHaveTitle(/^GVL \| Verwertungsgesellschaft/);
    await expect(homePage.logo).toBeVisible();
    await expect(homePage.mainNavigation).toBeVisible();
    await expect(homePage.mainContentHeading).toBeVisible();
  };

  // Lädt die Startseite, prüft den HTTP-Erfolg, lehnt optionale Cookies ab und kontrolliert die Seitenelemente.
  await test.step('1) Open and verify the GVL homepage', async () => {
    const response = await homePage.open(homepageUrl);
    expect(response?.ok(), 'The homepage request should succeed').toBe(true);
    await homePage.rejectOptionalCookies();
    await verifyHomepage();
  });

  // Öffnet den Künstler*innenbereich und prüft dessen URL und Überschrift.
  await test.step('2) Navigate to and verify the Künstler*innen section', async () => {
    await homePage.openSection('Künstler*innen');
    await expect(page).toHaveURL(new URL('/kuenstlerinnen', homepageUrl).href);
    await expect(homePage.sectionHeading('Künstler*innen')).toBeVisible();
  });

  // Kehrt zur Startseite zurück und prüft die Ziel-URL.
  await test.step('3) Return to the homepage', async () => {
    await homePage.returnHome();
    await expect(page).toHaveURL(homepageUrl);
  });

  // Sucht nach dem konfigurierten Begriff, prüft Überschriften und einen passenden Treffer und erstellt einen Screenshot.
  await test.step('4) Submit the configured search and verify the results', async () => {
    await homePage.openSearch();
    await homePage.submitSearch(validSearch);
    await expect(searchResultsPage.heading).toBeVisible();
    await expect(searchResultsPage.headingForQuery(validSearch)).toBeVisible();
    await expect(searchResultsPage.resultLinks.filter({ hasText: validSearch }).first()).toBeVisible();
    await testInfo.attach('Search results', { body: await page.screenshot(), contentType: 'image/png' });
  });

  // Öffnet die FAQ über die Fußzeile, prüft URL, Überschrift und Thema für Künstler*innen und erstellt einen Screenshot.
  await test.step('5) Open the FAQ from the footer and verify its content', async () => {
    await faqPage.openFromFooter();
    await expect(page).toHaveURL(new URL('/gvl/ueber-die-gvl/haeufig-gestellte-fragen', homepageUrl).href);
    await expect(faqPage.heading).toBeVisible();
    await expect(faqPage.artistsTopic).toBeVisible();
    await testInfo.attach('FAQ content', { body: await page.screenshot(), contentType: 'image/png' });
  });

  // Kehrt zur Startseite zurück und prüft erneut URL, Titel und sichtbare Seitenelemente.
  await test.step('6) Return to the homepage and verify it is displayed', async () => {
    await homePage.returnHome();
    await verifyHomepage();
  });
});
