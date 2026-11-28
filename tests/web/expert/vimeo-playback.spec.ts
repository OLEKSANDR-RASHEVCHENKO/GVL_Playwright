import { test, expect } from '../../../fixtures/pageFixtures';
import { Helper } from '../../../utils/helper';

// Prüft die Vimeo-Einwilligung, die tatsächliche Wiedergabe und die verfügbaren Bedienelemente des Players.
test('EXP-001 Vimeo consent and playback @master @regression @expert @web', async ({
  page, homePage, artistVideoPage,
}, testInfo) => {
  const homeUrl = Helper.getWebsiteUrl();

  // Lehnt optionale Cookies ab, folgt dem Zielgruppenlink und prüft URL und Überschrift des Künstler*innenbereichs.
  await test.step('1) Open the artists page through the homepage audience link', async () => {
    await homePage.open(homeUrl);
    await homePage.rejectOptionalCookies();
    await homePage.openArtistAudiencePage();
    await expect(page).toHaveURL(new URL('/kuenstlerinnen', homeUrl).href);
    await expect(homePage.sectionHeading('Künstler*innen')).toBeVisible();
  });

  // Prüft Sprungmarke, Überschrift und Vorschau und dokumentiert den Einwilligungshinweis ohne geladenen iframe.
  await test.step('2) Open the explanatory video section and verify consent', async () => {
    await artistVideoPage.openSection();
    await expect(page).toHaveURL(new URL('/kuenstlerinnen#erkl_rvideo', homeUrl).href);
    await expect(artistVideoPage.heading).toBeVisible();
    await expect(artistVideoPage.preview).toBeVisible();
    await expect(artistVideoPage.iframe).toHaveCount(0);
    await artistVideoPage.revealConsent();
    await expect(artistVideoPage.loadLink).toBeVisible();
    await expect(artistVideoPage.privacyNotice).toBeVisible();
    await testInfo.attach('Vimeo consent', { body: await artistVideoPage.preview.screenshot(), contentType: 'image/png' });
    await expect(artistVideoPage.iframe).toHaveCount(0);
  });

  // Erteilt die Einwilligung und prüft, ob der Vimeo-Player geladen wird und Mediendaten bereitstellt.
  await test.step('3) Accept consent and verify Vimeo player readiness', async () => {
    const status = await artistVideoPage.load();
    await expect(artistVideoPage.iframe).toBeVisible();
    // Dokumentiert den iframe, den HTTP-Status und einen möglichen Verbindungsfehler.
    await testInfo.attach('Vimeo iframe', { body: await artistVideoPage.iframe.screenshot(), contentType: 'image/png' });
    const restriction = await artistVideoPage.playerError.isVisible();
    await testInfo.attach('Vimeo load diagnostics', {
      body: JSON.stringify({ status, restriction }, null, 2),
      contentType: 'application/json',
    });
    // Prüft den HTTP-Erfolg, das Fehlen einer Verbindungssperre und die Verfügbarkeit von Mediendaten.
    expect(status, 'Vimeo embed must return a successful response').toBeGreaterThanOrEqual(200);
    expect(status, 'Vimeo embed must return a successful response').toBeLessThan(300);
    expect(restriction, 'Vimeo must render the player without a connection restriction').toBe(false);
    await artistVideoPage.waitForMedia();
    await expect.poll(async () => (await artistVideoPage.state()).ready).toBeGreaterThanOrEqual(2);
  });

  // Startet das Video, prüft den Fortschritt der Wiedergabeposition und erstellt einen Screenshot.
  await test.step('4) Start playback and verify that media time progresses', async () => {
    const start = (await artistVideoPage.state()).time;
    await artistVideoPage.play();
    await expect.poll(async () => (await artistVideoPage.state()).time).toBeGreaterThan(start + 0.25);
    expect((await artistVideoPage.state()).paused).toBe(false);
    await testInfo.attach('Vimeo playback', { body: await artistVideoPage.iframe.screenshot(), contentType: 'image/png' });
  });

  // Prüft, dass die Wiedergabeposition beim Pausieren stehen bleibt und nach dem Fortsetzen weiterläuft.
  await test.step('5) Verify that pausing freezes time and resuming advances it', async () => {
    await artistVideoPage.pause();
    const paused = await artistVideoPage.state();
    expect(paused.paused).toBe(true);
    expect(await artistVideoPage.staysPaused(paused.time)).toBe(true);
    await artistVideoPage.play();
    await expect.poll(async () => (await artistVideoPage.state()).time).toBeGreaterThan(paused.time + 0.25);
    expect((await artistVideoPage.state()).paused).toBe(false);
  });

  // Prüft den Positionswechsel, die Stummschaltung, die Lautstärke und den Vollbildmodus.
  await test.step('6) Verify supported seek, mute, volume and fullscreen controls', async () => {
    await artistVideoPage.pause();
    const state = await artistVideoPage.state();
    // Springt bei ausreichend großem Bereich zu einer anderen Position und prüft die Zielposition.
    if (state.seekStart !== null && state.seekEnd !== null && state.seekEnd - state.seekStart > 2) {
      const midpoint = (state.seekStart + state.seekEnd) / 2;
      const target = Math.abs(midpoint - state.time) > 1 ? midpoint : state.seekStart;
      await artistVideoPage.seek(target);
      await expect.poll(async () => (await artistVideoPage.state()).time).toBeCloseTo(target, 1);
    } else {
      testInfo.annotations.push({ type: 'media capability', description: 'No usable seek range reported' });
    }

    // Schaltet den Ton aus und wieder ein und prüft beide Zustände.
    await artistVideoPage.mute(true);
    expect((await artistVideoPage.state()).muted).toBe(true);
    await artistVideoPage.mute(false);
    expect((await artistVideoPage.state()).muted).toBe(false);

    // Prüft eine geänderte Lautstärke und stellt anschließend den ursprünglichen Wert wieder her.
    const volume = state.volume > 0.5 ? 0.4 : 0.8;
    await artistVideoPage.setVolume(volume);
    expect((await artistVideoPage.state()).volume).toBeCloseTo(volume);
    await artistVideoPage.setVolume(state.volume);

    // Aktiviert und beendet den Vollbildmodus, sofern der iframe ihn unterstützt.
    if (state.fullscreenEnabled) {
      await artistVideoPage.setFullscreen(true);
      await expect.poll(async () => (await artistVideoPage.state()).fullscreen).toBe(true);
      await artistVideoPage.setFullscreen(false);
      await expect.poll(async () => (await artistVideoPage.state()).fullscreen).toBe(false);
    } else {
      testInfo.annotations.push({ type: 'media capability', description: 'Fullscreen unavailable in the iframe' });
    }
    // Hängt den abschließenden Medienzustand an den Testbericht an.
    await testInfo.attach('Vimeo media diagnostics', {
      body: JSON.stringify(await artistVideoPage.state(), null, 2),
      contentType: 'application/json',
    });
  });
});
