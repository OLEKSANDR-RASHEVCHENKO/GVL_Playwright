import { test, expect } from '../../../fixtures/pageFixtures';
import { Helper } from '../../../utils/helper';

// Legt für drei Dokumente die erwartete Kategorie, den Linknamen und den PDF-Dateinamen fest.
const documents = [
  { category: 'GVL Allgemein', name: 'Liste der Gesellschafter', filename: 'Liste der Gesellschafter_30.03.2023.pdf' },
  { category: 'GVL Allgemein', name: 'GVL - Gesellschaftsvertrag Stand 02.12.2024', filename: 'GVL - Gesellschaftsvertrag Stand 02.12.2024.pdf' },
  { category: 'Wahrnehmungsverträge Muster', name: 'Wahrnehmungsvertrag Künstler*innen - Muster', filename: '20260610_Wahrnehmungsvertrag_Künstler_v.9.0_de_0.pdf' },
] as const;

// Prüft die Erreichbarkeit, Dateinamen, grundlegende PDF-Struktur und angezeigte Größe der drei Dokumente.
test('EXP-005 PDF document integrity @master @regression @expert @web', async ({ homePage, documentsPage }, testInfo) => {
  // Öffnet die Dokumentenübersicht über einen Schnelllink und prüft ihre Überschrift.
  await test.step('1) Open Dokumente from the homepage quick links', async () => {
    await homePage.open(Helper.getWebsiteUrl());
    await homePage.rejectOptionalCookies();
    await homePage.openDocumentsQuickLink();
    await expect(documentsPage.heading).toBeVisible();
  });

  // Führt dieselben Integritätsprüfungen für jedes konfigurierte Dokument aus.
  for (const { category, name, filename } of documents) {
    await test.step(`Open ${name} and verify the PDF`, async () => {
      // Öffnet die Kategorie, prüft die Sichtbarkeit des Links und erstellt einen Screenshot.
      await documentsPage.openCategory(category, name);
      const link = documentsPage.document(name);
      await expect(link).toBeVisible();
      await testInfo.attach(`${name} document link`, { body: await link.screenshot(), contentType: 'image/png' });

      // Prüft HTTP-Status und MIME-Typ der Navigation und des Dateiabrufs sowie Tab-URL, Dateinamen und PDF-Kopfzeile.
      const pdf = await documentsPage.openPdf(name);
      expect(pdf.navigationStatus).toBe(200);
      expect(pdf.navigationType).toMatch(/^application\/pdf\b/i);
      expect(pdf.status).toBe(200);
      expect(pdf.contentType).toMatch(/^application\/pdf\b/i);
      expect(pdf.tabUrl).toBe(pdf.url);
      expect(decodeURIComponent(new URL(pdf.url).pathname.split('/').pop() ?? '')).toBe(filename);
      expect(pdf.bytes.length).toBeGreaterThan(0);
      expect(pdf.bytes.subarray(0, 8).toString('ascii')).toMatch(/^%PDF-\d\.\d$/);

      // Prüft den Dateiendmarker und ob der Querverweiszeiger auf eine Tabelle oder ein Objekt innerhalb der Datei zeigt.
      const trailer = /startxref\s+(\d+)\s+%%EOF\s*$/.exec(pdf.bytes.subarray(-1024).toString('latin1'));
      expect(trailer, 'PDF must have a cross-reference pointer and end marker').not.toBeNull();
      const offset = Number(trailer?.[1]);
      expect(offset).toBeGreaterThan(0);
      expect(offset).toBeLessThan(pdf.bytes.length);
      expect(pdf.bytes.subarray(offset, offset + 64).toString('latin1')).toMatch(/^(?:xref\b|\d+\s+\d+\s+obj\b)/);

      // Rechnet die Byteanzahl in die angezeigte Dezimaleinheit um und vergleicht die gerundete Größe mit der Beschriftung.
      const size = /\(PDF\s*\|\s*(\d+(?:[.,]\d+)?)\s*(KB|MB)\s*\)/i.exec(pdf.sizeLabel);
      expect(size, 'Document must show a PDF size in KB or MB').not.toBeNull();
      const label = size![1].replace(',', '.');
      const decimals = label.split('.')[1]?.length ?? 0;
      const divisor = size![2].toUpperCase() === 'MB' ? 1_000_000 : 1_000;
      expect((pdf.bytes.length / divisor).toFixed(decimals)).toBe(label);

      // Hängt die PDF-Datei und die Integritätsdaten an den Testbericht an.
      await testInfo.attach(filename, { body: pdf.bytes, contentType: 'application/pdf' });
      await testInfo.attach(`${name} integrity details`, {
        body: JSON.stringify({ url: pdf.url, byteLength: pdf.bytes.length, displayedSize: pdf.sizeLabel, crossReferenceOffset: offset }, null, 2),
        contentType: 'application/json',
      });
    });
  }
});
