/**
 * AionOS waitlist -> Google Sheet.
 * Paste this into Extensions > Apps Script of your sheet, set the SECRET script property,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * Full steps: google-sheets/README.md
 *
 * The website POSTs { secret, email, source }. Rows: Time | Email | Source.
 * Duplicate emails are not added twice.
 */

const SHEET_NAME = "Waitlist";

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000); // one write at a time, so two signups can't clash

    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (!secret || body.secret !== secret) return json_({ ok: false, status: "unauthorized" });

    const email = String(body.email || "").trim().toLowerCase();
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json_({ ok: false, status: "invalid" });
    }
    const source = String(body.source || "website").slice(0, 40);

    const sheet = getSheet_();
    const last = sheet.getLastRow();
    if (last > 1) {
      const found = sheet
        .getRange(2, 2, last - 1, 1)
        .createTextFinder(email)
        .matchEntireCell(true)
        .findNext();
      if (found) return json_({ ok: true, status: "already" });
    }

    // A leading ' keeps Sheets from treating text like "=..." as a formula.
    sheet.appendRow([new Date(), safe_(email), safe_(source)]);
    return json_({ ok: true, status: "added" });
  } catch (err) {
    return json_({ ok: false, status: "error" });
  } finally {
    lock.releaseLock();
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["Time", "Email", "Source"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function safe_(text) {
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
