/**
 * FREE GOOGLE SHEETS BACKEND FOR SHARED LIVE ASHIRWAD WALL
 * ---------------------------------------------------------
 * Setup (takes ~3 minutes, completely free):
 *   1. Create a new Google Sheet (e.g. "Arihant & Mohini Ashirwad Wall").
 *      In Row 1, add headers:  A1: timestamp | B1: name | C1: relation | D1: message
 *   2. Click Extensions -> Apps Script.
 *   3. Delete the sample code, paste this ENTIRE file, and click Save.
 *   4. Click Deploy -> New deployment -> Select type: Web app
 *        - Execute as: Me
 *        - Who has access: Anyone
 *      Click Deploy, authorize permissions, and copy the Web app URL (ends in /exec).
 *   5. Open wedding.properties in your GitHub repo and set:
 *        enableSharedBlessings = true
 *        sharedBlessingsEndpoint = https://script.google.com/macros/s/YOUR_ID/exec
 *      Commit changes — your live Ashirwad Wall is now shared across all guests!
 */

function doGet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const rows = sheet.getDataRange().getValues();
  const blessings = [];

  // Skip header row; newest blessings first
  for (let i = rows.length - 1; i >= 1; i--) {
    const [timestamp, name, relation, message] = rows[i];
    if (!message) continue;
    blessings.push({
      timestamp: timestamp || '',
      name: String(name || 'Guest'),
      relation: String(relation || 'Well-wisher'),
      message: String(message)
    });
  }

  return ContentService
    .createTextOutput(JSON.stringify({ blessings: blessings }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const name = String(body.name || 'Guest').trim().slice(0, 120);
    const relation = String(body.relation || 'Well-wisher').trim().slice(0, 120);
    const message = String(body.message || '').trim().slice(0, 600);

    if (!message) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: 'Empty message' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([new Date().toISOString(), name, relation, message]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
