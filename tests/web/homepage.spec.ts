import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

// Prüft, ob die GVL-Startseite erreichbar ist und ihre wichtigsten Elemente sichtbar sind.
test('GVL homepage displays its main elements @master @sanity @web', async ({ page, homePage }) => {
  const homepageUrl = Helper.getWebsiteUrl();

  // Prüft beim Laden der Startseite den HTTP-Erfolg, die URL und den Seitentitel.
  await test.step('1) Open the GVL homepage', async () => {
    const response = await homePage.open(homepageUrl);
    expect(response?.ok(), 'The homepage request should succeed').toBe(true);
    await expect(page).toHaveURL(homepageUrl);
    await expect(page).toHaveTitle(/^GVL \| Verwertungsgesellschaft/);
  });

  // Prüft die Sichtbarkeit von Logo und Hauptnavigation.
  await test.step('2) Verify that the logo and main navigation are visible', async () => {
    await expect(homePage.logo).toBeVisible();
    await expect(homePage.mainNavigation).toBeVisible();
  });

  // Prüft die Sichtbarkeit der Überschrift im Hauptinhalt.
  await test.step('3) Verify that the main page content is visible', async () => {
    await expect(homePage.mainContentHeading).toBeVisible();
  });
});
