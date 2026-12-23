/**
 * Hexed Access — the small backend behind Hexed's approvals.
 *
 * Paste this whole file into the Apps Script editor of a Google Sheet you own
 * (Extensions > Apps Script), set ADMIN_KEY in Project Settings > Script
 * Properties, and deploy it as a Web app (Execute as: Me, Who has access:
 * Anyone). See ACCESS-SETUP.md.
 *
 * New players have to be approved by an admin first. Each player's script
 * reports its username when the game loads (first seen / last seen are
 * recorded) and asks for its status: pending (new, waiting for an admin),
 * approved, denied or revoked. Hexed only runs once approved; pending and
 * denied players aren't told anything. Listing players and changing statuses
 * need the admin key (ADMIN_KEY in Project Settings > Script Properties),
 * which lives only here and in the admins' browsers.
 */
const SHEET_NAME = 'Access';
const STATUSES = ['pending', 'approved', 'denied', 'revoked'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['Username', 'Status', 'First seen', 'Last seen', 'User ID', 'Past names']);
    sh.setFrozenRows(1);
  }
  // Sheets made before User ID was tracked: add the two new headers.
  if (!sh.getRange(1, 5).getValue()) sh.getRange(1, 5, 1, 2).setValues([['User ID', 'Past names']]);
  return sh;
}

function adminKey_() {
  return PropertiesService.getScriptProperties().getProperty('ADMIN_KEY') || '';
}

function isAdmin_(key) {
  const real = adminKey_();
  return Boolean(real) && String(key || '') === real;
}

// A status as stored in the Sheet (a blank cell is an older, approved row).
function statusOf_(v) {
  const s = String(v || '').trim().toLowerCase();
  return STATUSES.indexOf(s) >= 0 ? s : 'approved';
}

function cleanName_(name) {
  return String(name || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 40);
}

function cleanId_(id) {
  return String(id || '').replace(/[^\w-]/g, '').slice(0, 64);
}

// The player's row: found by user ID first (it survives name changes), then
// by name for rows that don't have an ID yet.
function rowOf_(sh, name, id) {
  const values = sh.getDataRange().getValues();
  if (id) {
    for (let i = 1; i < values.length; i++) {
      if (String(values[i][4]) === id) return i + 1;
    }
  }
  const wanted = String(name || '').toLowerCase();
  if (!wanted) return 0;
  for (let i = 1; i < values.length; i++) {
    const rowId = String(values[i][4] || '');
    if (String(values[i][0]).toLowerCase() === wanted && (!id || !rowId)) return i + 1;
  }
  return 0;
}

function handle_(p) {
  const action = String(p.action || '');
  const sh = sheet_();

  if (action === 'check') {
    const user = cleanName_(p.user);
    const id = cleanId_(p.id);
    if (!user) return { error: 'missing user' };
    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    try {
      const row = rowOf_(sh, user, id);
      const now = new Date();
      if (!row) {
        // Someone new: waiting for an admin.
        sh.appendRow([user, 'pending', now, now, id, '']);
        return { status: 'pending' };
      }
      const cur = sh.getRange(row, 1, 1, 6).getValues()[0];
      if (id && !cur[4]) sh.getRange(row, 5).setValue(id);
      if (String(cur[0]).toLowerCase() !== user.toLowerCase()) { // they changed their name
        const past = String(cur[5] || '').split(', ').filter(Boolean);
        if (past.indexOf(String(cur[0])) < 0) past.push(String(cur[0]));
        sh.getRange(row, 1).setValue(user);
        sh.getRange(row, 6).setValue(past.join(', '));
      }
      sh.getRange(row, 4).setValue(now);                       // last seen
      return { status: statusOf_(sh.getRange(row, 2).getValue()) };
    } finally {
      lock.releaseLock();
    }
  }

  // Hexed Cinema: YouTube search. Needs the "YouTube Data API v3" service
  // added in this Apps Script project (Services, +). Results are cached for
  // 6 hours so repeated searches don't use up the daily allowance.
  if (action === 'yt') {
    const q = String(p.q || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 80);
    if (!q) return { error: 'missing q' };
    const cache = CacheService.getScriptCache();
    const ck = 'yt:' + q.toLowerCase();
    const hit = cache.get(ck);
    if (hit) return JSON.parse(hit);
    if (typeof YouTube === 'undefined') return { error: 'search not set up' };
    const r = YouTube.Search.list('snippet', { q: q, maxResults: 12, type: 'video', videoEmbeddable: 'true', safeSearch: 'moderate' });
    const items = (r.items || []).filter(function (i) { return i.id && i.id.videoId; }).map(function (i) {
      const th = i.snippet.thumbnails || {};
      return { id: i.id.videoId, title: i.snippet.title, channel: i.snippet.channelTitle, thumb: (th.medium || th.default || {}).url || '' };
    });
    const out = { items: items };
    cache.put(ck, JSON.stringify(out), 21600);
    return out;
  }

  if (!isAdmin_(p.key)) return { error: 'invalid key' };

  if (action === 'admin') return { ok: true };

  if (action === 'list') {
    const rows = sh.getDataRange().getValues().slice(1)
      .filter((r) => String(r[0]).trim())
      .map((r) => ({
        user: String(r[0]),
        status: statusOf_(r[1]),
        firstSeen: r[2] ? new Date(r[2]).getTime() : 0,
        lastSeen: r[3] ? new Date(r[3]).getTime() : 0,
        id: String(r[4] || ''),
        pastNames: String(r[5] || '')
      }));
    return { users: rows };
  }

  if (action === 'set') {
    const user = cleanName_(p.user);
    const id = cleanId_(p.id);
    const status = String(p.status || '').toLowerCase();
    if (!user || STATUSES.indexOf(status) < 0) return { error: 'bad request' };
    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    try {
      const row = rowOf_(sh, user, id);
      const now = new Date();
      if (!row) sh.appendRow([user, status, now, '', id, '']);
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
