/**
 * Hexed Access — the small backend behind Hexed's approvals.
 *
 * Paste this whole file into the Apps Script editor of a Google Sheet you own
 * (Extensions > Apps Script), set ADMIN_KEY in Project Settings > Script
 * Properties, and deploy it as a Web app (Execute as: Me, Who has access:
 * Anyone). See ACCESS-SETUP.md.
 *
 * Everyone may use Hexed. Each player's script reports its username when the
 * game loads (first seen / last seen are recorded) and asks whether it has
 * been revoked. Listing players and revoking / restoring need the admin key,
 * which lives only here and in the owner's browser.
 */
const SHEET_NAME = 'Access';
const STATUSES = ['approved', 'revoked'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['Username', 'Status', 'First seen', 'Last seen']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function adminKey_() {
  return PropertiesService.getScriptProperties().getProperty('ADMIN_KEY') || '';
}

function isAdmin_(key) {
  const real = adminKey_();
  return Boolean(real) && String(key || '') === real;
}

function cleanName_(name) {
  return String(name || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 40);
}

function rowOf_(sh, name) {
  const values = sh.getDataRange().getValues();
  const wanted = name.toLowerCase();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]).toLowerCase() === wanted) return i + 1;
  }
  return 0;
}

function handle_(p) {
  const action = String(p.action || '');
  const sh = sheet_();

  if (action === 'check') {
    const user = cleanName_(p.user);
    if (!user) return { error: 'missing user' };
    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    try {
      const row = rowOf_(sh, user);
      const now = new Date();
      if (!row) {
        sh.appendRow([user, 'approved', now, now]);
        return { status: 'approved' };
      }
      sh.getRange(row, 4).setValue(now);                       // last seen
      const status = String(sh.getRange(row, 2).getValue() || 'approved').toLowerCase();
      return { status: status === 'revoked' || status === 'denied' ? 'revoked' : 'approved' };
    } finally {
      lock.releaseLock();
    }
  }

  if (!isAdmin_(p.key)) return { error: 'invalid key' };

  if (action === 'admin') return { ok: true };

  if (action === 'list') {
    const rows = sh.getDataRange().getValues().slice(1)
      .filter((r) => String(r[0]).trim())
      .map((r) => ({
        user: String(r[0]),
        status: /^(revoked|denied)$/i.test(String(r[1])) ? 'revoked' : 'approved',
        firstSeen: r[2] ? new Date(r[2]).getTime() : 0,
        lastSeen: r[3] ? new Date(r[3]).getTime() : 0
      }));
    return { users: rows };
  }

  if (action === 'set') {
    const user = cleanName_(p.user);
    const status = String(p.status || '').toLowerCase();
    if (!user || STATUSES.indexOf(status) < 0) return { error: 'bad request' };
    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    try {
      const row = rowOf_(sh, user);
      const now = new Date();
      if (!row) sh.appendRow([user, status, now, '']);
      else sh.getRange(row, 2).setValue(status);
    } finally {
      lock.releaseLock();
    }
    return { ok: true };
  }

  return { error: 'unknown action' };
}

function doGet(e) {
  let result;
  try { result = handle_((e && e.parameter) || {}); }
  catch (err) { result = { error: 'server error' }; }
  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}
