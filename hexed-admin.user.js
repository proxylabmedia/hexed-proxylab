// ==UserScript==
// @name         Hexed Admin by PrøxyLAB
// @namespace    https://github.com/proxylabmedia/hexed-proxylab
// @version      1.1.0
// @description  Admins only: approve new Hexed players, see who uses Hexed and revoke or restore them, from the in-game Settings menu.
// @author       PrøxyLAB
// @match        https://miplanetgame.com/*
// @match        https://*.miplanetgame.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_xmlhttpRequest
// @connect      script.google.com
// @connect      script.googleusercontent.com
// @connect      firebaseio.com
// @run-at       document-idle
// @downloadURL  https://raw.githubusercontent.com/proxylabmedia/hexed-proxylab/main/hexed-admin.user.js
// @updateURL    https://raw.githubusercontent.com/proxylabmedia/hexed-proxylab/main/hexed-admin.user.js
// ==/UserScript==

/*
 * Adds a "Hexed Access" button to the game's Settings window (bottom-right
 * gear). It opens a panel in that same window, so Hexed themes it like every
 * other panel. Nothing here is secret: every action needs the owner's admin
 * key, which is checked by the owner's Apps Script and kept only in this
 * userscript's own storage (never in the page, never in this file).
 */
(function () {
  'use strict';
  const ACCESS_URL = 'https://script.google.com/macros/s/AKfycbyYnA0qd47WnTfwOPAvSeroX6Blv7bZBwMkj-45dnu8z4s1MEZuANqZe1OKaoQl6Jcbog/exec';
  const KEY = 'hexed_admin_key';
  const SEEN = 'hexed_admin_seen_at';
  const get = (k, d) => { try { return GM_getValue(k, d); } catch (_) { return d; } };
  const put = (k, v) => { try { GM_setValue(k, v); } catch (_) {} };
  const drop = (k) => { try { GM_deleteValue(k); } catch (_) {} };
  // Tell the main Hexed script (shared page localStorage) that this browser
  // is the owner, so it never pings the backend for its own 24/7 account.
  const setOwner = (on) => { try { if (on) localStorage.setItem('hexed_owner', '1'); else localStorage.removeItem('hexed_owner'); } catch (_) {} };

  const viaManager = (url) => new Promise((resolve, reject) => {
    GM_xmlhttpRequest({
      method: 'GET', url, timeout: 20000, anonymous: true,
      onload: (r) => { try { resolve(JSON.parse(r.responseText)); } catch (e) { reject(e); } },
      onerror: reject, ontimeout: reject, onabort: reject
    });
  });
  const call = async (params) => {
    if (!ACCESS_URL) throw new Error('Hexed Access isn’t set up yet.');
    const url = ACCESS_URL + '?' + new URLSearchParams(params);
    if (typeof GM_xmlhttpRequest === 'function') {
      try { return await viaManager(url); } catch (_) { /* fall back to fetch */ }
    }
    const res = await fetch(url, { credentials: 'omit', cache: 'no-store' });
    return res.json();
  };

  // Your own account, read from the game itself (no name in this file), so
  // your own row is left out of the lists.
  let mine = null;
  const loadMine = () => mine ? Promise.resolve(mine)
    : fetch('/api/me', { credentials: 'same-origin', cache: 'no-store' })
      .then((r) => r.json())
      .then((r) => {
        const u = (r && r.user) || {};
        mine = { id: String(u.id || u._id || u.userId || ''), name: String(u.name || u.username || '').trim().toLowerCase() };
        return mine;
      })
      .catch(() => ({ id: '', name: '' }));
  // Test check-ins (id "test123", name "Hexed test (delete me)") never show.
  // Also the "Tester" check-in from a test run (that name, no account ID).
  const isTest = (u) => String(u.id || '').toLowerCase() === 'test123' || /^hexed test\b/i.test(String(u.user || '')) ||
    (String(u.user || '').trim().toLowerCase() === 'tester' && !String(u.id || '').trim());
  const notMe = (u) => !isTest(u) && (!mine || !mine.name || String(u.user).toLowerCase() !== mine.name);

  const el = (tag, css, text) => {
    const n = document.createElement(tag);
    if (css) n.style.cssText = css;
    if (text != null) n.textContent = text;
    return n;
  };
  const gameButton = (text, fn, red) => {
    const b = el('button', '', text);
    b.type = 'button';
    if (red) {
      // Flat red like the panel's X: black edge, no light rim.
      const flat = { 'background': '#D9363E', 'background-image': 'none', 'color': '#fff', '-webkit-text-fill-color': '#fff',
        'border': '1px solid #000', 'box-shadow': 'none', 'outline': 'none' };
      const paint = () => { for (const k in flat) b.style.setProperty(k, flat[k], 'important'); };
      paint();
      // Hexed's theme re-skins buttons as the panel changes; keep this one flat.
      new MutationObserver(() => { if (b.style.getPropertyValue('box-shadow') !== 'none' || b.style.getPropertyValue('border') !== '1px solid rgb(0, 0, 0)') paint(); })
        .observe(b, { attributes: true, attributeFilter: ['style'] });
    }
    b.onclick = fn;
    return b;
  };
  // Compact buttons for the player rows (kept against Hexed's re-skinning).
  const small = (b) => {
    const size = { 'flex-grow': '0', 'flex-shrink': '0', 'padding': '3px 10px', 'min-height': '0px', 'height': 'auto', 'min-width': '0px',
      'width': 'auto', 'font-size': '11px', 'line-height': '1.3', 'border-radius': '6px', 'margin': '0px' };
    const paint = () => { for (const k in size) if (b.style.getPropertyValue(k) !== size[k]) b.style.setProperty(k, size[k], 'important'); };
    paint();
    new MutationObserver(paint).observe(b, { attributes: true, attributeFilter: ['style'] });
  };
  const ago = (t) => {
    if (!t) return '—';
    const m = Math.max(0, Math.round((Date.now() - t) / 60000));
    if (m < 1) return 'just now';
    if (m < 60) return m + ' min ago';
    const h = Math.round(m / 60);
    if (h < 24) return h + ' h ago';
    return Math.round(h / 24) + ' d ago';
  };

  // ---- New players since this admin last opened the panel ------------------
  // Fetched the moment a new player pings (see below), and every 2 minutes as
  // a backup. Anyone new shows in a notice that stays on screen until the
  // Hexed Access panel is opened.
  let newCount = 0, newNames = [], newPending = 0;
  const refreshCount = () => {
    const key = get(KEY, '');
    if (!key || !ACCESS_URL) return;
    loadMine().then(() => call({ action: 'list', key })).then((r) => {
      if (!r || !r.users) return;
      setOwner(true);
      const seen = +get(SEEN, 0);
      const fresh = r.users.filter(notMe).filter((u) => (u.firstSeen || 0) > seen).sort((a, b) => (b.firstSeen || 0) - (a.firstSeen || 0));
      newCount = fresh.length;
      newNames = fresh.map((u) => String(u.user));
      newPending = fresh.filter((u) => u.status === 'pending').length;
      const b = document.getElementById('hexed-admin-open');
      if (b) b.textContent = label();
      notice();
    }).catch(() => {});
  };
  const label = () => newCount ? `"Hexed" Access (${newCount} new)` : '"Hexed" Access';
  refreshCount();
  setInterval(refreshCount, 2 * 60 * 1000);       // backup only: new players also ping the admins live (below)
  // Live: a new player's Hexed pings the cinema database the moment they first
  // check in (just a timestamp), so the notice shows at once, not at the next
  // backup check.
  const PING_URL = 'https://hexed-cinema-default-rtdb.firebaseio.com/cinema_clock/hexednew.json';
  let pingSource = null, pingSeen = null;
  const listen = () => {
    if (pingSource || !get(KEY, '') || typeof EventSource !== 'function') return;
    try {
      pingSource = new EventSource(PING_URL);
      pingSource.addEventListener('put', (ev) => {
        let at = null; try { at = JSON.parse(ev.data).data; } catch (_) {}
        if (pingSeen === null) { pingSeen = at; return; }        // the value already there when we started
        if (at !== pingSeen) { pingSeen = at; refreshCount(); }
      });
      pingSource.onerror = () => { try { pingSource.close(); } catch (_) {} pingSource = null; setTimeout(listen, 30000); };
    } catch (_) { pingSource = null; }
  };
  listen();
  setInterval(listen, 60 * 1000);

  // The notice: the same card as Hexed's update notice, in glowing red, in the
  // middle of the screen. No close button: it goes away only when this admin
  // opens the Hexed Access panel.
  let noticeHost = null, noticeRoot = null;
  function notice() {
    if (!newCount) { if (noticeHost) { noticeHost.remove(); noticeHost = null; } return; }
    if (!noticeHost) {
      noticeHost = el('div');
      noticeHost.id = 'hexed-admin-notice';
      noticeHost.setAttribute('data-html2canvas-ignore', 'true');
      noticeRoot = noticeHost.attachShadow({ mode: 'open' });
      noticeRoot.innerHTML = `<style>
        :host { all: initial; }
        .card { --acc: #E5484D; position: fixed; left: 50%; top: 50%; z-index: 2147483647; display: flex; align-items: center; gap: 13px;
          width: max-content; max-width: calc(100vw - 24px); box-sizing: border-box; padding: 12px 12px 12px 14px;
          background: #242424; color: #fff; border: 1px solid #000; border-radius: 14px;
          box-shadow: 0 0 0 1px var(--acc) inset, 0 0 14px rgba(229,72,77,.55), 0 14px 36px rgba(0,0,0,.5);
          font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
          transform: translate(-50%, -50%); animation: up .38s cubic-bezier(.2,1.2,.4,1) both, glow 1.8s ease-in-out .4s infinite; }
        @keyframes up { from { opacity: 0; transform: translate(-50%, -50%) scale(.9); } }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 0 1px var(--acc) inset, 0 0 10px rgba(229,72,77,.45), 0 14px 36px rgba(0,0,0,.5); }
          50% { box-shadow: 0 0 0 1px #ff6b6f inset, 0 0 22px rgba(229,72,77,.95), 0 0 44px rgba(229,72,77,.5), 0 14px 36px rgba(0,0,0,.5); } }
        .icon { flex: none; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center;
          background: color-mix(in srgb, var(--acc) 18%, transparent); border: 1px solid color-mix(in srgb, var(--acc) 55%, #000); }
        .icon svg { width: 18px; height: 18px; filter: drop-shadow(0 0 4px rgba(229,72,77,.7)); }
        .text { min-width: 0; }
        .t { font-size: 14px; font-weight: 800; line-height: 1.2; color: #ff8a8d; }
        .d { margin-top: 3px; font-size: 12px; font-weight: 600; color: #b8b8b8; line-height: 1.3; }
        .go { flex: none; margin-left: 4px; padding: 8px 14px; border: 1px solid #000; border-radius: 9px; cursor: pointer;
          background: var(--acc); color: #fff; font: 800 13px system-ui, -apple-system, "Segoe UI", Arial, sans-serif; }
        .go:hover { filter: brightness(1.1); }
        /* In the game's notification stack: same card, the stack's width. */
        .card.stacked { position: relative; left: auto; bottom: auto; z-index: auto; width: 100%; max-width: none; transform: none;
          animation: inStack .32s cubic-bezier(.2,1.2,.4,1) both, glow 1.8s ease-in-out .4s infinite; }
        @keyframes inStack { from { opacity: 0; transform: translateX(24px); } }
        .card.stacked { gap: 10px; padding: 10px 8px 10px 11px; }
        .card.stacked .text { flex: 1; min-width: 0; }
        .card.stacked .icon { width: 30px; height: 30px; }
        .card.stacked .icon svg { width: 15px; height: 15px; }
        .card.stacked .t { font-size: 13.5px; white-space: nowrap; }
        .card.stacked .d { font-size: 11.5px; }
        .card.stacked .go { padding: 7px 11px; font-size: 12.5px; margin-left: 0; }
        @media (prefers-reduced-motion: reduce) { .card, .card.stacked { animation: none; } }
      </style>
      <div class="card" role="alert">
        <div class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="#E5484D" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="9.5" cy="8" r="3.6"/><path d="M3 20c.6-3.6 3.3-5.6 6.5-5.6s5.9 2 6.5 5.6"/><path d="M19 8v6M16 11h6"/></svg></div>
        <div class="text"><div class="t"></div><div class="d"></div></div>
        <button class="go" type="button">Open Hexed Access</button>
      </div>`;
      noticeRoot.querySelector('.go').onclick = openFromNotice;
    }
    const who = newNames.slice(0, 3).join(', ') + (newNames.length > 3 ? ` and ${newNames.length - 3} more` : '');
    noticeRoot.querySelector('.t').textContent = newCount === 1 ? 'New player on Hexed' : `${newCount} new players on Hexed`;
    noticeRoot.querySelector('.d').textContent = who + (newPending ? (newPending === newCount ? ' · waiting for approval' : ` · ${newPending} waiting for approval`) : '');
    // In the middle of the screen, over everything.
    if (noticeHost.parentElement !== document.body) (document.body || document.documentElement).appendChild(noticeHost);
  }
  // The notice's button: the game's Settings window, straight to Hexed Access.
  function openFromNotice() {
    const open = document.querySelector('.mp-dialog.mp-view-settings');
    if (open) { openPanel(open); return; }
    const gear = document.getElementById('settings-button');
    if (gear) gear.click();
    let tries = 0;
    const wait = setInterval(() => {
      const box = document.querySelector('.mp-dialog.mp-view-settings');
      if (box || ++tries > 40) { clearInterval(wait); if (box) openPanel(box); }
    }, 100);
  }

  // ---- The button in Settings
  const addButton = (box) => {
    if (box.querySelector('#hexed-admin-open')) return;
    const b = gameButton(label(), () => openPanel(box));
    b.id = 'hexed-admin-open';
    // Its own row under all the Settings buttons, centered left-to-right and
    // halfway between those buttons and the bottom of the window.
    const wrap = el('div', 'display:flex;justify-content:center;align-items:center;width:100%');
    wrap.id = 'hexed-admin-row';
    wrap.append(b);
    box.append(wrap);
    const pb = parseFloat(getComputedStyle(box).paddingBottom) || 16;
    wrap.style.padding = pb + 'px 0';
    wrap.style.marginBottom = -pb + 'px';
  };
  new MutationObserver(() => {
    const box = document.querySelector('.mp-dialog.mp-view-settings');
    if (box && !box.dataset.hexedAdmin) addButton(box);
  }).observe(document.body, { childList: true, subtree: true });

  // ---- The panel, drawn inside the Settings window
  function openPanel(box) {
    box.dataset.hexedAdmin = '1';
    newCount = 0; newNames = []; notice();
    const head = box.querySelector(':scope > header');
    const h2 = head && head.querySelector('h2');
    if (h2) h2.textContent = '"Hexed" Access';
    box.setAttribute('aria-label', '"Hexed" Access');
    [...box.children].forEach((c) => { if (c !== head) c.remove(); });
    const body = el('div', 'display:flex;flex-direction:column;gap:6px;min-width:min(340px,80vw);max-height:60vh;overflow:auto');
    box.append(body);
    if (get(KEY, '')) fill(body); else askKey(body);
  }

  function askKey(body) {
    body.replaceChildren();
    body.append(el('p', 'margin:4px 0', 'Enter your admin key to manage who uses Hexed.'));
    const input = el('input');
    input.type = 'password';
    input.placeholder = 'Admin key';
    input.autocomplete = 'off';
    const msg = el('p', 'margin:2px 0;font-size:12px');
    const go = async () => {
      const key = input.value.trim();
      if (!key) return;
      msg.textContent = 'Checking…';
      try {
        const r = await call({ action: 'admin', key });
        if (r && r.ok) { put(KEY, key); setOwner(true); fill(body); refreshCount(); }
        else msg.textContent = 'Invalid admin key.';
      } catch (e) { msg.textContent = e.message || 'Couldn’t reach Hexed Access.'; }
    };
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    body.append(input, gameButton('Unlock', go), msg);
    input.focus();
  }

  async function fill(body) {
    const key = get(KEY, '');
    body.replaceChildren(el('p', 'margin:4px 0', 'Loading…'));
    let r;
    try { r = await call({ action: 'list', key }); setOwner(true); }
    catch (e) { body.replaceChildren(el('p', '', e.message || 'Couldn’t reach Hexed Access.'), gameButton('Try again', () => fill(body))); return; }
    if (!r || !r.users) { drop(KEY); askKey(body); return; }
    put(SEEN, Date.now());
    newCount = 0;
    await loadMine();
    const users = r.users.filter(notMe);
    body.replaceChildren();
    // Hexed checks in every 5 minutes while the game is open.
    const online = (u) => u.lastSeen && Date.now() - u.lastSeen < 7 * 60 * 1000;
    const active = users.filter((u) => u.status === 'approved');
    // [title, players, buttons: [label, new status, red]]
    const groups = [
      ['Waiting for approval', users.filter((u) => u.status === 'pending'), [['Approve', 'approved', false], ['Deny', 'denied', true]]],
      ['Hexed Online', active.filter(online), [['Revoke', 'revoked', true]]],
      ['Everyone who has used Hexed', active, [['Revoke', 'revoked', true]]],
      ['Denied', users.filter((u) => u.status === 'denied'), [['Approve', 'approved', false]]],
      ['Revoked', users.filter((u) => u.status === 'revoked'), [['Restore', 'approved', false]]]
    ];
    for (const [title, list, buttons] of groups) {
      body.append(el('h3', 'margin:8px 0 2px;font-size:14px', `${title} (${list.length})`));
      if (!list.length) body.append(el('p', 'margin:0 0 4px;font-size:12px;opacity:.75', 'Nobody'));
      list.sort((a, b) => (b.lastSeen || 0) - (a.lastSeen || 0)).forEach((u) => {
        const row = el('div', 'display:flex;align-items:center;gap:8px;padding:4px 6px 4px 8px;border:1px solid rgba(128,128,128,.35);border-radius:8px;background:rgba(128,128,128,.12)');
        const info = el('div', 'flex:1;min-width:0');
        const name = el('div', 'font-weight:bold;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap', u.user);
        if (online(u) && u.status === 'approved') {
          const dot = el('span', 'display:inline-block;width:8px;height:8px;margin-right:6px;border-radius:50%;background:#3ccf5a;box-shadow:0 0 4px #3ccf5a;vertical-align:1px');
          dot.title = 'Hexed Online';
          name.prepend(dot);
        }
        if (u.pastNames) name.append(el('span', 'font-weight:normal;font-size:10px;opacity:.7;margin-left:6px', `(was ${u.pastNames})`));
        info.append(
          name,
          el('div', 'font-size:10px;opacity:.75;overflow:hidden;text-overflow:ellipsis;white-space:nowrap', online(u) && u.status === 'approved' ? `Online · first ${ago(u.firstSeen)}` : `Last seen ${ago(u.lastSeen)} · first ${ago(u.firstSeen)}`)
        );
        row.append(info);
        const btns = buttons.map(([action, next, red]) => {
          const b = gameButton(action, async () => {
            btns.forEach((x) => { x.disabled = true; });
            try { await call({ action: 'set', user: u.user, id: u.id || '', status: next, key }); }
            catch (_) {}
            fill(body);
          }, red);
          small(b);
          row.append(b);
          return b;
        });
        body.append(row);
      });
    }
    const tools = el('div', 'display:flex;gap:8px;margin-top:8px');
    tools.append(gameButton('Refresh', () => fill(body)), gameButton('Forget key', () => { drop(KEY); setOwner(false); askKey(body); }));
    body.append(tools);
  }
})();
