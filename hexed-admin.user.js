// ==UserScript==
// @name         Hexed Admin by PrøxyLAB
// @namespace    https://github.com/proxylabmedia/hexed-proxylab
// @version      1.0.3
// @description  Owner-only: see who uses Hexed and revoke or restore them, from the in-game Settings menu.
// @author       PrøxyLAB
// @match        https://miplanetgame.com/*
// @match        https://*.miplanetgame.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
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

  const call = async (params) => {
    if (!ACCESS_URL) throw new Error('Hexed Access isn’t set up yet.');
    const res = await fetch(ACCESS_URL + '?' + new URLSearchParams(params), { credentials: 'omit', cache: 'no-store' });
    return res.json();
  };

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
  const ago = (t) => {
    if (!t) return '—';
    const m = Math.max(0, Math.round((Date.now() - t) / 60000));
    if (m < 1) return 'just now';
    if (m < 60) return m + ' min ago';
    const h = Math.round(m / 60);
    if (h < 24) return h + ' h ago';
    return Math.round(h / 24) + ' d ago';
  };

  // ---- Count of players who started using Hexed since the panel was last opened
  let newCount = 0;
  const refreshCount = () => {
    const key = get(KEY, '');
    if (!key || !ACCESS_URL) return;
    call({ action: 'list', key }).then((r) => {
      if (!r || !r.users) return;
      const seen = +get(SEEN, 0);
      newCount = r.users.filter((u) => (u.firstSeen || 0) > seen).length;
      const b = document.getElementById('hexed-admin-open');
      if (b) b.textContent = label();
    }).catch(() => {});
  };
  const label = () => newCount ? `Hexed Access (${newCount} new)` : 'Hexed Access';
  refreshCount();
  setInterval(refreshCount, 60 * 1000);

  // ---- The button in Settings
  const addButton = (box) => {
    if (box.querySelector('#hexed-admin-open')) return;
    const b = gameButton(label(), () => openPanel(box));
    b.id = 'hexed-admin-open';
    const logout = [...box.querySelectorAll('button')].find((x) => /^log out$/i.test(x.textContent.trim()));
    if (logout) logout.before(b); else box.append(b);
  };
  new MutationObserver(() => {
    const box = document.querySelector('.mp-dialog.mp-view-settings');
    if (box && !box.dataset.hexedAdmin) addButton(box);
  }).observe(document.body, { childList: true, subtree: true });

  // ---- The panel, drawn inside the Settings window
  function openPanel(box) {
    box.dataset.hexedAdmin = '1';
    const head = box.querySelector(':scope > header');
    const h2 = head && head.querySelector('h2');
    if (h2) h2.textContent = 'Hexed Access';
    box.setAttribute('aria-label', 'Hexed Access');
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
        if (r && r.ok) { put(KEY, key); fill(body); refreshCount(); }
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
    try { r = await call({ action: 'list', key }); }
    catch (e) { body.replaceChildren(el('p', '', e.message || 'Couldn’t reach Hexed Access.'), gameButton('Try again', () => fill(body))); return; }
    if (!r || !r.users) { drop(KEY); askKey(body); return; }
    put(SEEN, Date.now());
    newCount = 0;
    const users = r.users;
    body.replaceChildren();
    // Hexed checks in every 5 minutes while the game is open.
    const online = (u) => u.lastSeen && Date.now() - u.lastSeen < 7 * 60 * 1000;
    const active = users.filter((u) => u.status !== 'revoked');
    const groups = [
      ['Online now', active.filter(online), 'Revoke', 'revoked', true],
      ['Everyone who has used Hexed', active, 'Revoke', 'revoked', true],
      ['Revoked', users.filter((u) => u.status === 'revoked'), 'Restore', 'approved', false]
    ];
    for (const [title, list, action, next, red] of groups) {
      body.append(el('h3', 'margin:8px 0 2px;font-size:14px', `${title} (${list.length})`));
      if (!list.length) body.append(el('p', 'margin:0 0 4px;font-size:12px;opacity:.75', 'Nobody'));
      list.sort((a, b) => (b.lastSeen || 0) - (a.lastSeen || 0)).forEach((u) => {
        const row = el('div', 'display:flex;align-items:center;gap:8px;padding:6px 8px;border:1px solid rgba(128,128,128,.35);border-radius:8px;background:rgba(128,128,128,.12)');
        const info = el('div', 'flex:1;min-width:0');
        const name = el('div', 'font-weight:bold;overflow:hidden;text-overflow:ellipsis;white-space:nowrap', u.user);
        if (online(u) && u.status !== 'revoked') {
          const dot = el('span', 'display:inline-block;width:8px;height:8px;margin-right:6px;border-radius:50%;background:#3ccf5a;box-shadow:0 0 4px #3ccf5a;vertical-align:1px');
          dot.title = 'Online now';
          name.prepend(dot);
        }
        info.append(
          name,
          el('div', 'font-size:11px;opacity:.75', online(u) && u.status !== 'revoked' ? `Online now · first ${ago(u.firstSeen)}` : `Last seen ${ago(u.lastSeen)} · first ${ago(u.firstSeen)}`)
        );
        const b = gameButton(action, async () => {
          b.disabled = true;
          try { await call({ action: 'set', user: u.user, status: next, key }); }
          catch (_) {}
          fill(body);
        }, red);
        b.style.flex = 'none';
        row.append(info, b);
        body.append(row);
      });
    }
    const tools = el('div', 'display:flex;gap:8px;margin-top:8px');
    tools.append(gameButton('Refresh', () => fill(body)), gameButton('Forget key', () => { drop(KEY); askKey(body); }));
    body.append(tools);
  }
})();
