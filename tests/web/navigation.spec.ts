import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

// Prüft die Navigation zu den Bereichen für Künstler*innen und Hersteller*innen.
test('GVL main navigation opens the artists and producers sections @master @regression @web', async ({ page, homePage }) => {
  const homepageUrl = Helper.getWebsiteUrl();

  // Öffnet die Startseite, lehnt optionale Cookies ab und prüft die Hauptnavigation.
  await test.step('1) Open the homepage and locate the main navigation', async () => {
    await homePage.open(homepageUrl);
    await homePage.rejectOptionalCookies();
    await expect(homePage.mainNavigation).toBeVisible();
  });

  // Öffnet den Bereich für Künstler*innen und prüft URL, Seitentitel und Überschrift.
  await test.step('2) Open and verify the Künstler*innen section', async () => {
    await homePage.openSection('Künstler*innen');
    await expect(page).toHaveURL(new URL('/kuenstlerinnen', homepageUrl).href);
    await expect(page).toHaveTitle('GVL | Verwertungsgesellschaft für Künstler*innen');
    await expect(homePage.sectionHeading('Künstler*innen')).toBeVisible();
  });

  // Kehrt zur Startseite zurück und prüft ihre URL und Inhaltsüberschrift.
  await test.step('3) Return to the homepage', async () => {
    await homePage.returnHome();
    await expect(page).toHaveURL(homepageUrl);
    await expect(homePage.mainContentHeading).toBeVisible();
  });

  // Öffnet den Bereich für Hersteller*innen und prüft URL, Seitentitel und Überschrift.
  await test.step('4) Open and verify the Hersteller*innen section', async () => {
    await homePage.openSection('Hersteller*innen');
    await expect(page).toHaveURL(new URL('/rechteinhaberinnen/tontraegerherstellerinnen', homepageUrl).href);
    await expect(page).toHaveTitle('GVL | Verwertungsgesellschaft für Labels und Tonträgerhersteller');
    await expect(homePage.sectionHeading('Hersteller*innen')).toBeVisible();
  });
});
