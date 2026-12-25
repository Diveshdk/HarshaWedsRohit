/**
 * ROHAR RSVPs → Google Sheet
 *
 * Paste this whole file into the Sheet's Extensions → Apps Script editor,
 * replace PASTE-YOUR-KEY-HERE with your secret key, then deploy it as a Web app
 * (Execute as: Me, Who has access: Anyone).
 * When updating an existing script: Deploy → Manage deployments → edit (pencil)
 * → Version: New version → Deploy. This keeps the same web app link.
 *
 * Every reply becomes one new row. Values are matched to columns by their
 * header text, so you can reorder columns or add your own (e.g. "Notes").
 * Missing columns from the list below are added automatically.
 * Do not rename these headers. Download for Excel: File → Download → Microsoft Excel (.xlsx).
 */
const KEY = "PASTE-YOUR-KEY-HERE";

// [field the website sends, column header]
const COLUMNS = [
  ["receivedAt", "Received (IST)"],
  ["attending", "Attending?"],
  ["name", "Name"],
  ["phone", "Phone"],
  ["guests", "No. of guests"],
  ["guestNames", "Other guests"],
  ["functions", "Functions"],
  ["accommodation", "Accommodation needed"],
  ["travel", "Travel help needed"],
  ["arrivalBy", "Arriving by"],
  ["arrivalDay", "Arrival date"],
  ["arrivalTime", "Arrival time"],
  ["arrivalStation", "Arrival station"],
  ["arrivalTrain", "Arrival train"],
  ["returnBy", "Returning by"],
  ["returnDate", "Return date"],
  ["returnStation", "Return station"],
  ["returnTrain", "Return train"],
  ["message", "Message"],
];

function doPost(e) {
  if (!e || !e.parameter || e.parameter.key !== KEY) return reply({ ok: false, error: "bad key" });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    const headers = ensureHeaders(sheet);
    const row = headers.map((h) => {
      const col = COLUMNS.find((c) => c[1] === h);
      if (!col) return ""; // a column you added yourself
      const v = data[col[0]];
      if (typeof v === "number") return v;
      // Text starts with ' so phone numbers like +91… stay as typed.
      return "'" + String(v == null ? "" : v);
    });
    sheet.appendRow(row);
    return reply({ ok: true, version: 3 });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Makes sure every column exists, adding any missing one next to the column before it. */
function ensureHeaders(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map((c) => c[1]));
    styleHeader(sheet);
    return COLUMNS.map((c) => c[1]);
  }
  let headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
  COLUMNS.forEach((c, i) => {
    if (headers.indexOf(c[1]) !== -1) return;
    const before = i === 0 ? -1 : headers.indexOf(COLUMNS[i - 1][1]);
    const at = before === -1 ? headers.length : before + 1; // 0-based position for the new column
    if (at >= headers.length) sheet.getRange(1, headers.length + 1).setValue(c[1]);
    else {
      sheet.insertColumnBefore(at + 1);
      sheet.getRange(1, at + 1).setValue(c[1]);
    }
    headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
  });
  styleHeader(sheet);
  return headers;
}

function styleHeader(sheet) {
  sheet.getRange(1, 1, 1, sheet.getLastColumn()).setFontWeight("bold").setBackground("#f3e6cf");
  sheet.setFrozenRows(1);
}

/**
 * Opening the web app link in a browser just shows a status, so you can check it is live.
 * With the key, it also keeps the website's visitor count:
 *   ?key=…&visit=hit    adds one visitor and returns the new total
 *   ?key=…&visit=count  returns the total
 * The total is stored in Project Settings → Script properties as "visitors".
 */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.key !== KEY || !p.visit) return reply({ ok: true, service: "ROHAR RSVPs", version: 3 });
  const props = PropertiesService.getScriptProperties();
  if (p.visit === "hit") {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const n = Number(props.getProperty("visitors") || 0) + 1;
      props.setProperty("visitors", String(n));
      return reply({ ok: true, visitors: n });
    } finally {
      lock.releaseLock();
    }
  }
  return reply({ ok: true, visitors: Number(props.getProperty("visitors") || 0) });
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
