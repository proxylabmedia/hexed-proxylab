// ==UserScript==
// @name         Hexed 9.0 by PrøxyLAB
// @namespace    https://miplanetgame.com/proxylab
// @version      9.0.49
// @description  PrøxyLAB tools in one: Night Shift theme (now on every panel), Performance controls, Floating Game Hub, Room Copier and Emojis.
// @author       PrøxyLAB
// @match        https://miplanetgame.com/*
// @match        https://www.miplanetgame.com/*
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @connect      script.google.com
// @connect      script.googleusercontent.com
// @connect      raw.githubusercontent.com
// @connect      firebaseio.com
// @connect      firebasedatabase.app
// @connect      www.youtube.com
// @connect      archive.org
// @connect      vimeo.com
// @run-at       document-end
// @updateURL    https://raw.githubusercontent.com/proxylabmedia/hexed-proxylab/main/hexed.user.js
// @downloadURL  https://raw.githubusercontent.com/proxylabmedia/hexed-proxylab/main/hexed.user.js
// ==/UserScript==

/*
 * Hexed 9.0 by PrøxyLAB
 *
 *   1. Night Shift    – dark / light / glass theme, colours, emoji picker, nav
 *   2. Performance    – lightning button: shadows, shines, animations, objects, FPS
 *   3. Game Hub       – floating, resizable mini-game window
 *   4. Room Copier    – Copy / Paste a whole room in Edit mode
 *   +  Message UI    – bubbles, name colors, dots, red whispers
 *
 * Each part runs on its own: if one ever fails (say, after a game update), the
 * others keep working, and the console says which part failed.
 *
 * Night Shift runs in the userscript sandbox (it needs GM_registerMenuCommand).
 * The other three run inside the game page itself, exactly as they did as
 * separate scripts, because they use the game's own functions and variables.
 *
 * Turn OFF the four old separate scripts before turning this one on.
 *
 * Updates come from the @updateURL link above: every upload gets a higher
 * @version, so Violentmonkey / Tampermonkey pick it up automatically.
 */
(() => {
  'use strict';
  if (!/(^|\.)miplanetgame\.com$/i.test(location.hostname)) return;

  // ---- Auto-update (optional, script menu > "Auto-update") -------------------
  // Script managers only install updates on their own schedule, and no script
  // can press their install button. With Auto-update on, Hexed keeps the
  // newest version from GitHub in its own storage and runs that instead of the
  // installed one, so an update applies with one refresh (the Update button
  // does it for you). The installed copy still updates itself as usual.
  const AUTO_ON_KEY = 'hexed_auto_update', AUTO_CODE_KEY = 'hexed_auto_code';
  const gmGet = (k, d) => { try { return typeof GM_getValue === 'function' ? GM_getValue(k, d) : d; } catch (_) { return d; } };
  const versionNewer = (a, b) => {
    const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
    for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d > 0; }
    return false;
  };
  const INSTALLED_VERSION = (() => { try { return GM_info.script.version || ''; } catch (_) { return ''; } })();
  if (typeof __HEXED_AUTO__ === 'undefined' && gmGet(AUTO_ON_KEY, false)) {
    const code = gmGet(AUTO_CODE_KEY, '');
    const m = /^\/\/\s*@version\s+(\S+)/m.exec(code || '');
    if (m && versionNewer(m[1], INSTALLED_VERSION)) {
      try {
        const info = Object.assign({}, GM_info, { script: Object.assign({}, GM_info.script, { version: m[1] }) });
        new Function('GM_info', 'GM_registerMenuCommand', 'GM_xmlhttpRequest', 'GM_getValue', 'GM_setValue', '__HEXED_AUTO__', code)(
          info, GM_registerMenuCommand, GM_xmlhttpRequest, GM_getValue, GM_setValue, m[1]);
        console.info('[Hexed] running ' + m[1] + ' (auto-update; installed ' + INSTALLED_VERSION + ')');
        return;
      } catch (e) { console.warn('[Hexed] the auto-update copy failed; running the installed version.', e); }
    }
  }
  // ---- On / Off (Settings > Hexed) ------------------------------------------
  // A switch in the game's Settings window turns Hexed completely off: the
  // game reloads and, while it's off, nothing of Hexed runs except this one
  // switch (so it can be turned back on the same way).
  const OFF_KEY = 'hexed_off';
  const hexedOff = (() => { try { return localStorage.getItem(OFF_KEY) === '1'; } catch (_) { return false; } })();
  (() => {
    const ID = 'hexed-onoff-row';
    // The pad chat comes along through the reload: its lines are saved for a
    // moment (in this tab only) and put back once the game is in the same pad
    // again. The game itself returns you to the pad you were in.
    const CARRY_KEY = 'hexed_chat_carry';
    const padLabel = () => { const p = document.getElementById('current-room-panel'); return (p && !p.hidden && p.getAttribute('aria-label')) || ''; };
    const chatLog = () => document.querySelector('.mp-chat .mp-chat-log') || document.querySelector('.mp-chat-log');
    const saveChat = () => {
      const log = chatLog();
      if (!log || !log.children.length) return;
      const copy = log.cloneNode(true);
      // Hexed's own colours and marks stay behind (with Hexed off it's the
      // game's plain look; with it on, Hexed styles them again).
      copy.querySelectorAll('*').forEach((n) => {
        const ours = [...n.attributes].some((a) => a.name.startsWith('data-mp-'));
        [...n.attributes].forEach((a) => { if (a.name.startsWith('data-mp-')) n.removeAttribute(a.name); });
        if (ours) n.removeAttribute('style');
      });
      try { sessionStorage.setItem(CARRY_KEY, JSON.stringify({ at: Date.now(), pad: padLabel(), html: copy.innerHTML })); } catch (_) {}
    };
    const flip = () => {
      saveChat();
      try { localStorage.setItem(OFF_KEY, hexedOff ? '0' : '1'); } catch (_) {}
      location.reload();
    };
    (() => {
      let carry = null;
      try { carry = JSON.parse(sessionStorage.getItem(CARRY_KEY) || 'null'); sessionStorage.removeItem(CARRY_KEY); } catch (_) {}
      if (!carry || !carry.html || Date.now() - carry.at > 3 * 60 * 1000) return;
      const started = Date.now();
      let calm = 0;
      const wait = setInterval(() => {
        if (Date.now() - started > 45000) { clearInterval(wait); return; }
        const loading = document.querySelector('.mp-loading');
        const ready = document.body && !document.body.classList.contains('mp-locked') && (!loading || loading.hidden) && padLabel() && chatLog();
        calm = ready ? calm + 1 : 0;
        if (calm < 3) return;                          // in the pad, and settled
        clearInterval(wait);
        if (carry.pad && padLabel() !== carry.pad) return;   // a different pad: its own chat
        const log = chatLog();
        const t = document.createElement('template');
        t.innerHTML = carry.html;
        log.prepend(t.content);
        log.scrollTop = log.scrollHeight;
      }, 400);
    })();
    const add = (box) => {
      if (box.querySelector('#' + ID)) return;
      const b = document.createElement('button');
      b.type = 'button';
      b.id = ID;
      b.setAttribute('data-html2canvas-ignore', 'true');
      b.textContent = hexedOff ? 'Hexed: Off' : 'Hexed: On';
      b.setAttribute('aria-pressed', String(!hexedOff));
      b.title = hexedOff ? 'Turn Hexed on (the game reloads)' : 'Turn Hexed off (the game reloads)';
      b.onclick = () => { b.disabled = true; b.textContent = hexedOff ? 'Turning on…' : 'Turning off…'; flip(); };
      // Between "Purchase history" and "Log out", in the game's button look,
      // and the row's buttons a little narrower so all five fit on one line.
      const logout = [...box.querySelectorAll(':scope > button')].find((x) => /log\s*out/i.test(x.textContent));
      if (logout) {
        b.className = logout.className;
        logout.before(b);
        [...box.querySelectorAll(':scope > button')].forEach((x) => {
          if (x.closest('header')) return;
          x.style.setProperty('padding-left', '9px'); x.style.setProperty('padding-right', '9px'); x.style.setProperty('white-space', 'nowrap');
        });
      } else {
        const admin = box.querySelector('#hexed-admin-row');
        if (admin) box.insertBefore(b, admin); else box.append(b);
      }
    };
    setInterval(() => {
      const box = document.querySelector('.mp-dialog.mp-view-settings');
      if (box && !box.dataset.hexedAdmin) add(box);
    }, 500);
  })();
  // Off: only the update check still runs (see the end of the script).
  if (hexedOff) console.info('[Hexed] turned off in Settings (update notices still show)');

  // A second installed copy (often an old one left behind) doesn't start its
  // features, but it still checks in, so the player is never missed.
  const extraCopy = !hexedOff && !!document.documentElement.dataset.hexedRunning;
  if (extraCopy) console.warn('[Hexed 9.0 by PrøxyLAB] Another copy is already running; this copy only checks in.');
  else if (!hexedOff) document.documentElement.dataset.hexedRunning = '9.0';

  const TAG = '[Hexed 9.0 by PrøxyLAB]';

  // Run a part in this (sandboxed) script.
  function runHere(name, part) {
    try { part(); } catch (err) { console.error(TAG, name + ' failed to start:', err); }
  }

  // Run a part inside the game page. If the page refuses inline scripts, fall
  // back to running it here so it still works as far as it can.
  function runInPage(name, part) {
    const flag = '__hexedRan_' + name.replace(/\W/g, '');
    const code =
      '(function(){try{(' + part.toString() + ')();}catch(err){console.error(' +
      JSON.stringify(TAG) + ',' + JSON.stringify(name + ' failed to start:') + ',err);}' +
      'document.documentElement.dataset.' + flag + '="1";})();\n//# sourceURL=hexed-' +
      name.toLowerCase().replace(/\W+/g, '-') + '.js';
    const el = document.createElement('script');
    el.textContent = code;
    (document.head || document.documentElement).appendChild(el);
    el.remove();
    if (!document.documentElement.dataset[flag]) {
      console.warn(TAG, name + ': page blocked the inline script, running in the sandbox instead.');
      runHere(name, part);
    }
  }


  /* ======================================================================
   * 1. NIGHT SHIFT
   * ==================================================================== */
  function partNightShift() {
// During your high (the room and the cards float), anything asking where a
// floating part is gets its resting place, so the game's and Hexed's own
// layout code (menu, its button, dance button) keep things where they are
// instead of chasing the motion. Installed in this world and the page's.
const hexedRectFix = () => {
  const P = Element.prototype, orig = P.getBoundingClientRect;
  if (!orig || orig.__hexedRest) return;
  // The high moves every floating part by the same screen motion
  // (data-hx-f: middle x, y, shift x, y, turn, size); undo it on the box.
  const atRest = function () {
    const r = orig.call(this), F = document.documentElement.getAttribute('data-hx-f');
    if (!F || !this.closest || !this.closest('[data-hx-float]')) return r;
    const [cx, cy, tx, ty, deg, sc] = F.split(',').map(Number), a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
    const X = (r.left + r.right) / 2 - cx - tx, Y = (r.top + r.bottom) / 2 - cy - ty;
    const px = cx + (c * X + s * Y) / sc, py = cy + (-s * X + c * Y) / sc;
    const ac = Math.abs(c), as = Math.abs(s), dd = sc * (ac * ac - as * as) || 1;
    const w = Math.max(0, (r.width * ac - r.height * as) / dd), h = Math.max(0, (r.height * ac - r.width * as) / dd);
    return new DOMRect(px - w / 2, py - h / 2, w, h);
  };
  atRest.__hexedRest = true;
  P.getBoundingClientRect = atRest;
};
try { hexedRectFix(); } catch (_) {}

(() => {
  'use strict';
  // Only ever run on the game itself, even if a userscript manager is set to
  // inject everywhere.
  if (!/(^|\.)miplanetgame\.com$/i.test(location.hostname)) return;
  // Phones (a touch screen with the game in its phone layout): the game places
  // its own Menu drawer, chat, dance button and corner tools there. Hexed's PC
  // layout (menu docking, the arrow tab, moving those buttons) stays out of it,
  // so every button works; the colours and everything else still apply.
  // A computer with a mouse never counts, so the PC layout is untouched.
  const touchUI = () => document.documentElement.classList.contains('mp-phone') &&
    window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  // Gives the game's phone controls back if Hexed had already placed them
  // (Hexed's layout is written as !important inline styles).
  const LAYOUT_PROPS = ['position', 'inset', 'left', 'right', 'top', 'bottom', 'transform', 'translate', 'margin', 'margin-left',
    'margin-right', 'margin-top', 'margin-bottom', 'z-index', 'display', 'visibility', 'pointer-events', 'width', 'min-width',
    'max-width', 'height', 'min-height', 'max-height', 'flex', 'flex-direction', 'flex-wrap', 'flex-basis', 'grid-template-columns',
    'grid-auto-flow', 'overflow', 'overflow-x', 'overflow-y', 'padding', 'gap', 'order', 'align-items', 'justify-content'];
  const releaseForPhone = () => {
    const els = [...document.querySelectorAll('#bottom-nav, #bottom-nav > *, #navigation-toggle, .mp-dance-button, #corner-tools-toggle')];
    els.forEach((el) => LAYOUT_PROPS.forEach((prop) => {
      if (el.style.getPropertyPriority(prop) === 'important') el.style.removeProperty(prop);
    }));
  };
  {
    let wasTouchUI = false;
    const checkTouchUI = () => { const now = touchUI(); if (now && !wasTouchUI) releaseForPhone(); wasTouchUI = now; };
    new MutationObserver(checkTouchUI).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    [0, 500, 1500, 4000].forEach((d) => setTimeout(checkTouchUI, d));
  }
  // Only one copy of Night Shift may run. Two copies (e.g. an old version left
  // enabled next to a new one) fight over the same menu and Themes panel.
  if (document.documentElement.dataset.mpNightShiftRunning) {
    console.warn('[Night Shift] Another copy is already running (' + document.documentElement.dataset.mpNightShiftRunning + '); this copy is not starting. Disable the extra copy in your userscript manager.');
    return;
  }
  document.documentElement.dataset.mpNightShiftRunning = '2.21.51';

  const STYLE_ID = 'miplanet-dark-mode-test';
  // Hide the native navigation toggle immediately; reveal it only after final positioning.
  (() => {
    const target = document.head || document.documentElement;
    if (!target || document.getElementById(STYLE_ID)) return;
    const earlyStyle = document.createElement('style');
    earlyStyle.id = STYLE_ID;
    earlyStyle.textContent = '@media not all and (hover: none) and (pointer: coarse) { #navigation-toggle:not([data-mp-position-ready="true"]) { visibility: hidden !important; } }';
    target.appendChild(earlyStyle);
  })();
  // 6.1.15: no hover tooltip on the arrow that opens and closes the menu.
  // The game writes title="Close navigation" / "Open navigation" on it every
  // time it is clicked, so the title is taken off again as soon as it appears.
  // (aria-label stays, so screen readers still announce the button.)
  (() => {
    const stripToggleTitle = (el) => {
      if (el && el.id === 'navigation-toggle' && el.hasAttribute('title')) el.removeAttribute('title');
    };
    const sweep = () => document.querySelectorAll('#navigation-toggle[title]').forEach(stripToggleTitle);
    sweep();
    try {
      new MutationObserver((records) => {
        for (const record of records) {
          if (record.type === 'attributes') stripToggleTitle(record.target);
          else if (record.addedNodes.length) { sweep(); break; }
        }
      }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['title'] });
    } catch (_) {}
    // Belt and braces: clear it the moment the pointer reaches the arrow,
    // before the browser's tooltip delay runs out.
    document.addEventListener('pointerover', (e) => {
      const toggle = e.target && e.target.closest ? e.target.closest('#navigation-toggle') : null;
      if (toggle) stripToggleTitle(toggle);
    }, true);
  })();
  // 6.1: the game's phone mode (window 600px wide or less, or a touch screen)
  // turns the arrow into an orange "Menu" rectangle. Never: it always stays
  // the arrow tab, and the script places it against the menu as usual.
  (() => {
    const target = document.head || document.documentElement;
    if (!target || document.getElementById('hexed-keep-arrow')) return;
    const keepArrow = document.createElement('style');
    keepArrow.id = 'hexed-keep-arrow';
    keepArrow.textContent = '@media not all and (hover: none) and (pointer: coarse) {' +
      'html.mp-phone #ui #navigation-toggle { width: 25px !important; min-width: 25px !important; max-width: 25px !important;' +
      ' height: 58px !important; min-height: 58px !important; max-height: 58px !important; padding: 0 !important;' +
      ' font: 34px/1 Arial, sans-serif !important; border-radius: 0 6px 6px 0 !important; }' +
      'html.mp-phone #ui #navigation-toggle::after, html.mp-phone #ui #navigation-toggle::before' +
      ' { content: none !important; display: none !important; } }';
    target.appendChild(keepArrow);
  })();
  const NAV_ITEM_ID = 'mp-theme-nav-item';
  const TOGGLE_ID = 'mp-theme-nav-btn';
  const PANEL_ID = 'mp-theme-nav-panel';
  const CLOSE_BTN_ID = 'mp-theme-panel-close';
  const COLOR_WHEEL_ID = 'mp-color-wheel-input';
  const BACKGROUND_WHEEL_ID = 'mp-background-color-input';
  const BACKGROUND_RAINBOW_BTN_ID = 'mp-background-rainbow-button';
  const ACCENT_RAINBOW_BTN_ID = 'mp-accent-rainbow-button';
  const STORAGE_KEY = 'miplanet_theme_state_v2200';
  const NAV_POSITION_KEY = 'miplanet_nav_position_v1';
  const NAV_CARD_DIMS_KEY = 'miplanet_nav_left_card_dims_v1';
  const BOTTOM_NAV_BUTTON_WIDTH = 69;
  // Single source of truth for the bottom-dock button height (measured from the
  // game's own buttons, never from a previously squeezed layout).
  const BOTTOM_NAV_HEIGHT_KEY = 'miplanet_nav_bottom_button_height_v1';
  const BOTTOM_NAV_DEFAULT_HEIGHT = 43;
  // The arrow overlaps the menu by 1px so their black borders merge into one
  // line. This also hides any sub-pixel gap.
  const NAV_TOGGLE_OVERLAP_PX = 1;
  const NAV_CLOSED_KEY = 'miplanet_nav_closed_v2';
  const NAV_CONTROLS_ID = 'mp-nav-position-controls';
  const NAV_REOPEN_BTN_ID = 'mp-nav-position-reopen';
  const navToggleOriginalLocations = new WeakMap();

  const ACCENT_PRESETS = {
    orange: { label: 'Orange', accent: '#F07818', hoverTint: 'rgba(240, 120, 24, 0.22)', selfName: '#F5BC8C' },
    red: { label: 'Red', accent: '#E04848', hoverTint: 'rgba(224, 72, 72, 0.22)', selfName: '#F4A6A6' },
    blue: { label: 'Blue', accent: '#6AA8E8', hoverTint: 'rgba(106, 168, 232, 0.22)', selfName: '#B9D8F7' },
    green: { label: 'Green', accent: '#2EA043', hoverTint: 'rgba(46, 160, 67, 0.22)', selfName: '#9FD8B8' },
    purple: { label: 'Purple', accent: '#8B5CF6', hoverTint: 'rgba(139, 92, 246, 0.22)', selfName: '#C8B6F8' },
    pink: { label: 'Pink', accent: '#E07AA5', hoverTint: 'rgba(224, 122, 165, 0.22)', selfName: '#F3C2D6' },
    amber: { label: 'Amber', accent: '#D98A1C', hoverTint: 'rgba(217, 138, 28, 0.22)', selfName: '#EED096' },
    charcoal: { label: 'Charcoal', accent: '#181818', hoverTint: 'rgba(24, 24, 24, 0.40)', selfName: '#E0E0E0' }
  };

  const hexToRgb = (hex) => {
    const clean = (hex || '').replace('#', '').trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return { r: 240, g: 120, b: 24 };
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  };

  const rgbToHex = (r, g, b) => {
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    return (
      '#' +
      [clamp(r), clamp(g), clamp(b)]
        .map((n) => n.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase()
    );
  };

  const derivePastelFromHex = (hex) => {
    const { r, g, b } = hexToRgb(hex);
    return rgbToHex(r + (255 - r) * 0.52, g + (248 - g) * 0.52, b + (240 - b) * 0.52);
  };

  const buildCustomPreset = (hex) => {
    const cleanHex = /^#[0-9a-fA-F]{6}$/.test(hex || '') ? hex.toUpperCase() : '#6AA8E8';
    const { r, g, b } = hexToRgb(cleanHex);
    return {
      label: 'Custom',
      accent: cleanHex,
      hoverTint: `rgba(${r}, ${g}, ${b}, 0.22)`,
      selfName: derivePastelFromHex(cleanHex)
    };
  };

  const loadSavedThemeState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const mode = parsed && parsed.mode === 'custom' ? 'custom' : 'preset';
        const presetKey = parsed && ACCENT_PRESETS[parsed.presetKey] ? parsed.presetKey : 'orange';
        const customHex = parsed && /^#[0-9a-fA-F]{6}$/.test(parsed.customHex || '')
          ? parsed.customHex.toUpperCase()
          : '#6AA8E8';
        // Only charcoal or white. A saved custom background becomes whichever
        // of the two it was closer to.
        let backgroundMode = parsed && ['light', 'glass'].includes(parsed.backgroundMode) ? parsed.backgroundMode : 'charcoal';
        if (parsed && parsed.backgroundMode === 'custom' && /^#[0-9a-fA-F]{6}$/.test(parsed.backgroundHex || '')) {
          const { r, g, b } = hexToRgb(parsed.backgroundHex);
          backgroundMode = (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.55 ? 'light' : 'charcoal';
        }
        const backgroundHex = '#EFECE4';
        return { mode, presetKey, customHex, backgroundMode, backgroundHex };
      }
    } catch (_) {}
    return { mode: 'preset', presetKey: 'orange', customHex: '#6AA8E8', backgroundMode: 'charcoal', backgroundHex: '#EFECE4' };
  };

  let themeState = loadSavedThemeState();
  let isPanelOpen = false;
  let isHudTabHidden = false;
  let panelWasOpenBeforeTab = false;
  let navPosition = (() => {
    try {
      const saved = localStorage.getItem(NAV_POSITION_KEY);
      return saved === 'left' || saved === 'bottom' ? saved : 'left';
    } catch (_) { return 'left'; }
  })();
  let navClosed = false;
  // The game hides the navigation bar natively when Edit is toggled on.
  // Track the exact Edit button because our important inline grid style can
  // otherwise override the game's native hidden state.
  let roomEditModeActive = false;

  const savedNavCardMeasurements = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(NAV_CARD_DIMS_KEY) || 'null');
      if (saved && Array.isArray(saved.cards)) return saved.cards;
    } catch (_) {}
    return [];
  })();
  let cachedNavCardMeasurements = new Map(
    savedNavCardMeasurements
      .filter((entry) => entry && typeof entry.key === 'string')
      .map((entry) => [entry.key, entry])
  );
  let cachedCardDims = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(NAV_CARD_DIMS_KEY) || 'null');
      if (saved && Number.isFinite(saved.width) && Number.isFinite(saved.height) &&
          saved.width >= 20 && saved.height >= 20) {
        return { width: Math.round(saved.width), height: Math.round(saved.height) };
      }
    } catch (_) {}
    return { width: 69, height: 43 };
  })();
  let cachedToggleDims = { width: 0, height: 0 };
  let lastSpeakerPassCount = -1;
  let isApplying = false;
  // Observers whose records our own writes create; a pass drops them so it
  // never wakes itself up again (that was a restyle loop several times a second).
  const ownObservers = [];
  const dropOwnRecords = () => { for (const o of ownObservers) { try { o.takeRecords(); } catch (_) {} } };

  // Glass: a clear, light frost (like standard iOS glass); the blur is added in
  // the CSS. Text on it is charcoal, as on the White background.
  const GLASS_TINT = 'rgba(255, 255, 255, 0.16)';
  const isGlass = () => themeState.backgroundMode === 'glass';
  const getSurfaceColor = () => themeState.backgroundMode === 'light' ? '#EFECE4' : isGlass() ? GLASS_TINT : '#242424';
  // Parts inside a glass panel are clear, so the panel reads as one sheet of
  // glass instead of darkening where layers stack. Typing fields get a faint
  // frost so they still look like fields.
  const getInnerSurfaceColor = () => isGlass() ? 'transparent' : getSurfaceColor();
  const getFieldSurfaceColor = () => isGlass() ? 'rgba(255, 255, 255, 0.30)' : getSurfaceColor();
  // Outer outlines: black on every background, glass included.
  const getOuterLineColor = () => '#000000';
  // Text is charcoal on light surfaces and white on dark ones. Custom backgrounds
  // are judged by brightness so a dark custom color keeps white text.
  // Only White is a light surface. On Glass all text is white (names keep
  // their colors).
  const isLightSurface = () => themeState.backgroundMode === 'light';
  const getSurfaceTextColor = () => isLightSurface() ? '#242424' : '#FFFFFF';
  // Lines inside pad chat and the emoji picker.
  // Black or very dark accent: anything drawn on the accent turns white.
  const isAccentDark = () => {
    const { r, g, b } = hexToRgb(getActivePreset().accent);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.25;
  };
  // The arrow drawn on the accent-colored arrow buttons: the background color,
  // or white when the accent is very dark.
  const getArrowGlyphColor = () => (isAccentDark() || isGlass()) ? '#FFFFFF' : getSurfaceColor();
  const getPadLineColor = () => isGlass() ? 'rgba(0, 0, 0, 0.14)' : isLightSurface() ? '#B4B2AC' : '#000000';
  // "Pad Chat" and the Expand/Collapse/new-messages buttons.
  const getPadHeaderInk = () => (isLightSurface() || isAccentDark() || isGlass()) ? '#FFFFFF' : '#242424';
  const PAD_AUX_WORDS = /^[\s↓↑▼▲⌄⌃›‹•·()\d]*(?:expand|collapse|new\s+messages?|jump\s+to\s+(?:latest|bottom)|scroll\s+to\s+(?:latest|bottom))[\s↓↑▼▲⌄⌃›‹•·()\d!]*$/i;
  const findPadChatAuxControls = (padChat) => {
    const found = new Set();
    padChat.querySelectorAll('*').forEach((el) => {
      if (el.closest('.mp-chat-log > div[data-player], .mp-emoji-picker, #mp-emoji-picker, .emoji-picker, .mp-emoji-panel, .emoji-panel, .mp-chat-form')) return;
      const own = (el.children.length === 0 ? (el.textContent || '') : '').trim();
      const named = `${el.getAttribute('aria-label') || ''}`.trim() || `${el.title || ''}`.trim();
      if (!(own && own.length <= 30 && PAD_AUX_WORDS.test(own)) && !(named && named.length <= 30 && PAD_AUX_WORDS.test(named))) return;
      // Style the clickable control, not just the word inside it.
      const control = el.closest('button, [role="button"], a') || el;
      if (padChat.contains(control) && control !== padChat) found.add(control);
    });
    // Every button in the header counts too.
    padChat.querySelectorAll(':scope > header button, :scope > header [role="button"]').forEach((el) => found.add(el));
    return found;
  };
  const PAD_AUX_LABEL = /\b(expand|collapse|new\s+messages?|jump\s+to\s+(latest|bottom)|scroll\s+to\s+(latest|bottom))\b/i;
  // Pastel speaker names are unreadable on a light pad chat, so they use a
  // deeper shade of the same hue there.
  // Keeps the hue, gives it enough saturation to stay colorful, then lowers
  // lightness only until it reads well (WCAG 4.5:1) on the current light
  // background. Dimming RGB equally, as before, turned pastels gray.
  const rgbToHsl = ({ r, g, b }) => {
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    if (max === min) return { h: 0, s: 0, l };
    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h;
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    return { h: h * 60, s, l };
  };
  const hslToHex = ({ h, s, l }) => {
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let rgb;
    if (h < 60) rgb = [c, x, 0];
    else if (h < 120) rgb = [x, c, 0];
    else if (h < 180) rgb = [0, c, x];
    else if (h < 240) rgb = [0, x, c];
    else if (h < 300) rgb = [x, 0, c];
    else rgb = [c, 0, x];
    return rgbToHex((rgb[0] + m) * 255, (rgb[1] + m) * 255, (rgb[2] + m) * 255);
  };
  const relativeLuminance = (hex) => {
    const { r, g, b } = hexToRgb(hex);
    const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  };
  const contrastRatio = (a, b) => {
    const la = relativeLuminance(a), lb = relativeLuminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  };
  const deepNameColorCache = new Map();
  const deepenForLightSurface = (hex, surfaceHex) => {
    const key = `${hex}|${surfaceHex}`;
    if (deepNameColorCache.has(key)) return deepNameColorCache.get(key);
    const { h, s } = rgbToHsl(hexToRgb(hex));
    const sat = Math.min(0.7, Math.max(0.55, s));
    let out = hslToHex({ h, s: sat, l: 0.18 });
    for (let l = 0.5; l >= 0.18; l -= 0.01) {
      const candidate = hslToHex({ h, s: sat, l });
      if (contrastRatio(candidate, surfaceHex) >= 4.5) { out = candidate; break; }
    }
    deepNameColorCache.set(key, out);
    return out;
  };
  // Yellow on White/Glass is Steelers gold, with no outline.
  const YELLOW_PASTEL = '#F5E69A';
  // Names in the pad chat log on Glass: a very slight white glow.
  // Glass: white text with a slight black glow.
  const GLASS_TEXT_GLOW = '0 0 3px rgba(0, 0, 0, 0.75)';
  // Words in the pad chat log on Glass: a very slightly stronger black glow.
  const GLASS_LOG_TEXT_GLOW = '0 0 3px rgba(0, 0, 0, 0.85)';
  // Whisper rows in the pad chat log. Charcoal keeps the deep red; White and
  // Glass use a lighter, fairer red that suits their brighter surfaces.
  // Buttons that belong to whispers: the "Pad chat" (stop whispering) button,
  // Reply buttons on whisper rows, and any button inside a whisper element.
  const WHISPER_BUTTON_SELECTOR = [
    'button[aria-label="Stop whispering and return to pad chat"]',
    '.mp-chat-log [data-mp-w] button',
    '.mp-whisper-target button', 'button[data-mp-wb]',
    '.mp-chat-log .mp-whisper button', 'button.mp-whisper-reply'
  ];
  // Added to the accent button rules so whisper buttons never get the accent, even for a frame.
  const NOT_WHISPER_BUTTON = ':not(.mp-whisper-reply):not(.mp-whisper button):not(.mp-whisper-target button)' +
    ':not([aria-label="Stop whispering and return to pad chat"]):not([data-mp-wb])';
  const isWhisperButton = (btn) => Boolean(btn && btn.matches && (
    btn.getAttribute('aria-label') === 'Stop whispering and return to pad chat' ||
    btn.closest('.mp-chat-log [class*="whisper" i], .mp-whisper-target') ||
    /whisper|reply/i.test(`${btn.className || ''} ${btn.getAttribute('aria-label') || ''}`)));
  const getPadWhisperColors = () => {
    if (themeState.backgroundMode === 'light') {
      return { bg: '#F6D6D3', border: '#E04848', text: '#242424', self: '#242424', glow: 'none' };
    }
    if (themeState.backgroundMode === 'glass') {
      return { bg: 'rgba(240, 96, 84, 0.55)', border: '#E04848', text: '#FFFFFF', self: '#FFFFFF', glow: GLASS_TEXT_GLOW, logGlow: GLASS_LOG_TEXT_GLOW };
    }
    return { bg: '#4A1014', border: '#E04848', text: '#FFFFFF', self: '#E6E6E6', glow: 'none' };
  };
  // The pad chat header's own color. When the game puts the "Pad Chat" words
  // straight inside the header, Glass makes them white (same as the title).
  const getPadHeaderTextInk = (header) =>
    (isGlass() && header && header.getAttribute('data-mp-title-host') === 'true') ? '#FFFFFF' : getPadHeaderInk();
  // On Glass, every pad chat log name gets a soft black glow behind it, just
  // enough to read clearly. Overhead bubbles are never themed, so their names
  // get none.
  const NAME_GLASS_GLOW = '0 0 3px rgba(0, 0, 0, 0.8)';
  const NAME_GLASS_WHISPER_GLOW = NAME_GLASS_GLOW;
  const nameOutlineFor = (pastelHex, isPadChatName, onWhisperRow) =>
    (isGlass() && isPadChatName) ? (onWhisperRow ? NAME_GLASS_WHISPER_GLOW : NAME_GLASS_GLOW) : 'none';
  // Overhead chat bubbles (whispers included) are always the charcoal look,
  // whatever the background.
  // (Written as rgb() on purpose: setStylePropIfChanged swaps a literal
  // '#242424' background for the current background color.)
  const getWorldBubbleColors = () => ({ bg: 'rgb(36, 36, 36)', text: '#FFFFFF', inner: '#E6E6E6', glow: 'none' });
  const WORLD_WHISPER_COLORS = { bg: '#4A1014', border: '#E04848', text: '#FFFFFF', self: '#E6E6E6', glow: 'none' };
  // Mix two colors (amount 0 = a, 1 = b).
  const mixHex = (a, b, amount) => {
    const x = hexToRgb(a); const y = hexToRgb(b);
    return rgbToHex(x.r + (y.r - x.r) * amount, x.g + (y.g - x.g) * amount, x.b + (y.b - x.b) * amount);
  };
  const padChatNameColor = (hex) => {
    // Charcoal and Glass keep the normal name colors; only White deepens them.
    if (!isLightSurface()) return hex;
    const shade = NAME_LIGHT_SHADES[hex] || deepenForLightSurface(hex, isGlass() ? '#EFECE4' : getSurfaceColor());
    // On Glass, a little lighter (a quarter of the way toward the pastel);
    // Steelers gold stays exactly gold.
    if (hex === YELLOW_PASTEL) return shade;
    return isGlass() ? mixHex(shade, hex, 0.25) : shade;
  };

  // "#000000" and "rgb(0, 0, 0)", or "0" and "0px", are the same value. Compare
  // in the browser's own form so an unchanged value is never written again.
  // (Rewriting identical values looked like a page change and made the script
  // run again about every tenth of a second, nonstop.)
  const normalizedCssCache = new Map();
  const normalizeCssValue = (prop, value) => {
    const key = `${prop}|${value}`;
    if (normalizedCssCache.has(key)) return normalizedCssCache.get(key);
    let out = value;
    try {
      const probe = document.createElement('div').style;
      probe.setProperty(prop, value);
      out = probe.getPropertyValue(prop);
    } catch (_) {}
    if (normalizedCssCache.size > 4000) normalizedCssCache.clear();
    normalizedCssCache.set(key, out);
    return out;
  };
  // Chrome writes the "background" shorthand differently once a longhand such
  // as background-image is also set ("none transparent" vs "transparent"), so
  // a plain text compare never matches and the value gets rewritten forever.
  // Compare the longhands the shorthand expands to instead.
  const BACKGROUND_LONGHANDS = ['background-color', 'background-image', 'background-repeat', 'background-size',
    'background-attachment', 'background-origin', 'background-clip', 'background-position-x', 'background-position-y'];
  const backgroundLonghandCache = new Map();
  const backgroundMatches = (el, value, priority) => {
    const key = `${value}|${priority}`;
    let expected = backgroundLonghandCache.get(key);
    if (!expected) {
      try {
        const probe = document.createElement('div').style;
        probe.setProperty('background', value, priority);
        expected = BACKGROUND_LONGHANDS.map((p) => probe.getPropertyValue(p));
      } catch (_) { expected = null; }
      if (backgroundLonghandCache.size > 500) backgroundLonghandCache.clear();
      backgroundLonghandCache.set(key, expected || []);
    }
    if (!expected || !expected.length || expected.every((v) => !v)) return false;
    const sameImage = (a, b) => a === b || ((a === 'none' || a === 'initial') && (b === 'none' || b === 'initial'));
    const sameColor = (a, b) => a === b || ((a === 'transparent' || a === 'initial') && (b === 'transparent' || b === 'initial'));
    return BACKGROUND_LONGHANDS.every((p, i) => {
      const cur = el.style.getPropertyValue(p);
      const ok = p === 'background-image' ? sameImage(cur, expected[i])
        : p === 'background-color' ? sameColor(cur, expected[i]) : cur === expected[i];
      return ok && el.style.getPropertyPriority(p) === priority;
    });
  };
  const setStylePropIfChanged = (el, prop, value, priority = 'important') => {
    if (!el || !el.style) return;
    // (During the high the floating parts carry its motion: leave that alone.)
    if ((prop === 'translate' || prop === 'transform' || prop === 'rotate' || prop === 'scale' || prop === 'filter' || prop === 'transition') && el.hasAttribute && el.hasAttribute('data-hx-float')) return;
    if ((prop === 'background' || prop === 'background-color') && value === '#242424') value = getSurfaceColor();
    // The browser rewrites a "background" shorthand next to a separate
    // background-color, so it never reads back the same and was written again
    // on every pass. A plain color goes in as its two longhands instead.
    if (prop === 'background' && value && !/url\(|gradient\(|\s/.test(String(value).replace(/\s*,\s*/g, ','))) {
      setStylePropIfChanged(el, 'background-color', value, priority);
      setStylePropIfChanged(el, 'background-image', 'none', priority);
      return;
    }
    const current = el.style.getPropertyValue(prop);
    const currentPrio = el.style.getPropertyPriority(prop);
    if (currentPrio === priority && (current === value || (current && current === normalizeCssValue(prop, value)))) return;
    if (prop === 'background' && value && backgroundMatches(el, value, priority)) return;
    // After the "background" shorthand is set, Chrome reports background-image
    // as "initial", which means the same as "none".
    if (prop === 'background-image' && value === 'none' && current === 'initial' && currentPrio === priority) return;
    if (value === '' && !current) return;
    el.style.setProperty(prop, value, priority);
  };

  const removeStylePropIfPresent = (el, prop) => {
    if (!el || !el.style) return;
    if (el.style.getPropertyValue(prop)) {
      el.style.removeProperty(prop);
    }
  };

  const saveThemeState = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(themeState)); } catch (_) {}
  };

  const getActivePreset = () => {
    if (themeState.mode === 'custom') return buildCustomPreset(themeState.customHex);
    return ACCENT_PRESETS[themeState.presetKey] || ACCENT_PRESETS.orange;
  };

  const noShop = ':not([id*="shop" i]):not([class*="shop" i]):not([id*="shop" i] *):not([class*="shop" i] *)';
  const noCommunityOrEvent = ':not([id*="community" i]):not([class*="community" i]):not([id*="community" i] *):not([id*="community" i] *):not([id*="event" i]):not([class*="event" i]):not([id*="event" i] *):not([id*="event" i] *)';
  const noInventoryOrClothes = ':not(#inventory-panel):not(#inventory-panel *):not(#clothes-panel):not(#clothes-panel *)';
  const noTrading = ':not([id*="trade" i]):not([class*="trade" i]):not([id*="trade" i] *):not([id*="trade" i] *):not([id*="trading" i]):not([class*="trading" i]):not([id*="trading" i] *):not([id*="trading" i] *)';
  const noEditMode = [
    ':not(#edit-items):not(#edit-items *)',
    ':not(#edit-bar):not(#edit-bar *)',
    ':not(#edit-bar-header):not(#edit-bar-header *)',
    ':not(#edit-bar-title):not(#edit-bar-title *)',
    ':not(#pad-lock-button):not(#pad-lock-button *)',
    ':not(#pad-remove-item):not(#pad-remove-item *)',
    ':not(#pad-link-door):not(#pad-link-door *)',
    ':not(#pad-set-spawn):not(#pad-set-spawn *)',
    ':not(#pad-spawn-hint):not(#pad-spawn-hint *)',
    ':not([id*="edit-mode" i]):not([class*="edit-mode" i]):not([id*="edit-mode" i] *):not([class*="edit-mode" i] *)',
    ':not([id*="editmode" i]):not([class*="editmode" i]):not([id*="editmode" i] *):not([class*="editmode" i] *)',
    ':not([data-edit-mode="true"]):not([data-edit-mode="true"] *)',
    ':not([data-editing="true"]):not([data-editing="true"] *)',
    ':not(.editing):not(.editing *):not(.is-editing):not(.is-editing *)',
    ':not(.edit-mode):not(.edit-mode *):not(.mp-edit-mode):not(.mp-edit-mode *)'
  ].join('');
  const notInPhoneChats = ':not(#phone-pad-chat):not(#phone-pad-chat *):not(#phone-chat):not(#phone-chat *)';
  const noFollowPreview = [
    ':not([id*="follow" i]):not([class*="follow" i])',
    ':not([id*="follow" i] *):not([class*="follow" i] *)',
    ':not([id*="player-preview" i]):not([class*="player-preview" i])',
    ':not([id*="player-preview" i] *):not([class*="player-preview" i] *)',
    ':not([id*="profile-preview" i]):not([class*="profile-preview" i])',
    ':not([id*="profile-preview" i] *):not([class*="profile-preview" i] *)'
  ].join('');

  const noLevelCard = ':not(#hud-level):not(#hud-level *):not([id*="level-card" i]):not([id*="level-card" i] *):not([class*="level-card" i]):not([class*="level-card" i] *)';
  // Game notices such as "this pad is locked" keep the game's own styling.
  const noLockedNotice = ':not([data-mp-locked-notice]):not([data-mp-locked-notice] *)';
  // Holiday and seasonal UI (Christmas calendar, candy canes, gifts…) keeps the
  // game's own look, like the shop, events and trading already do.
  const SEASONAL_WORDS = ['christmas', 'xmas', 'calendar', 'advent', 'holiday', 'candy', 'gift', 'seasonal', 'festive', 'winter', 'snow'];
  const SEASONAL_SELECTOR = SEASONAL_WORDS.map((w) => `[id*="${w}" i], [class*="${w}" i]`).join(', ');
  // The page itself (html/body) is ignored: a holiday class on the whole page
  // must not switch the entire theme off.
  const noSeasonal = SEASONAL_WORDS
    .map((w) => `:not([id*="${w}" i]):not([class*="${w}" i]):not([id*="${w}" i]:not(html):not(body) *):not([class*="${w}" i]:not(html):not(body) *)`)
    .join('');
  // The CSS used to carry all of the exclusions above on every selector
  // (over 100 :not() clauses each, ~50,000 in total, most of them ancestor
  // walks on substring class matches that the browser cannot speed up). That
  // made every style recalculation in the game slow. Now the script marks the
  // excluded elements itself and the CSS checks one attribute:
  //   data-mp-x  = this element and everything inside it is left alone
  //   data-mp-xs = only this element is left alone
  // (exactly the same areas the old clauses covered; see markGuard below).
  const LEGACY_GUARD = `${noShop}${noCommunityOrEvent}${noInventoryOrClothes}${noTrading}${noEditMode}${noFollowPreview}${noLevelCard}${noLockedNotice}${noSeasonal}`;
  const guard = ':not([data-mp-x]):not([data-mp-x] *):not([data-mp-xs])';
  const GUARD_TREE_SELECTOR = [
    '[id*="shop" i]', '[class*="shop" i]', '[id*="community" i]', '[id*="event" i]',
    '#inventory-panel', '#clothes-panel', '[id*="trade" i]', '[id*="trading" i]',
    '#edit-items', '#edit-bar', '#edit-bar-header', '#edit-bar-title', '#pad-lock-button',
    '#pad-remove-item', '#pad-link-door', '#pad-set-spawn', '#pad-spawn-hint',
    '[id*="edit-mode" i]', '[class*="edit-mode" i]', '[id*="editmode" i]', '[class*="editmode" i]',
    '[data-edit-mode="true"]', '[data-editing="true"]', '.editing:not(#ui)', '.is-editing', '.edit-mode', '.mp-edit-mode',
    '[id*="follow" i]', '[class*="follow" i]', '[id*="player-preview" i]', '[class*="player-preview" i]',
    '[id*="profile-preview" i]', '[class*="profile-preview" i]',
    '#hud-level', '[id*="level-card" i]', '[class*="level-card" i]', '[data-mp-locked-notice]'
  ].join(', ');
  // (The old clauses excluded only the element itself for these four.)
  const GUARD_SELF_SELECTOR = '[class*="community" i], [class*="event" i], [class*="trade" i], [class*="trading" i]';
  // Whisper and emoji elements are tagged too, so the CSS never has to match
  // class names as text in an ancestor position (that made the browser
  // restyle the whole subtree under ANY element whose class changed).
  const WHISPER_TAG_SELECTOR = '[class*="whisper" i], [id*="whisper" i], [data-type="whisper"], [data-message-type="whisper"]';
  const EMOJI_TAG_SELECTOR = '[class*="emoji" i]';
  const WHISPER_BUTTON_TAG_SELECTOR = 'button[class*="whisper" i], button[class*="reply" i], button[aria-label*="whisper" i], button[aria-label*="reply" i]';
  const GUARD_ANY_SELECTOR = `${GUARD_TREE_SELECTOR}, ${GUARD_SELF_SELECTOR}, ${SEASONAL_SELECTOR}, ${WHISPER_TAG_SELECTOR}, ${EMOJI_TAG_SELECTOR}, ${WHISPER_BUTTON_TAG_SELECTOR}`;
  const setFlagAttr = (el, name, on) => {
    if (on) { if (!el.hasAttribute(name)) el.setAttribute(name, ''); }
    else if (el.hasAttribute(name)) el.removeAttribute(name);
  };
  // Every check below looks only at the element's own tag/id/class/data
  // attributes, so the answer is cached by those (a moving avatar that keeps
  // toggling the same classes costs one lookup).
  const guardFlagCache = new Map();
  const guardFlagsFor = (el) => {
    const isPage = el === document.documentElement || el === document.body;
    const key = `${isPage ? 'P' : el.tagName}\u0001${el.id}\u0001${el.getAttribute('class') || ''}\u0001${el.getAttribute('data-edit-mode') || ''}\u0001${el.getAttribute('data-editing') || ''}\u0001${el.getAttribute('data-type') || ''}\u0001${el.getAttribute('data-message-type') || ''}\u0001${el.getAttribute('aria-label') || ''}\u0001${el.hasAttribute('data-mp-locked-notice') ? 1 : 0}`;
    let flags = guardFlagCache.get(key);
    if (flags === undefined) {
      const state = guardStateFor(el);
      flags = { state, w: el.matches(WHISPER_TAG_SELECTOR), emo: el.matches(EMOJI_TAG_SELECTOR), wb: el.matches(WHISPER_BUTTON_TAG_SELECTOR) };
      if (guardFlagCache.size > 4000) guardFlagCache.clear();
      guardFlagCache.set(key, flags);
    }
    return flags;
  };
  const guardStateFor = (el) => {
    const isPage = el === document.documentElement || el === document.body;
    if (el.matches(GUARD_TREE_SELECTOR) || (!isPage && el.matches(SEASONAL_SELECTOR))) return 'x';
    if (el.matches(GUARD_SELF_SELECTOR) || (isPage && el.matches(SEASONAL_SELECTOR))) return 'xs';
    return '';
  };
  const setGuardState = (el) => {
    if (!(el instanceof Element)) return;
    const flags = guardFlagsFor(el);
    const state = flags.state;
    const hasX = el.hasAttribute('data-mp-x');
    const hasXs = el.hasAttribute('data-mp-xs');
    if (state === 'x') { if (!hasX) el.setAttribute('data-mp-x', ''); if (hasXs) el.removeAttribute('data-mp-xs'); }
    else if (state === 'xs') { if (!hasXs) el.setAttribute('data-mp-xs', ''); if (hasX) el.removeAttribute('data-mp-x'); }
    else { if (hasX) el.removeAttribute('data-mp-x'); if (hasXs) el.removeAttribute('data-mp-xs'); }
    setFlagAttr(el, 'data-mp-w', flags.w);
    setFlagAttr(el, 'data-mp-emo', flags.emo);
    setFlagAttr(el, 'data-mp-wb', flags.wb);
  };
  // Mark a newly added subtree (called from the observer, before paint).
  const markGuardIn = (root) => {
    if (!(root instanceof Element)) return;
    if (root.matches(GUARD_ANY_SELECTOR) || root.hasAttribute('data-mp-x') || root.hasAttribute('data-mp-xs') ||
        root.hasAttribute('data-mp-w') || root.hasAttribute('data-mp-emo') || root.hasAttribute('data-mp-wb')) setGuardState(root);
    root.querySelectorAll(GUARD_ANY_SELECTOR).forEach(setGuardState);
  };
  // Full refresh: mark everything that matches, unmark what no longer does.
  // The observer keeps the marks current as the page changes, so this sweep
  // is only a safety net: on the first pass and then at most every 3 s.
  let lastGuardSweep = 0;
  const markGuardAllThrottled = () => {
    const now = performance.now();
    if (lastGuardSweep && now - lastGuardSweep < 3000) return;
    lastGuardSweep = now;
    markGuardAll();
  };
  const markGuardAll = () => {
    document.querySelectorAll('[data-mp-x], [data-mp-xs], [data-mp-w], [data-mp-emo], [data-mp-wb]').forEach(setGuardState);
    if (document.documentElement) setGuardState(document.documentElement);
    if (document.body) setGuardState(document.body);
    document.querySelectorAll(GUARD_ANY_SELECTOR).forEach(setGuardState);
  };
  const worldBubbleGuard = `${guard}${notInPhoneChats}`;

  // Ten clearly different name colors, spread around the color wheel (all from
  // the original set). Fewer, more distinct colors means two people never end
  // up with look-alike shades.
  const pastelPalette = [
    '#E8B8A8', // coral
    '#FFD1A8', // peach / orange
    '#F5E69A', // yellow
    '#8FCB9B', // pool-table felt green
    '#A8E6CF', // mint
    '#A8E5E0', // turquoise
    '#A9D8F2', // sky blue
    '#B8C5F5', // periwinkle
    '#CDB8F5', // lavender
    '#F5B8D0'  // pink
  ];
  // The same colors on White and Glass: hand-picked deeper shades that read well
  // on light backgrounds and stay clearly apart (yellow becomes a clean gold
  // instead of a muddy olive).
  const NAME_LIGHT_SHADES = {
    '#E8B8A8': '#C8392E', '#FFD1A8': '#CB6110', '#F5E69A': '#FFB612', '#8FCB9B': '#1B6F35',
    '#A8E6CF': '#1C8059', '#A8E5E0': '#12807D', '#A9D8F2': '#1D74A5', '#B8C5F5': '#264CD9',
    '#CDB8F5': '#6A2FD0', '#F5B8D0': '#D02568'
  };

  const speakerPastelMap = new Map();
  let nextPastelIndex = 0;

  const isTradingElement = (el) => {
    if (!el || !(el instanceof Element)) return false;
    return Boolean(
      el.closest('[id*="trade" i], [class*="trade" i], [id*="trading" i], [class*="trading" i], [data-mode*="trade" i], [data-screen*="trade" i], [data-view*="trade" i]')
    );
  };

  const isEditModeElement = (el) => {
    if (!el || !(el instanceof Element)) return false;
    if (
      el.closest(
        '#edit-items, #edit-bar, #edit-bar-header, #edit-bar-title, ' +
        '#pad-lock-button, #pad-remove-item, #pad-link-door, #pad-set-spawn, #pad-spawn-hint, ' +
        '[id*="edit-mode" i], [class*="edit-mode" i], [id*="editmode" i], [class*="editmode" i], ' +
        '[data-edit-mode="true"], [data-editing="true"], .editing:not(#ui), .is-editing, .edit-mode, .mp-edit-mode'
      )
    ) return true;

    const bodyEditActive = Boolean(
      document.body &&
      (
        document.body.classList.contains('edit-mode') ||
        document.body.classList.contains('mp-edit-mode') ||
        document.body.classList.contains('editing') ||
        document.body.dataset.editMode === 'true' ||
        document.body.dataset.editing === 'true'
      )
    );

    return Boolean(bodyEditActive && el.closest('#places-panel, #corner-tools, [id*="pad-" i]'));
  };

  // isExcluded() runs for nearly every element the script touches, and the
  // original walked every ancestor several times with long substring
  // selectors. Here each element is classified once (its own flags combined
  // with its parent's cached result), so a whole pass costs about one check
  // per element. The cache is rebuilt at the start of every pass and is never
  // trusted for longer than 250 ms.
  const EXCLUDE_BAD_SELECTOR = [
    '[id*="trade" i], [class*="trade" i], [id*="trading" i], [class*="trading" i], [data-mode*="trade" i], [data-screen*="trade" i], [data-view*="trade" i]',
    '#edit-items, #edit-bar, #edit-bar-header, #edit-bar-title, #pad-lock-button, #pad-remove-item, #pad-link-door, #pad-set-spawn, #pad-spawn-hint',
    '[id*="edit-mode" i], [class*="edit-mode" i], [id*="editmode" i], [class*="editmode" i], [data-edit-mode="true"], [data-editing="true"], .editing:not(#ui), .is-editing, .edit-mode, .mp-edit-mode',
    '[id*="shop" i], [class*="shop" i], [id*="community" i], [class*="community" i], [id*="event" i], [class*="event" i], #inventory-panel, #clothes-panel'
  ].join(', ');
  const EXCLUDE_EDIT_ZONE_SELECTOR = '#places-panel, #corner-tools, [id*="pad-" i]';
  // (Declared up here: applyStyle can run before the scheduler code below.)
  let lastApplyAt = 0;
  let firstPendingAt = 0;
  let firstPassDone = false;
  let pendingIsQuiet = false;
  let excludeCache = new WeakMap();
  let excludeCacheTime = 0;
  let excludeBodyEdit = false;
  let selfAncestorCache = new WeakMap();
  let currentUserNamesCache = null;
  let currentUserNamesAt = 0;
  const resetExcludeCache = () => {
    excludeCache = new WeakMap();
    selfAncestorCache = new WeakMap();
    excludeCacheTime = performance.now();
    const body = document.body;
    excludeBodyEdit = Boolean(body && (
      body.classList.contains('edit-mode') || body.classList.contains('mp-edit-mode') ||
      body.classList.contains('editing') || body.dataset.editMode === 'true' || body.dataset.editing === 'true'));
  };
  // Flags: 1 locked notice, 2 theme UI (never excluded), 4 bad area,
  // 8 edit zone (bad only while the page is in edit mode).
  const exclusionFlags = (el) => {
    if (!el) return 0;
    const cached = excludeCache.get(el);
    if (cached !== undefined) return cached;
    let flags = el.parentElement ? exclusionFlags(el.parentElement) : 0;
    if (el.hasAttribute('data-mp-locked-notice')) flags |= 1;
    if (el.id === NAV_ITEM_ID || el.id === PANEL_ID || el.id === 'bottom-nav') flags |= 2;
    if (el.matches(EXCLUDE_BAD_SELECTOR)) flags |= 4;
    if (el !== document.body && el !== document.documentElement && el.matches(SEASONAL_SELECTOR)) flags |= 4;
    if (el.matches(EXCLUDE_EDIT_ZONE_SELECTOR)) flags |= 8;
    excludeCache.set(el, flags);
    return flags;
  };
  const isExcluded = (el) => {
    if (!el || !(el instanceof Element)) return true;
    if (performance.now() - excludeCacheTime > 250) resetExcludeCache();
    const flags = exclusionFlags(el);
    if (flags & 1) return true;
    if (flags & 2) return false;
    return Boolean((flags & 4) || (excludeBodyEdit && (flags & 8)));
  };
  // The original check, kept for reference and for the self-test below.
  const isExcludedUncached = (el) => {
    if (!el || !(el instanceof Element)) return true;
    if (el.closest('[data-mp-locked-notice]')) return true;
    if (el.id === NAV_ITEM_ID || el.id === PANEL_ID || el.closest(`#${NAV_ITEM_ID}, #${PANEL_ID}`)) return false;
    // The game can leave editor-related classes/containers on the navigation
    // bar after edit mode closes. The bottom navigation is never editor UI:
    // let its own edit-mode hide/restore logic control visibility instead.
    if (el.id === 'bottom-nav' || el.closest('#bottom-nav')) return false;
    if (isTradingElement(el) || isEditModeElement(el)) return true;
    for (let node = el; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
      if (node.matches(SEASONAL_SELECTOR)) return true;
    }

    return Boolean(
      el.closest(
        '[id*="shop" i], [class*="shop" i], ' +
        '[id*="community" i], [class*="community" i], ' +
        '[id*="event" i], [class*="event" i], ' +
        '#inventory-panel, #inventory-panel *, #clothes-panel, #clothes-panel *'
      )
    );
  };

  // The same person must give the same key in the pad chat log and in an
  // overhead bubble, so labels like "Whisper from …", "(whisper)", "(you)" and
  // a trailing colon are stripped.
  const normalizeSpeakerName = (rawKey) =>
    (rawKey || '').toString()
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/^whisper(?:ing)?\s+(?:from|to)\s+/i, '')
      .replace(/\s*\((?:whisper(?:s|ing)?|you|me)\)\s*$/i, '')
      .replace(/[:：]+\s*$/, '')
      .trim()
      .toLowerCase();

  const detectCurrentUserNames = () => {
    // Same answer for the whole pass (the cache resets with the exclusion
    // cache, at most every 250 ms).
    // Your own name almost never changes: look it up at most every 2 s.
    if (currentUserNamesCache && performance.now() - currentUserNamesAt < 2000) return new Set(currentUserNamesCache);
    const names = new Set();
    document.querySelectorAll(
      '#hud-player-name, #player-hud-card [class*="name" i], #player-hud-card [id*="name" i], [class*="self-name" i], [class*="my-name" i], [class*="local-player" i] [class*="name" i], [data-self="true"] [class*="name" i], [data-is-self="true"] [class*="name" i]'
    ).forEach((el) => {
      if (isExcluded(el)) return;
      const t = normalizeSpeakerName(el.textContent || '');
      if (t && t.length <= 40) names.add(t);
    });
    currentUserNamesCache = names;
    currentUserNamesAt = performance.now();
    return new Set(names);
  };

  const isSelfSpeaker = (rawKey, bubbleOrNameEl, selfNames) => {
    const clean = normalizeSpeakerName(rawKey);
    if (clean && selfNames.has(clean)) return true;
    if (!bubbleOrNameEl || !bubbleOrNameEl.closest) return false;
    if (performance.now() - excludeCacheTime > 250) resetExcludeCache();
    const cached = selfAncestorCache.get(bubbleOrNameEl);
    if (cached !== undefined) return cached;
    const found = Boolean(bubbleOrNameEl.closest('[class*="self" i], [class*="own" i], [class*="local" i], [data-self="true"], [data-is-self="true"]'));
    selfAncestorCache.set(bubbleOrNameEl, found);
    return found;
  };

  // Name colors: your own name gets a random color each session. Everyone else
  // gets whichever color is used least so far (ties picked at random), and
  // your color is the last one to be handed out again. So the people in a room
  // almost always have different colors from you and from each other. Within a
  // session each person keeps one color, shared by the chat log and bubbles.
  const pastelUseCount = new Array(pastelPalette.length).fill(0);
  let selfPastelIndex = null;
  // Each color's position on the color wheel (0-360).
  const PALETTE_HUES = pastelPalette.map((hex) => rgbToHsl(hexToRgb(hex)).h);
  const hueDistance = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
  // Next person's color: first the least-used colors (your own counts a bit
  // extra, so it is reused last), then of those the one furthest around the
  // color wheel from every color already in use. So after blue comes a red or
  // orange, then a green, then a violet, and look-alike neighbors only appear
  // once the far-apart colors are taken.
  const pickLeastUsedPastel = () => {
    let best = Infinity;
    let candidates = [];
    pastelUseCount.forEach((count, index) => {
      const score = count + (index === selfPastelIndex ? 0.5 : 0);
      if (score < best) { best = score; candidates = [index]; }
      else if (score === best) candidates.push(index);
    });
    const inUse = pastelUseCount.map((count, index) => (count > 0 ? index : -1)).filter((index) => index >= 0);
    if (!inUse.length) return candidates[Math.floor(Math.random() * candidates.length)];
    let bestSpread = -1;
    let choices = [];
    candidates.forEach((index) => {
      const spread = Math.min(...inUse.filter((other) => other !== index).map((other) => hueDistance(PALETTE_HUES[index], PALETTE_HUES[other])), 360);
      if (spread > bestSpread + 0.5) { bestSpread = spread; choices = [index]; }
      else if (Math.abs(spread - bestSpread) <= 0.5) choices.push(index);
    });
    return choices[Math.floor(Math.random() * choices.length)];
  };
  const getPastelIndexForSpeaker = (rawKey, isSelf = false) => {
    const key = normalizeSpeakerName(rawKey);
    if (!key) return null;
    if (speakerPastelMap.has(key)) return speakerPastelMap.get(key);
    let idx;
    if (isSelf) {
      idx = selfPastelIndex !== null ? selfPastelIndex : Math.floor(Math.random() * pastelPalette.length);
      selfPastelIndex = idx;
    } else {
      idx = pickLeastUsedPastel();
    }
    pastelUseCount[idx] += 1;
    speakerPastelMap.set(key, idx);
    return idx;
  };
  // Other Hexed parts (the cinema's "(Name) paused the video") ask for a
  // player's name colour here, so it's the same one their chat name has.
  window.__hexedNameColor = (name) => {
    try { const i = getPastelIndexForSpeaker(name); return i === null ? '' : pastelPalette[i]; } catch (_) { return ''; }
  };

  const menuBackdrops = `#bottom-nav-backdrop, #nav-backdrop, #bottom-bar, [id*="bottom-nav" i][id*="wrap" i], [id*="bottom-nav" i][id*="bg" i], [class*="bottom-nav" i][id*="wrap" i], [class*="bottom-nav" i][id*="bg" i]`;

  const emojiContainers = [
    '.mp-emoji-picker', '.mp-emoji-panel', '.emoji-picker', '.emoji-panel',
    '#phone-pad-chat .mp-emoji-picker', '#phone-pad-chat .mp-emoji-panel',
    '#phone-chat .mp-emoji-picker', '#phone-chat .mp-emoji-panel'
  ].map(sel => `${sel}${guard}`).join(',');

  // Only buttons inside an emoji picker (previously any element anywhere with
  // "emoji" in its name).
  const EMOJI_PICKERS = ['#mp-emoji-picker', '.mp-emoji-picker', '.mp-emoji-panel', '.emoji-picker', '.emoji-panel'];
  const emojiItems = EMOJI_PICKERS
    .flatMap((picker) => [`${picker} button`, `${picker} [role="button"]`, `${picker} .mp-emoji`, `${picker} .emoji-item`])
    .map(sel => `${sel}${guard}`).join(',');

  // The game's own overhead chat bubbles only (previously anything whose class
  // contained "bubble", "speech", "say" or "talk").
  const WORLD_BUBBLES = ['.mp-bubble', '.mp-speech', '.mp-say'];
  const WORLD_BUBBLE_QUERY = WORLD_BUBBLES.join(', ');
  const screenChatBubbles = WORLD_BUBBLES.map((sel) => `${sel}${worldBubbleGuard}`).join(',');

  // The game's own speaker line (.mp-bubble-speaker) is left exactly as the game
  // lays it out (centered); only its color is set, elsewhere.
  const screenBubbleNames = WORLD_BUBBLES.flatMap((bubble) => [
    `${bubble} [class*="name" i]:not(.mp-bubble-speaker)${worldBubbleGuard}`,
    `${bubble} [class*="sender" i]${worldBubbleGuard}`, `${bubble} [class*="author" i]${worldBubbleGuard}`,
    `${bubble} > header${worldBubbleGuard}`
  ]).join(',');

  // The room rating buttons only (previously anything named "upvote" etc.).
  const rateUpSelectors = [`.room-vote-up${guard}`, `[data-mp-rate="up"]${guard}`].join(',');
  const rateDownSelectors = [`.room-vote-down${guard}`, `[data-mp-rate="down"]${guard}`].join(',');

  const levelAndHudBoxes = [
    '#top-hud .hud-card', '#player-hud-card .hud-card', '#top-hud button', '#player-hud-card button',
    '#currency-hud button', '#top-hud [role="button"]', '#player-hud-card [role="button"]',
    '#current-room-panel',
    '#mailbox-button', '#random-room-button', '#corner-tools', '#places-panel', '#settings-button'
  ].map(sel => `${sel}${guard}`).join(',');

  const tagRateButtons = () => {
    document.querySelectorAll('.room-vote-up').forEach((el) => {
      if (!isExcluded(el) && el.getAttribute('data-mp-rate') !== 'up') {
        el.setAttribute('data-mp-rate', 'up');
      }
    });
    document.querySelectorAll('.room-vote-down').forEach((el) => {
      if (!isExcluded(el) && el.getAttribute('data-mp-rate') !== 'down') {
        el.setAttribute('data-mp-rate', 'down');
      }
    });
  };

  const applyLiveGameWhisperStyling = (bubbleOnly = null) => {
    const whispers = bubbleOnly
      ? bubbleOnly.querySelectorAll(':scope > .mp-stacked-message.mp-whisper-message')
      : document.querySelectorAll('.mp-stacked-message.mp-whisper-message');
    if (!whispers.length) return;

    // Overhead whispers are never themed: charcoal bubble, deep red inside.
    const outer = getWorldBubbleColors();
    const wc = WORLD_WHISPER_COLORS;

    whispers.forEach((whisper) => {
      if (isExcluded(whisper) || whisper.closest('#phone-pad-chat, #phone-chat')) return;

      const bubble = bubbleOnly || whisper.closest('.mp-bubble.mp-message-stack');
      if (bubble && !isExcluded(bubble)) {
        setStylePropIfChanged(bubble, 'background-color', outer.bg);
        setStylePropIfChanged(bubble, 'background-image', 'none');
        setStylePropIfChanged(bubble, 'border-color', '#000000');
        setStylePropIfChanged(bubble, 'padding', '7px 11px');
        setStylePropIfChanged(bubble, 'box-sizing', 'border-box');
      }

      setStylePropIfChanged(whisper, 'background-color', wc.bg);
      setStylePropIfChanged(whisper, 'background-image', 'none');
      setStylePropIfChanged(whisper, 'color', wc.text);
      setStylePropIfChanged(whisper, 'text-shadow', wc.glow);
      setStylePropIfChanged(whisper, 'border', `1px solid ${wc.border}`);
      setStylePropIfChanged(whisper, 'border-radius', '8px');
      setStylePropIfChanged(whisper, 'box-sizing', 'border-box');
      setStylePropIfChanged(whisper, 'display', 'block');
      setStylePropIfChanged(whisper, 'width', 'auto');
      setStylePropIfChanged(whisper, 'max-width', '100%');
      setStylePropIfChanged(whisper, 'margin', '0');
      setStylePropIfChanged(whisper, 'padding', '7px 10px');

      whisper.querySelectorAll('*').forEach((child) => {
        if (
          !isExcluded(child) &&
          !child.closest('[data-mp-pastel-name], [data-mp-self-name]') &&
          !child.hasAttribute('data-mp-pastel-name') &&
          !child.hasAttribute('data-mp-self-name')
        ) {
          setStylePropIfChanged(child, 'color', wc.text);
          setStylePropIfChanged(child, 'text-shadow', wc.glow);
        }
      });
    });
  };

  const applyConsecutiveWhisperGrouping = (liveBubbleOnly = null, padChatLogOnly = null) => {
    const radius = (joinsPrevious, joinsNext) => {
      if (joinsPrevious && joinsNext) return '2px';
      if (joinsPrevious) return '2px 2px 8px 8px';
      if (joinsNext) return '8px 8px 2px 2px';
      return '8px';
    };

    const applyGroupToSiblings = (children, isWhisper, getPlayer, styleTargets, getRadius = radius) => {
      const entries = Array.from(children)
        .filter((element) => !isExcluded(element))
        .map((element) => ({
          element,
          player: isWhisper(element) ? getPlayer(element) : null,
          whisper: isWhisper(element)
        }));

      entries.forEach((entry, index) => {
        if (!entry.whisper) return;
        const previous = entries[index - 1];
        const next = entries[index + 1];
        const joinsPrevious = Boolean(entry.player && previous?.whisper && previous.player === entry.player);
        const joinsNext = Boolean(entry.player && next?.whisper && next.player === entry.player);

        styleTargets(entry.element).forEach((target) => {
          if (!target || isExcluded(target)) return;
          setStylePropIfChanged(target, 'border-radius', getRadius(joinsPrevious, joinsNext));

          if (joinsPrevious) {
            setStylePropIfChanged(target, 'border-top-width', '0');
            setStylePropIfChanged(target, 'margin-top', target.closest('#phone-pad-chat') ? '0' : '-1px');
          } else {
            removeStylePropIfPresent(target, 'border-top-width');
            removeStylePropIfPresent(target, 'margin-top');
          }

          if (joinsNext) {
            setStylePropIfChanged(target, 'border-bottom-width', '0');
            setStylePropIfChanged(target, 'margin-bottom', '0');
          } else {
            removeStylePropIfPresent(target, 'border-bottom-width');
            removeStylePropIfPresent(target, 'margin-bottom');
          }
        });
      });
    };

    const applyPadChatLogGrouping = (log) => {
      if (!log || isExcluded(log)) return;
      applyGroupToSiblings(
        log.children,
        (el) => el.matches('.mp-whisper'),
        (el) => `${(el.getAttribute('data-player') || '').trim().toLowerCase()}|${(el.getAttribute('data-recipient') || '').trim().toLowerCase()}`,
        (el) => [el],
        (joinsPrevious, joinsNext) => {
          if (joinsPrevious && joinsNext) return '0';
          if (joinsPrevious) return '0 0 8px 8px';
          if (joinsNext) return '8px 8px 0 0';
          return '8px';
        }
      );
    };

    if (padChatLogOnly) {
      applyPadChatLogGrouping(padChatLogOnly);
    } else if (!liveBubbleOnly) {
      document.querySelectorAll('#phone-pad-chat .mp-chat-log').forEach(applyPadChatLogGrouping);
    }

    const liveBubbles = liveBubbleOnly
      ? [liveBubbleOnly]
      : padChatLogOnly
        ? []
        : document.querySelectorAll('.mp-bubble.mp-message-stack');

    liveBubbles.forEach((bubble) => {
      if (isExcluded(bubble)) return;
      const hasLiveWhispers = bubble.querySelector(':scope > .mp-stacked-message.mp-whisper-message');
      if (!hasLiveWhispers) return;

      const speaker = bubble.querySelector(
        ':scope > .mp-bubble-speaker, .mp-bubble-speaker, [class*="speaker" i], [class*="sender" i], [class*="author" i], [class*="name" i]'
      );
      const label = (speaker?.textContent || '').trim().replace(/\s+/g, ' ').toLowerCase();
      const player = (
        label ||
        bubble.getAttribute('data-sender') ||
        bubble.getAttribute('data-author') ||
        bubble.getAttribute('data-user') ||
        bubble.getAttribute('data-player') ||
        ''
      ).trim().toLowerCase();

      applyGroupToSiblings(
        bubble.children,
        (el) => el.matches('.mp-stacked-message.mp-whisper-message'),
        () => player,
        (el) => [el],
        (joinsPrevious, joinsNext) => {
          if (joinsPrevious && joinsNext) return '0';
          if (joinsPrevious) return '0 0 8px 8px';
          if (joinsNext) return '8px 8px 0 0';
          return '8px';
        }
      );
    });
  };

  const tagSpeakerNamesAndBubbles = () => {
    const preset = getActivePreset();
    const nameSelector = '[class*="name" i], [class*="sender" i], [class*="author" i], [class*="user" i], [class*="speaker" i], header';
    const selfNames = detectCurrentUserNames();
    selfNames.forEach((name) => getPastelIndexForSpeaker(name, true));

    const selfPlayerIds = new Set();
    document.querySelectorAll('#phone-pad-chat .mp-chat-log > div[data-player] > strong').forEach((nameEl) => {
      const playerId = nameEl.parentElement?.getAttribute('data-player');
      if (playerId && !nameEl.parentElement.matches('.mp-whisper') &&
          selfNames.has(normalizeSpeakerName(nameEl.textContent || ''))) {
        selfPlayerIds.add(playerId);
      }
    });
    document.querySelectorAll('#phone-pad-chat .mp-chat-log > .mp-whisper[data-player]').forEach((whisper) => {
      if (selfPlayerIds.has(whisper.getAttribute('data-player'))) {
        whisper.setAttribute('data-mp-self-whisper', 'true');
      } else {
        whisper.removeAttribute('data-mp-self-whisper');
      }
    });
    const themeSignature = `${themeState.mode}:${themeState.presetKey}:${themeState.customHex}:${themeState.backgroundMode}:${[...selfNames].join(',')}`;

    const applyNameColoring = (nameEl, rawKey) => {
      if (!nameEl || isExcluded(nameEl)) return;

      const cleanKey = (rawKey || '').trim();
      const isPadChatName = Boolean(nameEl.closest('#phone-pad-chat .mp-chat-log'));
      // In the pad chat log, "you" is decided by the name alone. The looser
      // check (any ancestor class containing "self", "own" or "local") could
      // match a page-wide class and paint every log name in your color.
      const isSelf = isPadChatName
        ? selfNames.has(normalizeSpeakerName(cleanKey))
        : isSelfSpeaker(cleanKey, nameEl, selfNames);
      // Names on the light pad-chat surface get a deeper shade; names inside a
      // dark-red (Charcoal) whisper row keep the original pastel. On White and
      // Glass the whisper rows are a light red, so names use the deeper shade.
      // (The whole overhead whisper bubble carries a "whisper" class too; only
      // the red message part inside it counts as the whisper row.)
      const onWhisperRow = Boolean(nameEl.closest('[class*="whisper" i]:not(.mp-message-stack):not(.mp-bubble)'));
      // Overhead whisper bubbles on White and Glass use the same shades as the
      // log; normal (charcoal) overhead bubbles keep the pastel.
      const bubbleEl = isPadChatName ? null : nameEl.closest('.mp-bubble');
      const inWhisperBubble = Boolean(bubbleEl && (bubbleEl.matches('.mp-whisper-stack') ||
        bubbleEl.querySelector(':scope > .mp-stacked-message.mp-whisper-message')));
      const tintName = (hex) => (isPadChatName
        ? ((!onWhisperRow || isLightSurface() || isGlass()) ? padChatNameColor(hex) : hex)
        : hex);
      const sig = `${themeSignature}|${cleanKey.toLowerCase()}|${isSelf ? 'self' : 'pastel'}|${isPadChatName ? 'pad' : 'world'}|${onWhisperRow ? 'w' : 'n'}|${inWhisperBubble ? 'wb' : 'nb'}`;

      if (nameEl.dataset.mpSpeakerSig === sig) return;
      nameEl.dataset.mpSpeakerSig = sig;

      nameEl.removeAttribute('data-mp-pastel-name');
      nameEl.removeAttribute('data-mp-self-name');

      const targets = [nameEl, ...Array.from(nameEl.querySelectorAll('*'))].filter((n) => !isExcluded(n));

      // Overhead bubbles use exactly the same color as the pad chat log for
      // everyone, yourself included, so only pad chat keeps this branch.
      if (isSelf && isPadChatName) {
        {
          const idx = getPastelIndexForSpeaker(cleanKey);
          if (idx !== null) {
            const idxStr = String(idx);
            const hex = tintName(pastelPalette[idx]);
            const outline = nameOutlineFor(pastelPalette[idx], isPadChatName, onWhisperRow);
            nameEl.setAttribute('data-mp-pastel-name', idxStr);
            targets.forEach((node) => {
              node.setAttribute('data-mp-pastel-name', idxStr);
              setStylePropIfChanged(node, 'text-shadow', outline);
              setStylePropIfChanged(node, 'color', hex);
              setStylePropIfChanged(node, '-webkit-text-fill-color', hex);
              setStylePropIfChanged(node, 'background-image', 'none');
              setStylePropIfChanged(node, 'background-clip', 'border-box');
              setStylePropIfChanged(node, '-webkit-background-clip', 'border-box');
            });
          }
          return;
        }

        nameEl.setAttribute('data-mp-self-name', 'true');
        targets.forEach((node) => {
          node.setAttribute('data-mp-self-name', 'true');
          if (isPadChatName) {
            removeStylePropIfPresent(node, 'background-image');
            removeStylePropIfPresent(node, 'background-clip');
            removeStylePropIfPresent(node, '-webkit-background-clip');
            setStylePropIfChanged(node, 'color', '#E6E6E6');
            setStylePropIfChanged(node, '-webkit-text-fill-color', '#E6E6E6');
          } else {
            setStylePropIfChanged(node, 'color', '#E6E6E6');
            setStylePropIfChanged(node, '-webkit-text-fill-color', '#E6E6E6');
            removeStylePropIfPresent(node, 'background-image');
            removeStylePropIfPresent(node, 'background-clip');
            removeStylePropIfPresent(node, '-webkit-background-clip');
          }
        });
        return;
      }

const idx = getPastelIndexForSpeaker(cleanKey);
      if (idx === null) return;

      const hex = tintName(pastelPalette[idx]);
      const outline = nameOutlineFor(pastelPalette[idx], isPadChatName, onWhisperRow);
      const idxStr = String(idx);
      nameEl.setAttribute('data-mp-pastel-name', idxStr);

      targets.forEach((node) => {
        node.setAttribute('data-mp-pastel-name', idxStr);
        setStylePropIfChanged(node, 'text-shadow', outline);
        setStylePropIfChanged(node, 'color', hex);
        setStylePropIfChanged(node, '-webkit-text-fill-color', hex);
        setStylePropIfChanged(node, 'background-image', 'none');
        setStylePropIfChanged(node, 'background-clip', 'border-box');
        setStylePropIfChanged(node, '-webkit-background-clip', 'border-box');
      });
    };

    const bubbles = document.querySelectorAll(WORLD_BUBBLE_QUERY);

    bubbles.forEach((bubble) => {
      if (isExcluded(bubble) || bubble.closest('#phone-pad-chat, #phone-chat')) return;

      let nameEl =
        bubble.querySelector(':scope > .mp-bubble-speaker') ||
        bubble.querySelector('.mp-bubble-speaker') ||
        bubble.querySelector(nameSelector);
      if (nameEl && isExcluded(nameEl)) nameEl = null;

      if (!nameEl) {
        const firstBlock = Array.from(bubble.children).find((ch) => {
          if (isExcluded(ch)) return false;
          const txt = (ch.textContent || '').trim();
          return txt.length > 0 && txt.length <= 36 && ch.children.length === 0;
        });
        if (firstBlock && bubble.children.length > 1) nameEl = firstBlock;
      }

      const speakerKey =
        (nameEl && (nameEl.textContent || '').trim()) ||
        bubble.getAttribute('data-sender') ||
        bubble.getAttribute('data-author') ||
        bubble.getAttribute('data-user') ||
        bubble.getAttribute('data-player') ||
        '';

      if (nameEl) applyNameColoring(nameEl, speakerKey);
    });

    document.querySelectorAll('#phone-pad-chat, #phone-chat').forEach((root) => {
      if (isExcluded(root)) return;
      root.querySelectorAll(nameSelector).forEach((nameEl) => {
        if (root.id === 'phone-pad-chat' && nameEl.closest('#phone-pad-chat > header')) return;
        if (
          isExcluded(nameEl) ||
          nameEl.closest(`#${NAV_ITEM_ID}, #${PANEL_ID}, [class*="emoji" i], form, input, textarea`)
        ) return;

        const text = (nameEl.textContent || '').trim();
        if (!text || text.length > 40) return;
        applyNameColoring(nameEl, text);
      });

      if (root.id === 'phone-pad-chat') {
        root.querySelectorAll('.mp-chat-log > div[data-player] > strong').forEach((nameEl) => {
          if (isExcluded(nameEl)) return;
          const text = (nameEl.textContent || '').trim();
          if (!text || text.length > 40) return;
          const row = nameEl.parentElement;
          let colorKey = text;
          // Whisper rows take the color of the person named on the row, the
          // same color that person's name has overhead: "Whisper from X" and
          // "Whisper to X" are both colored as X.
          if (row?.matches('.mp-whisper')) {
            colorKey = text.replace(/^whisper(?:ing)?\s+(?:from|to)\s+/i, '').trim() || text;
          }
          applyNameColoring(nameEl, colorKey);
          // Pad chat log whisper labels: "Whisper to …" is white,
          // "Whisper from …" is pinkish red.
          if (row?.matches('.mp-whisper')) {
            const whisperLabelColor = /^\s*whisper\s+to\b/i.test(text) ? (themeState.backgroundMode === 'light' ? '#3A3A3A' : '#FFFFFF')
              : /^\s*whisper\s+from\b/i.test(text) ? (themeState.backgroundMode === 'light' ? '#E8404F' : '#F2627F') : null;
            if (whisperLabelColor) {
              [nameEl, ...Array.from(nameEl.querySelectorAll('*'))].forEach((node) => {
                if (isExcluded(node)) return;
                setStylePropIfChanged(node, 'color', whisperLabelColor);
                setStylePropIfChanged(node, '-webkit-text-fill-color', whisperLabelColor);
              });
            }
          }
        });
      }
    });

    lastSpeakerPassCount = bubbles.length;
  };

  const clearAccentInlineStyles = () => {
    document.querySelectorAll(
      `#bottom-nav button:not(#${TOGGLE_ID}):not(#${CLOSE_BTN_ID}):not(.mp-emoji-toggle), #bottom-nav .nav-button, #bottom-nav [role="button"]:not(#${TOGGLE_ID}), #bottom-nav a, #corner-tools-toggle, #phone-pad-chat > header, #phone-pad-chat button:not([data-mp-rate]):not(.mp-swatch-btn):not(#${TOGGLE_ID}):not(#${CLOSE_BTN_ID}):not(.mp-emoji-toggle), #phone-chat button:not([data-mp-rate]):not(.mp-swatch-btn):not(#${TOGGLE_ID}):not(#${CLOSE_BTN_ID}):not(.mp-emoji-toggle)`
    ).forEach((el) => {
      if (!el || isExcluded(el)) return;
      removeStylePropIfPresent(el, 'background');
      removeStylePropIfPresent(el, 'background-color');
      removeStylePropIfPresent(el, 'background-image');
    });
  };

  const ensurePadChatHeading = (padChat) => {
    if (!padChat || isExcluded(padChat)) return;
    const header = padChat.querySelector(':scope > header');
    if (!header || isExcluded(header)) return;

    const walker = document.createTreeWalker(header, NodeFilter.SHOW_TEXT);
    let textNode;
    let found = false;
    let titleHost = null;

    while ((textNode = walker.nextNode())) {
      if (/^\s*pad(?:\s+chat)?\s*$/i.test(textNode.textContent || '')) {
        if (textNode.textContent !== 'Pad Chat') textNode.textContent = 'Pad Chat';
        found = true;
        titleHost = textNode.parentElement;
        break;
      }
    }

    if (!found) {
      const labelElement = Array.from(header.querySelectorAll('*')).find((el) =>
        !isExcluded(el) &&
        el.children.length === 0 &&
        /^\s*pad(?:\s+chat)?\s*$/i.test(el.textContent || '')
      );
      if (labelElement) {
        if (labelElement.textContent !== 'Pad Chat') labelElement.textContent = 'Pad Chat';
        found = true;
        titleHost = labelElement;
      }
    }

    if (!found && !header.querySelector('.mp-pad-chat-title')) {
      const label = document.createElement('span');
      label.className = 'mp-pad-chat-title';
      label.textContent = 'Pad Chat';
      header.insertBefore(label, header.firstChild);
    }

    const title = header.querySelector('.mp-pad-chat-title');
    if (title && !isExcluded(title)) {
      setStylePropIfChanged(title, 'color', getPadHeaderInk());
      setStylePropIfChanged(title, 'font-weight', '700');
    }
    // Glass only: the "Pad Chat" words are white with a slight black glow.
    const titleEl = title || titleHost;
    const hostFlag = titleEl === header ? 'true' : 'false';
    if (header.getAttribute('data-mp-title-host') !== hostFlag) header.setAttribute('data-mp-title-host', hostFlag);
    if (titleEl && !isExcluded(titleEl)) {
      if (isGlass()) {
        setStylePropIfChanged(titleEl, 'color', '#FFFFFF');
        setStylePropIfChanged(titleEl, '-webkit-text-fill-color', '#FFFFFF');
        setStylePropIfChanged(titleEl, 'text-shadow', GLASS_TEXT_GLOW);
      } else if (titleEl.style.getPropertyValue('text-shadow')) {
        titleEl.style.removeProperty('text-shadow');
        titleEl.style.removeProperty('-webkit-text-fill-color');
        if (titleEl === header) setStylePropIfChanged(titleEl, 'color', getPadHeaderTextInk(header));
        else titleEl.style.removeProperty('color');
      }
    }
  };

  const saveNavPosition = () => {
    try { localStorage.setItem(NAV_POSITION_KEY, navPosition); } catch (_) {}
  };

  const getNavCardMeasurementKey = (item, index, targetType = 'card') => {
    const inner = item.matches('button, .nav-button, [role="button"], a')
      ? item
      : item.querySelector('button, .nav-button, [role="button"], a');
    const stableId = item.id || inner?.id || item.getAttribute('data-nav-id') ||
      inner?.getAttribute('data-nav-id');
    return `${targetType}:${stableId || `index-${index}`}`;
  };

  const measureLeftNavCardDimensions = (nav) => {
    if (!nav || navPosition !== 'left' || nav.dataset.mpIsDragging) return false;

    const cards = Array.from(nav.children).filter((item) =>
      item instanceof HTMLElement &&
      !isExcluded(item) &&
      !item.matches('#navigation-toggle, #mp-theme-nav-item, #mp-theme-nav-btn, #mp-theme-nav-panel, #mp-theme-panel-close') &&
      !item.closest('#mp-theme-nav-item, #mp-theme-nav-panel')
    );
    if (!cards.length) return false;

    const measurements = [];
    cards.forEach((item, index) => {
      const cardRect = item.getBoundingClientRect();
      if (cardRect.width >= 20 && cardRect.height >= 20) {
        measurements.push({
          key: getNavCardMeasurementKey(item, index, 'card'),
          width: Math.round(cardRect.width),
          height: Math.round(cardRect.height)
        });
      }

      const innerBtn = item.matches('button, .nav-button, [role="button"], a')
        ? item
        : item.querySelector('button, .nav-button, [role="button"], a');
      if (innerBtn && !isExcluded(innerBtn)) {
        const buttonRect = innerBtn.getBoundingClientRect();
        if (buttonRect.width >= 20 && buttonRect.height >= 20) {
          measurements.push({
            key: getNavCardMeasurementKey(item, index, 'button'),
            width: Math.round(buttonRect.width),
            height: Math.round(buttonRect.height)
          });
        }
      }
    });

    if (!measurements.length) return false;
    cachedNavCardMeasurements = new Map(measurements.map((entry) => [entry.key, entry]));
    const firstButton = measurements.find((entry) => entry.key.startsWith('button:'));
    const firstCard = measurements.find((entry) => entry.key.startsWith('card:'));
    const canonical = firstButton || firstCard;
    if (canonical) cachedCardDims = { width: canonical.width, height: canonical.height };

    try {
      localStorage.setItem(NAV_CARD_DIMS_KEY, JSON.stringify({
        width: cachedCardDims.width,
        height: cachedCardDims.height,
        cards: measurements
      }));
    } catch (_) {}

    return true;
  };

  const ensureNavPositionControls = () => {
    if (document.documentElement.dataset.mpNavCycleHandler === 'top-bottom-v2') return;

    // Keep the original shared guard so an older copy of this userscript
    // cannot attach a second navigation-toggle handler on the same page.
    document.documentElement.dataset.mpNavCycleHandler = 'top-bottom-v2';

    const handleToggleActivate = (event) => {
      const eventTarget = event.target instanceof Element ? event.target : null;
      if (!eventTarget) return;

      if (eventTarget.closest(`#${NAV_ITEM_ID}, #${PANEL_ID}`)) return;

      const clickedToggle = eventTarget.closest('#navigation-toggle');
      if (!clickedToggle || isExcluded(clickedToggle)) return;
      if (touchUI()) return;            // phones: the game's Menu button opens its menu

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      // 6.1: only a real click or tap moves the menu. The game "clicks" this
      // button itself when it switches to phone mode (small window), which
      // used to flip the menu to the other side on its own.
      if (!event.isTrusted) return;

      const currentNav = document.getElementById('bottom-nav');
      if (!currentNav || isExcluded(currentNav)) return;

      if (navPosition === 'left') {
        measureLeftNavCardDimensions(currentNav);
      }

      navPosition = navPosition === 'bottom' ? 'left' : 'bottom';
      bottomHeightNeedsMeasure = true;
      currentNav.classList.remove('right', 'dock-right', 'collapsed', 'closed', 'hidden');
      saveNavPosition();
      applyNavPosition(currentNav, { measureCards: true });

      if (isPanelOpen) {
        const themeToggle = document.getElementById(TOGGLE_ID);
        const themePanel = document.getElementById(PANEL_ID);
        if (themeToggle && themePanel) positionPanelBesideButton(themeToggle, themePanel);
      }
    };

    window.addEventListener('click', handleToggleActivate, true);
  };

  const syncDanceButtonPosition = () => {
    if (touchUI()) return;
    const danceButton = document.querySelector('.mp-dance-button');
    if (!danceButton || isExcluded(danceButton)) return;

    setStylePropIfChanged(danceButton, 'position', 'fixed');
    setStylePropIfChanged(danceButton, 'margin', '0');
    setStylePropIfChanged(danceButton, 'transform', 'none');
    setStylePropIfChanged(danceButton, 'translate', 'none');
    setStylePropIfChanged(danceButton, 'z-index', '10002');

    if (isHudTabHidden) {
      setStylePropIfChanged(danceButton, 'display', 'none');
      return;
    }

    setStylePropIfChanged(danceButton, 'display', '');

    const padChatPanel = document.getElementById('phone-pad-chat') || document.getElementById('phone-chat');
    const gap = 8;

    if (padChatPanel && !isExcluded(padChatPanel)) {
      const panelRect = padChatPanel.getBoundingClientRect();
      const btnWidth = danceButton.offsetWidth || 36;
      const btnHeight = danceButton.offsetHeight || 36;

      if (panelRect.width > 0 && panelRect.height > 0) {
        const maxLeft = Math.max(8, window.innerWidth - btnWidth - 8);
        const maxTop = Math.max(8, window.innerHeight - btnHeight - 8);
        const targetLeft = Math.min(maxLeft, Math.round(panelRect.right + gap));
        const targetTop = Math.max(8, Math.min(maxTop, Math.round(panelRect.bottom - btnHeight)));

        setStylePropIfChanged(danceButton, 'left', `${targetLeft}px`);
        setStylePropIfChanged(danceButton, 'right', 'auto');
        setStylePropIfChanged(danceButton, 'top', `${targetTop}px`);
        setStylePropIfChanged(danceButton, 'bottom', 'auto');
        return;
      }
    }

    setStylePropIfChanged(danceButton, 'left', '12px');
    setStylePropIfChanged(danceButton, 'right', 'auto');
    setStylePropIfChanged(danceButton, 'top', 'auto');
    setStylePropIfChanged(danceButton, 'bottom', '12px');
  };

  // ---- Bottom-dock button height ------------------------------------------
  // Every bottom-dock button (including Themes) uses this one height. It is
  // measured from the game's own buttons with our size locks briefly lifted,
  // so moving the dock, resizing, entering edit mode or changing rooms can no
  // longer leave a squeezed value behind.
  let bottomButtonHeight = (() => {
    try {
      const saved = Number(localStorage.getItem(BOTTOM_NAV_HEIGHT_KEY));
      if (Number.isFinite(saved) && saved >= 20 && saved <= 200) return Math.round(saved);
    } catch (_) {}
    return 0;
  })();
  let bottomHeightNeedsMeasure = true;
  let bottomHeightMeasuredNav = null;
  let bottomHeightMeasuredCount = -1;
  const SIZE_LOCK_PROPS = ['width', 'min-width', 'max-width', 'height', 'min-height', 'max-height', 'flex', 'aspect-ratio'];

  const getNavInnerButton = (item) => (
    item.matches('button, .nav-button, [role="button"], a')
      ? item
      : item.querySelector('button, .nav-button, [role="button"], a')
  );


  // 6.1: the bottom dock keeps the full-size 49px buttons at every window
  // size. The game's small-window breakpoint used to shrink them to 43px,
  // which made the bar shorter than its arrow and look squeezed.
  const BOTTOM_NAV_FIXED_HEIGHT = 49;
  const getBottomButtonHeight = () => {
    bottomButtonHeight = BOTTOM_NAV_FIXED_HEIGHT;
    return BOTTOM_NAV_FIXED_HEIGHT;
  };

  const getBottomDockArea = () => {
    const padChat = document.getElementById('phone-pad-chat') || document.getElementById('phone-chat');
    const padChatRight = (padChat && !isExcluded(padChat)) ? Math.max(0, padChat.getBoundingClientRect().right) : 0;
    const usableLeft = Math.min(window.innerWidth - 24, Math.max(12, padChatRight + 12));
    const usableRight = window.innerWidth - 12;
    const usableWidth = Math.max(160, usableRight - usableLeft);
    return { usableLeft, usableWidth };
  };

  const getBottomNavMaxWidth = (nav) => {
    const { usableWidth } = getBottomDockArea();
    // Everything fits, or only a sliver is missing: same as before.
    if (nav.scrollWidth <= usableWidth + 12) return usableWidth;
    const cs = window.getComputedStyle(nav);
    const chrome = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0) +
      (parseFloat(cs.borderLeftWidth) || 0) + (parseFloat(cs.borderRightWidth) || 0);
    const gap = parseFloat(cs.columnGap) || 0;
    const room = usableWidth - chrome;
    const n = Math.max(1, Math.floor((room + gap) / (BOTTOM_NAV_BUTTON_WIDTH + gap)));
    return Math.round(chrome + n * BOTTOM_NAV_BUTTON_WIDTH + (n - 1) * gap);
  };

  // ---- Left dock: fit between the top-left HUD and Pad Chat (6.1) ----------
  // The game's menu now has many more buttons, so at full size it no longer
  // fits a normal window: it ran up over the level card and down behind Pad
  // Chat, and the game's own 750px breakpoint snapped every button from 49px
  // to 43px. The side menu now gets its free space from what is actually on
  // screen, and every button gets one explicit size worked out from that
  // space. Same window -> same numbers, so nothing moves when you click.
  const LEFT_DOCK_LEFT = 12;
  const LEFT_DOCK_EDGE = 12;
  const LEFT_DOCK_SPACING = 8;
  const LEFT_DOCK_MAX_BUTTON = 49;
  const LEFT_DOCK_MIN_BUTTON = 36;
  const LEFT_DOCK_TOP_SELECTORS = ['#player-hud-group', '#player-hud-card', '#current-room-panel', '#mailbox-button', '#random-room-button'];
  const LEFT_DOCK_BOTTOM_SELECTORS = ['.mp-chat', '#phone-pad-chat', '#phone-chat'];

  const getLeftDockArea = () => {
    const vh = window.innerHeight;
    // Horizontal strip the menu occupies (one column wide).
    const stripLeft = LEFT_DOCK_LEFT;
    const stripRight = LEFT_DOCK_LEFT + BOTTOM_NAV_BUTTON_WIDTH + 24;
    const inStrip = (r) => r.width > 0 && r.height > 0 && r.left < stripRight && r.right > stripLeft;
    let top = LEFT_DOCK_EDGE;
    let bottom = vh - LEFT_DOCK_EDGE;
    LEFT_DOCK_TOP_SELECTORS.forEach((sel) => {
      const el = document.querySelector(sel);
      if (!el || isExcluded(el)) return;
      const r = el.getBoundingClientRect();
      if (inStrip(r) && r.top < vh / 2) top = Math.max(top, Math.round(r.bottom) + LEFT_DOCK_SPACING);
    });
    LEFT_DOCK_BOTTOM_SELECTORS.forEach((sel) => {
      const el = document.querySelector(sel);
      if (!el || isExcluded(el)) return;
      const r = el.getBoundingClientRect();
      if (inStrip(r) && r.top > vh / 2) bottom = Math.min(bottom, Math.round(r.top) - LEFT_DOCK_SPACING);
    });
    // Never squeeze it to nothing on a tiny window.
    if (bottom - top < 120) bottom = Math.min(vh - LEFT_DOCK_EDGE, top + 120);
    return { top, bottom, height: bottom - top };
  };

  // Always one column; buttons shrink to LEFT_DOCK_MIN_BUTTON, then it scrolls.
  const computeLeftDockLayout = (nav, count) => {
    const area = getLeftDockArea();
    const cs = window.getComputedStyle(nav);
    const chrome = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0) +
      (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0);
    const gap = parseFloat(cs.rowGap) || 0;
    const fit = (rows) => Math.floor((area.height - chrome - Math.max(0, rows - 1) * gap) / Math.max(1, rows));
    // Always a single column (as before 6.1); if it can't all fit, the menu scrolls.
    const columns = 1;
    let h = fit(Math.max(1, count));
    h = Math.max(LEFT_DOCK_MIN_BUTTON, Math.min(LEFT_DOCK_MAX_BUTTON, h));
    return { area, columns, buttonHeight: h };
  };

  // Icons follow the button height smoothly (32px at full size).
  const sizeLeftDockIcons = (button, buttonHeight) => {
    const icon = Math.max(20, Math.min(32, buttonHeight - 17));
    button.querySelectorAll('.nav-icon').forEach((el) => {
      if (isExcluded(el)) return;
      if (el.querySelector('img')) {
        // MiBay's logo is a wide image: only its height follows the button.
        setStylePropIfChanged(el, 'height', `${icon}px`);
        el.querySelectorAll('img').forEach((img) => setStylePropIfChanged(img, 'max-height', `${icon}px`));
        return;
      }
      ['width', 'min-width', 'max-width', 'height', 'min-height', 'max-height'].forEach((prop) =>
        setStylePropIfChanged(el, prop, `${icon}px`));
      setStylePropIfChanged(el, 'flex', `0 0 ${icon}px`);
    });
  };

  const clearLeftDockIcons = (button) => {
    button.querySelectorAll('.nav-icon').forEach((el) => {
      ['width', 'min-width', 'max-width', 'height', 'min-height', 'max-height', 'flex'].forEach((prop) => removeStylePropIfPresent(el, prop));
      el.querySelectorAll('img').forEach((img) => removeStylePropIfPresent(img, 'max-height'));
    });
  };

  // Place the menu on whole pixels (no translate(-50%)), so its edges never
  // land on half pixels and the arrow can sit exactly against them.
  const centerNav = (nav) => {
    if (!nav || roomEditModeActive || isExcluded(nav)) return;
    const rect = nav.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (navPosition === 'bottom') {
      const { usableLeft, usableWidth } = getBottomDockArea();
      const width = Math.min(rect.width, usableWidth);
      const centerX = usableLeft + usableWidth / 2 - 25;
      setStylePropIfChanged(nav, 'left', `${Math.max(usableLeft, Math.round(centerX - width / 2))}px`);
    } else {
      // Centered in the free space between the top-left HUD and Pad Chat.
      const area = getLeftDockArea();
      const height = Math.min(rect.height, area.height);
      setStylePropIfChanged(nav, 'top', `${Math.max(area.top, Math.round(area.top + (area.height - height) / 2))}px`);
    }
  };

  // Place the arrow against the menu's right edge. Called after every sizing
  // step and whenever the menu changes size, so it never uses stale numbers.
  const positionNavToggle = (nav) => {
    if (touchUI()) return;
    if (!nav || roomEditModeActive) return;
    const toggleCandidates = Array.from(document.querySelectorAll('#navigation-toggle')).filter((el) => !isExcluded(el));
    const navigationToggle = toggleCandidates[0] || null;
    if (!navigationToggle) return;

    for (let i = 1; i < toggleCandidates.length; i++) {
      const extra = toggleCandidates[i];
      setStylePropIfChanged(extra, 'display', 'none');
      setStylePropIfChanged(extra, 'visibility', 'hidden');
      setStylePropIfChanged(extra, 'pointer-events', 'none');
      if (extra.getAttribute('aria-hidden') !== 'true') extra.setAttribute('aria-hidden', 'true');
    }

    if (isHudTabHidden) {
      setStylePropIfChanged(navigationToggle, 'display', 'none');
      return;
    }

    const fullscreenRoot = document.fullscreenElement;
    const savedLocation = navToggleOriginalLocations.get(navigationToggle);

    if (fullscreenRoot && !isExcluded(fullscreenRoot) && !fullscreenRoot.contains(navigationToggle)) {
      if (!savedLocation) {
        navToggleOriginalLocations.set(navigationToggle, {
          parent: navigationToggle.parentNode,
          nextSibling: navigationToggle.nextSibling
        });
      }
      fullscreenRoot.appendChild(navigationToggle);
    } else if (!fullscreenRoot && savedLocation) {
      const originalParent = savedLocation.parent;
      if (originalParent && originalParent.isConnected) {
        const reference = savedLocation.nextSibling && savedLocation.nextSibling.parentNode === originalParent
          ? savedLocation.nextSibling
          : null;
        originalParent.insertBefore(navigationToggle, reference);
      } else if (nav.parentNode) {
        nav.parentNode.appendChild(navigationToggle);
      }
      navToggleOriginalLocations.delete(navigationToggle);
    }

    const { accent } = getActivePreset();
    setStylePropIfChanged(navigationToggle, 'position', 'fixed');
    setStylePropIfChanged(navigationToggle, 'display', 'inline-flex');
    setStylePropIfChanged(navigationToggle, 'align-items', 'center');
    setStylePropIfChanged(navigationToggle, 'justify-content', 'center');
    setStylePropIfChanged(navigationToggle, 'opacity', '1');
    setStylePropIfChanged(navigationToggle, 'pointer-events', 'auto');
    setStylePropIfChanged(navigationToggle, 'z-index', '2147483647');
    setStylePropIfChanged(navigationToggle, 'right', 'auto');
    setStylePropIfChanged(navigationToggle, 'bottom', 'auto');
    setStylePropIfChanged(navigationToggle, 'margin', '0');
    setStylePropIfChanged(navigationToggle, 'box-sizing', 'border-box');
    setStylePropIfChanged(navigationToggle, 'transform', 'none');
    setStylePropIfChanged(navigationToggle, 'translate', 'none');
    setStylePropIfChanged(navigationToggle, 'transition', 'none');
    // Arrow buttons: accent-colored button, arrow drawn in the background
    // color (charcoal or white).
    setStylePropIfChanged(navigationToggle, 'background', accent);
    setStylePropIfChanged(navigationToggle, 'background-color', accent);
    setStylePropIfChanged(navigationToggle, 'background-image', 'none');
    setStylePropIfChanged(navigationToggle, 'color', getArrowGlyphColor());
    setStylePropIfChanged(navigationToggle, '-webkit-text-fill-color', getArrowGlyphColor());
    setStylePropIfChanged(navigationToggle, 'border', '1px solid #000000');
    setStylePropIfChanged(navigationToggle, 'box-shadow', 'none');
    setStylePropIfChanged(navigationToggle, 'outline', 'none');
    // Square on the side touching the menu, rounded on the outside, in both docks.
    setStylePropIfChanged(navigationToggle, 'border-radius', '0 6px 6px 0');

    const navRect = nav.getBoundingClientRect();
    if (!navRect.width || !navRect.height) return;
    const toggleWidth = navigationToggle.offsetWidth || 28;
    const toggleHeight = navigationToggle.offsetHeight || 28;

    let toggleLeft = Math.round(navRect.right) - NAV_TOGGLE_OVERLAP_PX;
    toggleLeft = Math.min(toggleLeft, window.innerWidth - toggleWidth - 4);
    let toggleTop = Math.round(navRect.top + (navRect.height - toggleHeight) / 2);
    toggleTop = Math.max(4, Math.min(toggleTop, window.innerHeight - toggleHeight - 4));

    // Set the position, then check where the arrow really landed. Anything on
    // the page that shifts a fixed element (a parent with a transform, a native
    // margin, a late style) shows up as a difference, which is cancelled out.
    // This is what kept the arrow 1-2px off right after logging in.
    let offset = navigationToggle.__mpPlacementOffset || { x: 0, y: 0 };
    // Safety: a correction can only ever be small. If it isn't, measurements
    // can't be trusted right now, so start from zero instead of building up.
    if (Math.abs(offset.x) > 60 || Math.abs(offset.y) > 60) offset = { x: 0, y: 0 };
    let previousLanded = null;
    for (let pass = 0; pass < 2; pass++) {
      setStylePropIfChanged(navigationToggle, 'left', `${toggleLeft - offset.x}px`);
      setStylePropIfChanged(navigationToggle, 'top', `${toggleTop - offset.y}px`);
      const landed = navigationToggle.getBoundingClientRect();
      if (!landed.width && !landed.height) break;
      // Moving it didn't move it: nothing to correct.
      if (previousLanded && previousLanded.left === landed.left && previousLanded.top === landed.top) {
        offset = { x: 0, y: 0 };
        setStylePropIfChanged(navigationToggle, 'left', `${toggleLeft}px`);
        setStylePropIfChanged(navigationToggle, 'top', `${toggleTop}px`);
        break;
      }
      previousLanded = { left: landed.left, top: landed.top };
      const dx = Math.round(landed.left) - toggleLeft;
      const dy = Math.round(landed.top) - toggleTop;
      if (!dx && !dy) break;
      offset = { x: offset.x + dx, y: offset.y + dy };
    }
    navigationToggle.__mpPlacementOffset = offset;
    if (navigationToggle.getAttribute('data-mp-position-ready') !== 'true') {
      navigationToggle.setAttribute('data-mp-position-ready', 'true');
    }
    setStylePropIfChanged(navigationToggle, 'visibility', 'visible');
  };

  // The menu only becomes scrollable when it is too big for the screen.
  // Otherwise it never clips, so badges that stick out past its edge show
  // in full.
  const setNavOverflow = (nav) => {
    if (!nav || roomEditModeActive || isExcluded(nav)) return;
    const rect = nav.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    let needsScroll;
    if (navPosition === 'bottom') {
      needsScroll = nav.scrollWidth > nav.clientWidth + 2;
    } else {
      // Only a last resort now (a column of minimum-size buttons still too
      // tall), decided from the content so it can't flip back and forth.
      needsScroll = nav.scrollHeight > nav.clientHeight + 2;
    }
    if (!needsScroll) {
      setStylePropIfChanged(nav, 'overflow-x', 'visible');
      setStylePropIfChanged(nav, 'overflow-y', 'visible');
    } else if (navPosition === 'bottom') {
      setStylePropIfChanged(nav, 'overflow-x', 'auto');
      setStylePropIfChanged(nav, 'overflow-y', 'hidden');
    } else {
      setStylePropIfChanged(nav, 'overflow-x', 'hidden');
      setStylePropIfChanged(nav, 'overflow-y', 'auto');
    }
  };

  const finalizeNavLayout = (nav) => {
    if (touchUI()) return;
    setNavOverflow(nav);
    centerNav(nav);
    positionNavToggle(nav);
  };

  // Re-run the final placement whenever the menu's size changes (late icon or
  // font loads, Themes button resizing, the game re-rendering buttons).
  let navResizeObserver = null;
  let navResizeObserved = null;
  const watchNavSize = (nav) => {
    if (!nav || navResizeObserved === nav || typeof ResizeObserver !== 'function') return;
    if (navResizeObserver) navResizeObserver.disconnect();
    navResizeObserved = nav;
    navResizeObserver = new ResizeObserver(() => {
      if (!nav.isConnected || roomEditModeActive) return;
      finalizeNavLayout(nav);
    });
    // border-box also catches padding/border changes, not just content size.
    navResizeObserver.observe(nav, { box: 'border-box' });
    const arrow = document.getElementById('navigation-toggle');
    if (arrow) navResizeObserver.observe(arrow, { box: 'border-box' });
  };

  // Right after login the game is still loading fonts, icons and late styles.
  // Re-check the menu and arrow placement a few times while that settles.
  const refinalizeNav = () => {
    const nav = document.getElementById('bottom-nav');
    if (nav && nav.isConnected && !roomEditModeActive && !isExcluded(nav)) finalizeNavLayout(nav);
  };
  [150, 400, 900, 1600, 3000, 5000].forEach((delay) => window.setTimeout(refinalizeNav, delay));

  // 6.1: re-fit the menu as soon as the window (or Pad Chat / the top HUD)
  // changes size. Before, only the next click did that, which is why the menu
  // jumped when you clicked after making the window smaller.
  let navRefitFrame = 0;
  const refitNav = () => {
    if (navRefitFrame) return;
    navRefitFrame = window.requestAnimationFrame(() => {
      navRefitFrame = 0;
      const nav = document.getElementById('bottom-nav');
      if (!nav || !nav.isConnected || roomEditModeActive || isExcluded(nav)) return;
      applyNavPosition(nav);
    });
  };
  window.addEventListener('resize', refitNav, { passive: true });
  // The game switches phone mode on/off just after a resize; re-fit right then
  // too, so the menu never shows the game's phone drawer in between.
  let wasPhoneMode = document.documentElement.classList.contains('mp-phone');
  new MutationObserver(() => {
    const isPhone = document.documentElement.classList.contains('mp-phone');
    if (isPhone === wasPhoneMode) return;
    wasPhoneMode = isPhone;
    refitNav();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  if (typeof ResizeObserver === 'function') {
    const areaObserver = new ResizeObserver(refitNav);
    const observed = new WeakSet();
    const watchArea = () => {
      [...LEFT_DOCK_TOP_SELECTORS, ...LEFT_DOCK_BOTTOM_SELECTORS].forEach((sel) => {
        const el = document.querySelector(sel);
        if (el && !observed.has(el)) { observed.add(el); areaObserver.observe(el); }
      });
    };
    watchArea();
    [1000, 3000, 6000, 12000].forEach((delay) => window.setTimeout(watchArea, delay));
  }
  window.addEventListener('load', () => {
    refinalizeNav();
    window.setTimeout(refinalizeNav, 300);
  }, { once: true });
  try {
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refinalizeNav).catch(() => {});
  } catch (_) {}

  // ---- Themes button size --------------------------------------------------
  // The Themes button is sized in the same pass as the other menu buttons, so
  // the menu never shows an in-between size. Left dock: same box as the game's
  // first menu button, measured live (never a value left over from the bottom
  // dock). Bottom dock: the shared bottom-dock size.
  let leftThemeDims = { width: 0, height: 0 };
  const THEME_SIZE_PROPS = ['box-sizing', 'width', 'min-width', 'max-width', 'height', 'min-height', 'max-height', 'flex', 'aspect-ratio'];

  const sizeThemeNavItem = (nav) => {
    const item = document.getElementById(NAV_ITEM_ID);
    const toggleBtn = item ? item.querySelector(`#${TOGGLE_ID}`) : null;
    if (!nav || !item || !toggleBtn || item.parentElement !== nav) return;

    let w;
    let h;
    if (navPosition === 'bottom') {
      w = BOTTOM_NAV_BUTTON_WIDTH;
      h = bottomButtonHeight || BOTTOM_NAV_DEFAULT_HEIGHT;
    } else {
      const reference = Array.from(nav.children).find((child) =>
        child instanceof HTMLElement &&
        child.id !== NAV_ITEM_ID &&
        child.id !== 'navigation-toggle' &&
        !isExcluded(child)
      );
      const refBtn = reference ? (getNavInnerButton(reference) || reference) : null;
      if (refBtn) {
        const r = refBtn.getBoundingClientRect();
        if (r.width >= 32 && r.height >= 32) {
          leftThemeDims = { width: Math.round(r.width), height: Math.round(r.height) };
        }
      }
      w = leftThemeDims.width;
      h = leftThemeDims.height;
      if (!w || !h) {
        // Nothing measurable yet: keep whatever size it already has rather
        // than collapsing it.
        return;
      }
    }

    [toggleBtn, item].forEach((el) => {
      setStylePropIfChanged(el, 'box-sizing', 'border-box');
      setStylePropIfChanged(el, 'width', `${w}px`);
      setStylePropIfChanged(el, 'min-width', `${w}px`);
      setStylePropIfChanged(el, 'max-width', `${w}px`);
      setStylePropIfChanged(el, 'height', `${h}px`);
      setStylePropIfChanged(el, 'min-height', `${h}px`);
      setStylePropIfChanged(el, 'max-height', `${h}px`);
      setStylePropIfChanged(el, 'flex', `0 0 ${w}px`);
      setStylePropIfChanged(el, 'aspect-ratio', 'auto');
    });
    alignThemeLabel(nav, toggleBtn);
  };

  // 6.1.15: in the bottom dock the game's buttons put a fixed-height icon box
  // above a 9px Arial label, so all their labels share one baseline. Themes
  // copies that layout (padding, gap, icon box height, label font) from a real
  // menu button, so "Themes" lines up with the other words. The left dock
  // keeps its own look: the overrides are removed again there.
  const THEME_ALIGN_PROPS = {
    btn: ['padding', 'gap', 'justify-content'],
    emoji: ['display', 'align-items', 'justify-content', 'height', 'min-height', 'max-height', 'margin'],
    label: ['font-family', 'font-size', 'font-weight', 'line-height', 'margin']
  };
  const alignThemeLabel = (nav, toggleBtn) => {
    const emoji = toggleBtn.querySelector('.mp-theme-emoji');
    const label = toggleBtn.querySelector('.mp-theme-label');
    if (!emoji || !label) return;
    const reference = Array.from(nav.querySelectorAll('.nav-button')).find((btn) =>
      btn instanceof HTMLElement && btn.id !== TOGGLE_ID && !btn.closest(`#${NAV_ITEM_ID}`) &&
      !isExcluded(btn) && btn.querySelector('.nav-icon')
    );
    let padding = '4px';
    let gap = '1px';
    let justify = 'center';
    let iconHeight = 32;
    let labelFont = { family: 'Arial, sans-serif', size: '9px', weight: '700', lineHeight: '1.05' };
    if (reference) {
      const cs = window.getComputedStyle(reference);
      if (cs.padding) padding = cs.padding;
      if (cs.rowGap && cs.rowGap !== 'normal') gap = cs.rowGap;
      if (cs.justifyContent && cs.justifyContent !== 'normal') justify = cs.justifyContent;
      const icon = reference.querySelector('.nav-icon');
      const iconRect = icon ? icon.getBoundingClientRect() : null;
      if (iconRect && iconRect.height >= 16 && iconRect.height <= 48) iconHeight = Math.round(iconRect.height);
      const refLabel = Array.from(reference.children).find((child) =>
        child instanceof HTMLElement && child !== icon && (child.textContent || '').trim()
      );
      if (refLabel) {
        const ls = window.getComputedStyle(refLabel);
        labelFont = { family: ls.fontFamily, size: ls.fontSize, weight: ls.fontWeight, lineHeight: ls.lineHeight };
      }
    }
    if (navPosition !== 'bottom') {
      // Left dock: keep its own layout, but "Themes" uses exactly the same
      // font as the other menu words (size, typeface and weight).
      THEME_ALIGN_PROPS.btn.forEach((prop) => setStylePropIfChanged(toggleBtn, prop, ''));
      THEME_ALIGN_PROPS.emoji.forEach((prop) => setStylePropIfChanged(emoji, prop, ''));
      setStylePropIfChanged(label, 'line-height', '');
      setStylePropIfChanged(label, 'margin', '');
      setStylePropIfChanged(label, 'font-family', labelFont.family);
      setStylePropIfChanged(label, 'font-size', labelFont.size);
      setStylePropIfChanged(label, 'font-weight', labelFont.weight);
      return;
    }
    setStylePropIfChanged(toggleBtn, 'padding', padding);
    setStylePropIfChanged(toggleBtn, 'gap', gap);
    setStylePropIfChanged(toggleBtn, 'justify-content', justify);
    setStylePropIfChanged(emoji, 'display', 'flex');
    setStylePropIfChanged(emoji, 'align-items', 'center');
    setStylePropIfChanged(emoji, 'justify-content', 'center');
    setStylePropIfChanged(emoji, 'height', `${iconHeight}px`);
    setStylePropIfChanged(emoji, 'min-height', `${iconHeight}px`);
    setStylePropIfChanged(emoji, 'max-height', `${iconHeight}px`);
    setStylePropIfChanged(emoji, 'margin', '0');
    setStylePropIfChanged(label, 'font-family', labelFont.family);
    setStylePropIfChanged(label, 'font-size', labelFont.size);
    setStylePropIfChanged(label, 'font-weight', labelFont.weight);
    setStylePropIfChanged(label, 'line-height', labelFont.lineHeight);
    setStylePropIfChanged(label, 'margin', '0');
  };

  // ---- Shorter menu labels ---------------------------------------------------
  // The side menu is as wide as its longest label. "Leaderboards" was by far
  // the longest, so it is shown as "Rankings". Only the visible text changes;
  // the button and what it opens stay the game's own.
  const NAV_LABEL_RENAMES = [[/^leaderboards?$/i, 'Rankings']];
  const shortenNavLabels = (nav) => {
    if (!nav) return;
    const walker = document.createTreeWalker(nav, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.closest(`#${NAV_ITEM_ID}, #navigation-toggle`)) continue;
      const raw = node.textContent || '';
      const trimmed = raw.trim();
      if (!trimmed) continue;
      for (const [pattern, replacement] of NAV_LABEL_RENAMES) {
        if (pattern.test(trimmed)) {
          const next = raw.replace(trimmed, replacement);
          if (next !== raw) node.textContent = next;
          break;
        }
      }
    }
  };

  // ---- Wide button contents (MiBay logo etc.) -----------------------------
  // Buttons are 69px wide in both positions. Anything inside a button that is
  // wider than that (an image, an SVG or a background graphic) is scaled down
  // evenly to fit, so it keeps its shape and never sets the menu width.
  const fitNavButtonContents = (cards) => {
    cards.forEach((item) => {
      const box = getNavInnerButton(item) || item;
      const boxRect = box.getBoundingClientRect();
      if (!boxRect.width) return;
      const cs = window.getComputedStyle(box);
      const avail = boxRect.width -
        (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0) -
        (parseFloat(cs.borderLeftWidth) || 0) - (parseFloat(cs.borderRightWidth) || 0);
      if (!(avail > 0)) return;
      box.querySelectorAll('*').forEach((el) => {
        if (!el.dataset || el.dataset.mpFitWidth === 'true') return;
        if (el.getBoundingClientRect().width <= avail + 0.5) return;
        el.dataset.mpFitWidth = 'true';
        setStylePropIfChanged(el, 'max-width', '100%');
        setStylePropIfChanged(el, 'min-width', '0');
        if (el.matches('img, picture, video, canvas')) {
          setStylePropIfChanged(el, 'height', 'auto');
          setStylePropIfChanged(el, 'object-fit', 'contain');
        }
        if (window.getComputedStyle(el).backgroundImage !== 'none') {
          setStylePropIfChanged(el, 'background-size', 'contain');
          setStylePropIfChanged(el, 'background-position', 'center');
          setStylePropIfChanged(el, 'background-repeat', 'no-repeat');
        }
      });
    });
  };

  const applyNavPosition = (nav, opts = {}) => {
    if (!nav || touchUI()) return;
    // Do this before isExcluded(): the editor UI can cause exclusion checks to
    // return early, but the navigation bar must still be hidden while editing.
    if (roomEditModeActive) {
      setStylePropIfChanged(nav, 'display', 'none');
      // Hide every navigation-position arrow while the room editor is open.
      // The normal positioning code below restores the primary arrow after
      // the editor closes.
      document.querySelectorAll('#navigation-toggle').forEach((toggle) => {
        setStylePropIfChanged(toggle, 'display', 'none');
        setStylePropIfChanged(toggle, 'visibility', 'hidden');
        setStylePropIfChanged(toggle, 'pointer-events', 'none');
        toggle.removeAttribute('data-mp-position-ready');
      });
      return;
    }
    // Always release the navigation bar from our edit-mode hide before any
    // exclusion check. The editor can leave temporary markers behind while
    // its close animation finishes.
    if (nav.style.getPropertyValue('display') === 'none') removeStylePropIfPresent(nav, 'display');
    if (isExcluded(nav)) return;
    shortenNavLabels(nav);
    const { measureCards = false } = opts;

    const bottom = navPosition === 'bottom';
    const navCards = Array.from(nav.children).filter((item) =>
      item instanceof HTMLElement && !isExcluded(item) &&
      item.id !== 'navigation-toggle' && item.id !== NAV_ITEM_ID
    );

    if (measureCards && !bottom) {
      measureLeftNavCardDimensions(nav);
    }

    setStylePropIfChanged(nav, 'position', 'fixed');
    setStylePropIfChanged(nav, 'z-index', '10000');
    setStylePropIfChanged(nav, 'box-sizing', 'border-box');
    setStylePropIfChanged(nav, 'right', 'auto');
    setStylePropIfChanged(nav, 'margin', '0');
    // A game slide/resize animation would make the arrow measure the menu
    // mid-animation and land in the wrong spot.
    setStylePropIfChanged(nav, 'transition', 'none');
    setStylePropIfChanged(nav, 'transform', 'none');
    setStylePropIfChanged(nav, 'translate', 'none');
    if (navClosed || isHudTabHidden) {
      setStylePropIfChanged(nav, 'display', 'none');
    } else {
      // The game leaves these native collapsed/hidden classes on the menu
      // after the room editor closes. Remove them before restoring the dock.
      nav.classList.remove('collapsed', 'closed', 'hidden');
      nav.removeAttribute('aria-hidden');
      setStylePropIfChanged(nav, 'display', 'grid');
      setStylePropIfChanged(nav, 'visibility', 'visible');
      setStylePropIfChanged(nav, 'opacity', '1');
      setStylePropIfChanged(nav, 'pointer-events', 'auto');
    }

    if (bottom) {
      // Right end matches the left end exactly (the old fixed 9px left extra
      // space after Themes). The arrow follows the new edge automatically.
      const leftPad = parseFloat(window.getComputedStyle(nav).paddingLeft) || 0;
      setStylePropIfChanged(nav, 'padding-right', `${Math.round(leftPad)}px`);
      // Keep the far-right top and bottom corners square when docked at the bottom.
      setStylePropIfChanged(nav, 'border-top-right-radius', '0');
      setStylePropIfChanged(nav, 'border-bottom-right-radius', '0');

      // Undo the left dock's sizing (6.1) so the bottom dock looks as before.
      removeStylePropIfPresent(nav, 'grid-template-columns');
      navCards.forEach((item) => clearLeftDockIcons(item));
      setStylePropIfChanged(nav, 'grid-auto-flow', 'column');
      setStylePropIfChanged(nav, 'grid-auto-columns', `${BOTTOM_NAV_BUTTON_WIDTH}px`);
      setStylePropIfChanged(nav, 'grid-auto-rows', 'max-content');
      setStylePropIfChanged(nav, 'justify-items', 'center');
      setStylePropIfChanged(nav, 'align-items', 'center');
      setStylePropIfChanged(nav, 'justify-content', 'start');
      setStylePropIfChanged(nav, 'width', 'max-content');
      setStylePropIfChanged(nav, 'height', 'max-content');

      const cardH = getBottomButtonHeight(nav, navCards);
      const lockCardSize = (el) => {
        if (!el || isExcluded(el)) return;
        setStylePropIfChanged(el, 'box-sizing', 'border-box');
        setStylePropIfChanged(el, 'width', `${BOTTOM_NAV_BUTTON_WIDTH}px`);
        setStylePropIfChanged(el, 'min-width', `${BOTTOM_NAV_BUTTON_WIDTH}px`);
        setStylePropIfChanged(el, 'max-width', `${BOTTOM_NAV_BUTTON_WIDTH}px`);
        // Visible, so the red notification badge on a button is never cut off.
        setStylePropIfChanged(el, 'overflow', 'visible');
        setStylePropIfChanged(el, 'height', `${cardH}px`);
        setStylePropIfChanged(el, 'min-height', `${cardH}px`);
        setStylePropIfChanged(el, 'max-height', `${cardH}px`);
        setStylePropIfChanged(el, 'flex', `0 0 ${BOTTOM_NAV_BUTTON_WIDTH}px`);
        setStylePropIfChanged(el, 'aspect-ratio', 'auto');
      };

      navCards.forEach((item) => {
        lockCardSize(item);
        const innerBtn = getNavInnerButton(item);
        if (innerBtn && innerBtn !== item && !isExcluded(innerBtn)) {
          lockCardSize(innerBtn);
          setStylePropIfChanged(innerBtn, 'min-inline-size', '0');
          setStylePropIfChanged(innerBtn, 'overflow', 'visible');
        }
      });

      // 6.1: when the buttons don't all fit, show only whole buttons (no
      // half-cut button at the edge) and leave room for the arrow.
      const navWidth = getBottomNavMaxWidth(nav);
      setStylePropIfChanged(nav, 'top', 'auto');
      setStylePropIfChanged(nav, 'bottom', '12px');
      setStylePropIfChanged(nav, 'max-width', `${navWidth}px`);
      setStylePropIfChanged(nav, 'max-height', 'max-content');
    } else {
      removeStylePropIfPresent(nav, 'padding-right');
      removeStylePropIfPresent(nav, 'border-top-right-radius');
      removeStylePropIfPresent(nav, 'border-bottom-right-radius');
      // Side menu buttons use the same 69px width as the bottom dock, so the
      // longest label or the logo no longer decides how wide the menu is.
      // 6.1: heights are one explicit size that fits the free space (see
      // computeLeftDockLayout), instead of whatever the game's breakpoints say.
      const themeItem = document.getElementById(NAV_ITEM_ID);
      const itemCount = navCards.length + (themeItem && themeItem.parentElement === nav ? 1 : 0);
      const layout = computeLeftDockLayout(nav, itemCount);
      const cardH = layout.buttonHeight;
      const clearCardSize = (el) => {
        if (!el || isExcluded(el)) return;
        removeStylePropIfPresent(el, 'aspect-ratio');
        setStylePropIfChanged(el, 'height', `${cardH}px`);
        setStylePropIfChanged(el, 'min-height', `${cardH}px`);
        setStylePropIfChanged(el, 'max-height', `${cardH}px`);
        setStylePropIfChanged(el, 'flex', `0 0 ${cardH}px`);
        setStylePropIfChanged(el, 'box-sizing', 'border-box');
        setStylePropIfChanged(el, 'width', `${BOTTOM_NAV_BUTTON_WIDTH}px`);
        setStylePropIfChanged(el, 'min-width', `${BOTTOM_NAV_BUTTON_WIDTH}px`);
        setStylePropIfChanged(el, 'max-width', `${BOTTOM_NAV_BUTTON_WIDTH}px`);
        setStylePropIfChanged(el, 'min-inline-size', '0');
        // A clip left over from older versions would cut the badge off.
        setStylePropIfChanged(el, 'overflow', 'visible');
      };

      navCards.forEach((item) => {
        clearCardSize(item);
        const innerBtn = getNavInnerButton(item);
        if (innerBtn && !isExcluded(innerBtn)) clearCardSize(innerBtn);
        sizeLeftDockIcons(item, cardH);
      });

      setStylePropIfChanged(nav, 'grid-auto-flow', 'row');
      setStylePropIfChanged(nav, 'grid-template-columns', `repeat(${layout.columns}, ${BOTTOM_NAV_BUTTON_WIDTH}px)`);
      setStylePropIfChanged(nav, 'grid-auto-columns', 'max-content');
      setStylePropIfChanged(nav, 'grid-auto-rows', 'max-content');
      setStylePropIfChanged(nav, 'justify-items', 'center');
      setStylePropIfChanged(nav, 'align-items', 'center');
      setStylePropIfChanged(nav, 'width', 'max-content');
      setStylePropIfChanged(nav, 'height', 'max-content');
      setStylePropIfChanged(nav, 'justify-content', 'start');
      setStylePropIfChanged(nav, 'left', `${LEFT_DOCK_LEFT}px`);
      setStylePropIfChanged(nav, 'bottom', 'auto');
      setStylePropIfChanged(nav, 'max-width', 'max-content');
      setStylePropIfChanged(nav, 'max-height', `${layout.area.height}px`);
    }

    fitNavButtonContents(navCards);
    sizeThemeNavItem(nav);
    syncDanceButtonPosition();
    finalizeNavLayout(nav);
  };

  // While the bottom-right menu is open, the arrow is moved (visually only, with
  // `translate`) so it sits flush against the NEW button, on whichever side
  // NEW is, centered on it. When the menu closes the arrow goes back.
  const findCornerNewButton = () => {
    const list = document.getElementById('corner-tools-list') || document.getElementById('corner-tools');
    if (!list) return null;
    return Array.from(list.querySelectorAll('button, [role="button"], a, .menu-item'))
      .filter((el) => el.id !== 'corner-tools-toggle' && !el.closest('#corner-tools-toggle'))
      .find((el) => {
        const text = (el.textContent || el.getAttribute('aria-label') || '').trim();
        return /^new\b/i.test(text) && text.length <= 16 && isElementActuallyShown(el);
      }) || null;
  };

  const syncCornerArrowToNewButton = () => {
    if (touchUI()) return;
    const toggle = document.getElementById('corner-tools-toggle');
    if (!toggle || isHudTabHidden) return;
    const list = document.getElementById('corner-tools-list');
    const open = toggle.getAttribute('aria-expanded') === 'true' ||
      Boolean(list && !list.hidden && window.getComputedStyle(list).display !== 'none');
    const newBtn = open ? findCornerNewButton() : null;
    const shift = toggle.__mpCornerShift || { x: 0, y: 0 };
    if (!newBtn) {
      if (shift.x || shift.y) {
        removeStylePropIfPresent(toggle, 'translate');
        toggle.__mpCornerShift = { x: 0, y: 0 };
      }
      return;
    }
    const t = toggle.getBoundingClientRect();
    const n = newBtn.getBoundingClientRect();
    if (!t.width || !n.width) return;
    // Where the arrow would be without our shift.
    const baseLeft = t.left - shift.x;
    const baseTop = t.top - shift.y;
    const dx = (n.left + n.width / 2) - (baseLeft + t.width / 2);
    const dy = (n.top + n.height / 2) - (baseTop + t.height / 2);
    let targetLeft;
    let targetTop;
    if (Math.abs(dx) >= Math.abs(dy)) {
      targetLeft = dx > 0 ? n.left - t.width + 1 : n.right - 1;
      targetTop = n.top + (n.height - t.height) / 2;
    } else {
      targetTop = dy > 0 ? n.top - t.height + 1 : n.bottom - 1;
      targetLeft = n.left + (n.width - t.width) / 2;
    }
    const next = { x: Math.round(targetLeft - baseLeft), y: Math.round(targetTop - baseTop) };
    toggle.__mpCornerShift = next;
    setStylePropIfChanged(toggle, 'translate', `${next.x}px ${next.y}px`);
  };

  window.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target || !target.closest('#corner-tools-toggle')) return;
    [0, 60, 180, 400].forEach((delay) => window.setTimeout(syncCornerArrowToNewButton, delay));
  }, true);
  window.addEventListener('resize', () => window.setTimeout(syncCornerArrowToNewButton, 120), { passive: true });

  let cornerToolsUserOverride = false;
  let cornerToolsLastClickAt = 0;
  let cornerToolsPollId = null;

  const isCornerToolsClosedState = () => {
    const toggle = document.getElementById('corner-tools-toggle');
    const list = document.getElementById('corner-tools-list');
    if (!toggle) return false;
    const expanded = toggle.getAttribute('aria-expanded');
    const listHidden = list ? Boolean(list.hidden || getComputedStyle(list).display === 'none') : true;
    return expanded === 'false' && listHidden;
  };

  const syncCornerToolsArrowDirection = (toggle) => {
    if (!toggle) return;

    if (!toggle.__mpCornerArrowObserver) {
      const observer = new MutationObserver(() => {
        if (toggle.isConnected) syncCornerToolsArrowDirection(toggle);
      });

      observer.observe(toggle, {
        childList: true,
        characterData: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'style', 'aria-expanded']
      });

      toggle.__mpCornerArrowObserver = observer;
    }

    const list = document.getElementById('corner-tools-list');
    const hasSavedMenuSide =
      toggle.dataset.mpCornerMenuSide === 'right' ||
      toggle.dataset.mpCornerMenuSide === 'left';
    const toggleRect = toggle.getBoundingClientRect();
    let menuOnRight = hasSavedMenuSide
      ? toggle.dataset.mpCornerMenuSide === 'right'
      : toggleRect.left + toggleRect.width / 2 > window.innerWidth / 2;

    if (!hasSavedMenuSide) {
      toggle.dataset.mpCornerMenuSide = menuOnRight ? 'right' : 'left';
    }


    const arrowPointsLeft = true;

    toggle.querySelectorAll('svg, i, [class*="icon" i]').forEach((icon) => {
      setStylePropIfChanged(icon, 'transform', arrowPointsLeft ? 'scaleX(-1)' : 'none');
      setStylePropIfChanged(icon, 'transform-origin', 'center');
    });

    const textNode = Array.from(toggle.childNodes).find((node) =>
      node.nodeType === Node.TEXT_NODE &&
      /^[←→‹›◀▶❮❯⟵⟶⮜⮞]$/.test((node.textContent || '').trim())
    );

    if (textNode) {
      const glyphMap = {
        '←':'→', '→':'←', '‹':'›', '›':'‹',
        '◀':'▶', '▶':'◀', '❮':'❯', '❯':'❮',
        '⟵':'⟶', '⟶':'⟵', '⮜':'⮞', '⮞':'⮜'
      };
      const currentGlyph = textNode.textContent.trim();
      const originalGlyph = toggle.dataset.mpCornerArrowGlyph || currentGlyph;
      toggle.dataset.mpCornerArrowGlyph = originalGlyph;
      const correctedGlyph = arrowPointsLeft ? glyphMap[originalGlyph] : originalGlyph;
      const correctedText = textNode.textContent.replace(
        /[←→‹›◀▶❮❯⟵⟶⮜⮞]/,
        correctedGlyph
      );

      if (textNode.textContent !== correctedText) {
        textNode.textContent = correctedText;
      }
    }

    setStylePropIfChanged(
      toggle,
      'border-radius',
      arrowPointsLeft ? '6px 0 0 6px' : '0 6px 6px 0'
    );
  };

  window.addEventListener('click', (event) => {
    if (!event.isTrusted) return;
    const target = event.target instanceof Element ? event.target : null;
    if (target && target.closest('#corner-tools-toggle')) {
      cornerToolsUserOverride = true;
      if (cornerToolsPollId) {
        clearInterval(cornerToolsPollId);
        cornerToolsPollId = null;
      }
    }
  }, true);

  const ensureCornerToolsStartsClosed = () => {
    [
      'mp-corner-tools-startup-guard',
      'mp-corner-tools-preclose-style',
      'mp-corner-tools-closed-default',
      'mp-corner-tools-startup-hide',
      'mp-corner-tools-list-boot-hide',
      'mp-corner-tools-boot-mask'
    ].forEach((id) => {
      const old = document.getElementById(id);
      if (old) old.remove();
    });
    document.documentElement.classList.remove('mp-corner-tools-startup-closed');

    if (cornerToolsUserOverride) return;

    const toggle = document.getElementById('corner-tools-toggle');
    if (!toggle) return;

    if (isCornerToolsClosedState()) {
      if (cornerToolsPollId) {
        clearInterval(cornerToolsPollId);
        cornerToolsPollId = null;
      }
      return;
    }

    const now = Date.now();
    if (toggle.getAttribute('aria-expanded') === 'true' && now - cornerToolsLastClickAt >= 200) {
      cornerToolsLastClickAt = now;
      toggle.click();
    }

    if (!cornerToolsPollId) {
      cornerToolsPollId = setInterval(() => {
        if (cornerToolsUserOverride || isCornerToolsClosedState()) {
          clearInterval(cornerToolsPollId);
          cornerToolsPollId = null;
          return;
        }
        const t = document.getElementById('corner-tools-toggle');
        if (t && t.getAttribute('aria-expanded') === 'true' && Date.now() - cornerToolsLastClickAt >= 200) {
          cornerToolsLastClickAt = Date.now();
          t.click();
        }
      }, 200);
    }
  };

  // ---- Room editor tracking -------------------------------------------------
  // Clicking Edit in a room you don't own does not open the editor, but the old
  // code assumed it did and hid the menu until the next click. The flag now
  // follows what is actually on screen: the editor's own bars and buttons.
  const ROOM_EDITOR_SELECTOR = '#edit-bar, #edit-items, #edit-bar-header, #pad-remove-item, #pad-link-door, #pad-set-spawn';
  const EDITOR_OPEN_GRACE_MS = 450;
  const EDITOR_CLICK_WINDOW_MS = 3000;
  let roomEditClickedAt = 0;

  const isElementActuallyShown = (el) => {
    if (!(el instanceof Element) || !el.isConnected) return false;
    const cs = window.getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    if (cs.opacity !== '' && Number(cs.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    return r.bottom > 0 && r.right > 0 && r.top < window.innerHeight && r.left < window.innerWidth;
  };

  const isRoomEditorOpen = () => {
    const body = document.body;
    if (body && (
      body.classList.contains('edit-mode') ||
      body.classList.contains('mp-edit-mode') ||
      body.classList.contains('editing') ||
      body.dataset.editMode === 'true' ||
      body.dataset.editing === 'true'
    )) return true;
    return Array.from(document.querySelectorAll(ROOM_EDITOR_SELECTOR)).some(isElementActuallyShown);
  };

  // Is the game's own UI currently hidden (the game's Tab key)? Judged from the
  // game's HUD pieces that this script never hides itself. null = can't tell.
  const GAME_HUD_PROBES = '#top-hud, #currency-hud, #player-hud-card, #current-room-panel';
  const isTrulyVisible = (el) => {
    if (!(el instanceof Element) || !el.isConnected) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    if (!(r.bottom > 0 && r.right > 0 && r.top < window.innerHeight && r.left < window.innerWidth)) return false;
    for (let node = el; node && node.nodeType === 1; node = node.parentElement) {
      const cs = window.getComputedStyle(node);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      if (cs.opacity !== '' && Number(cs.opacity) === 0) return false;
    }
    return true;
  };
  const isGameUiHidden = () => {
    const probes = Array.from(document.querySelectorAll(GAME_HUD_PROBES));
    if (!probes.length) return null;
    return !probes.some(isTrulyVisible);
  };

  // Returns true when the flag changed.
  const reconcileRoomEditMode = () => {
    const sinceClick = Date.now() - roomEditClickedAt;
    const editorOpen = isRoomEditorOpen();
    // While the game's UI is hidden with Tab, the editor's bar is hidden too.
    // That does not mean editing ended, so the menu stays hidden.
    if (roomEditModeActive && !editorOpen && (isHudTabHidden || isGameUiHidden() === true)) return false;
    if (roomEditModeActive && !editorOpen && sinceClick > EDITOR_OPEN_GRACE_MS) {
      // Edit was refused (not your room), the room changed, or the editor
      // closed some other way: bring the menu back.
      roomEditModeActive = false;
      return true;
    }
    if (!roomEditModeActive && editorOpen && sinceClick <= EDITOR_CLICK_WINDOW_MS) {
      // The editor opened a little later than our first check.
      roomEditModeActive = true;
      return true;
    }
    return false;
  };

  const syncNavForEditState = () => {
    const nav = document.getElementById('bottom-nav');
    if (!nav) return;
    if (roomEditModeActive) {
      applyNavPosition(nav);
      return;
    }
    if (navClosed || isHudTabHidden) return;

    // The game can re-apply its editor hide after our click handler has
    // finished. Remove native collapsed/hidden markers and force the nav
    // itself visible.
    nav.removeAttribute('hidden');
    nav.removeAttribute('aria-hidden');
    for (const cls of Array.from(nav.classList)) {
      if (/^(is-)?(hidden|collapsed|closed|editing|edit-mode|editmode)$/i.test(cls)) {
        nav.classList.remove(cls);
      }
    }
    removeStylePropIfPresent(nav, 'display');
    removeStylePropIfPresent(nav, 'visibility');
    removeStylePropIfPresent(nav, 'opacity');
    removeStylePropIfPresent(nav, 'pointer-events');
    applyNavPosition(nav);
    nav.style.setProperty('display', 'grid', 'important');
    nav.style.setProperty('visibility', 'visible', 'important');
    nav.style.setProperty('opacity', '1', 'important');
    nav.style.setProperty('pointer-events', 'auto', 'important');
    finalizeNavLayout(nav);
  };

  const installNavVisibilityWatchdog = () => {
    if (window.__mpNavEditVisibilityWatchdog22107) return;
    window.__mpNavEditVisibilityWatchdog22107 = true;
    const restoreIfUnexpectedlyHidden = () => {
      if (roomEditModeActive || navClosed || isHudTabHidden) return;
      const currentNav = document.getElementById('bottom-nav');
      if (!currentNav) return;
      const cs = window.getComputedStyle(currentNav);
      const hidden = currentNav.hasAttribute('hidden') ||
        currentNav.getAttribute('aria-hidden') === 'true' ||
        cs.display === 'none' ||
        cs.visibility === 'hidden';
      if (hidden) syncNavForEditState();
    };
    const watchNav = (nav) => {
      if (!nav || nav.__mpEditVisibilityObserved22107) return;
      nav.__mpEditVisibilityObserved22107 = true;
      new MutationObserver(restoreIfUnexpectedlyHidden).observe(nav, {
        attributes: true,
        attributeFilter: ['class', 'style', 'hidden', 'aria-hidden']
      });
    };
    watchNav(document.getElementById('bottom-nav'));
    new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof Element) {
            if (node.matches('#bottom-nav')) watchNav(node);
            const nestedNav = node.querySelector('#bottom-nav');
            if (nestedNav) watchNav(nestedNav);
          }
        }
      }
      restoreIfUnexpectedlyHidden();
    }).observe(document.documentElement, { childList: true, subtree: true });
  };

  if (!window.__mpRoomEditToggleHandler22107) {
    window.__mpRoomEditToggleHandler22107 = true;
    document.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const clickedEditToggle = target.closest('#edit-mode-button');
      const clickedActionButton = target.closest('button, [role="button"], input[type="button"], input[type="submit"]');
      const actionLabel = clickedActionButton
        ? (clickedActionButton.innerText || clickedActionButton.value || clickedActionButton.getAttribute('aria-label') || clickedActionButton.getAttribute('title') || '')
            .replace(/\s+/g, ' ').trim().toLowerCase()
        : '';
      const isEditorSaveOrCancel = Boolean(
        roomEditModeActive && clickedActionButton &&
        /^(save|save changes|save room|cancel|cancel edit|discard|done|finish)$/.test(actionLabel)
      );

      if (clickedEditToggle) {
        // This runs before the game's handler: if the editor is open now, this
        // click closes it; otherwise it tries to open it. The checks below
        // correct this if the game refuses.
        roomEditModeActive = !isRoomEditorOpen();
      } else if (isEditorSaveOrCancel) {
        roomEditModeActive = false;
      } else {
        return;
      }
      roomEditClickedAt = Date.now();
      // Entering edit: hide the menu right now, not a moment later.
      if (roomEditModeActive) syncNavForEditState();

      [0, 80, 250, 600, 1000, 1600].forEach((delay) => {
        window.setTimeout(syncNavForEditState, delay);
      });
      [500, 1000, 1800, 3100].forEach((delay) => {
        window.setTimeout(() => {
          if (reconcileRoomEditMode()) syncNavForEditState();
        }, delay);
      });

      installNavVisibilityWatchdog();
    }, true);
  }

  // ---- Locked-pad notice ------------------------------------------------------
  // Following someone into a locked pad shows a game notice. The theme must not
  // recolor it, so it is marked and skipped by every theme rule.
  const LOCKED_NOTICE_TEXT = /\b(?:pad|room)\b[^.!?\n]{0,60}\blocked\b|\blocked\b[^.!?\n]{0,30}\b(?:pad|room)\b/i;
  const LOCKED_NOTICE_CANDIDATES = [
    '[role="dialog"]', '[role="alertdialog"]', '[role="alert"]', '[role="status"]',
    '[class*="modal" i]', '[class*="dialog" i]', '[class*="toast" i]', '[class*="notice" i]',
    '[class*="popup" i]', '[class*="overlay" i]', '[class*="alert" i]', '[class*="message" i]',
    '[class*="locked" i]', '[class*="notif" i]',
    '[id*="modal" i]', '[id*="dialog" i]', '[id*="toast" i]', '[id*="notice" i]',
    '[id*="popup" i]', '[id*="overlay" i]', '[id*="alert" i]', '[id*="message" i]',
    '[id*="locked" i]', '[id*="notif" i]'
  ].join(', ');
  // Same candidates, minus the chats and overhead bubbles (isLockedNotice
  // rejects anything in those anyway): skips checking every chat line.
  const LOCKED_NOTICE_CANDIDATES_FAST = LOCKED_NOTICE_CANDIDATES.split(', ')
    .map((sel) => `${sel}:not(#phone-pad-chat *):not(#phone-chat *):not(.mp-bubble *)`).join(', ');
  const LOCKED_NOTICE_NEVER_INSIDE = [
    `#${NAV_ITEM_ID}`, `#${PANEL_ID}`, '#bottom-nav', '#navigation-toggle', '#corner-tools',
    '#phone-pad-chat', '#phone-chat', '#edit-bar', '#edit-items', '#pad-lock-button',
    '#mp-author-credit-banner', '[class*="bubble" i]', '[class*="chat" i]'
  ].join(', ');
  const THEME_INLINE_PROPS = [
    'color', '-webkit-text-fill-color', 'background', 'background-color', 'background-image',
    'background-clip', '-webkit-background-clip', 'border', 'border-color', 'border-width',
    'border-radius', 'outline', 'outline-offset', 'box-shadow', 'text-shadow', 'animation', 'filter'
  ];

  const isLockedNotice = (el) => {
    if (!(el instanceof HTMLElement) || el.closest(LOCKED_NOTICE_NEVER_INSIDE)) return false;
    const text = (el.textContent || '').trim();
    return Boolean(text) && text.length <= 300 && LOCKED_NOTICE_TEXT.test(text);
  };

  // Remove only the !important inline styles this script writes, leaving the
  // game's own inline styles alone.
  const stripThemeInlineStyles = (root) => {
    [root, ...root.querySelectorAll('*')].forEach((el) => {
      if (!el.style) return;
      THEME_INLINE_PROPS.forEach((prop) => {
        if (el.style.getPropertyPriority(prop) === 'important') el.style.removeProperty(prop);
      });
    });
  };

  const markLockedNoticeEl = (el) => {
    if (el.hasAttribute('data-mp-locked-notice') || !isLockedNotice(el)) return;
    el.setAttribute('data-mp-locked-notice', 'true');
    setGuardState(el);
    stripThemeInlineStyles(el);
  };
  // New or changed game UI is checked as it arrives (before paint).
  const markLockedNoticesIn = (node, textChanged = false) => {
    if (!(node instanceof Element) || node.closest('#phone-pad-chat, #phone-chat, .mp-bubble')) return;
    if (textChanged) {
      // New text inside an existing element: the notice may be any ancestor.
      const host = node.closest(LOCKED_NOTICE_CANDIDATES_FAST);
      if (host) markLockedNoticeEl(host);
      return;
    }
    if (node.matches(LOCKED_NOTICE_CANDIDATES_FAST)) markLockedNoticeEl(node);
    node.querySelectorAll(LOCKED_NOTICE_CANDIDATES_FAST).forEach(markLockedNoticeEl);
  };
  let lastLockedScan = 0;
  const markLockedPadNotices = () => {
    // The full page scan is a fallback (the observer handles new UI).
    const now = performance.now();
    if (lastLockedScan && now - lastLockedScan < 1000) return;
    lastLockedScan = now;
    document.querySelectorAll('[data-mp-locked-notice]').forEach((el) => {
      if (!isLockedNotice(el)) { el.removeAttribute('data-mp-locked-notice'); setGuardState(el); }
    });
    document.querySelectorAll(LOCKED_NOTICE_CANDIDATES_FAST).forEach((el) => {
      if (el.hasAttribute('data-mp-locked-notice') || !isLockedNotice(el)) return;
      el.setAttribute('data-mp-locked-notice', 'true');
      setGuardState(el);
      stripThemeInlineStyles(el);
    });
  };

  let lastClearedAccentSignature = null;
  const applyPadChatAndMenuOverrides = () => {
    ensureCornerToolsStartsClosed();
    // Only when the theme changed: clearing and re-setting every pass caused
    // the endless re-run.
    const accentSignature = `${themeState.mode}|${themeState.presetKey}|${themeState.customHex}|${themeState.backgroundMode}`;
    if (accentSignature !== lastClearedAccentSignature) {
      lastClearedAccentSignature = accentSignature;
      clearAccentInlineStyles();
    }
    const { accent } = getActivePreset();
    const nav = document.getElementById('bottom-nav');

    if (nav && !isExcluded(nav)) {
      setStylePropIfChanged(nav, 'background', '#242424');
      setStylePropIfChanged(nav, 'background-color', '#242424');
      setStylePropIfChanged(nav, 'color', getSurfaceTextColor());
      setStylePropIfChanged(nav, 'border-color', getOuterLineColor());

      applyNavPosition(nav);

      nav.querySelectorAll(`button:not(#${TOGGLE_ID}):not(#${CLOSE_BTN_ID}):not(.mp-emoji-toggle), .nav-button, [role="button"]:not(#${TOGGLE_ID}), a`).forEach((item) => {
        if (isExcluded(item)) return;
        const isSelected =
          item.classList.contains('active') ||
          item.classList.contains('selected') ||
          item.classList.contains('is-active') ||
          item.getAttribute('aria-selected') === 'true' ||
          item.getAttribute('aria-pressed') === 'true' ||
          item.getAttribute('aria-current') === 'page' ||
          item.dataset.active === 'true';

        // Selected button: accent fill, white words (both text-color properties,
        // on the button and everything inside it, so the white theme's
        // charcoal text can't win). When it stops being selected, those are
        // removed again so it goes back to a normal button.
        const inkTargets = [item, ...item.querySelectorAll('*')];
        if (isSelected) {
          item.setAttribute('data-mp-nav-selected', 'true');
          setStylePropIfChanged(item, 'background', accent);
          setStylePropIfChanged(item, 'background-color', accent);
          setStylePropIfChanged(item, 'background-image', 'none');
          setStylePropIfChanged(item, 'border', '0');
          setStylePropIfChanged(item, 'outline', 'none');
          setStylePropIfChanged(item, 'box-shadow', 'none');
          inkTargets.forEach((node) => {
            setStylePropIfChanged(node, 'color', '#FFFFFF');
            setStylePropIfChanged(node, '-webkit-text-fill-color', '#FFFFFF');
          });
        } else if (item.getAttribute('data-mp-nav-selected') === 'true') {
          item.removeAttribute('data-mp-nav-selected');
          ['background', 'background-color', 'background-image', 'border', 'outline', 'box-shadow']
            .forEach((prop) => removeStylePropIfPresent(item, prop));
          inkTargets.forEach((node) => {
            removeStylePropIfPresent(node, 'color');
            removeStylePropIfPresent(node, '-webkit-text-fill-color');
          });
        }
      });
    }

    const cornerToolsPanel = document.getElementById('corner-tools');
    if (cornerToolsPanel && !isExcluded(cornerToolsPanel)) {
      setStylePropIfChanged(cornerToolsPanel, 'box-sizing', 'border-box');
      setStylePropIfChanged(cornerToolsPanel, 'background', 'transparent');
      setStylePropIfChanged(cornerToolsPanel, 'background-color', 'transparent');
      setStylePropIfChanged(cornerToolsPanel, 'background-image', 'none');
      setStylePropIfChanged(cornerToolsPanel, 'border', '0');
      setStylePropIfChanged(cornerToolsPanel, 'box-shadow', 'none');
      setStylePropIfChanged(cornerToolsPanel, 'padding', '0');
    }

    if (cornerToolsPanel) {
      cornerToolsPanel.querySelectorAll('button, [role="button"], a, label, .menu-item, button *, [role="button"] *, a *, label *, .menu-item *').forEach((el) => {
        // The arrow button has its own colors (set below).
        if (el.closest('#corner-tools-toggle')) return;
        if (!isExcluded(el)) {
          setStylePropIfChanged(el, 'color', getSurfaceTextColor());
          setStylePropIfChanged(el, '-webkit-text-fill-color', getSurfaceTextColor());
        }
      });
    }

    const cornerArrow = document.getElementById('corner-tools-toggle');
    if (cornerArrow && !isExcluded(cornerArrow)) {
      if (isHudTabHidden) {
        setStylePropIfChanged(cornerArrow, 'display', 'none');
      } else {
        setStylePropIfChanged(cornerArrow, 'display', '');
        setStylePropIfChanged(cornerArrow, 'background', accent);
        setStylePropIfChanged(cornerArrow, 'background-color', accent);
        setStylePropIfChanged(cornerArrow, 'background-image', 'none');
        setStylePropIfChanged(cornerArrow, 'color', getArrowGlyphColor());
        setStylePropIfChanged(cornerArrow, '-webkit-text-fill-color', getArrowGlyphColor());
        setStylePropIfChanged(cornerArrow, 'border', '1px solid #000000');
        syncCornerToolsArrowDirection(cornerArrow);
        setStylePropIfChanged(cornerArrow, 'box-shadow', 'none');
        setStylePropIfChanged(cornerArrow, 'outline', 'none');
        setStylePropIfChanged(cornerArrow, 'outline-offset', '0');
        // The arrow glyph is drawn plainly in the background color.
        cornerArrow.querySelectorAll('svg, svg *, i, [class*="icon" i], span').forEach((glyph) => {
          setStylePropIfChanged(glyph, 'color', getArrowGlyphColor());
          setStylePropIfChanged(glyph, '-webkit-text-fill-color', getArrowGlyphColor());
          setStylePropIfChanged(glyph, 'filter', 'none');
          setStylePropIfChanged(glyph, 'text-shadow', 'none');
          if (glyph.matches('svg, svg *')) {
            setStylePropIfChanged(glyph, 'stroke', 'currentColor');
            setStylePropIfChanged(glyph, 'stroke-width', '');
          }
        });
        setStylePropIfChanged(cornerArrow, 'z-index', '2147483646');
        setStylePropIfChanged(cornerArrow, 'pointer-events', 'auto');
      }
    }
    syncCornerArrowToNewButton();

    const myRoomsBtn = document.getElementById('my-rooms-button');
    if (myRoomsBtn && !isExcluded(myRoomsBtn)) {
      setStylePropIfChanged(myRoomsBtn, 'background', 'transparent');
      setStylePropIfChanged(myRoomsBtn, 'background-color', 'transparent');
      setStylePropIfChanged(myRoomsBtn, 'background-image', 'none');
      setStylePropIfChanged(myRoomsBtn, 'border', 'none');
      setStylePropIfChanged(myRoomsBtn, 'border-radius', '0');
      setStylePropIfChanged(myRoomsBtn, 'box-shadow', 'none');
      setStylePropIfChanged(myRoomsBtn, 'outline', 'none');
    }

    const padChat = document.getElementById('phone-pad-chat');
    if (padChat && !isExcluded(padChat)) {
      ensurePadChatHeading(padChat);
      setStylePropIfChanged(padChat, 'background', '#242424');
      setStylePropIfChanged(padChat, 'background-color', '#242424');
      setStylePropIfChanged(padChat, 'color', getSurfaceTextColor());
      setStylePropIfChanged(padChat, 'border-color', getOuterLineColor());

      Array.from(padChat.children).forEach((child) => {
        if (isExcluded(child)) return;
        const bg = child.tagName === 'HEADER' ? accent : getInnerSurfaceColor();
        setStylePropIfChanged(child, 'background', bg);
        setStylePropIfChanged(child, 'background-color', bg);
        setStylePropIfChanged(child, 'background-image', 'none');
        setStylePropIfChanged(child, 'color', child.tagName === 'HEADER' ? getPadHeaderTextInk(child) : getSurfaceTextColor());
        // The accent header keeps its black line; other interior lines go gray on white.
        setStylePropIfChanged(child, 'border-color', child.tagName === 'HEADER' ? '#000000' : getPadLineColor());
      });

      padChat.querySelectorAll('.mp-whisper-target, .mp-chat-log, .mp-chat-form, .mp-chat-input-wrap').forEach((box) => {
        if (isExcluded(box)) return;
        setStylePropIfChanged(box, 'background', getInnerSurfaceColor());
        setStylePropIfChanged(box, 'background-color', getInnerSurfaceColor());
        setStylePropIfChanged(box, 'background-image', 'none');
        setStylePropIfChanged(box, 'color', getSurfaceTextColor());
        setStylePropIfChanged(box, 'border-color', getPadLineColor());
      });

      padChat.querySelectorAll(
        '.mp-chat-log [class*="whisper" i], .mp-chat-log [id*="whisper" i], .mp-chat-log [data-type="whisper"], .mp-chat-log [data-message-type="whisper"]'
      ).forEach((whisper) => {
        if (isExcluded(whisper)) return;
        const wc = getPadWhisperColors();
        const isSelfWhisper = whisper.getAttribute('data-mp-self-whisper') === 'true';
        const wText = isSelfWhisper ? wc.self : wc.text;
        setStylePropIfChanged(whisper, 'background', wc.bg);
        setStylePropIfChanged(whisper, 'background-color', wc.bg);
        setStylePropIfChanged(whisper, 'background-image', 'none');
        setStylePropIfChanged(whisper, 'color', wText);
        setStylePropIfChanged(whisper, 'border-color', wc.border);
        setStylePropIfChanged(whisper, 'box-shadow', 'none');
        setStylePropIfChanged(whisper, 'text-shadow', wc.logGlow || wc.glow);

        whisper.querySelectorAll('*').forEach((child) => {
          // Names are colored (and glow) by the name coloring pass.
          if (isExcluded(child) || child.hasAttribute('data-mp-pastel-name') || child.hasAttribute('data-mp-self-name')) return;
          setStylePropIfChanged(child, 'color', wText);
          setStylePropIfChanged(child, 'text-shadow', wc.logGlow || wc.glow);
        });
      });

      padChat.querySelectorAll('input:not([type="color"]), textarea').forEach((field) => {
        if (isExcluded(field)) return;
        setStylePropIfChanged(field, 'background', getFieldSurfaceColor());
        setStylePropIfChanged(field, 'background-color', getFieldSurfaceColor());
        setStylePropIfChanged(field, 'color', getSurfaceTextColor());
        setStylePropIfChanged(field, 'border-color', getPadLineColor());
      });

      const auxControls = findPadChatAuxControls(padChat);
      padChat.querySelectorAll('[data-mp-pad-aux]').forEach((el) => {
        if (!auxControls.has(el)) el.removeAttribute('data-mp-pad-aux');
      });
      auxControls.forEach((el) => {
        // Whisper buttons keep their whisper red (below); painting them here
        // too made the two rules undo each other on every pass.
        if (isWhisperButton(el)) { if (el.hasAttribute('data-mp-pad-aux')) el.removeAttribute('data-mp-pad-aux'); return; }
        if (el.getAttribute('data-mp-pad-aux') !== 'true') el.setAttribute('data-mp-pad-aux', 'true');
        const inHeader = Boolean(el.closest('#phone-pad-chat > header'));
        const ink = getPadHeaderInk();
        [el, ...el.querySelectorAll('*')].forEach((node) => {
          setStylePropIfChanged(node, 'color', ink);
          setStylePropIfChanged(node, '-webkit-text-fill-color', ink);
        });
        setStylePropIfChanged(el, 'border-color', isLightSurface() ? (inHeader ? 'rgba(255, 255, 255, 0.45)' : '#000000') : '#242424');
      });

      // (The emoji menu lives inside the pad chat: its ~1,900 buttons are
      // skipped by the cheap checks first.)
      padChat.querySelectorAll(`button:not([data-mp-rate]):not(.mp-swatch-btn):not(#${TOGGLE_ID}):not(#${CLOSE_BTN_ID}):not(.mp-emoji-toggle):not(#mp-ios-faces-close):not(.mp-ios-face-item)`).forEach((btn) => {
        if (btn.closest(`#${NAV_ITEM_ID}, #${PANEL_ID}, [class*="emoji" i]`) || isExcluded(btn)) return;
        if (isWhisperButton(btn)) {
          // Same red as the whisper rows for this background.
          const wb = getPadWhisperColors();
          setStylePropIfChanged(btn, 'background', wb.bg);
          setStylePropIfChanged(btn, 'background-color', wb.bg);
          setStylePropIfChanged(btn, 'background-image', 'none');
          setStylePropIfChanged(btn, 'color', wb.text);
          setStylePropIfChanged(btn, '-webkit-text-fill-color', wb.text);
          setStylePropIfChanged(btn, 'text-shadow', wb.glow);
          setStylePropIfChanged(btn, 'border-color', wb.border);
          setStylePropIfChanged(btn, 'border', `1px solid ${wb.border}`);
          return;
        }
        setStylePropIfChanged(btn, 'background', accent);
        setStylePropIfChanged(btn, 'background-color', accent);
        setStylePropIfChanged(btn, 'background-image', 'none');
        // Expand / Collapse / new-messages are styled above; Send and the
        // rest: white text, black outline.
        if (auxControls.has(btn)) return;
        setStylePropIfChanged(btn, 'color', '#FFFFFF');
        setStylePropIfChanged(btn, 'border-color', '#000000');
      });
    }

    document.querySelectorAll('.mp-emoji-toggle').forEach((btn) => {
      if (isExcluded(btn)) return;
      setStylePropIfChanged(btn, 'background', 'none');
      setStylePropIfChanged(btn, 'background-color', 'transparent');
      setStylePropIfChanged(btn, 'background-image', 'none');
      setStylePropIfChanged(btn, 'box-shadow', 'none');
    });

    syncDanceButtonPosition();
  };

  const pastelCssRules = pastelPalette
    .map((hex, index) => `
      [data-mp-pastel-name="${index}"]${guard},
      [data-mp-pastel-name="${index}"]${guard} * {
        color: ${hex} !important;
        -webkit-text-fill-color: ${hex} !important;
        background-image: none !important;
        background-clip: border-box !important;
        -webkit-background-clip: border-box !important;
        text-shadow: none !important;
      }
    `)
    .join('\n');

  const buildPadChatPastelCssRules = () => pastelPalette
    .map((hex, index) => `
      #phone-pad-chat .mp-chat-log [data-mp-pastel-name="${index}"]${guard},
      #phone-pad-chat .mp-chat-log [data-mp-pastel-name="${index}"]${guard} * {
        color: ${padChatNameColor(hex)} !important;
        -webkit-text-fill-color: ${padChatNameColor(hex)} !important;
      }
      #phone-pad-chat .mp-chat-log [data-mp-w] [data-mp-pastel-name="${index}"]${guard},
      #phone-pad-chat .mp-chat-log [data-mp-w] [data-mp-pastel-name="${index}"]${guard} * {
        color: ${hex} !important;
        -webkit-text-fill-color: ${hex} !important;
      }
    `)
    .join('\n');


  const buildCss = () => {
    const preset = getActivePreset();
    const accent = preset.accent;
    const selfName = preset.selfName;
    const accentFill = preset.gradient || accent;
    const accentBorder = preset.borderGradient || accent;
    const hoverFill = preset.hoverTint;
    const surfaceColor = getSurfaceColor();
    const surfaceTextColor = getSurfaceTextColor();
    // Pad chat text: white/soft-white on charcoal, charcoal on light backgrounds.
    const padText = surfaceTextColor;
    const padSoftText = isLightSurface() ? '#242424' : isGlass() ? '#FFFFFF' : '#E6E6E6';
    // Lines inside pad chat: gray on white, black on charcoal. The outer
    // outline of pad chat is never changed.
    const padLine = getPadLineColor();
    const scrollTrack = isGlass() ? 'rgba(255, 255, 255, 0.40)' : isLightSurface() ? '#DEDAD1' : '#181818';
    const innerSurface = getInnerSurfaceColor();
    const fieldSurface = getFieldSurfaceColor();
    // Overhead chat bubbles keep their dark look on every background.
    const worldBubble = getWorldBubbleColors();
    const bubbleSurface = worldBubble.bg;
    const sectionLabelColor = isLightSurface() ? '#242424' : isGlass() ? '#FFFFFF' : '#C8C8C8';
    const headerInk = getPadHeaderInk();
    const arrowGlyph = getArrowGlyphColor();
    const auxLine = isLightSurface() ? '#000000' : '#242424';
    const auxHeaderLine = isLightSurface() ? 'rgba(255, 255, 255, 0.45)' : '#242424';
    const padWhisper = getPadWhisperColors();

    return `
      @media not all and (hover: none) and (pointer: coarse) { #navigation-toggle:not([data-mp-position-ready="true"]) { visibility: hidden !important; } }
      #top-hud${guard}, #player-hud-card${guard}, #currency-hud${guard} {
        background: transparent !important; background-color: transparent !important;
        border-color: transparent !important; box-shadow: none !important;
      }
      ${menuBackdrops}${guard} {
        background: ${surfaceColor} !important; background-color: ${surfaceColor} !important; box-shadow: none !important;
      }
      #bottom-nav${guard}, #bottom-nav.mp-nav-scrollable${guard}, .mp-nav-scrollable${guard} {
        width: max-content !important; max-width: max-content !important; flex: 0 0 auto !important;
        height: max-content !important; min-height: 0 !important; max-height: max-content !important;
        overflow-y: visible !important; overflow-x: visible !important;
        padding-top: 3px !important; padding-bottom: 4px !important; margin-bottom: 0 !important;
        align-items: center !important; box-sizing: border-box !important;
        background: ${surfaceColor} !important; background-color: ${surfaceColor} !important; background-image: none !important;
        color: #FFFFFF !important; border: 1px solid #000000 !important; border-color: #000000 !important;
        box-shadow: none !important; outline: none !important; text-shadow: none !important;
      }
      #bottom-nav${guard} * { color: #FFFFFF !important; text-shadow: none !important; }
      #bottom-nav${guard} button:not(#${TOGGLE_ID}):not(#${CLOSE_BTN_ID}):not(.mp-emoji-toggle),
      #bottom-nav${guard} .nav-button,
      #bottom-nav${guard} [role="button"]:not(#${TOGGLE_ID}) {
        background: ${innerSurface} !important; background-color: ${innerSurface} !important; background-image: none !important;
        color: #FFFFFF !important; border: 0 !important; border-color: transparent !important;
        box-shadow: none !important; outline: none !important; text-shadow: none !important;
      }
      #bottom-nav${guard} button:not(#${TOGGLE_ID}):not(#${CLOSE_BTN_ID}):not(.mp-emoji-toggle):hover,
      #bottom-nav${guard} .nav-button:hover,
      #bottom-nav${guard} [role="button"]:not(#${TOGGLE_ID}):hover,
      #bottom-nav${guard} button.active, #bottom-nav${guard} .active, #bottom-nav${guard} .is-active,
      #bottom-nav${guard} button.selected, #bottom-nav${guard} .selected,
      #bottom-nav${guard} [aria-selected="true"], #bottom-nav${guard} [aria-pressed="true"],
      #bottom-nav${guard} [aria-current="page"], #bottom-nav${guard} [data-active="true"],
      #bottom-nav${guard} .nav-button.active, #home-button.active${guard} {
        background: ${accentFill} !important; background-color: ${accent} !important;
        background-image: ${preset.gradient ? preset.gradient : 'none'} !important;
        color: #FFFFFF !important; border: 0 !important; border-color: transparent !important; box-shadow: none !important; outline: none !important;
      }
      /* Navigation buttons from Home through Themes have no individual border lines. */
      #bottom-nav${guard} > button:not(#${TOGGLE_ID}):not(#${CLOSE_BTN_ID}):not(.mp-emoji-toggle),
      #bottom-nav${guard} button:not(#${TOGGLE_ID}):not(#${CLOSE_BTN_ID}):not(.mp-emoji-toggle),
      #bottom-nav${guard} .nav-button, #bottom-nav${guard} [role="button"]:not(#${TOGGLE_ID}),
      #bottom-nav${guard} a {
        border: 0 !important; border-width: 0 !important; border-color: transparent !important;
        outline: none !important; box-shadow: none !important;
      }
      #bottom-nav${guard} svg, #bottom-nav${guard} i {
        color: #FFFFFF !important; fill: currentColor !important; filter: none !important;
      }
      #navigation-toggle${guard}, #navigation-toggle${guard}:hover, #navigation-toggle${guard}:active, #navigation-toggle${guard}:focus {
        background: ${accentFill} !important; background-color: ${accent} !important;
        background-image: ${preset.gradient ? preset.gradient : 'none'} !important;
        color: ${arrowGlyph} !important; border: 1px solid #000000 !important;
        box-shadow: none !important; outline: none !important; text-shadow: none !important;
      }
      #corner-tools-toggle${guard}, #corner-tools-toggle${guard}:hover, #corner-tools-toggle${guard}:active, #corner-tools-toggle${guard}:focus {
        position: relative !important; z-index: 2147483646 !important; pointer-events: auto !important;
        background: ${accentFill} !important; background-color: ${accent} !important;
        background-image: ${preset.gradient ? preset.gradient : 'none'} !important;
        color: ${arrowGlyph} !important; -webkit-text-fill-color: ${arrowGlyph} !important; border: 1px solid #000000 !important;
        box-shadow: none !important; outline: none !important; text-shadow: none !important;
      }
      #corner-tools-toggle${guard} *, #corner-tools-toggle${guard} svg, #corner-tools-toggle${guard} i {
        color: ${arrowGlyph} !important; -webkit-text-fill-color: ${arrowGlyph} !important;
        fill: currentColor !important; stroke: currentColor !important; filter: none !important; text-shadow: none !important;
      }
      #navigation-toggle${guard} *, #navigation-toggle${guard} svg, #navigation-toggle${guard} i {
        color: ${arrowGlyph} !important; -webkit-text-fill-color: ${arrowGlyph} !important;
        fill: currentColor !important; stroke: currentColor !important;
        filter: none !important; text-shadow: none !important;
      }
      #corner-tools-toggle${guard} svg,
      #corner-tools-toggle${guard} i {
        transform: scaleX(-1) !important;
        transform-origin: center !important;
      }
      ${levelAndHudBoxes} {
        --mp-ink: #FFFFFF !important; --mp-orange: ${accent} !important; --mp-gold: ${accent} !important;
        --mp-panel: ${surfaceColor} !important; --mp-gloss-orange: ${accent} !important; --mp-gloss-white: ${surfaceColor} !important;
        background: ${surfaceColor} !important; background-color: ${surfaceColor} !important;
        color: #FFFFFF !important; border: 1px solid #000000 !important;
        box-shadow: none !important; outline: none !important; text-shadow: none !important;
      }
      #corner-tools${guard} {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        border: 0 !important;
        box-shadow: none !important;
        padding: 0 !important;
      }
      #corner-tools${guard}:has(#corner-tools-toggle[aria-expanded="false"]) {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        border-color: transparent !important;
        border-width: 0 !important;
        padding: 0 !important;
        box-shadow: none !important;
      }
      /* Text is only recolored inside HUD cards whose background the theme also
         sets (top bar and player card). Before, every card in the game got
         white text, which turned the candy cane counter white-on-white. */
      #top-hud .hud-card *${guard}, #player-hud-card .hud-card *${guard}, #current-room-panel *${guard}, #mailbox-button *${guard},
      #random-room-button *${guard}, #corner-tools *${guard}, #places-panel *${guard} {
        color: #FFFFFF !important; border-color: #000000 !important; outline-color: #000000 !important;
        box-shadow: none !important; text-shadow: none !important;
      }
      #my-rooms-button${guard}, #my-rooms-button${guard}:hover, #my-rooms-button${guard}:active, #my-rooms-button${guard}:focus,
      .room-info-name${guard}, .room-name-stem${guard}, .room-house-icon${guard} {
        background: transparent !important; background-color: transparent !important; background-image: none !important;
        border: none !important; border-radius: 0 !important; box-shadow: none !important; outline: none !important;
      }
      #hud-level, #hud-level * {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
      }
      /* Level-up reward badge (game's .mp-nav-count) on the level card. The game
         places it with --hud-corner-* variables that only exist inside
         #currency-hud. Once the card sits elsewhere (next to Random) those are
         undefined, top/right fall back to auto and the badge drops out of the
         corner. Same values as the game, used only when its variables are missing. */
      #player-hud-card > .mp-nav-count {
        position: absolute !important;
        top: var(--hud-corner-top, -7px) !important;
        right: var(--hud-corner-right, -4px) !important;
        left: auto !important; bottom: auto !important;
        height: var(--hud-corner-size, 20px) !important;
        min-width: var(--hud-corner-size, 20px) !important;
        margin: 0 !important; transform: none !important;
      }
      @media (max-width: 760px) {
        #player-hud-card > .mp-nav-count {
          top: var(--hud-corner-top, -5px) !important;
          right: var(--hud-corner-right, -2px) !important;
          height: var(--hud-corner-size, 16px) !important;
          min-width: var(--hud-corner-size, 16px) !important;
        }
      }
      #hud-xp-track${guard} {
        background: #3A3A3A !important; background-color: #3A3A3A !important; background-image: none !important;
        border: 1px solid #000000 !important; box-shadow: none !important;
      }
      span#hud-xp-fill, #hud-xp-fill, #hud-xp-fill * {
        background: #F07818 !important; background-color: #F07818 !important; background-image: none !important;
        border-color: #000000 !important;
      }
      .mp-dance-button${guard} {
        background: ${accentFill} !important; background-color: ${accent} !important;
        background-image: ${preset.gradient ? preset.gradient : 'none'} !important;
        color: #FFFFFF !important; border-color: ${preset.gradient ? 'transparent' : accent} !important;
        border-image: ${accentBorder} 1 !important; box-shadow: none !important;
      }
      #current-room-panel .room-vote-button${guard}, .room-vote-button${guard} {
        background: ${innerSurface} !important; color: #FFFFFF !important; border: 1px solid #000000 !important;
        outline: none !important; box-shadow: none !important;
      }
      ${rateUpSelectors}, ${rateUpSelectors}:hover, ${rateUpSelectors}:active, ${rateUpSelectors}:focus,
      #current-room-panel .room-vote-up${guard} {
        background: #2EA043 !important; background-color: #2EA043 !important; background-image: none !important;
        color: #FFFFFF !important; border: 1px solid #000000 !important; outline: none !important; box-shadow: none !important;
      }
      ${rateDownSelectors}, ${rateDownSelectors}:hover, ${rateDownSelectors}:active, ${rateDownSelectors}:focus,
      #current-room-panel .room-vote-down${guard} {
        background: #DA3633 !important; background-color: #DA3633 !important; background-image: none !important;
        color: #FFFFFF !important; border: 1px solid #000000 !important; outline: none !important; box-shadow: none !important;
      }
      ${screenChatBubbles} {
        background: #242424 !important; background-color: #242424 !important; background-image: none !important;
        color: #FFFFFF !important; border: 1px solid #000000 !important; border-radius: 10px !important;
        padding: 7px 11px !important; font-size: 0.96em !important; line-height: 1.32 !important;
        box-shadow: none !important; text-shadow: none !important;
      }
      ${screenChatBubbles} *:not([data-mp-pastel-name]):not([data-mp-self-name="true"]) { color: #E6E6E6 !important; box-shadow: none !important; text-shadow: none !important; }
      ${screenBubbleNames} {
        display: block !important; align-self: flex-start !important; text-align: left !important;
        font-size: 0.74em !important; line-height: 1.2 !important; padding: 0 4px 2px 0 !important;
        margin: 0 0 4px 0 !important;
        /* No accent line under (or beside) the name inside chat bubbles. */
        border: 0 !important; border-image: none !important; outline: none !important; box-shadow: none !important;
      }
      /* Overhead whisper bubbles: always charcoal outside, deep red inside. */
      .mp-bubble.mp-message-stack.mp-whisper-stack${guard},
      .mp-bubble.mp-message-stack:has(> .mp-stacked-message.mp-whisper-message)${guard} {
        background: ${bubbleSurface} !important; background-color: ${bubbleSurface} !important; background-image: none !important;
        border-color: #000000 !important; padding: 7px 11px !important; box-sizing: border-box !important;
        color: ${worldBubble.text} !important; text-shadow: none !important; box-shadow: none !important;
      }
      .mp-bubble.mp-message-stack.mp-whisper-stack${guard} *:not([data-mp-pastel-name]):not([data-mp-self-name="true"]),
      .mp-bubble.mp-message-stack:has(> .mp-stacked-message.mp-whisper-message)${guard} *:not([data-mp-pastel-name]):not([data-mp-self-name="true"]) {
        color: ${worldBubble.inner} !important; text-shadow: ${worldBubble.glow} !important;
      }
      .mp-bubble.mp-message-stack .mp-stacked-message.mp-whisper-message${guard} {
        display: block !important; width: auto !important; max-width: 100% !important;
        margin: 0 !important; padding: 7px 10px !important;
        background: #4A1014 !important; background-color: #4A1014 !important; background-image: none !important;
        color: #FFFFFF !important; border: 1px solid #E04848 !important; border-radius: 8px !important;
        box-sizing: border-box !important; text-shadow: none !important;
      }
      .mp-bubble.mp-message-stack .mp-stacked-message.mp-whisper-message${guard} *:not([data-mp-pastel-name]) {
        color: #FFFFFF !important; text-shadow: none !important;
      }
      /* Normal message followed by a whisper: same divider the game draws the other way round. */
      .mp-bubble.mp-message-stack > .mp-stacked-message:not(.mp-whisper-message):has(+ .mp-stacked-message.mp-whisper-message)${guard} {
        border-bottom: 1px solid #ffffff26 !important; padding-bottom: 6px !important; margin-bottom: 6px !important;
      }
      /* Whisper followed by whisper: a divider across the red block between them. */
      .mp-bubble.mp-message-stack > .mp-stacked-message.mp-whisper-message + .mp-stacked-message.mp-whisper-message${guard} {
        position: relative !important;
      }
      .mp-bubble.mp-message-stack > .mp-stacked-message.mp-whisper-message + .mp-stacked-message.mp-whisper-message${guard}::before {
        content: "" !important; position: absolute !important; left: 0 !important; right: 0 !important; top: 0 !important;
        height: 1px !important; background: #ffffff40 !important; pointer-events: none !important;
      }
      /* Right from a bubble's first frame (not one frame later, when the script
         catches up): whisper text is white, and back-to-back whispers already
         form one red block. The script then sets the same values inline. */
      .mp-bubble.mp-message-stack > .mp-stacked-message.mp-whisper-message.mp-whisper-message.mp-whisper-message${guard},
      .mp-bubble.mp-message-stack > .mp-stacked-message.mp-whisper-message.mp-whisper-message.mp-whisper-message${guard} *:not([data-mp-pastel-name]):not([data-mp-self-name="true"]) {
        color: #FFFFFF !important;
      }
      .mp-bubble.mp-message-stack > .mp-stacked-message.mp-whisper-message + .mp-stacked-message.mp-whisper-message.mp-whisper-message${guard} {
        border-top-width: 0 !important; margin-top: -1px !important;
        border-top-left-radius: 0 !important; border-top-right-radius: 0 !important;
      }
      .mp-bubble.mp-message-stack > .mp-stacked-message.mp-whisper-message.mp-whisper-message:has(+ .mp-stacked-message.mp-whisper-message)${guard} {
        border-bottom-width: 0 !important; margin-bottom: 0 !important;
        border-bottom-left-radius: 0 !important; border-bottom-right-radius: 0 !important;
      }
      [data-mp-self-name="true"]${guard},
      [data-mp-self-name="true"]${guard} * {
        color: #E6E6E6 !important;
        -webkit-text-fill-color: #E6E6E6 !important;
        background-image: none !important;
        background-clip: border-box !important;
        -webkit-background-clip: border-box !important;
        text-shadow: none !important;
      }
      ${pastelCssRules}
      #phone-chat${guard}, #pad-lock-button${guard}, #pad-lock-button${guard} * {
        color: #FFFFFF !important; -webkit-text-fill-color: #FFFFFF !important;
        background-image: none !important; background-clip: border-box !important; -webkit-background-clip: border-box !important;
      }
      /* Lock / Unlock pad button: always the same size, whatever its label
         ("Lock" or "Unlock"), its icon or its state. Sizes are the game's own. */
      html body #pad-lock-button, html body #corner-tools #corner-tools-list > #pad-lock-button {
        width: 65px !important; min-width: 65px !important; max-width: 65px !important;
        height: 64px !important; min-height: 64px !important; max-height: 64px !important;
        flex: 0 0 65px !important; box-sizing: border-box !important; overflow: hidden !important;
      }
      html.mp-phone body #pad-lock-button {
        width: 50px !important; min-width: 50px !important; max-width: 50px !important;
        height: 44px !important; min-height: 44px !important; max-height: 44px !important; flex: 0 0 50px !important;
      }
      html.mp-phone body #corner-tools #corner-tools-list > #pad-lock-button {
        width: 56px !important; min-width: 56px !important; max-width: 56px !important;
        height: 48px !important; min-height: 48px !important; max-height: 48px !important; flex: 0 0 56px !important;
      }
      html body #pad-lock-button img {
        width: 34px !important; height: 34px !important; min-width: 34px !important; min-height: 34px !important;
        max-width: 34px !important; max-height: 34px !important; flex: 0 0 34px !important;
      }
      html.mp-phone body #pad-lock-button img {
        width: 24px !important; height: 24px !important; min-width: 24px !important; min-height: 24px !important;
        max-width: 24px !important; max-height: 24px !important; flex: 0 0 24px !important;
      }
      html body #pad-lock-button span { white-space: nowrap !important; flex: 0 0 auto !important; }
      #phone-pad-chat${guard}, #phone-pad-chat.mp-chat${guard} {
        color: ${padText} !important; -webkit-text-fill-color: ${padText} !important;
        background-image: none !important; background-clip: border-box !important; -webkit-background-clip: border-box !important;
      }
      @keyframes mpPadLockPulse {
        0%, 100% { box-shadow: inset 0 0 4px rgba(224, 72, 72, 0.65), inset 0 0 9px rgba(224, 72, 72, 0.3), 0 0 1px rgba(224, 72, 72, 0.12); }
        50% { box-shadow: inset 0 0 8px rgba(255, 65, 65, 1), inset 0 0 16px rgba(224, 72, 72, 0.65), 0 0 3px rgba(224, 72, 72, 0.25); }
      }
      #pad-lock-button${guard} {
        border: 1.5px solid #000000 !important; outline: none !important;
        outline-offset: 0 !important; box-shadow: none !important;
      }
      #pad-lock-button.mp-room-locked${guard} {
        border: 2px solid #E04848 !important; outline: 2px solid #E04848 !important;
        outline-offset: 0 !important; box-shadow: 0 0 10px #E04848, 0 0 20px rgba(224, 72, 72, 0.85) !important;
      }
      #phone-pad-chat > header${guard}, #phone-pad-chat > div${guard}, #phone-pad-chat .mp-whisper-target${guard},
      #phone-pad-chat .mp-chat-log${guard}, #phone-pad-chat .mp-chat-form${guard},
      #phone-pad-chat .mp-chat-input-wrap${guard}, #phone-pad-chat [class*="chat" i]:not(.mp-chat-emoji)${guard} {
        --mp-orange: ${accent} !important; --mp-gold: ${accent} !important; --mp-gloss-orange: ${accent} !important;
        background: ${innerSurface} !important; background-color: ${innerSurface} !important; background-image: none !important;
        color: ${padText} !important; border-color: ${padLine} !important;
        box-shadow: none !important; outline: none !important; text-shadow: none !important;
      }
      #phone-pad-chat > header${guard} {
        background: ${accentFill} !important; background-color: ${accent} !important;
        background-image: ${preset.gradient ? preset.gradient : 'none'} !important;
        color: ${headerInk} !important; border-color: #000000 !important;
      }
      /* The line between the accent header and the chat body stays black. */
      #phone-pad-chat > header${guard} + *${guard} { border-top-color: #000000 !important; }
      #phone-pad-chat.mp-chat${guard} { border: 1px solid #000000 !important; border-radius: 12px !important; overflow: hidden !important; }
      #phone-pad-chat .mp-chat-log${guard} { border: 0 !important; border-radius: 0 !important; padding: 10px !important; }
      #phone-pad-chat .mp-chat-form${guard} { display: flex !important; align-items: center !important; gap: 8px !important; padding: 8px !important; border-top: 1px solid ${padLine} !important; }
      #phone-pad-chat .mp-chat-input-wrap${guard} { border: 1px solid ${padLine} !important; border-radius: 8px !important; overflow: hidden !important; }
      #phone-pad-chat${guard} *:not([data-mp-pastel-name]):not([data-mp-self-name="true"]) { color: ${padSoftText} !important; box-shadow: none !important; text-shadow: none !important; }
      #phone-chat${guard} *:not([data-mp-pastel-name]):not([data-mp-self-name="true"]) { color: #E6E6E6 !important; box-shadow: none !important; text-shadow: none !important; }
      /* "Send" and the other pad chat buttons on the accent color: white text. */
      #phone-pad-chat button:not([data-mp-rate]):not(.mp-swatch-btn):not(.mp-emoji-toggle)${guard},
      #phone-pad-chat button:not([data-mp-rate]):not(.mp-swatch-btn):not(.mp-emoji-toggle)${guard} * {
        color: #FFFFFF !important; -webkit-text-fill-color: #FFFFFF !important;
        fill: currentColor;
      }
      /* "Pad Chat" and the Expand / Collapse / new-messages buttons: charcoal
         text and outlines on the charcoal theme, white on the white theme. */
      #phone-pad-chat#phone-pad-chat > header${guard}, #phone-pad-chat#phone-pad-chat > header${guard} *:not([data-mp-pastel-name]),
      #phone-pad-chat#phone-pad-chat [data-mp-pad-aux="true"]${guard}, #phone-pad-chat#phone-pad-chat [data-mp-pad-aux="true"]${guard} * {
        color: ${headerInk} !important; -webkit-text-fill-color: ${headerInk} !important;
        fill: currentColor;
      }
      /* "Say something..." */
      #phone-pad-chat input::placeholder, #phone-pad-chat textarea::placeholder,
      #phone-pad-chat input::-webkit-input-placeholder, #phone-pad-chat textarea::-webkit-input-placeholder {
        color: ${surfaceTextColor} !important; -webkit-text-fill-color: ${surfaceTextColor} !important; opacity: 0.7 !important;
      }
      ${isGlass() ? `
      /* Glass: "Say something..." is the same gray as on White (charcoal at
         70%), with no glow. */
      #phone-pad-chat input::placeholder, #phone-pad-chat textarea::placeholder {
        color: #242424 !important; -webkit-text-fill-color: #242424 !important; opacity: 0.7 !important;
        text-shadow: none !important;
      }
      #phone-pad-chat input::-webkit-input-placeholder, #phone-pad-chat textarea::-webkit-input-placeholder {
        color: #242424 !important; -webkit-text-fill-color: #242424 !important; opacity: 0.7 !important;
        text-shadow: none !important;
      }` : ''}
      ${buildPadChatPastelCssRules()}
      #phone-pad-chat .mp-chat-log [data-mp-self-name="true"],
      #phone-pad-chat .mp-chat-log [data-mp-self-name="true"] * {
        color: ${padSoftText} !important;
        -webkit-text-fill-color: ${padSoftText} !important;
        background-image: none !important;
      }
      #phone-pad-chat .mp-chat-log [data-mp-w]${guard},
      #phone-pad-chat .mp-chat-log [data-mp-w]${guard},
      #phone-pad-chat .mp-chat-log [data-mp-w]${guard},
      #phone-pad-chat .mp-chat-log [data-mp-w]${guard} {
        background: ${padWhisper.bg} !important; background-color: ${padWhisper.bg} !important; background-image: none !important;
        color: ${padWhisper.text} !important; -webkit-text-fill-color: ${padWhisper.text} !important;
        border: 1px solid ${padWhisper.border} !important; border-radius: 8px !important;
        box-shadow: none !important; text-shadow: ${padWhisper.logGlow || padWhisper.glow} !important;
      }
      #phone-pad-chat .mp-chat-log [data-mp-w]${guard} *,
      #phone-pad-chat .mp-chat-log [data-mp-w]${guard} *,
      #phone-pad-chat .mp-chat-log [data-mp-w]${guard} *,
      #phone-pad-chat .mp-chat-log [data-mp-w]${guard} * {
        color: ${padWhisper.text} !important; -webkit-text-fill-color: ${padWhisper.text} !important;
        text-shadow: ${padWhisper.logGlow || padWhisper.glow} !important;
      }
      #phone-pad-chat .mp-chat-log .mp-whisper[data-mp-self-whisper="true"],
      #phone-pad-chat .mp-chat-log .mp-whisper[data-mp-self-whisper="true"] * {
        color: ${padWhisper.self} !important;
        -webkit-text-fill-color: ${padWhisper.self} !important;
      }
      #phone-pad-chat input:not([type="color"])${guard}, #phone-pad-chat textarea${guard},
      #phone-chat input:not([type="color"])${guard}, #phone-chat textarea${guard} {
        background: ${fieldSurface} !important; background-color: ${fieldSurface} !important;
        color: ${surfaceTextColor} !important; -webkit-text-fill-color: ${surfaceTextColor} !important; caret-color: ${surfaceTextColor} !important;
        border: 1px solid #000000 !important; border-radius: 8px !important;
        box-shadow: none !important; outline: none !important; text-shadow: none !important;
      }
      #phone-pad-chat input:not([type="color"])${guard}, #phone-pad-chat textarea${guard} { border-color: ${padLine} !important; }
      #phone-pad-chat button:not([data-mp-rate]):not(.mp-swatch-btn):not(#${TOGGLE_ID}):not(#${CLOSE_BTN_ID}):not(.mp-emoji-toggle)${NOT_WHISPER_BUTTON}${guard},
      #phone-chat button:not([data-mp-rate]):not(.mp-swatch-btn):not(#${TOGGLE_ID}):not(#${CLOSE_BTN_ID}):not(.mp-emoji-toggle)${NOT_WHISPER_BUTTON}${guard} {
        background: ${accentFill} !important; background-color: ${accent} !important;
        background-image: ${preset.gradient ? preset.gradient : 'none'} !important;
        color: #FFFFFF !important; border: 1px solid #000000 !important; border-radius: 8px !important;
      }
      #phone-pad-chat button:not([data-mp-rate]):not(.mp-swatch-btn):not(#${TOGGLE_ID}):not(#${CLOSE_BTN_ID}):not(.mp-emoji-toggle)${NOT_WHISPER_BUTTON}${guard} {
        color: #FFFFFF !important; border-color: #000000 !important;
      }
      /* Expand / Collapse / new-messages outlines. */
      #phone-pad-chat#phone-pad-chat [data-mp-pad-aux="true"]${guard} { border-color: ${auxLine} !important; }
      #phone-pad-chat#phone-pad-chat > header [data-mp-pad-aux="true"]${guard} { border-color: ${auxHeaderLine} !important; }
      /* Inside the emoji picker the lines stay gray on white. */
      #phone-pad-chat .mp-emoji-cat-bar button.mp-emoji-cat-pill${guard},
      #phone-pad-chat .mp-emoji-cat-bar button${guard}, #phone-pad-chat .mp-emoji-search-wrap button${guard} {
        border-color: ${padLine} !important;
      }
      ${WHISPER_BUTTON_SELECTOR.flatMap((sel) => [`#phone-pad-chat ${sel}${guard}`, `#phone-chat ${sel}${guard}`]).join(',\n      ')} {
        background: ${padWhisper.bg} !important;
        background-color: ${padWhisper.bg} !important;
        background-image: none !important;
        color: ${padWhisper.text} !important;
        -webkit-text-fill-color: ${padWhisper.text} !important;
        text-shadow: ${padWhisper.glow} !important;
        border: 1px solid ${padWhisper.border} !important;
      }
      ${WHISPER_BUTTON_SELECTOR.flatMap((sel) => [`#phone-pad-chat ${sel}${guard} *`, `#phone-chat ${sel}${guard} *`]).join(',\n      ')} {
        color: ${padWhisper.text} !important; -webkit-text-fill-color: ${padWhisper.text} !important;
        text-shadow: ${padWhisper.glow} !important;
      }
      ${isGlass() ? `
      /* Glass: words in the whisper bar ("Whisper to …") get the black glow. */
      #phone-pad-chat [data-mp-w]:not(.mp-chat-log *):not(.mp-chat-log)${guard},
      #phone-pad-chat [data-mp-w]:not(.mp-chat-log *):not(.mp-chat-log)${guard} *:not([data-mp-pastel-name]) {
        text-shadow: ${GLASS_TEXT_GLOW} !important;
      }` : ''}
      .mp-emoji-toggle,
      .mp-emoji-toggle:hover,
      .mp-emoji-toggle:focus,
      .mp-emoji-toggle:focus-visible,
      .mp-emoji-toggle:active,
      #phone-pad-chat button.mp-emoji-toggle,
      #phone-chat button.mp-emoji-toggle,
      .mp-ui .mp-chat-form .mp-emoji-toggle,
      .mp-ui .mp-chat-form .mp-emoji-toggle:hover {
        background: none !important;
        background-color: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
      }
      ${emojiContainers} { background: ${surfaceColor} !important; background-color: ${surfaceColor} !important; border: 1px solid ${padLine} !important; }
      .mp-emoji-search-input::placeholder,
      .mp-emoji-search-input::-webkit-input-placeholder {
        color: ${surfaceTextColor} !important;
        -webkit-text-fill-color: ${surfaceTextColor} !important;
        opacity: 1 !important;
      }
      ${emojiItems} { background: transparent !important; background-color: transparent !important; border: none !important; outline: none !important; box-shadow: none !important; }
      #mp-ios-faces-close,
      #mp-ios-faces-close:hover,
      #mp-ios-faces-close:active,
      #mp-ios-faces-close:focus,
      #mp-ios-faces-close:focus-visible,
      #phone-pad-chat #mp-ios-faces-close,
      #phone-chat #mp-ios-faces-close {
        background: #DA3633 !important;
        background-color: #DA3633 !important;
        background-image: none !important;
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
        border: 1px solid #000000 !important;
        border-radius: 6px !important;
        box-shadow: none !important;
        opacity: 1 !important;
      }
      .mp-emoji-search-clear,
      #phone-pad-chat .mp-emoji-search-clear,
      #phone-chat .mp-emoji-search-clear {
        margin-right: 4px !important;
      }

      [data-mp-emoji-tab="default"] .mp-emoji-heading,
      .mp-emoji-heading {
        display: none !important;
      }
      /* Closed emoji menu: its ~1,900 emoji buttons are skipped by the browser.
         Without this, every chat line and every change nearby re-checked all of
         them (about 30 ms each time). Opening the menu lifts it at once. */
      #mp-emoji-picker[hidden]:not([data-mp-user-opened="true"]) .mp-ios-faces-grid {
        content-visibility: hidden !important;
      }
      [data-mp-emoji-tab="default"] > :not(.mp-ios-faces-tab-bar):not(.mp-emoji-search-wrap):not(.mp-emoji-cat-bar):not(.mp-ios-faces-grid) {
        margin-left: auto !important;
        margin-right: auto !important;
        justify-content: center !important;
        align-content: center !important;
        text-align: center !important;
      }
      #phone-pad-chat [data-mp-emo] button:hover${guard}, #phone-chat [data-mp-emo] button:hover${guard} {
        background: ${hoverFill} !important; border-radius: 6px !important;
      }
      #${NAV_ITEM_ID} {
        position: relative !important; display: inline-flex !important; align-items: stretch !important;
        justify-content: center !important; width: auto !important; height: fit-content !important;
        min-height: 0 !important; flex: 0 0 auto !important; pointer-events: auto !important;
      }
      #${TOGGLE_ID}, #${TOGGLE_ID}:hover, #${TOGGLE_ID}:active, #${TOGGLE_ID}:focus, #${TOGGLE_ID}[aria-expanded="true"] {
        display: inline-flex !important; flex-direction: column !important; align-items: center !important;
        justify-content: center !important; gap: 2px !important; padding: 4px 6px !important; border-radius: 6px !important;
        background: ${innerSurface} !important; background-color: ${innerSurface} !important; background-image: none !important;
        color: #FFFFFF !important; border: 0 !important; border-color: transparent !important; box-shadow: none !important; outline: none !important;
        cursor: pointer !important; font-family: system-ui, -apple-system, sans-serif !important;
      }
      #${TOGGLE_ID}:hover, #${TOGGLE_ID}[aria-expanded="true"] {
        background: ${accentFill} !important; background-color: ${accent} !important;
      }
      #${TOGGLE_ID} .mp-theme-emoji { font-size: 24px !important; line-height: 1 !important; }
      #${TOGGLE_ID} .mp-theme-label { font-size: 10px !important; font-weight: 700 !important; line-height: 1.1 !important; color: #FFFFFF !important; }
      #${PANEL_ID} {
        position: fixed !important; z-index: 2147483647 !important; flex-direction: column !important;
        align-items: center !important; gap: 5px !important; padding: 6px !important;
        background: ${surfaceColor} !important; background-color: ${surfaceColor} !important;
        border: 1px solid ${preset.gradient ? 'transparent' : accent} !important;
        border-image: ${accentBorder} 1 !important; border-radius: 8px !important; pointer-events: auto !important;
      }
      #${CLOSE_BTN_ID}, #${CLOSE_BTN_ID}:hover {
        display: inline-flex !important; align-items: center !important; justify-content: center !important;
        width: 18px !important; height: 18px !important; padding: 0 !important; border-radius: 4px !important;
        background: ${innerSurface} !important; color: #FFFFFF !important; border: 1px solid #000000 !important;
        font-size: 11px !important; font-weight: 700 !important; cursor: pointer !important;
      }
      #${PANEL_ID} .mp-swatch-btn {
        display: block !important; width: 18px !important; height: 18px !important; padding: 0 !important;
        border-radius: 4px !important; border: 2px solid #000000 !important; cursor: pointer !important;
      }
      #${PANEL_ID} .mp-swatch-btn[data-active="true"] { border: 2px solid #FFFFFF !important; }
      #${BACKGROUND_RAINBOW_BTN_ID}, #${ACCENT_RAINBOW_BTN_ID} {
        display: block !important; width: 18px !important; height: 18px !important; min-width:18px !important; min-height:18px !important;
        padding: 0 !important; border: 2px solid #000000 !important; border-radius: 4px !important; cursor: pointer !important;
        background: linear-gradient(135deg, #FF3B30 0%, #FF9500 17%, #FFCC00 34%, #34C759 51%, #00C7BE 68%, #007AFF 84%, #AF52DE 100%) !important;
      }
      #${BACKGROUND_RAINBOW_BTN_ID}[data-active="true"], #${ACCENT_RAINBOW_BTN_ID}[data-active="true"] { border: 2px solid #FFFFFF !important; outline: 1px solid #6AA8E8 !important; outline-offset: 1px !important; }
      #${BACKGROUND_WHEEL_ID}, #${COLOR_WHEEL_ID} {
        /* Keep native color inputs rendered and connected so showPicker() works
           reliably from the visible rainbow buttons, including Safari. */
        position: fixed !important; left: -10000px !important; top: -10000px !important; width: 18px !important; height: 18px !important;
        opacity: 0.01 !important; visibility: visible !important; pointer-events: auto !important;
      }
      /* Performance script's bolt button: its fill and border come only from the
         Night Shift background choice (charcoal, white or custom), like the
         other HUD buttons. Its own yellow hover border, brightness and open
         ring are switched off. The bolt icon keeps its own colors. */
      html body #mp-perf-launcher#mp-perf-launcher,
      html body #mp-perf-launcher#mp-perf-launcher:hover,
      html body #mp-perf-launcher#mp-perf-launcher:focus,
      html body #mp-perf-launcher#mp-perf-launcher:active,
      html body #mp-perf-launcher#mp-perf-launcher.mp-perf-open {
        background: ${surfaceColor} !important; background-color: ${surfaceColor} !important;
        background-image: none !important;
        border: 1px solid #000000 !important; border-color: #000000 !important;
        box-shadow: none !important; outline: none !important; filter: none !important;
      }
      ${isLightSurface() ? `
        /* Light/custom surface text inversion. Chat message bubbles are deliberately excluded. */
        #bottom-nav${guard}, #bottom-nav${guard} button:not(#${TOGGLE_ID}):not(#${CLOSE_BTN_ID}):not(.mp-emoji-toggle),
        #bottom-nav${guard} .nav-button, #bottom-nav${guard} [role="button"]:not(#${TOGGLE_ID}),
        #${PANEL_ID}, #${CLOSE_BTN_ID},
        #top-hud .hud-card, #top-hud .hud-card *, #player-hud-card .hud-card, #player-hud-card .hud-card *,
        #top-hud button, #top-hud button *, #player-hud-card button, #player-hud-card button *,
        #currency-hud button, #currency-hud button *, #top-hud [role="button"], #top-hud [role="button"] *,
        #player-hud-card [role="button"], #player-hud-card [role="button"] *,
        #current-room-panel, #current-room-panel *, #mailbox-button, #mailbox-button *,
        #random-room-button, #random-room-button *, #places-panel, #places-panel *,
        #phone-pad-chat > header, #phone-pad-chat input${guard}, #phone-chat input${guard},
        #phone-pad-chat textarea${guard}, #phone-chat textarea${guard} {
          color: ${surfaceTextColor} !important; -webkit-text-fill-color: ${surfaceTextColor} !important;
          text-shadow: none !important;
        }
        #bottom-nav${guard}, #${PANEL_ID}, #top-hud .hud-card, #player-hud-card .hud-card,
        #currency-hud button, #phone-pad-chat input${guard}, #phone-chat input${guard},
        #phone-pad-chat textarea${guard}, #phone-chat textarea${guard} {
          border-color: #C9C7C0 !important;
        }
        /* Bottom-right utility menu labels (Settings, Lock Pad, etc.) use ink
           on light surfaces; leave their backgrounds and chat bubbles untouched. */
        #corner-tools button, #corner-tools button *,
        #corner-tools [role="button"], #corner-tools [role="button"] *,
        #corner-tools a, #corner-tools a *, #corner-tools label, #corner-tools label *,
        #corner-tools .menu-item, #corner-tools .menu-item * {
          color: ${surfaceTextColor} !important;
          -webkit-text-fill-color: ${surfaceTextColor} !important;
        }
        /* Remove the dark native button borders from the bottom-right menu items.
           The separate menu toggle and its lightning glyph keep their own styling. */
        #corner-tools button:not(#corner-tools-toggle),
        #corner-tools [role="button"]:not(#corner-tools-toggle),
        #corner-tools a, #corner-tools .menu-item {
          border-color: transparent !important;
          outline: none !important;
          box-shadow: none !important;
        }
        /* Pad Lock text inherits ink in light/custom mode, including nested spans. */
        #pad-lock-button, #pad-lock-button * {
          color: ${surfaceTextColor} !important;
          -webkit-text-fill-color: ${surfaceTextColor} !important;
        }
        #corner-tools-toggle { outline: none !important; outline-offset: 0 !important; }
        /* Selected or hovered menu buttons sit on the accent color: white words. */
        ${['button.active', '.active', '.selected', '.is-active', '[aria-selected="true"]', '[aria-pressed="true"]',
           '[aria-current="page"]', '[data-active="true"]', '[data-mp-nav-selected="true"]',
           `button:not(#${TOGGLE_ID}):not(#${CLOSE_BTN_ID}):not(.mp-emoji-toggle):hover`, '.nav-button:hover', `[role="button"]:not(#${TOGGLE_ID}):hover`]
          .flatMap((sel) => [`#bottom-nav${guard} ${sel}`, `#bottom-nav${guard} ${sel} *`]).join(',\n        ')} {
          color: #FFFFFF !important; -webkit-text-fill-color: #FFFFFF !important;
        }
      ` : ''}

      /* Scrollbars are hidden only on this script's own menu and theme panel.
         (They used to be hidden on every element in the game.) */
      #bottom-nav, #${PANEL_ID} { scrollbar-width: none !important; -ms-overflow-style: none !important; }
      #bottom-nav::-webkit-scrollbar, #${PANEL_ID}::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }

      /* Pad chat and emoji picker: a real, always-visible scroll bar in the
         accent color. Chrome and Safari use the custom bar below; Firefox,
         which has no custom bar, uses its colored standard one. */
      #phone-pad-chat .mp-chat-log, #phone-chat .mp-chat-log,
      #phone-pad-chat [class*="chat-log" i], #phone-chat [class*="chat-log" i] {
        overflow-x: hidden !important;
        overflow-y: auto !important;
      }
      @supports not selector(::-webkit-scrollbar) {
        #phone-pad-chat .mp-chat-log, #phone-chat .mp-chat-log,
        #phone-pad-chat [class*="chat-log" i], #phone-chat [class*="chat-log" i], .mp-ios-faces-grid {
          scrollbar-width: thin !important;
          scrollbar-color: ${accent} ${scrollTrack} !important;
        }
      }
      #phone-pad-chat .mp-chat-log::-webkit-scrollbar, #phone-chat .mp-chat-log::-webkit-scrollbar,
      #phone-pad-chat [class*="chat-log" i]::-webkit-scrollbar, #phone-chat [class*="chat-log" i]::-webkit-scrollbar,
      .mp-ios-faces-grid::-webkit-scrollbar {
        display: block !important; width: 9px !important; height: 9px !important;
        background: ${scrollTrack} !important;
      }
      #phone-pad-chat .mp-chat-log::-webkit-scrollbar-track, #phone-chat .mp-chat-log::-webkit-scrollbar-track,
      #phone-pad-chat [class*="chat-log" i]::-webkit-scrollbar-track, #phone-chat [class*="chat-log" i]::-webkit-scrollbar-track,
      .mp-ios-faces-grid::-webkit-scrollbar-track {
        background: ${scrollTrack} !important; border-radius: 8px !important; border: 1px solid ${padLine} !important;
      }
      #phone-pad-chat .mp-chat-log::-webkit-scrollbar-thumb, #phone-chat .mp-chat-log::-webkit-scrollbar-thumb,
      #phone-pad-chat [class*="chat-log" i]::-webkit-scrollbar-thumb, #phone-chat [class*="chat-log" i]::-webkit-scrollbar-thumb,
      .mp-ios-faces-grid::-webkit-scrollbar-thumb {
        background: ${accent} !important; background-image: none !important;
        border: 2px solid ${scrollTrack} !important; border-radius: 8px !important; min-height: 24px !important;
      }
      #phone-pad-chat .mp-chat-log::-webkit-scrollbar-thumb:hover, #phone-chat .mp-chat-log::-webkit-scrollbar-thumb:hover,
      #phone-pad-chat [class*="chat-log" i]::-webkit-scrollbar-thumb:hover, #phone-chat [class*="chat-log" i]::-webkit-scrollbar-thumb:hover,
      .mp-ios-faces-grid::-webkit-scrollbar-thumb:hover {
        background: ${accent} !important;
      }

      ${isGlass() ? `
        /* Glass background: frosted blur behind the outer panels, soft light
           outline and a gentle shadow. Inner parts are clear (set above). */
        #bottom-nav${guard}, #${PANEL_ID}, #phone-pad-chat${guard},
        ${['#top-hud .hud-card', '#player-hud-card .hud-card', '#currency-hud button', '#current-room-panel',
           '#mailbox-button', '#random-room-button', '#places-panel', '#settings-button'].map((sel) => `${sel}${guard}`).join(', ')},
        ${EMOJI_PICKERS.join(', ')}, html body #mp-perf-launcher#mp-perf-launcher, ${menuBackdrops} {
          /* Saturation kept low so the game behind isn't exaggerated. */
          -webkit-backdrop-filter: blur(16px) saturate(115%) !important;
          backdrop-filter: blur(16px) saturate(115%) !important;
          border-color: #000000 !important;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14) !important;
        }
        #phone-pad-chat.mp-chat${guard} { border-color: #000000 !important; }
        /* Top bar on Glass: a tighter shadow that stays inside the 8px gap
           between rows. On narrow screens the coin cards wrap under the level
           card, and their frosted blur picked up its longer shadow, which the
           GPU cut off in a hard line at the level card's right edge. */
        ${['#top-hud .hud-card', '#player-hud-card .hud-card', '#currency-hud button', '#current-room-panel',
           '#mailbox-button', '#random-room-button'].map((sel) => `${sel}${guard}`).join(', ')} {
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.14) !important;
        }
        /* Glass: the bottom-right menu buttons (NEW, Lock pad, Socials,
           Settings) get the same frosted glass as the other buttons. */
        html body #corner-tools #corner-tools-list > button {
          -webkit-backdrop-filter: blur(16px) saturate(115%) !important;
          backdrop-filter: blur(16px) saturate(115%) !important;
          border: 1px solid #000000 !important;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14) !important;
        }
        /* All UI text on Glass: white with a slight black glow. */
        ${['#bottom-nav', `#${PANEL_ID}`, '#top-hud .hud-card', '#player-hud-card .hud-card', '#currency-hud button',
           '#current-room-panel', '#mailbox-button', '#random-room-button', '#places-panel', '#settings-button',
           '#corner-tools', '#phone-pad-chat', ...EMOJI_PICKERS]
          .flatMap((sel) => [`html body ${sel}${guard}`, `html body ${sel}${guard} *:not([data-mp-pastel-name]):not([data-mp-w]):not([data-mp-w] *)`])
          .join(',\n        ')} {
          text-shadow: 0 0 3px rgba(0, 0, 0, 0.75) !important;
        }
        /* Pad chat log words on Glass: a very slightly stronger black glow. */
        html body #phone-pad-chat${guard} .mp-chat-log *:not([data-mp-pastel-name]):not([data-mp-w]):not([data-mp-w] *) {
          text-shadow: ${GLASS_LOG_TEXT_GLOW} !important;
        }
      ` : ''}
      /* Emoji section labels: charcoal on white, light gray on charcoal. */
      #phone-pad-chat .mp-ios-faces-grid > div.mp-emoji-section-label.mp-emoji-section-label${guard},
      .mp-ios-faces-grid > div.mp-emoji-section-label.mp-emoji-section-label {
        color: ${sectionLabelColor} !important; -webkit-text-fill-color: ${sectionLabelColor} !important; opacity: 1 !important;
      }
    `;
  };

  const writeStyleTag = () => {
    const nextCss = buildCss();
    const target = document.head || document.documentElement;
    if (!target) return;

    let style = document.getElementById(STYLE_ID);
    if (!style) {
      style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = nextCss;
      target.appendChild(style);
    } else if (style.textContent !== nextCss) {
      style.textContent = nextCss;
    }
    // Panels follow theme changes right away.
    refreshPanelSkins();
  };

  // Open native color controls directly from the rainbow-button user gesture.
  // showPicker() is preferred because synthetic click() on an off-screen,
  // transparent input is ignored by some browser builds.
  const positionColorInputAtButton = (input, anchorButton) => {
    if (!input || !anchorButton) return;
    const rect = anchorButton.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    // Use the live button rectangle on every pointer event. The hidden input
    // must be laid out at the trigger before the first native picker request.
    const anchoredStyles = {
      position: 'fixed', left: `${Math.round(rect.left)}px`, top: `${Math.round(rect.top)}px`,
      width: `${Math.max(18, Math.round(rect.width))}px`,
      height: `${Math.max(18, Math.round(rect.height))}px`,
      opacity: '0', visibility: 'visible', 'pointer-events': 'none',
      'z-index': '2147483647'
    };
    Object.entries(anchoredStyles).forEach(([property, value]) => {
      input.style.setProperty(property, value, 'important');
    });
  };

  const openNativeColorPicker = (input, anchorButton) => {
    if (!input) return;
    positionColorInputAtButton(input, anchorButton);
    // Force layout so Safari has the correct anchor on the very first click.
    void input.getBoundingClientRect();
    if (typeof input.showPicker === 'function') {
      try {
        input.showPicker();
        return;
      } catch (_) {
        // Fall back for browsers that expose showPicker but reject this input.
      }
    }
    input.click();
  };

  const selectBackgroundMode = (mode) => {
    if (mode !== 'charcoal' && mode !== 'light' && mode !== 'glass') return;
    themeState = { ...themeState, backgroundMode: mode };
    saveThemeState();
    applyStyle({ force: true });
  };

  const selectCustomBackgroundColor = (hex) => {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex || '')) return;
    themeState = { ...themeState, backgroundMode: 'custom', backgroundHex: hex.toUpperCase() };
    saveThemeState();
    applyStyle({ force: true });
  };

  const selectPresetAccent = (key) => {
    if (!ACCENT_PRESETS[key]) return;
    themeState = { ...themeState, mode: 'preset', presetKey: key };
    saveThemeState();
    applyStyle({ force: true });
  };

  // Custom colors you pick are saved (newest first, up to 12) and offered as
  // swatches inside the browser's own "choose a color" picker.
  const SAVED_COLORS_KEY = 'miplanet_theme_saved_colors_v1';
  const SAVED_COLORS_LIST_ID = 'mp-saved-custom-colors';
  const loadSavedCustomColors = () => {
    try {
      const list = JSON.parse(localStorage.getItem(SAVED_COLORS_KEY) || '[]');
      return Array.isArray(list) ? list.filter((hex) => /^#[0-9A-F]{6}$/.test(hex)).slice(0, 12) : [];
    } catch { return []; }
  };
  const syncSavedColorsList = (datalist) => {
    if (!datalist) return;
    const colors = loadSavedCustomColors();
    if (datalist.dataset.colors === colors.join(',')) return;
    datalist.dataset.colors = colors.join(',');
    datalist.replaceChildren(...colors.map((hex) => { const o = document.createElement('option'); o.value = hex.toLowerCase(); return o; }));
  };
  const saveCustomColor = (hex) => {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex || '')) return;
    const up = hex.toUpperCase();
    const colors = [up, ...loadSavedCustomColors().filter((c) => c !== up)].slice(0, 12);
    try { localStorage.setItem(SAVED_COLORS_KEY, JSON.stringify(colors)); } catch {}
    syncSavedColorsList(document.getElementById(SAVED_COLORS_LIST_ID));
  };

  const selectCustomWheelAccent = (hex) => {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex || '')) return;
    themeState = { ...themeState, mode: 'custom', customHex: hex.toUpperCase() };
    saveThemeState();
    applyStyle({ force: true });
  };

  window.setMiPlanetAccent = (keyOrHex) => {
    if (typeof keyOrHex === 'string' && /^#[0-9a-fA-F]{6}$/.test(keyOrHex.trim())) {
      selectCustomWheelAccent(keyOrHex.trim());
    } else if (ACCENT_PRESETS[keyOrHex]) {
      selectPresetAccent(keyOrHex);
    }
  };

  if (typeof GM_registerMenuCommand === 'function') {
    // Background can also be switched from the userscript manager's menu,
    // in case the Themes panel can't be opened.
    [['charcoal', 'Charcoal'], ['light', 'White'], ['glass', 'Glass']].forEach(([mode, label]) => {
      GM_registerMenuCommand(`Background: ${label}`, () => selectBackgroundMode(mode));
    });
    Object.entries(ACCENT_PRESETS).forEach(([key, preset]) => {
      GM_registerMenuCommand(`Theme Color: ${preset.label}`, () => selectPresetAccent(key));
    });
  }

  // Themes sizing lives in sizeThemeNavItem(), which runs inside every menu
  // layout pass. Kept as a wrapper so existing callers still work.
  const syncToggleButtonSize = (nav) => {
    if (!nav || isExcluded(nav)) return;
    sizeThemeNavItem(nav);
  };

  const positionPanelBesideButton = (toggleBtn, panel) => {
    if (!toggleBtn || !panel || !isPanelOpen || isHudTabHidden) return;
    const rect = toggleBtn.getBoundingClientRect();
    if (!rect || (rect.width === 0 && rect.height === 0)) return;

    setStylePropIfChanged(panel, 'display', 'flex');
    setStylePropIfChanged(panel, 'visibility', 'visible');
    setStylePropIfChanged(panel, 'opacity', '1');

    if (navPosition === 'bottom') {
      setStylePropIfChanged(panel, 'flex-direction', 'row');
      setStylePropIfChanged(panel, 'flex-wrap', 'nowrap');
      setStylePropIfChanged(panel, 'align-items', 'center');
      setStylePropIfChanged(panel, 'max-width', 'calc(100vw - 16px)');
      setStylePropIfChanged(panel, 'overflow-x', 'auto');
      setStylePropIfChanged(panel, 'overflow-y', 'hidden');
      const panelRect = panel.getBoundingClientRect();
      const panelW = Math.min(panelRect.width || 260, window.innerWidth - 16);
      const panelH = panelRect.height || 34;
      const left = Math.max(8, Math.min(window.innerWidth - panelW - 8, rect.left + rect.width / 2 - panelW / 2));
      const panelTop = Math.max(8, rect.top - panelH - 8);
      setStylePropIfChanged(panel, 'top', `${Math.round(panelTop)}px`);
      setStylePropIfChanged(panel, 'left', `${Math.round(left)}px`);
    } else {
      setStylePropIfChanged(panel, 'flex-direction', 'column');
      setStylePropIfChanged(panel, 'flex-wrap', 'nowrap');
      removeStylePropIfPresent(panel, 'max-width');
      setStylePropIfChanged(panel, 'overflow-x', 'visible');
      setStylePropIfChanged(panel, 'overflow-y', 'auto');
      setStylePropIfChanged(panel, 'max-height', 'calc(100vh - 16px)');
      const panelRect = panel.getBoundingClientRect();
      const panelW = panelRect.width || 34;
      const panelH = Math.min(panelRect.height || 260, window.innerHeight - 16);
      // When the main navigation is docked vertically on the left, align the
      // theme panel's bottom edge with the main navigation's bottom edge.
      // This keeps the two menus visually flush instead of centering the
      // theme panel around the theme button.
      const mainNav = document.getElementById('bottom-nav');
      const mainNavRect = mainNav ? mainNav.getBoundingClientRect() : null;
      const alignedTop = mainNavRect && mainNavRect.height > 0
        ? mainNavRect.bottom - panelH
        : rect.top + rect.height / 2 - panelH / 2;
      const clampedTop = Math.max(8, Math.min(window.innerHeight - panelH - 8, alignedTop));
      const rightCandidate = rect.right + 8;
      const leftCandidate = rect.left - panelW - 8;
      const finalLeft = rightCandidate + panelW <= window.innerWidth - 8
        ? rightCandidate
        : Math.max(8, leftCandidate);
      setStylePropIfChanged(panel, 'top', `${Math.round(clampedTop)}px`);
      setStylePropIfChanged(panel, 'left', `${Math.round(finalLeft)}px`);
    }
    setStylePropIfChanged(panel, 'bottom', 'auto');
    setStylePropIfChanged(panel, 'right', 'auto');
    setStylePropIfChanged(panel, 'transform', 'none');
  };

  const syncPanelState = (item) => {
    const root = item || document.getElementById(NAV_ITEM_ID);
    const panel = document.getElementById(PANEL_ID);
    const toggleBtn = (root && root.querySelector(`#${TOGGLE_ID}`)) || document.getElementById(TOGGLE_ID);

    if (root) setStylePropIfChanged(root, 'display', isHudTabHidden ? 'none' : 'inline-flex');
    const shouldShow = Boolean(isPanelOpen && !isHudTabHidden);

    if (panel) {
      if (shouldShow) {
        setStylePropIfChanged(panel, 'display', 'flex');
        setStylePropIfChanged(panel, 'visibility', 'visible');
        setStylePropIfChanged(panel, 'opacity', '1');
        setStylePropIfChanged(panel, 'pointer-events', 'auto');
        positionPanelBesideButton(toggleBtn, panel);
      } else {
        setStylePropIfChanged(panel, 'display', 'none');
      }
    }

    if (toggleBtn && toggleBtn.getAttribute('aria-expanded') !== (shouldShow ? 'true' : 'false')) {
      toggleBtn.setAttribute('aria-expanded', shouldShow ? 'true' : 'false');
    }

    const hostScope = panel || root;
    if (hostScope) {
      hostScope.querySelectorAll('.mp-surface-choice').forEach((btn) => {
        const active = btn.dataset.surfaceMode === (themeState.backgroundMode || 'charcoal');
        btn.style.outline = active ? '2px solid #6AA8E8' : 'none';
        btn.style.outlineOffset = active ? '1px' : '0';
        btn.style.border = active ? '2px solid #FFFFFF' : '2px solid #000000';
      });
      hostScope.querySelectorAll('.mp-swatch-btn').forEach((btn) => {
        const key = btn.dataset.accentKey;
        const preset = ACCENT_PRESETS[key];
        if (preset) {
          setStylePropIfChanged(btn, 'background', preset.swatch || preset.accent);
          setStylePropIfChanged(btn, 'background-color', preset.accent);
          setStylePropIfChanged(btn, 'background-image', preset.swatch ? preset.swatch : 'none');
        }
        const activeStr = themeState.mode === 'preset' && key === themeState.presetKey ? 'true' : 'false';
        if (btn.dataset.active !== activeStr) btn.dataset.active = activeStr;
      });

      const backgroundWheel = hostScope.querySelector(`#${BACKGROUND_WHEEL_ID}`);
      const backgroundRainbow = hostScope.querySelector(`#${BACKGROUND_RAINBOW_BTN_ID}`);
      if (backgroundWheel && backgroundRainbow) {
        const active = themeState.backgroundMode === 'custom';
        backgroundRainbow.dataset.active = active ? 'true' : 'false';
        if (backgroundWheel.value !== themeState.backgroundHex) backgroundWheel.value = themeState.backgroundHex || '#EFECE4';
      }
      const wheelInput = hostScope.querySelector(`#${COLOR_WHEEL_ID}`);
      const accentRainbow = hostScope.querySelector(`#${ACCENT_RAINBOW_BTN_ID}`);
      if (wheelInput && accentRainbow) {
        const wheelActive = themeState.mode === 'custom' ? 'true' : 'false';
        accentRainbow.dataset.active = wheelActive;
        if (wheelInput.value !== themeState.customHex) wheelInput.value = themeState.customHex;
      }
    }
  };

  // ================= AUTHOR CREDIT BANNER =================

  const MP_AUTHOR_BANNER_TEXT = '🇺🇸 Made by PrøxyLAB';

  // shownFlag: each menu (theme panel, emoji menu) shows the banner once per login.
  function showMPAuthorBanner(menuElement, shownFlag = '__MP_AUTHOR_BANNER_SHOWN__') {
    if (!menuElement || document.getElementById('mp-author-credit-banner')) return;
    if (window[shownFlag]) return;
    window[shownFlag] = true;

    const banner = document.createElement('div');
    banner.id = 'mp-author-credit-banner';
    banner.textContent = MP_AUTHOR_BANNER_TEXT;

    // Completely independent floating banner: never add it to the theme panel
    // or any nav/menu wrapper, so it cannot affect the color-picker dimensions.
    Object.assign(banner.style, {
      all: 'initial',
      display: 'block',
      position: 'fixed',
      width: 'max-content',
      maxWidth: 'calc(100vw - 12px)',
      boxSizing: 'border-box',
      whiteSpace: 'nowrap',
      margin: '0',
      padding: '4px 10px',
      color: '#FFFFFF',
      background: '#242424',
      border: '1px solid #555555',
      borderRadius: '6px',
      fontFamily: 'Arial, sans-serif',
      fontSize: '11px',
      fontWeight: '700',
      textAlign: 'center',
      opacity: '0',
      transform: 'translateY(-5px)',
      transition: 'opacity 250ms ease, transform 250ms ease',
      zIndex: '2147483647',
      pointerEvents: 'none'
    });

    // Append to the document root as its own fixed overlay, not inside the menu.
    (document.documentElement || document.body).appendChild(banner);
    requestAnimationFrame(() => {
      const rect = menuElement.getBoundingClientRect();
      const bannerRect = banner.getBoundingClientRect();
      const left = Math.max(6, Math.min(window.innerWidth - bannerRect.width - 6,
        rect.left + (rect.width - bannerRect.width) / 2));
      banner.style.left = `${left}px`;
      const aboveTop = rect.top - bannerRect.height - 3;
      banner.style.top = `${Math.max(6, aboveTop)}px`;
      banner.style.opacity = '1';
      banner.style.transform = 'translateY(0)';
    });

    setTimeout(() => {
      banner.style.opacity = '0';
      banner.style.transform = 'translateY(-5px)';
      setTimeout(() => banner.remove(), 300);
    }, 2000);
  }

  // =====================================================

  const setThemePanelOpen = (nextOpen) => {
    isPanelOpen = Boolean(nextOpen);
    // 6.1: no PrøxyLAB banner on the Themes panel (it stays everywhere else).
    const nav = document.getElementById('bottom-nav');
    const item = document.getElementById(NAV_ITEM_ID);
    const toggleBtn = document.getElementById(TOGGLE_ID);

    if (nav && toggleBtn && !isExcluded(nav) && !isExcluded(toggleBtn)) {
      syncToggleButtonSize(nav);
    }
    syncPanelState(item);
    writeStyleTag();
  };

  const buildNavThemeItem = () => {
    const item = document.createElement('div');
    item.id = NAV_ITEM_ID;

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.id = TOGGLE_ID;
    toggleBtn.title = 'Themes';
    toggleBtn.setAttribute('aria-label', 'Themes');
    toggleBtn.setAttribute('aria-expanded', isPanelOpen ? 'true' : 'false');

    const emojiSpan = document.createElement('span');
    emojiSpan.className = 'mp-theme-emoji';
    emojiSpan.setAttribute('aria-hidden', 'true');
    emojiSpan.textContent = '🎨';
    // No shadow on the Themes icon. Inline so neither the game's nav styles
    // nor the Glass text glow can add one back.
    ['text-shadow', 'filter', 'box-shadow', '-webkit-filter'].forEach((prop) => {
      emojiSpan.style.setProperty(prop, 'none', 'important');
    });

    const labelSpan = document.createElement('span');
    labelSpan.className = 'mp-theme-label';
    labelSpan.textContent = 'Themes';

    toggleBtn.appendChild(emojiSpan);
    toggleBtn.appendChild(labelSpan);

    const panel = document.getElementById(PANEL_ID) || document.createElement('div');
    panel.id = PANEL_ID;
    panel.replaceChildren();

    toggleBtn.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      e.stopImmediatePropagation();
    }, true);
    toggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      setThemePanelOpen(!isPanelOpen);
    }, true);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.id = CLOSE_BTN_ID;
    closeBtn.title = 'Close';
    closeBtn.setAttribute('aria-label', 'Close theme picker');
    closeBtn.textContent = '✕';
    closeBtn.addEventListener('pointerdown', (e) => e.stopPropagation(), true);
    closeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      setThemePanelOpen(false);
    }, true);
    panel.appendChild(closeBtn);

    // Background choices use the same compact square-swatch treatment as
    // the accent colors, stacked vertically at the top of the picker.
    [
      { key: 'charcoal', label: 'Charcoal', color: '#242424' },
      { key: 'light', label: 'White', color: '#EFECE4' },
      { key: 'glass', label: 'Glass', color: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(205,225,245,0.75) 55%, rgba(150,180,215,0.8) 100%)' }
    ].forEach((choice) => {
      const surfaceBtn = document.createElement('button');
      surfaceBtn.type = 'button';
      surfaceBtn.className = 'mp-swatch-btn mp-surface-choice';
      surfaceBtn.dataset.surfaceMode = choice.key;
      surfaceBtn.title = choice.label;
      surfaceBtn.setAttribute('aria-label', `Set background to ${choice.label}`);
      surfaceBtn.style.setProperty('background', choice.color, 'important');
      surfaceBtn.style.setProperty('background-color', choice.color, 'important');
      surfaceBtn.addEventListener('pointerdown', (e) => e.stopPropagation(), true);
      surfaceBtn.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
        selectBackgroundMode(choice.key);
      }, true);
      panel.appendChild(surfaceBtn);
    });
    // (Custom background color removed: charcoal or white only.)

    const surfaceDivider = document.createElement('div');
    surfaceDivider.className = 'mp-surface-divider';
    surfaceDivider.style.cssText = 'width:100%;height:1px;min-height:1px;margin:2px 0 3px;background:#777;opacity:.8;flex:0 0 1px;';
    panel.appendChild(surfaceDivider);

    Object.entries(ACCENT_PRESETS).forEach(([key, preset]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mp-swatch-btn';
      btn.dataset.accentKey = key;
      btn.title = preset.label;
      btn.setAttribute('aria-label', `Set theme color to ${preset.label}`);
      btn.style.setProperty('background', preset.swatch || preset.accent, 'important');
      btn.style.setProperty('background-color', preset.accent, 'important');
      btn.style.setProperty('background-image', preset.swatch ? preset.swatch : 'none', 'important');
      btn.addEventListener('pointerdown', (e) => e.stopPropagation(), true);
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        selectPresetAccent(key);
      }, true);
      panel.appendChild(btn);
    });

    const wheelInput = document.createElement('input');
    wheelInput.type = 'color';
    wheelInput.id = COLOR_WHEEL_ID;
    wheelInput.title = 'Custom color';
    wheelInput.setAttribute('aria-label', 'Pick custom color from color wheel');
    wheelInput.value = themeState.customHex;
    wheelInput.className = 'mp-color-input-hidden';
    const onWheel = (e) => {
      e.stopPropagation();
      e.stopImmediatePropagation();
      selectCustomWheelAccent(e.target.value);
      // Save the color once you finish choosing it.
      if (e.type === 'change') saveCustomColor(e.target.value);
    };
    wheelInput.addEventListener('input', onWheel, true);
    wheelInput.addEventListener('change', onWheel, true);
    wheelInput.addEventListener('click', (e) => e.stopPropagation(), true);
    // Saved colors show as swatches in the picker.
    const savedColorsList = document.getElementById(SAVED_COLORS_LIST_ID) || document.createElement('datalist');
    savedColorsList.id = SAVED_COLORS_LIST_ID;
    syncSavedColorsList(savedColorsList);
    wheelInput.setAttribute('list', SAVED_COLORS_LIST_ID);
    const accentRainbowBtn = document.createElement('button');
    accentRainbowBtn.type = 'button';
    accentRainbowBtn.id = ACCENT_RAINBOW_BTN_ID;
    accentRainbowBtn.title = 'Custom accent color';
    accentRainbowBtn.setAttribute('aria-label', 'Choose a custom accent color');
    accentRainbowBtn.addEventListener('pointerdown', (e) => { positionColorInputAtButton(wheelInput, accentRainbowBtn); e.stopPropagation(); }, true);
    accentRainbowBtn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); openNativeColorPicker(wheelInput, accentRainbowBtn); }, true);
    panel.appendChild(accentRainbowBtn);
    panel.appendChild(wheelInput);
    panel.appendChild(savedColorsList);

    item.appendChild(toggleBtn);
    if (document.body && panel.parentElement !== document.body) {
      document.body.appendChild(panel);
    } else if (!document.body && panel.parentElement !== item) {
      item.appendChild(panel);
    }

    syncPanelState(item);
    return item;
  };

  const ensureNavThemeItem = (opts = {}) => {
    const nav = document.getElementById('bottom-nav');
    const existing = document.getElementById(NAV_ITEM_ID);
    const existingPanel = document.getElementById(PANEL_ID);

    if (!nav || isExcluded(nav)) {
      if (existing) existing.remove();
      if (existingPanel && !isPanelOpen) existingPanel.remove();
      return;
    }

    const item = existing || buildNavThemeItem();
    if (item.parentElement !== nav) nav.appendChild(item);
    ensureNavPositionControls();
    applyNavPosition(nav, opts);

    const panel = document.getElementById(PANEL_ID);
    if (panel && document.body && panel.parentElement !== document.body) {
      document.body.appendChild(panel);
    }

    const toggleBtn = item.querySelector(`#${TOGGLE_ID}`);
    syncToggleButtonSize(nav);
    // Themes button sizing can change the menu's size, so place the menu and
    // arrow last.
    finalizeNavLayout(nav);
    watchNavSize(nav);
    syncPanelState(item);
  };

  const syncPadLockButton = () => {
    // Only the actual lock button glows. Other elements whose id merely contains
    // "pad-lock" (such as the locked-pad notice) are left alone.
    const lockTargets = Array.from(document.querySelectorAll('#pad-lock-button, button[id*="pad-lock" i], [role="button"][id*="pad-lock" i]'))
      .filter((el) => el instanceof HTMLElement && !el.closest('[data-mp-locked-notice]') && !el.closest('[id*="follow" i], [class*="follow" i], [id*="player-preview" i], [class*="player-preview" i], [id*="profile-preview" i], [class*="profile-preview" i]'));
    if (!lockTargets.length) return;

    const fixSpelling = (text) => {
      if (!text) return text;
      return text
        .replace(/\bunlcok\b/gi, (m) => (m[0] === m[0].toUpperCase() ? 'Unlock' : 'unlock'))
        .replace(/\bunlokc\b/gi, (m) => (m[0] === m[0].toUpperCase() ? 'Unlock' : 'unlock'))
        .replace(/\bunlocak\b/gi, (m) => (m[0] === m[0].toUpperCase() ? 'Unlock' : 'unlock'))
        .replace(/\blocak\b/gi, (m) => (m[0] === m[0].toUpperCase() ? 'Lock' : 'lock'))
        .replace(/\bloack\b/gi, (m) => (m[0] === m[0].toUpperCase() ? 'Lock' : 'lock'))
        .replace(/\blokc\b/gi, (m) => (m[0] === m[0].toUpperCase() ? 'Lock' : 'lock'));
    };

    lockTargets.forEach((btn) => {
      const walker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const fixed = fixSpelling(node.textContent || '');
        if (fixed !== node.textContent) node.textContent = fixed;
      }

      ['aria-label', 'title'].forEach((attr) => {
        const val = btn.getAttribute(attr);
        if (val) {
          const fixedAttr = fixSpelling(val);
          if (fixedAttr !== val) btn.setAttribute(attr, fixedAttr);
        }
      });

      const lockTextColor = getSurfaceTextColor();
      setStylePropIfChanged(btn, 'color', lockTextColor);
      setStylePropIfChanged(btn, '-webkit-text-fill-color', lockTextColor);
      btn.querySelectorAll('*').forEach((child) => {
        if (!(child instanceof HTMLElement)) return;
        setStylePropIfChanged(child, 'color', lockTextColor);
        setStylePropIfChanged(child, '-webkit-text-fill-color', lockTextColor);
        setStylePropIfChanged(child, 'background-image', 'none');
      });

      const combined = `${btn.textContent || ''} ${btn.getAttribute('aria-label') || ''} ${btn.getAttribute('title') || ''} ${btn.className || ''}`.toLowerCase();
      const lockIcon = Array.from(btn.querySelectorAll('img')).some((img) =>
        /(?:^|\/)pad-lock\.svg(?:[?#]|$)/i.test(img.getAttribute('src') || '')
      );
      const unlockIcon = Array.from(btn.querySelectorAll('img')).some((img) =>
        /(?:^|\/)pad-unlock\.svg(?:[?#]|$)/i.test(img.getAttribute('src') || '')
      );
      const hasKnownLockIcon = lockIcon || unlockIcon;
      const isLocked = hasKnownLockIcon ? lockIcon : (
        btn.dataset.locked === 'true' ||
        btn.getAttribute('aria-pressed') === 'true' ||
        btn.classList.contains('locked') ||
        btn.classList.contains('is-locked') ||
        Boolean(document.body && (document.body.dataset.roomLocked === 'true' || document.body.classList.contains('room-locked'))) ||
        /\broom\s+is\s+locked\b|\blocked\b/.test(combined.replace(/\bunlocked\b/g, ''))
      );

      if (btn.classList.contains('mp-room-locked') !== Boolean(isLocked)) {
        btn.classList.toggle('mp-room-locked', Boolean(isLocked));
      }

      setStylePropIfChanged(btn, 'border', isLocked ? '2px solid #E04848' : '1.5px solid #000000');
      setStylePropIfChanged(btn, 'outline', isLocked ? '2px solid #E04848' : 'none');
      setStylePropIfChanged(btn, 'outline-offset', '0');
      setStylePropIfChanged(
        btn,
        'box-shadow',
        isLocked
          ? 'inset 0 0 5px rgba(224, 72, 72, 0.95), inset 0 0 12px rgba(224, 72, 72, 0.55), 0 0 2px rgba(224, 72, 72, 0.18)'
          : 'none'
      );
      setStylePropIfChanged(
        btn,
        'animation',
        isLocked ? 'mpPadLockPulse 3.2s ease-in-out infinite' : 'none'
      );
    });
  };

  const pinXpBarOrange = () => {
    document.querySelectorAll('#hud-xp-fill').forEach((el) => {
      if (!(el instanceof HTMLElement) || isExcluded(el)) return;
      setStylePropIfChanged(el, 'background', '#F07818');
      setStylePropIfChanged(el, 'background-color', '#F07818');
      setStylePropIfChanged(el, 'background-image', 'none');
    });
  };



  const EMOJI_KEYWORDS = {
    '😀': 'grinning face smile happy',
    '😃': 'grinning face big eyes smile happy',
    '😄': 'grinning face smiling eyes happy laugh',
    '😁': 'beaming face grinning eyes smile',
    '😆': 'grinning squinting face laugh lol haha',
    '😅': 'grinning face sweat nervous laugh',
    '🤣': 'rolling on floor laughing rofl lol',
    '😂': 'face with tears of joy laugh crying lol',
    '🙂': 'slightly smiling face smile',
    '🙃': 'upside down face silly',
    '😉': 'winking face wink',
    '😊': 'smiling face smiling eyes blush happy',
    '😇': 'smiling face with halo angel innocent',
    '🥰': 'smiling face with hearts love crush adore',
    '😍': 'smiling face with heart eyes love crush',
    '🤩': 'star struck excited eyes',
    '😘': 'face blowing a kiss love kiss',
    '😗': 'kissing face kiss',
    '☺️': 'smiling face warm blush',
    '😚': 'kissing face closed eyes',
    '😙': 'kissing face smiling eyes',
    '🥲': 'smiling face with tear bittersweet',
    '😋': 'face savoring food yummy delicious tongue',
    '😛': 'face with tongue playful',
    '😜': 'winking face with tongue crazy playful',
    '🤪': 'zany face goofy wild crazy',
    '😝': 'squinting face with tongue playful',
    '🤑': 'money mouth face rich dollar cash',
    '🤗': 'smiling face with open hands hug',
    '🤭': 'face with hand over mouth oops giggle',
    '🫢': 'face with open eyes and hand over mouth gasp',
    '🫣': 'face with peeking eye peek shy',
    '🤫': 'shushing face quiet secret shh',
    '🤔': 'thinking face hmm think',
    '🫡': 'saluting face salute respect',
    '🤐': 'zipper mouth face quiet secret',
    '🤨': 'face with raised eyebrow suspicious skeptical',
    '😐': 'neutral face meh straight',
    '😑': 'expressionless face blank',
    '😶': 'face without mouth silent mute',
    '🫥': 'dotted line face invisible hidden',
    '😏': 'smirking face smirk smug',
    '😒': 'unamused face annoyed side eye',
    '🙄': 'face with rolling eyes eye roll whatever',
    '😬': 'grimacing face awkward yikes cringe',
    '😮‍💨': 'face exhaling sigh relief',
    '🤥': 'lying face lie pinocchio',
    '😌': 'relieved face calm peaceful',
    '😔': 'pensive face sad down',
    '😪': 'sleepy face tired',
    '🤤': 'drooling face hungry drool',
    '😴': 'sleeping face zzz tired',
    '😷': 'face with medical mask sick',
    '🤒': 'face with thermometer sick fever',
    '🤕': 'face with head bandage hurt injured',
    '🤢': 'nauseated face sick green',
    '🤮': 'face vomiting puke throw up',
    '🤧': 'sneezing face sick ache',
    '🥵': 'hot face sweating heat',
    '🥶': 'cold face freezing ice',
    '🥴': 'woozy face dizzy drunk',
    '😵': 'face with crossed out eyes dizzy knocked out',
    '😵‍💫': 'face with spiral eyes dizzy confused',
    '🤯': 'exploding head mind blown shocked',
    '🤠': 'cowboy hat face western',
    '🥳': 'partying face party birthday celebration',
    '🥸': 'disguised face glasses nose',
    '😎': 'smiling face with sunglasses cool',
    '🤓': 'nerd face glasses geek',
    '🧐': 'face with monocle inspect classy',
    '😕': 'confused face puzzled',
    '🫤': 'face with diagonal mouth unsure meh',
    '😟': 'worried face concerned',
    '🙁': 'slightly frowning face sad',
    '☹️': 'frowning face sad',
    '😮': 'face with open mouth surprised gasp',
    '😯': 'hushed face surprised',
    '😲': 'astonished face shocked amazed',
    '😳': 'flushed face embarrassed shy',
    '🥺': 'pleading face puppy eyes please beg',
    '🥹': 'face holding back tears emotional touched',
    '😦': 'frowning face with open mouth',
    '😧': 'anguished face distressed',
    '😨': 'fearful face scared fear',
    '😰': 'anxious face with sweat nervous',
    '😥': 'sad but relieved face sweat',
    '😢': 'crying face tear sad',
    '😭': 'loudly crying face sobbing bawling sad',
    '😱': 'face screaming in fear scream scared horror',
    '😖': 'confounded face frustrated',
    '😣': 'persevering face struggling',
    '😞': 'disappointed face sad',
    '😓': 'downcast face with sweat tired',
    '😩': 'weary face exhausted tired',
    '😫': 'tired face exhausted',
    '🥱': 'yawning face sleepy bored',
    '😤': 'face with steam from nose mad hmph',
    '😡': 'enraged face angry mad red',
    '😠': 'angry face mad',
    '🤬': 'face with symbols on mouth swearing angry curse',
    '😈': 'smiling face with horns devil evil purple',
    '👿': 'angry face with horns devil evil demon',
    '💀': 'skull dead skeleton death',
    '☠️': 'skull and crossbones danger poison death',
    '💩': 'pile of poo poop',
    '🤡': 'clown face circus',
    '👹': 'ogre monster mask red',
    '👺': 'goblin monster mask tengu',
    '👻': 'ghost spooky halloween boo',
    '👽': 'alien ufo extraterrestrial space',
    '👾': 'alien monster space invader arcade game',
    '🤖': 'robot face bot machine',
    '❤️': 'red heart love',
    '🧡': 'orange heart love',
    '💛': 'yellow heart love',
    '💚': 'green heart love',
    '💙': 'blue heart love',
    '💜': 'purple heart love',
    '🖤': 'black heart dark love',
    '🤍': 'white heart love',
    '🤎': 'brown heart love',
    '💔': 'broken heart heartbreak sad',
    '❤️‍🔥': 'heart on fire passion love',
    '💕': 'two hearts love',
    '💖': 'sparkling heart love',
    '💗': 'growing heart love',
    '💘': 'heart with arrow cupid love',
    '👍': 'thumbs up yes good like ok',
    '👎': 'thumbs down no bad dislike',
    '👏': 'clapping hands clap bravo',
    '🙌': 'raising hands celebration hooray',
    '🙏': 'folded hands please thanks pray',
    '🤝': 'handshake deal agreement',
    '✌️': 'victory hand peace sign',
    '🤞': 'crossed fingers luck wish',
    '🤟': 'love you gesture rock',
    '🤘': 'sign of the horns metal rock',
    '👌': 'ok hand okay nice',
    '🤌': 'pinched fingers italian chef kiss',
    '👈': 'backhand index pointing left',
    '👉': 'backhand index pointing right',
    '👆': 'backhand index pointing up',
    '👇': 'backhand index pointing down',
    '☝️': 'index pointing up',
    '✋': 'raised hand stop high five',
    '🖐️': 'hand with fingers splayed',
    '👋': 'waving hand hello bye wave',
    '🤙': 'call me hand shaka hang loose',
    '💪': 'flexed biceps strong muscle workout',
    '🔥': 'fire flame lit hot',
    '⭐': 'star',
    '🌟': 'glowing star sparkle',
    '✨': 'sparkles shine glitter magic',
    '⚡': 'high voltage zap lightning bolt electric',
    '💥': 'collision boom explosion bang',
    '💦': 'sweat droplets splash water',
    '💧': 'droplet tear water',
    '🌈': 'rainbow pride color',
    '☀️': 'sun sunny bright',
    '🌙': 'crescent moon night',
    '🐶': 'dog face puppy',
    '🐱': 'cat face kitten',
    '🐭': 'mouse face',
    '🐹': 'hamster face',
    '🐰': 'rabbit face bunny',
    '🦊': 'fox face',
    '🐻': 'bear face',
    '🐼': 'panda bear',
    '🐨': 'koala',
    '🐯': 'tiger face',
    '🦁': 'lion face',
    '🐮': 'cow face',
    '🐷': 'pig face',
    '🐸': 'frog face',
    '🐵': 'monkey face',
    '🐔': 'chicken',
    '🐧': 'penguin',
    '🐦': 'bird',
    '🦅': 'eagle',
    '🦉': 'owl',
    '🦇': 'bat',
    '🐺': 'wolf',
    '🐴': 'horse face',
    '🦄': 'unicorn face',
    '🐝': 'honeybee bee',
    '🦋': 'butterfly',
    '🐍': 'snake',
    '🦖': 't rex dinosaur',
    '🐙': 'octopus',
    '🦈': 'shark',
    '🍕': 'pizza slice food',
    '🍔': 'hamburger burger food',
    '🍟': 'french fries food',
    '🌭': 'hot dog food',
    '🌮': 'taco food',
    '🌯': 'burrito food',
    '🍗': 'poultry leg chicken',
    '🍖': 'meat on bone',
    '🍣': 'sushi food',
    '🍜': 'steaming bowl ramen noodles',
    '🍩': 'doughnut donut sweet',
    '🍪': 'cookie sweet',
    '🎂': 'birthday cake dessert',
    '🍦': 'soft ice cream dessert',
    '☕': 'hot beverage coffee tea',
    '🍺': 'beer mug drink',
    '🍻': 'clinking beer mugs cheers',
    '🥤': 'cup with straw drink',
    '🎉': 'party popper celebration tada',
    '🎊': 'confetti ball party',
    '🎈': 'balloon party',
    '🎁': 'wrapped present gift birthday',
    '🏆': 'trophy winner award',
    '🥇': 'first place medal gold',
    '🎮': 'video game controller gaming',
    '🎲': 'game die dice',
    '🎵': 'musical note music',
    '🎶': 'musical notes music',
    '🎤': 'microphone singing',
    '🎧': 'headphone music',
    '📱': 'mobile phone smartphone',
    '💻': 'laptop computer',
    '📷': 'camera photo',
    '🔑': 'key lock',
    '🔒': 'locked lock security',
    '🔓': 'unlocked lock open',
    '💣': 'bomb',
    '🔫': 'water pistol gun',
    '⚔️': 'crossed swords battle',
    '🛡️': 'shield guard',
    '🚀': 'rocket space launch',
    '🚗': 'automobile car',
    '✈️': 'airplane flight travel',
    '⚓': 'anchor boat ship marine'
  };

  // ---- Emoji catalog -----------------------------------------------------------
  // The official Unicode emoji list (emojibase 16, emoji up to version 15.1),
  // with each emoji's name and search keywords. It replaces the old code-point
  // ranges, which produced empty boxes, non-emoji symbols and 676 letter pairs
  // like 🇦🇵 that are not real flags.
  // Line format: group <TAB> emoji <TAB> name <TAB> extra keywords
  const EMOJI_DATA = "p\t😀\tgrinning face\tcheerful cheery grin happy laugh nice smile smiling teeth\np\t😃\tgrinning face with big eyes\tawesome grin happy mouth open smile smiling teeth yay smiley\np\t😄\tgrinning face with smiling eyes\teye grin happy laugh lol mouth open smile\np\t😁\tbeaming face with smiling eyes\teye grin grinning happy nice smile teeth\np\t😆\tgrinning squinting face\tclosed eyes haha hahaha happy laugh lol mouth open rofl smile smiling laughing satisfied\np\t😅\tgrinning face with sweat\tcold dejected excited mouth nervous open smile smiling stress stressed\np\t🤣\trolling on the floor laughing\tcrying face funny haha happy hehe hilarious joy laugh lmao lol rofl roflmao tear\np\t😂\tface with tears of joy\tcrying feels funny haha happy hehe hilarious laugh lmao lol rofl roflmao tear\np\t🙂\tslightly smiling face\thappy smile\np\t🙃\tupside down face\thehe smile\np\t🫠\tmelting face\tdisappear dissolve embarrassed haha heat hot liquid lol melt sarcasm sarcastic\np\t😉\twinking face\tflirt heartbreaker sexy slide tease wink winks\np\t😊\tsmiling face with smiling eyes\tblush eye glad satisfied smile\np\t😇\tsmiling face with halo\tangel angelic angels blessed fairy fairytale fantasy happy innocent peaceful smile spirit tale\np\t🥰\tsmiling face with hearts\t3 adore crush heart ily love romance smile you three\np\t😍\tsmiling face with heart eyes\t143 bae eye feels hearts ily kisses love romance romantic smile xoxo\np\t🤩\tstar struck\texcited eyes face grinning smile starry eyed wow\np\t😘\tface blowing a kiss\tadorbs bae flirt heart ily love lover miss muah romantic smooch xoxo you kissing\np\t😗\tkissing face\t143 date dating flirt ily kiss love smooch smooches xoxo you\np\t☺️\tsmiling face\thappy outlined relaxed smile\np\t😚\tkissing face with closed eyes\t143 bae blush date dating eye flirt ily kisses smooches xoxo\np\t😙\tkissing face with smiling eyes\t143 closed date dating eye flirt ily kiss kisses love night smile\np\t🥲\tsmiling face with tear\tglad grateful happy joy pain proud relieved smile smiley touched\np\t😋\tface savoring food\tdelicious eat full hungry savor smile smiling tasty um yum yummy\np\t😛\tface with tongue\tawesome cool nice party stuck out sweet\np\t😜\twinking face with tongue\tcrazy epic eye funny joke loopy nutty party stuck out wacky weirdo wink yolo\np\t🤪\tzany face\tcrazy eye eyes goofy large small\np\t😝\tsquinting face with tongue\tclosed eye eyes gross horrible omg stuck out taste whatever yolo\np\t🤑\tmoney mouth face\tpaid\np\t🤗\tsmiling face with open hands\thug hugging hugs\np\t🤭\tface with hand over mouth\tgiggle giggling oops realization secret shock sudden surprise whoops\np\t🫢\tface with open eyes and hand over mouth\tamazement awe disbelief embarrass gasp omg quiet scared shock surprise\np\t🫣\tface with peeking eye\tcaptivated embarrass hide hiding peek peep scared shy stare\np\t🤫\tshushing face\tquiet shh shush\np\t🤔\tthinking face\tchin consider hmm ponder pondering wondering\np\t🫡\tsaluting face\tgood luck ma am ok respect salute sir troops yes\np\t🤐\tzipper mouth face\tkeep quiet secret shut zip\np\t🤨\tface with raised eyebrow\tdisapproval disbelief distrust emoji hmm mild skeptic skeptical skepticism surprise what\np\t😐️\tneutral face\tawkward blank deadpan expressionless fine jealous meh oh shade straight unamused unhappy unimpressed whatever\np\t😑\texpressionless face\tawkward dead fine inexpressive jealous meh not oh omg straight uh unhappy unimpressed whatever\np\t😶\tface without mouth\tawkward blank expressionless mouthless mute quiet secret silence silent speechless no\np\t🫥\tdotted line face\tdepressed disappear hidden hide introvert invisible meh whatever wtv\np\t😶‍🌫️\tface in clouds\tabsentminded fog head\np\t😏\tsmirking face\tboss dapper flirt homie kidding leer shade slick sly smirk smug snicker suave suspicious swag\np\t😒\tunamused face\tbored fine jealous jel jelly pissed smh ugh uhh unhappy weird whatever\np\t🙄\tface with rolling eyes\teyeroll shade ugh whatever roll\np\t😬\tgrimacing face\tawk awkward dentist grimace grinning smile smiling\np\t😮‍💨\tface exhaling\tblow blowing exhale exhausted gasp groan relief sigh smiley smoke whisper whistle\np\t🤥\tlying face\tliar lie pinocchio\np\t🫨\tshaking face\tcrazy daze earthquake omg panic shock surprise vibrate whoa wow\np\t🙂‍↔️\thead shaking horizontally\tno shake\np\t🙂‍↕️\thead shaking vertically\tnod yes\np\t😌\trelieved face\tcalm peace relief zen\np\t😔\tpensive face\tawful bored dejected died disappointed losing lost sad sucks\np\t😪\tsleepy face\tcrying good night sad sleep sleeping tired\np\t🤤\tdrooling face\t\np\t😴\tsleeping face\tbed bedtime good goodnight nap night sleep tired whatever yawn zzz\np\t😷\tface with medical mask\tcold dentist dermatologist doctor dr germs medicine sick\np\t🤒\tface with thermometer\till sick\np\t🤕\tface with head bandage\thurt injury ouch\np\t🤢\tnauseated face\tgross nasty sick vomit\np\t🤮\tface vomiting\tbarf ew gross puke sick spew throw up vomit\np\t🤧\tsneezing face\tfever flu gesundheit sick sneeze\np\t🥵\thot face\tdying feverish heat panting red faced stroke sweating tongue\np\t🥶\tcold face\tblue faced freezing frostbite icicles subzero teeth\np\t🥴\twoozy face\tdizzy drunk eyes intoxicated mouth tipsy uneven wavy\np\t😵\tface with crossed out eyes\tdead dizzy feels knocked sick tired\np\t😵‍💫\tface with spiral eyes\tconfused dizzy hypnotized omg smiley trouble whoa woah woozy\np\t🤯\texploding head\tblown explode mind mindblown no shocked way\np\t🤠\tcowboy hat face\tcowgirl\np\t🥳\tpartying face\tbday birthday celebrate celebration excited happy hat hooray horn party\np\t🥸\tdisguised face\tdisguise eyebrow glasses incognito moustache mustache nose person spy tache tash\np\t😎\tsmiling face with sunglasses\tawesome beach bright bro chilling cool rad relaxed shades slay smile style swag win\np\t🤓\tnerd face\tbrainy clever expert geek gifted glasses intelligent smart\np\t🧐\tface with monocle\tclassy fancy rich stuffy wealthy\np\t😕\tconfused face\tbefuddled confusing dunno frown hm meh not sad sorry sure\np\t🫤\tface with diagonal mouth\tconfused confusion disappointed doubt doubtful frustrated frustration meh skeptical unsure whatever wtv\np\t😟\tworried face\tanxious butterflies nerves nervous sad stress stressed surprised worry\np\t🙁\tslightly frowning face\tfrown sad\np\t☹️\tfrowning face\tfrown sad\np\t😮\tface with open mouth\tbelieve forgot omg shocked surprised sympathy unbelievable unreal whoa wow you\np\t😯\thushed face\tepic omg stunned surprised whoa woah\np\t😲\tastonished face\tcost no omg shocked totally way\np\t😳\tflushed face\tamazed awkward crazy dazed dead disbelief embarrassed geez heat hot impressed jeez what wow\np\t🥺\tpleading face\tbegging big eyes mercy not please pretty puppy sad why\np\t🥹\tface holding back tears\tadmiration aww cry embarrassed feelings grateful gratitude joy please proud resist sad\np\t😦\tfrowning face with open mouth\tcaught frown guard scared scary surprise what wow\np\t😧\tanguished face\tforgot scared scary stressed surprise unhappy what wow\np\t😨\tfearful face\tafraid anxious blame fear scared worried\np\t😰\tanxious face with sweat\tblue cold eek mouth nervous open rushed scared yikes\np\t😥\tsad but relieved face\tanxious call close complicated disappointed not sweat time whew\np\t😢\tcrying face\tawful cry feels miss sad tear triste unhappy\np\t😭\tloudly crying face\tbawling cry sad sob tear tears unhappy\np\t😱\tface screaming in fear\tepic fearful munch scared scream screamer shocked surprised woah\np\t😖\tconfounded face\tannoyed confused cringe distraught feels frustrated mad sad\np\t😣\tpersevering face\tconcentrate concentration focus headache persevere\np\t😞\tdisappointed face\tawful blame dejected fail losing sad unhappy\np\t😓\tdowncast face with sweat\tclose cold feels headache nervous sad scared yikes\np\t😩\tweary face\tcrying fail feels hungry mad nooo sad sleepy tired unhappy\np\t😫\ttired face\tcost feels nap sad sneeze\np\t🥱\tyawning face\tbedtime bored goodnight nap night sleep sleepy tired whatever yawn zzz\np\t😤\tface with steam from nose\tanger angry feels fume fuming furious fury mad triumph unhappy won\np\t😡\tenraged face\tanger angry feels mad maddening pouting rage red shade unhappy upset pout\np\t😠\tangry face\tanger blame feels frustrated mad maddening rage shade unhappy upset\np\t🤬\tface with symbols on mouth\tcensor cursing cussing mad pissed swearing\np\t😈\tsmiling face with horns\tdemon devil evil fairy fairytale fantasy purple shade smile tale imp\np\t👿\tangry face with horns\tdemon devil evil fairy fairytale fantasy imp mischievous purple shade tale\np\t💀\tskull\tbody dead death face fairy fairytale i m lmao monster tale yolo\np\t☠️\tskull and crossbones\tbone dead death face monster\np\t💩\tpile of poo\tbs comic doo dung face fml monster poop smelly smh stink stinks stinky turd hankey shit\np\t🤡\tclown face\t\np\t👹\togre\tcreature devil face fairy fairytale fantasy mask monster scary tale japanese\np\t👺\tgoblin\tangry creature face fairy fairytale fantasy mask mean monster tale japanese\np\t👻\tghost\tboo creature excited face fairy fairytale fantasy halloween haunting monster scary silly tale\np\t👽️\talien\tcreature extraterrestrial face fairy fairytale fantasy monster space tale ufo\np\t👾\talien monster\tcreature extraterrestrial face fairy fairytale fantasy game gamer games pixelated space tale ufo invader\np\t🤖\trobot\tface monster\np\t😺\tgrinning cat\tanimal face mouth open smile smiling smiley\np\t😸\tgrinning cat with smiling eyes\tanimal eye face grin smile\np\t😹\tcat with tears of joy\tanimal face laugh laughing lol tear\np\t😻\tsmiling cat with heart eyes\tanimal eye face love smile\np\t😼\tcat with wry smile\tanimal face ironic smirk\np\t😽\tkissing cat\tanimal closed eye eyes face kiss\np\t🙀\tweary cat\tanimal face oh surprised scream\np\t😿\tcrying cat\tanimal cry face sad tear\np\t😾\tpouting cat\tanimal face\np\t🙈\tsee no evil monkey\tembarrassed face forbidden forgot gesture hide omg prohibited scared secret smh watch\np\t🙉\thear no evil monkey\tanimal ears face forbidden gesture listen not prohibited secret shh tmi\np\t🙊\tspeak no evil monkey\tanimal face forbidden gesture not oops prohibited quiet secret stealth\np\t💌\tlove letter\theart mail romance valentine\np\t💘\theart with arrow\t143 adorbs cupid date emotion ily love romance valentine\np\t💝\theart with ribbon\t143 anniversary emotion ily kisses valentine xoxo gift\np\t💖\tsparkling heart\t143 emotion excited good ily kisses morning night sparkle xoxo\np\t💗\tgrowing heart\t143 emotion excited heartpulse ily kisses muah nervous pulse xoxo\np\t💓\tbeating heart\t143 cardio emotion heartbeat ily love pulsating pulse\np\t💞\trevolving hearts\t143 adorbs anniversary emotion heart\np\t💕\ttwo hearts\t143 anniversary date dating emotion heart ily kisses love loving xoxo\np\t💟\theart decoration\t143 emotion hearth purple white\np\t❣️\theart exclamation\theavy mark punctuation\np\t💔\tbroken heart\tbreak crushed emotion heartbroken lonely sad\np\t❤️‍🔥\theart on fire\tburn love lust sacred\np\t❤️‍🩹\tmending heart\thealthier improving recovering recuperating well\np\t❤️\tred heart\temotion love\np\t🩷\tpink heart\t143 adorable cute emotion ily like love special sweet\np\t🧡\torange heart\t143\np\t💛\tyellow heart\t143 cardiac emotion ily love\np\t💚\tgreen heart\t143 emotion ily love romantic\np\t💙\tblue heart\t143 emotion ily love romance\np\t🩵\tlight blue heart\t143 cute cyan emotion ily like love sky special teal\np\t💜\tpurple heart\t143 bestest emotion ily love\np\t🤎\tbrown heart\t143\np\t🖤\tblack heart\tevil wicked\np\t🩶\tgrey heart\t143 emotion gray ily love silver slate special\np\t🤍\twhite heart\t143\np\t💋\tkiss mark\tdating emotion heart kissing lips romance sexy\np\t💯\thundred points\t100 a agree clearly definitely faithful fleek full keep perfect point score true truth yup\np\t💢\tanger symbol\tangry comic mad upset\np\t💥\tcollision\tbomb boom collide comic explode\np\t💫\tdizzy\tcomic shining shooting star stars\np\t💦\tsweat droplets\tcomic drip droplet drops splashing squirt water wet work workout\np\t💨\tdashing away\tcloud comic dash fart fast go gone gotta running smoke\np\t🕳️\thole\t\np\t💬\tspeech balloon\tbubble comic dialog message sms talk text typing\np\t👁️‍🗨️\teye in speech bubble\tballoon witness\np\t🗨️\tleft speech bubble\tballoon dialog\np\t🗯️\tright anger bubble\tangry balloon mad\np\t💭\tthought balloon\tbubble cartoon cloud comic daydream decisions dream idea invent invention realize think thoughts wonder\np\t💤\tzzz\tcomic good goodnight night sleep sleeping sleepy tired\np\t👋\twaving hand\tbye cya g2g greetings gtg hello hey hi later outtie ttfn ttyl wave yo you\np\t🤚\traised back of hand\tbackhand\np\t🖐️\thand with fingers splayed\tfinger raised stop\np\t✋️\traised hand\t5 five high stop\np\t🖖\tvulcan salute\tfinger hand hands\np\t🫱\trightwards hand\thandshake hold reach right rightward shake\np\t🫲\tleftwards hand\thandshake hold left leftward reach shake\np\t🫳\tpalm down hand\tdismiss drop dropped pick shoo up\np\t🫴\tpalm up hand\tbeckon catch come hold know lift me offer tell\np\t🫷\tleftwards pushing hand\tblock five halt high hold leftward pause push refuse slap stop wait\np\t🫸\trightwards pushing hand\tblock five halt high hold pause push refuse rightward slap stop wait\np\t👌\tok hand\tawesome bet dope fleek fosho got gotcha legit okay pinch rad sure sweet three\np\t🤌\tpinched fingers\tgesture hand hold huh interrogation patience relax sarcastic ugh what zip\np\t🤏\tpinching hand\tamount bit fingers little small sort\np\t✌️\tvictory hand\tpeace v\np\t🤞\tcrossed fingers\tcross finger hand luck\np\t🫰\thand with index finger and thumb crossed\t3 expensive heart love money snap\np\t🤟\tlove you gesture\tfingers hand ily three\np\t🤘\tsign of the horns\tfinger hand rock on metal\np\t🤙\tcall me hand\thang loose shaka\np\t👈️\tbackhand index pointing left\tfinger hand point\np\t👉️\tbackhand index pointing right\tfinger hand point\np\t👆️\tbackhand index pointing up\tfinger hand point 2\np\t🖕\tmiddle finger\thand fu\np\t👇️\tbackhand index pointing down\tfinger hand point\np\t☝️\tindex pointing up\tfinger hand point this\np\t🫵\tindex pointing at the viewer\tfinger hand poke you\np\t👍️\tthumbs up\t1 good hand like thumb yes thumbsup\np\t👎️\tthumbs down\t1 bad dislike good hand no nope thumb thumbsdown\np\t✊️\traised fist\tclenched hand punch solidarity\np\t👊\toncoming fist\tabsolutely agree boom bro bruh bump clenched correct hand knuckle pound punch rock ttyl facepunch\np\t🤛\tleft facing fist\tleftwards\np\t🤜\tright facing fist\trightwards\np\t👏\tclapping hands\tapplause approval awesome clap congrats congratulations excited good great hand homie job nice prayed well yay\np\t🙌\traising hands\tcelebration gesture hand hooray praise raised\np\t🫶\theart hands\t3 love you\np\t👐\topen hands\thand hug jazz swerve\np\t🤲\tpalms up together\tcupped dua hands pray prayer wish\np\t🤝\thandshake\tagreement deal hand meeting shake\np\t🙏\tfolded hands\tappreciate ask beg blessed bow cmon five gesture hand high please pray thanks thx\np\t✍️\twriting hand\twrite\np\t💅\tnail polish\tbored care cosmetics done makeup manicure whatever\np\t🤳\tselfie\tcamera phone\np\t💪\tflexed biceps\tarm beast bench bodybuilder bro curls flex gains gym jacked muscle press ripped strong weightlift\np\t🦾\tmechanical arm\taccessibility prosthetic\np\t🦿\tmechanical leg\taccessibility prosthetic\np\t🦵\tleg\tbent foot kick knee limb\np\t🦶\tfoot\tankle feet kick stomp\np\t👂️\tear\tbody ears hear hearing listen listening sound\np\t🦻\tear with hearing aid\taccessibility hard\np\t👃\tnose\tbody noses nosey odor smell smells\np\t🧠\tbrain\tintelligent smart\np\t🫀\tanatomical heart\tbeat cardiology heartbeat organ pulse real red\np\t🫁\tlungs\tbreath breathe exhalation inhalation lung organ respiration\np\t🦷\ttooth\tdentist pearly teeth white\np\t🦴\tbone\tbones dog skeleton wishbone\np\t👀\teyes\tbody eye face googly look looking omg peep see seeing\np\t👁️\teye\t1 body one\np\t👅\ttongue\tbody lick slurp\np\t👄\tmouth\tbeauty body kiss kissing lips lipstick\np\t🫦\tbiting lip\tanxious bite fear flirt flirting kiss lipstick nervous sexy uncomfortable worried worry\np\t👶\tbaby\tbabies children goo infant newborn pregnant young\np\t🧒\tchild\tbright eyed grandchild kid young younger\np\t👦\tboy\tbright eyed child grandson kid son young younger\np\t👧\tgirl\tbright eyed child daughter granddaughter kid virgo young younger zodiac\np\t🧑\tperson\tadult\np\t👱\tperson blond hair\thaired human\np\t👨\tman\tadult bro\np\t🧔\tperson beard\tbearded whiskers\np\t🧔‍♂️\tman beard\tbearded whiskers\np\t🧔‍♀️\twoman beard\tbearded whiskers\np\t👨‍🦰\tman red hair\tadult bro haired\np\t👨‍🦱\tman curly hair\tadult bro haired\np\t👨‍🦳\tman white hair\tadult bro haired\np\t👨‍🦲\tman bald\tadult bro\np\t👩\twoman\tadult lady\np\t👩‍🦰\twoman red hair\tadult lady haired\np\t🧑‍🦰\tperson red hair\tadult\np\t👩‍🦱\twoman curly hair\tadult lady haired\np\t🧑‍🦱\tperson curly hair\tadult\np\t👩‍🦳\twoman white hair\tadult lady haired\np\t🧑‍🦳\tperson white hair\tadult\np\t👩‍🦲\twoman bald\tadult lady\np\t🧑‍🦲\tperson bald\tadult\np\t👱‍♀️\twoman blond hair\thaired blonde\np\t👱‍♂️\tman blond hair\thaired\np\t🧓\tolder person\tadult elderly grandparent old wise\np\t👴\told man\tadult bald elderly gramps grandfather grandpa wise older\np\t👵\told woman\tadult elderly grandma grandmother granny lady wise older\np\t🙍\tperson frowning\tannoyed disappointed disgruntled disturbed frown frustrated gesture irritated upset\np\t🙍‍♂️\tman frowning\tannoyed disappointed disgruntled disturbed frown frustrated gesture irritated upset\np\t🙍‍♀️\twoman frowning\tannoyed disappointed disgruntled disturbed frown frustrated gesture irritated upset\np\t🙎\tperson pouting\tdisappointed downtrodden frown grimace scowl sulk upset whine face\np\t🙎‍♂️\tman pouting\tdisappointed downtrodden frown grimace scowl sulk upset whine\np\t🙎‍♀️\twoman pouting\tdisappointed downtrodden frown grimace scowl sulk upset whine\np\t🙅\tperson gesturing no\tforbidden gesture hand not prohibit good\np\t🙅‍♂️\tman gesturing no\tforbidden gesture hand not prohibit ng good\np\t🙅‍♀️\twoman gesturing no\tforbidden gesture hand not prohibit ng good\np\t🙆\tperson gesturing ok\texercise gesture hand omg\np\t🙆‍♂️\tman gesturing ok\texercise gesture hand omg\np\t🙆‍♀️\twoman gesturing ok\texercise gesture hand omg\np\t💁\tperson tipping hand\tfetch flick flip gossip sarcasm sarcastic sassy seriously whatever information desk\np\t💁‍♂️\tman tipping hand\tfetch flick flip gossip sarcasm sarcastic sassy seriously whatever\np\t💁‍♀️\twoman tipping hand\tfetch flick flip gossip sarcasm sarcastic sassy seriously whatever\np\t🙋\tperson raising hand\tgesture here know me pick question raise\np\t🙋‍♂️\tman raising hand\tgesture here know me pick question raise\np\t🙋‍♀️\twoman raising hand\tgesture here know me pick question raise\np\t🧏\tdeaf person\taccessibility ear gesture hear\np\t🧏‍♂️\tdeaf man\taccessibility ear gesture hear\np\t🧏‍♀️\tdeaf woman\taccessibility ear gesture hear\np\t🙇\tperson bowing\tapology ask beg bow favor forgive gesture meditate meditation pity regret sorry\np\t🙇‍♂️\tman bowing\tapology ask beg bow favor forgive gesture meditate meditation pity regret sorry\np\t🙇‍♀️\twoman bowing\tapology ask beg bow favor forgive gesture meditate meditation pity regret sorry\np\t🤦\tperson facepalming\tagain bewilder disbelief exasperation facepalm no not oh omg shock smh\np\t🤦‍♂️\tman facepalming\tagain bewilder disbelief exasperation facepalm no not oh omg shock smh\np\t🤦‍♀️\twoman facepalming\tagain bewilder disbelief exasperation facepalm no not oh omg shock smh\np\t🤷\tperson shrugging\tdoubt dunno guess idk ignorance indifference knows maybe shrug whatever who\np\t🤷‍♂️\tman shrugging\tdoubt dunno guess idk ignorance indifference knows maybe shrug whatever who\np\t🤷‍♀️\twoman shrugging\tdoubt dunno guess idk ignorance indifference knows maybe shrug whatever who\np\t🧑‍⚕️\thealth worker\tdoctor healthcare nurse therapist\np\t👨‍⚕️\tman health worker\tdoctor healthcare nurse therapist\np\t👩‍⚕️\twoman health worker\tdoctor healthcare nurse therapist\np\t🧑‍🎓\tstudent\tgraduate\np\t👨‍🎓\tman student\tgraduate\np\t👩‍🎓\twoman student\tgraduate\np\t🧑‍🏫\tteacher\tinstructor lecturer professor\np\t👨‍🏫\tman teacher\tinstructor lecturer professor\np\t👩‍🏫\twoman teacher\tinstructor lecturer professor\np\t🧑‍⚖️\tjudge\tjustice law scales\np\t👨‍⚖️\tman judge\tjustice law scales\np\t👩‍⚖️\twoman judge\tjustice law scales\np\t🧑‍🌾\tfarmer\tgardener rancher\np\t👨‍🌾\tman farmer\tgardener rancher\np\t👩‍🌾\twoman farmer\tgardener rancher\np\t🧑‍🍳\tcook\tchef\np\t👨‍🍳\tman cook\tchef\np\t👩‍🍳\twoman cook\tchef\np\t🧑‍🔧\tmechanic\telectrician plumber tradesperson\np\t👨‍🔧\tman mechanic\telectrician plumber tradesperson\np\t👩‍🔧\twoman mechanic\telectrician plumber tradesperson\np\t🧑‍🏭\tfactory worker\tassembly industrial\np\t👨‍🏭\tman factory worker\tassembly industrial\np\t👩‍🏭\twoman factory worker\tassembly industrial\np\t🧑‍💼\toffice worker\tarchitect business manager white collar\np\t👨‍💼\tman office worker\tarchitect business manager white collar\np\t👩‍💼\twoman office worker\tarchitect business manager white collar\np\t🧑‍🔬\tscientist\tbiologist chemist engineer mathematician physicist\np\t👨‍🔬\tman scientist\tbiologist chemist engineer mathematician physicist\np\t👩‍🔬\twoman scientist\tbiologist chemist engineer mathematician physicist\np\t🧑‍💻\ttechnologist\tcoder computer developer inventor software\np\t👨‍💻\tman technologist\tcoder computer developer inventor software\np\t👩‍💻\twoman technologist\tcoder computer developer inventor software\np\t🧑‍🎤\tsinger\tactor entertainer rock rockstar star\np\t👨‍🎤\tman singer\tactor entertainer rock rockstar star\np\t👩‍🎤\twoman singer\tactor entertainer rock rockstar star\np\t🧑‍🎨\tartist\tpalette\np\t👨‍🎨\tman artist\tpalette\np\t👩‍🎨\twoman artist\tpalette\np\t🧑‍✈️\tpilot\tplane\np\t👨‍✈️\tman pilot\tplane\np\t👩‍✈️\twoman pilot\tplane\np\t🧑‍🚀\tastronaut\trocket space\np\t👨‍🚀\tman astronaut\trocket space\np\t👩‍🚀\twoman astronaut\trocket space\np\t🧑‍🚒\tfirefighter\tfire firetruck\np\t👨‍🚒\tman firefighter\tfire firetruck\np\t👩‍🚒\twoman firefighter\tfire firetruck\np\t👮\tpolice officer\tapprehend arrest citation cop law over pulled undercover\np\t👮‍♂️\tman police officer\tapprehend arrest citation cop law over pulled undercover policeman\np\t👮‍♀️\twoman police officer\tapprehend arrest citation cop law over pulled undercover policewoman\np\t🕵️\tdetective\tsleuth spy\np\t🕵️‍♂️\tman detective\tsleuth spy male\np\t🕵️‍♀️\twoman detective\tsleuth spy female\np\t💂\tguard\tbuckingham helmet london palace\np\t💂‍♂️\tman guard\tbuckingham helmet london palace guardsman\np\t💂‍♀️\twoman guard\tbuckingham helmet london palace guardswoman\np\t🥷\tninja\tassassin fight fighter hidden person secret skills sly soldier stealth war\np\t👷\tconstruction worker\tbuild fix hardhat hat man person rebuild remodel repair work\np\t👷‍♂️\tman construction worker\tbuild fix hardhat hat rebuild remodel repair work\np\t👷‍♀️\twoman construction worker\tbuild fix hardhat hat man rebuild remodel repair work\np\t🫅\tperson with crown\tmonarch noble regal royal royalty\np\t🤴\tprince\tcrown fairy fairytale fantasy king royal royalty tale\np\t👸\tprincess\tcrown fairy fairytale fantasy queen royal royalty tale\np\t👳\tperson wearing turban\twith\np\t👳‍♂️\tman wearing turban\twith\np\t👳‍♀️\twoman wearing turban\twith\np\t👲\tperson with skullcap\tcap chinese gua guapi hat mao pi man\np\t🧕\twoman with headscarf\tbandana head hijab kerchief mantilla tichel\np\t🤵\tperson in tuxedo\tformal wedding\np\t🤵‍♂️\tman in tuxedo\tformal groom wedding\np\t🤵‍♀️\twoman in tuxedo\tformal wedding\np\t👰\tperson with veil\twedding\np\t👰‍♂️\tman with veil\twedding\np\t👰‍♀️\twoman with veil\tbride wedding\np\t🤰\tpregnant woman\t\np\t🫃\tpregnant man\tbelly bloated full overeat\np\t🫄\tpregnant person\tbelly bloated full overeat stuffed\np\t🤱\tbreast feeding\tbaby mom mother nursing woman\np\t👩‍🍼\twoman feeding baby\tfeed mom mother nanny newborn nursing\np\t👨‍🍼\tman feeding baby\tdad father feed nanny newborn nursing\np\t🧑‍🍼\tperson feeding baby\tfeed nanny newborn nursing parent\np\t👼\tbaby angel\tchurch face fairy fairytale fantasy tale\np\t🎅\tsanta claus\tcelebration christmas fairy fantasy father holiday merry tale xmas\np\t🤶\tmrs claus\tcelebration christmas fairy fantasy holiday merry mother santa tale xmas\np\t🧑‍🎄\tmx claus\tcelebration christmas fairy fantasy holiday merry santa tale xmas\np\t🦸\tsuperhero\tgood hero superpower\np\t🦸‍♂️\tman superhero\tgood hero superpower\np\t🦸‍♀️\twoman superhero\tgood hero heroine superpower\np\t🦹\tsupervillain\tbad criminal evil superpower villain\np\t🦹‍♂️\tman supervillain\tbad criminal evil superpower villain\np\t🦹‍♀️\twoman supervillain\tbad criminal evil superpower villain\np\t🧙\tmage\tfantasy magic play sorcerer sorceress sorcery spell summon witch wizard\np\t🧙‍♂️\tman mage\tfantasy magic play sorcerer sorceress sorcery spell summon witch wizard\np\t🧙‍♀️\twoman mage\tfantasy magic play sorcerer sorceress sorcery spell summon witch wizard\np\t🧚\tfairy\tfairytale fantasy myth person pixie tale wings\np\t🧚‍♂️\tman fairy\tfairytale fantasy myth oberon person pixie puck tale wings\np\t🧚‍♀️\twoman fairy\tfairytale fantasy myth person pixie tale titania wings\np\t🧛\tvampire\tblood dracula fangs halloween scary supernatural teeth undead\np\t🧛‍♂️\tman vampire\tblood fangs halloween scary supernatural teeth undead\np\t🧛‍♀️\twoman vampire\tblood fangs halloween scary supernatural teeth undead\np\t🧜\tmerperson\tcreature fairytale folklore ocean sea siren trident\np\t🧜‍♂️\tmerman\tcreature fairytale folklore neptune ocean poseidon sea siren trident triton\np\t🧜‍♀️\tmermaid\tcreature fairytale folklore merwoman ocean sea siren trident\np\t🧝\telf\telves enchantment fantasy folklore magic magical myth\np\t🧝‍♂️\tman elf\telves enchantment fantasy folklore magic magical myth\np\t🧝‍♀️\twoman elf\telves enchantment fantasy folklore magic magical myth\np\t🧞\tgenie\tdjinn fantasy jinn lamp myth rub wishes\np\t🧞‍♂️\tman genie\tdjinn fantasy jinn lamp myth rub wishes\np\t🧞‍♀️\twoman genie\tdjinn fantasy jinn lamp myth rub wishes\np\t🧟\tzombie\tapocalypse dead halloween horror scary undead walking\np\t🧟‍♂️\tman zombie\tapocalypse dead halloween horror scary undead walking\np\t🧟‍♀️\twoman zombie\tapocalypse dead halloween horror scary undead walking\np\t🧌\ttroll\tfairy fantasy monster tale trolling\np\t💆\tperson getting massage\tface headache relax relaxing salon soothe spa tension therapy treatment\np\t💆‍♂️\tman getting massage\tface headache relax relaxing salon soothe spa tension therapy treatment\np\t💆‍♀️\twoman getting massage\tface headache relax relaxing salon soothe spa tension therapy treatment\np\t💇\tperson getting haircut\tbarber beauty chop cosmetology cut groom hair parlor shears style\np\t💇‍♂️\tman getting haircut\tbarber beauty chop cosmetology cut groom hair parlor person shears style\np\t💇‍♀️\twoman getting haircut\tbarber beauty chop cosmetology cut groom hair parlor person shears style\np\t🚶\tperson walking\tamble gait hike man pace pedestrian stride stroll walk\np\t🚶‍♂️\tman walking\tamble gait hike pace pedestrian stride stroll walk\np\t🚶‍♀️\twoman walking\tamble gait hike man pace pedestrian stride stroll walk\np\t🚶‍➡️\tperson walking facing right\tamble gait hike man pace pedestrian stride stroll walk\np\t🚶‍♀️‍➡️\twoman walking facing right\tamble gait hike man pace pedestrian stride stroll walk\np\t🚶‍♂️‍➡️\tman walking facing right\tamble gait hike pace pedestrian stride stroll walk\np\t🧍\tperson standing\tstand\np\t🧍‍♂️\tman standing\tstand\np\t🧍‍♀️\twoman standing\tstand\np\t🧎\tperson kneeling\tkneel knees\np\t🧎‍♂️\tman kneeling\tkneel knees\np\t🧎‍♀️\twoman kneeling\tkneel knees\np\t🧎‍➡️\tperson kneeling facing right\tkneel knees\np\t🧎‍♀️‍➡️\twoman kneeling facing right\tkneel knees\np\t🧎‍♂️‍➡️\tman kneeling facing right\tkneel knees\np\t🧑‍🦯\tperson with white cane\taccessibility blind probing\np\t🧑‍🦯‍➡️\tperson with white cane facing right\taccessibility blind probing\np\t👨‍🦯\tman with white cane\taccessibility blind probing\np\t👨‍🦯‍➡️\tman with white cane facing right\taccessibility blind probing\np\t👩‍🦯\twoman with white cane\taccessibility blind probing\np\t👩‍🦯‍➡️\twoman with white cane facing right\taccessibility blind probing\np\t🧑‍🦼\tperson in motorized wheelchair\taccessibility\np\t🧑‍🦼‍➡️\tperson in motorized wheelchair facing right\taccessibility\np\t👨‍🦼\tman in motorized wheelchair\taccessibility\np\t👨‍🦼‍➡️\tman in motorized wheelchair facing right\taccessibility\np\t👩‍🦼\twoman in motorized wheelchair\taccessibility\np\t👩‍🦼‍➡️\twoman in motorized wheelchair facing right\taccessibility\np\t🧑‍🦽\tperson in manual wheelchair\taccessibility\np\t🧑‍🦽‍➡️\tperson in manual wheelchair facing right\taccessibility\np\t👨‍🦽\tman in manual wheelchair\taccessibility\np\t👨‍🦽‍➡️\tman in manual wheelchair facing right\taccessibility\np\t👩‍🦽\twoman in manual wheelchair\taccessibility\np\t👩‍🦽‍➡️\twoman in manual wheelchair facing right\taccessibility\np\t🏃\tperson running\tfast hurry marathon move quick race racing run rush speed runner\np\t🏃‍♂️\tman running\tfast hurry marathon move quick race racing run rush speed\np\t🏃‍♀️\twoman running\tfast hurry marathon move quick race racing run rush speed\np\t🏃‍➡️\tperson running facing right\tfast hurry marathon move quick race racing run rush speed\np\t🏃‍♀️‍➡️\twoman running facing right\tfast hurry marathon move quick race racing run rush speed\np\t🏃‍♂️‍➡️\tman running facing right\tfast hurry marathon move quick race racing run rush speed\np\t💃\twoman dancing\tdance dancer elegant festive flair flamenco groove let s salsa tango\np\t🕺\tman dancing\tdance dancer elegant festive flair flamenco groove let s salsa tango\np\t🕴️\tperson in suit levitating\tbusiness\np\t👯\tpeople with bunny ears\tbestie bff counterpart dancer double ear identical pair party partying soulmate twin twinsies dancers\np\t👯‍♂️\tmen with bunny ears\tbestie bff counterpart dancer double ear identical pair party partying people soulmate twin twinsies dancing\np\t👯‍♀️\twomen with bunny ears\tbestie bff counterpart dancer double ear identical pair party partying people soulmate twin twinsies dancing\np\t🧖\tperson in steamy room\tday luxurious pamper relax sauna spa steam steambath unwind\np\t🧖‍♂️\tman in steamy room\tday luxurious pamper relax sauna spa steam steambath unwind\np\t🧖‍♀️\twoman in steamy room\tday luxurious pamper relax sauna spa steam steambath unwind\np\t🧗\tperson climbing\tclimb climber mountain rock scale up\np\t🧗‍♂️\tman climbing\tclimb climber mountain rock scale up\np\t🧗‍♀️\twoman climbing\tclimb climber mountain rock scale up\np\t🤺\tperson fencing\tfencer sword\np\t🏇\thorse racing\tjockey racehorse riding sport\np\t⛷️\tskier\tski snow\np\t🏂️\tsnowboarder\tski snow snowboard sport\np\t🏌️\tperson golfing\tball birdie caddy driving golf green pga putt range tee\np\t🏌️‍♂️\tman golfing\tball birdie caddy driving golf green pga putt range tee\np\t🏌️‍♀️\twoman golfing\tball birdie caddy driving golf green pga putt range tee\np\t🏄️\tperson surfing\tbeach ocean sport surf surfer swell waves\np\t🏄‍♂️\tman surfing\tbeach ocean sport surf surfer swell waves\np\t🏄‍♀️\twoman surfing\tbeach ocean person sport surf surfer swell waves\np\t🚣\tperson rowing boat\tcanoe cruise fishing lake oar paddle raft river row rowboat\np\t🚣‍♂️\tman rowing boat\tcanoe cruise fishing lake oar paddle raft river row rowboat\np\t🚣‍♀️\twoman rowing boat\tcanoe cruise fishing lake oar paddle raft river row rowboat\np\t🏊️\tperson swimming\tfreestyle sport swim swimmer triathlon\np\t🏊‍♂️\tman swimming\tfreestyle sport swim swimmer triathlon\np\t🏊‍♀️\twoman swimming\tfreestyle man sport swim swimmer triathlon\np\t⛹️\tperson bouncing ball\tathletic basketball championship dribble net player throw\np\t⛹️‍♂️\tman bouncing ball\tathletic basketball championship dribble net player throw\np\t⛹️‍♀️\twoman bouncing ball\tathletic basketball championship dribble net player throw\np\t🏋️\tperson lifting weights\tbarbell bodybuilder deadlift lifter powerlifting weight weightlifter workout\np\t🏋️‍♂️\tman lifting weights\tbarbell bodybuilder deadlift lifter powerlifting weight weightlifter workout\np\t🏋️‍♀️\twoman lifting weights\tbarbell bodybuilder deadlift lifter powerlifting weight weightlifter workout\np\t🚴\tperson biking\tbicycle bicyclist bike cycle cyclist riding sport\np\t🚴‍♂️\tman biking\tbicycle bicyclist bike cycle cyclist riding sport\np\t🚴‍♀️\twoman biking\tbicycle bicyclist bike cycle cyclist riding sport\np\t🚵\tperson mountain biking\tbicycle bicyclist bike cycle cyclist riding sport\np\t🚵‍♂️\tman mountain biking\tbicycle bicyclist bike cycle cyclist riding sport\np\t🚵‍♀️\twoman mountain biking\tbicycle bicyclist bike cycle cyclist riding sport\np\t🤸\tperson cartwheeling\tactive cartwheel excited flip gymnastics happy somersault\np\t🤸‍♂️\tman cartwheeling\tactive cartwheel excited flip gymnastics happy somersault\np\t🤸‍♀️\twoman cartwheeling\tactive cartwheel excited flip gymnastics happy somersault\np\t🤼\tpeople wrestling\tcombat duel grapple ring tournament wrestle\np\t🤼‍♂️\tmen wrestling\tcombat duel grapple ring tournament wrestle\np\t🤼‍♀️\twomen wrestling\tcombat duel grapple ring tournament wrestle\np\t🤽\tperson playing water polo\tsport swimming waterpolo\np\t🤽‍♂️\tman playing water polo\tsport swimming waterpolo\np\t🤽‍♀️\twoman playing water polo\tsport swimming waterpolo\np\t🤾\tperson playing handball\tathletics ball catch chuck hurl lob pitch sport throw toss\np\t🤾‍♂️\tman playing handball\tathletics ball catch chuck hurl lob pitch sport throw toss\np\t🤾‍♀️\twoman playing handball\tathletics ball catch chuck hurl lob pitch sport throw toss\np\t🤹\tperson juggling\tact balance balancing handle juggle manage multitask skill\np\t🤹‍♂️\tman juggling\tact balance balancing handle juggle manage multitask skill\np\t🤹‍♀️\twoman juggling\tact balance balancing handle juggle manage multitask skill\np\t🧘\tperson in lotus position\tcross legged legs meditation peace relax serenity yoga yogi zen\np\t🧘‍♂️\tman in lotus position\tcross legged legs meditation peace relax serenity yoga yogi zen\np\t🧘‍♀️\twoman in lotus position\tcross legged legs meditation peace relax serenity yoga yogi zen\np\t🛀\tperson taking bath\tbathtub tub\np\t🛌\tperson in bed\tbedtime good goodnight hotel nap night sleep tired zzz sleeping\np\t🧑‍🤝‍🧑\tpeople holding hands\tbae bestie bff couple dating flirt friends hand hold twins\np\t👭\twomen holding hands\tbae bestie bff couple dating flirt friends girls hand hold sisters twins two\np\t👫\twoman and man holding hands\tbae bestie bff couple dating flirt friends hand hold twins\np\t👬\tmen holding hands\tbae bestie bff boys brothers couple dating flirt friends hand hold twins two\np\t💏\tkiss\tanniversary babe bae couple date dating heart love mwah person romance together xoxo couplekiss\np\t👩‍❤️‍💋‍👨\tkiss woman man\tanniversary babe bae couple date dating heart love mwah person romance together xoxo couplekiss\np\t👨‍❤️‍💋‍👨\tkiss man man\tanniversary babe bae couple date dating heart love mwah person romance together xoxo couplekiss\np\t👩‍❤️‍💋‍👩\tkiss woman woman\tanniversary babe bae couple date dating heart love mwah person romance together xoxo couplekiss\np\t💑\tcouple with heart\tanniversary babe bae dating kiss love person relationship romance together you\np\t👩‍❤️‍👨\tcouple with heart woman man\tanniversary babe bae dating kiss love person relationship romance together you\np\t👨‍❤️‍👨\tcouple with heart man man\tanniversary babe bae dating kiss love person relationship romance together you\np\t👩‍❤️‍👩\tcouple with heart woman woman\tanniversary babe bae dating kiss love person relationship romance together you\np\t👨‍👩‍👦\tfamily man woman boy\tchild\np\t👨‍👩‍👧\tfamily man woman girl\tchild\np\t👨‍👩‍👧‍👦\tfamily man woman girl boy\tchild\np\t👨‍👩‍👦‍👦\tfamily man woman boy boy\tchild\np\t👨‍👩‍👧‍👧\tfamily man woman girl girl\tchild\np\t👨‍👨‍👦\tfamily man man boy\tchild\np\t👨‍👨‍👧\tfamily man man girl\tchild\np\t👨‍👨‍👧‍👦\tfamily man man girl boy\tchild\np\t👨‍👨‍👦‍👦\tfamily man man boy boy\tchild\np\t👨‍👨‍👧‍👧\tfamily man man girl girl\tchild\np\t👩‍👩‍👦\tfamily woman woman boy\tchild\np\t👩‍👩‍👧\tfamily woman woman girl\tchild\np\t👩‍👩‍👧‍👦\tfamily woman woman girl boy\tchild\np\t👩‍👩‍👦‍👦\tfamily woman woman boy boy\tchild\np\t👩‍👩‍👧‍👧\tfamily woman woman girl girl\tchild\np\t👨‍👦\tfamily man boy\tchild\np\t👨‍👦‍👦\tfamily man boy boy\tchild\np\t👨‍👧\tfamily man girl\tchild\np\t👨‍👧‍👦\tfamily man girl boy\tchild\np\t👨‍👧‍👧\tfamily man girl girl\tchild\np\t👩‍👦\tfamily woman boy\tchild\np\t👩‍👦‍👦\tfamily woman boy boy\tchild\np\t👩‍👧\tfamily woman girl\tchild\np\t👩‍👧‍👦\tfamily woman girl boy\tchild\np\t👩‍👧‍👧\tfamily woman girl girl\tchild\np\t🗣️\tspeaking head\tface silhouette speak\np\t👤\tbust in silhouette\tmysterious shadow\np\t👥\tbusts in silhouette\tbff bust everyone friend friends people\np\t🫂\tpeople hugging\tcomfort embrace farewell friendship goodbye hello hug love thanks\np\t👪️\tfamily\tchild\np\t🧑‍🧑‍🧒\tfamily adult adult child\t\np\t🧑‍🧑‍🧒‍🧒\tfamily adult adult child child\t\np\t🧑‍🧒\tfamily adult child\t\np\t🧑‍🧒‍🧒\tfamily adult child child\t\np\t👣\tfootprints\tbarefoot clothing footprint omw print walk\nn\t🐵\tmonkey face\tanimal banana\nn\t🐒\tmonkey\tanimal banana\nn\t🦍\tgorilla\tanimal\nn\t🦧\torangutan\tanimal ape monkey\nn\t🐶\tdog face\tadorbs animal pet puppies puppy\nn\t🐕️\tdog\tanimal animals dogs pet dog2\nn\t🦮\tguide dog\taccessibility animal blind\nn\t🐕‍🦺\tservice dog\taccessibility animal assistance\nn\t🐩\tpoodle\tanimal dog fluffy\nn\t🐺\twolf\tanimal face\nn\t🦊\tfox\tanimal face\nn\t🦝\traccoon\tanimal curious sly\nn\t🐱\tcat face\tanimal kitten kitty pet\nn\t🐈️\tcat\tanimal animals cats kitten pet cat2\nn\t🐈‍⬛\tblack cat\tanimal feline halloween meow unlucky\nn\t🦁\tlion\talpha animal face leo mane order rawr roar safari strong zodiac\nn\t🐯\ttiger face\tanimal big cat predator\nn\t🐅\ttiger\tanimal big cat predator zoo tiger2\nn\t🐆\tleopard\tanimal big cat predator zoo\nn\t🐴\thorse face\tanimal dressage equine farm horses\nn\t🫎\tmoose\talces animal antlers elk mammal\nn\t🫏\tdonkey\tanimal ass burro hinny mammal mule stubborn\nn\t🐎\thorse\tanimal equestrian farm racehorse racing\nn\t🦄\tunicorn\tface\nn\t🦓\tzebra\tanimal stripe\nn\t🦌\tdeer\tanimal\nn\t🦬\tbison\tanimal buffalo herd wisent\nn\t🐮\tcow face\tanimal farm milk moo\nn\t🐂\tox\tanimal animals bull farm taurus zodiac\nn\t🐃\twater buffalo\tanimal zoo\nn\t🐄\tcow\tanimal animals farm milk moo cow2\nn\t🐷\tpig face\tanimal bacon farm pork\nn\t🐖\tpig\tanimal bacon farm pork sow pig2\nn\t🐗\tboar\tanimal pig\nn\t🐽\tpig nose\tanimal face farm smell snout\nn\t🐏\tram\tanimal aries horns male sheep zodiac zoo\nn\t🐑\tewe\tanimal baa farm female fluffy lamb sheep wool\nn\t🐐\tgoat\tanimal capricorn farm milk zodiac\nn\t🐪\tcamel\tanimal desert dromedary hump one\nn\t🐫\ttwo hump camel\tanimal bactrian desert\nn\t🦙\tllama\talpaca animal guanaco vicu a wool\nn\t🦒\tgiraffe\tanimal spots\nn\t🐘\telephant\tanimal\nn\t🦣\tmammoth\tanimal extinction large tusk wooly\nn\t🦏\trhinoceros\tanimal\nn\t🦛\thippopotamus\tanimal hippo\nn\t🐭\tmouse face\tanimal\nn\t🐁\tmouse\tanimal animals mouse2\nn\t🐀\trat\tanimal\nn\t🐹\thamster\tanimal face pet\nn\t🐰\trabbit face\tanimal bunny pet\nn\t🐇\trabbit\tanimal bunny pet rabbit2\nn\t🐿️\tchipmunk\tanimal squirrel\nn\t🦫\tbeaver\tanimal dam teeth\nn\t🦔\thedgehog\tanimal spiny\nn\t🦇\tbat\tanimal vampire\nn\t🐻\tbear\tanimal face grizzly growl honey\nn\t🐻‍❄️\tpolar bear\tanimal arctic white\nn\t🐨\tkoala\tanimal australia bear down face marsupial under\nn\t🐼\tpanda\tanimal bamboo face\nn\t🦥\tsloth\tlazy slow\nn\t🦦\totter\tanimal fishing playful\nn\t🦨\tskunk\tanimal stink\nn\t🦘\tkangaroo\tanimal joey jump marsupial\nn\t🦡\tbadger\tanimal honey pester\nn\t🐾\tpaw prints\tfeet paws print\nn\t🦃\tturkey\tbird gobble thanksgiving\nn\t🐔\tchicken\tanimal bird ornithology\nn\t🐓\trooster\tanimal bird ornithology\nn\t🐣\thatching chick\tanimal baby bird egg\nn\t🐤\tbaby chick\tanimal bird ornithology\nn\t🐥\tfront facing baby chick\tanimal bird newborn ornithology hatched\nn\t🐦️\tbird\tanimal ornithology\nn\t🐧\tpenguin\tanimal antarctica bird ornithology\nn\t🕊️\tdove\tbird fly ornithology peace\nn\t🦅\teagle\tanimal bird ornithology\nn\t🦆\tduck\tanimal bird ornithology\nn\t🦢\tswan\tanimal bird cygnet duckling ornithology ugly\nn\t🦉\towl\tanimal bird ornithology wise\nn\t🦤\tdodo\tanimal bird extinction large ornithology\nn\t🪶\tfeather\tbird flight light plumage\nn\t🦩\tflamingo\tanimal bird flamboyant ornithology tropical\nn\t🦚\tpeacock\tanimal bird colorful ornithology ostentatious peahen pretty proud\nn\t🦜\tparrot\tanimal bird ornithology pirate talk\nn\t🪽\twing\tangelic ascend aviation bird fly flying heavenly mythology soar\nn\t🐦‍⬛\tblack bird\tanimal beak caw corvid crow ornithology raven rook\nn\t🪿\tgoose\tanimal bird duck flock fowl gaggle gander geese honk ornithology silly\nn\t🐦‍🔥\tphoenix\tascend ascension emerge fantasy firebird glory immortal rebirth reincarnation reinvent renewal revival revive rise transform\nn\t🐸\tfrog\tanimal face\nn\t🐊\tcrocodile\tanimal zoo\nn\t🐢\tturtle\tanimal terrapin tortoise\nn\t🦎\tlizard\tanimal reptile\nn\t🐍\tsnake\tanimal bearer ophiuchus serpent zodiac\nn\t🐲\tdragon face\tanimal fairy fairytale tale\nn\t🐉\tdragon\tanimal fairy fairytale knights tale\nn\t🦕\tsauropod\tbrachiosaurus brontosaurus dinosaur diplodocus\nn\t🦖\tt rex\tdinosaur tyrannosaurus\nn\t🐳\tspouting whale\tanimal beach face ocean\nn\t🐋\twhale\tanimal beach ocean whale2\nn\t🐬\tdolphin\tanimal beach flipper ocean\nn\t🦭\tseal\tanimal lion ocean sea\nn\t🐟️\tfish\tanimal dinner fishes fishing pisces zodiac\nn\t🐠\ttropical fish\tanimal fishes\nn\t🐡\tblowfish\tanimal fish\nn\t🦈\tshark\tanimal fish\nn\t🐙\toctopus\tanimal creature ocean\nn\t🐚\tspiral shell\tanimal beach conch sea\nn\t🪸\tcoral\tchange climate ocean reef sea\nn\t🪼\tjellyfish\tanimal aquarium burn invertebrate jelly life marine ocean ouch plankton sea sting stinger tentacles\nn\t🦀\tcrab\tcancer zodiac\nn\t🦞\tlobster\tanimal bisque claws seafood\nn\t🦐\tshrimp\tfood shellfish small\nn\t🦑\tsquid\tanimal food mollusk\nn\t🦪\toyster\tdiving pearl\nn\t🐌\tsnail\tanimal escargot garden nature slug\nn\t🦋\tbutterfly\tinsect pretty\nn\t🐛\tbug\tanimal garden insect\nn\t🐜\tant\tanimal garden insect\nn\t🐝\thoneybee\tanimal bee bumblebee honey insect nature spring\nn\t🪲\tbeetle\tanimal bug insect\nn\t🐞\tlady beetle\tanimal garden insect ladybird ladybug nature\nn\t🦗\tcricket\tanimal bug grasshopper insect orthoptera\nn\t🪳\tcockroach\tanimal insect pest roach\nn\t🕷️\tspider\tanimal insect\nn\t🕸️\tspider web\t\nn\t🦂\tscorpion\tscorpio scorpius zodiac\nn\t🦟\tmosquito\tbite disease fever insect malaria pest virus\nn\t🪰\tfly\tanimal disease insect maggot pest rotting\nn\t🪱\tworm\tanimal annelid earthworm parasite\nn\t🦠\tmicrobe\tamoeba bacteria science virus\nn\t💐\tbouquet\tanniversary birthday date flower love plant romance\nn\t🌸\tcherry blossom\tflower plant spring springtime\nn\t💮\twhite flower\t\nn\t🪷\tlotus\tbeauty buddhism calm flower hinduism peace purity serenity\nn\t🏵️\trosette\tplant\nn\t🌹\trose\tbeauty elegant flower love plant red valentine\nn\t🥀\twilted flower\tdying\nn\t🌺\thibiscus\tflower plant\nn\t🌻\tsunflower\tflower outdoors plant sun\nn\t🌼\tblossom\tbuttercup dandelion flower plant\nn\t🌷\ttulip\tblossom flower growth plant\nn\t🪻\thyacinth\tbloom bluebonnet flower indigo lavender lilac lupine plant purple shrub snapdragon spring violet\nn\t🌱\tseedling\tplant sapling sprout young\nn\t🪴\tpotted plant\tdecor grow house nurturing pot\nn\t🌲\tevergreen tree\tchristmas forest pine\nn\t🌳\tdeciduous tree\tforest green habitat shedding\nn\t🌴\tpalm tree\tbeach plant tropical\nn\t🌵\tcactus\tdesert drought nature plant\nn\t🌾\tsheaf of rice\tear grain grains plant\nn\t🌿\therb\tleaf plant\nn\t☘️\tshamrock\tirish plant\nn\t🍀\tfour leaf clover\t4 irish lucky plant\nn\t🍁\tmaple leaf\tfalling\nn\t🍂\tfallen leaf\tautumn fall falling\nn\t🍃\tleaf fluttering in wind\tblow flutter leaves\nn\t🪹\tempty nest\tbranch home nesting\nn\t🪺\tnest with eggs\tbird branch egg nesting\nn\t🍄\tmushroom\tfungus toadstool\nd\t🍇\tgrapes\tdionysus fruit grape\nd\t🍈\tmelon\tcantaloupe fruit\nd\t🍉\twatermelon\tfruit\nd\t🍊\ttangerine\tc citrus fruit nectarine orange vitamin mandarin\nd\t🍋\tlemon\tcitrus fruit sour\nd\t🍋‍🟩\tlime\tacidity citrus cocktail fruit garnish key margarita mojito refreshing salsa sour tangy tequila tropical zest\nd\t🍌\tbanana\tfruit potassium\nd\t🍍\tpineapple\tcolada fruit pina tropical\nd\t🥭\tmango\tfood fruit tropical\nd\t🍎\tred apple\tdiet food fruit health ripe\nd\t🍏\tgreen apple\tfruit\nd\t🍐\tpear\tfruit\nd\t🍑\tpeach\tfruit\nd\t🍒\tcherries\tberries cherry fruit red\nd\t🍓\tstrawberry\tberry fruit\nd\t🫐\tblueberries\tberries berry bilberry blue blueberry food fruit\nd\t🥝\tkiwi fruit\tfood\nd\t🍅\ttomato\tfood fruit vegetable\nd\t🫒\tolive\tfood\nd\t🥥\tcoconut\tcolada palm pi a\nd\t🥑\tavocado\tfood fruit\nd\t🍆\teggplant\taubergine vegetable\nd\t🥔\tpotato\tfood vegetable\nd\t🥕\tcarrot\tfood vegetable\nd\t🌽\tear of corn\tcrops farm maize maze\nd\t🌶️\thot pepper\t\nd\t🫑\tbell pepper\tcapsicum food vegetable\nd\t🥒\tcucumber\tfood pickle vegetable\nd\t🥬\tleafy green\tbok burgers cabbage choy kale lettuce salad\nd\t🥦\tbroccoli\tcabbage wild\nd\t🧄\tgarlic\tflavoring\nd\t🧅\tonion\tflavoring\nd\t🥜\tpeanuts\tfood nut peanut vegetable\nd\t🫘\tbeans\tfood kidney legume small\nd\t🌰\tchestnut\talmond plant\nd\t🫚\tginger root\tbeer health herb natural spice\nd\t🫛\tpea pod\tbeans beanstalk edamame legume soybean vegetable veggie\nd\t🍄‍🟫\tbrown mushroom\tfood fungi fungus nature pizza portobello shiitake shroom spore sprout toppings truffle vegetable vegetarian veggie\nd\t🍞\tbread\tcarbs food grain loaf restaurant toast wheat\nd\t🥐\tcroissant\tbread breakfast crescent food french roll\nd\t🥖\tbaguette bread\tfood french\nd\t🫓\tflatbread\tarepa bread food gordita lavash naan pita\nd\t🥨\tpretzel\tconvoluted twisted\nd\t🥯\tbagel\tbakery bread breakfast schmear\nd\t🥞\tpancakes\tbreakfast cr pe food hotcake pancake\nd\t🧇\twaffle\tbreakfast indecisive iron\nd\t🧀\tcheese wedge\t\nd\t🍖\tmeat on bone\t\nd\t🍗\tpoultry leg\tbone chicken drumstick hungry turkey\nd\t🥩\tcut of meat\tchop lambchop porkchop red steak\nd\t🥓\tbacon\tbreakfast food meat\nd\t🍔\thamburger\tburger eat fast food hungry\nd\t🍟\tfrench fries\tfast food\nd\t🍕\tpizza\tcheese food hungry pepperoni slice\nd\t🌭\thot dog\tfrankfurter hotdog sausage\nd\t🥪\tsandwich\tbread\nd\t🌮\ttaco\tmexican\nd\t🌯\tburrito\tmexican wrap\nd\t🫔\ttamale\tfood mexican pamonha wrapped\nd\t🥙\tstuffed flatbread\tfalafel food gyro kebab\nd\t🧆\tfalafel\tchickpea meatball\nd\t🥚\tegg\tbreakfast food\nd\t🍳\tcooking\tbreakfast easy egg fry frying over pan restaurant side sunny up fried\nd\t🥘\tshallow pan of food\tcasserole paella\nd\t🍲\tpot of food\tsoup stew\nd\t🫕\tfondue\tcheese chocolate food melted pot ski\nd\t🥣\tbowl with spoon\tbreakfast cereal congee oatmeal porridge\nd\t🥗\tgreen salad\tfood\nd\t🍿\tpopcorn\tcorn movie pop\nd\t🧈\tbutter\tdairy\nd\t🧂\tsalt\tcondiment flavor mad salty shaker taste upset\nd\t🥫\tcanned food\tcan\nd\t🍱\tbento box\tfood\nd\t🍘\trice cracker\tfood\nd\t🍙\trice ball\tfood japanese\nd\t🍚\tcooked rice\tfood\nd\t🍛\tcurry rice\tfood\nd\t🍜\tsteaming bowl\tchopsticks food noodle pho ramen soup\nd\t🍝\tspaghetti\tfood meatballs pasta restaurant\nd\t🍠\troasted sweet potato\tfood\nd\t🍢\toden\tfood kebab restaurant seafood skewer stick\nd\t🍣\tsushi\tfood\nd\t🍤\tfried shrimp\tprawn tempura\nd\t🍥\tfish cake with swirl\tfood pastry restaurant\nd\t🥮\tmoon cake\tautumn festival yu b ng\nd\t🍡\tdango\tdessert japanese skewer stick sweet\nd\t🥟\tdumpling\tempanada gy za jiaozi pierogi potsticker\nd\t🥠\tfortune cookie\tprophecy\nd\t🥡\ttakeout box\tchopsticks delivery food oyster pail\nd\t🍦\tsoft ice cream\tdessert food icecream restaurant serve sweet\nd\t🍧\tshaved ice\tdessert restaurant sweet\nd\t🍨\tice cream\tdessert food restaurant sweet\nd\t🍩\tdoughnut\tbreakfast dessert donut food sweet\nd\t🍪\tcookie\tchip chocolate dessert sweet\nd\t🎂\tbirthday cake\tbday celebration dessert happy pastry sweet\nd\t🍰\tshortcake\tcake dessert pastry slice sweet\nd\t🧁\tcupcake\tbakery dessert sprinkles sugar sweet treat\nd\t🥧\tpie\tapple filling fruit meat pastry pumpkin slice\nd\t🍫\tchocolate bar\tcandy dessert halloween sweet tooth\nd\t🍬\tcandy\tcavities dessert halloween restaurant sweet tooth wrapper\nd\t🍭\tlollipop\tcandy dessert food restaurant sweet\nd\t🍮\tcustard\tdessert pudding sweet\nd\t🍯\thoney pot\tbarrel bear food honeypot jar sweet\nd\t🍼\tbaby bottle\tbabies birth born drink infant milk newborn\nd\t🥛\tglass of milk\tdrink\nd\t☕️\thot beverage\tcafe caffeine chai coffee drink morning steaming tea\nd\t🫖\tteapot\tbrew drink food pot tea\nd\t🍵\tteacup without handle\tbeverage cup drink oolong tea\nd\t🍶\tsake\tbar beverage bottle cup drink restaurant\nd\t🍾\tbottle with popping cork\tbar drink champagne\nd\t🍷\twine glass\talcohol bar beverage booze club drink drinking drinks restaurant\nd\t🍸️\tcocktail glass\talcohol bar booze club drink drinking drinks mad martini men\nd\t🍹\ttropical drink\talcohol bar booze club cocktail drinking drinks drunk mai party tai tropics\nd\t🍺\tbeer mug\talcohol ale bar booze drink drinking drinks octoberfest oktoberfest pint stein summer\nd\t🍻\tclinking beer mugs\talcohol bar booze bottoms cheers clink drinking drinks beers\nd\t🥂\tclinking glasses\tcelebrate clink drink glass\nd\t🥃\ttumbler glass\tliquor scotch shot whiskey whisky\nd\t🫗\tpouring liquid\taccident drink empty glass oops pour spill water\nd\t🥤\tcup with straw\tdrink juice malt soda soft water\nd\t🧋\tbubble tea\tboba food milk pearl\nd\t🧃\tbeverage box\tjuice straw sweet\nd\t🧉\tmate\tdrink\nd\t🧊\tice\tcold cube iceberg\nd\t🥢\tchopsticks\thashi jeotgarak kuaizi\nd\t🍽️\tfork and knife with plate\tcooking dinner eat cutlery\nd\t🍴\tfork and knife\tbreakfast breaky cooking cutlery delicious dinner eat feed food hungry lunch restaurant yum yummy\nd\t🥄\tspoon\teat tableware\nd\t🔪\tkitchen knife\tchef cooking hocho tool weapon\nd\t🫙\tjar\tcondiment container empty nothing sauce store\nd\t🏺\tamphora\taquarius cooking drink jug tool weapon zodiac\no\t🌍️\tglobe showing europe africa\tearth world\no\t🌎️\tglobe showing americas\tearth world\no\t🌏️\tglobe showing asia australia\tearth world\no\t🌐\tglobe with meridians\tearth internet web world worldwide\no\t🗺️\tworld map\t\no\t🗾\tmap of japan\t\no\t🧭\tcompass\tdirection magnetic navigation orienteering\no\t🏔️\tsnow capped mountain\tcold\no\t⛰️\tmountain\t\no\t🌋\tvolcano\teruption mountain nature\no\t🗻\tmount fuji\tmountain nature\no\t🏕️\tcamping\t\no\t🏖️\tbeach with umbrella\t\no\t🏜️\tdesert\t\no\t🏝️\tdesert island\t\no\t🏞️\tnational park\t\no\t🏟️\tstadium\t\no\t🏛️\tclassical building\t\no\t🏗️\tbuilding construction\tcrane\no\t🧱\tbrick\tbricks clay mortar wall\no\t🪨\trock\tboulder heavy solid stone tough\no\t🪵\twood\tlog lumber timber\no\t🛖\thut\thome house roundhouse shelter yurt\no\t🏘️\thouses\thouse\no\t🏚️\tderelict house\thome\no\t🏠️\thouse\tbuilding country heart home ranch settle simple suburban suburbia where\no\t🏡\thouse with garden\tbuilding country heart home ranch settle simple suburban suburbia where\no\t🏢\toffice building\tcity cubical job\no\t🏣\tjapanese post office\tbuilding\no\t🏤\tpost office\tbuilding european\no\t🏥\thospital\tbuilding doctor medicine\no\t🏦\tbank\tbuilding\no\t🏨\thotel\tbuilding\no\t🏩\tlove hotel\tbuilding\no\t🏪\tconvenience store\t24 building hours\no\t🏫\tschool\tbuilding\no\t🏬\tdepartment store\tbuilding\no\t🏭️\tfactory\tbuilding\no\t🏯\tjapanese castle\tbuilding\no\t🏰\tcastle\tbuilding european\no\t💒\twedding\tchapel hitched nuptials romance\no\t🗼\ttokyo tower\t\no\t🗽\tstatue of liberty\tnew ny nyc york\no\t⛪️\tchurch\tbless chapel christian cross religion\no\t🕌\tmosque\tislam masjid muslim religion\no\t🛕\thindu temple\t\no\t🕍\tsynagogue\tjew jewish judaism religion temple\no\t⛩️\tshinto shrine\treligion\no\t🕋\tkaaba\thajj islam muslim religion umrah\no\t⛲️\tfountain\t\no\t⛺️\ttent\tcamping\no\t🌁\tfoggy\tfog\no\t🌃\tnight with stars\tstar\no\t🏙️\tcityscape\tcity\no\t🌄\tsunrise over mountains\tmorning sun\no\t🌅\tsunrise\tmorning nature sun\no\t🌆\tcityscape at dusk\tbuilding city evening landscape sun sunset\no\t🌇\tsunset\tbuilding dusk sun city sunrise\no\t🌉\tbridge at night\t\no\t♨️\thot springs\thotsprings steaming\no\t🎠\tcarousel horse\tentertainment\no\t🛝\tplayground slide\tamusement park play playing sliding theme\no\t🎡\tferris wheel\tamusement park theme\no\t🎢\troller coaster\tamusement park theme\no\t💈\tbarber pole\tcut fresh haircut shave\no\t🎪\tcircus tent\t\no\t🚂\tlocomotive\tcaboose engine railway steam train trains travel\no\t🚃\trailway car\telectric train tram travel trolleybus\no\t🚄\thigh speed train\trailway shinkansen bullettrain side\no\t🚅\tbullet train\thigh speed nose railway shinkansen travel bullettrain front\no\t🚆\ttrain\tarrived choo railway train2\no\t🚇️\tmetro\tsubway travel\no\t🚈\tlight rail\tarrived monorail railway\no\t🚉\tstation\trailway train\no\t🚊\ttram\ttrolleybus\no\t🚝\tmonorail\tvehicle\no\t🚞\tmountain railway\tcar trip\no\t🚋\ttram car\tbus trolley trolleybus train\no\t🚌\tbus\tschool vehicle\no\t🚍️\toncoming bus\tcars\no\t🚎\ttrolleybus\tbus tram trolley\no\t🚐\tminibus\tbus drive van vehicle\no\t🚑️\tambulance\temergency vehicle\no\t🚒\tfire engine\ttruck\no\t🚓\tpolice car\t5 0 cops patrol\no\t🚔️\toncoming police car\t\no\t🚕\ttaxi\tcab cabbie car drive vehicle yellow\no\t🚖\toncoming taxi\tcab cabbie cars drove hail yellow\no\t🚗\tautomobile\tcar driving vehicle red\no\t🚘️\toncoming automobile\tcar cars drove vehicle\no\t🚙\tsport utility vehicle\tcar drive recreational sportutility blue\no\t🛻\tpickup truck\tautomobile car flatbed pick up transportation\no\t🚚\tdelivery truck\tcar drive vehicle\no\t🚛\tarticulated lorry\tcar drive move semi truck vehicle\no\t🚜\ttractor\tvehicle\no\t🏎️\tracing car\tzoom\no\t🏍️\tmotorcycle\tracing\no\t🛵\tmotor scooter\t\no\t🦽\tmanual wheelchair\taccessibility\no\t🦼\tmotorized wheelchair\taccessibility\no\t🛺\tauto rickshaw\ttuk\no\t🚲️\tbicycle\tbike class cycle cycling cyclist gang ride spin spinning\no\t🛴\tkick scooter\t\no\t🛹\tskateboard\tboard skate skater wheels\no\t🛼\troller skate\tblades skates sport\no\t🚏\tbus stop\tbusstop\no\t🛣️\tmotorway\thighway road\no\t🛤️\trailway track\ttrain\no\t🛢️\toil drum\t\no\t⛽️\tfuel pump\tdiesel fuelpump gas gasoline station\no\t🛞\twheel\tcar circle tire turn vehicle\no\t🚨\tpolice car light\talarm alert beacon emergency revolving siren rotating\no\t🚥\thorizontal traffic light\tintersection signal stop stoplight\no\t🚦\tvertical traffic light\tdrove intersection signal stop stoplight\no\t🛑\tstop sign\toctagonal\no\t🚧\tconstruction\tbarrier\no\t⚓️\tanchor\tship tool\no\t🛟\tring buoy\tfloat life lifesaver preserver rescue safety save saver swim\no\t⛵️\tsailboat\tboat resort sailing sea yacht\no\t🛶\tcanoe\tboat\no\t🚤\tspeedboat\tbillionaire boat lake luxury millionaire summer travel\no\t🛳️\tpassenger ship\t\no\t⛴️\tferry\tboat passenger\no\t🛥️\tmotor boat\tmotorboat\no\t🚢\tship\tboat passenger travel\no\t✈️\tairplane\taeroplane fly flying jet plane travel\no\t🛩️\tsmall airplane\taeroplane plane\no\t🛫\tairplane departure\taeroplane check in departures plane flight\no\t🛬\tairplane arrival\taeroplane arrivals arriving landing plane flight\no\t🪂\tparachute\thang glide parasail skydive\no\t💺\tseat\tchair\no\t🚁\thelicopter\tcopter roflcopter travel vehicle\no\t🚟\tsuspension railway\t\no\t🚠\tmountain cableway\tcable gondola lift ski\no\t🚡\taerial tramway\tcable car gondola ropeway\no\t🛰️\tsatellite\tspace artificial\no\t🚀\trocket\tlaunch rockets space travel\no\t🛸\tflying saucer\taliens extra terrestrial ufo\no\t🛎️\tbellhop bell\thotel\no\t🧳\tluggage\tbag packing roller suitcase travel\no\t⌛️\thourglass done\tsand time timer\no\t⏳️\thourglass not done\tflowing hours sand timer waiting yolo\no\t⌚️\twatch\tclock time\no\t⏰️\talarm clock\thours hrs late time waiting\no\t⏱️\tstopwatch\tclock time\no\t⏲️\ttimer clock\t\no\t🕰️\tmantelpiece clock\ttime\no\t🕛️\ttwelve o clock\t12 00 time clock12\no\t🕧️\ttwelve thirty\t12 30 clock time clock1230\no\t🕐️\tone o clock\t1 00 time clock1\no\t🕜️\tone thirty\t1 30 clock time clock130\no\t🕑️\ttwo o clock\t2 00 time clock2\no\t🕝️\ttwo thirty\t2 30 clock time clock230\no\t🕒️\tthree o clock\t3 00 time clock3\no\t🕞️\tthree thirty\t3 30 clock time clock330\no\t🕓️\tfour o clock\t4 00 time clock4\no\t🕟️\tfour thirty\t30 4 clock time clock430\no\t🕔️\tfive o clock\t5 00 time clock5\no\t🕠️\tfive thirty\t30 5 clock time clock530\no\t🕕️\tsix o clock\t6 00 time clock6\no\t🕡️\tsix thirty\t30 6 clock clock630\no\t🕖️\tseven o clock\t0 7 00 clock7\no\t🕢️\tseven thirty\t30 7 clock clock730\no\t🕗️\teight o clock\t8 00 time clock8\no\t🕣️\teight thirty\t30 8 clock time clock830\no\t🕘️\tnine o clock\t9 00 time clock9\no\t🕤️\tnine thirty\t30 9 clock time clock930\no\t🕙️\tten o clock\t0 10 00 clock10\no\t🕥️\tten thirty\t10 30 clock time clock1030\no\t🕚️\televen o clock\t11 00 time clock11\no\t🕦️\televen thirty\t11 30 clock time clock1130\no\t🌑\tnew moon\tdark space\no\t🌒\twaxing crescent moon\tdreams space\no\t🌓\tfirst quarter moon\tspace\no\t🌔\twaxing gibbous moon\tspace\no\t🌕️\tfull moon\tspace\no\t🌖\twaning gibbous moon\tspace\no\t🌗\tlast quarter moon\tspace\no\t🌘\twaning crescent moon\tspace\no\t🌙\tcrescent moon\tramadan space\no\t🌚\tnew moon face\tspace with\no\t🌛\tfirst quarter moon face\tspace with\no\t🌜️\tlast quarter moon face\tdreams with\no\t🌡️\tthermometer\tweather\no\t☀️\tsun\tbright rays space sunny weather\no\t🌝\tfull moon face\tbright with\no\t🌞\tsun with face\tbeach bright day heat shine sunny sunshine weather\no\t🪐\tringed planet\tsaturn saturnine\no\t⭐️\tstar\tastronomy medium stars white\no\t🌟\tglowing star\tglittery glow night shining sparkle win star2\no\t🌠\tshooting star\tfalling night space stars\no\t🌌\tmilky way\tspace\no\t☁️\tcloud\tweather\no\t⛅️\tsun behind cloud\tcloudy weather partly sunny\no\t⛈️\tcloud with lightning and rain\tthunder thunderstorm\no\t🌤️\tsun behind small cloud\tweather\no\t🌥️\tsun behind large cloud\tweather\no\t🌦️\tsun behind rain cloud\tweather\no\t🌧️\tcloud with rain\tweather\no\t🌨️\tcloud with snow\tcold weather\no\t🌩️\tcloud with lightning\tweather\no\t🌪️\ttornado\tcloud weather whirlwind\no\t🌫️\tfog\tcloud weather\no\t🌬️\twind face\tblow cloud\no\t🌀\tcyclone\tdizzy hurricane twister typhoon weather\no\t🌈\trainbow\tgay genderqueer glbt glbtq lesbian lgbt lgbtq lgbtqia nature pride queer rain trans transgender weather\no\t🌂\tclosed umbrella\tclothing rain\no\t☂️\tumbrella\tclothing rain open\no\t☔️\tumbrella with rain drops\tclothing drop weather\no\t⛱️\tumbrella on ground\train sun parasol\no\t⚡️\thigh voltage\tdanger electric electricity lightning nature thunder thunderbolt zap\no\t❄️\tsnowflake\tcold snow weather\no\t☃️\tsnowman\tcold man snow with\no\t⛄️\tsnowman without snow\tcold man\no\t☄️\tcomet\tspace\no\t🔥\tfire\taf burn flame hot lit litaf tool\no\t💧\tdroplet\tcold comic drop nature sad sweat tear water weather\no\t🌊\twater wave\tnature ocean surf surfer surfing\no\t🎃\tjack o lantern\tcelebration halloween pumpkin\no\t🎄\tchristmas tree\tcelebration\no\t🎆\tfireworks\tboom celebration entertainment yolo\no\t🎇\tsparkler\tboom celebration fireworks sparkle\no\t🧨\tfirecracker\tdynamite explosive fire fireworks light pop popping spark\no\t✨️\tsparkles\tmagic sparkle star\no\t🎈\tballoon\tbirthday celebrate celebration\no\t🎉\tparty popper\tawesome birthday celebrate celebration excited hooray tada woohoo\no\t🎊\tconfetti ball\tcelebrate celebration party woohoo\no\t🎋\ttanabata tree\tbanner celebration japanese\no\t🎍\tpine decoration\tbamboo celebration japanese plant\no\t🎎\tjapanese dolls\tcelebration doll festival\no\t🎏\tcarp streamer\tcelebration flags\no\t🎐\twind chime\tbell celebration\no\t🎑\tmoon viewing ceremony\tcelebration rice scene\no\t🧧\tred envelope\tgift good h ngb o lai luck money see\no\t🎀\tribbon\tcelebration\no\t🎁\twrapped gift\tbirthday bow box celebration christmas present surprise\no\t🎗️\treminder ribbon\tcelebration\no\t🎟️\tadmission tickets\tticket\no\t🎫\tticket\tadmission stub\no\t🎖️\tmilitary medal\taward celebration\no\t🏆️\ttrophy\tchampion champs prize slay sport victory win winning\no\t🏅\tsports medal\taward gold winner\no\t🥇\t1st place medal\tfirst gold\no\t🥈\t2nd place medal\tsecond silver\no\t🥉\t3rd place medal\tbronze third\no\t⚽️\tsoccer ball\tfootball futbol sport\no\t⚾️\tbaseball\tball sport\no\t🥎\tsoftball\tball glove sports underarm\no\t🏀\tbasketball\tball hoop sport\no\t🏐\tvolleyball\tball game\no\t🏈\tamerican football\tball bowl sport super\no\t🏉\trugby football\tball sport\no\t🎾\ttennis\tball racquet sport\no\t🥏\tflying disc\tultimate\no\t🎳\tbowling\tball game sport strike\no\t🏏\tcricket game\tball bat\no\t🏑\tfield hockey\tball game stick\no\t🏒\tice hockey\tgame puck stick\no\t🥍\tlacrosse\tball goal sports stick\no\t🏓\tping pong\tball bat game paddle pingpong table tennis\no\t🏸\tbadminton\tbirdie game racquet shuttlecock\no\t🥊\tboxing glove\t\no\t🥋\tmartial arts uniform\tjudo karate taekwondo\no\t🥅\tgoal net\t\no\t⛳️\tflag in hole\tgolf sport\no\t⛸️\tice skate\tskating\no\t🎣\tfishing pole\tentertainment fish sport and\no\t🤿\tdiving mask\tscuba snorkeling\no\t🎽\trunning shirt\tathletics sash with\no\t🎿\tskis\tski snow sport\no\t🛷\tsled\tluge sledge sleigh snow toboggan\no\t🥌\tcurling stone\tgame rock\no\t🎯\tbullseye\tbull dart direct entertainment game hit target\no\t🪀\tyo yo\tfluctuate toy\no\t🪁\tkite\tfly soar\no\t🔫\twater pistol\tgun handgun revolver tool weapon\no\t🎱\tpool 8 ball\t8ball billiard eight game\no\t🔮\tcrystal ball\tfairy fairytale fantasy fortune future magic tale tool\no\t🪄\tmagic wand\tmagician witch wizard\no\t🎮️\tvideo game\tcontroller entertainment\no\t🕹️\tjoystick\tgame video videogame\no\t🎰\tslot machine\tcasino gamble gambling game slots\no\t🎲\tgame die\tdice entertainment\no\t🧩\tpuzzle piece\tclue interlocking jigsaw\no\t🧸\tteddy bear\tplaything plush stuffed toy\no\t🪅\tpi ata\tcandy celebrate celebration cinco de festive mayo party pinada pinata\no\t🪩\tmirror ball\tdance disco glitter party\no\t🪆\tnesting dolls\tbabooshka baboushka babushka doll matryoshka russia\no\t♠️\tspade suit\tcard game spades\no\t♥️\theart suit\tcard emotion game hearts\no\t♦️\tdiamond suit\tcard game diamonds\no\t♣️\tclub suit\tcard clubs game\no\t♟️\tchess pawn\tdupe expendable\no\t🃏\tjoker\tcard game wildcard black\no\t🀄️\tmahjong red dragon\tgame\no\t🎴\tflower playing cards\tcard game japanese\no\t🎭️\tperforming arts\tactor actress art entertainment mask theater theatre thespian\no\t🖼️\tframed picture\tart frame museum painting\no\t🎨\tartist palette\tart artsy arty colorful creative entertainment museum painter painting\no\t🧵\tthread\tneedle sewing spool string\no\t🪡\tsewing needle\tembroidery sew stitches sutures tailoring thread\no\t🧶\tyarn\tball crochet knit\no\t🪢\tknot\tcord rope tangled tie twine twist\no\t👓️\tglasses\tclothing eye eyeglasses eyewear\no\t🕶️\tsunglasses\tdark eye eyewear glasses\no\t🥽\tgoggles\tdive eye protection scuba swimming welding\no\t🥼\tlab coat\tclothes doctor dr experiment jacket scientist white\no\t🦺\tsafety vest\temergency\no\t👔\tnecktie\tclothing employed serious shirt tie\no\t👕\tt shirt\tblue casual clothes clothing collar dressed shopping tshirt weekend\no\t👖\tjeans\tblue casual clothes clothing denim dressed pants shopping trousers weekend\no\t🧣\tscarf\tbundle cold neck up\no\t🧤\tgloves\thand\no\t🧥\tcoat\tbrr bundle cold jacket up\no\t🧦\tsocks\tstocking\no\t👗\tdress\tclothes clothing dressed fancy shopping\no\t👘\tkimono\tclothing comfortable\no\t🥻\tsari\tclothing dress\no\t🩱\tone piece swimsuit\tbathing suit\no\t🩲\tbriefs\tbathing one piece suit swimsuit underwear swim brief\no\t🩳\tshorts\tbathing pants suit swimsuit underwear\no\t👙\tbikini\tbathing beach clothing pool suit swim\no\t👚\twoman s clothes\tblouse clothing collar dress dressed lady shirt shopping womans\no\t🪭\tfolding hand fan\tclack clap cool cooling dance flirt flutter hot shy\no\t👛\tpurse\tclothes clothing coin dress fancy handbag shopping\no\t👜\thandbag\tbag clothes clothing dress lady purse shopping\no\t👝\tclutch bag\tclothes clothing dress handbag pouch purse\no\t🛍️\tshopping bags\tbag hotel\no\t🎒\tbackpack\tbackpacking bag bookbag education rucksack satchel school\no\t🩴\tthong sandal\tbeach flip flop sandals shoe thongs z ri\no\t👞\tman s shoe\tbrown clothes clothing feet foot kick shoes shopping mans\no\t👟\trunning shoe\tathletic clothes clothing fast kick shoes shopping sneaker tennis\no\t🥾\thiking boot\tbackpacking brown camping outdoors shoe\no\t🥿\tflat shoe\tballet comfy flats slip on slipper\no\t👠\thigh heeled shoe\tclothes clothing dress fashion heel heels shoes shopping stiletto woman\no\t👡\twoman s sandal\tclothing shoe\no\t🩰\tballet shoes\tdance\no\t👢\twoman s boot\tclothes clothing dress shoe shoes shopping\no\t🪮\thair pick\tafro comb groom\no\t👑\tcrown\tclothing family king medieval queen royal royalty win\no\t👒\twoman s hat\tclothes clothing garden hats party womans\no\t🎩\ttop hat\tclothes clothing fancy formal magic tophat\no\t🎓️\tgraduation cap\tcelebration clothing education hat scholar mortar board\no\t🧢\tbilled cap\tbaseball bent dad hat\no\t🪖\tmilitary helmet\tarmy soldier war warrior\no\t⛑️\trescue worker s helmet\taid cross face hat\no\t📿\tprayer beads\tclothing necklace religion\no\t💄\tlipstick\tcosmetics date makeup\no\t💍\tring\tdiamond engaged engagement married romance shiny sparkling wedding\no\t💎\tgem stone\tdiamond engagement jewel money romance wedding\no\t🔇\tmuted speaker\tmute quiet silent sound\no\t🔈️\tspeaker low volume\tsoft sound\no\t🔉\tspeaker medium volume\tsound\no\t🔊\tspeaker high volume\tloud music sound\no\t📢\tloudspeaker\taddress communication loud public sound\no\t📣\tmegaphone\tcheering sound mega\no\t📯\tpostal horn\tpost\no\t🔔\tbell\tbreak church sound\no\t🔕\tbell with slash\tforbidden mute no not prohibited quiet silent sound\no\t🎼\tmusical score\tmusic note\no\t🎵\tmusical note\tmusic sound\no\t🎶\tmusical notes\tmusic note sound\no\t🎙️\tstudio microphone\tmic music\no\t🎚️\tlevel slider\tmusic\no\t🎛️\tcontrol knobs\tmusic\no\t🎤\tmicrophone\tkaraoke mic music sing sound\no\t🎧️\theadphone\tearbud sound headphones\no\t📻️\tradio\tentertainment tbt video\no\t🎷\tsaxophone\tinstrument music sax\no\t🪗\taccordion\tbox concertina instrument music squeeze squeezebox\no\t🎸\tguitar\tinstrument music strat\no\t🎹\tmusical keyboard\tinstrument music piano\no\t🎺\ttrumpet\tinstrument music\no\t🎻\tviolin\tinstrument music\no\t🪕\tbanjo\tmusic stringed\no\t🥁\tdrum\tdrumsticks music\no\t🪘\tlong drum\tbeat conga instrument rhythm\no\t🪇\tmaracas\tcha dance instrument music party percussion rattle shake shaker\no\t🪈\tflute\tband fife flautist instrument marching music orchestra piccolo pipe recorder woodwind\no\t📱\tmobile phone\tcell communication telephone iphone\no\t📲\tmobile phone with arrow\tbuild call cell communication receive telephone calling\no\t☎️\ttelephone\tphone\no\t📞\ttelephone receiver\tcommunication phone voip\no\t📟️\tpager\tcommunication\no\t📠\tfax machine\tcommunication\no\t🔋\tbattery\t\no\t🪫\tlow battery\tdrained electronic energy power\no\t🔌\telectric plug\telectricity\no\t💻️\tlaptop\tcomputer office pc personal\no\t🖥️\tdesktop computer\tmonitor\no\t🖨️\tprinter\tcomputer\no\t⌨️\tkeyboard\tcomputer\no\t🖱️\tcomputer mouse\t\no\t🖲️\ttrackball\tcomputer\no\t💽\tcomputer disk\tminidisk optical minidisc\no\t💾\tfloppy disk\tcomputer\no\t💿️\toptical disk\tblu ray cd computer dvd\no\t📀\tdvd\tblu ray cd computer disk optical\no\t🧮\tabacus\tcalculation calculator\no\t🎥\tmovie camera\tbollywood cinema film hollywood record\no\t🎞️\tfilm frames\tcinema movie strip\no\t📽️\tfilm projector\tcinema movie video\no\t🎬️\tclapper board\taction movie\no\t📺️\ttelevision\ttv video\no\t📷️\tcamera\tphoto selfie snap tbt trip video\no\t📸\tcamera with flash\tvideo\no\t📹️\tvideo camera\tcamcorder tbt\no\t📼\tvideocassette\told school tape vcr vhs video\no\t🔍️\tmagnifying glass tilted left\tlab pointing science search tool mag\no\t🔎\tmagnifying glass tilted right\tcontact lab pointing science search tool mag\no\t🕯️\tcandle\tlight\no\t💡\tlight bulb\tcomic electric idea\no\t🔦\tflashlight\telectric light tool torch\no\t🏮\tred paper lantern\tbar light restaurant izakaya\no\t🪔\tdiya lamp\tlight oil\no\t📔\tnotebook with decorative cover\tbook decorated education school writing\no\t📕\tclosed book\teducation\no\t📖\topen book\teducation fantasy knowledge library novels reading\no\t📗\tgreen book\teducation fantasy library reading\no\t📘\tblue book\teducation fantasy library reading\no\t📙\torange book\teducation fantasy library reading\no\t📚️\tbooks\tbook education fantasy knowledge library novels reading school study\no\t📓\tnotebook\t\no\t📒\tledger\tnotebook\no\t📃\tpage with curl\tdocument paper\no\t📜\tscroll\tpaper\no\t📄\tpage facing up\tdocument paper\no\t📰\tnewspaper\tcommunication news paper\no\t🗞️\trolled up newspaper\tnews paper roll\no\t📑\tbookmark tabs\tmark marker\no\t🔖\tbookmark\tmark\no\t🏷️\tlabel\ttag\no\t💰️\tmoney bag\tbank bet billion cash cost dollar gold million moneybag paid paying pot rich win\no\t🪙\tcoin\tdollar euro gold metal money rich silver treasure\no\t💴\tyen banknote\tbank bill currency money note\no\t💵\tdollar banknote\tbank bill currency money note\no\t💶\teuro banknote\t100 bank bill currency money note rich\no\t💷\tpound banknote\tbank bill billion cash currency money note pounds\no\t💸\tmoney with wings\tbank banknote bill billion cash dollar fly million note pay\no\t💳️\tcredit card\tbank cash charge money pay\no\t🧾\treceipt\taccounting bookkeeping evidence invoice proof\no\t💹\tchart increasing with yen\tbank currency graph growth market money rise trend upward\no\t✉️\tenvelope\te mail email letter\no\t📧\te mail\temail letter\no\t📨\tincoming envelope\tdelivering e mail email letter receive sent\no\t📩\tenvelope with arrow\tcommunication down e mail email letter outgoing send sent\no\t📤️\toutbox tray\tbox email letter mail sent\no\t📥️\tinbox tray\tbox email letter mail receive zero\no\t📦️\tpackage\tbox communication delivery parcel shipping\no\t📫️\tclosed mailbox with raised flag\tcommunication mail postbox\no\t📪️\tclosed mailbox with lowered flag\tmail postbox\no\t📬️\topen mailbox with raised flag\tmail postbox\no\t📭️\topen mailbox with lowered flag\tmail postbox no\no\t📮\tpostbox\tmail mailbox\no\t🗳️\tballot box with ballot\t\no\t✏️\tpencil\tpencil2\no\t✒️\tblack nib\tpen\no\t🖋️\tfountain pen\t\no\t🖊️\tpen\tballpoint\no\t🖌️\tpaintbrush\tpainting\no\t🖍️\tcrayon\t\no\t📝\tmemo\tcommunication media notes pencil\no\t💼\tbriefcase\toffice\no\t📁\tfile folder\t\no\t📂\topen file folder\t\no\t🗂️\tcard index dividers\t\no\t📅\tcalendar\tdate\no\t📆\ttear off calendar\t\no\t🗒️\tspiral notepad\tnote pad\no\t🗓️\tspiral calendar\tpad\no\t📇\tcard index\told rolodex school\no\t📈\tchart increasing\tdata graph growth right trend up upward with upwards\no\t📉\tchart decreasing\tdata down downward graph negative trend with downwards\no\t📊\tbar chart\tdata graph\no\t📋️\tclipboard\tdo list notes\no\t📌\tpushpin\tcollage pin\no\t📍\tround pushpin\tlocation map pin\no\t📎\tpaperclip\t\no\t🖇️\tlinked paperclips\tlink paperclip\no\t📏\tstraight ruler\tangle edge math straightedge\no\t📐\ttriangular ruler\tangle math rule set slide triangle\no\t✂️\tscissors\tcut cutting paper tool\no\t🗃️\tcard file box\t\no\t🗄️\tfile cabinet\tfiling paper\no\t🗑️\twastebasket\tcan garbage trash waste\no\t🔒️\tlocked\tclosed lock private\no\t🔓️\tunlocked\tcracked lock open unlock\no\t🔏\tlocked with pen\tink lock nib privacy\no\t🔐\tlocked with key\tbike closed lock secure\no\t🔑\tkey\tkeys lock major password unlock\no\t🗝️\told key\tclue lock\no\t🔨\thammer\thome improvement repairs tool\no\t🪓\taxe\tax chop hatchet split wood\no\t⛏️\tpick\thammer mining tool\no\t⚒️\thammer and pick\ttool\no\t🛠️\thammer and wrench\tspanner tool\no\t🗡️\tdagger\tknife weapon\no\t⚔️\tcrossed swords\tweapon\no\t💣️\tbomb\tboom comic dangerous explosion hot\no\t🪃\tboomerang\trebound repercussion weapon\no\t🏹\tbow and arrow\tarcher archery sagittarius tool weapon zodiac\no\t🛡️\tshield\tweapon\no\t🪚\tcarpentry saw\tcarpenter cut lumber tool trim\no\t🔧\twrench\thome improvement spanner tool\no\t🪛\tscrewdriver\tflathead handy screw tool\no\t🔩\tnut and bolt\thome improvement tool\no\t⚙️\tgear\tcog cogwheel tool\no\t🗜️\tclamp\tcompress tool vice\no\t⚖️\tbalance scale\tjustice libra scales tool weight zodiac\no\t🦯\twhite cane\taccessibility blind probing\no\t🔗\tlink\tlinks\no\t⛓️‍💥\tbroken chain\tbreak breaking cuffs freedom\no\t⛓️\tchains\tchain\no\t🪝\thook\tcatch crook curve ensnare point selling\no\t🧰\ttoolbox\tbox chest mechanic red tool\no\t🧲\tmagnet\tattraction horseshoe magnetic negative positive shape u\no\t🪜\tladder\tclimb rung step\no\t⚗️\talembic\tchemistry tool\no\t🧪\ttest tube\tchemist chemistry experiment lab science\no\t🧫\tpetri dish\tbacteria biologist biology culture lab\no\t🧬\tdna\tbiologist evolution gene genetics life\no\t🔬\tmicroscope\texperiment lab science tool\no\t🔭\ttelescope\tcontact extraterrestrial science tool\no\t📡\tsatellite antenna\taliens contact dish science\no\t💉\tsyringe\tdoctor flu medicine needle shot sick tool vaccination\no\t🩸\tdrop of blood\tbleed donation injury medicine menstruation\no\t💊\tpill\tdoctor drugs medicated medicine pills sick vitamin\no\t🩹\tadhesive bandage\t\no\t🩼\tcrutch\taid cane disability help hurt injured mobility stick\no\t🩺\tstethoscope\tdoctor heart medicine\no\t🩻\tx ray\tbones doctor medical skeleton skull xray\no\t🚪\tdoor\tback closet front\no\t🛗\televator\taccessibility hoist lift\no\t🪞\tmirror\tmakeup reflection reflector speculum\no\t🪟\twindow\tair frame fresh opening transparent view\no\t🛏️\tbed\thotel sleep\no\t🛋️\tcouch and lamp\thotel\no\t🪑\tchair\tseat sit\no\t🚽\ttoilet\tbathroom\no\t🪠\tplunger\tcup force plumber poop suction toilet\no\t🚿\tshower\twater\no\t🛁\tbathtub\tbath\no\t🪤\tmouse trap\tbait cheese lure mousetrap snare\no\t🪒\trazor\tsharp shave\no\t🧴\tlotion bottle\tmoisturizer shampoo sunscreen\no\t🧷\tsafety pin\tdiaper punk rock\no\t🧹\tbroom\tcleaning sweeping witch\no\t🧺\tbasket\tfarming laundry picnic\no\t🧻\troll of paper\ttoilet towels\no\t🪣\tbucket\tcask pail vat\no\t🧼\tsoap\tbar bathing clean cleaning lather soapdish\no\t🫧\tbubbles\tbubble burp clean floating pearl soap underwater\no\t🪥\ttoothbrush\tbathroom brush clean dental hygiene teeth toiletry\no\t🧽\tsponge\tabsorbing cleaning porous soak\no\t🧯\tfire extinguisher\textinguish quench\no\t🛒\tshopping cart\ttrolley\no\t🚬\tcigarette\tsmoking\no\t⚰️\tcoffin\tdead death vampire\no\t🪦\theadstone\tcemetery dead grave graveyard memorial rip tomb tombstone\no\t⚱️\tfuneral urn\tashes death\no\t🧿\tnazar amulet\tbead blue charm evil eye talisman\no\t🪬\thamsa\tamulet fatima fortune guide hand mary miriam palm protect protection\no\t🗿\tmoai\tface moyai statue stoneface travel\no\t🪧\tplacard\tcard demonstration notice picket plaque protest sign\no\t🪪\tidentification card\tcredentials document id license security\no\t🏧\tatm sign\tautomated bank cash money teller\no\t🚮\tlitter in bin sign\tlitterbin put its place\no\t🚰\tpotable water\tdrinking\no\t♿️\twheelchair symbol\taccess handicap\no\t🚹️\tmen s room\tbathroom lavatory man restroom toilet wc mens\no\t🚺️\twomen s room\tbathroom lavatory restroom toilet wc woman womens\no\t🚻\trestroom\tbathroom lavatory toilet wc\no\t🚼️\tbaby symbol\tchanging\no\t🚾\twater closet\tbathroom lavatory restroom toilet wc\no\t🛂\tpassport control\t\no\t🛃\tcustoms\tpacking\no\t🛄\tbaggage claim\tarrived bags case checked journey packing plane ready travel trip\no\t🛅\tleft luggage\tbaggage case locker\no\t⚠️\twarning\tcaution\no\t🚸\tchildren crossing\tchild pedestrian traffic\no\t⛔️\tno entry\tdo fail forbidden not pass prohibited traffic\no\t🚫\tprohibited\tentry forbidden no not smoke sign\no\t🚳\tno bicycles\tbicycle bike forbidden not prohibited\no\t🚭️\tno smoking\tforbidden not prohibited smoke\no\t🚯\tno littering\tforbidden litter not prohibited do\no\t🚱\tnon potable water\tdry drinking prohibited\no\t🚷\tno pedestrians\tforbidden not pedestrian prohibited\no\t📵\tno mobile phones\tcell forbidden not phone prohibited telephone\no\t🔞\tno one under eighteen\t18 age forbidden not prohibited restriction underage\no\t☢️\tradioactive\tsign\no\t☣️\tbiohazard\tsign\no\t⬆️\tup arrow\tcardinal direction north\no\t↗️\tup right arrow\tdirection intercardinal northeast upper\no\t➡️\tright arrow\tcardinal direction east\no\t↘️\tdown right arrow\tdirection intercardinal southeast lower\no\t⬇️\tdown arrow\tcardinal direction south\no\t↙️\tdown left arrow\tdirection intercardinal southwest lower\no\t⬅️\tleft arrow\tcardinal direction west\no\t↖️\tup left arrow\tdirection intercardinal northwest upper\no\t↕️\tup down arrow\t\no\t↔️\tleft right arrow\t\no\t↩️\tright arrow curving left\tleftwards with hook\no\t↪️\tleft arrow curving right\thook\no\t⤴️\tright arrow curving up\theading\no\t⤵️\tright arrow curving down\theading\no\t🔃\tclockwise vertical arrows\tarrow refresh reload\no\t🔄\tcounterclockwise arrows button\tagain anticlockwise arrow deja refresh rewindershins vu\no\t🔙\tback arrow\t\no\t🔚\tend arrow\t\no\t🔛\ton arrow\tmark\no\t🔜\tsoon arrow\tbrb omw\no\t🔝\ttop arrow\thomie up\no\t🛐\tplace of worship\tpray religion\no\t⚛️\tatom symbol\tatheist\no\t🕉️\tom\thindu religion\no\t✡️\tstar of david\tjew jewish judaism religion\no\t☸️\twheel of dharma\tbuddhist religion\no\t☯️\tyin yang\tdifficult lives religion tao taoist total yinyang\no\t✝️\tlatin cross\tchrist christian religion\no\t☦️\torthodox cross\tchristian religion\no\t☪️\tstar and crescent\tislam muslim ramadan religion\no\t☮️\tpeace symbol\thealing peaceful\no\t🕎\tmenorah\tcandelabrum candlestick hanukkah jewish judaism religion\no\t🔯\tdotted six pointed star\tfortune jewish judaism\no\t🪯\tkhanda\tdeg fateh khalsa religion sikh sikhism tegh\no\t♈️\taries\thoroscope ram zodiac\no\t♉️\ttaurus\tbull horoscope ox zodiac\no\t♊️\tgemini\thoroscope twins zodiac\no\t♋️\tcancer\tcrab horoscope zodiac\no\t♌️\tleo\thoroscope lion zodiac\no\t♍️\tvirgo\thoroscope zodiac\no\t♎️\tlibra\tbalance horoscope justice scales zodiac\no\t♏️\tscorpio\thoroscope scorpion scorpius zodiac\no\t♐️\tsagittarius\tarcher horoscope zodiac\no\t♑️\tcapricorn\tgoat horoscope zodiac\no\t♒️\taquarius\tbearer horoscope water zodiac\no\t♓️\tpisces\tfish horoscope zodiac\no\t⛎️\tophiuchus\tbearer serpent snake zodiac\no\t🔀\tshuffle tracks button\tarrow crossed twisted rightwards arrows\no\t🔁\trepeat button\tarrow clockwise\no\t🔂\trepeat single button\tarrow clockwise once one\no\t▶️\tplay button\tarrow right triangle forward\no\t⏩️\tfast forward button\tarrow double\no\t⏭️\tnext track button\tarrow scene triangle\no\t⏯️\tplay or pause button\tarrow right triangle\no\t◀️\treverse button\tarrow left triangle backward\no\t⏪️\tfast reverse button\tarrow double rewind\no\t⏮️\tlast track button\tarrow previous scene triangle\no\t🔼\tupwards button\tarrow red up small\no\t⏫️\tfast up button\tarrow double\no\t🔽\tdownwards button\tarrow down red small\no\t⏬️\tfast down button\tarrow double\no\t⏸️\tpause button\tbar double vertical\no\t⏹️\tstop button\tsquare\no\t⏺️\trecord button\tcircle\no\t⏏️\teject button\t\no\t🎦\tcinema\tcamera film movie\no\t🔅\tdim button\tbrightness low\no\t🔆\tbright button\tbrightness light high\no\t📶\tantenna bars\tbar cell communication mobile phone signal telephone strength\no\t🛜\twireless\tbroadband computer connectivity hotspot internet network router smartphone wi fi wifi wlan\no\t📳\tvibration mode\tcell communication mobile phone telephone\no\t📴\tmobile phone off\tcell telephone\no\t♀️\tfemale sign\twoman\no\t♂️\tmale sign\tman\no\t⚧️\ttransgender symbol\t\no\t✖️\tmultiply\tcancel multiplication sign x heavy\no\t➕️\tplus\theavy sign\no\t➖️\tminus\theavy math sign\no\t➗️\tdivide\tdivision heavy math sign\no\t🟰\theavy equals sign\tanswer equal equality math\no\t♾️\tinfinity\tforever unbounded universal\no\t‼️\tdouble exclamation mark\tbangbang punctuation\no\t⁉️\texclamation question mark\tinterrobang punctuation\no\t❓️\tred question mark\tpunctuation\no\t❔️\twhite question mark\toutlined punctuation grey\no\t❕️\twhite exclamation mark\toutlined punctuation grey\no\t❗️\tred exclamation mark\tpunctuation heavy\no\t〰️\twavy dash\tpunctuation\no\t💱\tcurrency exchange\tbank money\no\t💲\theavy dollar sign\tbillion cash charge currency million money pay\no\t⚕️\tmedical symbol\taesculapius medicine staff\no\t♻️\trecycling symbol\trecycle\no\t⚜️\tfleur de lis\tknights\no\t🔱\ttrident emblem\tanchor poseidon ship tool\no\t📛\tname badge\t\no\t🔰\tjapanese symbol for beginner\tchevron green leaf tool yellow\no\t⭕️\thollow red circle\theavy large o\no\t✅️\tcheck mark button\tchecked checkmark complete completed done fixed tick white\no\t☑️\tcheck box with check\tballot checked done off tick\no\t✔️\tcheck mark\tchecked checkmark done heavy tick\no\t❌️\tcross mark\tcancel multiplication multiply x\no\t❎️\tcross mark button\tmultiplication multiply square x negative squared\no\t➰️\tcurly loop\tcurl\no\t➿️\tdouble curly loop\tcurl\no\t〽️\tpart alternation mark\t\no\t✳️\teight spoked asterisk\t\no\t✴️\teight pointed star\tblack\no\t❇️\tsparkle\t\no\t©️\tcopyright\tc\no\t®️\tregistered\tr\no\t™️\ttrade mark\ttm trademark\no\t#️⃣\tkeycap\thash\no\t*️⃣\tkeycap\tasterisk\no\t0️⃣\tkeycap 0\tzero\no\t1️⃣\tkeycap 1\tone\no\t2️⃣\tkeycap 2\ttwo\no\t3️⃣\tkeycap 3\tthree\no\t4️⃣\tkeycap 4\tfour\no\t5️⃣\tkeycap 5\tfive\no\t6️⃣\tkeycap 6\tsix\no\t7️⃣\tkeycap 7\tseven\no\t8️⃣\tkeycap 8\teight\no\t9️⃣\tkeycap 9\tnine\no\t🔟\tkeycap 10\tten\no\t🔠\tinput latin uppercase\tabcd letters capital\no\t🔡\tinput latin lowercase\tabcd letters\no\t🔢\tinput numbers\t1234\no\t🔣\tinput symbols\t\no\t🔤\tinput latin letters\tabc alphabet\no\t🅰️\ta button blood type\t\no\t🆎\tab button blood type\t\no\t🅱️\tb button blood type\t\no\t🆑\tcl button\t\no\t🆒\tcool button\t\no\t🆓\tfree button\t\no\tℹ️\tinformation\ti source\no\t🆔\tid button\tidentity\no\tⓂ️\tcircled m\tcircle\no\t🆕\tnew button\t\no\t🆖\tng button\t\no\t🅾️\to button blood type\to2\no\t🆗\tok button\tokay\no\t🅿️\tp button\tparking\no\t🆘\tsos button\thelp\no\t🆙\tup button\tmark\no\t🆚\tvs button\tversus\no\t🈁\tjapanese here button\tkatakana koko\no\t🈂️\tjapanese service charge button\tkatakana sa\no\t🈷️\tjapanese monthly amount button\tideograph u6708\no\t🈶\tjapanese not free of charge button\tideograph u6709\no\t🈯️\tjapanese reserved button\tideograph u6307\no\t🉐\tjapanese bargain button\tideograph advantage\no\t🈹\tjapanese discount button\tideograph u5272\no\t🈚️\tjapanese free of charge button\tideograph u7121\no\t🈲\tjapanese prohibited button\tideograph u7981\no\t🉑\tjapanese acceptable button\tideograph accept\no\t🈸\tjapanese application button\tideograph u7533\no\t🈴\tjapanese passing grade button\tideograph u5408\no\t🈳\tjapanese vacancy button\tideograph u7a7a\no\t㊗️\tjapanese congratulations button\tideograph\no\t㊙️\tjapanese secret button\tideograph\no\t🈺\tjapanese open for business button\tideograph u55b6\no\t🈵\tjapanese no vacancy button\tideograph u6e80\no\t🔴\tred circle\tgeometric\no\t🟠\torange circle\t\no\t🟡\tyellow circle\t\no\t🟢\tgreen circle\t\no\t🔵\tblue circle\tgeometric large\no\t🟣\tpurple circle\t\no\t🟤\tbrown circle\t\no\t⚫️\tblack circle\tgeometric\no\t⚪️\twhite circle\tgeometric\no\t🟥\tred square\tcard penalty\no\t🟧\torange square\t\no\t🟨\tyellow square\tcard penalty\no\t🟩\tgreen square\t\no\t🟦\tblue square\t\no\t🟪\tpurple square\t\no\t🟫\tbrown square\t\no\t⬛️\tblack large square\tgeometric\no\t⬜️\twhite large square\tgeometric\no\t◼️\tblack medium square\tgeometric\no\t◻️\twhite medium square\tgeometric\no\t◾️\tblack medium small square\tgeometric\no\t◽️\twhite medium small square\tgeometric\no\t▪️\tblack small square\tgeometric\no\t▫️\twhite small square\tgeometric\no\t🔶\tlarge orange diamond\tgeometric\no\t🔷\tlarge blue diamond\tgeometric\no\t🔸\tsmall orange diamond\tgeometric\no\t🔹\tsmall blue diamond\tgeometric\no\t🔺\tred triangle pointed up\tgeometric small\no\t🔻\tred triangle pointed down\tgeometric small\no\t💠\tdiamond with a dot\tcomic geometric shape inside\no\t🔘\tradio button\tgeometric\no\t🔳\twhite square button\tgeometric outlined\no\t🔲\tblack square button\tgeometric\ng\t🏁\tchequered flag\tcheckered finish flags game race racing sport win\ng\t🚩\ttriangular flag\tconstruction golf post on\ng\t🎌\tcrossed flags\tcelebration cross japanese\ng\t🏴\tblack flag\twaving\ng\t🏳️\twhite flag\twaving\ng\t🏳️‍🌈\trainbow flag\tbisexual gay genderqueer glbt glbtq lesbian lgbt lgbtq lgbtqia pride queer trans transgender\ng\t🏳️‍⚧️\ttransgender flag\tblue light pink white\ng\t🏴‍☠️\tpirate flag\tjolly plunder roger treasure\ng\t🇦🇨\tflag ascension island\tac\ng\t🇦🇩\tflag andorra\tad\ng\t🇦🇪\tflag united arab emirates\tae\ng\t🇦🇫\tflag afghanistan\taf\ng\t🇦🇬\tflag antigua barbuda\tag\ng\t🇦🇮\tflag anguilla\tai\ng\t🇦🇱\tflag albania\tal\ng\t🇦🇲\tflag armenia\tam\ng\t🇦🇴\tflag angola\tao\ng\t🇦🇶\tflag antarctica\taq\ng\t🇦🇷\tflag argentina\tar\ng\t🇦🇸\tflag american samoa\tas\ng\t🇦🇹\tflag austria\tat\ng\t🇦🇺\tflag australia\tau\ng\t🇦🇼\tflag aruba\taw\ng\t🇦🇽\tflag land islands\tax aland\ng\t🇦🇿\tflag azerbaijan\taz\ng\t🇧🇦\tflag bosnia herzegovina\tba\ng\t🇧🇧\tflag barbados\tbb\ng\t🇧🇩\tflag bangladesh\tbd\ng\t🇧🇪\tflag belgium\tbe\ng\t🇧🇫\tflag burkina faso\tbf\ng\t🇧🇬\tflag bulgaria\tbg\ng\t🇧🇭\tflag bahrain\tbh\ng\t🇧🇮\tflag burundi\tbi\ng\t🇧🇯\tflag benin\tbj\ng\t🇧🇱\tflag st barth lemy\tbl barthelemy\ng\t🇧🇲\tflag bermuda\tbm\ng\t🇧🇳\tflag brunei\tbn\ng\t🇧🇴\tflag bolivia\tbo\ng\t🇧🇶\tflag caribbean netherlands\tbq\ng\t🇧🇷\tflag brazil\tbr\ng\t🇧🇸\tflag bahamas\tbs\ng\t🇧🇹\tflag bhutan\tbt\ng\t🇧🇻\tflag bouvet island\tbv\ng\t🇧🇼\tflag botswana\tbw\ng\t🇧🇾\tflag belarus\tby\ng\t🇧🇿\tflag belize\tbz\ng\t🇨🇦\tflag canada\tca\ng\t🇨🇨\tflag cocos keeling islands\tcc\ng\t🇨🇩\tflag congo kinshasa\tcd\ng\t🇨🇫\tflag central african republic\tcf\ng\t🇨🇬\tflag congo brazzaville\tcg\ng\t🇨🇭\tflag switzerland\tch\ng\t🇨🇮\tflag c te d ivoire\tci cote divoire\ng\t🇨🇰\tflag cook islands\tck\ng\t🇨🇱\tflag chile\tcl\ng\t🇨🇲\tflag cameroon\tcm\ng\t🇨🇳\tflag china\tcn\ng\t🇨🇴\tflag colombia\tco\ng\t🇨🇵\tflag clipperton island\tcp\ng\t🇨🇷\tflag costa rica\tcr\ng\t🇨🇺\tflag cuba\tcu\ng\t🇨🇻\tflag cape verde\tcv\ng\t🇨🇼\tflag cura ao\tcw curacao\ng\t🇨🇽\tflag christmas island\tcx\ng\t🇨🇾\tflag cyprus\tcy\ng\t🇨🇿\tflag czechia\tcz czech republic\ng\t🇩🇪\tflag germany\tde\ng\t🇩🇬\tflag diego garcia\tdg\ng\t🇩🇯\tflag djibouti\tdj\ng\t🇩🇰\tflag denmark\tdk\ng\t🇩🇲\tflag dominica\tdm\ng\t🇩🇴\tflag dominican republic\tdo\ng\t🇩🇿\tflag algeria\tdz\ng\t🇪🇦\tflag ceuta melilla\tea\ng\t🇪🇨\tflag ecuador\tec\ng\t🇪🇪\tflag estonia\tee\ng\t🇪🇬\tflag egypt\teg\ng\t🇪🇭\tflag western sahara\teh\ng\t🇪🇷\tflag eritrea\ter\ng\t🇪🇸\tflag spain\tes\ng\t🇪🇹\tflag ethiopia\tet\ng\t🇪🇺\tflag european union\teu\ng\t🇫🇮\tflag finland\tfi\ng\t🇫🇯\tflag fiji\tfj\ng\t🇫🇰\tflag falkland islands\tfk\ng\t🇫🇲\tflag micronesia\tfm\ng\t🇫🇴\tflag faroe islands\tfo\ng\t🇫🇷\tflag france\tfr\ng\t🇬🇦\tflag gabon\tga\ng\t🇬🇧\tflag united kingdom\tgb uk\ng\t🇬🇩\tflag grenada\tgd\ng\t🇬🇪\tflag georgia\tge\ng\t🇬🇫\tflag french guiana\tgf\ng\t🇬🇬\tflag guernsey\tgg\ng\t🇬🇭\tflag ghana\tgh\ng\t🇬🇮\tflag gibraltar\tgi\ng\t🇬🇱\tflag greenland\tgl\ng\t🇬🇲\tflag gambia\tgm\ng\t🇬🇳\tflag guinea\tgn\ng\t🇬🇵\tflag guadeloupe\tgp\ng\t🇬🇶\tflag equatorial guinea\tgq\ng\t🇬🇷\tflag greece\tgr\ng\t🇬🇸\tflag south georgia south sandwich islands\tgs\ng\t🇬🇹\tflag guatemala\tgt\ng\t🇬🇺\tflag guam\tgu\ng\t🇬🇼\tflag guinea bissau\tgw\ng\t🇬🇾\tflag guyana\tgy\ng\t🇭🇰\tflag hong kong sar china\thk\ng\t🇭🇲\tflag heard mcdonald islands\thm\ng\t🇭🇳\tflag honduras\thn\ng\t🇭🇷\tflag croatia\thr\ng\t🇭🇹\tflag haiti\tht\ng\t🇭🇺\tflag hungary\thu\ng\t🇮🇨\tflag canary islands\tic\ng\t🇮🇩\tflag indonesia\tid\ng\t🇮🇪\tflag ireland\tie\ng\t🇮🇱\tflag israel\til\ng\t🇮🇲\tflag isle of man\tim\ng\t🇮🇳\tflag india\tin\ng\t🇮🇴\tflag british indian ocean territory\tio\ng\t🇮🇶\tflag iraq\tiq\ng\t🇮🇷\tflag iran\tir\ng\t🇮🇸\tflag iceland\tis\ng\t🇮🇹\tflag italy\tit\ng\t🇯🇪\tflag jersey\tje\ng\t🇯🇲\tflag jamaica\tjm\ng\t🇯🇴\tflag jordan\tjo\ng\t🇯🇵\tflag japan\tjp\ng\t🇰🇪\tflag kenya\tke\ng\t🇰🇬\tflag kyrgyzstan\tkg\ng\t🇰🇭\tflag cambodia\tkh\ng\t🇰🇮\tflag kiribati\tki\ng\t🇰🇲\tflag comoros\tkm\ng\t🇰🇳\tflag st kitts nevis\tkn\ng\t🇰🇵\tflag north korea\tkp\ng\t🇰🇷\tflag south korea\tkr\ng\t🇰🇼\tflag kuwait\tkw\ng\t🇰🇾\tflag cayman islands\tky\ng\t🇰🇿\tflag kazakhstan\tkz\ng\t🇱🇦\tflag laos\tla\ng\t🇱🇧\tflag lebanon\tlb\ng\t🇱🇨\tflag st lucia\tlc\ng\t🇱🇮\tflag liechtenstein\tli\ng\t🇱🇰\tflag sri lanka\tlk\ng\t🇱🇷\tflag liberia\tlr\ng\t🇱🇸\tflag lesotho\tls\ng\t🇱🇹\tflag lithuania\tlt\ng\t🇱🇺\tflag luxembourg\tlu\ng\t🇱🇻\tflag latvia\tlv\ng\t🇱🇾\tflag libya\tly\ng\t🇲🇦\tflag morocco\tma\ng\t🇲🇨\tflag monaco\tmc\ng\t🇲🇩\tflag moldova\tmd\ng\t🇲🇪\tflag montenegro\tme\ng\t🇲🇫\tflag st martin\tmf\ng\t🇲🇬\tflag madagascar\tmg\ng\t🇲🇭\tflag marshall islands\tmh\ng\t🇲🇰\tflag north macedonia\tmk\ng\t🇲🇱\tflag mali\tml\ng\t🇲🇲\tflag myanmar burma\tmm\ng\t🇲🇳\tflag mongolia\tmn\ng\t🇲🇴\tflag macao sar china\tmo macau\ng\t🇲🇵\tflag northern mariana islands\tmp\ng\t🇲🇶\tflag martinique\tmq\ng\t🇲🇷\tflag mauritania\tmr\ng\t🇲🇸\tflag montserrat\tms\ng\t🇲🇹\tflag malta\tmt\ng\t🇲🇺\tflag mauritius\tmu\ng\t🇲🇻\tflag maldives\tmv\ng\t🇲🇼\tflag malawi\tmw\ng\t🇲🇽\tflag mexico\tmx\ng\t🇲🇾\tflag malaysia\tmy\ng\t🇲🇿\tflag mozambique\tmz\ng\t🇳🇦\tflag namibia\tna\ng\t🇳🇨\tflag new caledonia\tnc\ng\t🇳🇪\tflag niger\tne\ng\t🇳🇫\tflag norfolk island\tnf\ng\t🇳🇬\tflag nigeria\tng\ng\t🇳🇮\tflag nicaragua\tni\ng\t🇳🇱\tflag netherlands\tnl\ng\t🇳🇴\tflag norway\tno\ng\t🇳🇵\tflag nepal\tnp\ng\t🇳🇷\tflag nauru\tnr\ng\t🇳🇺\tflag niue\tnu\ng\t🇳🇿\tflag new zealand\tnz\ng\t🇴🇲\tflag oman\tom\ng\t🇵🇦\tflag panama\tpa\ng\t🇵🇪\tflag peru\tpe\ng\t🇵🇫\tflag french polynesia\tpf\ng\t🇵🇬\tflag papua new guinea\tpg\ng\t🇵🇭\tflag philippines\tph\ng\t🇵🇰\tflag pakistan\tpk\ng\t🇵🇱\tflag poland\tpl\ng\t🇵🇲\tflag st pierre miquelon\tpm\ng\t🇵🇳\tflag pitcairn islands\tpn\ng\t🇵🇷\tflag puerto rico\tpr\ng\t🇵🇸\tflag palestinian territories\tps\ng\t🇵🇹\tflag portugal\tpt\ng\t🇵🇼\tflag palau\tpw\ng\t🇵🇾\tflag paraguay\tpy\ng\t🇶🇦\tflag qatar\tqa\ng\t🇷🇪\tflag r union\tre reunion\ng\t🇷🇴\tflag romania\tro\ng\t🇷🇸\tflag serbia\trs\ng\t🇷🇺\tflag russia\tru\ng\t🇷🇼\tflag rwanda\trw\ng\t🇸🇦\tflag saudi arabia\tsa\ng\t🇸🇧\tflag solomon islands\tsb\ng\t🇸🇨\tflag seychelles\tsc\ng\t🇸🇩\tflag sudan\tsd\ng\t🇸🇪\tflag sweden\tse\ng\t🇸🇬\tflag singapore\tsg\ng\t🇸🇭\tflag st helena\tsh\ng\t🇸🇮\tflag slovenia\tsi\ng\t🇸🇯\tflag svalbard jan mayen\tsj\ng\t🇸🇰\tflag slovakia\tsk\ng\t🇸🇱\tflag sierra leone\tsl\ng\t🇸🇲\tflag san marino\tsm\ng\t🇸🇳\tflag senegal\tsn\ng\t🇸🇴\tflag somalia\tso\ng\t🇸🇷\tflag suriname\tsr\ng\t🇸🇸\tflag south sudan\tss\ng\t🇸🇹\tflag s o tom pr ncipe\tst sao tome principe\ng\t🇸🇻\tflag el salvador\tsv\ng\t🇸🇽\tflag sint maarten\tsx\ng\t🇸🇾\tflag syria\tsy\ng\t🇸🇿\tflag eswatini\tsz swaziland\ng\t🇹🇦\tflag tristan da cunha\tta\ng\t🇹🇨\tflag turks caicos islands\ttc\ng\t🇹🇩\tflag chad\ttd\ng\t🇹🇫\tflag french southern territories\ttf\ng\t🇹🇬\tflag togo\ttg\ng\t🇹🇭\tflag thailand\tth\ng\t🇹🇯\tflag tajikistan\ttj\ng\t🇹🇰\tflag tokelau\ttk\ng\t🇹🇱\tflag timor leste\ttl\ng\t🇹🇲\tflag turkmenistan\ttm\ng\t🇹🇳\tflag tunisia\ttn\ng\t🇹🇴\tflag tonga\tto\ng\t🇹🇷\tflag t rkiye\ttr\ng\t🇹🇹\tflag trinidad tobago\ttt\ng\t🇹🇻\tflag tuvalu\ttv\ng\t🇹🇼\tflag taiwan\ttw\ng\t🇹🇿\tflag tanzania\ttz\ng\t🇺🇦\tflag ukraine\tua\ng\t🇺🇬\tflag uganda\tug\ng\t🇺🇲\tflag u s outlying islands\tum us\ng\t🇺🇳\tflag united nations\tun\ng\t🇺🇸\tflag united states\tus\ng\t🇺🇾\tflag uruguay\tuy\ng\t🇺🇿\tflag uzbekistan\tuz\ng\t🇻🇦\tflag vatican city\tva\ng\t🇻🇨\tflag st vincent grenadines\tvc\ng\t🇻🇪\tflag venezuela\tve\ng\t🇻🇬\tflag british virgin islands\tvg\ng\t🇻🇮\tflag u s virgin islands\tvi us\ng\t🇻🇳\tflag vietnam\tvn\ng\t🇻🇺\tflag vanuatu\tvu\ng\t🇼🇫\tflag wallis futuna\twf\ng\t🇼🇸\tflag samoa\tws\ng\t🇽🇰\tflag kosovo\txk\ng\t🇾🇪\tflag yemen\tye\ng\t🇾🇹\tflag mayotte\tyt\ng\t🇿🇦\tflag south africa\tza\ng\t🇿🇲\tflag zambia\tzm\ng\t🇿🇼\tflag zimbabwe\tzw\ng\t🏴󠁧󠁢󠁥󠁮󠁧󠁿\tflag england\tgbeng\ng\t🏴󠁧󠁢󠁳󠁣󠁴󠁿\tflag scotland\tgbsct\ng\t🏴󠁧󠁢󠁷󠁬󠁳󠁿\tflag wales\tgbwls";
  const EMOJI_GROUP_KEYS = { p: 'faces', n: 'nature', d: 'food', o: 'objects', g: 'flags' };
  const EMOJI_RECENTS_KEY = 'miplanet_emoji_recents_v1';
  // Four rows of six. Using an emoji moves it to the front; the one unused for
  // the longest drops off the end.
  const EMOJI_RECENTS_MAX = 24;
  const EMOJI_SUPPORT_KEY = 'miplanet_emoji_support_v1';

  // Some devices can't draw the newest emojis or certain flags and would show
  // an empty box or loose letters instead. Each emoji is drawn once on a hidden
  // canvas and hidden from the picker if it can't be shown properly. The
  // result is saved per browser so this only runs once.
  const detectUnsupportedEmojis = (entries) => {
    const cacheKey = `${navigator.userAgent}|${entries.length}`;
    try {
      const saved = JSON.parse(localStorage.getItem(EMOJI_SUPPORT_KEY) || 'null');
      if (saved && saved.key === cacheKey && Array.isArray(saved.bad)) return new Set(saved.bad);
    } catch (_) {}

    const bad = new Set();
    try {
      const size = 32;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return bad;
      const fontFamily = (document.body && window.getComputedStyle(document.body).fontFamily) || 'sans-serif';
      ctx.font = `24px ${fontFamily}, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
      ctx.textBaseline = 'top';
      const drawSignature = (text) => {
        ctx.clearRect(0, 0, size, size);
        ctx.fillText(text, 2, 2);
        const px = ctx.getImageData(0, 0, size, size).data;
        let hash = 0;
        for (let i = 0; i < px.length; i += 4) hash = (hash * 31 + px[i] + px[i + 1] * 3 + px[i + 2] * 7 + px[i + 3] * 11) | 0;
        return hash;
      };
      const refWidth = ctx.measureText('😀').width;
      if (!refWidth) return bad;

      // Two code points nobody has a glyph for give the "missing" box. If the
      // browser adds privacy noise to canvas reads, the two won't match and the
      // box comparison is skipped.
      const missingA = drawSignature('\u{10FFFD}');
      const missingB = drawSignature('\u{10FFFC}');
      const boxCheckUsable = missingA === missingB && missingA === drawSignature('\u{10FFFD}');

      entries.forEach((entry) => {
        const width = ctx.measureText(entry.e).width;
        // A sequence the device can't combine (flags, couples, newer emojis)
        // falls apart into several pieces and comes out much wider.
        if (!width || width > refWidth * 1.6) { bad.add(entry.e); return; }
        if (boxCheckUsable && Array.from(entry.e.replace(/\uFE0F/g, '')).length === 1 &&
            drawSignature(entry.e) === missingA) {
          bad.add(entry.e);
        }
      });
      // If most emojis look unsupported, the check itself isn't working here.
      if (bad.size > entries.length * 0.5) bad.clear();
    } catch (_) {
      bad.clear();
    }
    try { localStorage.setItem(EMOJI_SUPPORT_KEY, JSON.stringify({ key: cacheKey, bad: [...bad] })); } catch (_) {}
    return bad;
  };

  // Common nicknames the official names don't include.
  const EMOJI_NICKNAMES = {
    '🇺🇸': 'usa us america american', '🇬🇧': 'uk britain british england',
    '🇦🇪': 'uae emirates', '🇰🇷': 'korea korean', '🇨🇳': 'chinese', '🇳🇱': 'holland dutch',
    '🇨🇭': 'swiss', '🇩🇪': 'german', '🇫🇷': 'french', '🇲🇽': 'mexican', '🇨🇦': 'canadian',
    '🇯🇵': 'japanese', '🇮🇹': 'italian', '🇪🇸': 'spanish',
    '😂': 'lmao', '🤣': 'lmao rofl', '💀': 'dead lmao', '🙏': 'thanks please pray',
    '👍': 'like yes ok approve', '👎': 'dislike no', '🔥': 'lit hot', '💯': 'hundred perfect', '😭': 'crying sob'
  };

  const buildUnicodeEmojiCatalog = () => {
    const entries = EMOJI_DATA.split('\n').map((line) => {
      const [groupCode, e, label, tags] = line.split('\t');
      const bare = e.replace(/\uFE0F/g, '');
      const extra = `${EMOJI_KEYWORDS[e] || EMOJI_KEYWORDS[bare] || ''} ${EMOJI_NICKNAMES[e] || EMOJI_NICKNAMES[bare] || ''}`;
      const labelWords = label.split(' ').filter(Boolean);
      const otherWords = `${tags || ''} ${extra}`.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
      return { e, g: EMOJI_GROUP_KEYS[groupCode], label, labelWords, otherWords };
    });
    const unsupported = detectUnsupportedEmojis(entries);
    const usable = entries.filter((entry) => !unsupported.has(entry.e));
    const catalog = { all: usable, faces: [], nature: [], food: [], objects: [], flags: [], byEmoji: new Map() };
    usable.forEach((entry) => {
      catalog[entry.g].push(entry);
      catalog.byEmoji.set(entry.e, entry);
    });
    return catalog;
  };

  let cachedEmojiCatalog = null;
  const getEmojiCatalog = () => {
    if (!cachedEmojiCatalog) cachedEmojiCatalog = buildUnicodeEmojiCatalog();
    return cachedEmojiCatalog;
  };

  // Search: every word you type must match. Whole words in the emoji's name
  // rank highest, then the start of a word, then keywords, then partial
  // matches (so "berry" finds 🍓).
  const scoreEmojiEntry = (entry, terms) => {
    let total = 0;
    for (const term of terms) {
      if (entry.e === term) { total += 100; continue; }
      let best = 0;
      for (const w of entry.labelWords) {
        if (w === term) best = Math.max(best, 40);
        else if (w.startsWith(term)) best = Math.max(best, 25);
        else if (term.length >= 3 && w.includes(term)) best = Math.max(best, 8);
      }
      for (const w of entry.otherWords) {
        if (w === term) best = Math.max(best, 30);
        else if (w.startsWith(term)) best = Math.max(best, 12);
        else if (term.length >= 3 && w.includes(term)) best = Math.max(best, 5);
      }
      if (!best) return 0;
      total += best;
    }
    // Shorter names first among equal matches ("cat" before "cat with wry smile").
    return total - entry.labelWords.length * 0.1;
  };

  // Clicks on our emoji buttons are caught at the very top of the page and
  // handled in one place (btn.__mpChoose), which then sends the emoji through
  // the game itself. This guarantees exactly one send per click, never zero
  // and never two.
  if (!window.__mpEmojiChoiceGuard22113) {
    window.__mpEmojiChoiceGuard22113 = true;
    ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'click'].forEach((type) => {
      window.addEventListener(type, (event) => {
        const target = event.target instanceof Element ? event.target.closest('.mp-ios-face-item') : null;
        if (!target) return;
        event.stopImmediatePropagation();
        // Keeps the caret in the chat box instead of moving focus to the button.
        if (type === 'mousedown') event.preventDefault();
        if (type === 'click') {
          event.preventDefault();
          if (typeof target.__mpChoose === 'function') target.__mpChoose();
        }
      }, true);
    });
  }

  // Recently used emojis, remembered between visits.
  const loadEmojiRecents = () => {
    try {
      const list = JSON.parse(localStorage.getItem(EMOJI_RECENTS_KEY) || '[]');
      return Array.isArray(list)
        ? list.filter((r) => r && typeof r.key === 'string').slice(0, EMOJI_RECENTS_MAX)
        : [];
    } catch (_) {
      return [];
    }
  };
  const rememberEmoji = (item) => {
    if (!item || !item.key) return;
    const record = { key: item.key, kind: item.kind, text: item.text || '', src: item.src || '', label: item.label || '' };
    const list = loadEmojiRecents().filter((r) => r.key !== record.key);
    list.unshift(record);
    try { localStorage.setItem(EMOJI_RECENTS_KEY, JSON.stringify(list.slice(0, EMOJI_RECENTS_MAX))); } catch (_) {}
  };

  // Sends an emoji the way the game sends a typed message: put it in the chat
  // box, press the game's own Send, then put back whatever you were typing.
  // It shows overhead and in the chat log like any message, and never stays in
  // the typing bar.
  const sendEmojiThroughGame = (pickerRoot, emojiChar) => {
    const isOutsidePicker = (el) => Boolean(el) && !el.closest('.mp-emoji-search-wrap, .mp-emoji-picker, #mp-emoji-picker, .emoji-picker, .mp-emoji-panel, .emoji-panel');
    const scope = (pickerRoot && (pickerRoot.closest('#phone-pad-chat, #phone-chat, form, .mp-chat-form') || pickerRoot.parentElement)) || document;
    const findIn = (root, selector) => Array.from(root.querySelectorAll(selector)).find(isOutsidePicker) || null;
    const input =
      findIn(scope, 'input[type="text"], input:not([type="hidden"]):not([type="color"]):not([type="checkbox"]):not([type="radio"]):not([type="search"]), textarea') ||
      findIn(document, '#phone-pad-chat input:not([type="search"]), #phone-pad-chat textarea, #phone-chat input:not([type="search"]), #phone-chat textarea');
    if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)) return false;

    // Use the native value setter so frameworks that watch the field notice.
    const setValue = (value) => {
      const proto = input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
      if (setter) setter.call(input, value); else input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    };

    const draft = input.value;
    setValue(emojiChar);

    const form = input.closest('form');
    const btnScope = form || input.closest('#phone-pad-chat, #phone-chat, .mp-chat-form') || input.parentElement || document;
    const sendBtn = Array.from(btnScope.querySelectorAll('button, input[type="submit"]')).find((b) => {
      if (!isOutsidePicker(b) || b.matches('.mp-emoji-toggle')) return false;
      const label = `${b.textContent || ''} ${b.getAttribute('aria-label') || ''} ${b.title || ''} ${b.value || ''}`.trim();
      return b.type === 'submit' || /\bsend\b/i.test(label);
    });

    if (sendBtn) {
      sendBtn.click();
    } else if (form && typeof form.requestSubmit === 'function') {
      form.requestSubmit();
    } else {
      ['keydown', 'keypress', 'keyup'].forEach((type) => {
        input.dispatchEvent(new KeyboardEvent(type, { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true }));
      });
    }

    // Once the game has cleared the box after sending, restore your draft.
    if (draft) {
      const restore = () => {
        if (input.value === '') { setValue(draft); return true; }
        return false;
      };
      window.setTimeout(() => { if (!restore()) window.setTimeout(restore, 250); }, 0);
    }
    return true;
  };

  const insertEmojiIntoChatInput = (pickerRoot, emojiChar) => {
    const scope = (pickerRoot && (pickerRoot.closest('#phone-pad-chat, #phone-chat, form, .mp-chat-form') || pickerRoot.parentElement)) || document;
    // The chat box, never the picker's own search field.
    const isChatField = (el) => Boolean(el) && !el.closest('.mp-emoji-search-wrap, .mp-emoji-picker, #mp-emoji-picker, .emoji-picker, .mp-emoji-panel, .emoji-panel');
    const pickField = (root, selector) => Array.from(root.querySelectorAll(selector)).find(isChatField) || null;
    const input =
      pickField(scope, 'input[type="text"], input:not([type="hidden"]):not([type="color"]):not([type="checkbox"]):not([type="radio"]):not([type="search"]), textarea') ||
      pickField(document, '#phone-pad-chat input:not([type="search"]), #phone-pad-chat textarea, #phone-chat input:not([type="search"]), #phone-chat textarea, input[type="text"], textarea');

    if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
      input.focus();
      const start = typeof input.selectionStart === 'number' ? input.selectionStart : input.value.length;
      const end = typeof input.selectionEnd === 'number' ? input.selectionEnd : input.value.length;
      input.value = input.value.slice(0, start) + emojiChar + input.value.slice(end);
      const nextPos = start + emojiChar.length;
      if (typeof input.setSelectionRange === 'function') {
        input.setSelectionRange(nextPos, nextPos);
      }
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    }

    const editable = scope.querySelector('[contenteditable="true"]') || document.querySelector('[contenteditable="true"]');
    if (editable instanceof HTMLElement) {
      editable.focus();
      document.execCommand('insertText', false, emojiChar);
    }
  };

  const syncDefaultEmojiTabView = (picker, isAllActive) => {
    if (!(picker instanceof HTMLElement)) return;

    const customNodes = new Set([
      picker.querySelector('.mp-ios-faces-tab-bar'),
      picker.querySelector('.mp-emoji-search-wrap'),
      picker.querySelector('.mp-emoji-cat-bar'),
      picker.querySelector('.mp-ios-faces-grid')
    ].filter(Boolean));

    Array.from(picker.children).forEach((child) => {
      if (!(child instanceof HTMLElement) || customNodes.has(child)) return;

      if (isAllActive) {
        child.style.removeProperty('margin-left');
        child.style.removeProperty('margin-right');
        child.style.removeProperty('justify-content');
        child.style.removeProperty('align-content');
        child.style.removeProperty('text-align');
        return;
      }

      const directText = (child.textContent || '').trim();
      const hasEmojiButtons = child.querySelector('button, [role="button"], .emoji-item, .emoji-btn, .mp-emoji');
      if (!hasEmojiButtons && /^emojis?$/i.test(directText)) {
        child.style.setProperty('display', 'none', 'important');
        return;
      }

      child.querySelectorAll('h1, h2, h3, h4, h5, h6, label, p, span, div').forEach((el) => {
        if (!(el instanceof HTMLElement) || customNodes.has(el)) return;
        if (el.querySelector('button, [role="button"], .emoji-item, .emoji-btn, .mp-emoji')) return;
        const txt = (el.textContent || '').trim();
        if (/^emojis?$/i.test(txt)) {
          el.style.setProperty('display', 'none', 'important');
        }
      });

      child.style.setProperty('margin-left', 'auto', 'important');
      child.style.setProperty('margin-right', 'auto', 'important');
      child.style.setProperty('justify-content', 'center', 'important');
      child.style.setProperty('align-content', 'center', 'important');
      child.style.setProperty('text-align', 'center', 'important');
    });
  };

  // ---- Emoji menu placement -------------------------------------------------
  // The emoji menu is always centered over pad chat, on screen, in the game's
  // own vertical spot. It is placed every time it opens and on every resize
  // (nothing cached), and the script checks where it actually landed and
  // corrects any difference. The game may position the menu relative to pad
  // chat rather than the screen; that difference is what used to throw it off.
  const EMOJI_PICKER_SELECTOR = '#mp-emoji-picker, .mp-emoji-picker, .mp-emoji-panel, .emoji-picker, .emoji-panel';
  // The menu counts as open only after you press the emoji button (and until it
  // closes). Before that it is left exactly where and how the game keeps it,
  // so it can't appear by itself on refresh.
  // The game may build a brand-new menu when you open it, so the press itself
  // is remembered briefly: a menu that appears right after your press counts
  // as opened by you. (The mark on existing menus is set a moment later, so
  // the close-on-outside-click check still sees how things were before the
  // press.)
  const EMOJI_OPEN_INTENT_MS = 1500;
  let emojiOpenIntentAt = 0;
  const markEmojiOpenIntent = () => {
    emojiOpenIntentAt = Date.now();
    recheckEmojiPlacementSoon();
    window.setTimeout(() => {
      document.querySelectorAll(EMOJI_PICKER_SELECTOR).forEach((picker) => {
        if (picker.dataset.mpForceClosed !== 'true') picker.dataset.mpUserOpened = 'true';
      });
    }, 0);
  };
  const isEmojiPickerUserOpen = (picker) => {
    if (picker.dataset.mpForceClosed === 'true') return false;
    if (picker.dataset.mpUserOpened === 'true') return true;
    if (Date.now() - emojiOpenIntentAt < EMOJI_OPEN_INTENT_MS) {
      picker.dataset.mpUserOpened = 'true';
      return true;
    }
    return false;
  };
  // Pressing the emoji button while the menu is open means "close": the menu is
  // hidden straight away and the script won't place or show it again, so it
  // can't flash open while the game closes it. (Every press used to count as
  // "open".)
  let emojiPressIsClose = false;
  document.addEventListener('pointerdown', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target || !event.isTrusted) return;
    const toggle = target.closest('.mp-emoji-toggle, [id*="emoji" i][id*="toggle" i], [class*="emoji" i][class*="toggle" i], [aria-label*="emoji" i]');
    if (!toggle || toggle.closest(EMOJI_PICKER_SELECTOR)) return;
    const pickers = Array.from(document.querySelectorAll(EMOJI_PICKER_SELECTOR));
    const openNow = pickers.filter((picker) =>
      picker.dataset.mpUserOpened === 'true' && picker.dataset.mpForceClosed !== 'true' && isElementActuallyShown(picker));
    if (openNow.length) {
      emojiPressIsClose = true;
      emojiOpenIntentAt = 0;
      openNow.forEach((picker) => {
        picker.dataset.mpForceClosed = 'true';
        picker.dataset.mpUserOpened = 'false';
        picker.style.setProperty('visibility', 'hidden', 'important');
        picker.style.setProperty('pointer-events', 'none', 'important');
      });
      window.setTimeout(() => { emojiPressIsClose = false; }, 400);
      return;
    }
    emojiPressIsClose = false;
    markEmojiOpenIntent();
  }, true);

  const placeEmojiPicker = (picker) => {
    if (!(picker instanceof HTMLElement) || !isEmojiPickerUserOpen(picker)) return false;
    if (window.getComputedStyle(picker).display === 'none') return false;
    const first = picker.getBoundingClientRect();
    if (!first.width || !first.height) return false;
    const width = first.width;
    const height = first.height;
    const padChatBox = picker.closest('#phone-pad-chat, #phone-chat') ||
      document.getElementById('phone-pad-chat') || document.getElementById('phone-chat');

    // Horizontal: centered over pad chat.
    const anchor = padChatBox ? (padChatBox.querySelector(':scope > header') || padChatBox) : null;
    let targetLeft = (window.innerWidth - width) / 2;
    if (anchor) {
      const ar = anchor.getBoundingClientRect();
      if (ar.width > 0) targetLeft = ar.left + (ar.width - width) / 2 - 2;
    }
    targetLeft = Math.round(Math.max(8, Math.min(window.innerWidth - width - 8, targetLeft)));

    // Vertical: the menu's bottom edge sits just above pad chat's typing bar,
    // worked out from the menu's FINAL size. (The game used to set the height
    // position itself, from the menu's size at the moment it opened, before
    // this script had made it full size, so the menu grew downward off the
    // screen.)
    const scope = picker.closest('form, .mp-chat-form') || (padChatBox && padChatBox.querySelector('.mp-chat-form, form'));
    const bar = scope || (padChatBox && padChatBox.querySelector('.mp-chat-input-wrap'));
    let targetTop;
    if (bar) {
      const br = bar.getBoundingClientRect();
      targetTop = (br.height ? br.top : first.top + height) - height - 6;
    } else {
      targetTop = first.top;
    }
    targetTop = Math.round(Math.max(8, Math.min(window.innerHeight - height - 8, targetTop)));

    // Set, then check where it actually landed and correct the difference (the
    // game may position the menu relative to pad chat rather than the screen).
    let offset = picker.__mpPlaceOffset || { x: 0, y: 0 };
    if (Math.abs(offset.x) > 4000 || Math.abs(offset.y) > 4000) offset = { x: 0, y: 0 };
    for (let pass = 0; pass < 3; pass++) {
      const wantLeft = `${targetLeft - offset.x}px`;
      const wantTop = `${targetTop - offset.y}px`;
      if (picker.style.getPropertyValue('left') !== wantLeft || picker.style.getPropertyPriority('left') !== 'important') {
        picker.style.setProperty('left', wantLeft, 'important');
      }
      if (picker.style.getPropertyValue('top') !== wantTop || picker.style.getPropertyPriority('top') !== 'important') {
        picker.style.setProperty('top', wantTop, 'important');
      }
      if (picker.style.getPropertyValue('bottom') !== 'auto') picker.style.setProperty('bottom', 'auto', 'important');
      const landed = picker.getBoundingClientRect();
      const dx = Math.round(landed.left) - targetLeft;
      const dy = Math.round(landed.top) - targetTop;
      if (!dx && !dy) break;
      offset = { x: offset.x + dx, y: offset.y + dy };
    }
    picker.__mpPlaceOffset = offset;
    picker.dataset.mpPlacedLeft = picker.style.getPropertyValue('left');
    picker.dataset.mpPlacedTop = picker.style.getPropertyValue('top');
    return true;
  };

  // Right after an open, check the placement a few more times: the game may
  // still move the menu or finish building it a moment later.
  const recheckEmojiPlacementSoon = () => {
    [0, 40, 120, 250, 500, 900].forEach((delay) => {
      window.setTimeout(() => {
        document.querySelectorAll(EMOJI_PICKER_SELECTOR).forEach((picker) => {
          if (isEmojiPickerUserOpen(picker)) placeEmojiPicker(picker);
        });
      }, delay);
    });
  };

  const ensureIosFacesTabInPickers = () => {
    const pickers = Array.from(document.querySelectorAll('#mp-emoji-picker, .mp-emoji-picker, .mp-emoji-panel, .emoji-picker, .emoji-panel'))
      .filter((el) => el instanceof HTMLElement && !isExcluded(el));

    // Build the emoji list only once a picker actually exists.
    const catalog = pickers.length ? getEmojiCatalog() : null;
    const { accent, hoverTint } = getActivePreset();
    const emojiSurface = getSurfaceColor();
    const emojiText = getSurfaceTextColor();
    const emojiInner = getInnerSurfaceColor();
    const emojiField = getFieldSurfaceColor();

    pickers.forEach((picker) => {
      if (!picker.dataset.mpKeepOpenEventsBound) {
        const keepPickerOpenForInsideInteraction = (event) => {
          event.stopPropagation();
        };
        ['pointerdown', 'mousedown', 'click', 'touchstart', 'touchend'].forEach((eventName) => {
          picker.addEventListener(eventName, keepPickerOpenForInsideInteraction, false);
        });
        picker.dataset.mpKeepOpenEventsBound = 'true';
      }
      let tabBar = null;
      let searchWrap = picker.querySelector('.mp-emoji-search-wrap');
      let searchInput = searchWrap ? searchWrap.querySelector('input') : null;
      let clearBtn = searchWrap ? searchWrap.querySelector('button') : null;
      let catBar = picker.querySelector('.mp-emoji-cat-bar');
      let facesGrid = picker.querySelector('.mp-ios-faces-grid');

      if (picker.dataset.mpIosEmojiBuilt !== 'true') {
        let currentCategory = 'all';
        let currentQuery = '';

        searchWrap = document.createElement('div');
        searchWrap.className = 'mp-emoji-search-wrap';

        searchInput = document.createElement('input');
        searchInput.type = 'search';
        searchInput.className = 'mp-emoji-search-input';
        searchInput.placeholder = 'Search...';
        searchInput.setAttribute('aria-label', 'Search...');

        clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'mp-emoji-search-clear';
        clearBtn.textContent = '✕';
        clearBtn.title = 'Clear';

        searchWrap.appendChild(searchInput);
        searchWrap.appendChild(clearBtn);

        catBar = document.createElement('div');
        catBar.className = 'mp-emoji-cat-bar';

        facesGrid = document.createElement('div');
        facesGrid.className = 'mp-ios-faces-grid';

        const collectLiveGameEmojis = () => {
          const nativeChoices = Array.from(
            picker.querySelectorAll('.mp-emoji-grid .mp-emoji-choice, .mp-emoji-grid button, .mp-emoji-choice')
          ).filter((el) => {
            if (!(el instanceof HTMLElement) || isExcluded(el)) return false;
            if (el.closest('.mp-emoji-search-wrap, .mp-emoji-cat-bar, .mp-ios-faces-grid')) return false;
            return true;
          });

          const seen = new Set();
          const items = [];
          nativeChoices.forEach((choiceEl, idx) => {
            const imgEl = choiceEl.tagName === 'IMG' ? choiceEl : choiceEl.querySelector('img');
            const src = (imgEl instanceof HTMLImageElement ? (imgEl.currentSrc || imgEl.getAttribute('src') || '') : '').trim();
            const label = (
              choiceEl.getAttribute('aria-label') ||
              choiceEl.getAttribute('title') ||
              choiceEl.getAttribute('data-emoji') ||
              choiceEl.getAttribute('data-code') ||
              choiceEl.getAttribute('data-name') ||
              (imgEl instanceof HTMLImageElement ? (imgEl.getAttribute('alt') || imgEl.getAttribute('title') || '') : '') ||
              (choiceEl.textContent || '').trim()
            ).trim();
            const key = src || label || `choice-${idx}`;
            if (seen.has(key)) return;
            seen.add(key);

            const searchBlob = `${label} ${src} ${choiceEl.className || ''} game custom miplanet`.toLowerCase();
            items.push({
              kind: 'game',
              key,
              label: label || `Game Emoji ${idx + 1}`,
              src,
              text: src ? '' : (choiceEl.textContent || '').trim(),
              sourceEl: choiceEl,
              searchText: searchBlob
            });
          });
          return items;
        };

        const toUnicodeItem = (entry) => ({
          kind: 'unicode',
          key: `u:${entry.e}`,
          label: entry.label,
          text: entry.e,
          src: '',
          sourceEl: null,
          entry
        });

        const makeSectionLabel = (text) => {
          const label = document.createElement('div');
          label.className = 'mp-emoji-section-label';
          label.textContent = text;
          label.style.cssText = 'grid-column:1/-1;padding:4px 2px 2px;font-size:10px;font-weight:700;letter-spacing:.3px;text-transform:uppercase;';
          return label;
        };

        const renderFilteredEmojis = () => {
          const q = currentQuery.trim().toLowerCase();
          const terms = q.split(/\s+/).filter(Boolean);
          const gameItems = collectLiveGameEmojis();
          picker.dataset.mpGameEmojiCount = String(gameItems.length);

          const sections = [];
          if (terms.length) {
            const scored = [];
            catalog.all.forEach((entry, index) => {
              const score = scoreEmojiEntry(entry, terms);
              if (score > 0) scored.push({ item: toUnicodeItem(entry), score, index });
            });
            gameItems.forEach((item, index) => {
              if (terms.every((t) => item.searchText.includes(t))) scored.push({ item, score: 30, index: -1000 + index });
            });
            scored.sort((a, b) => (b.score - a.score) || (a.index - b.index));
            sections.push({ title: null, items: scored.map((s) => s.item) });
          } else if (currentCategory === 'game') {
            sections.push({ title: null, items: gameItems });
          } else if (currentCategory === 'all') {
            const recentItems = loadEmojiRecents().map((r) => {
              if (r.kind === 'game') return gameItems.find((g) => g.key === r.key) || null;
              const entry = catalog.byEmoji.get(r.text);
              return entry ? toUnicodeItem(entry) : null;
            }).filter(Boolean);
            if (recentItems.length) sections.push({ title: 'Recently used', items: recentItems });
            sections.push({
              title: recentItems.length ? 'All emojis' : null,
              items: [...gameItems, ...catalog.all.map(toUnicodeItem)]
            });
          } else {
            sections.push({ title: null, items: (catalog[currentCategory] || catalog.all).map(toUnicodeItem) });
          }

          const frag = document.createDocumentFragment();
          const total = sections.reduce((n, s) => n + s.items.length, 0);
          if (!total) {
            const emptyMsg = document.createElement('div');
            emptyMsg.textContent = 'No matches';
            emptyMsg.style.cssText = `grid-column:1/-1;text-align:center;padding:12px 6px;font-size:11px;color:${emojiText};`;
            frag.appendChild(emptyMsg);
          }
          sections.forEach((section) => {
            if (section.title && section.items.length) frag.appendChild(makeSectionLabel(section.title));
            section.items.forEach((entry) => {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'mp-ios-face-item';
              btn.title = entry.label;
              btn.style.cssText = `display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;font-size:18px;line-height:1.25;padding:3px;cursor:pointer;border-radius:6px;color:${emojiText};min-height:28px;`;

              if (entry.src) {
                const wrap = document.createElement('span');
                wrap.className = 'mp-chat-emoji';
                wrap.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;pointer-events:none;';
                const img = document.createElement('img');
                img.src = entry.src;
                img.alt = entry.label;
                img.loading = 'lazy';
                img.style.cssText = 'width:20px;height:20px;object-fit:contain;display:block;pointer-events:none;';
                wrap.appendChild(img);
                btn.appendChild(wrap);
              } else {
                btn.textContent = entry.text;
              }

              btn.addEventListener('pointerenter', () => {
                btn.style.backgroundColor = hoverTint;
              });
              btn.addEventListener('pointerleave', () => {
                btn.style.backgroundColor = 'transparent';
              });
              // Runs from the page-level guard above.
              btn.__mpChoose = () => {
                rememberEmoji(entry);
                if (entry.kind === 'game') {
                  // Game emoji: press the game's own emoji button; the game sends it.
                  const src = entry.sourceEl;
                  if (src && src.isConnected) {
                    const innerClickable = src.matches('button, [role="button"]')
                      ? src
                      : (src.querySelector('button, [role="button"]') || src);
                    innerClickable.click();
                  }
                } else {
                  // Regular emoji: delivered through the game's own Send.
                  sendEmojiThroughGame(picker, entry.text);
                }
                // Close the picker as before, and refresh Recently used for next time.
                window.setTimeout(() => {
                  picker.dataset.mpForceClosed = 'true';
                  delete picker.dataset.mpLockedLeft;
                  picker.style.setProperty('display', 'none', 'important');
                  picker.style.setProperty('visibility', 'hidden', 'important');
                  picker.style.setProperty('pointer-events', 'none', 'important');
                  const toggle = findEmojiToggleBtn();
                  if (toggle) {
                    if (toggle.getAttribute('aria-expanded') === 'true') toggle.click();
                    toggle.setAttribute('aria-expanded', 'false');
                  }
                  renderFilteredEmojis();
                }, 0);
              };
              frag.appendChild(btn);
            });
          });
          facesGrid.replaceChildren(frag);
          facesGrid.style.gridTemplateColumns = 'repeat(6,minmax(0,1fr))';
          facesGrid.style.gridTemplateRows = 'none';
          facesGrid.style.gridAutoRows = 'min-content';
          facesGrid.style.gridAutoFlow = 'row';
          facesGrid.scrollTop = 0;
        };

        const categories = [
          ['all', 'All'],
          ['faces', 'Faces'],
          ['nature', 'Nature'],
          ['food', 'Food'],
          ['objects', 'Objects'],
          ['flags', 'Flags']
        ];

        const catButtons = [];
        categories.forEach(([key, label], idx) => {
          const pill = document.createElement('button');
          pill.type = 'button';
          pill.textContent = label;
          pill.dataset.catKey = key;
          pill.dataset.active = idx === 0 ? 'true' : 'false';
          pill.style.cssText = `padding:2px 7px;font-size:10px;border-radius:6px;border:1px solid #000000;color:${emojiText};cursor:pointer;box-shadow:none;`;
          pill.addEventListener('click', (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            currentCategory = key;
            catButtons.forEach((b) => {
              b.dataset.active = b === pill ? 'true' : 'false';
              b.style.backgroundColor = b === pill ? accent : emojiField;
            });
            renderFilteredEmojis();
          });
          catButtons.push(pill);
          catBar.appendChild(pill);
        });

        searchInput.addEventListener('keydown', (ev) => {
          ev.stopPropagation();
        });
        searchInput.addEventListener('input', (ev) => {
          ev.stopPropagation();
          currentQuery = searchInput.value || '';
          renderFilteredEmojis();
        });
        clearBtn.addEventListener('click', (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          currentQuery = '';
          searchInput.value = '';
          renderFilteredEmojis();
          searchInput.focus();
        });

        const setActiveTab = () => {
          // The picker has one permanent view; no tab bar or close control.
          picker.dataset.mpEmojiTab = 'all';
          const pickerLayoutProperties = ['display', 'flex-direction', 'max-height', 'overflow', 'min-height'];
          if (!picker.dataset.mpOriginalLayout) {
            picker.dataset.mpOriginalLayout = JSON.stringify(pickerLayoutProperties.map((property) => [
              property,
              picker.style.getPropertyValue(property),
              picker.style.getPropertyPriority(property)
            ]));
          }
          picker.style.setProperty('display', 'flex', 'important');
          picker.style.setProperty('flex-direction', 'column', 'important');
          picker.style.setProperty('max-height', 'min(420px, calc(100vh - 16px))', 'important');
          picker.style.setProperty('max-height', 'min(420px, calc(100dvh - 16px))', 'important');
          picker.style.setProperty('overflow', 'hidden', 'important');
          picker.style.setProperty('min-height', '0', 'important');
          searchWrap.style.display = 'flex';
          catBar.style.display = 'flex';
          facesGrid.style.display = 'grid';
          if (facesGrid.childElementCount === 0) renderFilteredEmojis();
          Array.from(picker.children).forEach((child) => {
            if (child === searchWrap || child === catBar || child === facesGrid) return;
            if (child instanceof HTMLElement) child.style.setProperty('display', 'none', 'important');
          });
        };

        const clearPickerLayoutOverrides = () => {
          picker.style.removeProperty('display');
          picker.style.removeProperty('visibility');
          picker.style.removeProperty('flex-direction');
          picker.style.removeProperty('max-height');
          picker.style.removeProperty('overflow');
          picker.style.removeProperty('min-height');
          delete picker.dataset.mpOriginalLayout;
        };

        const findEmojiToggleBtn = () => {
          const scope = picker.closest('#phone-pad-chat, #phone-chat, .mp-chat-form, form') || document;
          const candidates = Array.from(scope.querySelectorAll('.mp-emoji-toggle, button, [role="button"]')).filter((el) => {
            if (!(el instanceof HTMLElement) || picker.contains(el)) return false;
            const id = (el.id || '').toLowerCase();
            const cls = (el.className || '').toString().toLowerCase();
            const label = `${el.getAttribute('aria-label') || ''} ${el.title || ''}`.toLowerCase();
            return el.classList.contains('mp-emoji-toggle') || id.includes('emoji') || cls.includes('emoji') || label.includes('emoji');
          });
          return candidates.find((el) => el.getAttribute('aria-expanded') === 'true') || candidates[0] || null;
        };


        const forceClosePickerNow = () => {
          delete picker.dataset.mpLockedLeft;
          picker.dataset.mpForceClosed = 'true';
          setActiveTab();
          clearPickerLayoutOverrides();
          Array.from(picker.children).forEach((child) => {
            if (child instanceof HTMLElement && child !== tabBar) {
              child.style.removeProperty('display');
            }
          });
          const toggleBtn = findEmojiToggleBtn();
          if (toggleBtn && toggleBtn.getAttribute('aria-expanded') === 'true') {
            toggleBtn.click();
          }
          picker.style.setProperty('display', 'none', 'important');
          picker.style.setProperty('visibility', 'hidden', 'important');
          picker.style.setProperty('pointer-events', 'none', 'important');
        };

        const unblockPickerForReopen = () => {
          delete picker.dataset.mpLockedLeft;
          delete picker.dataset.mpForceClosed;
          picker.style.removeProperty('display');
          picker.style.removeProperty('visibility');
          picker.style.removeProperty('pointer-events');
          clearPickerLayoutOverrides();
        };


        const bindCleanReopen = () => {
          const toggleBtn = findEmojiToggleBtn();
          if (!(toggleBtn instanceof HTMLElement) || toggleBtn.dataset.mpEmojiCleanReopenBound) return;
          toggleBtn.dataset.mpEmojiCleanReopenBound = 'true';
          toggleBtn.addEventListener('pointerdown', (event) => {
            if (!event.isTrusted) return;
            if (emojiPressIsClose) return;

            markEmojiOpenIntent();
            unblockPickerForReopen();

            // Hidden until placed, so it never flashes in a wrong spot.
            picker.style.setProperty('visibility', 'hidden', 'important');
            picker.style.setProperty('transform', 'none', 'important');
            picker.style.setProperty('transition', 'none', 'important');
            picker.style.setProperty('animation', 'none', 'important');
          }, true);
          // Once the game has handled the click (opened or closed it), place it.
          toggleBtn.addEventListener('click', () => {
            window.setTimeout(ensureIosFacesTabInPickers, 0);
            requestAnimationFrame(() => requestAnimationFrame(ensureIosFacesTabInPickers));
          });
        };
        bindCleanReopen();

        picker.insertBefore(searchWrap, picker.firstChild);
        picker.insertBefore(catBar, searchWrap.nextSibling);
        picker.appendChild(facesGrid);
        picker.dataset.mpIosEmojiBuilt = 'true';

        setActiveTab();
      }

      if (picker.dataset.mpDismissAnywhereBound !== 'true') {
        picker.dataset.mpDismissAnywhereBound = 'true';
        // Only a menu you opened, and that is really on screen, counts as open.
        // (A menu the game keeps parked off-screen used to count as "open",
        // so pressing the emoji button closed it again right after it opened.)
        const pickerWasOpenAtPointerDown = () => {
          const cs = getComputedStyle(picker);
          return cs.display !== 'none' && cs.visibility !== 'hidden' && cs.pointerEvents !== 'none' &&
            picker.dataset.mpForceClosed !== 'true' &&
            picker.dataset.mpUserOpened === 'true' &&
            isElementActuallyShown(picker);
        };
        document.addEventListener('pointerdown', () => {
          picker.dataset.mpWasOpenAtPointerDown = pickerWasOpenAtPointerDown() ? 'true' : 'false';
        }, true);
        document.addEventListener('click', (event) => {
          if (picker.dataset.mpWasOpenAtPointerDown !== 'true') return;
          picker.dataset.mpWasOpenAtPointerDown = 'false';
          const target = event.target instanceof Element ? event.target : null;
          const clickedEmoji = Boolean(target && target.closest('.mp-ios-face-item, .mp-emoji-choice'));
          if (target && picker.contains(target) && !clickedEmoji) return;
          window.setTimeout(() => {
            if (picker.dataset.mpForceClosed === 'true') return;
            picker.dataset.mpForceClosed = 'true';
            delete picker.dataset.mpLockedLeft;
            picker.style.setProperty('display', 'none', 'important');
            picker.style.setProperty('visibility', 'hidden', 'important');
            picker.style.setProperty('pointer-events', 'none', 'important');
            const scope = picker.closest('#phone-pad-chat, #phone-chat, .mp-chat-form, form') || document;
            const toggle = Array.from(scope.querySelectorAll('.mp-emoji-toggle, button, [role="button"]')).find((el) => {
              if (!(el instanceof HTMLElement) || picker.contains(el)) return false;
              const id = (el.id || '').toLowerCase();
              const cls = (el.className || '').toString().toLowerCase();
              const label = `${el.getAttribute('aria-label') || ''} ${el.title || ''}`.toLowerCase();
              return el.classList.contains('mp-emoji-toggle') || id.includes('emoji') || cls.includes('emoji') || label.includes('emoji');
            });
            if (toggle) {
              // Clicked somewhere other than the emoji button while the game
              // still has the menu open: close it through the game's own button
              // too, so the next press of the emoji button opens it again.
              const clickedToggle = Boolean(target && toggle.contains(target));
              if (!clickedToggle && toggle.getAttribute('aria-expanded') === 'true') toggle.click();
              toggle.setAttribute('aria-expanded', 'false');
            }
          }, 0);
        }, true);
      }

      picker.dataset.mpIosEmojiBuilt = 'true';
      const liveGameChoicesCount = picker.querySelectorAll('.mp-emoji-grid .mp-emoji-choice, .mp-emoji-grid button, .mp-emoji-choice').length;
      const existingGrid = picker.querySelector('.mp-ios-faces-grid');
      if (
        existingGrid &&
        picker.dataset.mpEmojiTab === 'all' &&
        String(liveGameChoicesCount) !== (picker.dataset.mpGameEmojiCount || '')
      ) {
        const activeTabBtn = picker.querySelector('.mp-emoji-cat-bar button[data-active="true"]');
        if (activeTabBtn) activeTabBtn.click();
      }

      picker.querySelectorAll('.mp-emoji-heading').forEach((heading) => {
        if (heading instanceof HTMLElement) {
          heading.style.setProperty('display', 'none', 'important');
        }
      });
      // (No longer hidden and re-shown on every pass; placement happens before
      // the browser draws, so it still never shows in a wrong spot.)
      const inPadChat = Boolean(picker.closest('#phone-pad-chat, #phone-chat'));
      const maxW = inPadChat ? Math.min(290, window.innerWidth - 24) : Math.min(320, window.innerWidth - 24);
      const maxH = inPadChat ? Math.min(260, window.innerHeight - 48) : Math.min(300, window.innerHeight - 32);
      setStylePropIfChanged(picker, 'box-sizing', 'border-box');
      setStylePropIfChanged(picker, 'width', `${Math.max(200, maxW)}px`);
      setStylePropIfChanged(picker, 'max-width', `${Math.max(200, maxW)}px`);
      setStylePropIfChanged(picker, 'height', `${Math.max(180, maxH)}px`);
      setStylePropIfChanged(picker, 'max-height', `${Math.max(180, maxH)}px`);
      setStylePropIfChanged(picker, 'display', 'flex');
      setStylePropIfChanged(picker, 'flex-direction', 'column');
      setStylePropIfChanged(picker, 'overflow', 'hidden');
      setStylePropIfChanged(picker, 'min-height', '0');

      setStylePropIfChanged(picker, 'transition', 'none');
      setStylePropIfChanged(picker, 'animation', 'none');
      setStylePropIfChanged(picker, 'margin-left', '0');
      setStylePropIfChanged(picker, 'margin-right', '0');
      setStylePropIfChanged(picker, 'transform', 'none');
      setStylePropIfChanged(picker, 'right', 'auto');

      // Placed fresh every pass; stays hidden (above) until it is in place.
      placeEmojiPicker(picker);
      if (picker.dataset.mpForceClosed !== 'true') {
        setStylePropIfChanged(picker, 'visibility', 'visible');
        // First time the emoji menu opens after login: ProxyLAB banner centered
        // just above it.
        if (!window.__MP_EMOJI_BANNER_SHOWN__ && isEmojiPickerUserOpen(picker)) {
          requestAnimationFrame(() => {
            if (isEmojiPickerUserOpen(picker) && isElementActuallyShown(picker)) {
              showMPAuthorBanner(picker, '__MP_EMOJI_BANNER_SHOWN__');
            }
          });
        }
      }
      const isAllActive = true;
      picker.dataset.mpEmojiTab = 'all';
      picker.querySelectorAll('.mp-emoji-tab-btn, #mp-ios-faces-tab, #mp-ios-faces-close, .mp-ios-faces-tab-bar').forEach((el) => el.remove());
      syncDefaultEmojiTabView(picker, true);
      Array.from(picker.children).forEach((child) => {
        if (!(child instanceof HTMLElement)) return;
        if (child === searchWrap || child === catBar || child === facesGrid) return;
        setStylePropIfChanged(child, 'display', 'none');
      });
      setStylePropIfChanged(picker, 'background', emojiSurface);
      setStylePropIfChanged(picker, 'background-color', emojiSurface);
      setStylePropIfChanged(picker, 'color', emojiText);

      if (searchWrap) {
        searchWrap.style.color = emojiText;
        searchWrap.style.display = isAllActive ? 'flex' : 'none';
        searchWrap.style.alignItems = 'center';
        searchWrap.style.gap = '6px';
        searchWrap.style.padding = '6px 8px 6px 8px';
        searchWrap.style.background = emojiInner;
        searchWrap.style.borderBottom = `1px solid ${getPadLineColor()}`;
      }

      if (searchInput) {
        if (searchInput.placeholder !== 'Search...') searchInput.placeholder = 'Search...';
        if (searchInput.getAttribute('aria-label') !== 'Search...') searchInput.setAttribute('aria-label', 'Search...');
        setStylePropIfChanged(searchInput, 'flex', '1');
        setStylePropIfChanged(searchInput, 'min-width', '0');
        setStylePropIfChanged(searchInput, 'padding', '5px 8px');
        setStylePropIfChanged(searchInput, 'font-size', '12px');
        setStylePropIfChanged(searchInput, 'border-radius', '6px');
        setStylePropIfChanged(searchInput, 'border', `1px solid ${getPadLineColor()}`);
        setStylePropIfChanged(searchInput, 'background', emojiField);
        setStylePropIfChanged(searchInput, 'background-color', emojiField);
        setStylePropIfChanged(searchInput, 'color', emojiText);
        setStylePropIfChanged(searchInput, '-webkit-text-fill-color', emojiText);
        setStylePropIfChanged(searchInput, 'caret-color', emojiText);
        setStylePropIfChanged(searchInput, 'outline', 'none');
        setStylePropIfChanged(searchInput, 'box-shadow', 'none');
      }

      if (clearBtn) {
        // Only rewrite when the result would differ (a rewrite of the same
        // text still counts as a change and wakes the observers).
        const clearCss = `margin-left:auto;margin-right:4px;padding:3px 8px;font-size:11px;font-weight:700;line-height:1.1;border-radius:6px;border:1px solid ${getPadLineColor()};background:${emojiField};color:${emojiText};cursor:pointer;box-shadow:none;`;
        const clearProbe = document.createElement('span').style;
        clearProbe.cssText = clearCss;
        if (clearBtn.style.cssText !== clearProbe.cssText) clearBtn.style.cssText = clearCss;
      }

      Array.from(picker.children).forEach((child) => {
        if (!(child instanceof HTMLElement)) return;
        if (child === searchWrap || child === catBar || child === facesGrid) return;
        if (!isAllActive) {
          child.style.removeProperty('margin-left');
          child.style.removeProperty('margin-right');
          child.style.removeProperty('left');
          child.style.removeProperty('transform');
          setStylePropIfChanged(child, 'max-width', '100%');
          setStylePropIfChanged(child, 'box-sizing', 'border-box');
        }
      });

      setStylePropIfChanged(picker, 'margin-left', '0');
      setStylePropIfChanged(picker, 'margin-right', '0');
      setStylePropIfChanged(picker, 'transform', 'none');

      // Emoji buttons only need these fixed values once; there are ~1,900 of
      // them, so re-checking every one on every pass was a big cost.
      picker.querySelectorAll('button:not([data-mp-emoji-plain]), [role="button"]:not([data-mp-emoji-plain]), span:not([data-mp-emoji-plain]), a:not([data-mp-emoji-plain])').forEach((el) => {
        if (!(el instanceof HTMLElement)) return;
        if (el.classList.contains('mp-emoji-search-clear')) return;
        if (el.closest('.mp-emoji-search-wrap, .mp-emoji-cat-bar')) return;
        const txt = (el.textContent || '').trim();
        if (!txt) return;
        const isEmojiBtn = el.classList.contains('mp-ios-face-item') || Boolean(el.closest('.mp-ios-faces-grid')) || /\p{Emoji}/u.test(txt);
        if (isEmojiBtn) {
          setStylePropIfChanged(el, 'background', 'transparent');
          setStylePropIfChanged(el, 'background-color', 'transparent');
          setStylePropIfChanged(el, 'background-image', 'none');
          setStylePropIfChanged(el, 'border', 'none');
          setStylePropIfChanged(el, 'outline', 'none');
          setStylePropIfChanged(el, 'box-shadow', 'none');
          el.setAttribute('data-mp-emoji-plain', '');
        }
      });

      if (catBar) {
        catBar.style.color = emojiText;
        catBar.style.display = isAllActive ? 'flex' : 'none';
        catBar.style.flexWrap = 'wrap';
        catBar.style.gap = '4px';
        catBar.style.padding = '6px 8px';
        catBar.style.background = emojiInner;
        catBar.style.borderBottom = `1px solid ${getPadLineColor()}`;
        catBar.querySelectorAll('button').forEach((pill) => {
          const active = pill.dataset.active === 'true';
          pill.style.backgroundColor = active ? accent : emojiField;
          pill.style.color = emojiText;
          pill.style.border = `1px solid ${getPadLineColor()}`;
          pill.style.borderRadius = '6px';
        });
      }

      if (facesGrid) {
        facesGrid.style.setProperty('display', 'grid', 'important');
        facesGrid.style.gridTemplateColumns = 'repeat(6,minmax(0,1fr))';
        facesGrid.style.gridTemplateRows = 'none';
        facesGrid.style.gridAutoRows = 'min-content';
        facesGrid.style.gridAutoFlow = 'row';
        facesGrid.style.flex = '1 1 auto';
        facesGrid.style.minHeight = '0';
        facesGrid.style.gap = '3px';
        facesGrid.style.padding = '8px';
        facesGrid.style.maxHeight = '100%';
        facesGrid.style.height = '100%';
        facesGrid.style.overflowY = 'auto';
        facesGrid.style.overscrollBehavior = 'contain';
        facesGrid.style.background = emojiInner;
      }
    });
  };

  // Level-up reward badge on the level card: its ring follows the theme's
  // card color (charcoal or white), so it reads as cut out
  // of the card. Glass cards are see-through, so the ring is white there. The
  // number stays white on the red badge. Inline so the HUD text/border rules
  // (black borders, charcoal text on light themes) can't override it.
  const syncLevelBadgeRing = () => {
    const badge = document.querySelector('#player-hud-card > .mp-nav-count');
    if (!(badge instanceof HTMLElement)) return;
    const ring = isGlass() ? '#FFFFFF' : getSurfaceColor();
    setStylePropIfChanged(badge, 'border-style', 'solid');
    setStylePropIfChanged(badge, 'border-width', '2px');
    setStylePropIfChanged(badge, 'border-color', ring);
    setStylePropIfChanged(badge, 'color', '#FFFFFF');
    setStylePropIfChanged(badge, '-webkit-text-fill-color', '#FFFFFF');
    setStylePropIfChanged(badge, 'text-shadow', 'none');
  };

  // 6.1.15: the level card stays in the game's own row (it used to be pinned
  // with position:fixed, so the game could not see it and, in a narrow window,
  // slid the lightning button and the Credits/Gold/Wealth cards under it).
  // CSS order puts it right after Random Room without moving it in the page,
  // and the top bar may wrap: when everything doesn't fit on one line, the
  // whole right-hand group (lightning, credits, gold, wealth, event button)
  // moves to a second line on the right, the same way it does with the Game
  // Hub open in a small window.
  const HUD_WRAP_STYLE_ID = 'mp-hud-wrap-style';
  const syncLevelCardPosition = () => {
    if (!document.getElementById(HUD_WRAP_STYLE_ID)) {
      const style = document.createElement('style');
      style.id = HUD_WRAP_STYLE_ID;
      style.textContent = `
        html:not(.mp-phone) #ui #top-hud {
          flex-wrap: wrap !important; row-gap: 8px !important;
          overflow-x: visible !important; overflow-y: visible !important;
        }
        html:not(.mp-phone) #ui #top-hud > #currency-hud { margin-left: auto !important; }
        html:not(.mp-phone) #ui #player-hud-group > #player-hud-card { order: 1 !important; }
      `;
      (document.head || document.documentElement).appendChild(style);
    }
    const levelCard = document.getElementById('player-hud-card');
    if (!levelCard) return;
    // Undo the old fixed pinning (also clears it from a page that already had it).
    ['position', 'left', 'top', 'right', 'bottom', 'inset', 'z-index'].forEach((prop) => {
      if (levelCard.style.getPropertyValue(prop)) levelCard.style.removeProperty(prop);
    });
    setStylePropIfChanged(levelCard, 'margin', '0');
    setStylePropIfChanged(levelCard, 'transform', 'none');
  };

  // ---- Game world vs. game UI ---------------------------------------------
  // While you walk, the game moves avatars, nameplates and bubbles every frame.
  // Those style/class changes are not UI changes: they are recognised with a
  // cached lookup and only trigger a pass once things have been quiet for
  // 400 ms (so never mid-walk). Everything the script themes or watches is
  // "UI": these elements, anything inside them, and their ancestors.
  const UI_ROOT_SELECTOR = [
    '#bottom-nav', '#navigation-toggle', `#${NAV_ITEM_ID}`, `#${PANEL_ID}`, `#${NAV_CONTROLS_ID}`, `#${NAV_REOPEN_BTN_ID}`,
    '#phone-pad-chat', '#phone-chat', '#top-hud', '#currency-hud', '#player-hud-card', '#current-room-panel',
    '#corner-tools', '#corner-tools-toggle', '#corner-tools-list', '#places-panel', '#mailbox-button',
    '#random-room-button', '#settings-button', '#my-rooms-button', '#edit-mode-button',
    '#edit-bar', '#edit-items', '#edit-bar-header', '#edit-bar-title', '#pad-lock-button', '#pad-remove-item',
    '#pad-link-door', '#pad-set-spawn', '#pad-spawn-hint', '#hud-level', '#hud-player-name', '#hud-xp-fill',
    '#inventory-panel', '#clothes-panel', '#mp-perf-launcher', '#mp-author-credit-banner', '.mp-dance-button',
    '#mp-emoji-picker', '.mp-emoji-picker', '.mp-emoji-panel', '.emoji-picker', '.emoji-panel', '[data-mp-locked-notice]'
  ].join(', ');
  const HUD_TEXT_SELECTOR = '#currency-hud, #hud-level, #hud-xp-fill, #top-hud .hud-card, #player-hud-card .hud-card';
  let uiCache = new WeakMap();
  let uiRootAncestors = new Set();
  let uiCacheAt = 0;
  // Inline-style changes are watched only on UI elements (with everything
  // inside them) and on their ancestors (the game can hide the HUD by styling
  // a wrapper). Re-attached as the UI appears; observing a node again just
  // updates it.
  let uiStyleObserver = null;
  const attachedStyleRoots = new WeakSet();
  const attachedStyleAncestors = new WeakSet();
  const attachUiStyleObserver = () => {
    if (!uiStyleObserver) {
      if (typeof handleMutations !== 'function') return;
      uiStyleObserver = new MutationObserver(handleMutations);
      ownObservers.push(uiStyleObserver);
    }
    const roots = Array.from(document.querySelectorAll(UI_ROOT_SELECTOR));
    roots.forEach((root) => {
      for (let n = root.parentElement; n; n = n.parentElement) {
        if (attachedStyleAncestors.has(n) || attachedStyleRoots.has(n)) continue;
        attachedStyleAncestors.add(n);
        uiStyleObserver.observe(n, { attributes: true, attributeFilter: ['style'] });
      }
    });
    roots.forEach((root) => {
      if (attachedStyleRoots.has(root)) return;
      attachedStyleRoots.add(root);
      // (A root inside another root is covered by the outer one already.)
      uiStyleObserver.observe(root, { attributes: true, subtree: true, attributeFilter: ['style'] });
    });
  };
  const refreshUiCache = () => {
    uiCache = new WeakMap();
    insideUiCache = new WeakMap();
    uiRootAncestors = new Set();
    document.querySelectorAll(UI_ROOT_SELECTOR).forEach((root) => {
      for (let n = root.parentElement; n && !uiRootAncestors.has(n); n = n.parentElement) uiRootAncestors.add(n);
    });
    uiCacheAt = performance.now();
    if (uiStyleObserver) attachUiStyleObserver();
  };
  const isUiElement = (el) => {
    let v = uiCache.get(el);
    if (v === undefined) {
      v = uiRootAncestors.has(el) || Boolean(el.closest(UI_ROOT_SELECTOR));
      uiCache.set(el, v);
    }
    return v;
  };
  // Inside a UI element (not merely one of its ancestors, like <body>).
  let insideUiCache = new WeakMap();
  const isInsideUi = (el) => {
    let v = insideUiCache.get(el);
    if (v === undefined) { v = Boolean(el.closest(UI_ROOT_SELECTOR)); insideUiCache.set(el, v); }
    return v;
  };
  // Game dialogs (e.g. "this pad is locked") can be shown by a style change.
  let noticeCandidateCache = new WeakMap();
  const isNoticeCandidate = (el) => {
    let v = noticeCandidateCache.get(el);
    if (v === undefined) {
      v = el.matches(LOCKED_NOTICE_CANDIDATES_FAST);
      noticeCandidateCache.set(el, v);
    }
    return v;
  };

  const applyStyle = (opts = {}) => {
    if (isApplying) return;
    isApplying = true;
    lastApplyAt = performance.now();
    try {
      resetExcludeCache();
      if (performance.now() - uiCacheAt > 500) { refreshUiCache(); noticeCandidateCache = new WeakMap(); }
      markLockedPadNotices();
      markGuardAllThrottled();
      const firstPass = !firstPassDone;
      resetExcludeCache();
      if (reconcileRoomEditMode()) installNavVisibilityWatchdog();
      pinXpBarOrange();
      syncPadLockButton();
      tagRateButtons();
      tagSpeakerNamesAndBubbles();
      applyLiveGameWhisperStyling();
      writeStyleTag();
      applyPadChatAndMenuOverrides();
      applyConsecutiveWhisperGrouping();
      ensureNavThemeItem(opts);
      ensureIosFacesTabInPickers();
      syncDanceButtonPosition();
      syncLevelCardPosition();
      syncLevelBadgeRing();
      // The first pass builds UI before the observer is watching: tag it now.
      if (firstPass) { firstPassDone = true; markGuardAll(); }
    } finally {
      dropOwnRecords();
      isApplying = false;
    }
  };

  if (navPosition !== 'left' && navPosition !== 'bottom') navPosition = 'left';
  saveNavPosition();
  applyStyle({ measureCards: true });

  let rafId = null;
  let debounceTimer = null;
  let pendingOpts = {};

  // Passes caused by page changes (fromPage) run at most every 250 ms, and
  // never more than 1 s late while the page keeps changing. Clicks and other
  // direct triggers keep the short delay.
  const scheduleApply = (opts = {}, delayMs = 80, fromPage = false) => {
    if (isApplying) return;
    pendingOpts = {
      measureCards: Boolean(pendingOpts.measureCards || opts.measureCards)
    };

    const now = performance.now();
    if (!debounceTimer) { firstPendingAt = now; pendingIsQuiet = fromPage === 'quiet'; }
    // World movement waits for 400 ms of quiet; it never delays (or hurries)
    // a pass that a UI change or click already scheduled.
    if (fromPage === 'quiet' && debounceTimer && !pendingIsQuiet) return;
    if (fromPage !== 'quiet') pendingIsQuiet = false;
    let due = now + delayMs;
    if (fromPage === true) {
      due = Math.max(due, lastApplyAt + 250);
      due = Math.min(due, firstPendingAt + 1000);
    }
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      debounceTimer = null;
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const runOpts = pendingOpts;
        pendingOpts = {};
        applyStyle(runOpts);
      });
    }, Math.max(0, due - now));
  };

  let emojiResizeFrame = null;
  window.addEventListener('resize', () => {
    if (emojiResizeFrame === null) {
      emojiResizeFrame = requestAnimationFrame(() => {
        emojiResizeFrame = null;
        ensureIosFacesTabInPickers();
      });
    }
    cachedCardDims = { width: 69, height: 43 };
    cachedToggleDims = { width: 0, height: 0 };
    bottomHeightNeedsMeasure = true;
    scheduleApply({ measureCards: true }, 100);
  });

  window.addEventListener('scroll', () => {
    const toggleBtn = document.getElementById(TOGGLE_ID);
    const panel = document.getElementById(PANEL_ID);
    if (isPanelOpen && !isHudTabHidden && toggleBtn && panel) {
      positionPanelBesideButton(toggleBtn, panel);
    }
    syncDanceButtonPosition();
  }, { capture: true, passive: true });

  document.addEventListener('fullscreenchange', () => {
    bottomHeightNeedsMeasure = true;
    scheduleApply({ measureCards: true }, 50);
  });

  const setHudTabHidden = (hidden) => {
    if (hidden === isHudTabHidden) return;
    isHudTabHidden = hidden;
    if (isHudTabHidden) {
      panelWasOpenBeforeTab = isPanelOpen;
      isPanelOpen = false;
    } else if (panelWasOpenBeforeTab) {
      isPanelOpen = true;
      panelWasOpenBeforeTab = false;
    }
    applyStyle({ force: true });
  };

  // Tab: the script follows what the game actually did with its own UI,
  // instead of flipping its own copy on every press (which could end up
  // inverted, e.g. during edit, showing the menu while the UI was hidden).
  window.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const activeTag = document.activeElement && document.activeElement.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;

    if (isGameUiHidden() === null) {
      // The game's HUD can't be found: fall back to toggling.
      setHudTabHidden(!isHudTabHidden);
      return;
    }
    const follow = () => {
      const hidden = isGameUiHidden();
      if (hidden !== null) setHudTabHidden(hidden);
    };
    [0, 60, 180, 400, 800].forEach((delay) => window.setTimeout(follow, delay));
  }, true);

  let whisperFrameId = null;
  const pendingWhisperBubbles = new Set();
  const pendingPadChatLogs = new Set();

  const findLiveWhisperBubble = (node) => {
    if (!(node instanceof Element)) return null;
    const bubble = node.matches('.mp-bubble.mp-message-stack')
      ? node
      : node.closest('.mp-bubble.mp-message-stack');
    if (!bubble || isExcluded(bubble)) return null;

    return Array.from(bubble.children).some((child) =>
      child.matches('.mp-stacked-message.mp-whisper-message')
    ) ? bubble : null;
  };

  const findPadChatLog = (node) => {
    if (!(node instanceof Element)) return null;
    const log = node.matches('#phone-pad-chat .mp-chat-log')
      ? node
      : node.closest('#phone-pad-chat .mp-chat-log');
    return log && !isExcluded(log) ? log : null;
  };

  const scheduleWhisperFrame = () => {
    if (whisperFrameId !== null) return;
    whisperFrameId = requestAnimationFrame(() => {
      whisperFrameId = null;

      if (isApplying) {
        scheduleWhisperFrame();
        return;
      }

      const bubbles = Array.from(pendingWhisperBubbles);
      const logs = Array.from(pendingPadChatLogs);
      pendingWhisperBubbles.clear();
      pendingPadChatLogs.clear();

      isApplying = true;
      try {
        bubbles.forEach((bubble) => {
          if (!bubble.isConnected) return;
          applyLiveGameWhisperStyling(bubble);
          applyConsecutiveWhisperGrouping(bubble);
        });

        logs.forEach((log) => {
          if (log.isConnected) applyConsecutiveWhisperGrouping(null, log);
        });
        // New chat log rows (whispers from another pad have no overhead
        // bubble to trigger this) get their name colors straight away.
        if (logs.some((log) => log.isConnected)) tagSpeakerNamesAndBubbles();
      } finally {
        dropOwnRecords();
        isApplying = false;
      }

      if (pendingWhisperBubbles.size || pendingPadChatLogs.size) scheduleWhisperFrame();
    });
  };

  const queueWhisperBubble = (bubble) => {
    if (!bubble || !bubble.isConnected) return;
    pendingWhisperBubbles.add(bubble);
    scheduleWhisperFrame();
  };

  const queuePadChatLog = (log) => {
    if (!log || !log.isConnected) return;
    pendingPadChatLogs.add(log);
    scheduleWhisperFrame();
  };

  // Hexed's own pieces (the cinema TV and remote, the gun and its strap,
  // the looks picker, notices) are never page changes to restyle for.
  const HEXED_OWN = '#hexed-cinema-wall, #hexed-cinema, #hexed-look-menu, .hx-gun, .hx-strap, .hexed-notice-host, #hx-blood-layer, .hx-rpet, .hx-rprop, [id^="mpp-"], [class^="mpp-"]';
  const isHexedOwn = (m) => {
    const t = m.target;
    if (!(t instanceof Element)) return Boolean(t && t.parentElement && t.parentElement.closest(HEXED_OWN));
    if (t.closest(HEXED_OWN)) return true;
    if (m.type === 'childList') {
      const nodes = [...m.addedNodes, ...m.removedNodes];
      return nodes.length > 0 && nodes.every((n) => n.nodeType === 1 && n.matches(HEXED_OWN));
    }
    // The looks' classes on avatars (facing, seated, armed, zombie, tat).
    return m.type === 'attributes' && m.attributeName === 'class' &&
      (t.matches('#player-visual, [data-mp-part="player-visual"]') || (t.matches('#player, .mp-remote') && /\bhx-/.test(t.className)));
  };
  const handleMutations = (allMutations) => {
    const mutations = allMutations.filter((m) => !isHexedOwn(m));
    if (!mutations.length) return;
    if (performance.now() - uiCacheAt > 2000) refreshUiCache();
    // Keep the exclusion marks in step with the page right away (this runs
    // before the next paint, so excluded game UI never flashes themed).
    for (const mutation of mutations) {
      if (mutation.type === 'childList') {
        let addedText = false;
        for (const node of mutation.addedNodes) {
          if (node instanceof Element) { markGuardIn(node); markLockedNoticesIn(node); }
          else if (node.nodeType === 3) addedText = true;
        }
        if (addedText && mutation.target instanceof Element) markLockedNoticesIn(mutation.target, true);
      } else if (mutation.type === 'attributes' && mutation.attributeName !== 'style' &&
                 mutation.attributeName !== 'hidden' && mutation.attributeName !== 'aria-hidden') {
        setGuardState(mutation.target);
      }
    }
    if (isApplying) return;

    let hasUnrelatedMutation = false;
    let hasWorldChange = false;
    let hasNewEmojiPicker = false;
    let hasPickerStyleChange = false;
		let hasNewSpeakerBubble = false;

    for (const mutation of mutations) {
      const target = mutation.target instanceof Element
        ? mutation.target
        : mutation.target.parentElement;

      if (!target) continue;
      // Hexed's own performance panel (its numbers tick every second).
      if (target.closest('#mp-perf-panel, #mp-perf-launcher')) continue;

      if (mutation.type === 'childList') {
        const changed = [...mutation.addedNodes, ...mutation.removedNodes];
        // HUD numbers (coins, level, XP text) changing: nothing to restyle.
        if (!changed.some((n) => n.nodeType === 1) && target.closest(HUD_TEXT_SELECTOR)) continue;
        if (!target.closest('.mp-bubble') && !isInsideUi(target)) {
          const elements = changed.filter((n) => n.nodeType === 1);
          const touchesUi = elements.some((n) => n.matches(UI_ROOT_SELECTOR) || n.querySelector(UI_ROOT_SELECTOR));
          if (!touchesUi) {
            // Game-world DOM: overhead bubbles get their own small update;
            // anything else (players joining, effects) waits for quiet.
            let bubbleOnly = elements.length > 0;
            mutation.addedNodes.forEach((n) => {
              if (n.nodeType !== 1) return;
              const bubbles = n.matches('.mp-bubble.mp-message-stack') ? [n] : Array.from(n.querySelectorAll('.mp-bubble.mp-message-stack'));
              if (bubbles.length) {
                hasNewSpeakerBubble = true;
                bubbles.forEach((b) => { const wb = findLiveWhisperBubble(b); if (wb) queueWhisperBubble(wb); });
              } else bubbleOnly = false;
            });
            mutation.removedNodes.forEach((n) => {
              if (n.nodeType === 1 && !(n.matches('.mp-bubble') || n.querySelector('.mp-bubble'))) bubbleOnly = false;
            });
            if (!bubbleOnly) hasWorldChange = true;
            continue;
          }
        }
      }

      // Game-world class changes (outside the UI and outside overhead
      // bubbles): cheap path, pass only after 400 ms of quiet.
      if (mutation.type === 'attributes' && mutation.attributeName === 'class' &&
          !isUiElement(target) && !target.closest('.mp-bubble')) {
        if (isNoticeCandidate(target)) markLockedNoticeEl(target);
        hasWorldChange = true;
        continue;
      }

      if (
        mutation.type === 'attributes' &&
        (mutation.attributeName === 'style' || mutation.attributeName === 'class') &&
        target.matches('#mp-emoji-picker, .mp-emoji-picker, .mp-emoji-panel, .emoji-picker, .emoji-panel') &&
        (
          target.dataset.mpFirstCenterPass !== 'true' ||
          (mutation.attributeName === 'class' && target.dataset.mpUserOpened === 'true') ||
          (
            // Only a menu you have open is kept in place; a closed one the game
            // moves away is left alone (comparing it caused an endless re-run).
            target.dataset.mpUserOpened === 'true' && target.dataset.mpForceClosed !== 'true' &&
            target.dataset.mpPlacedLeft !== undefined &&
            (target.style.getPropertyValue('left') !== target.dataset.mpPlacedLeft ||
             target.style.getPropertyValue('top') !== target.dataset.mpPlacedTop)
          )
        )
      ) {
        target.dataset.mpFirstCenterPass = 'true';
        hasPickerStyleChange = true;
      }

      // Style changes inside the emoji menu are this script's own (the menu
      // itself is handled just above), not page changes to react to.
      if (mutation.type === 'attributes' && mutation.attributeName === 'style' && target.closest(EMOJI_PICKER_SELECTOR)) continue;

      const targetPadLog = findPadChatLog(target);
      const inThemeUi =
        target.id === NAV_ITEM_ID ||
        target.id === PANEL_ID ||
        target.id === NAV_CONTROLS_ID ||
        target.id === NAV_REOPEN_BTN_ID ||
        target.id === 'navigation-toggle' ||
        target.closest(`#${NAV_CONTROLS_ID}, #${NAV_REOPEN_BTN_ID}, #navigation-toggle, #${NAV_ITEM_ID}, #${PANEL_ID}`) ||
        (target.id === 'bottom-nav' && target.dataset?.mpIsDragging === 'true');

      if (inThemeUi) continue;

      if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
        const styledBubble = findLiveWhisperBubble(target);
        if (styledBubble || targetPadLog) continue;
      }

      let handledAsWhisper = false;

      if (targetPadLog) {
        queuePadChatLog(targetPadLog);
        handledAsWhisper = true;
        // New chat lines get their name colors right away (not at the next
        // full pass, which may be a while if the game keeps changing).
        if (mutation.type === 'childList' && mutation.addedNodes.length) hasNewSpeakerBubble = true;
      }

      const targetBubble = findLiveWhisperBubble(target);
      if (targetBubble) {
        queueWhisperBubble(targetBubble);
        handledAsWhisper = true;
      }

      if (mutation.type === 'childList') {
        if (target.closest('.mp-bubble.mp-message-stack')) {
          hasNewSpeakerBubble = true;
        }
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
			if (node.matches('.mp-bubble.mp-message-stack') || node.querySelector('.mp-bubble.mp-message-stack')) {
				hasNewSpeakerBubble = true;
			}

          if (
            node.matches('#mp-emoji-picker, .mp-emoji-picker, .mp-emoji-panel, .emoji-picker, .emoji-panel') ||
            node.querySelector('#mp-emoji-picker, .mp-emoji-picker, .mp-emoji-panel, .emoji-picker, .emoji-panel')
          ) {
            hasNewEmojiPicker = true;
          }

          const addedPadLog = findPadChatLog(node);
          if (addedPadLog) {
            queuePadChatLog(addedPadLog);
            handledAsWhisper = true;
          } else if (targetPadLog) {
            queuePadChatLog(targetPadLog);
            handledAsWhisper = true;
          }

          const addedBubble = findLiveWhisperBubble(node);
          if (addedBubble) {
            queueWhisperBubble(addedBubble);
            handledAsWhisper = true;
          } else if (node.matches('.mp-stacked-message.mp-whisper-message')) {
            const parentBubble = findLiveWhisperBubble(node.parentElement);
            if (parentBubble) {
              queueWhisperBubble(parentBubble);
              handledAsWhisper = true;
            }
          }
        });
      }

      if (!handledAsWhisper) hasUnrelatedMutation = true;
    }

    if (hasNewSpeakerBubble) tagSpeakerNamesAndBubbles();


    if (hasNewEmojiPicker || hasPickerStyleChange) ensureIosFacesTabInPickers();
    if (hasUnrelatedMutation) scheduleApply({}, 90, true);
    else if (hasWorldChange) scheduleApply({}, 400, 'quiet');
  };

  // The page-wide observer does NOT watch inline styles: the game rewrites
  // those on every avatar, nameplate and bubble every frame while anyone
  // walks, and just receiving those records was a real cost. Inline styles
  // are watched only on the UI (see attachUiStyleObserver).
  const observer = new MutationObserver(handleMutations);
  ownObservers.push(observer);
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class', 'hidden', 'aria-hidden', 'id', 'data-edit-mode', 'data-editing', 'data-type', 'data-message-type']
  });
  attachUiStyleObserver();

  let cornerToolsStartupPoll = setInterval(() => {
    const panel = document.getElementById('corner-tools');
    const toggle = document.getElementById('corner-tools-toggle');

    if (!panel || !toggle) return;

    clearInterval(cornerToolsStartupPoll);
    cornerToolsStartupPoll = null;
    scheduleApply({}, 0);
  }, 250);


  // ======================================================================
  // PANEL SKIN (6.2) – Shop, Inventory, Clothes, Events, Rewards, Rankings,
  // MiBay, Friends, Community, every game dialog, and the Edit bar.
  //
  // Each element inside an open panel is read as the game drew it, then
  // redrawn in the theme:
  //   panel  – the window itself: charcoal, white, or frosted glass
  //   card   – boxes inside it: the same surface (charcoal on charcoal, glass
  //            on glass) with a clean outline instead of gloss and shadows
  //   accent – anything the game colored (orange bars, selected tabs, Buy,
  //            Join…): one flat accent color
  //   danger – red buttons stay red, flattened to one tone
  //   art    – item pictures and icons are never recolored; only a white or
  //            gray box behind them is removed
  // Every word is then set to a color that reads on what is behind it, and
  // every X (close) button gets one style.
  // ======================================================================
  var panelSkinReady = false;
  // Never styled by the panel skin: Christmas / calendar / holiday parts and
  // everything memo-related (memo windows, memo items).
  // Live announcements and the first-time tour are left exactly as the game
  // makes them. (The NEW / "What's new" window follows the theme.)
  const HANDS_OFF_SELECTOR = `${SEASONAL_SELECTOR}, [class*="memo" i], [id*="memo" i], .mp-live-announcement, .mp-tutorial, .mp-tour-review, .mp-view-club-drinks, [class*="club-" i]`;
  function refreshPanelSkins() { if (panelSkinReady) { writeSkinStyle(); skinAllPanels(); } }
  const SKIN_ROOT_SELECTOR = [
    '.catalog-modal.visible', '.hud-popup.visible', '.mp-overlay > .mp-dialog',
    '#edit-bar.visible', '#edit-controls', 'dialog#room-shop-confirm[open]',
    // On-screen notifications: the message toast (room names, "no more
    // random rooms"…) and the notification cards (luv, friends, trades…).
    '.mp-toast:not([hidden])', '.mp-notifications > .mp-notification',
    // The panel that opens when you click a player.
    '.mp-context'
  ].join(', ');
  const SKIN_SKIP_SELECTOR = 'img, canvas, video, iframe, svg, svg *, picture, .nav-icon, #mp-game-hub, #mp-game-hub *';
  const SKIN_PROPS = [
    'background-color', 'background-image', 'border-color', 'box-shadow', 'text-shadow', 'color',
    '-webkit-text-fill-color', 'backdrop-filter', '-webkit-backdrop-filter', 'outline',
    'width', 'height', 'min-width', 'min-height', 'max-width', 'max-height', 'padding', 'border-radius',
    'display', 'align-items', 'justify-content', 'font-size', 'line-height', 'border-width', 'border-style'
  ];
  const DANGER_FILL = '#D9363E';
  // The game's drink pictures (one strip, four drinks). Read from the game's
  // own stylesheet so a renamed file keeps working.
  let drinkSprite = '';
  const DRINK_SPRITE = () => {
    if (drinkSprite) return drinkSprite;
    try {
      const probe = document.createElement('span');
      probe.className = 'club-drink-art';
      probe.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:10px;height:10px';
      document.body.appendChild(probe);
      const img = getComputedStyle(probe).backgroundImage;
      probe.remove();
      if (/^url\(/i.test(img)) drinkSprite = img;
    } catch (_) {}
    return drinkSprite;
  };
  // A rounded heart as a CSS image, in any color.
  const HEART_SVG = (fill) => `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 22'><path fill='${fill}' d='M12 21.4 10.6 20.1C5.4 15.4 2 12.3 2 8.5 2 5.4 4.4 3 7.5 3c1.7 0 3.4.8 4.5 2.1C13.1 3.8 14.8 3 16.5 3 19.6 3 22 5.4 22 8.5c0 3.8-3.4 6.9-8.6 11.6L12 21.4z'/></svg>`
  )}")`;

  const parseCssColor = (str) => {
    const m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)/i.exec(str || '');
    if (!m) return null;
    let a = m[4] === undefined ? 1 : parseFloat(m[4]);
    if (m[4] && m[4].endsWith('%')) a /= 100;
    return { r: +m[1], g: +m[2], b: +m[3], a };
  };
  const colorsIn = (str) => (String(str || '').match(/rgba?\([^)]*\)/gi) || []).map(parseCssColor).filter(Boolean);
  const hslOf = ({ r, g, b }) => {
    const R = r / 255, G = g / 255, B = b / 255;
    const max = Math.max(R, G, B), min = Math.min(R, G, B), l = (max + min) / 2;
    let h = 0, s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      h = max === R ? ((G - B) / d + (G < B ? 6 : 0)) : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
      h *= 60;
    }
    return { h, s, l };
  };
  const luminance = ({ r, g, b }) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const contrast = (a, b) => {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  const hexToObj = (hex) => ({ ...hexToRgb(hex), a: 1 });
  const inkOn = (bg) => (contrast(bg, { r: 255, g: 255, b: 255 }) >= contrast(bg, { r: 36, g: 36, b: 36 }) ? '#FFFFFF' : '#242424');

  // Palette for the current theme.
  const skinPalette = () => {
    const glass = isGlass();
    const light = isLightSurface();
    const accent = getActivePreset().accent;
    const surface = light ? '#EFECE4' : '#242424';
    return {
      glass, light, accent,
      sig: `${themeState.backgroundMode}|${accent}`,
      panelBg: glass ? GLASS_TINT : surface,
      cardBg: glass ? 'rgba(255, 255, 255, 0.07)' : surface,
      // Same as Pad Chat's typing box: the panel's own surface (frosted on glass).
      fieldBg: getFieldSurfaceColor(),
      // What words are measured against (glass is read as dark: its text is white).
      readBg: { ...(glass ? { r: 40, g: 40, b: 40, a: 1 } : hexToObj(surface)), surface: true },
      line: light ? '#B4B2AC' : '#000000',
      innerLine: glass ? 'rgba(0, 0, 0, 0.45)' : light ? '#B4B2AC' : '#000000',
      text: glass ? '#FFFFFF' : light ? '#242424' : '#FFFFFF',
      muted: glass ? 'rgba(255, 255, 255, 0.86)' : light ? '#55534E' : '#B9B9B9',
      accentInk: (glass || isAccentDark()) ? '#FFFFFF' : inkOn(hexToObj(accent)),
      glow: glass ? GLASS_TEXT_GLOW : 'none'
    };
  };

  // A window's X: labelled "Close…", or a bare × in the window's title area.
  // (Clear-search × buttons inside fields are left alone.)
  const isCloseButton = (el, root) => {
    if (!el.matches('button, [role="button"], a')) return false;
    const label = `${el.getAttribute('aria-label') || ''} ${typeof el.className === 'string' ? el.className : ''}`;
    if (/clear|search|remove|delete/i.test(label)) return false;
    if (/(^|\s|-)close\b/i.test(label) && !/closet/i.test(label)) return true;
    const text = (el.textContent || '').trim();
    if (!/^[×✕✖]$/.test(text)) return false;
    const r = el.getBoundingClientRect(), top = root.getBoundingClientRect();
    return r.width <= 56 && r.top - top.top < 64;
  };

  // Was this an orange/green/blue (etc.) colored part, a red one, or plain?
  const classifyFill = (col, gradientStops) => {
    if (!col || col.a < 0.04) return 'clear';
    const { h, s, l } = hslOf(col);
    if (gradientStops && gradientStops.length > 1) {
      // Decorations made of several different colors (holiday tiles) are art.
      const hues = gradientStops.filter((c) => c.a > 0.3 && hslOf(c).s > 0.35).map((c) => hslOf(c).h);
      if (hues.length > 1) {
        const spread = Math.max(...hues.map((a) => Math.max(...hues.map((b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b))))));
        if (spread > 70) return 'art';
      }
    }
    if (s > 0.35 && l > 0.18 && l < 0.82 && col.a > 0.45) {
      if (h < 12 || h > 340) return 'danger';
      if (h <= 165) return 'accent';   // orange, amber, yellow, green: the game's action color
      return 'tone';                    // blue, purple, pink: keep the color, one flat tone
    }
    return col.a < 0.25 ? 'clear' : 'card';
  };

  const averageColor = (cols) => {
    const usable = cols.filter((c) => c.a > 0.02);
    if (!usable.length) return null;
    const n = usable.length;
    return usable.reduce((acc, c) => ({ r: acc.r + c.r / n, g: acc.g + c.g / n, b: acc.b + c.b / n, a: acc.a + c.a / n }), { r: 0, g: 0, b: 0, a: 0 });
  };

  // (Whether a box sits right before it is part of it: lists reuse rows when
  // they reorder, and a row that moved off the top needs its gap above.)
  const elementSignature = (el, pal, geo = '') => `${pal.sig}|${geo}|${el.previousElementSibling ? 1 : 0}|${el.className && el.className.baseVal === undefined ? el.className : ''}|${el.getAttribute('aria-pressed') || ''}|${el.getAttribute('aria-selected') || ''}|${el.getAttribute('aria-current') || ''}|${el.getAttribute('aria-expanded') || ''}|${el.disabled ? 1 : 0}|${el.dataset ? (el.dataset.active || '') : ''}`;

  // Our values were overwritten by the game (inline style change)?
  const skinStillApplied = (el) => {
    const applied = el.__mpSkinApplied;
    if (!applied) return false;
    for (const prop in applied) {
      if (el.style.getPropertyValue(prop) !== applied[prop] || el.style.getPropertyPriority(prop) !== 'important') return false;
    }
    return true;
  };

  // Put the game's own inline values back before reading what it intended.
  const unskin = (el) => {
    const applied = el.__mpSkinApplied;
    if (!applied) return;
    const orig = el.__mpSkinOrig || {};
    for (const prop in applied) {
      const mine = el.style.getPropertyValue(prop) === applied[prop] && el.style.getPropertyPriority(prop) === 'important';
      if (!mine) { orig[prop] = [el.style.getPropertyValue(prop), el.style.getPropertyPriority(prop)]; continue; }
      const [v, p] = orig[prop] || ['', ''];
      if (v) el.style.setProperty(prop, v, p); else el.style.removeProperty(prop);
    }
    el.__mpSkinOrig = orig;
    el.__mpSkinApplied = null;
  };

  const applySkin = (el, styles) => {
    const orig = el.__mpSkinOrig || {};
    const applied = {};
    for (const prop in styles) {
      if (!(prop in orig)) orig[prop] = [el.style.getPropertyValue(prop), el.style.getPropertyPriority(prop)];
      el.style.setProperty(prop, styles[prop], 'important');
      applied[prop] = el.style.getPropertyValue(prop);
    }
    el.__mpSkinOrig = orig;
    el.__mpSkinApplied = applied;
  };

  // A text button: no picture inside and button-sized (item tiles are taller).
  const isHoverButton = (el) => {
    if (!el.matches('button, [role="button"]')) return false;
    if (el.querySelector('img, canvas, picture, video')) return false;
    const box = el.getBoundingClientRect();
    return box.height > 0 && box.height <= 60 && Boolean((el.textContent || '').trim());
  };

  // The outlined box sitting right above an element in a list, even when one
  // of them is wrapped in a group (Furniture ▶) or is a holiday tile.
  const isBoxed = (n) => {
    const cs = getComputedStyle(n);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    return (cs.boxShadow && cs.boxShadow !== 'none') ||
      ['Top', 'Bottom'].some((side) => parseFloat(cs[`border${side}Width`]) > 0 && (parseCssColor(cs[`border${side}Color`]) || { a: 0 }).a > 0.05);
  };
  const boxAbove = (el, root) => {
    for (let n = el, hops = 0; n && n !== root && hops < 3; n = n.parentElement, hops++) {
      let c = n.previousElementSibling;
      while (c && (c.hidden || getComputedStyle(c).display === 'none')) c = c.previousElementSibling;
      if (!c) { if (n.parentElement && n.parentElement.firstElementChild === n) continue; return null; }
      // the last visible outlined box inside that sibling (up to 3 levels)
      for (let d = 0; d < 3 && !isBoxed(c); d++) {
        let last = c.lastElementChild;
        while (last && (last.hidden || getComputedStyle(last).display === 'none')) last = last.previousElementSibling;
        if (!last) break;
        c = last;
      }
      return isBoxed(c) ? { rect: c.getBoundingClientRect() } : null;
    }
    return null;
  };

  // Size, outline widths and corner rounding of a box.
  const frameOf = (el, cs = getComputedStyle(el)) => ({
    rect: el.getBoundingClientRect(),
    bw: { top: parseFloat(cs.borderTopWidth) || 0, right: parseFloat(cs.borderRightWidth) || 0, bottom: parseFloat(cs.borderBottomWidth) || 0, left: parseFloat(cs.borderLeftWidth) || 0 },
    rad: { 'top-left': parseFloat(cs.borderTopLeftRadius) || 0, 'top-right': parseFloat(cs.borderTopRightRadius) || 0, 'bottom-right': parseFloat(cs.borderBottomRightRadius) || 0, 'bottom-left': parseFloat(cs.borderBottomLeftRadius) || 0 },
    boxed: (cs.boxShadow && cs.boxShadow !== 'none') || ['Top', 'Right', 'Bottom', 'Left'].some((side) => parseFloat(cs[`border${side}Width`]) > 0 && (parseCssColor(cs[`border${side}Color`]) || { a: 0 }).a > 0.05) ||
      (parseCssColor(cs.backgroundColor) || { a: 0 }).a > 0.04 || /gradient/i.test(cs.backgroundImage)
  });

  const hasOwnText = (el) => {
    for (const n of el.childNodes) if (n.nodeType === 3 && n.nodeValue.trim()) return true;
    return el.matches('input, textarea, select');
  };

  const skinPanel = (root, pal) => {
    if (root.getAttribute('data-mp-skin') !== 'root') root.setAttribute('data-mp-skin', 'root');
    // Christmas / calendar / holiday parts are never touched: anything we
    // styled there before is put back exactly as the game drew it.
    const seasonal = (el) => el.closest(HANDS_OFF_SELECTOR);
    const all = [root, ...root.querySelectorAll('*')].filter((el) => {
      if (el.matches(SKIN_SKIP_SELECTOR)) return false;
      if (seasonal(el)) {
        if (el.__mpSkinApplied) unskin(el);
        el.__mpSkinFill = null; el.__mpSkinRole = undefined; el.__mpSkinSig = null;
        ['data-mp-skin-before', 'data-mp-skin-after', 'data-mp-skin-close'].forEach((a) => el.hasAttribute(a) && el.removeAttribute(a));
        return false;
      }
      return true;
    });
    // Edge and corner fixes depend on where things sit, so the panel's size
    // and each box's size are part of what "unchanged" means.
    const rb = root.getBoundingClientRect();
    const rootGeo = `${Math.round(rb.width / 2)}x${Math.round(rb.height / 2)}`;
    const geoOf = (el) => { const q = el.getBoundingClientRect(); return `${rootGeo}:${Math.round(q.width / 2)}x${Math.round(q.height / 2)}`; };
    const geos = new Map(all.map((el) => [el, geoOf(el)]));
    const changed = all.filter((el) => el.__mpSkinSig !== elementSignature(el, pal, geos.get(el)) || !skinStillApplied(el));
    // A button that changed (selected / unselected) restyles its label and
    // icon with it, so a label never keeps the old color.
    const todoSet = new Set(changed);
    for (const el of changed) {
      if (el.matches('button, [role="button"]')) el.querySelectorAll('*').forEach((d) => { if (!d.matches(SKIN_SKIP_SELECTOR)) todoSet.add(d); });
    }
    const todo = all.filter((el) => todoSet.has(el));
    if (!todo.length) return;
    // 1) back to the game's look, 2) read it all at once, 3) restyle.
    todo.forEach(unskin);
    const reads = todo.map((el) => {
      const cs = getComputedStyle(el);
      return {
        el,
        bgColor: parseCssColor(cs.backgroundColor),
        bgImage: cs.backgroundImage,
        clipText: /text/.test(cs.webkitBackgroundClip || cs.backgroundClip || ''),
        color: parseCssColor(cs.color),
        hasBorder: ['Top', 'Right', 'Bottom', 'Left'].some((side) => parseFloat(cs[`border${side}Width`]) > 0 && (parseCssColor(cs[`border${side}Color`]) || { a: 0 }).a > 0.05),
        hasShadow: cs.boxShadow && cs.boxShadow !== 'none',
        rect: el.getBoundingClientRect(),
        sticky: cs.position === 'sticky',
        zAuto: cs.zIndex === 'auto',
        above: boxAbove(el, root),
        frame: frameOf(el, cs),
        marginTop: parseFloat(cs.marginTop) || 0,
        // Thick colored borders (a colour preview stripe…) mean something: kept.
        thickSides: ['top', 'right', 'bottom', 'left'].filter((side) => parseFloat(cs.getPropertyValue(`border-${side}-width`)) > 2),
        isField: el.matches('input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]), textarea, select'),
        close: isCloseButton(el, root),
        iconLike: (() => {
          if ((el.textContent || '').trim() || el.matches('button, input, select, textarea, a')) return false;
          const b = el.getBoundingClientRect();
          return b.width > 0 && b.width <= 40 && b.height <= 40;
        })(),
        pseudo: ['before', 'after'].map((which) => {
          const ps = getComputedStyle(el, `::${which}`);
          const content = ps.content;
          if (!content || content === 'none' || content === 'normal' || ps.display === 'none') return null;
          return { which, content, bgColor: parseCssColor(ps.backgroundColor), bgImage: ps.backgroundImage };
        }).filter(Boolean),
        // A color or picture the game set on the element itself (swatches).
        // A plain "none" (the game clearing a box) doesn't count.
        inlineFill: (() => {
          const st = el.style;
          const real = (v) => Boolean(v) && !/^(none|initial|transparent|rgba\(0,\s*0,\s*0,\s*0\))$/i.test(v.trim());
          return real(st.backgroundColor) || real(st.backgroundImage) || real(st.getPropertyValue('background'));
        })()
      };
    });
    // The panel's title bar ("Shop", "Clothes", "Pad events"…): white words.
    const titleBars = Array.from(root.querySelectorAll(root.matches('.mp-dialog, .mp-notification, .mp-context')
      ? ':scope > header' : ':scope > .mp-catalog-title, #edit-bar-title'));
    const isNotice = root.matches('.mp-toast, .mp-notification');
    // Notification colors: plain theme surface (charcoal), except luv (red,
    // like the X buttons) and drinks (a pastel of the drink's color) — those
    // two are the same in every theme.
    let notice = null;
    if (isNotice) {
      const title = ((root.querySelector(':scope > header') || {}).textContent || '').trim();
      const text = root.textContent || '';
      let fixed = null;
      if (root.matches('.mp-toast')) fixed = '#242424';      // top-middle messages: always charcoal
      else if (/little luv/i.test(title)) fixed = DANGER_FILL;
      else if (/drink/i.test(title)) {
        if (/sunset/i.test(text)) fixed = '#FFB95C';          // Sunset Squeeze: warm yellow-orange
        else if (/lagoon/i.test(text)) fixed = '#6FC3EC';     // Blue Lagoon: lagoon blue
        else if (/strawberry/i.test(text)) fixed = '#F48BB3'; // Strawberry Blush: strawberry pink
        else if (/violet/i.test(text)) fixed = '#B08CEB';     // Violet Punch: violet
      }
      notice = { fixed, ink: fixed ? inkOn(hexToObj(fixed)) : pal.text };
      const drinkFrame = !/drink/i.test(title) ? '' : /sunset/i.test(text) ? 'sunset' : /lagoon/i.test(text) ? 'lagoon'
        : /strawberry/i.test(text) ? 'strawberry' : /violet/i.test(text) ? 'violet' : '';
      const kind = /little luv/i.test(title) ? 'luv' : drinkFrame ? `drink-${drinkFrame}` : /friend request/i.test(title) ? 'friend' : '';
      notice.accentAction = kind === 'friend';
      if ((root.getAttribute('data-mp-notice') || '') !== kind) {
        if (kind) root.setAttribute('data-mp-notice', kind); else root.removeAttribute('data-mp-notice');
      }
    }
    const titleBottom = titleBars.length && titleBars[0].parentElement === root
      ? titleBars[0].getBoundingClientRect().bottom : null;
    const rootRead = reads.find((x) => x.el === root);
    const rootBox = root.getBoundingClientRect();
    const rcs = getComputedStyle(root);
    const rootInner = rootBox.width ? {
      top: rootBox.top + (parseFloat(rcs.borderTopWidth) || 0), right: rootBox.right - (parseFloat(rcs.borderRightWidth) || 0),
      bottom: rootBox.bottom - (parseFloat(rcs.borderBottomWidth) || 0), left: rootBox.left + (parseFloat(rcs.borderLeftWidth) || 0)
    } : null;
    void rootRead;
    const roles = new Map();
    const readOf = new Map(reads.map((r) => [r.el, r]));
    for (const r of reads) {
      const { el } = r;
      const hasUrl = /url\(/i.test(r.bgImage);
      const stops = /gradient/i.test(r.bgImage) ? colorsIn(r.bgImage) : null;
      const base = stops && stops.length ? averageColor(stops.concat(r.bgColor && r.bgColor.a > 0.04 ? [r.bgColor] : [])) : r.bgColor;
      let role;
      if (el === root) role = 'panel';
      else if (r.close) role = 'close';
      else if (r.isField) role = 'field';
      else if (r.clipText) role = 'cliptext';
      else if (hasUrl) role = 'art';
      // Small drawn icons (dice, dots, badges with no words) are art too.
      // Small drawn shapes with no words (dice, online dots, status lights,
      // badges) are art: they keep the game's own colors, e.g. online = green.
      else if (r.iconLike && (stops || r.pseudo.length || (r.bgColor && r.bgColor.a > 0.04))) role = 'art';
      // Colors the game sets on the element itself (skin tones, color picks)
      // are content, not decoration.
      else if ((r.inlineFill && base && base.a > 0.04) || /swatch/i.test(typeof el.className === 'string' ? el.className : '')) role = 'art';
      else role = classifyFill(base, stops);
      roles.set(el, role);
      r.role = role;
      r.base = base;
      r.stops = stops;
    }
    // What each element is drawn on (for choosing a readable text color).
    const fillOf = (role, r) => {
      if (role === 'accent') return hexToObj(pal.accent);
      if (role === 'danger') return hexToObj(DANGER_FILL);
      if (role === 'tone' && r && r.base) return { ...r.base, a: 1 };
      if (role === 'art' && r && r.base && r.base.a > 0.5 && hslOf(r.base).s > 0.35) return r.base;
      if (role === 'panel' || role === 'card' || role === 'close' || role === 'field') return pal.readBg;
      return null;
    };
    // Side-by-side outlined columns with a small gap: hide the facing edges
    // and draw one line in the middle of the gap on their parent.
    const dividerHide = new Map();
    const dividerLine = new Map();
    for (const pr of reads) {
      const kids = Array.from(pr.el.children).map((k) => readOf.get(k)).filter((k) => k && k.hasBorder && k.rect.height > 40 &&
        ['card', 'clear'].includes(k.role));
      // Only real layout columns (items | preview): two of them, both wide
      // and most of the panel's height. Rows of cards are left alone.
      const rootH = rootBox.height || 1;
      if (kids.length !== 2 || kids.some((k) => k.rect.width < 150 || k.rect.height < rootH * 0.5)) continue;
      for (let i = 0; i + 1 < kids.length; i++) {
        const a = kids[i], b = kids[i + 1];
        const gap = b.rect.left - a.rect.right;
        const top = Math.max(a.rect.top, b.rect.top), bottom = Math.min(a.rect.bottom, b.rect.bottom);
        if (gap < 2 || gap > 28 || bottom - top < Math.min(a.rect.height, b.rect.height) * 0.8) continue;
        if (!a.frame.bw.right || !b.frame.bw.left) continue;
        (dividerHide.get(a.el) || dividerHide.set(a.el, new Set()).get(a.el)).add('right');
        (dividerHide.get(b.el) || dividerHide.set(b.el, new Set()).get(b.el)).add('left');
        const pf = pr.frame;
        dividerLine.set(pr.el, {
          x: Math.round((a.rect.right + b.rect.left) / 2 - pf.rect.left - pf.bw.left - 0.5),
          y: Math.round(top - pf.rect.top - pf.bw.top), h: Math.round(bottom - top),
          color: pal.innerLine
        });
      }
    }
    // Each element's own fill, then the nearest fill behind any element.
    const OWN_FILL_ROLES = new Set(['accent', 'danger', 'tone', 'art']);
    for (const r of reads) r.el.__mpSkinFill = fillOf(r.role, r);
    const backdropOf = (el) => {
      for (let n = el; n && n !== root.parentElement; n = n.parentElement) {
        if (n.__mpSkinFill) return { fill: n.__mpSkinFill, role: n.__mpSkinRole === undefined ? roles.get(n) : (roles.get(n) || n.__mpSkinRole) };
      }
      return { fill: pal.readBg, role: 'panel' };
    };
    const isSurfaceFill = (f) => Boolean(f && f.surface);

    for (const r of reads) {
      const { el, role } = r;
      const s = {};
      const lineFor = role === 'panel' ? pal.line : pal.innerLine;
      if (role === 'panel') {
        s['background-color'] = pal.panelBg;
        s['background-image'] = 'none';
        s['border-color'] = pal.line;
        s['box-shadow'] = pal.glass ? '0 8px 24px rgba(0, 0, 0, 0.14)' : 'none';
        if (root.matches('.mp-toast')) {
          // The message toast: an accent stripe on the left, a soft shadow so
          // it lifts off the pad, bold readable words.
          s['box-shadow'] = `0 8px 22px rgba(0, 0, 0, ${pal.light ? 0.18 : 0.38})`;
          s['border-width'] = '1px'; s['border-style'] = 'solid';
          s['border-radius'] = '10px';
          s['font-weight'] = '700';
          // Lined up with the cards in the top row: same top edge, same height,
          // words centered in it.
          const refEl = Array.from(document.querySelectorAll('#random-room-button, #current-room-panel, #player-hud-card, #currency-hud .balance-card'))
            .find((n) => { const q = n.getBoundingClientRect(); return q.height > 0 && q.width > 0; });
          const ref = refEl ? refEl.getBoundingClientRect() : null;
          const refRadius = refEl ? parseFloat(getComputedStyle(refEl).borderTopLeftRadius) : 0;
          if (refRadius > 0) s['border-radius'] = `${refRadius}px`;
          const rowTop = ref ? ref.top : 12;
          const rowH = ref ? ref.height : 50;
          s['top'] = `${Math.round(rowTop)}px`;
          s['box-sizing'] = 'border-box';
          s['min-height'] = `${Math.round(rowH)}px`;
          s['align-items'] = 'center';
          s['justify-content'] = 'center';
          s['padding'] = '6px 20px';
          s['line-height'] = '1.25';
        } else if (root.matches('.mp-notification')) {
          s['box-shadow'] = `0 8px 22px rgba(0, 0, 0, ${pal.light ? 0.18 : 0.38})`;
          s['border-width'] = '1px'; s['border-style'] = 'solid';
        }
        if (pal.glass) { s['backdrop-filter'] = 'blur(16px) saturate(115%)'; s['-webkit-backdrop-filter'] = 'blur(16px) saturate(115%)'; }
        if (!r.hasBorder) { s['border-width'] = '1px'; s['border-style'] = 'solid'; }
      } else if (role === 'card') {
        const holdsField = (r.hasBorder || r.hasShadow) && el.querySelector(':scope > input:not([type="checkbox"]):not([type="radio"])');
        s['background-color'] = holdsField ? pal.fieldBg : (r.hasBorder || r.hasShadow) ? pal.cardBg : (pal.glass ? 'transparent' : pal.cardBg);
        s['background-image'] = 'none';
        s['box-shadow'] = 'none';
        if (r.hasBorder || r.hasShadow) { s['border-color'] = lineFor; if (!r.hasBorder) { s['border-width'] = '1px'; s['border-style'] = 'solid'; } }
        // Clothes you have on (in the preview): an accent border and a soft
        // accent glow, small enough to stay inside the gap between cards. On
        // Glass the card also gets a faint accent tint and a thin dark ring
        // under the glow, so it reads clearly on the frost.
        if (el.matches('#clothes-items .clothes-card.equipped')) {
          // A charcoal (very dark) accent wouldn't show as a glow: white then.
          const glow = isAccentDark() ? '#FFFFFF' : pal.accent;
          s['border-color'] = glow;
          if (!r.hasBorder) { s['border-width'] = '1px'; s['border-style'] = 'solid'; }
          s['box-shadow'] = pal.glass
            ? `0 0 0 1px ${glow}, 0 0 0 2px rgba(0, 0, 0, 0.45), 0 0 6px 1px ${glow}`
            : `0 0 0 1px ${glow}, 0 0 5px 1px ${glow}`;
          if (pal.glass) s['background-color'] = `color-mix(in srgb, ${glow} 22%, transparent)`;
        }
      } else if (role === 'accent' || role === 'danger') {
        s['background-color'] = role === 'accent' ? pal.accent : DANGER_FILL;
        s['background-image'] = 'none';
        s['box-shadow'] = 'none';
        if (r.hasBorder) s['border-color'] = pal.light ? 'rgba(0, 0, 0, 0.35)' : '#000000';
      } else if (role === 'tone') {
        const t = r.base;
        s['background-color'] = `rgb(${Math.round(t.r)}, ${Math.round(t.g)}, ${Math.round(t.b)})`;
        s['background-image'] = 'none';
        s['box-shadow'] = 'none';
        if (r.hasBorder) s['border-color'] = pal.light ? 'rgba(0, 0, 0, 0.35)' : '#000000';
      } else if (role === 'clear') {
        if (r.bgImage !== 'none') s['background-image'] = 'none';
        if (r.bgColor && r.bgColor.a > 0) s['background-color'] = 'transparent';
        if (r.hasShadow) s['box-shadow'] = 'none';
        // A see-through text button gets no outline box (Copy, Paste, Clear
        // furniture); table and row lines keep the theme's line color.
        if (r.hasBorder) s['border-color'] = el.matches('button, [role="button"]') ? 'transparent' : lineFor;
      } else if (role === 'art') {
        // Keep the picture; drop a white/gray box behind a picture file.
        // Color swatches (hoodie, joggers, hair…) are never cleared.
        const isSwatch = r.inlineFill || /swatch/i.test(typeof el.className === 'string' ? el.className : '');
        if (!isSwatch && /url\(/i.test(r.bgImage) && r.bgColor && r.bgColor.a > 0 && hslOf(r.bgColor).s < 0.35) s['background-color'] = 'transparent';
        if (r.hasShadow && !isSwatch) s['box-shadow'] = 'none';
      } else if (role === 'field') {
        const wrap = el.parentElement;
        const wrapRead = wrap && readOf.get(wrap);
        const wrapped = wrap && wrap !== root && (wrapRead ? (wrapRead.hasBorder || wrapRead.hasShadow) : wrap.__mpSkinRole === 'card') &&
          wrap.getBoundingClientRect().height - el.getBoundingClientRect().height < 18;
        s['background-color'] = wrapped ? 'transparent' : pal.fieldBg;
        s['background-image'] = 'none';
        if (!wrapped) s['border-color'] = lineFor;
        s['box-shadow'] = 'none';
        s['outline'] = 'none';
      } else if (role === 'cliptext') {
        s['background-image'] = 'none';
        s['background-color'] = 'transparent';
      } else if (role === 'close') {
        const compactX = root.matches('.mp-context');
        // The X is drawn as a small centered picture (a font's × sits low),
        // so it is exactly in the middle of the button.
        const xInk = encodeURIComponent('#FFFFFF');
        Object.assign(s, {
          'background-image': `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2 2L10 10M10 2L2 10' stroke='${xInk}' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")`,
          'background-repeat': 'no-repeat', 'background-position': 'center', 'background-size': '12px 12px',
          'text-indent': '-9999px', 'overflow': 'hidden', 'font-size': '0',
        });
        Object.assign(s, {
          'background-color': DANGER_FILL,   // every panel's X is red
          'border-color': '#000000', 'border-width': '1px', 'border-style': 'solid',
          'border-radius': '6px', 'box-shadow': 'none', 'outline': 'none',
          ...(compactX
            ? { 'width': '24px', 'height': '24px', 'min-width': '24px', 'min-height': '24px', 'max-width': '24px', 'max-height': '24px', 'background-size': '10px 10px', 'border-radius': '5px' }
            : { 'width': '28px', 'height': '28px', 'min-width': '28px', 'min-height': '28px', 'max-width': '28px', 'max-height': '28px' }),
          'padding': '0', 'display': 'inline-flex', 'align-items': 'center', 'justify-content': 'center',
          'line-height': '0'
        });
      }
      // Words: a color that reads on whatever is behind them.
      if (role === 'art' && hasOwnText(el) && r.base && r.base.a > 0.5) {
        // Words printed on decorative art (holiday tiles): white or charcoal,
        // whichever reads best on that art.
        // The art's first real color (not its little white sparkles) is what
        // the words sit on.
        const under = (r.stops && r.stops.find((c) => { const t = hslOf(c); return c.a > 0.5 && t.s > 0.35 && t.l > 0.15 && t.l < 0.8; })) || r.base;
        const ink = contrast(under, { r: 255, g: 255, b: 255 }) >= 3 ? '#FFFFFF' : inkOn(under);
        s['color'] = ink;
        s['-webkit-text-fill-color'] = ink;
      }
      if (role !== 'art') {
        let ink;
        const inTitle = titleBars.some((bar) => bar.contains(el));
        if (inTitle && role !== 'close' && role !== 'field' && (role === 'accent' || role === 'clear' || role === 'cliptext')) ink = '#FFFFFF';
        else if (role === 'accent') ink = pal.accentInk;
        else if (role === 'danger' || role === 'tone') ink = inkOn(el.__mpSkinFill);
        else if (role === 'close') ink = pal.text;
        else {
          const { fill: behind, role: behindRole } = OWN_FILL_ROLES.has(role) && el.__mpSkinFill
            ? { fill: el.__mpSkinFill, role }
            : backdropOf(el.parentElement || el);
          const own = r.color;
          const ownText = hasOwnText(el) ? (el.textContent || '').trim() : '';
          const isArrow = /^[▶▸►›>▼▾⌄▲▴⌃◀◂‹<❯❮]$/.test(ownText) || /chevron|caret|arrow/i.test(typeof el.className === 'string' ? el.className : '');
          const inButton = Boolean(el.closest('button, [role="button"]'));
          const ownRed = own && hslOf(own).s > 0.3 && (hslOf(own).h < 15 || hslOf(own).h > 340);
          if (!isSurfaceFill(behind)) {
            ink = behindRole === 'accent' ? pal.accentInk : inkOn(behind);
          } else if (isArrow) {
            ink = pal.accent;                                // ▶ arrows: the accent color
          } else if (inButton && !ownRed) {
            // Button words: plain white/charcoal (Collectables, Refresh…);
            // dimmed only on a disabled button.
            ink = el.closest('button:disabled, [aria-disabled="true"]') ? pal.muted : pal.text;
          } else if (root.matches('.mp-context, .mp-view-whats-new') && (!ownRed || inButton)) {
            ink = pal.text;                                  // player panel: plain words, buttons too (Luv count keeps its red)
          } else if (pal.glass && !ownRed && own && hslOf(own).s > 0.3) {
            ink = '#FFFFFF';                                 // Glass: words are white with the black glow (names too)
          } else if (own && own.a > 0.6 && hslOf(own).s > 0.45 && contrast(own, pal.readBg) >= 3) {
            ink = `rgb(${own.r}, ${own.g}, ${own.b})`;     // gold prices, red warnings… kept when readable
          } else if (own && own.a > 0.6 && hslOf(own).s > 0.3) {
            // A colored word that is too dark/light here (red "Clear
            // furniture"…): same color, made readable.
            const { h, s: sat } = hslOf(own);
            ink = `hsl(${Math.round(h)}, ${Math.round(Math.min(sat, 0.85) * 100)}%, ${pal.light ? 36 : 70}%)`;
          } else if (own && hslOf(own).s <= 0.45 && hslOf(own).l > 0.3 && hslOf(own).l < 0.72) {
            ink = pal.muted;                                // the game's gray small print
          } else {
            ink = pal.text;
          }
        }
        // Notifications: every word plain and fully readable.
        if (isNotice && role !== 'accent' && role !== 'close' && !inTitle &&
            !(el.closest('button, [role="button"]') && readOf.get(el.closest('button, [role="button"]'))?.role === 'accent')) ink = pal.text;
        s['color'] = ink;
        s['-webkit-text-fill-color'] = ink;
        const darkInk = /^#2/.test(ink) || ink === pal.accentInk && pal.accentInk !== '#FFFFFF';
        // Red words (Luv, Remove friend, Block, Report player…) glow white on
        // Glass instead of black.
        const redInk = (() => {
          const rgb = parseCssColor(ink);
          if (rgb) { const t = hslOf(rgb); return t.s > 0.3 && (t.h < 15 || t.h > 335); }
          const m = /^hsl\(\s*([\d.]+)/i.exec(ink);
          return Boolean(m) && (+m[1] < 15 || +m[1] > 335);
        })();
        if (pal.glass && redInk && !darkInk) {
          // A true red reads clearly against the white glow (light reds wash out).
          const deep = /pink|luv/i.test(el.className && el.className.baseVal === undefined ? el.className : '') ? '#C8285A' : '#D42A36';
          s['color'] = deep; s['-webkit-text-fill-color'] = deep;
        }
        s['text-shadow'] = !pal.glass || darkInk ? 'none' : redInk ? '0 0 2px rgba(255, 255, 255, 0.55)' : pal.glow;
      }
      if (notice && role !== 'art') {
        if (el === root) {
          if (notice.fixed) {
            s['background-color'] = notice.fixed;
            s['backdrop-filter'] = 'none'; s['-webkit-backdrop-filter'] = 'none';
          }
          if (root.matches('.mp-toast')) s['box-shadow'] = `0 8px 22px rgba(0, 0, 0, ${pal.light ? 0.18 : 0.38})`;
        } else if (titleBars.includes(el)) {
          // A slim header in the card's own color (no accent), so the card
          // is not twice its size.
          s['background-color'] = 'transparent';
          s['background-image'] = 'none';
          s['border-bottom-color'] = 'transparent';
          s['box-shadow'] = 'none';
          s['padding'] = '6px 6px 0 12px';
          s['min-height'] = '0';
        } else if (role === 'accent' || role === 'card' || role === 'tone') {
          // Buttons (View…): charcoal with an outline. Friend request's
          // "Accept request": the accent color.
          const accentBtn = notice.accentAction && el.matches('button, [role="button"]');
          s['background-color'] = accentBtn ? pal.accent : notice.fixed ? '#242424' : pal.cardBg;
          s['background-image'] = 'none';
          s['border-color'] = accentBtn || notice.fixed ? '#000000' : lineFor;
          if (!r.hasBorder) { s['border-width'] = '1px'; s['border-style'] = 'solid'; }
        }
        if (role === 'close') {
          // Notification X: charcoal with a white X (not red).
          s['background-color'] = '#242424';
          s['border-color'] = '#000000';
          Object.assign(s, { 'width': '22px', 'height': '22px', 'min-width': '22px', 'min-height': '22px', 'max-width': '22px', 'max-height': '22px', 'background-size': '9px 9px', 'border-radius': '5px' });
        } else if (s['color']) {
          const onButton = ['accent', 'card', 'tone'].includes(role) || (el.closest('button, [role="button"]') && el.closest('button, [role="button"]') !== root && root.contains(el.closest('button, [role="button"]')));
          const btn = el.matches('button, [role="button"]') ? el : el.closest('button, [role="button"]');
          const onAccentBtn = notice.accentAction && btn && btn !== root && root.contains(btn);
          const ink = onAccentBtn ? pal.accentInk : onButton ? (notice.fixed ? '#FFFFFF' : pal.text) : notice.ink;
          s['color'] = ink; s['-webkit-text-fill-color'] = ink;
          s['text-shadow'] = (pal.glass && !notice.fixed && ink === '#FFFFFF') ? pal.glow : 'none';
        }
      }
      // Player menu: the header is the panel's own color (charcoal / white /
      // glass), not the accent, with a thin line under it.
      if (root.matches('.mp-context') && role !== 'art' && role !== 'close') {
        if (titleBars.includes(el)) {
          s['background-color'] = 'transparent';
          s['background-image'] = 'none';
          s['box-shadow'] = 'none';
          s['border-bottom-color'] = pal.innerLine;
          s['border-bottom-width'] = '1px';
          s['border-bottom-style'] = 'solid';
        }
        if (titleBars.some((bar) => bar.contains(el)) && s['color']) {
          s['color'] = pal.text; s['-webkit-text-fill-color'] = pal.text;
          s['text-shadow'] = pal.glass ? pal.glow : 'none';
        }
      }
      // Headers pinned at the top of a scrolling list (Furniture / Clothing /
      // Floors / Walls tabs) get a solid background, so the list scrolls
      // cleanly underneath instead of showing words on words.
      if (r.sticky && el !== root && (role === 'clear' || role === 'card')) {
        if (pal.glass) {
          s['background-color'] = 'rgba(58, 62, 68, 0.72)';
          s['backdrop-filter'] = 'blur(16px) saturate(115%)';
          s['-webkit-backdrop-filter'] = 'blur(16px) saturate(115%)';
        } else {
          s['background-color'] = pal.panelBg;
        }
        s['background-image'] = 'none';
        if (r.zAuto) s['z-index'] = '2';
      }
      // Clean edges 1: an inner frame lying along the panel's own outline
      // (Shop/Clothes main area, side columns) draws no second outline there,
      // so there is never a doubled border or a corner curling under the title.
      if ((role === 'card' || role === 'clear') && el !== root && rootInner) {
        const near = ['top', 'right', 'bottom', 'left'].filter((side) => Math.abs(r.rect[side] - rootInner[side]) <= 8);
        const touchesTitle = titleBottom !== null && Math.abs(r.rect.top - titleBottom) <= 8;
        if (touchesTitle && !near.includes('top')) near.push('top');
        if (near.length >= 2 && (r.hasBorder || s['border-width'])) {
          const line = s['border-color'] || lineFor;
          delete s['border-color'];
          ['top', 'right', 'bottom', 'left'].forEach((side) => { s[`border-${side}-color`] = near.includes(side) ? 'transparent' : line; });
          if (pal.glass && role === 'card') s['background-color'] = 'transparent';
          const rad = (a, b) => (near.includes(a) || near.includes(b)) ? '0' : null;
          const corners = { 'border-top-left-radius': rad('top', 'left'), 'border-top-right-radius': rad('top', 'right'), 'border-bottom-left-radius': rad('bottom', 'left'), 'border-bottom-right-radius': rad('bottom', 'right') };
          for (const k in corners) if (corners[k] !== null) s[k] = corners[k];
        }
      }
      // Clean edges 2: outlined cards stacked flush (category lists) get an
      // even 6px gap, so outlines never double up or notch at the corners.
      if ((role === 'card' || role === 'accent' || role === 'danger' || role === 'tone' || role === 'art') && (r.hasBorder || s['border-width'])) {
        const prev = r.above;
        // Work from the row's natural spacing: take away the gap we added on
        // an earlier pass if it is still there. (Measuring with it included
        // made a re-rendered list lose the gap on some rows: rows in pairs.)
        const ours = el.__mpSkinApplied && el.__mpSkinApplied['margin-top'];
        const added = (ours && el.style.getPropertyValue('margin-top') === ours && el.__mpGapAdded) || 0;
        el.__mpGapAdded = 0;
        if (prev && prev.rect.height > 0) {
          const gapY = r.rect.top - prev.rect.bottom - added;
          const baseMargin = r.marginTop - added;
          const overlapX = Math.min(r.rect.right, prev.rect.right) - Math.max(r.rect.left, prev.rect.left);
          // Only list items: about the same width, and not big areas.
          const sameWidth = Math.abs(r.rect.width - prev.rect.width) <= Math.max(r.rect.width, prev.rect.width) * 0.1;
          if (sameWidth && r.rect.height < 140 && prev.rect.height < 140 &&
              gapY > -3 && gapY < 2 && overlapX > Math.min(r.rect.width, prev.rect.width) * 0.6) {
            const add = 6 - Math.max(0, gapY);
            s['margin-top'] = `${Math.round(baseMargin + add)}px`;
            el.__mpGapAdded = add;
          }
        }
      }
      // Clean edges 3: a shape sitting in a corner follows that corner — the
      // same rounding as the frame around it (minus its outline), or square
      // where that corner is square. No rounded edge pokes into a corner.
      if (el !== root && !el.matches('button, [role="button"], a, input, select, textarea') &&
          ['card', 'accent', 'danger', 'tone', 'clear'].includes(role) && (r.frame.boxed || s['background-color'])) {
        const box = r.rect;
        const edgeOf = (side) => {
          // nearest framing ancestor whose inner edge this side lies on
          for (let a = el.parentElement; a && root.contains(a); a = a.parentElement) {
            const f = (readOf.get(a) && readOf.get(a).frame) || frameOf(a);
            if (a !== root && !f.boxed) continue;
            const inner = side === 'top' ? f.rect.top + f.bw.top : side === 'bottom' ? f.rect.bottom - f.bw.bottom
              : side === 'left' ? f.rect.left + f.bw.left : f.rect.right - f.bw.right;
            if (Math.abs(box[side] - inner) <= 2) return { a, f };
            if (a === root) return null;
          }
          return null;
        };
        const edges = { top: edgeOf('top'), right: edgeOf('right'), bottom: edgeOf('bottom'), left: edgeOf('left') };
        for (const [v, h] of [['top', 'left'], ['top', 'right'], ['bottom', 'right'], ['bottom', 'left']]) {
          const ev = edges[v], eh = edges[h];
          if (!ev || !eh) continue;
          const corner = `${v}-${h}`;
          let want = 0;
          if (ev.a === eh.a) want = Math.max(0, ev.f.rad[corner] - Math.max(ev.f.bw[v], ev.f.bw[h]));
          if (Math.abs((r.frame.rad[corner] || 0) - want) > 0.5) s[`border-${corner}-radius`] = `${want}px`;
        }
      }
      // Clean edges 4: one outline thickness all round (the game draws a
      // thicker bottom edge on many buttons and cards).
      if (role !== 'field' && role !== 'art' && r.hasBorder) {
        const widths = ['top', 'right', 'bottom', 'left'].map((side) => r.frame.bw[side]).filter((w) => w > 0);
        const thin = widths.length ? Math.min(...widths) : 0;
        if (thin > 0) ['top', 'right', 'bottom', 'left'].forEach((side) => {
          if (r.frame.bw[side] > thin + 0.25) s[`border-${side}-width`] = `${thin}px`;
        });
      }
      // The line under a panel's title bar: 1px like every other line.
      if (titleBars.includes(el) && r.frame.bw.bottom > 1) s['border-bottom-width'] = '1px';
      // Two columns side by side (items | preview): one line in the middle of
      // the gap instead of two close lines.
      const hide = dividerHide.get(el);
      if (hide) {
        const line = s['border-color'] || lineFor;
        if (s['border-color']) {
          delete s['border-color'];
          ['top', 'right', 'bottom', 'left'].forEach((side) => { if (!s[`border-${side}-color`]) s[`border-${side}-color`] = line; });
        }
        hide.forEach((side) => { s[`border-${side}-color`] = 'transparent'; });
      }
      const divider = dividerLine.get(el);
      if (divider) {
        s['background-image'] = `linear-gradient(${divider.color}, ${divider.color})`;
        s['background-repeat'] = 'no-repeat';
        s['background-size'] = `1px ${divider.h}px`;
        s['background-position'] = `${divider.x}px ${divider.y}px`;
      }
      // Text buttons (Snap to grid, Set spawn, tabs, categories…) light up in
      // the accent on hover. Their resting colors go through CSS variables so
      // the hover rule can take over (an inline color would block it).
      const hoverBtn = !notice && (role === 'clear' || role === 'card') && isHoverButton(el);
      const inHoverBtn = !hoverBtn && el.parentElement && el.parentElement.closest('[data-mp-skin-hover]') &&
        root.contains(el.parentElement.closest('[data-mp-skin-hover]'));
      if (hoverBtn || inHoverBtn) {
        if (hoverBtn) {
          s['--mp-hbg'] = s['background-color'] || 'transparent';
          delete s['background-color'];
          // Outline: whatever it has at rest (none for see-through buttons),
          // and the same clean outline on hover for every one (Copy = Paste).
          s['--mp-hbc'] = s['border-color'] || (r.hasBorder ? lineFor : 'transparent');
          delete s['border-color'];
          ['top', 'right', 'bottom', 'left'].forEach((side) => delete s[`border-${side}-color`]);
          if (!(r.frame.bw.top || r.frame.bw.left)) { s['border-width'] = '1px'; s['border-style'] = 'solid'; }
          // Square buttons (Clear furniture, Copy) get the same rounding as
          // the buttons next to them, so the hover shape matches.
          if (!Object.values(r.frame.rad).some((v) => v > 0)) {
            const sib = [...(el.parentElement ? el.parentElement.querySelectorAll('button') : [])]
              .map((b) => parseFloat(getComputedStyle(b).borderTopLeftRadius) || 0).find((v) => v > 0);
            s['border-radius'] = `${sib || 6}px`;
          }
          if (s['background-image'] === undefined && r.bgImage !== 'none') s['background-image'] = 'none';
        }
        if (s['color']) {
          s['--mp-dink'] = s['color'];
          delete s['color'];
          delete s['-webkit-text-fill-color'];
        }
      }
      for (const [attr, on] of [['data-mp-skin-hover', hoverBtn], ['data-mp-skin-ink', (hoverBtn || inHoverBtn) && Boolean(s['--mp-dink'])]]) {
        if (on) { if (!el.hasAttribute(attr)) el.setAttribute(attr, ''); }
        else if (el.hasAttribute(attr)) el.removeAttribute(attr);
      }
      if (s['border-color'] && r.thickSides.length && role === 'field') {
        const line = s['border-color'];
        delete s['border-color'];
        ['top', 'right', 'bottom', 'left'].filter((side) => !r.thickSides.includes(side))
          .forEach((side) => { s[`border-${side}-color`] = line; });
      }
      applySkin(el, s);
      // ::before / ::after add-ons (count badges, gloss strips): restyled by
      // the skin stylesheet through these marks.
      for (const which of ['before', 'after']) {
        const ps = r.pseudo.find((x) => x.which === which);
        let mark = '';
        if (ps && role !== 'art' && !/url\(/i.test(ps.bgImage)) {
          const pstops = /gradient/i.test(ps.bgImage) ? colorsIn(ps.bgImage) : null;
          const pbase = pstops && pstops.length ? averageColor(pstops) : ps.bgColor;
          const kind = classifyFill(pbase, pstops);
          // Shapes without words (online/offline dots, markers) keep the
          // game's colors: online stays green, offline stays gray.
          const hasWords = !/^(["'])\1$/.test(ps.content.trim());
          const paleDecor = !hasWords && pstops && pbase && hslOf(pbase).l > 0.8;   // white clouds / gloss
          if (hasWords && kind === 'card') mark = 'card';
          else if (hasWords && kind === 'accent') mark = 'accent';
          else if ((kind === 'clear' && pstops) || paleDecor) mark = 'clear';
        }
        const attr = `data-mp-skin-${which}`;
        if (mark) { if (el.getAttribute(attr) !== mark) el.setAttribute(attr, mark); }
        else if (el.hasAttribute(attr)) el.removeAttribute(attr);
      }
      if (role === 'close') { if (!el.hasAttribute('data-mp-skin-close')) el.setAttribute('data-mp-skin-close', ''); }
      else if (el.hasAttribute('data-mp-skin-close')) el.removeAttribute('data-mp-skin-close');
      el.__mpSkinRole = role;
    }
    // Remember each box as it now sits (after our gaps and corners).
    const rb2 = root.getBoundingClientRect();
    const rootGeo2 = `${Math.round(rb2.width / 2)}x${Math.round(rb2.height / 2)}`;
    for (const r of reads) {
      const q = r.el.getBoundingClientRect();
      r.el.__mpSkinSig = elementSignature(r.el, pal, `${rootGeo2}:${Math.round(q.width / 2)}x${Math.round(q.height / 2)}`);
    }
  };

  let skinObserver = null;
  let skinStyleObserver = null;
  let skinQueued = false;
  function skinAllPanels() {
    skinQueued = false;
    const pal = skinPalette();
    document.querySelectorAll(SKIN_ROOT_SELECTOR).forEach((root) => {
      if (!root.isConnected || root.closest('#mp-game-hub')) return;
      // A whole holiday window (the Christmas calendar…) stays the game's own.
      if (root.matches(HANDS_OFF_SELECTOR)) {
        if (root.hasAttribute('data-mp-skin')) root.removeAttribute('data-mp-skin');
        [root, ...root.querySelectorAll('*')].forEach((el) => { if (el.__mpSkinApplied) unskin(el); el.__mpSkinSig = null; });
        return;
      }
      const rect = root.getBoundingClientRect();
      if (!rect.width && !rect.height) return;
      try { skinPanel(root, pal); } catch (err) { console.warn('[Hexed] panel skin:', err); }
    });
    openSkinRoots = Array.from(document.querySelectorAll(SKIN_ROOT_SELECTOR));
    // Our own writes are not changes to react to.
    if (skinObserver) skinObserver.takeRecords();
    // Inline styles are watched inside open panels only (late thumbnails
    // loading in). Re-attached after our writes, so they aren't seen.
    if (skinStyleObserver) {
      skinStyleObserver.disconnect();
      openSkinRoots.forEach((root) => skinStyleObserver.observe(root, { attributes: true, subtree: true, attributeFilter: ['style'] }));
    }
  }
  const queueSkin = () => {
    if (skinQueued) return;
    skinQueued = true;
    // Before the next paint, so a panel never shows the game's colors first.
    queueMicrotask(skinAllPanels);
  };
  // Cheap watching: walking avatars change styles every frame, so only
  // panels opening/closing and changes inside an open panel count.
  const SKIN_TRIGGER = '.catalog-modal, .hud-popup, #edit-bar, #edit-controls, dialog, .mp-overlay, .mp-dialog, .mp-toast, .mp-notifications, .mp-notification, .mp-context';
  let openSkinRoots = [];
  skinObserver = new MutationObserver((records) => {
    if (skinQueued) return;
    for (const rec of records) {
      const t = rec.target;
      if (rec.type === 'attributes') {
        if (rec.attributeName === 'style') {
          // Late pictures (thumbnails loading in) inside an open panel only.
          if (openSkinRoots.length && openSkinRoots.some((root) => root.contains(t))) { queueSkin(); return; }
          continue;
        }
        if (t.nodeType === 1 && t.matches(SKIN_TRIGGER)) { queueSkin(); return; }
      } else {
        for (const n of rec.addedNodes) {
          if (n.nodeType === 1 && n.matches(SKIN_TRIGGER)) { queueSkin(); return; }
        }
      }
      if (openSkinRoots.length && openSkinRoots.some((root) => root.contains(t))) { queueSkin(); return; }
    }
  });
  skinStyleObserver = new MutationObserver(() => { if (!skinQueued) queueSkin(); });
  // Panels zoom/slide in: measure again once that settles.
  const settleSkin = (e) => {
    const t = e.target;
    if (t && t.nodeType === 1 && (t.matches(SKIN_TRIGGER) || openSkinRoots.some((root) => root === t || root.contains(t) || t.contains(root)))) queueSkin();
  };
  document.addEventListener('animationend', settleSkin, true);
  document.addEventListener('transitionend', settleSkin, true);
  window.addEventListener('resize', () => { if (openSkinRoots.length) queueSkin(); }, { passive: true });
  skinObserver.observe(document.documentElement, {
    childList: true, subtree: true, attributes: true,
    // (No 'style' here: walking avatars restyle every frame. Styles inside
    // open panels are watched by skinStyleObserver.)
    attributeFilter: ['class', 'hidden', 'open', 'disabled', 'aria-pressed', 'aria-selected', 'aria-current', 'aria-expanded', 'data-active']
  });

  // ---- Farkle ---------------------------------------------------------------
  // 1) Turn order: "1st", "2nd" (and "3rd" when there is a third player) above
  //    each player's picture. The game doesn't send the order (an opening roll
  //    decides it on the server), so it is learned by watching whose turn it
  //    is: whoever starts a round is 1st, the next player 2nd, and so on.
  // (The dice tray is left exactly as the game draws it.)
  const farkleMemory = new Map();
  let farklePanel = null;
  let farkleQueued = false;
  const ORDINALS = ['1st', '2nd', '3rd'];
  const farkleUpdate = () => {
    farkleQueued = false;
    const panel = farklePanel;
    if (!panel || !panel.isConnected) return;
    const seats = Array.from(panel.querySelectorAll('.fk-roster > .fk-seat'));
    const names = seats.map((s) => ((s.querySelector('.fk-nametag') || {}).textContent || '').trim());
    const current = seats.findIndex((s) => s.classList.contains('fk-current'));
    const roundText = ((panel.querySelector('.fk-round strong') || {}).textContent || '');
    const roundMatch = /Round\s+(\d+)/i.exec(roundText);
    const key = names.join('\u0001');
    let mem = farkleMemory.get(key);
    // Seen before the game started (waiting for players): the first turn
    // after the start is surely the 1st player.
    if (current < 0 && /waiting/i.test(roundText) && seats.length >= 1) {
      if (!mem) { mem = { round: 0, seq: [], startKnown: false, order: null, sawWaiting: true }; farkleMemory.set(key, mem); }
      mem.sawWaiting = true;
    }
    if (current >= 0 && seats.length >= 2) {
      const round = roundMatch ? +roundMatch[1] : (mem ? mem.round : 0);
      if (!mem) {
        // First look at this table mid-game: who started this round is not
        // known yet; it will be at the start of the next round.
        mem = { round, seq: [current], startKnown: false, order: null };
        farkleMemory.set(key, mem);
      } else if (mem.sawWaiting && !mem.seq.length) {
        mem.round = round; mem.seq = [current]; mem.startKnown = true; mem.sawWaiting = false;
      } else if (round !== mem.round) {
        if (mem.startKnown && mem.seq.length === seats.length) mem.order = mem.seq.slice();
        mem.round = round; mem.seq = [current]; mem.startKnown = true;
      } else if (!mem.seq.includes(current)) {
        mem.seq.push(current);
      }
    }
    // Work out who is 1st / 2nd / 3rd as far as it is known.
    const labels = new Array(seats.length).fill('');
    if (mem && current >= 0) {
      let order = null;
      if (mem.startKnown && mem.order && mem.order.length === seats.length && mem.seq.every((seat, i) => mem.order[i] === seat)) {
        order = mem.order.slice();            // same order as last round
      } else if (mem.startKnown) {
        order = mem.seq.slice();
        if (order.length === seats.length - 1) order.push(seats.findIndex((_, i) => !order.includes(i)));
        if (order.length === seats.length) mem.order = order.slice();
      } else if (mem.order && mem.order.includes(current)) {
        order = mem.order.slice();
      }
      if (order) order.forEach((seat, n) => { if (seat >= 0 && seat < labels.length && ORDINALS[n]) labels[seat] = ORDINALS[n]; });
    }
    seats.forEach((seat, i) => {
      let tag = seat.querySelector(':scope > .mp-fk-order');
      if (!labels[i]) { if (tag) tag.remove(); return; }
      const avatar = seat.querySelector('.fk-avatar');
      if (!avatar) return;
      if (!tag) { tag = document.createElement('span'); tag.className = 'mp-fk-order'; seat.appendChild(tag); }
      if (tag.textContent !== labels[i]) tag.textContent = labels[i];
      tag.classList.toggle('mp-fk-now', i === current);
      const left = `${Math.round(avatar.offsetLeft + avatar.offsetWidth / 2)}px`;
      const top = `${Math.round(avatar.offsetTop - 9)}px`;
      if (tag.style.left !== left) tag.style.left = left;
      if (tag.style.top !== top) tag.style.top = top;
    });
    farkleWatcher.takeRecords();
  };
  const farkleWatcher = new MutationObserver(() => {
    if (farkleQueued) return;
    farkleQueued = true;
    queueMicrotask(farkleUpdate);
  });
  setInterval(() => {
    const panel = document.getElementById('mp-farkle-panel');
    if (panel === farklePanel) return;
    farkleWatcher.disconnect();
    farklePanel = panel;
    if (panel) { farkleWatcher.observe(panel, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); farkleUpdate(); }
  }, 1000);

  // The top message bar goes away 2.7 seconds after each message appears
  // (the game's own timer is 4.5 s). A new message restarts the count.
  const TOAST_SECONDS = 2.7;
  let toastHideTimer = 0;
  let watchedToast = null;
  const toastWatcher = new MutationObserver(() => {
    const toast = watchedToast;
    if (!toast || toast.hidden) { clearTimeout(toastHideTimer); return; }
    clearTimeout(toastHideTimer);
    toastHideTimer = setTimeout(() => { if (toast.isConnected) toast.hidden = true; }, TOAST_SECONDS * 1000);
  });
  const watchToast = () => {
    const toast = document.querySelector('.mp-toast');
    if (!toast || toast === watchedToast) return;
    watchedToast = toast;
    toastWatcher.disconnect();
    toastWatcher.observe(toast, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  };
  watchToast();
  setInterval(watchToast, 2000);

  // Hover, focus, placeholders and scrollbars can't be inline, so they are a
  // small stylesheet that follows the theme.
  const SKIN_STYLE_ID = 'mp-panel-skin-style';
  const writeSkinStyle = () => {
    const pal = skinPalette();
    const css = `
      /* Room for the glow on worn clothes at the edges of the scrolling grid. */
      #clothes-panel #clothes-items { padding: 6px !important; box-sizing: border-box !important; }
      [data-mp-skin="root"] {
        --mp-skin-card: ${pal.cardBg}; --mp-skin-text: ${pal.text}; --mp-skin-line: ${pal.innerLine};
        --mp-skin-accent: ${pal.accent}; --mp-skin-accent-ink: ${pal.accentInk};
      }
      [data-mp-skin-before="card"]::before, [data-mp-skin-after="card"]::after {
        background-color: var(--mp-skin-card) !important; background-image: none !important;
        border-color: var(--mp-skin-line) !important; box-shadow: none !important;
        color: var(--mp-skin-text) !important; -webkit-text-fill-color: var(--mp-skin-text) !important; text-shadow: none !important;
      }
      [data-mp-skin-before="accent"]::before, [data-mp-skin-after="accent"]::after {
        background-color: var(--mp-skin-accent) !important; background-image: none !important; box-shadow: none !important;
        color: var(--mp-skin-accent-ink) !important; -webkit-text-fill-color: var(--mp-skin-accent-ink) !important; text-shadow: none !important;
      }
      [data-mp-skin-before="clear"]::before, [data-mp-skin-after="clear"]::after {
        background-image: none !important; background-color: transparent !important; box-shadow: none !important;
      }
      /* Text buttons: resting colors from variables, accent on hover. (The
         :is(#mpz#mpz#mpz, *) part only raises priority over the game's own
         hover colors; it matches every element.) */
      [data-mp-skin-hover]:is(#mpz#mpz#mpz, *) {
        background-color: var(--mp-hbg) !important; border-color: var(--mp-hbc, transparent) !important;
        color: var(--mp-dink, ${pal.text}) !important; -webkit-text-fill-color: var(--mp-dink, ${pal.text}) !important;
      }
      [data-mp-skin-ink]:is(#mpz#mpz#mpz, *) {
        color: var(--mp-dink) !important; -webkit-text-fill-color: var(--mp-dink) !important;
      }
      [data-mp-skin-hover]:not(:disabled):hover:is(#mpz#mpz#mpz, *) {
        background-color: ${pal.accent} !important; background-image: none !important; filter: none !important;
        border-color: ${pal.light ? 'rgba(0, 0, 0, 0.35)' : '#000000'} !important;
        color: ${pal.accentInk} !important; -webkit-text-fill-color: ${pal.accentInk} !important; text-shadow: none !important;
      }
      /* Disabled (e.g. Paste before anything is copied): the same outline on
         hover, no fill. */
      [data-mp-skin-hover]:disabled:hover:is(#mpz#mpz#mpz, *) {
        border-color: ${pal.light ? 'rgba(0, 0, 0, 0.35)' : '#000000'} !important;
      }
      [data-mp-skin-hover]:not(:disabled):hover [data-mp-skin-ink]:is(#mpz#mpz#mpz, *) {
        color: ${pal.accentInk} !important; -webkit-text-fill-color: ${pal.accentInk} !important; text-shadow: none !important;
      }
      [data-mp-skin="root"] :is(button, [role="button"], a, summary, .shop-card):not(:disabled):not([data-mp-skin-hover]):hover {
        filter: brightness(${pal.light ? 0.95 : 1.18}) !important;
      }
      /* Friends: the online (green) / offline (gray) dot keeps its color; its
         ring matches the panel instead of a white ring. */
      [data-mp-skin="root"] .mp-person-token::after { border-color: ${pal.glass ? 'rgba(0, 0, 0, 0.45)' : pal.light ? '#EFECE4' : '#242424'} !important; }
      /* Top message bar: centered words while it shows; hidden means hidden. */
      .mp-toast:not([hidden]) { display: flex !important; }
      .mp-toast[hidden] { display: none !important; }
      /* Player panel stats: the numbers cut off very long values, which also
         cut off their glow — a little room inside, same layout outside. */
      html body .mp-context .mp-player-stat-value:is(#mpz#mpz#mpz, *) { padding: 0 4px !important; margin: 0 -4px !important; }
      /* Player panel (click a player): a little smaller, thinner header. */
      html body .mp-context:is(#mpz#mpz#mpz, *) { width: 224px !important; padding: 0 10px 10px !important; }
      html body .mp-context > header:is(#mpz#mpz#mpz, *) {
        margin: 0 -10px 8px !important; padding: 6px 8px 6px 12px !important; min-height: 0 !important;
      }
      html body .mp-context > header > strong:is(#mpz#mpz#mpz, *) { font-size: 15px !important; padding: 0 !important; }
      html body .mp-context > button:is(#mpz#mpz#mpz, *) { margin: 5px 0 !important; padding: 8px 12px !important; font-size: 14px !important; }
      html body .mp-context > .mp-player-stats:is(#mpz#mpz#mpz, *) { margin-bottom: 4px !important; }
      /* Luv notification: a heart before the title and soft hearts floating
         on the right of the red card (behind the words). */
      .mp-notification[data-mp-notice="luv"] { position: relative !important; }
      .mp-notification[data-mp-notice="luv"] > * { position: relative; z-index: 1; }
      .mp-notification[data-mp-notice="luv"]::before {
        content: "" !important; position: absolute !important; inset: 0 !important; z-index: 0 !important;
        pointer-events: none !important; display: block !important;
        background-image: ${HEART_SVG('rgba(255,255,255,0.34)')}, ${HEART_SVG('rgba(255,255,255,0.22)')}, ${HEART_SVG('rgba(255,255,255,0.16)')}, ${HEART_SVG('rgba(255,255,255,0.26)')} !important;
        background-repeat: no-repeat !important;
        background-size: 30px 30px, 20px 20px, 15px 15px, 13px 13px !important;
        background-position: right 44px bottom 9px, right 88px top 12px, right 14px bottom 8px, right 128px bottom 12px !important;
      }
      .mp-notification[data-mp-notice="luv"] > header strong::before {
        content: "" !important; display: inline-block !important; vertical-align: -2px !important;
        width: 15px !important; height: 15px !important; margin-right: 6px !important;
        background: ${HEART_SVG('#FFFFFF')} center / contain no-repeat !important;
        filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.25)) !important;
      }
      /* Drink notifications: the drink itself on the right of the card (the
         game's own drink pictures). */
      ${DRINK_SPRITE() ? `
      .mp-notification[data-mp-notice^="drink-"] { position: relative !important; min-height: 86px !important; }
      .mp-notification[data-mp-notice^="drink-"] > * { position: relative; z-index: 1; }
      .mp-notification[data-mp-notice^="drink-"] > p { padding-right: 56px !important; }
      .mp-notification[data-mp-notice^="drink-"]::before {
        content: "" !important; position: absolute !important; z-index: 0 !important; pointer-events: none !important;
        display: block !important; right: 6px !important; bottom: 2px !important; width: 48px !important; height: 48px !important;
        background: ${DRINK_SPRITE()} no-repeat 0% 50% / 400% 100% !important;
        filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.22)) !important;
      }
      .mp-notification[data-mp-notice="drink-lagoon"]::before { background-position-x: 33.333333% !important; }
      .mp-notification[data-mp-notice="drink-strawberry"]::before { background-position-x: 66.666667% !important; }
      .mp-notification[data-mp-notice="drink-violet"]::before { background-position-x: 100% !important; }` : ''}
      /* Farkle: turn order above each player's picture. */
      #mp-farkle-panel .fk-seat { position: relative; }
      #mp-farkle-panel .mp-fk-order {
        position: absolute; z-index: 4; transform: translateX(-50%); pointer-events: none;
        padding: 1px 7px; border-radius: 8px; white-space: nowrap;
        font: bold 11px/1.25 Arial, sans-serif; letter-spacing: 0.02em; color: #fff5c6;
        background: rgba(9, 52, 30, 0.88); border: 1px solid rgba(174, 215, 131, 0.45);
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3); text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
      }
      #mp-farkle-panel .mp-fk-order.mp-fk-now { border-color: rgba(242, 201, 76, 0.9); }
      /* Community: the Nightclub picture fills its card edge to edge with
         square corners, so the outline sits right on the picture. */
      html body .mp-community-card img { object-fit: cover !important; border-radius: 0 !important; }
      html body .mp-community-card:is(#mpz#mpz#mpz, *) { border-radius: 0 !important; }
      /* Community: the Club 1 / Club 2 / Club 3 buttons — the accent color at
         all times, white words, clean outline. */
      html body .mp-community-dialog .mp-club-options > button:is(#mpz#mpz#mpz, *),
      html body .mp-community-dialog .mp-club-options > button:is(#mpz#mpz#mpz, *):hover,
      html body .mp-community-dialog .mp-club-options > button:is(#mpz#mpz#mpz, *):disabled {
        background: ${pal.accent} !important; background-image: none !important; opacity: 1 !important;
        border: 1px solid #000000 !important; border-radius: 7px !important; box-shadow: none !important;
        color: #FFFFFF !important; -webkit-text-fill-color: #FFFFFF !important; text-shadow: none !important; filter: none !important;
      }
      html body .mp-community-dialog .mp-club-options > button:is(#mpz#mpz#mpz, *) * {
        color: #FFFFFF !important; -webkit-text-fill-color: #FFFFFF !important; text-shadow: none !important; opacity: 1 !important;
      }
      /* Nightclub drink menu: only the ticket under each drink (name, credits,
         luv) changes — charcoal with rounded corners. The drinks, the clip on
         the ticket and the rest of the menu stay the game's own. */
      html body .club-drink-card .club-drink-ticket {
        background: #242424 !important; border: 1px solid #000000 !important;
        border-radius: 8px !important; box-shadow: none !important; color: #FFFFFF !important;
      }
      @media (hover: hover) {
        html body .club-drink-card:not(:disabled):hover .club-drink-ticket { background: #303030 !important; box-shadow: none !important; }
      }
      html body .club-drink-card .club-drink-name, html body .club-drink-card .club-price { color: #FFFFFF !important; -webkit-text-fill-color: #FFFFFF !important; }
      html body .club-drink-card .club-glass-type { color: #B9B9B9 !important; -webkit-text-fill-color: #B9B9B9 !important; }
      html body .club-drink-card .club-drink-values .club-luv { color: #FF9EC4 !important; -webkit-text-fill-color: #FF9EC4 !important; }
      html body .club-drink-card .club-drink-values { border-top-color: #4A4A4A !important; }
      /* Shop: the Furniture / Clothing / Floors / Walls tabs stay put and only
         the category list under them scrolls, in its own area. */
      #shop-panel .home-furnishings-category-rail:has(> .shop-section-tabs) {
        display: flex !important; flex-direction: column !important; overflow: hidden !important;
      }
      #shop-panel .home-furnishings-category-rail > .shop-section-tabs {
        position: static !important; flex: none !important; background: transparent !important;
      }
      #shop-panel .home-furnishings-category-rail:has(> .shop-section-tabs) > :not(.shop-section-tabs) {
        flex: 1 1 auto !important; min-height: 0 !important; overflow-y: auto !important; overflow-x: hidden !important;
        padding-right: 2px !important;
      }
      /* Clothes: a note in the item grid ("Choose multiple hats…") takes only
         the room it needs, not a whole row of item height. */
      :is(#shop-panel, #inventory-panel, #clothes-panel) .catalog-item-grid:has(> :is(p, .hat-stack-hint):first-child) { grid-template-rows: auto !important; }
      :is(#shop-panel, #inventory-panel, #clothes-panel) .catalog-item-grid > :is(p, [class*="hint" i]) { grid-column: 1 / -1 !important; align-self: start !important; height: auto !important; }
      /* Clothes: the category column keeps its full width in small windows,
         so labels like "Expressions" and "Facial Hair" are never cut off. */
      #clothes-panel .catalog-main-body:has(> .clothes-category-rail) {
        grid-template-columns: 92px minmax(0, 1fr) !important;
      }
      #clothes-panel .clothes-category-rail .catalog-category-button small {
        overflow: visible !important; text-overflow: clip !important; white-space: nowrap !important;
      }
      /* Anything inside an X button (its own icon or text) is replaced by the centered X. */
      [data-mp-skin-close] > * { display: none !important; }
      [data-mp-skin="root"] :focus { outline: none !important; }
      [data-mp-skin="root"] :is(input, select, textarea):focus-visible {
        outline: 2px solid ${pal.accent} !important; outline-offset: 1px !important;
      }
      [data-mp-skin="root"] :is(input, textarea)::placeholder { color: ${pal.muted} !important; -webkit-text-fill-color: ${pal.muted} !important; opacity: 1 !important; }
      /* Scrollbars in every panel: accent thumb on a clear track. */
      [data-mp-skin="root"], [data-mp-skin="root"] * { scrollbar-color: ${pal.accent} transparent !important; }
      html body [data-mp-skin="root"]::-webkit-scrollbar, html body [data-mp-skin="root"] *::-webkit-scrollbar { width: 9px !important; height: 9px !important; background: transparent !important; }
      html body [data-mp-skin="root"]::-webkit-scrollbar-track, html body [data-mp-skin="root"] *::-webkit-scrollbar-track { background: transparent !important; box-shadow: none !important; border: 0 !important; }
      html body [data-mp-skin="root"]::-webkit-scrollbar-thumb, html body [data-mp-skin="root"] *::-webkit-scrollbar-thumb {
        background: ${pal.accent} !important; background-clip: padding-box !important;
        border: 2px solid transparent !important; border-radius: 8px !important; box-shadow: none !important; min-height: 24px !important;
      }
      html body [data-mp-skin="root"] *::-webkit-scrollbar-corner { background: transparent !important; }
    `;
    let style = document.getElementById(SKIN_STYLE_ID);
    if (!style) {
      style = document.createElement('style');
      style.id = SKIN_STYLE_ID;
      (document.head || document.documentElement).appendChild(style);
    }
    if (style.textContent !== css) style.textContent = css;
  };
  panelSkinReady = true;
  writeSkinStyle();
  skinAllPanels();

  window.addEventListener('resize', syncLevelCardPosition, { passive: true });

  document.addEventListener('click', (e) => {
    if (isApplying) return;
    if (e.target && e.target.closest && e.target.closest(`#${NAV_ITEM_ID}, #${PANEL_ID}`)) return;
    scheduleApply({}, 90);
  }, false);
})();
  }

  /* ======================================================================
   * 2. PERFORMANCE
   * ==================================================================== */
  function partPerformance() {
(() => {
  'use strict';
  if (window.__MP_PERFORMANCE_ENGINE_V0918__) return;
  window.__MP_PERFORMANCE_ENGINE_V0918__ = true;

  const STORE = 'mp_performance_engine_v040';
  const defaults = {
    stopShines: false, stopFurnitureAnimations: false, stopShadows: false, removeObjects: false,
    shineStateBeforeObjectOff: null, animationStateBeforeObjectOff: null, shadowStateBeforeObjectOff: null,
    collapsed: false, panelX: null, panelY: 72, panelOpen: false
  };
  let settings;
  try {
    const old = JSON.parse(localStorage.getItem(STORE) || '{}');
    settings = { ...defaults, ...old };
    if (typeof old.stopShines !== 'boolean' && typeof old.stopParticles === 'boolean') settings.stopShines = old.stopParticles;
    settings.stopFurnitureAnimations = !!settings.stopFurnitureAnimations;
  } catch { settings = { ...defaults }; }
  // Always start with All Objects OFF so the launcher cannot become permanently hidden.
  // Preserve the user's saved sub-control states, but discard the persisted object-hide toggle.
  settings.removeObjects = false;
  settings.shineStateBeforeObjectOff = null;
  settings.animationStateBeforeObjectOff = null;
  settings.shadowStateBeforeObjectOff = null;
  settings.panelOpen = false;
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(settings)); } catch {} };

  let hudHiddenByTab = false;

  const css = document.createElement('style');
  css.id = 'mp-performance-engine-style-v0921';
  css.textContent = `
    html.mp-perf-stop-furniture-animations #furniture-layer .furniture,
    html.mp-perf-stop-furniture-animations #furniture-layer .furniture * { animation-play-state:paused !important; }
    html.mp-perf-remove-objects #furniture-layer .furniture,
    html.mp-perf-remove-objects #furniture-layer .furniture * {
      visibility:hidden !important; pointer-events:none !important; animation:none !important; transition:none !important;
    }
    html.mp-perf-remove-objects .mp-contact-shadow-floor,
    html.mp-perf-remove-objects .mp-contact-shadow,
    html.mp-perf-stop-shadows .mp-contact-shadow-floor,
    html.mp-perf-stop-shadows .mp-contact-shadow { display:none !important; }
    html.mp-perf-stop-shines [class*="particle" i], html.mp-perf-stop-shines [id*="particle" i],
    html.mp-perf-stop-shines [class*="spark" i], html.mp-perf-stop-shines [id*="spark" i],
    html.mp-perf-stop-shines [class*="shine" i], html.mp-perf-stop-shines [id*="shine" i],
    html.mp-perf-stop-shines [class*="flare" i], html.mp-perf-stop-shines [id*="flare" i],
    html.mp-perf-stop-shines [class*="glow" i], html.mp-perf-stop-shines [id*="glow" i],
    html.mp-perf-stop-shines [class*="confetti" i], html.mp-perf-stop-shines [id*="confetti" i],
    html.mp-perf-stop-shines [class*="twinkle" i], html.mp-perf-stop-shines [id*="twinkle" i],
    html.mp-perf-stop-shines [class*="shimmer" i], html.mp-perf-stop-shines [id*="shimmer" i],
    html.mp-perf-stop-shines [class*="firefly" i], html.mp-perf-stop-shines [id*="firefly" i],
    html.mp-perf-stop-shines [class*="dust" i], html.mp-perf-stop-shines [id*="dust" i],
    html.mp-perf-stop-shines [class*="effect" i], html.mp-perf-stop-shines [id*="effect" i] {
      visibility:hidden !important; animation-play-state:paused !important; transition:none !important;
    }
    /* Glow Duck: its class is "rubber-ducky-glow", so the [class*="glow"] rule above hid the
       whole duck. The duck and its own shine always stay on, whatever Shines is set to.
       (All Objects still hides it, because that rule is more specific.) */
    html.mp-perf-stop-shines [class*="rubber-ducky-glow" i] {
      visibility:visible !important; animation-play-state:running !important;
    }
    html.mp-perf-stop-shines #mp-perf-panel, html.mp-perf-stop-shines #mp-perf-panel *,
    html.mp-perf-stop-shines #mp-perf-launcher { visibility:visible !important; pointer-events:auto !important; }
    #mp-perf-panel { position:fixed; z-index:2147483600; top:72px; left:12px; width:236px;
      color:#eee; background:rgba(24,25,27,.97); border:1px solid #505257; border-radius:10px;
      box-shadow:0 5px 20px rgba(0,0,0,.35); font:12px/1.4 -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;
      user-select:none; overflow:hidden; }
    #mp-perf-panel * { box-sizing:border-box; }
    html.mp-perf-dragging, html.mp-perf-dragging * { user-select:none !important; -webkit-user-select:none !important; }
    html.mp-perf-dragging { cursor:move !important; }
    #mp-perf-head { display:flex; align-items:center; justify-content:space-between;
      height:32px; min-height:32px; max-height:32px; padding:0 9px;
      background:#242424; cursor:move; font-weight:700; overflow:hidden; }
    #mp-perf-head > span { pointer-events:none; white-space:nowrap; }
    #mp-perf-head button { border:0; background:transparent; color:#fff; font-size:16px; line-height:1; cursor:pointer; padding:0 3px; flex-shrink:0; }
    #mp-perf-body { padding:10px; display:grid; gap:8px; }
    #mp-perf-panel button.mp-perf-toggle { width:100%; border:1px solid #2478c8; background:#102d49; color:#eaf5ff;
      border-radius:7px; padding:9px 8px; cursor:pointer; font-size:12px; font-weight:700; text-align:center;
      box-shadow:0 0 5px rgba(45,145,255,.55), inset 0 0 4px rgba(45,145,255,.18);
      transition:background .12s ease, border-color .12s ease, box-shadow .12s ease, color .12s ease; }
    #mp-perf-panel button.mp-perf-toggle.running { border-color:#3998ff; background:#123c63; color:#dceeff;
      box-shadow:0 0 6px rgba(45,145,255,.65), 0 0 12px rgba(45,145,255,.28), inset 0 0 5px rgba(45,145,255,.22); }
    #mp-perf-panel button.mp-perf-toggle.killed { border-color:#ff4d55; background:#541b23; color:#ffe7e8;
      box-shadow:0 0 6px rgba(255,55,65,.72), 0 0 12px rgba(255,55,65,.32), inset 0 0 5px rgba(255,55,65,.2); }
    #mp-perf-panel button.mp-perf-toggle:disabled { cursor:not-allowed; }
    #mp-perf-monitor { background:#191a1c; border:1px solid #414348; border-radius:6px; padding:4px; display:grid; gap:3px; }
    #mp-perf-stats { display:grid; grid-template-columns:repeat(3,1fr); gap:2px; text-align:center; }
    #mp-perf-stats > div { background:#242629; border:1px solid #36383b; border-radius:4px; padding:2px 1px; }
    #mp-perf-stats strong { display:block; font-size:12px; line-height:1.1; color:#eaf5ff; font-variant-numeric:tabular-nums; }
    #mp-perf-stats small { display:block; font-size:7px; color:#aeb1b8; font-weight:700; letter-spacing:.2px; }
    #mp-perf-panel.mp-perf-collapsed #mp-perf-body { display:none; }
    #mp-perf-panel.mp-perf-hidden { display:none !important; }
    #mp-perf-launcher { display:inline-flex !important; align-items:center !important; justify-content:center !important;
      box-sizing:border-box !important; width:50px !important; height:50px !important;
      min-width:50px !important; max-width:50px !important; min-height:50px !important; max-height:50px !important;
      background:#242424 !important; border:1px solid #000 !important; border-radius:8px !important;
      color:#ffdf35 !important; padding:0 !important; margin:0 8px 0 0 !important;
      cursor:pointer !important; flex:0 0 50px !important; position:relative !important; z-index:2147483601 !important;
      pointer-events:auto !important; transform:translateX(8px) !important; }
    #mp-perf-launcher:hover { border-color:#ffdf35 !important; filter:brightness(1.12); }
    #mp-perf-launcher svg { width:26px !important; height:30px !important; display:block !important; pointer-events:none !important; transform:none !important;
      overflow:visible !important; }
    #mp-perf-launcher .mp-bolt-outer { fill:none !important; stroke:#000000 !important; stroke-width:2 !important; stroke-linejoin:round !important; stroke-linecap:round !important; }
    #mp-perf-launcher .mp-bolt-fill { fill:#ffdf35 !important; stroke:none !important; }
    #mp-perf-launcher.mp-perf-open { box-shadow:0 0 0 2px rgba(255,223,53,.45) !important; }
    html.mp-perf-remove-objects #mp-perf-launcher,
    html.mp-perf-tab-hidden #mp-perf-launcher { display:none !important; visibility:hidden !important; pointer-events:none !important; }
  `;
  document.head.appendChild(css);

  const MP_AUTHOR_BANNER_TEXT = '🇺🇸 Made by PrøxyLAB';
  let bannerRunId = 0;
  let bannerHoldTimer = null;
  let bannerRestoreTimer = null;
  let bannerSavedState = null;

  function showPerfAuthorBanner(titleElement) {
    if (!titleElement) return;

    bannerRunId += 1;
    const currentRun = bannerRunId;

    if (bannerHoldTimer) {
      clearTimeout(bannerHoldTimer);
      bannerHoldTimer = null;
    }
    if (bannerRestoreTimer) {
      clearTimeout(bannerRestoreTimer);
      bannerRestoreTimer = null;
    }

    if (!bannerSavedState) {
      bannerSavedState = {
        text: titleElement.textContent || 'Performance',
        style: {
          display: titleElement.style.display,
          width: titleElement.style.width,
          maxWidth: titleElement.style.maxWidth,
          boxSizing: titleElement.style.boxSizing,
          color: titleElement.style.color,
          background: titleElement.style.background,
          border: titleElement.style.border,
          borderRadius: titleElement.style.borderRadius,
          padding: titleElement.style.padding,
          fontSize: titleElement.style.fontSize,
          lineHeight: titleElement.style.lineHeight,
          fontWeight: titleElement.style.fontWeight,
          textAlign: titleElement.style.textAlign,
          opacity: titleElement.style.opacity,
          transform: titleElement.style.transform,
          transition: titleElement.style.transition
        }
      };
    }

    const { text: originalText, style: originalStyle } = bannerSavedState;

    titleElement.style.transition = 'none';
    titleElement.style.opacity = '0';
    titleElement.style.transform = 'translateY(-2px)';
    titleElement.textContent = MP_AUTHOR_BANNER_TEXT;
    Object.assign(titleElement.style, {
      display: 'inline-block',
      width: 'fit-content',
      maxWidth: '100%',
      boxSizing: 'border-box',
      padding: '4px 8.5px',
      color: '#FFFFFF',
      background: '#242424',
      border: '1px solid #555555',
      borderRadius: '6px',
      fontSize: '11px',
      lineHeight: '1',
      fontWeight: '700',
      textAlign: 'center'
    });

    requestAnimationFrame(() => {
      if (currentRun !== bannerRunId) return;
      titleElement.style.transition = 'opacity 250ms ease, transform 250ms ease';
      titleElement.style.opacity = '1';
      titleElement.style.transform = 'translateY(0)';
    });

    bannerHoldTimer = setTimeout(() => {
      if (currentRun !== bannerRunId) return;
      titleElement.style.transition = 'opacity 250ms ease, transform 250ms ease';
      titleElement.style.opacity = '0';
      titleElement.style.transform = 'translateY(-2px)';

      bannerRestoreTimer = setTimeout(() => {
        if (currentRun !== bannerRunId) return;
        titleElement.textContent = originalText;
        Object.assign(titleElement.style, originalStyle);
        bannerSavedState = null;
      }, 200);
    }, 1500);
  }

  const panel = document.createElement('section');
  panel.id = 'mp-perf-panel';
  panel.innerHTML = `
    <div id="mp-perf-head"><span>Performance</span><button id="mp-perf-collapse" title="Collapse">−</button></div>
    <div id="mp-perf-body">
      <button class="mp-perf-toggle" id="mp-perf-stop-shadows" type="button" aria-pressed="false">Shadows</button>
      <button class="mp-perf-toggle" id="mp-perf-stop-shines" type="button" aria-pressed="false">Shines/Sparkles</button>
      <button class="mp-perf-toggle" id="mp-perf-stop-animations" type="button" aria-pressed="false">Object Animations</button>
      <button class="mp-perf-toggle" id="mp-perf-remove-objects" type="button" aria-pressed="false">All Objects</button>
      <div id="mp-perf-monitor">
        <div id="mp-perf-stats">
          <div><strong id="mp-perf-fps">--</strong><small>FPS</small></div>
          <div><strong id="mp-perf-frame">--</strong><small>FRAME ms</small></div>
          <div><strong id="mp-perf-stutters">0</strong><small>STUTTERS</small></div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(panel);
  panel.classList.toggle('mp-perf-collapsed', !!settings.collapsed);
  panel.querySelector('#mp-perf-collapse').textContent = settings.collapsed ? '+' : '−';
  panel.classList.toggle('mp-perf-hidden', !settings.panelOpen);

  const launcher = document.createElement('button');
  launcher.id = 'mp-perf-launcher';
  launcher.type = 'button';
  launcher.title = 'Performance controls';
  launcher.setAttribute('aria-label', 'Performance controls');
  launcher.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="mp-bolt-outer" d="M13.4 1.8 5.7 13h5.1l-.8 9.2L18.4 10h-5.2z"/><path class="mp-bolt-fill" d="M13.4 1.8 5.7 13h5.1l-.8 9.2L18.4 10h-5.2z"/></svg>`;
  launcher.classList.toggle('mp-perf-open', !!settings.panelOpen);

  function syncTabLauncherVisibility() {
    document.documentElement.classList.toggle('mp-perf-tab-hidden', hudHiddenByTab);
    if (hudHiddenByTab) {
      launcher.style.setProperty('display', 'none', 'important');
      launcher.style.setProperty('visibility', 'hidden', 'important');
      launcher.style.setProperty('pointer-events', 'none', 'important');
    } else {
      launcher.style.removeProperty('display');
      launcher.style.removeProperty('visibility');
      launcher.style.removeProperty('pointer-events');
    }
  }

  function isTypingTarget(target) {
    if (!target || !(target instanceof Element)) return false;
    if (target.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]')) {
      return true;
    }
    return Boolean(target.isContentEditable);
  }

  // The launcher sits inside the game's #currency-hud. Tab follows what the game
  // actually did with that HUD, so the launcher can never end up inverted.
  // (Before, this listener was on both window and document, so one Tab press
  // toggled twice and did nothing.)
  function isGameHudShown() {
    const hud = document.getElementById('currency-hud');
    if (!hud) return null;
    for (let el = hud; el && el !== document.documentElement; el = el.parentElement) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
    }
    return true;
  }

  function handleTabKeydown(event) {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== 'Tab' && event.code !== 'Tab') return;
    if (isTypingTarget(event.target) || isTypingTarget(document.activeElement)) return;
    event.preventDefault();
    if (isGameHudShown() === null) {
      hudHiddenByTab = !hudHiddenByTab;
      syncTabLauncherVisibility();
      return;
    }
    const follow = () => {
      const shown = isGameHudShown();
      if (shown === null || hudHiddenByTab === !shown) return;
      hudHiddenByTab = !shown;
      syncTabLauncherVisibility();
    };
    [0, 60, 180, 400, 800].forEach(delay => setTimeout(follow, delay));
  }

  window.addEventListener('keydown', handleTabKeydown, true);

  // Anchor the square launcher immediately LEFT of the Credits card in #currency-hud.
  function locateCreditsCard() {
    return document.querySelector('#currency-hud .credits-card');
  }
  function placeLauncher() {
    const creditsCard = locateCreditsCard();
    if (!creditsCard || !creditsCard.parentElement) return false;
    const parent = creditsCard.parentElement;
    if (launcher.parentElement === parent && launcher.nextElementSibling === creditsCard) {
      syncTabLauncherVisibility();
      return true;
    }
    launcher.style.setProperty('width', '50px', 'important');
    launcher.style.setProperty('height', '50px', 'important');
    launcher.style.setProperty('min-width', '50px', 'important');
    launcher.style.setProperty('max-width', '50px', 'important');
    launcher.style.setProperty('min-height', '50px', 'important');
    launcher.style.setProperty('max-height', '50px', 'important');
    parent.insertBefore(launcher, creditsCard);
    syncTabLauncherVisibility();
    return true;
  }
  function setPanelOpen(open) {
    settings.panelOpen = !!open;
    if (settings.panelOpen) {
      // Opening from the lightning button always presents the full menu.
      settings.collapsed = false;
      panel.classList.remove('mp-perf-collapsed');
      panel.querySelector('#mp-perf-collapse').textContent = '−';
      panel.classList.remove('mp-perf-hidden');
      const rect = launcher.getBoundingClientRect();
      const x = Math.min(Math.max(8, rect.left), Math.max(8, innerWidth - panel.offsetWidth - 8));
      const y = Math.min(Math.max(8, rect.bottom + 8), Math.max(8, innerHeight - panel.offsetHeight - 8));
      panel.style.left = `${x}px`; panel.style.top = `${y}px`;
      settings.panelX = x; settings.panelY = y;
      showPerfAuthorBanner(panel.querySelector('#mp-perf-head > span'));
    } else {
      panel.classList.add('mp-perf-hidden');
    }
    launcher.classList.toggle('mp-perf-open', settings.panelOpen);
    if (settings.panelOpen && typeof startFpsMonitor === 'function') startFpsMonitor();
    save();
  }
  // Safari/game HUD suppresses the synthetic click in some cases; pointerup was
  // verified to reach this button reliably, so it is the single toggle trigger.
  launcher.addEventListener('pointerup', event => {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    setPanelOpen(!settings.panelOpen);
  }, true);
  launcher.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
  }, true);

  // Lightweight body watcher handles HUD re-creation and room changes.
  let placeTimer = null;
  const hudObserver = new MutationObserver(() => {
    if (placeTimer) clearTimeout(placeTimer);
    placeTimer = setTimeout(() => {
      placeTimer = null;
      placeLauncher();
      if (settings.stopFurnitureAnimations) attachFurnitureObserver();
      if (settings.removeObjects) document.documentElement.classList.add('mp-perf-remove-objects');
    }, 120);
  });
  hudObserver.observe(document.body, { childList: true, subtree: true });
  placeLauncher();

  const priorAnimationFlags = new Map();
  let furnitureObserver = null;
  let observedFurnitureLayer = null;
  let originalAtlasFrameUpdater = null;
  let atlasFrameUpdaterWrapper = null;

  function getFurnitureItems() {
    const items = new Set(document.querySelectorAll('#furniture-layer .furniture'));
    // The game's native-animation set includes the WebP furniture whose frames
    // must be switched explicitly; it is a page-level lexical binding.
    try {
      if (typeof furnitureRuntime !== 'undefined' && furnitureRuntime?.nativeAnimations) {
        for (const item of furnitureRuntime.nativeAnimations) items.add(item);
      }
    } catch {}
    return [...items];
  }

  function callFurnitureUpdater(item) {
    if (!item?.isConnected || !item._atlasImage) return;
    const updater = originalAtlasFrameUpdater || window.setFurnitureAtlasFrame;
    if (typeof updater === 'function') {
      try { updater.call(window, item, 0); } catch {}
    }
  }

  function pauseFurnitureAnimation(item) {
    if (!item?.classList?.contains('furniture')) return;
    if (!priorAnimationFlags.has(item)) {
      priorAnimationFlags.set(item, {
        hadFlag: Object.prototype.hasOwnProperty.call(item, '_miAnimationVisible'),
        value: item._miAnimationVisible
      });
    }
    // This is the game's own pause switch. Crucially, still allow its updater
    // to run so it can replace the animated WebP with the matching still WebP.
    item._miAnimationVisible = false;
    callFurnitureUpdater(item);
  }

  function restoreFurnitureAnimation(item, previous) {
    if (!item?.isConnected) return;
    // An undefined flag means the game's visibility observer has not evaluated
    // this item yet. Set true so the updater can restart it; the game observer
    // will subsequently correct the flag for items outside the visible area.
    if (previous.hadFlag) item._miAnimationVisible = previous.value;
    else item._miAnimationVisible = true;
    callFurnitureUpdater(item);
  }

  function pauseFurnitureIn(node) {
    if (node.nodeType !== 1) return;
    if (node.matches?.('.furniture') && node.closest('#furniture-layer')) pauseFurnitureAnimation(node);
    node.querySelectorAll?.('.furniture').forEach(item => {
      if (item.closest('#furniture-layer')) pauseFurnitureAnimation(item);
    });
  }

  function attachFurnitureObserver() {
    const layer = document.querySelector('#furniture-layer');
    if (layer === observedFurnitureLayer && furnitureObserver) return;
    furnitureObserver?.disconnect();
    furnitureObserver = null;
    observedFurnitureLayer = layer;
    if (layer) {
      pauseFurnitureIn(layer);
      furnitureObserver = new MutationObserver(records => {
        records.forEach(record => record.addedNodes.forEach(pauseFurnitureIn));
      });
      furnitureObserver.observe(layer, { childList: true, subtree: true });
    }
  }

  // Keep the game's updater running. While OFF, force the game's own visibility
  // flag to false immediately before each update; the original updater then
  // selects the still image. The old implementation returned early here, which
  // prevented the still image from ever being selected.
  function installAtlasFrameGuard() {
    const nativeUpdater = window.setFurnitureAtlasFrame;
    if (typeof nativeUpdater !== 'function' || nativeUpdater === atlasFrameUpdaterWrapper) return;
    originalAtlasFrameUpdater = nativeUpdater;
    atlasFrameUpdaterWrapper = function(item, ...args) {
      if (item && priorAnimationFlags.has(item) &&
          document.documentElement.classList.contains('mp-perf-stop-furniture-animations')) {
        item._miAnimationVisible = false;
      }
      return originalAtlasFrameUpdater.apply(this, [item, ...args]);
    };
    try { window.setFurnitureAtlasFrame = atlasFrameUpdaterWrapper; } catch {}
  }

  function removeAtlasFrameGuard() {
    if (atlasFrameUpdaterWrapper && window.setFurnitureAtlasFrame === atlasFrameUpdaterWrapper) {
      try { window.setFurnitureAtlasFrame = originalAtlasFrameUpdater; } catch {}
    }
    originalAtlasFrameUpdater = null;
    atlasFrameUpdaterWrapper = null;
  }

  function startFurniturePause() {
    document.documentElement.classList.add('mp-perf-stop-furniture-animations');
    installAtlasFrameGuard();
    attachFurnitureObserver();
    // Re-apply to every current item after the guard is installed.
    getFurnitureItems().forEach(pauseFurnitureAnimation);
  }

  function stopFurniturePause() {
    document.documentElement.classList.remove('mp-perf-stop-furniture-animations');
    furnitureObserver?.disconnect();
    furnitureObserver = null;
    observedFurnitureLayer = null;
    removeAtlasFrameGuard();
    for (const [item, previous] of priorAnimationFlags) restoreFurnitureAnimation(item, previous);
    priorAnimationFlags.clear();
    // Also restart any native animated furniture added while the pause was active.
    getFurnitureItems().forEach(item => {
      if (!item._miAnimationVisible) item._miAnimationVisible = true;
      callFurnitureUpdater(item);
    });
  }

  // Shines/Sparkles is intentionally controlled only through the root CSS class.
  // Do not replace game functions, clear its internal timer, or cancel Web Animations:
  // those operations can leave rare-item effects unable to restart when re-enabled.
  function startShineSuppression() {
    document.documentElement.classList.add('mp-perf-stop-shines');
  }
  function stopShineSuppression() {
    document.documentElement.classList.remove('mp-perf-stop-shines');
  }

  function updateButtons() {
    // Reconcile the stored state with the effects currently applied to the page.
    // Button colors now reflect the live control classes, not stale saved booleans.
    const root = document.documentElement;
    settings.stopShines = root.classList.contains('mp-perf-stop-shines');
    settings.stopFurnitureAnimations = root.classList.contains('mp-perf-stop-furniture-animations');
    settings.stopShadows = root.classList.contains('mp-perf-stop-shadows');
    settings.removeObjects = root.classList.contains('mp-perf-remove-objects');
    const shines = panel.querySelector('#mp-perf-stop-shines'), animations = panel.querySelector('#mp-perf-stop-animations');
    const shadows = panel.querySelector('#mp-perf-stop-shadows'), objects = panel.querySelector('#mp-perf-remove-objects');
    const paintState = (button, killed) => {
      button.classList.toggle('killed', !!killed);
      button.classList.toggle('running', !killed);
      button.setAttribute('aria-pressed', String(!!killed));
    };
    paintState(shines, settings.stopShines);
    paintState(animations, settings.stopFurnitureAnimations);
    paintState(shadows, settings.stopShadows);
    paintState(objects, settings.removeObjects);
    [shines, animations, shadows].forEach(button => {
      button.disabled = settings.removeObjects;
      button.style.opacity = '';
      button.style.cursor = settings.removeObjects ? 'not-allowed' : '';
    });
  }
  function setShines(enabled) { settings.stopShines = !!enabled; settings.stopShines ? startShineSuppression() : stopShineSuppression(); }
  function setFurnitureAnimations(enabled) { settings.stopFurnitureAnimations = !!enabled; settings.stopFurnitureAnimations ? startFurniturePause() : stopFurniturePause(); }
  function setShadows(enabled) { settings.stopShadows = !!enabled; document.documentElement.classList.toggle('mp-perf-stop-shadows', settings.stopShadows); }
  function setObjects(enabled) {
    const next = !!enabled; if (next === settings.removeObjects) return;
    settings.removeObjects = next;
    if (next) {
      settings.shineStateBeforeObjectOff = !!settings.stopShines;
      settings.animationStateBeforeObjectOff = !!settings.stopFurnitureAnimations;
      settings.shadowStateBeforeObjectOff = !!settings.stopShadows;
      setShines(true); setFurnitureAnimations(true); setShadows(true);
      document.documentElement.classList.add('mp-perf-remove-objects');
    } else {
      document.documentElement.classList.remove('mp-perf-remove-objects');
      const a = settings.shineStateBeforeObjectOff === true, b = settings.animationStateBeforeObjectOff === true, c = settings.shadowStateBeforeObjectOff === true;
      settings.shineStateBeforeObjectOff = settings.animationStateBeforeObjectOff = settings.shadowStateBeforeObjectOff = null;
      setShines(a); setFurnitureAnimations(b); setShadows(c);
    }
  }
  panel.querySelector('#mp-perf-stop-shines').addEventListener('click', () => { if (settings.removeObjects) return; setShines(!settings.stopShines); save(); updateButtons(); });
  panel.querySelector('#mp-perf-stop-animations').addEventListener('click', () => { if (settings.removeObjects) return; setFurnitureAnimations(!settings.stopFurnitureAnimations); save(); updateButtons(); });
  panel.querySelector('#mp-perf-stop-shadows').addEventListener('click', () => { if (settings.removeObjects) return; setShadows(!settings.stopShadows); save(); updateButtons(); });
  panel.querySelector('#mp-perf-remove-objects').addEventListener('click', () => { setObjects(!settings.removeObjects); save(); updateButtons(); });
  panel.querySelector('#mp-perf-collapse').addEventListener('click', () => {
    settings.collapsed = !settings.collapsed; panel.classList.toggle('mp-perf-collapsed', settings.collapsed);
    panel.querySelector('#mp-perf-collapse').textContent = settings.collapsed ? '+' : '−'; save();
  });

  const head = panel.querySelector('#mp-perf-head'); let drag = null;
  head.addEventListener('pointerdown', event => {
    if (event.target.closest('button')) return;
    event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation();
    const rect = panel.getBoundingClientRect();
    drag = { dx:event.clientX-rect.left, dy:event.clientY-rect.top, pointerId:event.pointerId };
    document.documentElement.classList.add('mp-perf-dragging');
    try { head.setPointerCapture(event.pointerId); } catch {}
  }, true);
  head.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation();
    const x=Math.max(0,Math.min(innerWidth-panel.offsetWidth,event.clientX-drag.dx)), y=Math.max(0,Math.min(innerHeight-32,event.clientY-drag.dy));
    panel.style.left=`${x}px`; panel.style.top=`${y}px`; settings.panelX=x; settings.panelY=y;
  }, true);
  const finishDrag = event => {
    if (!drag || (event.pointerId !== undefined && event.pointerId !== drag.pointerId)) return;
    event.preventDefault?.(); event.stopPropagation?.(); event.stopImmediatePropagation?.();
    save(); drag=null; document.documentElement.classList.remove('mp-perf-dragging');
  };
  head.addEventListener('pointerup', finishDrag, true);
  head.addEventListener('pointercancel', finishDrag, true);
  head.addEventListener('lostpointercapture', finishDrag, true);
  head.addEventListener('click', event => {
    // Do not swallow the collapse button's own click handler.
    if (event.target.closest('#mp-perf-collapse')) return;
    event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation();
  }, true);

  // Restore saved effect settings immediately; room-level CSS applies to newly created furniture too.
  if (settings.removeObjects) {
    if (settings.shineStateBeforeObjectOff === null) settings.shineStateBeforeObjectOff = !!settings.stopShines;
    if (settings.animationStateBeforeObjectOff === null) settings.animationStateBeforeObjectOff = !!settings.stopFurnitureAnimations;
    if (settings.shadowStateBeforeObjectOff === null) settings.shadowStateBeforeObjectOff = !!settings.stopShadows;
    settings.stopShines = settings.stopFurnitureAnimations = settings.stopShadows = true;
    document.documentElement.classList.add('mp-perf-remove-objects');
  }
  if (settings.stopShines) startShineSuppression();
  if (settings.stopFurnitureAnimations) startFurniturePause();
  if (settings.stopShadows) document.documentElement.classList.add('mp-perf-stop-shadows');
  updateButtons(); save();

  window.MiPlanetPerformanceEngine = {
    version:'0.9.29', getSettings:()=>({...settings}),
    setStopShines(enabled){ if(settings.removeObjects&&!enabled)return; setShines(enabled);updateButtons();save(); },
    setStopFurnitureAnimations(enabled){ if(settings.removeObjects&&!enabled)return;setFurnitureAnimations(enabled);updateButtons();save(); },
    setStopShadows(enabled){ if(settings.removeObjects&&!enabled)return;setShadows(enabled);updateButtons();save(); },
    setRemoveObjects(enabled){setObjects(enabled);updateButtons();save();}
  };
  // ---- Lightweight FPS/frame/stutter monitor ----
  var startFpsMonitor = null;
  (() => {
    const fpsEl = panel.querySelector('#mp-perf-fps');
    const frameEl = panel.querySelector('#mp-perf-frame');
    const stuttersEl = panel.querySelector('#mp-perf-stutters');

    if (!fpsEl || !frameEl || !stuttersEl) return;

    const recent = [];
    let totalStutters = 0;
    let lastTimestamp = 0;
    let lastUpdate = 0;

    function frame(timestamp) {
      if (lastTimestamp) {
        const delta = timestamp - lastTimestamp;

        if (Number.isFinite(delta) && delta > 0 && delta < 1000) {
          recent.push(delta);
          if (recent.length > 60) recent.shift();

          if (delta > 33.3) totalStutters++;
        }
      }

      lastTimestamp = timestamp;

      if (!lastUpdate || timestamp - lastUpdate >= 1000) {
        lastUpdate = timestamp;

        // Only while the panel is showing: changing its text makes the browser
        // recheck the page's styles, which with Hexed's styles cost ~30 ms a time.
        if (recent.length && panel.getClientRects().length) {
          const avg = recent.reduce((sum, value) => sum + value, 0) / recent.length;
          const fps = 1000 / avg;

          fpsEl.textContent = fps.toFixed(0);
          frameEl.textContent = avg.toFixed(1);
          stuttersEl.textContent = String(totalStutters);
        }
      }

      // Asleep while the panel is closed: a loop running every frame keeps the
      // browser drawing frames even when nothing on the page changes.
      if (!panel.getClientRects().length) { running = false; lastTimestamp = 0; recent.length = 0; return; }
      requestAnimationFrame(frame);
    }

    let running = false;
    startFpsMonitor = () => { if (running) return; running = true; lastUpdate = 0; requestAnimationFrame(frame); };
    startFpsMonitor();
  })();

})();
  }

  /* ======================================================================
   * 3. GAME HUB
   * ==================================================================== */
  function partGameHub() {
(function () {
  'use strict';
  if (window.__HEXED_GAME_HUB__) return;
  window.__HEXED_GAME_HUB__ = true;

  const SELECTOR = '#mp-game-hub';
  const BAR_CLASS = 'tm-gamehub-bar';
  const MINI_CLASS = 'tm-gamehub-mini';
  const DRAG_CLASS = 'tm-gamehub-dragging';
  const RESIZE_CLASS = 'tm-gamehub-resizing';
  const SNAP_CLASS = 'tm-gamehub-snapped';

  // Icons are SVG (not emoji/unicode symbols) so they look the same in every browser and font.
  const SNAP_RIGHT_ICON = '<svg viewBox="0 0 15 13" aria-hidden="true"><rect x="0.75" y="0.75" width="13.5" height="11.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="7.5" y="0.75" width="6.75" height="11.5" fill="currentColor"/></svg>';
  const SNAP_LEFT_ICON = '<svg viewBox="0 0 15 13" aria-hidden="true"><rect x="0.75" y="0.75" width="13.5" height="11.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="0.75" y="0.75" width="6.75" height="11.5" fill="currentColor"/></svg>';
  const FLOAT_ICON = '<svg viewBox="0 0 15 13" aria-hidden="true"><rect x="0.75" y="3.75" width="10" height="8.5" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 3.75V0.75h10.25v8.5H10.75" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';

  // The right or left half of the browser window, edge to edge.
  function getSnapBox(side) {
    const half = Math.floor(window.innerWidth / 2);
    return side === 'left'
      ? { left: 0, top: 0, width: half, height: window.innerHeight }
      : { left: half, top: 0, width: window.innerWidth - half, height: window.innerHeight };
  }

  const NATIVE_WIDTH = 935;
  const NATIVE_HEIGHT = 495;
  const GAME_OPEN_CLASS = 'mp-game-hub-open';

  const DEFAULT_WIDTH = 773;
  const DEFAULT_HEIGHT = 746;
  const MINI_WINDOW_GAP = 4;

  // Keep at least this much of the 34px top toolbar clickable/holdable on-screen
  const GRAB_KEEP_WIDTH = 96;
  const GRAB_KEEP_TOP_HEIGHT = 28;
  const BAR_HEIGHT = 34;

  const originalSheetStates = new WeakMap();
  const originalBartenderSelectors = new Map();
  const hubStateMap = new WeakMap();

  // --------------------------------------------------
  // AUTO & DEDICATED STOP ENGINE
  // --------------------------------------------------

  const portedButtons = new Set();
  let autoActivated = false;
  let activeAutoMode = null;

  // Only writes a style when it actually changes. Rewriting identical styles
  // fires the page MutationObserver, which was re-running sync every frame.
  function setImp(el, prop, value) {
    if (!el) return;
    if (el.style.getPropertyValue(prop) !== value ||
        el.style.getPropertyPriority(prop) !== 'important') {
      el.style.setProperty(prop, value, 'important');
    }
  }

  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }

  function clearAutoSessionState() {
    autoActivated = false;
    activeAutoMode = null;
  }

  const ACTIVE_TAB_SELECTOR = [
    '.mp-hub-strip [aria-selected="true"]',
    '.mp-hub-strip [aria-pressed="true"]',
    '.mp-hub-strip [aria-current="page"]',
    '.mp-hub-strip [aria-current="true"]',
    '.mp-hub-strip .active',
    '.mp-hub-strip .selected',
    '.mp-hub-strip .is-active',
    '.mp-hub-strip [data-active="true"]'
  ].join(', ');

  function getElementMetaText(el) {
    if (!el) return '';
    return [
      el.textContent || '',
      el.getAttribute('title') || '',
      el.getAttribute('aria-label') || '',
      el.dataset?.game || '',
      el.dataset?.tab || '',
      el.dataset?.mode || '',
      el.id || '',
      typeof el.className === 'string' ? el.className : ''
    ]
      .join(' ')
      .toLowerCase();
  }

  function matchGameModeString(str) {
    if (!str) return null;
    const s = String(str).toLowerCase();

    if (/\bfarkle\b/.test(s)) return 'farkle';
    if (/\bbartend(?:er|ing|er_job|er-job)?\b/.test(s)) return 'bartender';
    if (/\b(minigolf|mini-golf|mini golf|woodland|golf)\b/.test(s)) {
      return 'minigolf';
    }

    return null;
  }

  function isElementActuallyVisible(el) {
    if (!el || !el.isConnected) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) {
      return false;
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function detectActiveGameMode(hub) {
    if (!hub || !isElementActuallyVisible(hub)) return 'none';

    const strip = hub.querySelector('footer.mp-hub-strip');
    const activeTab = strip ? strip.querySelector(ACTIVE_TAB_SELECTOR) : null;
    if (activeTab && isElementActuallyVisible(activeTab)) {
      const tabMode = matchGameModeString(getElementMetaText(activeTab));
      if (tabMode) return tabMode;
    }

    const stage = hub.querySelector('.mp-hub-stage');
    const frame = stage?.querySelector('iframe');

    const stageChunks = [
      stage?.dataset?.game || '',
      stage?.dataset?.tab || '',
      stage?.getAttribute('aria-label') || '',
      hub.dataset?.game || '',
      hub.dataset?.activeGame || '',
      frame?.title || '',
      frame?.name || '',
      frame?.src || '',
      frame?.dataset?.game || ''
    ];

    try {
      if (frame?.contentDocument?.title) {
        stageChunks.push(frame.contentDocument.title);
      }
      if (frame?.contentWindow?.location?.href) {
        stageChunks.push(frame.contentWindow.location.href);
      }
      if (frame?.contentDocument?.body) {
        stageChunks.push(frame.contentDocument.body.dataset?.game || '');
      }
    } catch (_) {}

    const matchedStage = matchGameModeString(stageChunks.join(' '));
    if (matchedStage) return matchedStage;

    const jobSelectors = [
      '#bartender-hud',
      '.bartender-hud',
      '[data-job*="bartend"]',
      '[id*="bartend"]',
      '#golf-hud',
      '.golf-hud',
      '[data-job*="golf"]',
      '[id*="minigolf"]'
    ];

    for (const sel of jobSelectors) {
      const el = document.querySelector(sel);
      if (el && isElementActuallyVisible(el)) {
        const m = matchGameModeString(getElementMetaText(el));
        if (m === 'bartender' || m === 'minigolf') return m;
      }
    }

    return 'none';
  }

  // --------------------------------------------------
  // SHARED GAME FRAME DOCUMENTS
  // --------------------------------------------------

  function getTargetDocuments() {
    const docs = [document];
    const frame = document.querySelector(`${SELECTOR} .mp-hub-stage iframe`);

    if (frame) {
      try {
        if (frame.contentDocument) {
          docs.push(frame.contentDocument);
        }
      } catch (_) {}
    }

    return docs;
  }


  // --------------------------------------------------
  // BOT BUTTON MATCHING & DISPATCH (NO DANCE / NO WRONG TARGETS)
  // --------------------------------------------------

  function isDanceOrRoomEmoteControl(el) {
    if (!el) return false;
    const meta = getElementMetaText(el);
    return /\b(dance|emote|wave|clap|cheer|sit|jump|walk|move|avatar)\b/.test(meta);
  }

  function isLegacyBotButton(el) {
    if (!el || el.tagName !== 'BUTTON') return false;
    if (el.dataset.tmHubControl === '1') return false;
    // Emoji buttons (about 1,900 of them) are never bot buttons.
    if (el.classList.contains('mp-ios-face-item')) return false;

    // The label is checked first; the costlier "where is it" checks below run
    // only for the rare button whose label could be a bot button. (This runs
    // for every button on the page, several times a second while a game is open.)
    const text = (el.textContent || '').trim().toLowerCase();
    const aria = (el.getAttribute('aria-label') || '').trim().toLowerCase();
    const title = (el.getAttribute('title') || '').trim().toLowerCase();
    const idAndClass = `${el.id || ''} ${typeof el.className === 'string' ? el.className : ''}`.toLowerCase();
    const combinedLabel = `${text} ${aria} ${title} ${idAndClass}`.trim();

    const explicitlyMarked =
      el.hasAttribute('data-tm-legacy-toggle') ||
      el.hasAttribute('data-tm-ported-hidden') ||
      el.classList.contains('tm-bot-toggle') ||
      el.classList.contains('tm-start-stop') ||
      /\b(auto[-_ ]?(golf|bartend|job|bot)|golf[-_ ]?auto|bartend(?:er)?[-_ ]?auto)\b/.test(combinedLabel);

    const hasStartOrAutoLabel =
      combinedLabel === 'start' ||
      combinedLabel === 'stop' ||
      combinedLabel === 'auto' ||
      /\b(start auto|run auto|auto job|auto play|start golf|start bartend)\b/.test(combinedLabel);

    if (!explicitlyMarked && !hasStartOrAutoLabel) return false;
    if (el.closest(`.${BAR_CLASS}`)) return false;
    if (el.closest(SELECTOR)) return false;
    if (isDanceOrRoomEmoteControl(el)) return false;

    const inlineStyle = (el.getAttribute('style') || '').toLowerCase();
    const hasCustomButtonStyle =
      explicitlyMarked ||
      inlineStyle.includes('rgb(152, 207, 168)') ||
      inlineStyle.includes('min-width') ||
      inlineStyle.includes('padding') ||
      inlineStyle.includes('position: fixed') ||
      inlineStyle.includes('position:fixed') ||
      inlineStyle.includes('z-index');

    return hasCustomButtonStyle;
  }

  function hidePortedButton(btn) {
    if (!btn) return;

    btn.dataset.tmPortedHidden = '1';
    setImp(btn, 'display', 'none');
    setImp(btn, 'visibility', 'hidden');
    setImp(btn, 'pointer-events', 'none');
  }

  function scoreBotButtonForMode(btn, mode) {
    const label = getElementMetaText(btn).trim();
    let score = 0;

    if (mode === 'minigolf' && /\b(golf|minigolf|mini-golf|woodland)\b/.test(label)) {
      score += 20;
    }
    if (mode === 'bartender' && /\b(bartend|bartender|drink|pour|serve)\b/.test(label)) {
      score += 20;
    }
    if (/\bauto\b/.test(label)) score += 10;
    if (/\bstart\b/.test(label)) score += 6;
    if (btn.dataset.tmPortedHidden === '1') score += 4;

    return score;
  }

  function findLiveBotButtons(mode = null) {
    const found = [];
    const docs = getTargetDocuments();

    for (const doc of docs) {
      const buttons = doc.querySelectorAll('button');

      for (let i = 0; i < buttons.length; i++) {
        const btn = buttons[i];
        if (!isLegacyBotButton(btn)) continue;

        portedButtons.add(btn);
        hidePortedButton(btn);
        found.push(btn);
      }
    }

    for (const btn of Array.from(portedButtons)) {
      if (!btn.isConnected) {
        portedButtons.delete(btn);
      } else {
        hidePortedButton(btn);
      }
    }

    if (mode) {
      found.sort((a, b) => scoreBotButtonForMode(b, mode) - scoreBotButtonForMode(a, mode));
    }

    return found;
  }

  function setTopBarAutoStopVisibility(autoBtn, stopBtn, mode, active) {
    const isGolfOrBartender = mode === 'bartender' || mode === 'minigolf' || active;

    if (autoBtn) {
      if (!isGolfOrBartender) {
        setImp(autoBtn, 'display', 'none');
        autoBtn.classList.remove('is-active');
        autoBtn.setAttribute('aria-pressed', 'false');
        autoBtn.setAttribute('aria-hidden', 'true');
      } else {
        autoBtn.removeAttribute('aria-hidden');
        setImp(autoBtn, 'display', 'inline-flex');
        autoBtn.classList.toggle('is-active', active);
        autoBtn.setAttribute('aria-pressed', String(active));

        if (active) {
          autoBtn.style.removeProperty('animation');
          autoBtn.style.removeProperty('box-shadow');
          autoBtn.style.removeProperty('background');
          autoBtn.style.removeProperty('border-color');
          autoBtn.style.removeProperty('color');
          autoBtn.style.removeProperty('transform');
          autoBtn.style.removeProperty('padding');
        } else {
          setImp(autoBtn, 'animation', 'none');
          setImp(autoBtn, 'box-shadow', 'none');
          setImp(autoBtn, 'background', '#243829');
          setImp(autoBtn, 'border-color', '#3b5e43');
          setImp(autoBtn, 'color', '#b8dfc2');
        }
      }
    }

    if (stopBtn) {
      if (!isGolfOrBartender) {
        setImp(stopBtn, 'display', 'none');
        stopBtn.classList.remove('is-armed');
        stopBtn.setAttribute('aria-hidden', 'true');
      } else {
        stopBtn.removeAttribute('aria-hidden');
        setImp(stopBtn, 'display', 'inline-flex');
        stopBtn.classList.toggle('is-armed', active);
      }
    }
  }

  function syncAutoAndStopVisibility(hub) {
    if (!hub) return;

    const bar = hub.querySelector(`.${BAR_CLASS}`);
    const autoBtn = bar?.querySelector('#tm-gamehub-auto') || null;
    const stopBtn = bar?.querySelector('#tm-gamehub-stop') || null;

    const mode = detectActiveGameMode(hub);
    const isGolfOrBartender = mode === 'bartender' || mode === 'minigolf';

    if (isGolfOrBartender && autoActivated) {
      activeAutoMode = mode;
    }

    const active = autoActivated;

    setTopBarAutoStopVisibility(autoBtn, stopBtn, mode, active);
  }

  function dispatchFullClick(target) {
    if (!target || isDanceOrRoomEmoteControl(target)) return false;

    const win = target.ownerDocument?.defaultView || window;
    const MouseEvt = win.MouseEvent || MouseEvent;
    const PointerEvt = win.PointerEvent || MouseEvt;

    const prevDisabled = target.disabled;
    target.disabled = false;

    try {
      if (PointerEvt !== MouseEvt) {
        target.dispatchEvent(
          new PointerEvt('pointerdown', {
            bubbles: true,
            cancelable: true,
            view: win
          })
        );
      }

      target.dispatchEvent(
        new MouseEvt('mousedown', {
          bubbles: true,
          cancelable: true,
          view: win
        })
      );

      target.dispatchEvent(
        new MouseEvt('mouseup', {
          bubbles: true,
          cancelable: true,
          view: win
        })
      );

      if (typeof target.onclick === 'function') {
        target.onclick.call(
          target,
          new MouseEvent('click', {
            bubbles: true,
            cancelable: true,
            view: win
          })
        );
      } else if (typeof target.click === 'function') {
        target.click();
      } else {
        target.dispatchEvent(
          new MouseEvt('click', {
            bubbles: true,
            cancelable: true,
            view: win
          })
        );
      }
      return true;
    } finally {
      target.disabled = prevDisabled;
      hidePortedButton(target);
    }
  }

  function isButtonInStopState(btn) {
    const label = `${btn.textContent || ''} ${btn.getAttribute('aria-label') || ''} ${btn.getAttribute('title') || ''}`
      .trim()
      .toLowerCase();

    return (
      /\bstop\b/.test(label) ||
      btn.getAttribute('aria-pressed') === 'true' ||
      btn.classList.contains('is-running') ||
      btn.classList.contains('running')
    );
  }

  function invokeGlobalAutoHook(mode) {
    const candidates = [
      window.miplanetAutoStart,
      window.startAutoJob,
      window.runAutoJob,
      mode === 'minigolf' ? window.startGolfAuto : window.startBartenderAuto,
      mode === 'minigolf' ? window.autoGolf : window.autoBartender
    ];

    for (const fn of candidates) {
      if (typeof fn === 'function') {
        try {
          fn(mode);
          return true;
        } catch (_) {}
      }
    }

    for (const doc of getTargetDocuments()) {
      const win = doc.defaultView;
      if (!win) continue;
      try {
        win.dispatchEvent(
          new win.CustomEvent('miplanet:auto-start', {
            detail: { mode }
          })
        );
      } catch (_) {}
    }

    return false;
  }


  function triggerPortedAuto() {
    const hub = document.querySelector(SELECTOR);
    if (!hub) return;

    const mode = detectActiveGameMode(hub);
    if (mode !== 'bartender' && mode !== 'minigolf' && !autoActivated) return;

    const liveButtons = findLiveBotButtons(mode);

    const startCandidate =
      liveButtons.find(b => {
        const t = `${b.textContent || ''} ${b.getAttribute('aria-label') || ''}`
          .trim()
          .toLowerCase();

        return (
          (t === 'start' || t.startsWith('start') || /\bauto\b/.test(t)) &&
          !isButtonInStopState(b)
        );
      }) || liveButtons.find(b => !isButtonInStopState(b));

    let triggered = false;
    if (startCandidate) {
      triggered = dispatchFullClick(startCandidate);
    }

    const hookInvoked = invokeGlobalAutoHook(mode);

    if (triggered || hookInvoked || liveButtons.length > 0 || mode === 'bartender' || mode === 'minigolf') {
      autoActivated = true;
      activeAutoMode = mode !== 'none' ? mode : activeAutoMode;
    }

    syncAutoAndStopVisibility(hub);
  }

  function forceStopStartedActions() {
    const wasActive = autoActivated;
    clearAutoSessionState();

    const hub = document.querySelector(SELECTOR);
    const mode = hub ? detectActiveGameMode(hub) : 'none';

    const bar = hub?.querySelector(`.${BAR_CLASS}`);
    const autoBtn = bar?.querySelector('#tm-gamehub-auto') || null;
    const stopBtn = bar?.querySelector('#tm-gamehub-stop') || null;

    setTopBarAutoStopVisibility(autoBtn, stopBtn, mode, false);

    const liveButtons = findLiveBotButtons(mode);

    for (const btn of liveButtons) {
      const label = `${btn.textContent || ''} ${btn.getAttribute('aria-label') || ''}`
        .trim()
        .toLowerCase();

      if (
        /\bstop\b/.test(label) ||
        wasActive ||
        isButtonInStopState(btn)
      ) {
        dispatchFullClick(btn);
      }
    }

    for (const doc of getTargetDocuments()) {
      const win = doc.defaultView;
      if (!win) continue;
      try {
        win.dispatchEvent(
          new win.CustomEvent('miplanet:auto-stop', {
            detail: { mode }
          })
        );
      } catch (_) {}
    }

    setTopBarAutoStopVisibility(autoBtn, stopBtn, mode, false);
  }

  function createStopButtonWithGlow() {
    const btn = document.createElement('button');

    btn.id = 'tm-gamehub-stop';
    btn.type = 'button';
    btn.dataset.tmHubControl = '1';
    btn.title = 'Emergency Stop';
    btn.setAttribute('aria-label', 'Emergency Stop');

    btn.innerHTML = `
      <span class="tm-stop-beacon" aria-hidden="true"></span>
      <span class="tm-stop-label">Emergency Stop</span>
    `;

    btn.addEventListener('pointerdown', e => {
      e.preventDefault();
      e.stopPropagation();
    });

    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      forceStopStartedActions();
    });

    return btn;
  }

  // --------------------------------------------------
  // DEFAULT WINDOW SETTINGS & GRABBABLE OFF-SCREEN BOUNDS
  // --------------------------------------------------

  function clamp(value, min, max) {
    return Math.max(min, Math.min(value, max));
  }

  function clampDragPosition(left, top, boxWidth, boxHeight) {
    const keepW = Math.min(GRAB_KEEP_WIDTH, Math.max(36, boxWidth));
    const minLeft = -(boxWidth - keepW);
    const maxLeft = Math.max(minLeft, window.innerWidth - keepW);

    const keepTop = Math.min(GRAB_KEEP_TOP_HEIGHT, BAR_HEIGHT);
    const minTop = -(BAR_HEIGHT - keepTop);
    const maxTop = Math.max(minTop, window.innerHeight - keepTop);

    return {
      left: clamp(left, minLeft, maxLeft),
      top: clamp(top, minTop, maxTop)
    };
  }

  function getDefaultBox() {
    const width = Math.min(DEFAULT_WIDTH, window.innerWidth - 16);
    const height = Math.min(DEFAULT_HEIGHT, window.innerHeight - 16);
    return {
      left: Math.max(
        8,
        Math.min(
          window.innerWidth / 2,
          window.innerWidth - width - 8
        )
      ),
      top: Math.max(8, (window.innerHeight - height) / 2),
      width,
      height
    };
  }

  function getMiniWindowBox() {
    const width = 280;
    const height = 190;
    const cornerTools = document.querySelector('#corner-tools');
    const buttonRect = cornerTools?.getBoundingClientRect();

    if (buttonRect && buttonRect.width > 0 && buttonRect.height > 0) {
      return {
        left: Math.max(8, Math.min(buttonRect.left - width - MINI_WINDOW_GAP, window.innerWidth - width - 8)),
        top: Math.max(8, Math.min(buttonRect.bottom - height, window.innerHeight - height - 8)),
        width,
        height
      };
    }

    return {
      left: Math.max(8, window.innerWidth - width - 8),
      top: Math.max(8, window.innerHeight - height - 8),
      width,
      height
    };
  }

  // --------------------------------------------------
  // CHARCOAL, MATTE GREEN AUTO & RED STOP SIGN GLOW STYLES
  // --------------------------------------------------

  const style = document.createElement('style');

  style.textContent = `
    #mp-game-hub {
      position: fixed !important;
      box-sizing: border-box !important;
      overflow: hidden !important;
      border: 1px solid #292929 !important;
      outline: none !important;
      border-radius: 10px !important;
      background: #202020 !important;
      box-shadow: 0 12px 32px rgba(0,0,0,.65) !important;
      z-index: 2147483640 !important;
    }

    .${BAR_CLASS} {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 34px;
      min-height: 34px;
      z-index: 2147483647;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 0 10px;
      background: #202020 !important;
      border-bottom: 1px solid #292929;
      box-shadow: inset 0 1px 0 rgba(255,255,255,.035);
      color: #f5f5f5;
      font: 600 12px/1 -apple-system, BlinkMacSystemFont, sans-serif;
      cursor: grab;
      user-select: none !important;
      -webkit-user-select: none !important;
      touch-action: none;
      box-sizing: border-box;
    }

    .${BAR_CLASS}.tm-dragging {
      cursor: grabbing;
    }

    #mp-game-hub.${MINI_CLASS} .${BAR_CLASS} {
      cursor: grab;
    }

    #mp-game-hub.${MINI_CLASS} .${BAR_CLASS}.tm-dragging {
      cursor: grabbing;
    }

    .tm-gamehub-title {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      pointer-events: none;
      color: #f5f5f5;
    }

    .tm-gamehub-actions {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .tm-gamehub-btn {
      all: unset;
      cursor: pointer;
      box-sizing: border-box;
      padding: 5px 10px;
      border-radius: 6px;
      background: #1b1b1b;
      border: 1px solid #363636;
      color: #f5f5f5;
      font: 700 13px/1 -apple-system, BlinkMacSystemFont, sans-serif;
      user-select: none;
      -webkit-user-select: none;
      transition: background .18s ease, border-color .18s ease;
    }

    .tm-gamehub-btn:hover {
      background: #303030;
      border-color: #555;
    }

    .tm-gamehub-btn:active {
      background: #111;
    }

    @keyframes tmAutoSlowGlow {
      0%, 100% {
        background: #2b5235;
        border-color: #4f8f5f;
        color: #daf2e0;
        box-shadow: 0 0 7px rgba(79, 143, 95, 0.45), inset 0 0 4px rgba(132, 207, 151, 0.18);
      }
      50% {
        background: #376944;
        border-color: #6bb57e;
        color: #eefcf1;
        box-shadow: 0 0 15px rgba(95, 173, 115, 0.78), inset 0 0 8px rgba(154, 224, 172, 0.34);
      }
    }

    @keyframes tmStopSignGlow {
      0%, 100% {
        background: #6e161b;
        border-color: #d62828;
        color: #ffecee;
        box-shadow: 0 0 8px rgba(214, 40, 40, 0.55), inset 0 0 5px rgba(255, 120, 120, 0.25);
      }
      50% {
        background: #8c1920;
        border-color: #ff3b3f;
        color: #ffffff;
        box-shadow: 0 0 15px rgba(255, 59, 63, 0.85), inset 0 0 8px rgba(255, 160, 160, 0.38);
      }
    }

    #mp-game-hub .${BAR_CLASS} #tm-gamehub-auto {
      all: unset;
      box-sizing: border-box !important;
      display: none !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 6px !important;
      height: 23px !important;
      padding: 0 11px !important;
      border-radius: 6px !important;
      background: #243829 !important;
      border: 1px solid #3b5e43 !important;
      color: #b8dfc2 !important;
      font: 700 11.5px/1 -apple-system, BlinkMacSystemFont, sans-serif !important;
      letter-spacing: 0.02em !important;
      cursor: pointer !important;
      user-select: none !important;
      -webkit-user-select: none !important;
      transform: scale(1) !important;
      transform-origin: center !important;
      transition:
        background .16s ease,
        border-color .16s ease,
        color .16s ease,
        padding .16s ease,
        transform .16s cubic-bezier(0.22, 1, 0.36, 1) !important;
    }

    #mp-game-hub .${BAR_CLASS} #tm-gamehub-auto:hover {
      background: #2b4431 !important;
      border-color: #4b7555 !important;
      color: #cdebd4 !important;
    }

    #mp-game-hub .${BAR_CLASS} #tm-gamehub-auto:active {
      transform: scale(0.96) !important;
      background: #1d2d21 !important;
    }

    #mp-game-hub .${BAR_CLASS} #tm-gamehub-auto.is-active {
      padding: 0 14px !important;
      transform: scale(1.06) !important;
      animation: tmAutoSlowGlow 2.4s ease-in-out infinite !important;
    }

    #mp-game-hub .${BAR_CLASS} #tm-gamehub-auto:not(.is-active) {
      animation: none !important;
      box-shadow: none !important;
      transform: scale(1) !important;
      padding: 0 11px !important;
    }

    #mp-game-hub .${BAR_CLASS} #tm-gamehub-auto .tm-auto-dot {
      width: 6px !important;
      height: 6px !important;
      border-radius: 50% !important;
      background: #579968 !important;
      transition: transform .16s ease, background .16s ease !important;
    }

    #mp-game-hub .${BAR_CLASS} #tm-gamehub-auto.is-active .tm-auto-dot {
      background: #8ee0a2 !important;
      transform: scale(1.25) !important;
    }

    .${BAR_CLASS} #tm-gamehub-stop {
      all: unset;
      box-sizing: border-box !important;
      display: none !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 6px !important;
      height: 23px !important;
      padding: 0 11px !important;
      border-radius: 6px !important;
      background: #5c1418 !important;
      border: 1px solid #b8252c !important;
      color: #ffd6d9 !important;
      font: 800 11.5px/1 -apple-system, BlinkMacSystemFont, sans-serif !important;
      letter-spacing: 0.03em !important;
      cursor: pointer !important;
      user-select: none !important;
      -webkit-user-select: none !important;
      box-shadow: 0 0 8px rgba(214, 40, 40, 0.45), inset 0 0 4px rgba(255, 110, 110, 0.2) !important;
      transition: background .16s ease, border-color .16s ease, color .16s ease, transform .12s ease !important;
    }

    .${BAR_CLASS} #tm-gamehub-stop .tm-stop-beacon {
      width: 7px !important;
      height: 7px !important;
      border-radius: 50% !important;
      background: #ff474d !important;
      box-shadow: 0 0 6px #ff3b3f !important;
      flex-shrink: 0 !important;
    }

    .${BAR_CLASS} #tm-gamehub-stop:hover {
      background: #75181e !important;
      border-color: #e63946 !important;
      color: #ffffff !important;
      box-shadow: 0 0 12px rgba(230, 57, 70, 0.72), inset 0 0 6px rgba(255, 140, 140, 0.3) !important;
    }

    .${BAR_CLASS} #tm-gamehub-stop:active {
      transform: scale(0.96) !important;
      background: #470e12 !important;
    }

    .${BAR_CLASS} #tm-gamehub-stop.is-armed {
      animation: tmStopSignGlow 2s ease-in-out infinite !important;
    }


    #tm-gamehub-close {
      all: unset;
      box-sizing: border-box !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      width: 25px !important;
      height: 23px !important;
      margin-left: 1px !important;
      padding: 0 !important;
      border: 1px solid #ef5350 !important;
      border-radius: 5px !important;
      background: #c62828 !important;
      color: #fff !important;
      font: 800 18px/1 -apple-system, BlinkMacSystemFont, sans-serif !important;
      cursor: pointer !important;
      user-select: none !important;
      -webkit-user-select: none !important;
    }

    #mp-game-hub #tm-gamehub-close {
      position: relative !important;
      font-size: 0 !important;
      line-height: 0 !important;
    }

    /* Pinned to the exact middle with top/right/bottom/left + auto margins, which
       does not depend on fonts, line-height or how a browser lays out buttons. */
    #mp-game-hub #tm-gamehub-close svg {
      position: absolute !important;
      top: 0 !important;
      right: 0 !important;
      bottom: 0 !important;
      left: 0 !important;
      margin: auto !important;
      display: block !important;
      width: 11px !important;
      height: 11px !important;
      pointer-events: none !important;
    }

    #tm-gamehub-close:hover {
      background: #e53935 !important;
    }

    #tm-gamehub-close:active {
      background: #a71919 !important;
    }

    #mp-game-hub button.hub-dismiss {
      display: none !important;
    }

    .tm-gamehub-resize {
      position: absolute;
      width: 16px;
      height: 16px;
      z-index: 2147483647;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
    }

    .tm-resize-tl { top: 0; left: 0; cursor: nwse-resize; }
    .tm-resize-tr { top: 0; right: 0; cursor: nesw-resize; }
    .tm-resize-bl { bottom: 0; left: 0; cursor: nesw-resize; }
    .tm-resize-br { bottom: 0; right: 0; cursor: nwse-resize; }

    #mp-game-hub.${MINI_CLASS} .tm-gamehub-resize {
      display: none;
    }

    /* Right Half mode: pinned to the right half of the screen, no drag/resize. */
    #mp-game-hub.${SNAP_CLASS} .tm-gamehub-resize {
      display: none !important;
    }

    #mp-game-hub.${SNAP_CLASS} .${BAR_CLASS} {
      cursor: default !important;
    }

    #mp-game-hub #tm-gamehub-snap {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 5px 8px;
    }

    #mp-game-hub.${MINI_CLASS} #tm-gamehub-snap {
      display: none !important;
    }

    #mp-game-hub #tm-gamehub-float {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 5px 8px;
    }

    #mp-game-hub:not(.${SNAP_CLASS}) #tm-gamehub-float {
      display: none !important;
    }

    #mp-game-hub #tm-gamehub-float svg,
    #mp-game-hub #tm-gamehub-snap svg {
      display: block;
      width: 15px;
      height: 13px;
      pointer-events: none;
    }

    html.${DRAG_CLASS},
    html.${DRAG_CLASS} *,
    html.${RESIZE_CLASS},
    html.${RESIZE_CLASS} * {
      user-select: none !important;
      -webkit-user-select: none !important;
    }

    #ui #currency-hud .balance-value {
      display: block !important;
      position: relative !important;
      width: auto !important;
      height: auto !important;
      min-height: 16px !important;
      overflow: visible !important;
      line-height: 16px !important;
      flex: 0 0 auto !important;
      font-weight: 800 !important;
      text-align: center !important;
    }

    #ui #currency-hud .balance-value .hud-exact {
      display: inline !important;
      position: static !important;
      width: auto !important;
      height: auto !important;
      clip: auto !important;
      clip-path: none !important;
      overflow: visible !important;
      white-space: nowrap !important;
    }

    #ui #currency-hud .balance-value .hud-short {
      display: none !important;
    }

    #ui #currency-hud .balance-card {
      align-items: center !important;
    }

    #ui #currency-hud .balance-label {
      font-weight: 800 !important;
      text-align: center !important;
      width: 100% !important;
    }

    #ui #currency-hud .balance-value {
      text-align: center !important;
      width: 100% !important;
    }

    #ui #currency-hud .gold-card .gold-add-mark {
      top: 0 !important;
    }

    #corner-tools {
      position: fixed !important;
      right: 0 !important;
      bottom: 12px !important;
      left: auto !important;
      top: auto !important;
      transform: none !important;
      margin: 0 !important;
    }

    #mp-game-hub .mp-hub-stage {
      position: absolute !important;
      top: 34px !important;
      left: 0 !important;
      right: 0 !important;
      bottom: 83px !important;
      width: auto !important;
      height: auto !important;
      overflow: hidden !important;
      z-index: 1 !important;
    }

    #mp-game-hub footer.mp-hub-strip {
      position: absolute !important;
      left: 0 !important;
      right: 0 !important;
      bottom: 0 !important;
      top: auto !important;
      width: 100% !important;
      height: 83px !important;
      min-height: 83px !important;
      max-height: 83px !important;
      box-sizing: border-box !important;
      z-index: 5 !important;
    }

    #mp-game-hub.${MINI_CLASS} footer.mp-hub-strip {
      height: 48px !important;
      min-height: 48px !important;
      max-height: 48px !important;
      overflow: hidden !important;
      transition: height .16s ease, min-height .16s ease, max-height .16s ease !important;
    }

    #mp-game-hub.${MINI_CLASS}.tm-game-selector-collapsed footer.mp-hub-strip {
      height: 25px !important;
      min-height: 25px !important;
      max-height: 25px !important;
    }

    #mp-game-hub.${MINI_CLASS}.tm-game-selector-collapsed footer.mp-hub-strip > :not(.tm-mini-selector-toggle) {
      display: none !important;
    }

    #mp-game-hub.${MINI_CLASS} footer.mp-hub-strip button:not(.tm-mini-selector-toggle),
    #mp-game-hub.${MINI_CLASS} footer.mp-hub-strip [role="button"]:not(.tm-mini-selector-toggle),
    #mp-game-hub.${MINI_CLASS} footer.mp-hub-strip a {
      zoom: 0.72 !important;
    }

    #mp-game-hub .tm-mini-selector-toggle { display: none; }

    /* Mini selector toggle: frosted translucent-white pill with a drawn chevron.
       The chevron is an SVG centered with absolute positioning, so it sits at the
       exact middle (font glyphs like ▾ ride high because of font metrics). */
    #mp-game-hub.${MINI_CLASS} .tm-mini-selector-toggle {
      all: unset;
      display: block !important;
      position: absolute !important;
      top: 2px !important;
      left: 50% !important;
      transform: translateX(-50%) !important;
      width: 54px !important;
      height: 19px !important;
      zoom: 1 !important;
      box-sizing: border-box !important;
      margin: 0 !important;
      padding: 0 !important;
      border: 1px solid rgba(255,255,255,.38) !important;
      border-radius: 8px !important;
      background: rgba(255,255,255,.12) !important;
      -webkit-backdrop-filter: blur(4px) !important;
      backdrop-filter: blur(4px) !important;
      box-shadow: 0 1px 4px rgba(0,0,0,.35) !important;
      cursor: pointer !important;
      z-index: 30 !important;
      transition: background .15s ease, border-color .15s ease !important;
    }

    #mp-game-hub.${MINI_CLASS} .tm-mini-selector-toggle:hover {
      background: rgba(255,255,255,.22) !important;
      border-color: rgba(255,255,255,.6) !important;
    }

    #mp-game-hub.${MINI_CLASS} .tm-mini-selector-toggle:active {
      background: rgba(255,255,255,.30) !important;
    }

    #mp-game-hub.${MINI_CLASS} .tm-mini-selector-toggle:focus-visible {
      outline: 2px solid rgba(255,255,255,.8) !important;
      outline-offset: 1px !important;
    }

    #mp-game-hub.${MINI_CLASS} .tm-mini-selector-toggle::after {
      content: "";
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      margin: auto;
      width: 12px;
      height: 7px;
      background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 7'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23ffffff' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 12px 7px no-repeat;
      pointer-events: none;
      transition: transform .16s ease;
    }

    /* Collapsed = arrow points up ("show games"); expanded = arrow points down */
    #mp-game-hub.${MINI_CLASS}.tm-game-selector-collapsed .tm-mini-selector-toggle::after {
      transform: rotate(180deg);
    }
  `;

  (document.head || document.documentElement).appendChild(style);

  // --------------------------------------------------
  // NATIVE HUD FIXES
  // --------------------------------------------------

  const HUD_KEEPER_ID = 'mp-hud-always-on-rules';
  const HUD_OPEN_ONLY = /mp-game-hub-open|bj-active/;
  function collectAlwaysOnRules(rules) {
    let css = '';
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        if (!HUD_OPEN_ONLY.test(rule.selectorText || '')) css += rule.cssText + '\n';
      } else if (rule instanceof CSSMediaRule || (typeof CSSSupportsRule !== 'undefined' && rule instanceof CSSSupportsRule)) {
        const inner = collectAlwaysOnRules(rule.cssRules);
        if (inner) css += (rule instanceof CSSMediaRule ? `@media ${rule.conditionText || rule.media.mediaText}` : `@supports ${rule.conditionText}`) + ' {\n' + inner + '}\n';
      }
    }
    return css;
  }
  function syncHudSheetKeeper(styleEl, sheet) {
    let keeper = document.getElementById(HUD_KEEPER_ID);
    if (!keeper || keeper.__mpSource !== sheet) {
      let css = '';
      try { css = collectAlwaysOnRules(sheet.cssRules); } catch (_) { return; }
      if (!keeper) {
        keeper = document.createElement('style');
        keeper.id = HUD_KEEPER_ID;
      }
      keeper.textContent = css;
      keeper.__mpSource = sheet;
    }
    if (keeper.previousElementSibling !== styleEl) styleEl.after(keeper);
    // Only needed while the game's own sheet is switched off.
    if (keeper.sheet) keeper.sheet.disabled = !sheet.disabled;
  }

  function protectHudStylesheets() {
    const gameOpen = document.body?.classList.contains(GAME_OPEN_CLASS);
    const gameHudStyle = document.querySelector('#game-job-room-hud');

    if (gameHudStyle?.sheet) {
      const sheet = gameHudStyle.sheet;

      if (!originalSheetStates.has(sheet)) {
        originalSheetStates.set(sheet, sheet.disabled);
      }

      sheet.disabled = gameOpen
        ? true
        : originalSheetStates.get(sheet);

      // 6.1.15: that sheet also holds rules that apply all the time (number
      // spacing, keeping Wealth shown in narrow windows, how the cards wrap).
      // Switching the whole sheet off made the top cards shift when a game
      // opened. A copy of just those always-on rules sits right after it (same
      // place in the cascade) and is used while the sheet is off.
      syncHudSheetKeeper(gameHudStyle, sheet);
    }

    const bartenderStyle = document.querySelector('#bartender-job-style');
    const bartenderSheet = bartenderStyle?.sheet;

    if (gameOpen && bartenderSheet) {
      function processRules(rules) {
        for (let i = 0; i < rules.length; i++) {
          const rule = rules[i];

          if (
            typeof rule.selectorText === 'string' &&
            rule.selectorText.includes(`.${GAME_OPEN_CLASS}`)
          ) {
            if (!originalBartenderSelectors.has(rule)) {
              originalBartenderSelectors.set(rule, rule.selectorText);
            }

            try {
              rule.selectorText = rule.selectorText.replace(
                /\.mp-game-hub-open\b/g,
                ':not(*)'
              );
            } catch (error) {
              console.warn('Could not adjust HUD selector:', error);
            }
          }

          if (rule.cssRules) {
            processRules(rule.cssRules);
          }
        }
      }

      try {
        processRules(bartenderSheet.cssRules);
      } catch (error) {
        console.warn('Could not inspect Bartender stylesheet:', error);
      }
    }

    if (!gameOpen && originalBartenderSelectors.size) {
      for (const [rule, originalSelector] of originalBartenderSelectors) {
        try {
          rule.selectorText = originalSelector;
        } catch (_) {}
      }

      originalBartenderSelectors.clear();
    }
  }

  function positionLevelCard() {
    const level = document.querySelector('#player-hud-card');
    const leftGroup = document.querySelector('#player-hud-group');
    const random = document.querySelector('#random-room-button');

    if (!level || !leftGroup || !random) return;

    if (level.parentElement !== leftGroup) {
      leftGroup.insertBefore(level, random);
    } else if (
      level.nextElementSibling !== random &&
      random.parentElement === leftGroup
    ) {
      leftGroup.insertBefore(level, random);
    }
  }

  // --------------------------------------------------
  // FLOATING HUB LAYOUT
  // --------------------------------------------------

  function applyBoxLayout(hub, box) {
    const properties = {
      position: 'fixed',
      left: `${Math.round(box.left)}px`,
      top: `${Math.round(box.top)}px`,
      right: 'auto',
      bottom: 'auto',
      width: `${Math.round(box.width)}px`,
      height: `${Math.round(box.height)}px`,
      maxWidth: 'none',
      maxHeight: 'none',
      overflow: 'hidden',
      boxSizing: 'border-box',
      borderRadius: '10px',
      zIndex: '2147483640'
    };

    if (hub.classList.contains(SNAP_CLASS)) properties.borderRadius = '0';

    Object.entries(properties).forEach(([key, value]) => {
      setImp(hub, key.replace(/[A-Z]/g, c => '-' + c.toLowerCase()), value);
    });
  }

  function applyStageAndSelectorGeometry(hub, minimized = false, selectorExpanded = false) {
    const stage = hub.querySelector('.mp-hub-stage');
    const selector = hub.querySelector('footer.mp-hub-strip');

    if (stage) {
      setImp(stage, 'position', 'absolute');
      setImp(stage, 'top', '34px');
      setImp(stage, 'left', '0');
      setImp(stage, 'right', '0');
      setImp(stage, 'width', 'auto');
      setImp(stage, 'height', 'auto');
      setImp(stage, 'overflow', 'hidden');
      setImp(stage, 'z-index', '1');
    }

    if (minimized && selector && stage) {
      const selectorHeight = selectorExpanded ? 48 : 25;
      setImp(selector, 'height', `${selectorHeight}px`);
      setImp(selector, 'min-height', `${selectorHeight}px`);
      setImp(selector, 'max-height', `${selectorHeight}px`);
      setImp(selector, 'bottom', '0px');
      setImp(stage, 'bottom', `${selectorHeight}px`);
    } else {
      if (selector) {
        setImp(selector, 'height', '83px');
        setImp(selector, 'min-height', '83px');
        setImp(selector, 'max-height', '83px');
        setImp(selector, 'bottom', '0');
      }
      if (stage) {
        setImp(stage, 'bottom', '83px');
      }
    }
  }

  // --------------------------------------------------
  // RESPONSIVE GAME FIT
  // --------------------------------------------------

  function setupGameDisplay(hub, stage) {
    if (stage.dataset.tmStageBound === '1') {
      if (typeof stage._tmSyncFrame === 'function') {
        stage._tmSyncFrame();
      }
      return;
    }

    stage.dataset.tmStageBound = '1';

    let activeFrame = null;
    let frameObserver = null;

    function fitFrame(frame) {
      if (!frame || !frame.isConnected || !stage.isConnected) return;

      const availableWidth = stage.clientWidth;
      const availableHeight = stage.clientHeight;
      if (!availableWidth || !availableHeight) return;

      const nativeWidth = frame.offsetWidth || NATIVE_WIDTH;
      const nativeHeight = frame.offsetHeight || NATIVE_HEIGHT;

      const scale = Math.min(
        availableWidth / nativeWidth,
        availableHeight / nativeHeight
      );

      setImp(frame, 'position', 'absolute');
      setImp(frame, 'left', '0');
      setImp(frame, 'top', '0');
      setImp(frame, 'margin', '0');
      setImp(frame, 'max-width', 'none');
      setImp(frame, 'max-height', 'none');
      setImp(frame, 'transform-origin', '0 0');
      setImp(frame, 'transform', `scale(${scale})`);
    }

    function syncFrame() {
      if (!stage.isConnected) return;

      const frame = stage.querySelector('iframe');

      if (!frame) {
        activeFrame = null;

        if (frameObserver) {
          frameObserver.disconnect();
          frameObserver = null;
        }

        syncAutoAndStopVisibility(hub);
        return;
      }

      if (frame !== activeFrame) {
        if (frameObserver) {
          frameObserver.disconnect();
          frameObserver = null;
        }

        activeFrame = frame;

        setImp(frame, 'position', 'absolute');
        setImp(frame, 'left', '0');
        setImp(frame, 'top', '0');
        setImp(frame, 'margin', '0');
        setImp(frame, 'max-width', 'none');
        setImp(frame, 'max-height', 'none');
        setImp(frame, 'transform-origin', '0 0');

        frame.addEventListener('load', () => {
          findLiveBotButtons(detectActiveGameMode(hub));
          syncAutoAndStopVisibility(hub);
          fitFrame(frame);
        });

        if (window.ResizeObserver) {
          frameObserver = new ResizeObserver(() => {
            if (activeFrame === frame) {
              fitFrame(frame);
            }
          });

          frameObserver.observe(frame);
        }
      }

      findLiveBotButtons(detectActiveGameMode(hub));
      syncAutoAndStopVisibility(hub);
      fitFrame(frame);
    }

    stage._tmSyncFrame = syncFrame;

    if (window.ResizeObserver) {
      const stageObserver = new ResizeObserver(syncFrame);
      stageObserver.observe(stage);
    } else {
      window.addEventListener('resize', syncFrame);
    }

    const frameMutationObserver = new MutationObserver(syncFrame);
    frameMutationObserver.observe(stage, {
      childList: true,
      subtree: true
    });

    syncFrame();
  }

  // --------------------------------------------------
  // HEADER ACTION CONTROLS
  // --------------------------------------------------

  function ensureHeaderActions(hub) {
    const actions = hub.querySelector(`.${BAR_CLASS} .tm-gamehub-actions`);
    const minBtn = actions?.querySelector('#tm-gamehub-min');
    if (!actions || !minBtn) return;

    actions.querySelector('#tm-gamehub-pour-anim')?.remove();

    // Auto and Emergency Stop controls are intentionally removed.
    actions.querySelector('#tm-gamehub-auto')?.remove();
    actions.querySelector('#tm-gamehub-stop')?.remove();
    actions.querySelector('#tm-gamehub-numerical')?.remove();


    const originalClose = hub.querySelector('button.hub-dismiss');
    if (originalClose) {
      setImp(originalClose, 'display', 'none');
    }

    if (!actions.querySelector('#tm-gamehub-close')) {
      const closeBtn = document.createElement('button');
      closeBtn.id = 'tm-gamehub-close';
      closeBtn.type = 'button';
      closeBtn.dataset.tmHubControl = '1';
      closeBtn.innerHTML = '<svg viewBox="0 0 11 11" aria-hidden="true"><path d="M1.5 1.5l8 8M9.5 1.5l-8 8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
      closeBtn.title = 'Close games';
      closeBtn.setAttribute('aria-label', 'Close games');

      closeBtn.addEventListener('pointerdown', event => {
        event.preventDefault();
        event.stopPropagation();
      });

      closeBtn.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();

        clearAutoSessionState();
        syncAutoAndStopVisibility(hub);

        const nativeClose = hub.querySelector('button.hub-dismiss');
        if (nativeClose) {
          nativeClose.click();
        } else {
          console.warn('Original game close control is unavailable; hub was left intact.');
        }
      });

      (actions.querySelector('#tm-gamehub-snap') || minBtn).insertAdjacentElement('afterend', closeBtn);
    }

    syncAutoAndStopVisibility(hub);
  }

  // --------------------------------------------------
  // FLOATING HUB CONTROLS (INSTANT FIRST-PRESS TOGGLE + GRAB-SAFE OFF-SCREEN DRAG)
  // --------------------------------------------------

  function getOrCreateHubState(hub) {
    let state = hubStateMap.get(hub);
    if (!state) {
      const initialBox = getDefaultBox();
      state = {
        currentBox: { ...initialBox },
        savedBox: { ...initialBox },
        minimized: false,
        snapped: false,
        selectorExpanded: false,
        miniBox: null,
        dragging: false,
        dragPointer: null,
        offsetX: 0,
        offsetY: 0,
        resizing: false,
        ignoreNextClick: false
      };
      hubStateMap.set(hub, state);
    }
    return state;
  }

  function applyMiniSelectorUI(hub, state) {
    const selector = hub.querySelector('footer.mp-hub-strip');
    const toggle = selector?.querySelector('.tm-mini-selector-toggle');

    applyStageAndSelectorGeometry(hub, state.minimized, state.selectorExpanded);
    hub.classList.toggle('tm-game-selector-collapsed', state.minimized && !state.selectorExpanded);

    if (toggle) {
      const label = state.selectorExpanded ? 'Hide game selection' : 'Show game selection';
      if (toggle.title !== label) {
        toggle.setAttribute('aria-expanded', String(state.selectorExpanded));
        toggle.title = label;
        toggle.setAttribute('aria-label', label);
      }
    }
  }

  function applyHubVisualState(hub, state) {
    if (!hub || !state) return;

    const minBtn = hub.querySelector(`.${BAR_CLASS} #tm-gamehub-min`);
    const snapBtn = hub.querySelector(`.${BAR_CLASS} #tm-gamehub-snap`);
    const snappedNow = state.snapped && !state.minimized;
    hub.classList.toggle(SNAP_CLASS, snappedNow);
    // The side button shows where the next click sends the window.
    const nextSide = state.snapped === 'right' ? 'left' : 'right';
    if (snapBtn && snapBtn.dataset.tmNextSide !== nextSide) {
      snapBtn.dataset.tmNextSide = nextSide;
      snapBtn.innerHTML = nextSide === 'left' ? SNAP_LEFT_ICON : SNAP_RIGHT_ICON;
      const label = nextSide === 'left' ? 'Pin to left half of screen' : 'Pin to right half of screen';
      snapBtn.title = label;
      snapBtn.setAttribute('aria-label', label);
    }

    if (state.minimized) {
      hub.classList.toggle(MINI_CLASS, true);
      if (minBtn) {
        setText(minBtn, '+');
        if (minBtn.title !== 'Restore Game Hub') {
          minBtn.title = 'Restore Game Hub';
          minBtn.setAttribute('aria-label', 'Restore Game Hub');
        }
      }
      applyBoxLayout(hub, state.currentBox);
      applyMiniSelectorUI(hub, state);
    } else {
      hub.classList.toggle(MINI_CLASS, false);
      hub.classList.toggle('tm-game-selector-collapsed', false);
      if (state.snapped) state.currentBox = getSnapBox(state.snapped);
      if (minBtn) {
        setText(minBtn, '−');
        if (minBtn.title !== 'Shrink Game Hub') {
          minBtn.title = 'Shrink Game Hub';
          minBtn.setAttribute('aria-label', 'Shrink Game Hub');
        }
      }
      applyBoxLayout(hub, state.currentBox);
      applyStageAndSelectorGeometry(hub, false, true);
    }

    const stage = hub.querySelector('.mp-hub-stage');
    if (stage && typeof stage._tmSyncFrame === 'function') {
      stage._tmSyncFrame();
    }
  }

  function toggleMinimizeState(hub, state) {
    if (!state.minimized) {
      // While pinned, savedBox already holds the floating window; don't overwrite it.
      if (!state.snapped) state.savedBox = { ...state.currentBox };
      state.minimized = true;
      state.selectorExpanded = false;
      if (state.miniBox) {
        const pos = clampDragPosition(state.miniBox.left, state.miniBox.top, state.miniBox.width, state.miniBox.height);
        state.currentBox = { ...state.miniBox, left: pos.left, top: pos.top };
      } else {
        state.currentBox = getMiniWindowBox();
      }
    } else {
      state.minimized = false;
      state.selectorExpanded = false;
      const fallback = getDefaultBox();
      const base = state.savedBox && state.savedBox.width >= 300 ? state.savedBox : fallback;
      const width = Math.min(base.width, Math.max(300, window.innerWidth - 16));
      const height = Math.min(base.height, Math.max(220, window.innerHeight - 16));
      const clampedPos = clampDragPosition(base.left, base.top, width, height);
      state.currentBox = { left: clampedPos.left, top: clampedPos.top, width, height };
    }

    applyHubVisualState(hub, state);
  }

  // First click pins to the right half; after that each click switches sides.
  // state.snapped is false, 'right' or 'left'.
  function toggleSnapState(hub, state) {
    if (state.minimized || state.dragging || state.resizing) return;
    if (!state.snapped) {
      state.savedBox = { ...state.currentBox };
      state.snapped = 'right';
    } else {
      state.snapped = state.snapped === 'right' ? 'left' : 'right';
    }
    state.currentBox = getSnapBox(state.snapped);
    applyHubVisualState(hub, state);
  }

  // Back to the floating window, at the size and spot it had before pinning.
  function unsnapState(hub, state) {
    if (!state.snapped || state.minimized || state.dragging || state.resizing) return;
    {
      state.snapped = false;
      const fallback = getDefaultBox();
      const base = state.savedBox && state.savedBox.width >= 300 ? state.savedBox : fallback;
      const width = Math.min(base.width, Math.max(300, window.innerWidth - 16));
      const height = Math.min(base.height, Math.max(220, window.innerHeight - 16));
      const pos = clampDragPosition(base.left, base.top, width, height);
      state.currentBox = { left: pos.left, top: pos.top, width, height };
    }
    applyHubVisualState(hub, state);
  }

  // --------------------------------------------------
  // AUTHOR CREDIT IN GAME HUB TITLE BAR
  // --------------------------------------------------

  const MP_AUTHOR_BANNER_TEXT = '🇺🇸 Made by PrøxyLAB';
  const MP_AUTHOR_BANNER_DURATION_MS = 1500;
  const bannerTimersMap = new WeakMap();
  let wasHubOpen = false;

  let siteUsesOpenClass = false;

  function isGameHubCurrentlyOpen(hub) {
    const bodyHasOpenClass = Boolean(document.body?.classList.contains(GAME_OPEN_CLASS));
    if (bodyHasOpenClass) siteUsesOpenClass = true;
    // Once the site is known to use the body class, it is the source of truth.
    // Our own fixed-position styles can keep the hub "visible" after the site closes it.
    if (siteUsesOpenClass) return bodyHasOpenClass;
    return isElementActuallyVisible(hub);
  }

  // Put everything back to a clean starting point so the next open behaves like the first.
  function resetHubForNextOpen(hub) {
    const state = hubStateMap.get(hub);
    if (state) {
      state.minimized = false;
      state.snapped = false;
      state.selectorExpanded = false;
      state.dragging = false;
      state.dragPointer = null;
      state.resizing = false;
      state.currentBox = { ...state.savedBox };
    }
    hub.classList.toggle(MINI_CLASS, false);
    hub.classList.toggle('tm-game-selector-collapsed', false);
    hub.classList.toggle(SNAP_CLASS, false);
    hub.querySelector(`.${BAR_CLASS}`)?.classList.remove('tm-dragging');
    document.documentElement.classList.remove(DRAG_CLASS, RESIZE_CLASS);
    clearAutoSessionState();
    resetAuthorBanner(hub);
  }

  // Re-fit the game a few times after opening, since the iframe often loads late.
  function refitAfterOpen(hub) {
    const refit = () => {
      if (!hub.isConnected) return;
      const stage = hub.querySelector('.mp-hub-stage');
      if (stage && typeof stage._tmSyncFrame === 'function') stage._tmSyncFrame();
    };
    requestAnimationFrame(refit);
    setTimeout(refit, 150);
    setTimeout(refit, 600);
  }

  function clearAuthorBannerTimers(titleEl) {
    const timers = bannerTimersMap.get(titleEl);
    if (!timers) return;
    if (timers.hideTimer) clearTimeout(timers.hideTimer);
    if (timers.restoreTimer) clearTimeout(timers.restoreTimer);
    bannerTimersMap.delete(titleEl);
  }

  function resetAuthorBanner(hub) {
    const titleEl = hub?.querySelector(`.${BAR_CLASS} .tm-gamehub-title`);
    if (!titleEl) return;

    clearAuthorBannerTimers(titleEl);
    delete titleEl.dataset.mpBannerActive;

    if (titleEl.dataset.mpOrigText !== undefined) {
      titleEl.textContent = titleEl.dataset.mpOrigText;
    }
    if (titleEl.dataset.mpOrigStyle) {
      try {
        Object.assign(titleEl.style, JSON.parse(titleEl.dataset.mpOrigStyle));
      } catch (_) {}
    }
  }

  function showMPAuthorBanner(titleElement) {
    if (!titleElement) return;

    clearAuthorBannerTimers(titleElement);

    const originalText =
      titleElement.dataset.mpOrigText ||
      (titleElement.textContent && titleElement.textContent !== MP_AUTHOR_BANNER_TEXT
        ? titleElement.textContent
        : 'MiPlanet Game Hub');
    titleElement.dataset.mpOrigText = originalText;

    const originalStyle = titleElement.dataset.mpOrigStyle
      ? JSON.parse(titleElement.dataset.mpOrigStyle)
      : {
          color: titleElement.style.color,
          background: titleElement.style.background,
          border: titleElement.style.border,
          borderRadius: titleElement.style.borderRadius,
          padding: titleElement.style.padding,
          fontSize: titleElement.style.fontSize,
          fontWeight: titleElement.style.fontWeight,
          textAlign: titleElement.style.textAlign,
          opacity: titleElement.style.opacity,
          transform: titleElement.style.transform,
          transition: titleElement.style.transition,
          boxSizing: titleElement.style.boxSizing
        };

    if (!titleElement.dataset.mpOrigStyle) {
      titleElement.dataset.mpOrigStyle = JSON.stringify(originalStyle);
    }

    titleElement.dataset.mpBannerActive = '1';
    titleElement.textContent = MP_AUTHOR_BANNER_TEXT;

    Object.assign(titleElement.style, {
      display: 'block',
      width: 'fit-content',
      maxWidth: '100%',
      boxSizing: 'border-box',
      padding: '4px 9px',
      color: '#FFFFFF',
      background: '#242424',
      border: '1px solid #555555',
      borderRadius: '7px',
      fontSize: '12px',
      fontWeight: '700',
      textAlign: 'center',
      opacity: '0',
      transform: 'translateY(-3px)',
      transition: 'opacity 180ms ease, transform 180ms ease'
    });

    requestAnimationFrame(() => {
      if (titleElement.dataset.mpBannerActive !== '1') return;
      titleElement.style.opacity = '1';
      titleElement.style.transform = 'translateY(0)';
    });

    const hideTimer = setTimeout(() => {
      if (titleElement.dataset.mpBannerActive !== '1') return;
      titleElement.style.opacity = '0';
      titleElement.style.transform = 'translateY(-3px)';

      const restoreTimer = setTimeout(() => {
        titleElement.textContent = originalText;
        Object.assign(titleElement.style, originalStyle);
        delete titleElement.dataset.mpBannerActive;
        bannerTimersMap.delete(titleElement);
      }, 200);

      bannerTimersMap.set(titleElement, { hideTimer, restoreTimer });
    }, MP_AUTHOR_BANNER_DURATION_MS);

    bannerTimersMap.set(titleElement, { hideTimer, restoreTimer: null });
  }

  function attachControls(hub) {
    const state = getOrCreateHubState(hub);

    let bar = hub.querySelector(`.${BAR_CLASS}`);
    if (!bar) {
      bar = document.createElement('div');
      bar.className = BAR_CLASS;

      const title = document.createElement('span');
      title.className = 'tm-gamehub-title';
      title.textContent = 'MiPlanet Game Hub';

      const actions = document.createElement('div');
      actions.className = 'tm-gamehub-actions';

      const minBtn = document.createElement('button');
      minBtn.id = 'tm-gamehub-min';
      minBtn.type = 'button';
      minBtn.className = 'tm-gamehub-btn';
      minBtn.dataset.tmHubControl = '1';
      minBtn.textContent = '−';
      minBtn.title = 'Shrink Game Hub';

      actions.appendChild(minBtn);
      bar.append(title, actions);
      hub.prepend(bar);
    } else if (hub.firstElementChild !== bar) {
      hub.prepend(bar);
    }

    const minBtn = bar.querySelector('#tm-gamehub-min');
    const stage = hub.querySelector('.mp-hub-stage');

    let snapBtn = bar.querySelector('#tm-gamehub-snap');
    if (!snapBtn && minBtn) {
      snapBtn = document.createElement('button');
      snapBtn.id = 'tm-gamehub-snap';
      snapBtn.type = 'button';
      snapBtn.className = 'tm-gamehub-btn';
      snapBtn.dataset.tmHubControl = '1';
      minBtn.insertAdjacentElement('afterend', snapBtn); // order: − [Right Half] ×
    }
    let floatBtn = bar.querySelector('#tm-gamehub-float');
    if (!floatBtn && minBtn) {
      floatBtn = document.createElement('button');
      floatBtn.id = 'tm-gamehub-float';
      floatBtn.type = 'button';
      floatBtn.className = 'tm-gamehub-btn';
      floatBtn.dataset.tmHubControl = '1';
      floatBtn.innerHTML = FLOAT_ICON;
      floatBtn.title = 'Back to floating window';
      floatBtn.setAttribute('aria-label', 'Back to floating window');
      minBtn.insertAdjacentElement('beforebegin', floatBtn); // order: [Float] − [Side] ×
    }
    if (floatBtn && floatBtn.dataset.tmBound !== '1') {
      floatBtn.dataset.tmBound = '1';
      floatBtn.addEventListener('pointerdown', e => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        unsnapState(hub, state);
      });
      floatBtn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        if (e.detail !== 0) return; // mouse/touch already handled on pointerdown
        unsnapState(hub, state);
      });
    }

    if (snapBtn && snapBtn.dataset.tmBound !== '1') {
      snapBtn.dataset.tmBound = '1';
      snapBtn.addEventListener('pointerdown', e => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        toggleSnapState(hub, state);
      });
      snapBtn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        if (e.detail !== 0) return; // mouse/touch already handled on pointerdown
        toggleSnapState(hub, state);
      });
    }
    const selector = hub.querySelector('footer.mp-hub-strip');

    if (selector) {
      let selectorToggle = selector.querySelector('.tm-mini-selector-toggle');
      if (!selectorToggle) {
        selectorToggle = document.createElement('button');
        selectorToggle.type = 'button';
        selectorToggle.className = 'tm-mini-selector-toggle';
        selectorToggle.dataset.tmHubControl = '1';
        selectorToggle.setAttribute('aria-label', 'Show game selection');
        selectorToggle.setAttribute('aria-expanded', 'false');
        selector.appendChild(selectorToggle);
      }

      if (selectorToggle.dataset.tmBound !== '1') {
        selectorToggle.dataset.tmBound = '1';
        selectorToggle.addEventListener('pointerdown', e => {
          if (!state.minimized || e.button !== 0) return;
          e.preventDefault();
          e.stopPropagation();
          state.selectorExpanded = !state.selectorExpanded;
          applyMiniSelectorUI(hub, state);
          if (stage && typeof stage._tmSyncFrame === 'function') {
            stage._tmSyncFrame();
          }
        });

        selectorToggle.addEventListener('click', e => {
          e.preventDefault();
          e.stopPropagation();
          if (e.detail !== 0 || !state.minimized) return; // mouse/touch already handled on pointerdown
          state.selectorExpanded = !state.selectorExpanded;
          applyMiniSelectorUI(hub, state);
          if (stage && typeof stage._tmSyncFrame === 'function') {
            stage._tmSyncFrame();
          }
        });
      }
    }

    if (minBtn && minBtn.dataset.tmBound !== '1') {
      minBtn.dataset.tmBound = '1';

      minBtn.addEventListener('pointerdown', e => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        toggleMinimizeState(hub, state);
      });

      minBtn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        if (e.detail !== 0) return; // mouse/touch already handled on pointerdown
        toggleMinimizeState(hub, state);
      });
    }

    if (bar.dataset.tmDragBound !== '1') {
      bar.dataset.tmDragBound = '1';

      bar.addEventListener('pointerdown', e => {
        if (e.target.closest('button') || e.button !== 0) {
          return;
        }
        if (state.snapped && !state.minimized) return;

        e.preventDefault();
        e.stopPropagation();

        state.dragging = true;
        state.dragPointer = e.pointerId;
        state.offsetX = e.clientX - state.currentBox.left;
        state.offsetY = e.clientY - state.currentBox.top;

        bar.classList.add('tm-dragging');
        document.documentElement.classList.add(DRAG_CLASS);

        try {
          bar.setPointerCapture(e.pointerId);
        } catch (_) {}
      });

      bar.addEventListener('pointermove', e => {
        if (!state.dragging || e.pointerId !== state.dragPointer) return;

        e.preventDefault();
        e.stopPropagation();

        const rawLeft = e.clientX - state.offsetX;
        const rawTop = e.clientY - state.offsetY;
        const clamped = clampDragPosition(
          rawLeft,
          rawTop,
          state.currentBox.width,
          state.currentBox.height
        );

        state.currentBox.left = clamped.left;
        state.currentBox.top = clamped.top;

        if (state.minimized) {
          state.miniBox = { ...state.currentBox };
        } else {
          state.savedBox = { ...state.currentBox };
        }

        applyBoxLayout(hub, state.currentBox);
      });

      const endDrag = e => {
        if (!state.dragging) return;
        if (e && e.pointerId !== undefined && state.dragPointer !== null && e.pointerId !== state.dragPointer) {
          return;
        }

        state.dragging = false;
        state.dragPointer = null;
        bar.classList.remove('tm-dragging');
        document.documentElement.classList.remove(DRAG_CLASS);

        try {
          if (e && e.pointerId !== undefined && bar.hasPointerCapture(e.pointerId)) {
            bar.releasePointerCapture(e.pointerId);
          }
        } catch (_) {}
      };

      bar.addEventListener('pointerup', endDrag);
      bar.addEventListener('pointercancel', endDrag);
      bar.addEventListener('lostpointercapture', () => {
        state.dragging = false;
        state.dragPointer = null;
        bar.classList.remove('tm-dragging');
        document.documentElement.classList.remove(DRAG_CLASS);
      });
    }

    ['tl', 'tr', 'bl', 'br'].forEach(corner => {
      let handle = hub.querySelector(`.tm-gamehub-resize.tm-resize-${corner}`);
      if (!handle) {
        handle = document.createElement('div');
        handle.className = `tm-gamehub-resize tm-resize-${corner}`;
        hub.appendChild(handle);
      }

      if (handle.dataset.tmResizeBound === '1') return;
      handle.dataset.tmResizeBound = '1';

      handle.addEventListener('pointerdown', e => {
        if (state.minimized || state.snapped || e.button !== 0) return;

        e.preventDefault();
        e.stopPropagation();

        const pointerId = e.pointerId;
        const startX = e.clientX;
        const startY = e.clientY;
        const original = { ...state.currentBox };
        const right = original.left + original.width;
        const bottom = original.top + original.height;

        state.resizing = true;
        document.documentElement.classList.add(RESIZE_CLASS);

        try {
          handle.setPointerCapture(pointerId);
        } catch (_) {}

        function onResizeMove(ev) {
          if (!state.resizing || ev.pointerId !== pointerId) return;

          ev.preventDefault();
          ev.stopPropagation();

          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;

          const minWidth = Math.min(300, Math.max(180, window.innerWidth - 16));
          const minHeight = Math.min(220, Math.max(140, window.innerHeight - 16));

          let left = original.left;
          let top = original.top;
          let width = original.width;
          let height = original.height;

          if (corner.includes('r')) {
            width = clamp(original.width + dx, minWidth, Math.max(minWidth, window.innerWidth - 16));
          } else {
            width = clamp(original.width - dx, minWidth, Math.max(minWidth, right - 8));
            left = right - width;
          }

          if (corner.includes('b')) {
            height = clamp(original.height + dy, minHeight, Math.max(minHeight, window.innerHeight - 16));
          } else {
            height = clamp(original.height - dy, minHeight, Math.max(minHeight, bottom - 8));
            top = bottom - height;
          }

          const clamped = clampDragPosition(left, top, width, height);
          state.currentBox = { left: clamped.left, top: clamped.top, width, height };
          state.savedBox = { ...state.currentBox };
          applyHubVisualState(hub, state);
        }

        function onResizeEnd(ev) {
          if (ev && ev.pointerId !== pointerId) return;

          state.resizing = false;
          handle.removeEventListener('pointermove', onResizeMove);
          handle.removeEventListener('pointerup', onResizeEnd);
          handle.removeEventListener('pointercancel', onResizeEnd);
          handle.removeEventListener('lostpointercapture', onResizeEnd);
          document.documentElement.classList.remove(RESIZE_CLASS);
        }

        handle.addEventListener('pointermove', onResizeMove);
        handle.addEventListener('pointerup', onResizeEnd);
        handle.addEventListener('pointercancel', onResizeEnd);
        handle.addEventListener('lostpointercapture', onResizeEnd);
      });
    });

    if (hub.dataset.tmWindowResizeBound !== '1') {
      hub.dataset.tmWindowResizeBound = '1';
      window.addEventListener('resize', () => {
        if (!hub.isConnected) return;
        if (state.minimized) {
          if (state.miniBox) {
            const pos = clampDragPosition(state.currentBox.left, state.currentBox.top, state.currentBox.width, state.currentBox.height);
            state.currentBox.left = pos.left;
            state.currentBox.top = pos.top;
            state.miniBox = { ...state.currentBox };
          } else {
            state.currentBox = getMiniWindowBox();
          }
        } else if (state.snapped) {
          state.currentBox = getSnapBox(state.snapped);
        } else {
          state.currentBox.width = Math.min(state.currentBox.width, Math.max(300, window.innerWidth - 16));
          state.currentBox.height = Math.min(state.currentBox.height, Math.max(220, window.innerHeight - 16));
          const clamped = clampDragPosition(
            state.currentBox.left,
            state.currentBox.top,
            state.currentBox.width,
            state.currentBox.height
          );
          state.currentBox.left = clamped.left;
          state.currentBox.top = clamped.top;
          state.savedBox = { ...state.currentBox };
        }
        applyHubVisualState(hub, state);
      });
    }

    if (!state.dragging && !state.resizing) {
      applyHubVisualState(hub, state);
    }

    if (stage) {
      setupGameDisplay(hub, stage);
    }

    ensureHeaderActions(hub);
  }

  // --------------------------------------------------
  // PAGE SYNCHRONIZATION (RAF-COALESCED + POLLING)
  // --------------------------------------------------

  let rafScheduled = false;

  function syncHub() {
    const hub = document.querySelector(SELECTOR);
    if (!hub) {
      wasHubOpen = false;
      return;
    }

    const isOpen = isGameHubCurrentlyOpen(hub);

    if (isOpen) {
      attachControls(hub);
      ensureHeaderActions(hub);
      findLiveBotButtons(detectActiveGameMode(hub));

      if (!wasHubOpen) {
        const titleEl = hub.querySelector(`.${BAR_CLASS} .tm-gamehub-title`);
        showMPAuthorBanner(titleEl);
        refitAfterOpen(hub);
      }
    } else if (wasHubOpen) {
      resetHubForNextOpen(hub);
    }

    wasHubOpen = isOpen;
  }

  const hubStyleObserver = new MutationObserver(() => syncNow());
  // Run now, and drop the change notices our own repositioning just made (so
  // the two watchers never set each other off).
  // The hub's next floating spot, kept ready in a style rule: the moment the
  // game shows the hub it is already floating there (it used to appear at its
  // normal size for a frame, then jump). Hexed's own placement then takes over.
  const prefit = document.createElement('style');
  prefit.id = 'tm-hub-prefit';
  (document.head || document.documentElement).appendChild(prefit);
  let prefitKey = '';
  function updatePrefit(box) {
    if (!box || !(box.width > 0) || !(box.height > 0)) return;
    const key = [box.left, box.top, box.width, box.height].map(Math.round).join(',');
    if (key === prefitKey) return;
    prefitKey = key;
    const [l, t, w, h] = key.split(',');
    prefit.textContent = `${SELECTOR}:not([hidden]){position:fixed!important;left:${l}px!important;top:${t}px!important;` +
      `right:auto!important;bottom:auto!important;width:${w}px!important;height:${h}px!important;max-width:none!important;` +
      `max-height:none!important;overflow:hidden!important;box-sizing:border-box!important;border-radius:10px!important;z-index:2147483640!important}`;
  }
  updatePrefit(getDefaultBox());
  window.addEventListener('resize', () => {
    const h = document.querySelector(SELECTOR), st = h && hubStateMap.get(h);
    updatePrefit(st && st.savedBox && st.savedBox.width >= 300 ? st.savedBox : getDefaultBox());
  }, { passive: true });
  function syncNow() {
    rafScheduled = false; lastSyncAt = performance.now();
    syncPage();
    try { observer.takeRecords(); } catch (_) {}
    hubStyleObserver.takeRecords();
  }
  let hubStyleWatched = null;
  function syncPage() {
    rafScheduled = false;
    {
      const h = document.querySelector(SELECTOR), st = h && hubStateMap.get(h);
      if (st && st.savedBox && st.savedBox.width >= 300) updatePrefit(st.savedBox);
    }

    const hubEl = document.querySelector(SELECTOR);
    if (hubEl !== hubStyleWatched) {
      hubStyleObserver.disconnect();
      if (hubEl) hubStyleObserver.observe(hubEl, { attributes: true, attributeFilter: ['style'] });
      hubStyleWatched = hubEl;
    }

    protectHudStylesheets();
    positionLevelCard();
    syncHub();
  }

  // Walking avatars change styles every frame, and each of those woke a full
  // scan of the page's buttons. Now at most about 4 scans a second: right away
  // after a quiet spell, otherwise at the next 250 ms mark.
  let lastSyncAt = 0;
  function scheduleSyncPage() {
    if (rafScheduled) return;
    rafScheduled = true;
    const wait = Math.max(0, lastSyncAt + 250 - performance.now());
    const run = () => requestAnimationFrame(() => { lastSyncAt = performance.now(); syncPage(); });
    if (wait) setTimeout(run, wait); else run();
  }

  // Changes to the hub itself (it opening or closing, or the page marking a
  // game as open) are handled at once, before the screen is drawn, so the hub
  // never shows at its normal size first. Everything else waits for the next
  // 250 ms mark.
  const touchesHub = (rec) => {
    const t = rec.target;
    if (t === document.body && rec.attributeName === 'class') return true;
    if (t.nodeType === 1 && (t.id === 'mp-game-hub' || (t.closest && t.closest(SELECTOR)))) return true;
    for (const n of rec.addedNodes) if (n.nodeType === 1 && (n.id === 'mp-game-hub' || (n.querySelector && n.querySelector(SELECTOR)))) return true;
    return false;
  };
  const observer = new MutationObserver((records) => {
    if (records.some(touchesHub)) { syncNow(); return; }
    scheduleSyncPage();
  });

  // Not inline styles page-wide: every walking avatar rewrites its style every
  // frame, so in a full room that was thousands of notices a second. Styles
  // are only watched on the hub itself (attached in syncPage once it exists).
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class', 'open', 'aria-selected', 'aria-pressed', 'data-active']
  });

  window.setInterval(() => {
    const hub = document.querySelector(SELECTOR);
    if (hub) {
      syncAutoAndStopVisibility(hub);
    }
  }, 500);

  syncPage();
})();
  }

  /* ======================================================================
   * + TYPING DOTS
   * ==================================================================== */
function partTypingDots() {
  // Typing bubble over a player's head: same look as the chat bubbles, and the
  // dots count up . .. ... then start again. The game labels the bubble
  // "Typing" (title/aria-label), so the stylesheet finds it on its first frame.
  if (window.__hexedTypingDots) return;
  window.__hexedTypingDots = true;

  const STEP_MS = 400;              // one dot every 0.4 s; a full cycle is 1.2 s
  const ATTR = 'data-hx-dots';      // 1, 2 or 3 dots, set on <html>
  const BADGE = '.mp-overhead .mp-activity-badge:is([aria-label="Typing"], [title="Typing"])';

  const style = document.createElement('style');
  style.id = 'hexed-typing-dots';
  style.textContent = `
    /* Same as the overhead message bubbles: charcoal, black border, 10px corners,
       and the same text size, font and color as a message (0.96em, 1.32 line). */
    html body ${BADGE} {
      position: relative !important;
      display: inline-flex !important; align-items: center !important; justify-content: flex-start !important;
      box-sizing: border-box !important; min-width: 0 !important; min-height: 0 !important;
      padding: 7px 11px !important; margin: 0 !important;
      background: #242424 !important; background-color: #242424 !important; background-image: none !important;
      border: 1px solid #000000 !important; border-radius: 10px !important;
      box-shadow: none !important; text-shadow: none !important;
      font: 400 0.96em/1.32 Arial, sans-serif !important;
      /* The game's own "…" stays in place but invisible: it holds the size,
         so the bubble never changes size as the dots count up. */
      color: transparent !important; -webkit-text-fill-color: transparent !important;
    }
    html body ${BADGE}::after {
      content: "." !important; position: absolute !important; left: 11px !important; top: 7px !important;
      font: inherit !important; white-space: pre !important;
      color: #E6E6E6 !important; -webkit-text-fill-color: #E6E6E6 !important; text-shadow: none !important;
    }
    html[${ATTR}="2"] body ${BADGE}::after { content: ".." !important; }
    html[${ATTR}="3"] body ${BADGE}::after { content: "..." !important; }
  `;
  (document.head || document.documentElement).appendChild(style);

  // One shared timer: every typing bubble on screen shows the same count.
  // With nobody typing, the attribute is removed, so a new bubble starts at one dot.
  let dots = 1;
  setInterval(() => {
    const root = document.documentElement;
    if (!document.querySelector(BADGE)) {
      dots = 1;
      if (root.hasAttribute(ATTR)) root.removeAttribute(ATTR);
      return;
    }
    dots = dots % 3 + 1;
    root.setAttribute(ATTR, String(dots));
  }, STEP_MS);
}

  /* ======================================================================
   * 4. ROOM COPIER
   * ==================================================================== */
  function partRoomCopier() {
/* MiPlanet Room Copier — runs inside the game page.
 * Copy:  reads the room you are looking at (each item's type, x, y, rotation,
 *        depth and stacking, plus floor, walls and colours) and keeps it in
 *        this browser until you copy another room.
 * Paste: in Edit mode, builds the copied items in the editor at the same
 *        spots, skipping items you don't have free in your inventory.
 *        Nothing is saved until you press the game's Save; Cancel undoes it.
 * Uses only the game's public functions (the main game code is private).
 */
(() => {
  if (window.__mpRoomCopier) return;
  window.__mpRoomCopier = true;

  const KEY = 'mpRoomCopier.v1';
  const BASE_KEYS = new Set(['coordinates', 'spawn', 'floor', 'walls', 'items']);
  const loadCopy = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; } };
  const saveCopy = (d) => localStorage.setItem(KEY, JSON.stringify(d));
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() :
    'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
  const nice = t => (typeof inventoryCatalog !== 'undefined' && inventoryCatalog[t]?.name) || t.replace(/-/g, ' ');
  const listItems = items => {
    const c = {};
    for (const i of items) { const t = i.type || i; c[t] = (c[t] || 0) + 1; }
    return Object.entries(c).sort((a, b) => b[1] - a[1]).map(([t, n]) => n + ' × ' + nice(t)).join('\n');
  };
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

  // ----- What the game's server says about pasted items --------------------
  // Each placed item needs a server confirmation before Save. After a paste,
  // the replies are counted and any refusal is shown with the server's own
  // reason (and logged in the console), so a failed Save can be explained.
  const watch = { active: false, ids: new Set(), ok: 0, failed: [], saveError: '' };
  const note = (...a) => { try { console.info('[Hexed] Room Copier:', ...a); } catch {} };
  const reasonOf = (j, status) => (j && (j.error || j.message || j.reason)) || ('HTTP ' + status);
  if (!window.__mpRoomCopierFetch) {
    window.__mpRoomCopierFetch = true;
    const origFetch = window.fetch;
    window.fetch = function (input, init) {
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      const p = origFetch.apply(this, arguments);
      if (watch.active && /\/api\/(room\/placement|save)(\?|$)/.test(url)) {
        p.then((res) => {
          let body = {};
          try { body = JSON.parse((init && init.body) || '{}'); } catch {}
          res.clone().json().catch(() => ({})).then((j) => {
            if (/placement/.test(url)) {
              const item = body.item || {};
              if (!watch.ids.has(item.id)) return;
              if (res.ok && j && j.receipt) watch.ok++;
              else { watch.failed.push({ type: item.type, reason: reasonOf(j, res.status) }); note('not confirmed:', item.type, res.status, reasonOf(j, res.status)); }
              showProgress();
            } else if (!res.ok) {
              watch.saveError = reasonOf(j, res.status);
              note('save refused:', res.status, watch.saveError, '| confirmed', watch.ok, 'of', watch.ids.size, 'pasted items');
              showProgress(true);
            }
          });
        }, () => {});
      }
      return p;
    };
  }
  let progressTimer = 0;
  function showProgress(afterSave) {
    clearTimeout(progressTimer);
    progressTimer = setTimeout(() => {
      const total = watch.ids.size;
      if (!total) return;
      let text = 'Confirming pasted items with the game: ' + watch.ok + ' of ' + total + '.';
      if (watch.failed.length) {
        const reasons = {};
        for (const f of watch.failed) (reasons[f.reason] = reasons[f.reason] || []).push(f.type);
        text += '\n\nNot confirmed (' + watch.failed.length + '):\n' +
          Object.entries(reasons).map(([r, ts]) => '• ' + r + '\n' + listItems(ts)).join('\n');
      } else if (watch.ok >= total) text += ' All done: press SAVE.';
      if (afterSave && watch.saveError) text += '\n\nSave refused: ' + watch.saveError;
      say2(text, Boolean(watch.failed.length || (afterSave && watch.saveError)));
    }, afterSave ? 50 : 400);
  }

  // ----- copied from the game's private code (unchanged) -----
  function savedFurnitureOffset(type) {
 const item = HOME_COLLECTION[type];
 if (!item?.originalLayoutWidth) return null;
 if(item.originalFloorPivot)return {
  x:(item.originalLayoutWidth*item.originalFloorPivot[0]-item.width*item.floorPivot[0])*currentRoomScaleFactor,
  y:(item.originalLayoutHeight*item.originalFloorPivot[1]-item.height*item.floorPivot[1])*currentRoomScaleFactor
 };
 const delta = (item.originalLayoutWidth - item.width) * currentRoomScaleFactor;
 const heightDelta=item.originalLayoutHeight?(item.originalLayoutHeight-item.height)*currentRoomScaleFactor:delta;
 return {x:delta * item.floorPivot[0], y:heightDelta * item.floorPivot[1]};
}
function adjustStarterSurfacePositions(items, nodes, spanWidth, spanHeight, saving) {
 if (!items.some(item => item.parent)) return items;
 const byId = new Map(items.map(item => [item.id, item]));
 const scaleOf = item => {
  const art = HOME_COLLECTION[item.type];
  return (item.type.startsWith('first-flat-') || item.type.startsWith('victorian-')) && art?.originalLayoutWidth ? art.width / art.originalLayoutWidth : 1;
 };
 if (!items.some(item => item.parent && byId.has(item.parent) && scaleOf(byId.get(item.parent)) !== 1)) return items;

 const anchors = new Map(), offsets = new Map();
 function anchor(item) {
  if (anchors.has(item.id)) return anchors.get(item.id);
  const node = nodes.get(item.id), art = HOME_COLLECTION[item.type];
  const pivot = art?.floorPivots?.[item.rotation] || art?.floorPivot || [.5, 1];
  const offset = savedFurnitureOffset(item.type);
  const value = {
   x:item.x + ((offset?.x || 0) + parseFloat(node.style.width) * pivot[0]) / spanWidth,
   y:item.y + ((offset?.y || 0) + parseFloat(node.style.height) * pivot[1]) / spanHeight
  };
  anchors.set(item.id, value);
  return value;
 }
 function placementOffset(item) {
  if (offsets.has(item.id)) return offsets.get(item.id);
  const value = {x:0, y:0};
  offsets.set(item.id, value);
  const parent = byId.get(item.parent);
  if (!parent) return value;
  const inherited = placementOffset(parent);
  value.x = inherited.x;
  value.y = inherited.y;
  const scale = scaleOf(parent);
  if (scale !== 1) {
   const childAnchor = anchor(item), parentAnchor = anchor(parent);
   const delta = (saving ? 1 / scale : scale) - 1;
   value.x += delta * (childAnchor.x - parentAnchor.x);
   value.y += delta * (childAnchor.y - parentAnchor.y);
  }
  return value;
 }
 return items.map(item => {
  const delta = placementOffset(item);
  return delta.x || delta.y ? {...item, x:item.x+delta.x, y:item.y+delta.y} : item;
 });
}

  // -----------------------------------------------------------

  const isEditing = () => { try { return editMode === true; } catch { return false; } };
  function ready() {
    try {
      return typeof furnitureLayer !== 'undefined' && typeof getRenderedRoomRect === 'function' &&
        typeof addFourViewFurniture === 'function' && typeof getFurnitureCatalogType === 'function';
    } catch { return false; }
  }
  const colours = () => { try { return window.MiPlanetRoomColours?.get() || {}; } catch { return {}; } };
  const furnitureNodes = () => [...furnitureLayer.querySelectorAll('.furniture')];
  function countTypes(nodes) {
    const c = Object.create(null);
    for (const n of nodes) { const t = getFurnitureCatalogType(n); c[t] = (c[t] || 0) + 1; }
    return c;
  }
  function roomLimitInfo(domCount) {
    // The game shows "Room items: X / Y"; Y is this room's limit.
    const m = (document.getElementById('room-item-count-used')?.textContent || '').match(/(\d+)\s*\/\s*(\d+)/);
    const limit = m ? +m[2] : 150, used = m ? +m[1] : domCount;
    return { limit, reserved: Math.max(0, used - domCount) };
  }

  // ----- COPY: same as the game's own save format -----
  function readLayout() {
    const rect = getRenderedRoomRect();
    const furniture = furnitureNodes();
    const ids = new Map(furniture.map(i => [i.id, i.id.startsWith('mp-item-') ? i.id : 'mp-item-' + uuid()]));
    const nodes = new Map(furniture.map(i => [ids.get(i.id), i]));
    const items = furniture.map(i => {
      const type = getFurnitureCatalogType(i), offset = savedFurnitureOffset(type);
      return {
        id: ids.get(i.id), type,
        x: (parseFloat(i.style.left) - rect.left - (offset?.x || 0)) / rect.width,
        y: (parseFloat(i.style.top) - rect.top - (offset?.y || 0)) / rect.height,
        rotation: Number(i.dataset.rotation || 0),
        depth: getFurnitureDepthLevel(i),
        parent: ids.get(i.dataset.surfaceParent) || null,
        surface: i.dataset.placeOnSurface === 'true'
      };
    });
    return {
      coordinates: 'room-v1', floor: floorImage.dataset.design, walls: wallImage.dataset.design, ...colours(),
      items: adjustStarterSurfacePositions(items, nodes, rect.width, rect.height, true)
    };
  }

  function copyRoom() {
    if (!ready()) return say2('The game is still loading. Try again in a moment.', true);
    let layout;
    try { layout = readLayout(); } catch (e) { return say2('Copy failed: ' + e.message, true); }
    if (!layout.items.length) return say2('This room has no items to copy.', true);
    const name = document.querySelector('#room-panel-title, .room-title')?.textContent?.trim() || 'room';
    saveCopy({ format: 'mp-room-copier', version: 2, copiedAt: Date.now(), fromName: name, layout });
    say2('Copied ' + plural(layout.items.length, 'item') + ':\n' + listItems(layout.items) +
      '\n\nGo to the other room, press Edit, then Paste.');
  }

  // ----- PASTE: rebuild items the way the game's room loader does -----
  function createItem(d) {
    const ctors = {
      'eball': addEBall, 'square-glass-table': addSquareGlassTable, 'tudor-side-table': addTudorSideTable,
      'golden-lava-lamp': addGoldenLavaLamp, 'glass-fireplace': addGlassFireplace, 'dance-floor': addDanceFloor,
      'blue-fall': addBlueFall, 'fusion-fire': addFusionFire
    };
    if (ctors[d.type]) return ctors[d.type](0, 0, true);
    if (d.type.startsWith('modern-coffee-table-')) return addModernCoffeeTable(d.type.endsWith('white') ? 'white' : 'black', 0, 0, true);
    return addFourViewFurniture(d.type, 0, 0, d.rotation, true);
  }

  function buildItems(list, replace) {
    const rect = getRenderedRoomRect();
    const old = furnitureNodes();
    const created = [], map = new Map();
    const prevSelect = typeof selectFurniture === 'function' ? selectFurniture : null;
    try { if (prevSelect) selectFurniture = () => {}; } catch {}
    try {
      for (const d of list) { const i = createItem(d); i.id = d.id; created.push(i); map.set(d.id, i); }
      for (const [i, w, h] of created.map(i => [i, i.offsetWidth, i.offsetHeight])) {
        if (!i.dataset.roomBaseWidth) { i.dataset.roomBaseWidth = w; i.dataset.roomBaseHeight = h; }
      }
      for (const i of created) prepareFurnitureForCurrentRoomScale(i);
      for (const i of created) {
        switch (getFurnitureCatalogType(i)) {
          case 'eball': setEballFrame(i.querySelector('.eball-image'), currentEballFrame); break;
          case 'dance-floor': setDanceFloorFrame(i.querySelector('.dance-floor-image'), currentDanceFloorFrame); break;
          case 'golden-lava-lamp': setLavaLampFrame(i.querySelector('.golden-lava-lamp-image'), currentLavaLampFrame); break;
          case 'glass-fireplace': setGlassFireplaceFrame(i.querySelector('.glass-fireplace-fire'), currentGlassFireplaceFrame); break;
        }
      }
    } catch (e) {
      for (const i of created) { try { unregisterFurnitureRuntime(i); } catch {} i.remove(); }
      throw e;
    } finally { try { if (prevSelect) selectFurniture = prevSelect; } catch {} }

    if (replace) for (const i of old) { try { unregisterFurnitureRuntime(i); } catch {} i.remove(); }

    const restored = adjustStarterSurfacePositions(list, map, rect.width, rect.height, false);
    for (const d of restored) {
      const i = map.get(d.id), offset = savedFurnitureOffset(d.type);
      i.style.left = (rect.left + d.x * rect.width + (offset?.x || 0)) + 'px';
      i.style.top = (rect.top + d.y * rect.height + (offset?.y || 0)) + 'px';
      i.dataset.rotation = d.rotation;
      i.dataset.placeOnSurface = String(!!d.surface);
      i.dataset.depth = String(Number.isInteger(d.depth) ? Math.max(-10, Math.min(10, d.depth)) : 0);
      if (HOME_COLLECTION[d.type]?.wallDrop) {
        const mount = fitWallMount(i, parseFloat(i.style.left));
        if (mount) { i.style.left = mount.x + 'px'; i.style.top = mount.y + 'px'; i.dataset.placeOnSurface = 'false'; }
      }
      try { applyFurnitureItemState(i, d); } catch {}
      delete i.dataset.doorRoom; // door links aren't copied between rooms
      if (i.querySelector('.four-view-furniture-image')) updateFourViewFurnitureRotation(i);
      else if (d.type.startsWith('modern-coffee-table-')) updateModernCoffeeTableRotation(i);
      else if (d.type === 'fusion-fire') resetFusionFireVisual(i, currentFusionFireFrame, d.rotation);
      else if (d.type === 'blue-fall') setBlueFallFrame(i.querySelector('.blue-fall-image'), currentBlueFallFrame, d.rotation);
      registerFurnitureRuntime(i, false);
      invalidateFurnitureGeometry(i);
    }
    for (const d of list) if (d.parent && map.has(d.parent)) attachToSurface(map.get(d.id), map.get(d.parent), true);
  }

  function paste(mode) {
    const data = loadCopy();
    if (!data) return say2('Nothing copied yet. Go to a room and press Copy room first.', true);
    if (!ready()) return say2('The game is still loading. Try again in a moment.', true);
    if (!isEditing()) return say2('Open Edit mode first, then press Paste.', true);
    if (document.getElementById('save-edit-button')?.disabled) return say2('Wait for the pad to finish saving.', true);
    try { if (typeof finishFurnitureDrag === 'function') finishFurnitureDrag(); } catch {}
    try { if (playerState?.seatedOn) standUpFromSeat(); } catch {}

    // What you can still place: the editor's inventory, plus whatever this paste removes.
    try { window.refreshMiPlanetVisibleInventory?.(); } catch {}
    const current = furnitureNodes();
    const avail = Object.assign(Object.create(null), ownedInventory);
    if (mode === 'replace') for (const [t, n] of Object.entries(countTypes(current))) avail[t] = (avail[t] || 0) + n;
    const keepCount = mode === 'add' ? current.length : 0;
    const { limit, reserved } = roomLimitInfo(current.length);
    const space = Math.max(0, limit - reserved);

    const idMap = new Map(), skipped = {};
    let notOwned = 0, full = 0, used = keepCount;
    for (const it of data.layout.items) {
      if (!((avail[it.type] || 0) > 0)) { notOwned++; skipped[it.type] = (skipped[it.type] || 0) + 1; continue; }
      if (used >= space) { full++; skipped[it.type] = (skipped[it.type] || 0) + 1; continue; }
      avail[it.type]--; used++;
      idMap.set(it.id, 'mp-item-' + uuid());
    }
    const list = data.layout.items.filter(i => idMap.has(i.id)).map(i => ({
      ...i, id: idMap.get(i.id), parent: i.parent && idMap.has(i.parent) ? idMap.get(i.parent) : null
    }));

    try { buildItems(list, mode === 'replace'); }
    catch (e) { return say2('Paste failed: ' + e.message + '. Press Cancel to restore the room.', true); }

    // Floor, walls and colours (only ones you own)
    const keptFinish = [];
    if (mode === 'replace') {
      for (const [slot, img, set] of [['floor', floorImage, setRoomFloor], ['walls', wallImage, setRoomWall]]) {
        const d = data.layout[slot];
        if (!d || d === img.dataset.design) continue;
        if (typeof ownsEditFinish === 'function' && ownsEditFinish(d, slot)) { try { set(d); } catch {} }
        else keptFinish.push(slot);
      }
      const col = {};
      for (const k of Object.keys(data.layout)) if (!BASE_KEYS.has(k)) col[k] = data.layout[k];
      try { if (Object.keys(col).length) window.MiPlanetRoomColours?.load({ ...colours(), ...col }); } catch {}
    }

    for (const fn of ['updateAllDepth', 'positionPlayer', 'updateEditControls', 'syncSelectedRoomDesigns']) {
      try { const f = (0, eval)(fn); if (typeof f === 'function') f(); } catch {}
    }
    try { window.MiPlanetRoomColours?.sync(); } catch {}
    try { window.refreshMiPlanetVisibleInventory?.(); } catch {}
    // The game confirms every placed item with its server (a receipt per item,
    // asked for when you drop it by hand); Save is refused for items without
    // one. Pasted items ask for theirs the same way.
    // The game only asks for a receipt when a drag ends (finishFurnitureDrag),
    // so each pasted item "finishes a drag" where it already is. Its surface
    // snapping is paused for that moment so nothing moves; items sitting on
    // other items get theirs through the item underneath, as in the game.
    Object.assign(watch, { active: true, ids: new Set(list.map(i => i.id)), ok: 0, failed: [], saveError: '' });
    note('pasted', list.length, 'items; asking the game to confirm them');
    try {
      if (typeof finishFurnitureDrag === 'function' && typeof draggingFurniture !== 'undefined') {
        const pasted = new Set(list.map(i => i.id));
        for (const it of list) {
          if (it.parent && pasted.has(it.parent)) continue;
          const n = document.getElementById(it.id);
          if (!n) continue;
          const snap = n.dataset.placeOnSurface;
          if (snap !== undefined) delete n.dataset.placeOnSurface;
          try { draggingFurniture = n; finishFurnitureDrag(); }
          finally { if (snap !== undefined) n.dataset.placeOnSurface = snap; if (draggingFurniture === n) draggingFurniture = null; }
        }
      }
    } catch {}

    let text = 'Pasted ' + plural(list.length, 'item') + (mode === 'add' ? ' (added to what was here)' : '') + '.';
    if (notOwned) text += ' Skipped ' + notOwned + ' not in your inventory.';
    if (full) text += ' Skipped ' + full + ' over the room limit.';
    if (keptFinish.length) text += ' Kept your own ' + keptFinish.join(' & ') + ' (copied one not owned).';
    if (list.length) text += '\n\nPasted:\n' + listItems(list);
    const skippedTypes = Object.entries(skipped).flatMap(([t, n]) => Array(n).fill(t));
    if (skippedTypes.length) text += '\n\nSkipped:\n' + listItems(skippedTypes);
    text += '\n\nPress SAVE to keep it, or Cancel to undo.';
    say2(text);
  }

  // ----- UI: Copy and Paste buttons in the Edit Pad bar, after "Clear furniture" -----
  const style = document.createElement('style');
  style.textContent = `
  #game #edit-room-tools #mprc-copy{border-left:1px solid #d3dfe6;border-radius:0}
  #game #edit-room-tools #mprc-paste:disabled{opacity:.45;cursor:default}
  @media(max-width:740px){
   #game #edit-room-tools{justify-content:space-between;gap:0;overflow:hidden}
   #game #edit-room-tools button{flex:1 1 auto;min-width:0;padding:2px 3px;font-size:11.5px}
  }
  @media(max-width:400px){
   #game #edit-room-tools button{padding:2px 2px;font-size:10.5px;letter-spacing:-.2px}
  }
  #mprc-toast{position:fixed;z-index:2147483600;width:236px;max-width:calc(100vw - 12px);overflow:hidden;
   color:#eee;background:rgba(24,25,27,.97);border:1px solid #505257;border-radius:10px;
   box-shadow:0 5px 20px rgba(0,0,0,.35);font:12px/1.4 -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;user-select:none}
  #mprc-toast *{box-sizing:border-box}
  #mprc-toast[hidden]{display:none}
  #mprc-head{display:flex;align-items:center;justify-content:space-between;height:32px;padding:0 9px;background:#242424;font-weight:700;overflow:hidden}
  #mprc-head>span{white-space:nowrap}
  #mprc-toast #mprc-x{all:unset;color:#fff;font-size:16px;line-height:1;cursor:pointer;padding:0 3px;flex-shrink:0}
  #mprc-body{padding:8px 10px;max-height:150px;overflow-y:auto;white-space:pre-wrap;-webkit-overflow-scrolling:touch}
  #mprc-toast.err #mprc-body{color:#ffb3b6}`;
  document.head.append(style);

  const copyBtn = document.createElement('button'); copyBtn.id = 'mprc-copy'; copyBtn.type = 'button'; copyBtn.textContent = 'Copy';
  const pasteBtn = document.createElement('button'); pasteBtn.id = 'mprc-paste'; pasteBtn.type = 'button'; pasteBtn.textContent = 'Paste';
  const toast = document.createElement('div'); toast.id = 'mprc-toast'; toast.hidden = true;
  document.body.append(toast);
  for (const ev of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'touchstart', 'touchend'])
    toast.addEventListener(ev, e => e.stopPropagation());
  const safe = fn => () => { try { fn(); } catch (e) { say2('Something went wrong: ' + e.message, true); } };
  copyBtn.onclick = safe(copyRoom);
  pasteBtn.onclick = safe(() => paste('replace'));

  function placeToast() {
    // Sit just above the Edit Pad bar, lined up with its left edge.
    const bar = document.getElementById('edit-bar')?.getBoundingClientRect();
    toast.style.left = Math.max(6, bar ? bar.left : 6) + 'px';
    toast.style.bottom = (bar && bar.height ? window.innerHeight - bar.top + 6 : 10) + 'px';
  }
  // Popup window: header (with the PrøxyLAB banner) + short scrolling body.
  toast.innerHTML = '<div id="mprc-head"><span>Room Copier</span><button id="mprc-x" type="button" title="Close">×</button></div><div id="mprc-body"></div>';
  const title = toast.querySelector('#mprc-head > span'), body = toast.querySelector('#mprc-body');
  toast.querySelector('#mprc-x').onclick = () => { toast.hidden = true; };

  const BANNER_TEXT = '🇺🇸 Made by PrøxyLAB';
  const bannerStyle = { display: 'inline-block', width: 'fit-content', maxWidth: '100%', padding: '4px 8.5px', color: '#FFFFFF',
    background: '#242424', border: '1px solid #555555', borderRadius: '6px', fontSize: '11px', lineHeight: '1', fontWeight: '700' };
  let bannerRun = 0;
  function showBanner() {
    const run = ++bannerRun;
    title.removeAttribute('style');
    title.style.transition = 'none'; title.style.opacity = '0'; title.style.transform = 'translateY(-2px)';
    title.textContent = BANNER_TEXT; Object.assign(title.style, bannerStyle);
    requestAnimationFrame(() => {
      if (run !== bannerRun) return;
      title.style.transition = 'opacity 250ms ease, transform 250ms ease'; title.style.opacity = '1'; title.style.transform = 'translateY(0)';
    });
    setTimeout(() => {
      if (run !== bannerRun) return;
      title.style.opacity = '0'; title.style.transform = 'translateY(-2px)';
      setTimeout(() => {
        if (run !== bannerRun) return;
        title.removeAttribute('style'); title.textContent = 'Room Copier';
        title.style.opacity = '0'; title.style.transition = 'opacity 250ms ease';
        requestAnimationFrame(() => { if (run === bannerRun) title.style.opacity = '1'; });
      }, 200);
    }, 1500);
  }

  function say2(text, err = false) {
    body.textContent = text; body.scrollTop = 0;
    toast.className = err ? 'err' : ''; toast.hidden = false;
    placeToast(); refresh();
    showBanner();
  }
  function refresh() {
    const data = loadCopy();
    pasteBtn.disabled = !data;
    pasteBtn.title = data ? 'Paste ' + plural(data.layout.items.length, 'item') : 'Copy a room first';
    copyBtn.title = 'Copy every item in this room';
  }
  function install() {
    const tools = document.getElementById('edit-room-tools');
    if (!tools) return false;
    if (!tools.contains(copyBtn)) tools.append(copyBtn, pasteBtn);
    refresh();
    return true;
  }
  if (!install()) { const t = setInterval(() => { if (install()) clearInterval(t); }, 1000); }
  // Hide the message when leaving Edit mode; refresh Paste when entering it.
  new MutationObserver(() => { if (document.body.classList.contains('room-editing')) { install(); } else toast.hidden = true; })
    .observe(document.body, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('resize', () => { if (!toast.hidden) placeToast(); });
  window.addEventListener('storage', e => { if (e.key === KEY) refresh(); });
})();
  }

  /* ======================================================================
   * WELCOME SCREEN – shown once per version (4.0, 5.0, 6.0, 6.1 …), after the
   * game has finished loading. Can be opened any time from the script menu.
   * ==================================================================== */
  function partWelcome() {
    // Shown only the very first time someone uses Hexed (in this browser).
    // Anyone who saw it under an earlier version (hexed_welcome_seen_<version>)
    // counts as having seen it.
    const SEEN_KEY = 'hexed_welcome_seen';
    const LOCK_SECONDS = 30;

    // Open it yourself any time: userscript manager menu > "Show Hexed welcome screen".
    try { GM_registerMenuCommand('Show Hexed welcome screen', () => showWelcome()); } catch (_) {}

    let seen = true;
    try {
      seen = Boolean(localStorage.getItem(SEEN_KEY)) ||
        Object.keys(localStorage).some((k) => k.indexOf('hexed_welcome_seen_') === 0);
      if (seen && !localStorage.getItem(SEEN_KEY)) localStorage.setItem(SEEN_KEY, new Date().toISOString());
    } catch (_) {}
    if (!seen) whenGameLoaded(() => showWelcome());

    // Wait until the player is in: the loading screen is gone and the sign-in /
    // welcome screens are not up. It must stay that way for a moment, so a
    // quick flash between loading steps does not count.
    function whenGameLoaded(done) {
      const shown = (sel) => {
        const n = document.querySelector(sel);
        return !!n && !n.hidden && getComputedStyle(n).display !== 'none' && n.getClientRects().length > 0;
      };
      let steady = 0;
      const t = setInterval(() => {
        const ready = document.querySelector('.mp-loading') &&
          !shown('.mp-loading') && !shown('.mp-welcome') && !shown('.mp-auth');
        steady = ready ? steady + 1 : 0;
        if (steady >= 3) { clearInterval(t); setTimeout(done, 600); }
      }, 500);
    }

  function showWelcome() {
    if (document.getElementById('hexed-welcome-host')) return;

    // Six cards, four short lines each, so they all look about the same.
    const FEATURES = [
      ['Full Custom UI', [
        'Charcoal, White or Glass look',
        '8 theme colors + color wheel',
        'Menu on the left or bottom',
        'Luv animations/notifications'
      ]],
      ['Performance', [
        'Opens from the lightning button',
        'Turn off Shadows and Shines',
        'Pause or hide room objects',
        'Live FPS and stutter counter'
      ]],
      ['Game Hub', [
        'Floating mini-games window',
        'Drag and resize it anywhere',
        'Snap it to half the screen',
        'Shrink it to a mini bar'
      ]],
      ['Room Copier', [
        'Copy every item in a room',
        'Paste it into another room',
        'Works right from Edit mode',
        'No rebuilding rooms by hand'
      ]],
      ['Chat UI', [
        'Red whisper UI',
        'Colored names for everyone',
        'Charcoal chat bubbles',
        'Animated typing dots'
      ]],
      ['Emojis', [
        'Emoji picker with search',
        'The full official emoji list',
        'Tabs for every category',
        'Your recent emojis up front'
      ]]
    ];

    const host = document.createElement('div');
    host.id = 'hexed-welcome-host';
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483647;';
    // Shadow DOM keeps the game's styles and the Night Shift theme off the popup.
    const root = host.attachShadow({ mode: 'open' });

    const list = FEATURES.map(([name, items]) =>
      '<section><h3>' + name + '</h3><ul>' +
      items.map(i => '<li>' + i.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</li>').join('') +
      '</ul></section>').join('');

    root.innerHTML = `
      <style>
        :host { all: initial; }
        * { box-sizing: border-box; }
        .backdrop {
          position: fixed; inset: 0; display: flex; align-items: center; justify-content: center;
          background: rgba(0,0,0,0.72); backdrop-filter: blur(3px);
          font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
          animation: fade 300ms ease both;
        }
        .win {
          position: relative; width: fit-content;
          /* Everything a bit bigger, same proportions. */
          zoom: 1.15; max-width: calc(95vw / 1.15); max-height: calc(94vh / 1.15);
          display: flex; flex-direction: column;
          background: #242424; color: #e8e8e8;
          border: 2px solid #000; border-radius: 16px;
          box-shadow: 0 0 0 1px #3a3a3a inset, 0 24px 70px rgba(0,0,0,0.65);
          animation: pop 450ms cubic-bezier(.2,1.4,.4,1) both;
          overflow: hidden;
        }
        .close {
          position: absolute; top: 12px; right: 12px; z-index: 2;
          min-width: 38px; height: 38px; padding: 0 10px; border-radius: 19px;
          border: 2px solid #000; background: #1a1a1a; color: #888;
          font: 600 14px/1 inherit; font-family: inherit;
          display: flex; align-items: center; justify-content: center;
          cursor: not-allowed; user-select: none;
        }
        .close.ready { color: #fff; background: #8B5CF6; cursor: pointer; font-size: 18px; }
        .howto { margin: 4px auto 0; font-size: 10.5px; line-height: 1.4; color: #FFFFFF; white-space: nowrap; text-shadow: 0 0 4px rgba(255, 255, 255, 0.28); }
        .surprise { margin: 10px 0 0; text-align: center; font-size: 11px; font-style: italic; color: #8a8a8a; letter-spacing: 0.02em; }
        .close.ready:hover { filter: brightness(1.12); }
        .top { padding: 18px 28px 12px; text-align: center; }
        /* The logo: the word "Hexed" fades in out of a blur, and voodoo dust
           keeps drifting up off it until the window is closed. */
        .logo { position: relative; height: 92px; margin: 0 auto;
          display: flex; align-items: center; justify-content: center; }
        .word { position: relative; margin: 0; z-index: 1;
          font-family: "Cinzel", "Trajan Pro", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
          font-size: 64px; font-weight: 700; line-height: 1; letter-spacing: 4px;
          background: linear-gradient(100deg, #b98cff 0%, #e9dcff 38%, #ffffff 50%, #e9dcff 62%, #9a6cf0 100%);
          background-size: 250% 100%; background-position: 100% 0;
          -webkit-background-clip: text; background-clip: text; color: transparent;
          filter: drop-shadow(0 0 18px rgba(139,92,246,.45));
          animation: conjure 1400ms cubic-bezier(.16,1,.3,1) both, sweep 1600ms 900ms ease-in-out both; }
        .dust { position: absolute; inset: 0; pointer-events: none; }
        .dust i { position: absolute; bottom: 30%; border-radius: 50%; opacity: 0;
          background: radial-gradient(circle, #fff 0%, var(--c) 45%, transparent 72%);
          box-shadow: 0 0 6px var(--c);
          animation: drift var(--t) var(--d) cubic-bezier(.25,.6,.35,1) infinite both; }
        .brought { margin: 2px 0 2px; font-size: 13px; letter-spacing: 3px; text-transform: uppercase; color: #9a9a9a;
          animation: rise 600ms 350ms ease both; }
        .brand { margin: 0; font-size: 34px; font-weight: 900; letter-spacing: 1px;
          background: linear-gradient(90deg, #F07818, #E07AA5, #8B5CF6, #6AA8E8, #F07818);
          background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent;
          animation: rise 600ms 500ms ease both, shimmer 4s linear infinite; }
        .once { margin: 2px 0 0; font-size: 13px; color: #a8a8a8; }
        .greet { margin: 10px 0 0; font-size: 18px; font-weight: 700; color: #fff; }
        .list { overflow-y: auto; padding: 4px 28px 8px; }
        /* Every card is the same size: equal columns, and every row as tall as the tallest card. */
        /* Fits its content: three equal columns, each as wide as the longest line. */
        .grid { display: grid; width: max-content; max-width: 100%; margin: 0 auto;
          grid-template-columns: repeat(3, 1fr); grid-auto-rows: 1fr; gap: 10px; }
        li { white-space: nowrap; }
        @media (max-width: 860px) { .grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 560px) { .grid { width: auto; grid-template-columns: minmax(0, 1fr); } li { white-space: normal; } }
        section { background: #1c1c1c; border: 1px solid #000; border-radius: 10px; padding: 10px 14px; }
        h3 { margin: 0 0 6px; font-size: 14px; color: #F07818; letter-spacing: .5px; }
        ul { margin: 0; padding-left: 18px; }
        li { font-size: 12.5px; line-height: 1.4; color: #d6d6d6; }
        .foot { padding: 10px 28px 14px; text-align: center; font-size: 13px; color: #9a9a9a; border-top: 1px solid #000; }
        .foot b { color: #fff; }
        .disclaimer { margin: 10px 0 0; font-size: 11px; line-height: 1.5; color: #7d8187; }
        .disclaimer span { display: block; }
        .bar { height: 4px; margin-top: 8px; border-radius: 2px; background: #1a1a1a; overflow: hidden; }
        .bar i { display: block; height: 100%; width: 100%; background: #F07818;
          transform-origin: left; animation: drain ${LOCK_SECONDS}s linear both; }
        @keyframes fade { from { opacity: 0 } }
        @keyframes pop { from { opacity: 0; transform: scale(.6) } }
        @keyframes rise { from { opacity: 0; transform: translateY(10px) scale(.9) } }
        @keyframes conjure { from { opacity: 0; letter-spacing: 22px; filter: blur(12px) drop-shadow(0 0 0 rgba(139,92,246,0)); } }
        @keyframes sweep { to { background-position: 0 0 } }
        @keyframes drift {
          0%   { opacity: 0; transform: translate(0, 0) scale(.4); }
          20%  { opacity: .95; }
          100% { opacity: 0; transform: translate(var(--x), var(--y)) scale(1); } }
        @keyframes shimmer { to { background-position: 200% center } }
        @keyframes drain { to { transform: scaleX(0) } }
        @media (prefers-reduced-motion: reduce) { * { animation-duration: 1ms !important; animation-iteration-count: 1 !important; } .bar i { animation-duration: ${LOCK_SECONDS}s !important; } }
      </style>
      <div class="backdrop">
        <div class="win" role="dialog" aria-modal="true" aria-labelledby="hx-greet">
          <button class="close" type="button" aria-disabled="true" aria-label="Close in ${LOCK_SECONDS} seconds">${LOCK_SECONDS}</button>
          <div class="top">
            <div class="logo"><div class="dust"></div><h2 class="word">Hexed</h2></div>
            <p class="brought">Brought to you by</p>
            <h1 class="brand">PrøxyLAB</h1>
            <p class="greet" id="hx-greet">Greetings...</p>
            <p class="howto">Hexed will automatically check for updates every day at 12:00 noon, in your local time zone...</p>
          </div>
          <div class="list"><div class="grid">${list}</div></div>
          <div class="foot"><span class="msg">You can close this in <b>${LOCK_SECONDS}</b> seconds</span>
            <div class="bar"><i></i></div>
            <p class="disclaimer"><span>Please use only as intended, responsibly and respectfully.</span></p></div>
        </div>
      </div>`;

    // Voodoo dust: motes keep rising off the word, each on its own timing.
    const dust = root.querySelector('.dust');
    const DUST_COLORS = ['#b98cff', '#8B5CF6', '#d9c6ff', '#7ee0b0', '#f5d48a'];
    for (let i = 0; i < 42; i++) {
      const m = document.createElement('i');
      const size = 2.5 + Math.random() * 4;
      m.style.cssText =
        'left:' + (14 + Math.random() * 72) + '%;' +
        'width:' + size + 'px;height:' + size + 'px;' +
        '--c:' + DUST_COLORS[i % DUST_COLORS.length] + ';' +
        '--x:' + ((Math.random() - 0.5) * 70).toFixed(1) + 'px;' +
        '--y:' + (-40 - Math.random() * 70).toFixed(1) + 'px;' +
        '--t:' + (1800 + Math.random() * 1600).toFixed(0) + 'ms;' +
        '--d:' + (200 + Math.random() * 2600).toFixed(0) + 'ms;';
      dust.appendChild(m);
    }

    const closeBtn = root.querySelector('.close');
    const msg = root.querySelector('.msg');
    let left = LOCK_SECONDS;
    let unlocked = false;

    // Until it unlocks, keep keys (Escape, game hotkeys) from reaching the page.
    const blockKeys = (e) => {
      if (!document.body.contains(host)) return;
      if (unlocked && (e.key === 'Escape') && e.type === 'keydown') { e.preventDefault(); close(); return; }
      e.stopPropagation();
      if (!unlocked || e.key !== 'Tab') e.preventDefault();
    };
    ['keydown', 'keyup', 'keypress'].forEach(t => window.addEventListener(t, blockKeys, true));

    function close() {
      try { localStorage.setItem(SEEN_KEY, new Date().toISOString()); } catch (_) {}
      ['keydown', 'keyup', 'keypress'].forEach(t => window.removeEventListener(t, blockKeys, true));
      host.remove();
    }

    const timer = setInterval(() => {
      left -= 1;
      if (left > 0) {
        closeBtn.textContent = String(left);
        closeBtn.setAttribute('aria-label', 'Close in ' + left + ' seconds');
        msg.innerHTML = 'You can close this in <b>' + left + '</b> second' + (left === 1 ? '' : 's');
        return;
      }
      clearInterval(timer);
      unlocked = true;
      closeBtn.removeAttribute('aria-disabled');
      closeBtn.classList.add('ready');
      closeBtn.textContent = '✕';
      closeBtn.setAttribute('aria-label', 'Close');
      msg.innerHTML = 'Enjoy! Press <b>✕</b> to close.';
      closeBtn.focus();
    }, 1000);

    closeBtn.addEventListener('click', () => { if (unlocked) close(); });
    // A little secret: a double-click on the X closes it even while it is
    // still counting down.
    closeBtn.addEventListener('dblclick', (e) => { e.preventDefault(); close(); });
    document.body.appendChild(host);
  }
  }

  /* =====================================================
   * LUV HEARTS – when someone gives you luv, hearts rain
   * down the screen for 4 seconds. It watches the Luv
   * counter in the top bar: any time it goes up, hearts.
   * ===================================================== */
  function partLuvHearts() {
    if (window.__hexedLuvHearts) return;
    window.__hexedLuvHearts = true;

    const RAIN_MS = 4000;                 // the whole shower lasts 4 seconds
    const REDS = ['#e0192f', '#ff2a3d', '#c8102e', '#ff3b3b', '#b3122a'];
    const PINK = '#ff7aa8';                // only the odd heart is pink
    const pickColor = () => (Math.random() < 0.08 ? PINK : REDS[Math.floor(Math.random() * REDS.length)]);
    let lastCard = null;
    let lastAmount = null;
    // Hearts are for luv someone gives you, not for a drink (a drink adds luv
    // too). The game shows "A little luv" for luv and "A drink for you" for a
    // drink at the same moment it raises the counter.
    let lastLuvNoticeAt = 0;
    let watchedStack = null;
    const stackWatcher = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType !== 1 || !node.matches || !node.matches('.mp-notification')) continue;
          const head = node.querySelector('header');
          if (/little luv/i.test((head && head.textContent) || '')) lastLuvNoticeAt = Date.now();
        }
      }
    });
    const watchStack = () => {
      const stack = document.querySelector('.mp-notifications');
      if (!stack || stack === watchedStack) return;
      watchedStack = stack;
      stackWatcher.disconnect();
      stackWatcher.observe(stack, { childList: true });
    };

    setInterval(() => {
      watchStack();
      const value = document.querySelector('#luv-hud .balance-value');
      if (!value || value.dataset.amount == null) return;
      const amount = Number(value.dataset.amount);
      if (!Number.isFinite(amount)) return;
      const card = value.closest('#luv-hud');
      // First reading (or a fresh counter after logging in) is only a baseline.
      if (card !== lastCard || lastAmount === null) { lastCard = card; lastAmount = amount; return; }
      if (amount > lastAmount && Date.now() - lastLuvNoticeAt < 3000) rain();
      lastAmount = amount;
    }, 400);

    function rain() {
      const old = document.getElementById('hexed-luv-rain');
      if (old) old.remove();
      const host = document.createElement('div');
      host.id = 'hexed-luv-rain';
      host.setAttribute('aria-hidden', 'true');
      // Layered inside the room: above the room and players, but behind the
      // chat bubbles / names layer and behind all of the UI.
      const scene = document.getElementById('room-angle-scene');
      if (scene) {
        // The game scales the room to fit the window; undo that scale so the
        // hearts stay round and cover exactly the screen.
        const r = scene.getBoundingClientRect();
        let sx = 1;
        let sy = 1;
        try {
          const m = new DOMMatrixReadOnly(getComputedStyle(scene).transform);
          sx = Math.hypot(m.a, m.b) || 1;
          sy = Math.hypot(m.c, m.d) || 1;
        } catch (_) {}
        host.style.cssText = 'position:absolute;pointer-events:none;overflow:hidden;z-index:1999999990;' +
          'transform-origin:0 0;transform:scale(' + (1 / sx) + ',' + (1 / sy) + ');' +
          'left:' + (-r.left / sx) + 'px;top:' + (-r.top / sy) + 'px;' +
          'width:' + window.innerWidth + 'px;height:' + window.innerHeight + 'px;';
      } else {
        host.style.cssText = 'position:fixed;inset:0;z-index:1;pointer-events:none;overflow:hidden;';
      }
      const root = host.attachShadow({ mode: 'open' });
      const style = document.createElement('style');
      style.textContent =
        ':host{all:initial}' +
        // Only transform and opacity animate (handled by the GPU, no layout or
        // repaint work), and no shadows or filters, so the game doesn't lag.
        'svg{position:absolute;top:-60px;will-change:transform,opacity;contain:strict;' +
        'animation:fall var(--t) var(--d) cubic-bezier(.35,.1,.6,1) both}' +
        '@keyframes fall{0%{opacity:0;transform:translate3d(0,0,0) rotate(var(--r0)) scale(.7)}' +
        '10%{opacity:1}85%{opacity:1}' +
        '100%{opacity:0;transform:translate3d(var(--x),' + (window.innerHeight + 90) + 'px,0) rotate(var(--r1)) scale(1)}}';
      root.appendChild(style);
      // Same number on screen at once as before, just for longer, so it stays smooth.
      const count = window.innerWidth < 700 ? 16 : 26;
      for (let i = 0; i < count; i++) {
        // Every 5th heart is a big one, so big hearts are there the whole time.
        const size = i % 5 === 0 ? 46 + Math.random() * 16 : 16 + Math.random() * 22;
        const delay = Math.random() * (RAIN_MS - 2350);     // keep starting until 1.65 s
        const dur = 1700 + Math.random() * 600;             // a gentler fall; all done by 4 s
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 32 29');
        svg.setAttribute('width', size.toFixed(0));
        svg.setAttribute('height', (size * 29 / 32).toFixed(0));
        svg.innerHTML = '<path fill="' + pickColor() + '" d="M16 29S0 19.3 0 9A8.6 8.6 0 0 1 16 4.6 8.6 8.6 0 0 1 32 9c0 10.3-16 20-16 20z"/>' +
          '<ellipse cx="8.5" cy="8" rx="3.2" ry="2.2" fill="#fff" fill-opacity=".45" transform="rotate(-30 8.5 8)"/>';
        svg.style.cssText =
          'left:' + (Math.random() * 100).toFixed(1) + '%;' +
          '--x:' + ((Math.random() - 0.5) * 120).toFixed(0) + 'px;' +
          '--r0:' + ((Math.random() - 0.5) * 50).toFixed(0) + 'deg;' +
          '--r1:' + ((Math.random() - 0.5) * 90).toFixed(0) + 'deg;' +
          '--t:' + dur.toFixed(0) + 'ms;--d:' + delay.toFixed(0) + 'ms;';
        root.appendChild(svg);
      }
      (scene || document.body || document.documentElement).appendChild(host);
      setTimeout(() => host.remove(), RAIN_MS);
    }
  }

/* ======================================================================
 * ACCESS – who uses Hexed, and revoking
 *
 * When ACCESS_URL is set (the Google Apps Script web app from
 * access/ACCESS-SETUP.md), every player's username is reported to the
 * owner's Google Sheet when the game loads, and players the owner revoked
 * can't use Hexed. Everyone else uses it as normal.
 * No names and no secrets are in this file: the list lives in the owner's
 * Sheet. Revoking is done from the separate Hexed Admin script, which only
 * works with the owner's admin key (kept in the Apps Script, never here).
 * With ACCESS_URL empty, Hexed runs for everyone and reports nothing.
 * ==================================================================== */
const ACCESS_URL = 'https://script.google.com/macros/s/AKfycbyYnA0qd47WnTfwOPAvSeroX6Blv7bZBwMkj-45dnu8z4s1MEZuANqZe1OKaoQl6Jcbog/exec';
let hexedStarted = false;
function startHexed() {
  if (hexedStarted || extraCopy) return;
  hexedStarted = true;
  runHere('Night Shift', partNightShift);
  const startPageParts = () => {
    runInPage('Performance', partPerformance);
    runInPage('Game Hub', partGameHub);
    runInPage('Room Copier', partRoomCopier);
    runInPage('Preview Guard', partPreviewGuard);
    runHere('Typing Dots', partTypingDots);
    runHere('Luv Hearts', partLuvHearts);
    runHere('Welcome', partWelcome);
    runHere('Cinema', partCinema);
    runInPage('Look Tags', partLookTags);
    runInPage('Shots', partShots);
    runInPage('Bong', partBong);
    runHere('Looks', partLooks);
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(startPageParts, 0), { once: true });
  } else {
    setTimeout(startPageParts, 0);
  }
}

function partAccess() {
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} },
    del: (k) => { try { localStorage.removeItem(k); } catch (_) {} }
  };
  // Ask the backend. The userscript manager's own request is tried first: it
  // isn't stopped by ad/tracker blockers or browser privacy settings the way a
  // page request to Google can be. Plain fetch is the fallback.
  // Step-by-step notes in the browser console (F12 > Console), so a player
  // who never shows up can be traced. Nothing is shown on screen.
  const log = (...a) => { try { console.info('[Hexed] Access:', ...a); } catch (_) {} };
  const why = (e) => (e && (e.message || e.error || e.statusText || (e.status != null && 'HTTP ' + e.status))) || String(e);
  const viaManager = (url) => new Promise((resolve, reject) => {
    GM_xmlhttpRequest({
      method: 'GET', url, timeout: 20000, anonymous: true,
      onload: (r) => {
        try { resolve(JSON.parse(r.responseText)); }
        catch (_) { reject(new Error('HTTP ' + r.status + ', not JSON: ' + String(r.responseText || '').slice(0, 80))); }
      },
      onerror: (e) => reject(new Error('manager error ' + why(e))),
      ontimeout: () => reject(new Error('manager timeout')),
      onabort: () => reject(new Error('manager aborted'))
    });
  });
  // Ask the backend. The userscript manager's own request first (ad/tracker
  // blockers don't stop it), then a plain fetch, then a fire-and-forget image
  // request, which still reaches the backend (and gets logged) when the
  // answer can't be read.
  const call = async (params) => {
    const url = ACCESS_URL + '?' + new URLSearchParams(params);
    const errs = [];
    if (typeof GM_xmlhttpRequest === 'function') {
      try { return await viaManager(url); } catch (e) { errs.push(why(e)); }
    } else errs.push('no GM_xmlhttpRequest');
    try {
      const res = await fetch(url, { credentials: 'omit', cache: 'no-store' });
      return await res.json();
    } catch (e) { errs.push('fetch: ' + why(e)); }
    try { new Image().src = url + '&beacon=1'; errs.push('sent beacon'); } catch (e) { errs.push('beacon: ' + why(e)); }
    throw new Error(errs.join(' | '));
  };
  const REVOKED_STORE = 'hexed_access_revoked';

  let card = null;
  const REVOKED_TEXT = 'Your privileges to Hexed have been revoked';
  // The revoked notice: centered, charcoal, red text, stays until closed.
  function showRevoked() {
    // Another copy is already showing it.
    if (!card && document.querySelector('[data-hexed-access-card]')) return;
    if (card) card.remove();
    if (!document.getElementById('hexed-revoked-style')) {
      const st = document.createElement('style');
      st.id = 'hexed-revoked-style';
      st.textContent = `
        .hxr-veil{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;
          background:radial-gradient(ellipse at center,rgba(20,4,6,.55),rgba(0,0,0,.72));
          -webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);animation:hxrFade .45s ease both;
          font-family:system-ui,-apple-system,"Segoe UI",Arial,sans-serif}
        .hxr-frame{position:relative;padding:1.5px;border-radius:18px;width:900px;max-width:calc(100vw - 32px);
          background:linear-gradient(120deg,#E5484D,#F07818,#E07AA5,#8B5CF6,#6AA8E8,#E5484D);background-size:300% 300%;
          box-shadow:0 0 0 1px #000,0 24px 70px rgba(0,0,0,.7),0 0 46px rgba(229,72,77,.28);
          animation:hxrPop .55s cubic-bezier(.2,1.3,.4,1) both,hxrFlow 6s linear infinite}
        .hxr-card{position:relative;overflow:hidden;border-radius:16.5px;padding:44px 60px 34px;text-align:center;
          background:radial-gradient(120% 90% at 50% 0%,#2f2a2b 0%,#232323 55%,#1c1c1c 100%)}
        .hxr-card::before{content:"";position:absolute;inset:0;pointer-events:none;
          background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.05) 50%,transparent 65%);
          background-size:250% 100%;animation:hxrGlint 5s ease-in-out 1s infinite}
        .hxr-icon{width:68px;height:68px;margin:0 auto 18px;border-radius:50%;display:flex;align-items:center;justify-content:center;
          background:radial-gradient(circle at 50% 40%,rgba(229,72,77,.22),rgba(229,72,77,.06) 70%);
          border:1px solid rgba(229,72,77,.45);animation:hxrPulse 2.4s ease-in-out infinite}
        .hxr-icon svg{width:33px;height:33px;filter:drop-shadow(0 0 6px rgba(229,72,77,.6))}
        .hxr-tag{font-size:12px;font-weight:800;letter-spacing:.34em;text-transform:uppercase;color:#E5484D;opacity:.75;margin-bottom:12px}
        .hxr-msg{display:grid;grid-template-columns:1fr auto 1fr;align-items:baseline;column-gap:.42ch;white-space:nowrap;font-size:min(27px,4vw);line-height:1.3;font-weight:800;color:#E5484D;letter-spacing:.01em;
          text-shadow:0 0 18px rgba(229,72,77,.35)}
        .hxr-side{white-space:nowrap}
        .hxr-line{width:150px;height:1px;margin:24px auto 18px;
          background:linear-gradient(90deg,transparent,#E5484D 30%,#8B5CF6 70%,transparent)}
        .hxr-sig{font-size:17px;font-weight:700;letter-spacing:.16em;color:#E5484D}
        .hxr-brand{font-weight:900;background:linear-gradient(90deg,#F07818,#E07AA5,#8B5CF6,#6AA8E8,#F07818);
          background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;
          -webkit-text-fill-color:transparent;animation:hxrShimmer 4s linear infinite;filter:drop-shadow(0 0 8px rgba(139,92,246,.35))}
        .hxr-x{position:absolute;top:12px;right:12px;width:28px;height:28px;padding:0;border:1px solid #000;border-radius:8px;
          background:#D9363E;color:#fff;font:18px/1 Arial,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;
          box-shadow:0 2px 8px rgba(0,0,0,.4);transition:transform .15s,filter .15s}
        .hxr-x:hover{transform:scale(1.08);filter:brightness(1.12)}
        .hxr-out{animation:hxrFade .25s ease reverse forwards}
        @keyframes hxrFade{from{opacity:0}}
        @keyframes hxrPop{from{opacity:0;transform:translateY(14px) scale(.9)}}
        @keyframes hxrFlow{to{background-position:300% 0}}
        @keyframes hxrGlint{0%,100%{background-position:150% 0}50%{background-position:-50% 0}}
        @keyframes hxrPulse{0%,100%{box-shadow:0 0 0 0 rgba(229,72,77,.35)}50%{box-shadow:0 0 0 10px rgba(229,72,77,0)}}
        @keyframes hxrShimmer{to{background-position:200% center}}
        @media (prefers-reduced-motion: reduce){.hxr-veil,.hxr-veil *,.hxr-veil *::before{animation:none!important}}`;
      (document.head || document.documentElement).appendChild(st);
    }
    card = document.createElement('div');
    card.className = 'hxr-veil';
    card.setAttribute('role', 'alertdialog');
    card.setAttribute('aria-label', 'Hexed access revoked');
    card.setAttribute('data-hexed-access-card', '');
    card.innerHTML = `<div class="hxr-frame"><div class="hxr-card">
        <button type="button" class="hxr-x" aria-label="Close">×</button>
        <div class="hxr-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#E5484D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="4.5" y="10.5" width="15" height="10" rx="2.2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 14.5v2.5"/></svg></div>
        <div class="hxr-tag">Access denied</div>
        <div class="hxr-msg"><span class="hxr-side" style="text-align:right">Your privileges to</span><span class="hxr-brand">Hexed</span><span class="hxr-side" style="text-align:left">have been revoked.</span></div>
        <div class="hxr-line"></div>
        <div class="hxr-sig">- <span class="hxr-brand">PrøxyLAB</span> -</div>
      </div></div>`;
    const mine = card;
    card.querySelector('.hxr-x').onclick = () => {
      mine.classList.add('hxr-out');
      setTimeout(() => mine.remove(), 250);
    };
    (document.body || document.documentElement).appendChild(card);
  }

  // ---- Who is playing --------------------------------------------------------
  const playerName = () => {
    const loggedIn = document.body && !document.body.classList.contains('mp-locked');
    if (!loggedIn) return '';
    const el = document.getElementById('hud-player-name');
    const name = el && el.textContent.trim();
    if (name && name !== 'Player') return name;
    // Backup: the level card's label, "Open profile for NAME, level …".
    const card = document.getElementById('player-hud-card');
    const m = card && /^Open profile for (.+?), level \d/.exec(card.getAttribute('aria-label') || '');
    return m ? m[1].trim() : '';
  };
  const accessStartedAt = performance.now();
  const whenPlayer = (fn) => {
    let tries = 0;
    const tick = async () => {
      tries++;
      const me = await fetchMe();
      const name = me.name || playerName();
      if (name) fn(name);
      else {
        if (tries === 1) log('waiting for login');
        if (tries % 15 === 0) {
          const el = document.getElementById('hud-player-name');
          log('still no name after', tries * 2, 's:', 'screen="' + (el ? el.textContent.trim() : 'none') + '"',
            'locked=' + (document.body && document.body.classList.contains('mp-locked')));
        }
        setTimeout(tick, 2000);
      }
    };
    tick();
  };

  // ---- Everyone: report, and stay off if revoked -------------------------------
  // Revoked before on this browser: stay off until the owner restores them.
  const isOwner = () => store.get('hexed_owner') === '1';
  if (isOwner()) store.del(REVOKED_STORE);
  // Revoked last time on this browser: Hexed stays off, but the message waits
  // for the Sheet's answer, so someone restored in the meantime never sees it.
  // Only if the Sheet can't be reached does the remembered answer show.
  const wasRevoked = store.get(REVOKED_STORE) === '1';
  let revokedNow = wasRevoked;
  let answered = false;
  let shownRevoked = false;
  const revealRevoked = () => { if (!shownRevoked) { shownRevoked = true; showRevoked(); } };
  // New players need an admin's approval first. Until this browser has been
  // told "approved", Hexed doesn't start at all, and nothing is shown: to a
  // new or denied player it simply looks like Hexed isn't working. Approved
  // before on this browser: it starts at once, as always.
  const APPROVED_STORE = 'hexed_access_ok';
  const approvedHere = () => isOwner() || store.get(APPROVED_STORE) === '1';
  let approvedNow = false;
  if (!wasRevoked && approvedHere()) { approvedNow = true; startHexed(); }
  // The game's own account ID, so a name change doesn't make a new player.
  // The game's own account (ID and name), so a name change doesn't make a new
  // player. The ID is only used when the account's name matches the name the
  // game shows on screen, so a wrong or shared ID can never merge two players.
  let account = null;
  const fetchMe = () => account ? Promise.resolve(account)
    : fetch('/api/me', { credentials: 'same-origin', cache: 'no-store' })
      .then((r) => r.json())
      .then((r) => {
        const u = (r && r.user) || {};
        const id = String(u.id || u._id || u.userId || '');
        const name = String(u.name || u.username || '').trim();
        if (!name) return { id: '', name: '' };
        const shown = playerName();
        if (!shown) {
          // The name on screen isn't readable (yet). After 10 s of that, the
          // account's own name is used (without the ID, which is only trusted
          // when both names agree).
          if (performance.now() - accessStartedAt < 10000) return { id: '', name: '' };
          account = { id: '', name };
          log('account', name, '(screen name not readable; using account name)');
          return account;
        }
        const same = shown.toLowerCase() === name.toLowerCase();
        account = { id: same ? id : '', name: same ? name : shown };
        log('account', account.name, account.id ? '(id ' + account.id + ')' : '(no id: account and screen names differ)');
        return account;
      })
      .catch((e) => { log('account lookup failed:', why(e)); return { id: '', name: playerName() }; });
  const check = (name) => fetchMe().then((me) => {
    log('checking in as', me.name || name);
    if (revokedNow && !answered) setTimeout(() => { if (revokedNow && !answered) revealRevoked(); }, 12000);
    return call({ action: 'check', user: me.name || name, id: me.id, v: RUNNING_VERSION });
  }).then((r) => {
    log('answer', JSON.stringify(r));
    const status = r && r.status;
    if (status === 'revoked') {
      answered = true;
      store.set(REVOKED_STORE, '1');
      if (!revokedNow) {
        revokedNow = true;
        revealRevoked();
        // Hexed is already running in this tab: reload so it turns off now.
        setTimeout(() => location.reload(), 4000);
      } else revealRevoked();
    } else if (status === 'approved') {
      answered = true;
      store.del(REVOKED_STORE);
      store.set(APPROVED_STORE, '1');
      if (revokedNow) { revokedNow = false; if (card) card.remove(); }
      if (!approvedNow) { approvedNow = true; log('approved: starting'); startHexed(); }
    } else if (status === 'pending' || status === 'denied') {
      // Waiting for an admin, or turned down: stay off, quietly.
      answered = true;
      // New here: tell the admins right away (a bare timestamp, no name; their
      // Hexed Admin then fetches the list). Once per browser.
      if (status === 'pending' && store.get('hexed_access_pinged') !== '1' && typeof CINEMA_DB === 'string' && CINEMA_DB) {
        store.set('hexed_access_pinged', '1');
        const url = CINEMA_DB.replace(/\/+$/, '') + '/cinema_clock/hexednew.json';
        const body = JSON.stringify({ '.sv': 'timestamp' });
        try {
          if (typeof GM_xmlhttpRequest === 'function') GM_xmlhttpRequest({ method: 'PUT', url, data: body, anonymous: true, timeout: 15000, headers: { 'Content-Type': 'application/json' } });
          else fetch(url, { method: 'PUT', body, credentials: 'omit' }).catch(() => {});
        } catch (_) {}
      }
      store.del(REVOKED_STORE);
      const had = store.get(APPROVED_STORE) === '1';
      store.del(APPROVED_STORE);
      if (approvedNow && had) { log(status + ': turning off'); setTimeout(() => location.reload(), 1500); }
    }
  }).catch((e) => {
    log('check-in failed:', why(e));
    // Can't reach the Sheet: keep whatever applied before.
    if (revokedNow && !answered) revealRevoked();
  });
  log('started', isOwner() ? '(owner browser: no check-ins)' : '', extraCopy ? '(extra copy)' : '');
  if (!isOwner()) whenPlayer((name) => {
    const loop = () => {
      if (isOwner()) return;              // the owner's own account never pings
      // Waiting for approval: asked again every minute, so Hexed switches on
      // within a minute of an admin approving. Approved: every 5 minutes.
      check(playerName() || name).finally(() => setTimeout(loop, approvedNow ? 5 * 60 * 1000 : 60 * 1000));
    };
    loop();
  });

}

/* ==========================================================================
 * PREVIEW GUARD – saved-room pictures always show the plain room
 * The game photographs the room (html2canvas) when a pad is saved. That copy
 * must not include anything Hexed adds (the Cinema TV) or hides (Performance:
 * Remove objects / Shines / Shadows). Every capture gets a clean copy; the
 * player's own screen is not touched.
 * ========================================================================== */
// ==========================================================================
// Looks: click your own avatar to pick Zombie (or
// Normal). Every other Hexed player sees it on your avatar.
// Firebase: fx/<player>: { look, name }   (there while a look is on)
// ==========================================================================
const LOOKS = { zombie: 'Zombie' };
// In the page: put each avatar's look on it (the game keeps each avatar's
// player on the element itself), and size the 😈 to the head.
// ==========================================================================
// Shots: wearing the gun, click a player and choose "Assassinate". Everyone
// with Hexed in the pad sees the shot and the victim keel over for 3 seconds.
// (This part runs in the page: the game's menu and avatars live there. The
// Cinema part sends the shot to the others.)
// ==========================================================================
function partShots() {
  const armed = () => { try { return localStorage.getItem('hexed_gun') === '1'; } catch (_) { return false; } };
  const myName = () => { const el = document.getElementById('hud-player-name'); const n = el && el.textContent.trim(); return n && n !== 'Player' ? n : ''; };
  const DOWN_MS = 3400;
  let downUntil = 0;
  let ammo = { left: 100, max: 100 };
  document.addEventListener('hexed-ammo', (e) => {
    try { ammo = JSON.parse(e.detail) || ammo; } catch (_) {}
    document.querySelectorAll('.hx-assassinate').forEach(label);
  });
  const label = (b) => {
    const out = ammo.left <= 0;
    b.textContent = out ? 'Out of ammo · resets 6 PM CT' : `Assassinate (${ammo.left} left)`;
    b.disabled = out;
  };
  const css = document.createElement('style');
  // The fall only rotates (cheap: the graphics card does it); the hit flash
  // and blood are drawn on one canvas.
  css.textContent = `
    .hx-down { animation: hxDown ${DOWN_MS}ms cubic-bezier(.3,1.25,.5,1) both !important; transform-origin: 50% 96% !important; }
    @keyframes hxDown { 0% { rotate: 0deg; } 13% { rotate: var(--hx-fall, -86deg); } 84% { rotate: var(--hx-fall, -86deg); } 100% { rotate: 0deg; } }
    .mp-context button.hx-assassinate { font-weight: 800; }
    @media (prefers-reduced-motion: reduce) { .hx-down { animation-duration: 1ms !important; } }`;
  (document.head || document.documentElement).appendChild(css);

  // "Assassinate" in the game's player menu (only while wearing the gun).
  const addButton = (menu) => {
    if (!armed() || menu.querySelector('.hx-assassinate')) return;
    const name = (menu.getAttribute('aria-label') || '').trim();
    if (!name || name.toLowerCase() === myName().toLowerCase()) return;     // (never yourself)
    const opened = performance.now();
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'mp-danger hx-assassinate';
    label(b);
    document.dispatchEvent(new CustomEvent('hexed-ammo-ask'));
    // Only a real click of your own, made on purpose: not the click that
    // opened the menu landing on it, and not a key press.
    let pressed = false;
    b.addEventListener('pointerdown', (e) => { pressed = e.isTrusted && performance.now() - opened > 350; });
    b.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      const ok = pressed && e.isTrusted && e.detail > 0;
      pressed = false;
      if (!ok) return;
      if (Date.now() < downUntil || ammo.left <= 0) return;   // down, or out of ammo
      // The player the menu is for now (the game can reuse one menu).
      const to = (menu.getAttribute('aria-label') || '').trim();
      if (!to || to !== name || to.toLowerCase() === myName().toLowerCase()) return;
      document.dispatchEvent(new CustomEvent('hexed-shoot', { detail: JSON.stringify({ to }) }));
      const x = menu.querySelector('.mp-close');
      if (x) x.click();
      if (menu.isConnected) menu.remove();
    });
    const buttons = [...menu.querySelectorAll(':scope > button')];
    const whisper = buttons.find((x) => x.textContent.trim() === 'Whisper');
    const firstDanger = buttons.find((x) => x.classList.contains('mp-danger'));
    if (whisper) whisper.after(b); else if (firstDanger) firstDanger.before(b); else menu.append(b);
  };
  new MutationObserver((recs) => {
    for (const r of recs) for (const n of r.addedNodes) {
      if (n.nodeType !== 1) continue;
      if (n.matches('.mp-context[data-player]')) addButton(n);
      else if (n.querySelector && n.firstElementChild) n.querySelectorAll('.mp-context[data-player]').forEach(addButton);
    }
  }).observe(document.body, { childList: true, subtree: true });

  // A player's avatar on screen, by name.
  const avatar = (name) => {
    const n = String(name || '').trim().toLowerCase();
    if (!n) return null;
    if (n === myName().toLowerCase()) return document.getElementById('player-visual');
    const el = [...document.querySelectorAll('#furniture-layer .mp-remote')]
      .find((r) => String((r._playerData || {}).name || '').trim().toLowerCase() === n);
    return el ? (el._visual || el.querySelector('[data-mp-part="player-visual"]')) : null;
  };
  const centre = (v, fy) => { const r = v.getBoundingClientRect(); return r.width ? [r.left + r.width / 2, r.top + r.height * fy] : null; };

  // The bang: made once, then replayed (at most 3 at the same moment).
  let audio = null, bangBuf = null, bangs = [];
  const bang = () => {
    try {
      const now = performance.now();
      bangs = bangs.filter((t) => now - t < 250);
      if (bangs.length >= 3) return;
      bangs.push(now);
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      if (!bangBuf) {
        const len = Math.floor(audio.sampleRate * 0.28);
        bangBuf = audio.createBuffer(1, len, audio.sampleRate);
        const d = bangBuf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      }
      const src = audio.createBufferSource(), lp = audio.createBiquadFilter(), g = audio.createGain();
      lp.type = 'lowpass'; lp.frequency.value = 1800; g.gain.value = 0.22;
      src.buffer = bangBuf; src.connect(lp); lp.connect(g); g.connect(audio.destination); src.start();
    } catch (_) {}
  };

  // One canvas over the page for every shot's flash, tracer, impact and blood
  // spray. Drawing on it doesn't change the page, so nothing else (themes,
  // other scripts) reacts to a shot; it only animates while something shows.
  let fx = null, g2 = null, raf = 0, items = [];
  const canvas = () => {
    if (!fx) {
      fx = document.createElement('canvas');
      fx.setAttribute('data-html2canvas-ignore', 'true');
      fx.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483646;';
      g2 = fx.getContext('2d');
    }
    if (!fx.isConnected) (document.body || document.documentElement).appendChild(fx);
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = Math.round(innerWidth * dpr), h = Math.round(innerHeight * dpr);
    if (fx.width !== w || fx.height !== h) { fx.width = w; fx.height = h; }
    g2.setTransform(dpr, 0, 0, dpr, 0, 0);
    return g2;
  };
  const frame = (t) => {
    raf = 0;
    const g = canvas();
    g.clearRect(0, 0, innerWidth, innerHeight);
    items = items.filter((it) => t - it.t0 < it.life);
    for (const it of items) {
      const k = (t - it.t0) / it.life;
      if (it.kind === 'tracer') {
        g.globalAlpha = 1 - k; g.strokeStyle = '#fff3b0'; g.lineWidth = 2.5; g.lineCap = 'round';
        g.beginPath(); g.moveTo(it.a[0], it.a[1]); g.lineTo(it.b[0], it.b[1]); g.stroke();
        if (k < 0.5) { g.globalAlpha = 1 - k * 2; g.fillStyle = '#ffe27a'; g.beginPath(); g.arc(it.a[0], it.a[1], 9, 0, 7); g.fill(); }
      } else if (it.kind === 'hit') {
        g.globalAlpha = 1 - k; g.strokeStyle = '#ff3030'; g.lineWidth = 3;
        g.beginPath(); g.arc(it.x, it.y, 4 + 22 * k, 0, 7); g.stroke();
        if (k < 0.35) { g.globalAlpha = 0.45 * (1 - k / 0.35); g.fillStyle = '#ff1a1a'; g.beginPath(); g.arc(it.x, it.y, 26, 0, 7); g.fill(); }
      } else if (it.kind === 'drop') {
        const s = (t - it.t0) / 1000;
        g.globalAlpha = Math.min(1, 2 * (1 - k)); g.fillStyle = it.c;
        g.beginPath(); g.arc(it.x + it.vx * s, it.y + it.vy * s + 260 * s * s, it.r, 0, 7); g.fill();
      }
    }
    g.globalAlpha = 1;
    if (items.length) raf = requestAnimationFrame(frame);
    else g.clearRect(0, 0, innerWidth, innerHeight);
  };
  const play = () => { if (!raf) raf = requestAnimationFrame(frame); };
  // Lots of shots at once: the extras get fewer drops.
  let recent = [];
  const spray = (from, to) => {
    const now = performance.now();
    recent = recent.filter((t) => now - t < 600);
    recent.push(now);
    const drops = recent.length > 3 ? 4 : 12;
    if (items.length > 220) return;
    const away = from && from[0] > to[0] ? -1 : 1;
    for (let i = 0; i < drops; i++) {
      items.push({ kind: 'drop', t0: now, life: 650 + Math.random() * 250, x: to[0], y: to[1], r: 1.6 + Math.random() * 3,
        vx: away * (40 + Math.random() * 120), vy: -(30 + Math.random() * 110), c: i % 3 ? '#b3001b' : '#7a0010' });
    }
  };
  // The blood pool on the floor, just behind the avatar. It lies in a layer of
  // its own between the floor and the game's items (so it never covers a rug,
  // furniture or anyone), cut to the pad's floor picture (so it never goes past
  // the edge). One of 5 puddle shapes, picked at random each shot.
  const PUDDLES = [
    ['M171.6 29.8 Q199.4 38.8 182.1 46.4 Q164.8 54.1 132.3 59.5 Q99.7 64.9 74.4 67.9 Q49.1 70.9 42.0 62.6 Q34.9 54.4 28.5 44.2 Q22.1 34.0 39.8 22.5 Q57.4 11.0 85.6 12.5 Q113.9 14.0 128.9 17.4 Q143.8 20.9 171.6 29.8Z', [[27.6, 68.3, 2.7]]],
    ['M173.7 29.0 Q192.1 36.5 174.8 48.0 Q157.6 59.5 120.2 64.1 Q82.7 68.8 53.7 61.6 Q24.7 54.4 25.6 43.2 Q26.4 32.1 47.8 20.5 Q69.1 8.8 112.2 15.2 Q155.4 21.5 173.7 29.0Z', [[192.1, 58.5, 4.5], [142.3, 5.1, 3.4], [-7.2, 40.8, 2.7]]],
    ['M177.0 29.3 Q196.7 44.7 172.6 55.6 Q148.5 66.5 120.3 69.4 Q92.1 72.4 62.2 60.8 Q32.4 49.1 28.3 38.4 Q24.2 27.7 46.6 19.7 Q69.0 11.7 113.2 12.8 Q157.4 13.9 177.0 29.3Z', [[166.1, 11.3, 3.5], [31.6, 71.7, 4.9]]],
    ['M157.5 31.0 Q166.9 40.3 163.6 50.0 Q160.3 59.7 122.9 65.0 Q85.4 70.3 67.6 62.9 Q49.8 55.6 32.5 45.4 Q15.2 35.2 34.9 27.7 Q54.6 20.2 75.8 16.5 Q97.1 12.9 122.6 17.2 Q148.1 21.6 157.5 31.0Z', [[191.0, 55.5, 2.9]]],
    ['M167.0 31.2 Q179.8 41.6 164.8 49.4 Q149.8 57.1 137.7 62.7 Q125.5 68.3 87.1 65.3 Q48.7 62.3 27.9 59.1 Q7.2 55.8 17.4 41.4 Q27.6 26.9 49.4 22.1 Q71.2 17.3 87.6 15.5 Q104.0 13.6 129.1 17.2 Q154.2 20.8 167.0 31.2Z', [[105.2, 1.9, 4.1]]]
  ];
  const puddleUrls = PUDDLES.map(([d, drops]) => 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 220 100" width="220" height="100" preserveAspectRatio="none">' +
    '<defs><radialGradient id="b" cx="46%" cy="42%" r="62%"><stop offset="0" stop-color="#a3001a"/><stop offset=".62" stop-color="#7d0012"/><stop offset="1" stop-color="#5c000c"/></radialGradient></defs>' +
    `<path d="${d}" fill="url(#b)"/>` + drops.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.55}" fill="#6e0010"/>`).join('') +
    '<ellipse cx="78" cy="30" rx="26" ry="5" fill="#ff6a7a" opacity=".18"/></svg>'));
  // The blood goes in the game's own room layer, at the game's floor-covering
  // depth: over rugs and dance floors (and their shadows), under every other
  // item and every avatar. Cut to the pad's floor picture, so it never shows
  // past the pad's edge.
  const BLOOD_Z = '993280001';   // the game's floor coverings + half a step (above their shadows)
  const bloodLayer = () => {
    const room = document.getElementById('furniture-layer'), floor = document.getElementById('floor');
    if (!room) return null;
    let el = document.getElementById('hx-blood-layer');
    if (!el) {
      el = document.createElement('div');
      el.id = 'hx-blood-layer';
      el.setAttribute('data-html2canvas-ignore', 'true');
      el.style.cssText = `position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:${BLOOD_Z};overflow:hidden;` +
        '-webkit-mask-size:contain;mask-size:contain;-webkit-mask-position:center;mask-position:center;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;';
    }
    if (el.parentElement !== room) room.insertBefore(el, room.firstChild);
    const m = floor && (floor.currentSrc || floor.src);
    if (m && el._mask !== m) { el._mask = m; el.style.webkitMaskImage = el.style.maskImage = `url("${m}")`; }
    return el;
  };
  // Where the avatar stands, in room-layer pixels: its feet (the game's own
  // spot for it, not its picture on screen, which may be mid-fall).
  const feetOf = (v) => {
    const root = v.closest('#player, .mp-remote') || v;
    const w = v.offsetWidth || root.offsetWidth, h = v.offsetHeight || root.offsetHeight;
    if (typeof root._roomLeft === 'number' && typeof root._roomTop === 'number') return [root._roomLeft + w / 2, root._roomTop + h, h];
    const room = document.getElementById('furniture-layer');
    const lr = room.getBoundingClientRect(), rr = root.getBoundingClientRect(), k = lr.width / (room.offsetWidth || lr.width || 1) || 1;
    return [(rr.left + rr.width / 2 - lr.left) / k, (rr.bottom - lr.top) / k, rr.height / k || h];
  };
  const pool = (target, away) => {
    if (!target || !target.isConnected) return;
    const layerEl = bloodLayer();
    if (!layerEl) return;
    const [x, feet, th] = feetOf(target);
    if (!isFinite(x) || !isFinite(feet) || !th) return;
    let el = target._hxPool;
    if (!el) {
      el = target._hxPool = document.createElement('img');
      el.alt = ''; el.draggable = false;
    }
    el.src = puddleUrls[Math.floor(Math.random() * puddleUrls.length)];
    // Under the body as it lies: from the feet out to where the head lands.
    const w = th * 0.95, h = w * 0.42, cx = x + away * th * 0.42;
    const turn = `rotate(${(Math.random() * 16 - 8).toFixed(1)}deg)`;
    el.style.cssText = `position:absolute;left:${cx - w / 2}px;top:${feet - h * 0.55}px;width:${w}px;height:${h}px;opacity:.92;pointer-events:none;transform-origin:50% 50%;transform:scale(.08) ${turn};`;
    if (el.parentElement !== layerEl) layerEl.appendChild(el);
    el.getAnimations().forEach((a) => a.cancel());
    el.animate([{ transform: 'scale(.08) ' + turn }, { transform: 'scale(1) ' + turn }], { duration: 1200, delay: 380, easing: 'ease-out', fill: 'forwards' });
    el.animate([{ opacity: 0.92 }, { opacity: 0 }], { duration: 500, delay: DOWN_MS - 450, fill: 'forwards' });
    clearTimeout(el._hxGone);
    el._hxGone = setTimeout(() => el.remove(), DOWN_MS + 150);
  };

  document.addEventListener('hexed-shot-show', (e) => {
    let d = null; try { d = JSON.parse(e.detail); } catch (_) {}
    if (!d) return;
    const shooter = avatar(d.by), target = avatar(d.to);
    // Only a shot from someone in this pad with you, at someone else.
    if (!shooter || String(d.by).trim().toLowerCase() === String(d.to).trim().toLowerCase()) return;
    document.dispatchEvent(new CustomEvent('hexed-shot-toast', { detail: e.detail }));
    const from = shooter && centre(shooter, 0.5), to = target && centre(target, 0.42);
    bang();
    if (to) {
      const now = performance.now();
      if (from) items.push({ kind: 'tracer', t0: now, life: 300, a: from, b: to });
      items.push({ kind: 'hit', t0: now, life: 400, x: to[0], y: to[1] });
      spray(from, to);
      play();
    }
    if (target) {
      const away = from && to && from[0] > to[0] ? -1 : 1;    // falls away from the shooter
      target.style.setProperty('--hx-fall', away < 0 ? '-86deg' : '86deg');
      target.classList.remove('hx-down');
      requestAnimationFrame(() => target.classList.add('hx-down'));
      clearTimeout(target._hxDownTimer);
      target._hxDownTimer = setTimeout(() => target.classList.remove('hx-down'), DOWN_MS + 80);
      pool(target, away);
    }
    if (String(d.to).toLowerCase() === myName().toLowerCase()) {
      downUntil = Date.now() + DOWN_MS;
      // Shot: you stop where you are, and can't walk (or sit) until you're back up.
      try { if (typeof stopPlayer === 'function') stopPlayer(); } catch (_) {}
    }
  });
  // While you're down: clicks and taps on the room don't move you (menus,
  // chat and buttons still work).
  const stillDown = (e) => {
    if (Date.now() >= downUntil || !e.isTrusted) return;
    const t = e.target;
    if (!t || !t.closest || !t.closest('#room-angle-scene, #game')) return;
    if (t.closest('button, input, textarea, select, a, [contenteditable="true"], .mp-dialog, .mp-context, .mp-chat, dialog')) return;
    e.preventDefault(); e.stopImmediatePropagation();
  };
  ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'touchstart', 'touchend', 'dblclick'].forEach((k) => addEventListener(k, stillDown, { capture: true, passive: false }));
}
// ==========================================================================
// Bong: the pad owner places it anywhere in the pad (it stays there, even with
// everyone logged out). Click it: you walk over and pick it up. Your avatar menu
// then has Hit (bubbles, then a cloud of smoke everyone with Hexed sees) and
// Put down (it stays where you put it). The Cinema part keeps it in Firebase.
// ==========================================================================
function partBong() {
  // (the same resting-place answer as hexedRectFix, in the page's world)
  (() => {
    const P = Element.prototype, orig = P.getBoundingClientRect;
    if (!orig || orig.__hexedRest) return;
    // The high moves every floating part by the same screen motion
    // (data-hx-f: middle x, y, shift x, y, turn, size); undo it on the box.
    const atRest = function () {
      const r = orig.call(this), F = document.documentElement.getAttribute('data-hx-f');
      if (!F || !this.closest || !this.closest('[data-hx-float]')) return r;
      const [cx, cy, tx, ty, deg, sc] = F.split(',').map(Number), a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
      const X = (r.left + r.right) / 2 - cx - tx, Y = (r.top + r.bottom) / 2 - cy - ty;
      const px = cx + (c * X + s * Y) / sc, py = cy + (-s * X + c * Y) / sc;
      const ac = Math.abs(c), as = Math.abs(s), dd = sc * (ac * ac - as * as) || 1;
      const w = Math.max(0, (r.width * ac - r.height * as) / dd), h = Math.max(0, (r.height * ac - r.width * as) / dd);
      return new DOMRect(px - w / 2, py - h / 2, w, h);
    };
    atRest.__hexedRest = true;
    P.getBoundingClientRect = atRest;
  })();
  const myName = () => { const el = document.getElementById('hud-player-name'); const n = el && el.textContent.trim(); return n && n !== 'Player' ? n : ''; };
  const same = (a, b) => String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase() && String(a || '').trim() !== '';
  let state = { bongs: [], pad: false, mine: false };

  // Two original drawings, 48 x 112 units, purple glass: 0 = beaker (short
  // cone base), 1 = straight tube (round foot). Both: a plain neck, and
  // a downstem from the triangle bowl into the water feeding a tree perc.
  // The bong's number (c) is its design; any other old number is the beaker.
  const DESIGNS = ["<defs><linearGradient id=\"hxb0G\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#3a0f7a\"/><stop offset=\".45\" stop-color=\"#4f1ca6\"/><stop offset=\".75\" stop-color=\"#6a34d0\"/><stop offset=\"1\" stop-color=\"#8a62ea\"/></linearGradient><linearGradient id=\"hxb0S\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#000\" stop-opacity=\".32\"/><stop offset=\".3\" stop-color=\"#000\" stop-opacity=\"0\"/><stop offset=\".62\" stop-color=\"#fff\" stop-opacity=\".16\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".38\"/></linearGradient><linearGradient id=\"hxb0Mt\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e2e4e8\"/><stop offset=\"1\" stop-color=\"#7c8088\"/></linearGradient><linearGradient id=\"hxb0W\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd8ff\" stop-opacity=\".55\"/><stop offset=\"1\" stop-color=\"#3b8fd0\" stop-opacity=\".7\"/></linearGradient><linearGradient id=\"hxb0Si\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#4f1ca6\"/><stop offset=\".5\" stop-color=\"#8a62ea\"/><stop offset=\"1\" stop-color=\"#3a0f7a\"/></linearGradient></defs><path d=\"M17.5 5 L17.5 80 L8 102 Q7 109 14 109 L34 109 Q41 109 40 102 L30.5 80 L30.5 5 Z\" fill=\"url(#hxb0G)\"/><clipPath id=\"hxb0k1\"><path d=\"M17.5 5 L17.5 80 L8 102 Q7 109 14 109 L34 109 Q41 109 40 102 L30.5 80 L30.5 5 Z\"/></clipPath><path d=\"M0 81 L48 81 L48 112 L0 112 Z\" fill=\"url(#hxb0W)\" clip-path=\"url(#hxb0k1)\"/><path d=\"M17.5 5 L17.5 80 L8 102 Q7 109 14 109 L34 109 Q41 109 40 102 L30.5 80 L30.5 5 Z\" fill=\"url(#hxb0S)\" stroke=\"#22074a\" stroke-opacity=\".6\" stroke-width=\".8\"/><path d=\"M36 95 L24 101\" stroke=\"#c9b8ff\" stroke-opacity=\".55\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><rect x=\"23\" y=\"70\" width=\"2\" height=\"31\" fill=\"#c9b8ff\" fill-opacity=\".55\"/><rect x=\"18.5\" y=\"68.8\" width=\"11.0\" height=\"2.4\" rx=\"1.2\" fill=\"#c9b8ff\" fill-opacity=\".7\"/><rect x=\"18.7\" y=\"70\" width=\"1.6\" height=\"22\" rx=\".8\" fill=\"#c9b8ff\" fill-opacity=\".55\"/><rect x=\"18.7\" y=\"89.8\" width=\"1.6\" height=\".7\" fill=\"#1d0533\" fill-opacity=\".6\"/><circle cx=\"20.9\" cy=\"88\" r=\".9\" fill=\"#fff\" fill-opacity=\".6\"/><circle cx=\"18.3\" cy=\"84\" r=\".6\" fill=\"#fff\" fill-opacity=\".5\"/><rect x=\"21.0\" y=\"70\" width=\"1.6\" height=\"22\" rx=\".8\" fill=\"#c9b8ff\" fill-opacity=\".55\"/><rect x=\"21.0\" y=\"89.8\" width=\"1.6\" height=\".7\" fill=\"#1d0533\" fill-opacity=\".6\"/><circle cx=\"23.2\" cy=\"88\" r=\".9\" fill=\"#fff\" fill-opacity=\".6\"/><circle cx=\"20.6\" cy=\"84\" r=\".6\" fill=\"#fff\" fill-opacity=\".5\"/><rect x=\"25.4\" y=\"70\" width=\"1.6\" height=\"22\" rx=\".8\" fill=\"#c9b8ff\" fill-opacity=\".55\"/><rect x=\"25.4\" y=\"89.8\" width=\"1.6\" height=\".7\" fill=\"#1d0533\" fill-opacity=\".6\"/><circle cx=\"27.599999999999998\" cy=\"88\" r=\".9\" fill=\"#fff\" fill-opacity=\".6\"/><circle cx=\"25.0\" cy=\"84\" r=\".6\" fill=\"#fff\" fill-opacity=\".5\"/><rect x=\"27.7\" y=\"70\" width=\"1.6\" height=\"22\" rx=\".8\" fill=\"#c9b8ff\" fill-opacity=\".55\"/><rect x=\"27.7\" y=\"89.8\" width=\"1.6\" height=\".7\" fill=\"#1d0533\" fill-opacity=\".6\"/><circle cx=\"29.9\" cy=\"88\" r=\".9\" fill=\"#fff\" fill-opacity=\".6\"/><circle cx=\"27.3\" cy=\"84\" r=\".6\" fill=\"#fff\" fill-opacity=\".5\"/><path d=\"M36.5 95 L42.5 86\" stroke=\"#22074a\" stroke-width=\"4.6\" stroke-linecap=\"round\"/><path d=\"M36.5 95 L42.5 86\" stroke=\"#6a34d0\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M36.5 95 L42.5 86\" stroke=\"#fff\" stroke-opacity=\".35\" stroke-width=\".9\" stroke-linecap=\"round\" transform=\"translate(-.6 -.6)\"/><g transform=\"translate(36.5 95) rotate(-56.309932474020215)\"><rect x=\"-.5\" y=\"-3.1\" width=\"3.2\" height=\"6.2\" rx=\".8\" fill=\"#4f1ca6\" stroke=\"#22074a\" stroke-width=\".6\"/></g><g transform=\"translate(42.5 86) rotate(33.7)\"><path d=\"M-6 -7 L6 -7 L1.4 .4 L-1.4 .4 Z\" fill=\"url(#hxb0G)\" stroke=\"#22074a\" stroke-width=\".7\" stroke-linejoin=\"round\"/><path d=\"M-6 -7 L6 -7 L1.4 .4 L-1.4 .4 Z\" fill=\"url(#hxb0S)\"/><ellipse cx=\"0\" cy=\"-7\" rx=\"6\" ry=\"1.7\" fill=\"#8a62ea\" stroke=\"#22074a\" stroke-width=\".6\"/><ellipse cx=\"0\" cy=\"-6.8\" rx=\"4.5\" ry=\"1.1\" fill=\"#56662a\"/><ellipse cx=\"-1\" cy=\"-7.1\" rx=\"1.6\" ry=\".45\" fill=\"#8aa04a\"/><path d=\"M-4.2 -5.4 L-1.5 -.9\" stroke=\"#fff\" stroke-opacity=\".45\" stroke-width=\".8\" stroke-linecap=\"round\"/></g><ellipse cx=\"24\" cy=\"5\" rx=\"6.5\" ry=\"1.8\" fill=\"#1d0533\"/><rect x=\"20\" y=\"10\" width=\"2\" height=\"56\" rx=\"1\" fill=\"#fff\" fill-opacity=\".38\"/><g class=\"hxb-bubbles\" fill=\"#fff\" fill-opacity=\".8\"><circle cx=\"19.5\" cy=\"89\" r=\"1.10\"/><circle cx=\"21.8\" cy=\"86\" r=\"1.45\"/><circle cx=\"26.2\" cy=\"89\" r=\"1.80\"/><circle cx=\"28.5\" cy=\"86\" r=\"1.10\"/></g>", "<defs><linearGradient id=\"hxb1G\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#3a0f7a\"/><stop offset=\".45\" stop-color=\"#4f1ca6\"/><stop offset=\".75\" stop-color=\"#6a34d0\"/><stop offset=\"1\" stop-color=\"#8a62ea\"/></linearGradient><linearGradient id=\"hxb1S\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#000\" stop-opacity=\".32\"/><stop offset=\".3\" stop-color=\"#000\" stop-opacity=\"0\"/><stop offset=\".62\" stop-color=\"#fff\" stop-opacity=\".16\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".38\"/></linearGradient><linearGradient id=\"hxb1Mt\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e2e4e8\"/><stop offset=\"1\" stop-color=\"#7c8088\"/></linearGradient><linearGradient id=\"hxb1W\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd8ff\" stop-opacity=\".55\"/><stop offset=\"1\" stop-color=\"#3b8fd0\" stop-opacity=\".7\"/></linearGradient><linearGradient id=\"hxb1Si\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#4f1ca6\"/><stop offset=\".5\" stop-color=\"#8a62ea\"/><stop offset=\"1\" stop-color=\"#3a0f7a\"/></linearGradient></defs><path d=\"M16.5 5 L16.5 100 Q16.5 104 20 104 L28 104 Q31.5 104 31.5 100 L31.5 5 Z\" fill=\"url(#hxb1G)\"/><clipPath id=\"hxb1k2\"><path d=\"M16.5 5 L16.5 100 Q16.5 104 20 104 L28 104 Q31.5 104 31.5 100 L31.5 5 Z\"/></clipPath><path d=\"M0 75 L48 75 L48 112 L0 112 Z\" fill=\"url(#hxb1W)\" clip-path=\"url(#hxb1k2)\"/><path d=\"M16.5 5 L16.5 100 Q16.5 104 20 104 L28 104 Q31.5 104 31.5 100 L31.5 5 Z\" fill=\"url(#hxb1S)\" stroke=\"#22074a\" stroke-opacity=\".6\" stroke-width=\".8\"/><ellipse cx=\"24\" cy=\"106\" rx=\"16\" ry=\"4\" fill=\"url(#hxb1G)\" stroke=\"#22074a\" stroke-opacity=\".6\" stroke-width=\".8\"/><path d=\"M31.5 90 L24 97\" stroke=\"#c9b8ff\" stroke-opacity=\".55\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><rect x=\"23\" y=\"64\" width=\"2\" height=\"33\" fill=\"#c9b8ff\" fill-opacity=\".55\"/><rect x=\"17.8\" y=\"62.8\" width=\"12.399999999999999\" height=\"2.4\" rx=\"1.2\" fill=\"#c9b8ff\" fill-opacity=\".7\"/><rect x=\"18.0\" y=\"64\" width=\"1.6\" height=\"26\" rx=\".8\" fill=\"#c9b8ff\" fill-opacity=\".55\"/><rect x=\"18.0\" y=\"87.8\" width=\"1.6\" height=\".7\" fill=\"#1d0533\" fill-opacity=\".6\"/><circle cx=\"20.2\" cy=\"86\" r=\".9\" fill=\"#fff\" fill-opacity=\".6\"/><circle cx=\"17.6\" cy=\"82\" r=\".6\" fill=\"#fff\" fill-opacity=\".5\"/><rect x=\"20.599999999999998\" y=\"64\" width=\"1.6\" height=\"26\" rx=\".8\" fill=\"#c9b8ff\" fill-opacity=\".55\"/><rect x=\"20.599999999999998\" y=\"87.8\" width=\"1.6\" height=\".7\" fill=\"#1d0533\" fill-opacity=\".6\"/><circle cx=\"22.799999999999997\" cy=\"86\" r=\".9\" fill=\"#fff\" fill-opacity=\".6\"/><circle cx=\"20.2\" cy=\"82\" r=\".6\" fill=\"#fff\" fill-opacity=\".5\"/><rect x=\"25.8\" y=\"64\" width=\"1.6\" height=\"26\" rx=\".8\" fill=\"#c9b8ff\" fill-opacity=\".55\"/><rect x=\"25.8\" y=\"87.8\" width=\"1.6\" height=\".7\" fill=\"#1d0533\" fill-opacity=\".6\"/><circle cx=\"28.0\" cy=\"86\" r=\".9\" fill=\"#fff\" fill-opacity=\".6\"/><circle cx=\"25.400000000000002\" cy=\"82\" r=\".6\" fill=\"#fff\" fill-opacity=\".5\"/><rect x=\"28.4\" y=\"64\" width=\"1.6\" height=\"26\" rx=\".8\" fill=\"#c9b8ff\" fill-opacity=\".55\"/><rect x=\"28.4\" y=\"87.8\" width=\"1.6\" height=\".7\" fill=\"#1d0533\" fill-opacity=\".6\"/><circle cx=\"30.599999999999998\" cy=\"86\" r=\".9\" fill=\"#fff\" fill-opacity=\".6\"/><circle cx=\"28.0\" cy=\"82\" r=\".6\" fill=\"#fff\" fill-opacity=\".5\"/><path d=\"M31.5 90 L38.5 81\" stroke=\"#22074a\" stroke-width=\"4.6\" stroke-linecap=\"round\"/><path d=\"M31.5 90 L38.5 81\" stroke=\"#6a34d0\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M31.5 90 L38.5 81\" stroke=\"#fff\" stroke-opacity=\".35\" stroke-width=\".9\" stroke-linecap=\"round\" transform=\"translate(-.6 -.6)\"/><g transform=\"translate(31.5 90) rotate(-52.1250163489018)\"><rect x=\"-.5\" y=\"-3.1\" width=\"3.2\" height=\"6.2\" rx=\".8\" fill=\"#4f1ca6\" stroke=\"#22074a\" stroke-width=\".6\"/></g><g transform=\"translate(38.5 81) rotate(37.9)\"><path d=\"M-6 -7 L6 -7 L1.4 .4 L-1.4 .4 Z\" fill=\"url(#hxb1G)\" stroke=\"#22074a\" stroke-width=\".7\" stroke-linejoin=\"round\"/><path d=\"M-6 -7 L6 -7 L1.4 .4 L-1.4 .4 Z\" fill=\"url(#hxb1S)\"/><ellipse cx=\"0\" cy=\"-7\" rx=\"6\" ry=\"1.7\" fill=\"#8a62ea\" stroke=\"#22074a\" stroke-width=\".6\"/><ellipse cx=\"0\" cy=\"-6.8\" rx=\"4.5\" ry=\"1.1\" fill=\"#56662a\"/><ellipse cx=\"-1\" cy=\"-7.1\" rx=\"1.6\" ry=\".45\" fill=\"#8aa04a\"/><path d=\"M-4.2 -5.4 L-1.5 -.9\" stroke=\"#fff\" stroke-opacity=\".45\" stroke-width=\".8\" stroke-linecap=\"round\"/></g><ellipse cx=\"24\" cy=\"5\" rx=\"7.5\" ry=\"1.8\" fill=\"#1d0533\"/><rect x=\"19\" y=\"10\" width=\"2\" height=\"48\" rx=\"1\" fill=\"#fff\" fill-opacity=\".38\"/><g class=\"hxb-bubbles\" fill=\"#fff\" fill-opacity=\".8\"><circle cx=\"18.8\" cy=\"87\" r=\"1.10\"/><circle cx=\"21.4\" cy=\"84\" r=\"1.45\"/><circle cx=\"26.6\" cy=\"87\" r=\"1.80\"/><circle cx=\"29.2\" cy=\"84\" r=\"1.10\"/></g>"];
  const designOf = (c) => (c === 1 ? 1 : 0);
  const colourFor = () => 0;      // (no choice made: the beaker)
  const BONG = (c) => DESIGNS[designOf(c)];
  const SVG = (c) => `<svg viewBox="0 0 48 112" xmlns="http://www.w3.org/2000/svg">${BONG(c)}</svg>`;

  const css = document.createElement('style');
  css.textContent = `
    .hx-bong-floor { position:absolute; pointer-events:none; }
    .hx-bong-floor::after { content:""; position:absolute; left:8%; right:8%; bottom:-2%; height:9%; border-radius:50%; background:rgba(0,0,0,.28); filter:blur(1px); z-index:-1; }
    .hx-bong-floor svg, .hx-bong-floor img { display:block; width:100%; height:100%; overflow:visible; pointer-events:none; user-select:none; }
    /* Held: one drawing over the whole avatar (the game's 295-unit frame), so
       the bong sits in the hand and the drawn arm lines up with the body. */
    .hx-bong-held { position:absolute; inset:0; pointer-events:none; z-index:7; }
    .hx-bong-held.hx-back { z-index:-1; }            /* seen from behind: behind the body (and the gun) */
    .hx-bong-held > svg { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
    .hx-bong-held > img.hxh-pic { position:absolute; left:0; top:0; width:48px; height:112px; transform-origin:0 0; pointer-events:none; user-select:none; }
    .hx-holding { isolation:isolate; }
    #hx-high-fx { position:fixed; inset:0; pointer-events:none; z-index:2147483644; opacity:0; will-change:opacity, transform;
      background: radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(160, 40, 200, .22) 80%, rgba(70, 10, 110, .42) 100%); animation: hxPulse 5s ease-in-out infinite; }
    @keyframes hxPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
    .hxb-bubbles { opacity:0; }
    .hx-hit .hxb-bubbles { animation: hxbBub .35s linear 0.5s 4; }
    @keyframes hxbBub { 0% { opacity:0; transform:translateY(4px); } 30% { opacity:1; } 100% { opacity:0; transform:translateY(-10px); } }`;
  (document.head || document.documentElement).appendChild(css);


  // Room coordinates (the game's 1920 x 1080 room picture) <-> the room layer.
  const layer = () => document.getElementById('furniture-layer');
  const roomRect = () => {
    const g = document.getElementById('game'), f = document.getElementById('floor');
    const W = g && g.clientWidth || innerWidth, H = g && g.clientHeight || innerHeight;
    const sw = f && f.naturalWidth || 1920, sh = f && f.naturalHeight || 1080;
    const k = Math.min(W / sw, H / sh), rw = sw * k, rh = sh * k;
    return { left: (W - rw) / 2, top: (H - rh) / 2, s: rw / 1920 };
  };
  const avatarH = () => { const v = document.getElementById('player-visual'); return (v && v.offsetHeight) || 208 * roomRect().s; };
  // Your feet, in room-layer pixels.
  const myFeet = () => {
    const p = document.getElementById('player'), v = document.getElementById('player-visual');
    if (!p || !v || typeof p._roomLeft !== 'number') return null;
    return [p._roomLeft + v.offsetWidth / 2, p._roomTop + v.offsetHeight];
  };
  const toRoom = (lx, ly) => { const rr = roomRect(); return [(lx - rr.left) / rr.s, (ly - rr.top) / rr.s]; };
  const toLayer = (x, y) => { const rr = roomRect(); return [rr.left + x * rr.s, rr.top + y * rr.s]; };

  // A player's avatar picture, by name.
  const visualOf = (name) => {
    if (same(name, myName())) return document.getElementById('player-visual');
    const el = [...document.querySelectorAll('#furniture-layer .mp-remote')].find((r) => same((r._playerData || {}).name, name));
    return el ? (el._visual || el.querySelector('[data-mp-part="player-visual"]')) : null;
  };

  // ---- On the floor (as many as people put down) ----
  const floors = new Map();     // id -> element
  const drawFloor = () => {
    const host = layer(), list = state.pad && host ? state.bongs || [] : [];
    const loading = document.querySelector('.mp-loading'), hide = Boolean(loading && loading.offsetParent !== null);
    const keep = new Set(list.map((b) => b.id));
    for (const [id, el] of floors) if (!keep.has(id)) { el.remove(); floors.delete(id); }
    for (const b of list) {
      let el = floors.get(b.id);
      if (!el) {
        el = document.createElement('div');
        el.className = 'hx-bong-floor';
        el.setAttribute('data-html2canvas-ignore', 'true');
        el._c = -1; el.dataset.id = b.id;
        floors.set(b.id, el);
      }
      if (el.parentElement !== host) host.appendChild(el);
      const vis = hide ? 'hidden' : '';
      if (el.style.visibility !== vis) el.style.visibility = vis;
      if (el._c !== b.c) { el._c = b.c; el.innerHTML = `<img alt="" draggable="false" src="${bongUrl(b.c)}">`; }   // a ready-made picture
      const [lx, ly] = toLayer(b.x, b.y), h = avatarH() * 0.4, w = h * 48 / 112;
      // (Written only when they change.)
      const box = [(lx - w / 2) + 'px', (ly - h) + 'px', w + 'px', h + 'px'];
      if (el._box !== box.join()) { el._box = box.join(); [el.style.left, el.style.top, el.style.width, el.style.height] = box; }
      let z = 20;
      try { if (typeof window.getAvatarDepth === 'function') z = window.getAvatarDepth(lx, ly, w, h); } catch (_) {}
      if (el.style.zIndex !== String(z)) el.style.zIndex = String(z);
    }
  };

  // ---- In someone's hand ----
  // Points in the game's standing frame (295 x 295 units, from its body art).
  // Carried: held by the neck at the side, the hand over it, off the floor.
  // A hit: the avatar's own forearm (with whatever sleeve it's wearing) bends
  // up at the elbow and brings the mouthpiece to the mouth.
  const CELL = 295, MOUTH = [147.5, 118], ELBOW = [184, 182], HAND = [186, 214];
  const SC = 0.923, GRIP = [24, 63], GRIP_HIT = [24, 59.5];                       // bong size; the neck (where it's held), in bong units
  const CURL = 152;                                       // degrees the forearm turns at the elbow (seen from behind)
  const CURL_F = 120;                                     // (facing you: across the chest, so the bong stands nearly upright, clear of the elbow)
  // Where the hand is in each walking frame (1-6), from the game's art,
  // relative to the standing frame.
  const WALK_HAND = { 1: [5, -8], 2: [0, -5], 3: [-3, -6], 4: [5, -8], 5: [-6, -5], 6: [-1, -8] };
  // The forearm and hand, in frame units (a little wider than the bare arm, for sleeves).
  // Its elbow end is round, centred on the elbow, so it turns there without a seam.
  const FOREARM = (() => {
    const r = 14, pts = [];
    for (let i = 0; i <= 12; i++) { const a = Math.PI + (Math.PI * i) / 12; pts.push([ELBOW[0] + r * Math.cos(a), ELBOW[1] + r * Math.sin(a)]); }
    return pts.concat([[208, 200], [209, 226], [186, 228], [177, 224], [176.5, 206], [172, 192]]);
  })();
  // The game's current frame (0 standing, 1-6 walking, 7-8 sitting, 9 and up facing away; -1 unknown).
  // Avatar box sizes, remembered (refreshed every 400 ms by draw): reading
  // them fresh on every walking frame made the browser redo its layout.
  const boxW = (v) => v._hxW || (v._hxW = v.offsetWidth);
  const boxH = (v) => v._hxH || (v._hxH = v.offsetHeight);
  const spL = (sp) => sp._hxL !== undefined ? sp._hxL : (sp._hxL = sp.offsetLeft);
  const spT = (sp) => sp._hxT !== undefined ? sp._hxT : (sp._hxT = sp.offsetTop);
  const remeasure = (v) => {
    v._hxW = v.offsetWidth; v._hxH = v.offsetHeight;
    const sp = v.querySelector('#player-sprite, [data-mp-part="player-sprite"]');
    if (sp) { sp._hxL = sp.offsetLeft; sp._hxT = sp.offsetTop; }
  };
  const frameKey = (v) => {
    const sp = v.querySelector('#player-sprite, [data-mp-part="player-sprite"]');
    return v.style.getPropertyValue('--walk-frame') + '|' + (sp ? sp.style.backgroundPosition + '|' + sp.style.backgroundSize : '');
  };
  const frameIndex = (v) => {
    const sp = v.querySelector('#player-sprite, [data-mp-part="player-sprite"]');
    const pixi = v.hasAttribute('data-pixi-frame') && v.style.getPropertyValue('--walk-frame');
    const size = pixi ? v.style.getPropertyValue('--walk-sheet') : sp && sp.style.backgroundSize;
    const pos = pixi ? v.style.getPropertyValue('--walk-frame') : sp && sp.style.backgroundPosition;
    const sz = String(size).match(/-?[\d.]+/g), ps = String(pos).match(/-?[\d.]+/g);
    if (!sz || !ps || sz.length < 2 || ps.length < 2) return -1;
    const sw = +sz[0], sh = +sz[1], bx = +ps[0], by = +ps[1];
    if (!(sw > 0 && sh > 0)) return -1;
    const lx = pixi || !sp ? 0 : spL(sp);
    const row = Math.round(-by / (sh / 3)), col = Math.floor((boxW(v) / 2 - lx - bx) / (sw / 6));
    return row * 6 + col;
  };
  const facingAway = (v) => frameIndex(v) >= 9;
  // Where the game's current frame sits in the avatar box: origin and the size
  // of one art unit, in the box's own pixels.
  const frameBox = (v) => {
    const sp = v.querySelector('#player-sprite, [data-mp-part="player-sprite"]');
    const pixi = v.hasAttribute('data-pixi-frame') && v.style.getPropertyValue('--walk-frame');
    const size = pixi ? v.style.getPropertyValue('--walk-sheet') : sp && sp.style.backgroundSize;
    const pos = pixi ? v.style.getPropertyValue('--walk-frame') : sp && sp.style.backgroundPosition;
    const sz = String(size).match(/-?[\d.]+/g), ps = String(pos).match(/-?[\d.]+/g);
    const lx = pixi || !sp ? 0 : spL(sp), ly = pixi || !sp ? 0 : spT(sp);
    if (!sz || !ps || sz.length < 2 || ps.length < 2 || !(+sz[0] > 0)) {
      const h = boxH(v) || 208, u = h / CELL;
      return { ox: (boxW(v) - CELL * u) / 2, oy: 0, ux: u, uy: u };
    }
    const cw = +sz[0] / 6, ch = +sz[1] / 3, bx = +ps[0], by = +ps[1];
    const row = Math.max(0, Math.round(-by / ch)), col = Math.max(0, Math.floor((boxW(v) / 2 - lx - bx) / cw));
    return { ox: lx + bx + col * cw, oy: ly + by + row * ch, ux: cw / CELL, uy: ch / CELL };
  };
  const toBox = (fb, p) => [fb.ox + p[0] * fb.ux, fb.oy + p[1] * fb.uy];
  const lerp2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const rot = (p, c, deg) => { const a = deg * Math.PI / 180, x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]; };
  const isOurs = (el) => el.classList.contains('hx-bong-held') || el.classList.contains('hx-arm') || el.classList.contains('hx-gun') || el.classList.contains('hx-strap') || el.tagName === 'CANVAS' || el.tagName === 'STYLE';

  // The avatar's forearm, copied from all its layers (body, clothes, ...):
  // shown turned at the elbow while the real one is hidden.
  const PROPS = ['position', 'left', 'top', 'right', 'bottom', 'width', 'height', 'display', 'z-index', 'transform', 'transform-origin',
    'background-image', 'background-size', 'background-position', 'background-repeat', 'background-color', 'filter', 'margin', 'object-fit', 'image-rendering'];
  const copyLook = (from, to) => {
    const cs = getComputedStyle(from);
    PROPS.forEach((k) => to.style.setProperty(k, cs.getPropertyValue(k)));
    to.style.mask = ''; to.style.webkitMask = ''; to.style.transition = 'none'; to.style.animation = 'none';
    // (some page styles would hide these copies: keep each part exactly as visible as the real one)
    // (the game fades the body picture as it repaints it, and some page
    // styles would hide these copies: the copy of the arm is always solid)
    to.style.setProperty('opacity', '1', 'important'); to.style.setProperty('visibility', 'visible', 'important');
    to.removeAttribute('id');
    for (let i = 0; i < from.children.length && i < to.children.length; i++) copyLook(from.children[i], to.children[i]);
  };
  const polyCss = (fb, pts) => 'polygon(' + pts.map((p) => toBox(fb, p).map((n) => n.toFixed(1) + 'px').join(' ')).join(',') + ')';
  const holeMask = (fb, layer, pts) => {
    const W = layer.offsetWidth, H = layer.offsetHeight;
    if (!W || !H) return '';
    const d = pts.map((p, i) => { const q = toBox(fb, p); return (i ? 'L' : 'M') + (q[0] - layer.offsetLeft).toFixed(1) + ' ' + (q[1] - layer.offsetTop).toFixed(1); }).join(' ') + 'Z';
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}'><path fill-rule='evenodd' d='M-9999 -9999H9999V9999H-9999Z ${d}'/></svg>`;
    return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}") 0 0 / ${W}px ${H}px no-repeat`;
  };
  // From behind (the back view's own art): the arm on the other side, its
  // elbow, hand, and forearm (round at the elbow), and the copy goes behind
  // the body, so only what shows past the body and head is seen.
  const ELBOW_B = [109, 182], HAND_B = [106, 212];
  const FOREARM_B = (() => {
    const r = 12, pts = [];
    for (let i = 0; i <= 12; i++) { const a = Math.PI + (Math.PI * i) / 12; pts.push([ELBOW_B[0] + r * Math.cos(a), ELBOW_B[1] + r * Math.sin(a)]); }
    return pts.concat([[121, 196], [120.5, 216], [111, 223], [100, 221], [94, 206], [96, 190]]);
  })();
  const armUp = (h, back) => {
    const v = h.v, fb = frameBox(v), poly = back ? FOREARM_B : FOREARM;
    const arm = document.createElement('div');
    arm.className = 'hx-arm';
    arm.setAttribute('data-html2canvas-ignore', 'true');
    const e = toBox(fb, back ? ELBOW_B : ELBOW);
    arm.style.cssText = `position:absolute;inset:0;pointer-events:none;z-index:${back ? 0 : 8};clip-path:${polyCss(fb, poly)};transform-origin:${e[0]}px ${e[1]}px;`;
    const hidden = [];
    for (const layer of [...v.children]) {
      if (isOurs(layer)) continue;
      const c = layer.cloneNode(true);
      copyLook(layer, c);
      arm.appendChild(c);
      const m = holeMask(fb, layer, poly);
      if (m) { layer.style.webkitMask = m; layer.style.mask = m; hidden.push(layer); }
    }
    if (back) v.insertBefore(arm, v.firstChild); else v.appendChild(arm);
    h.arm = { el: arm, hidden, back: Boolean(back) };
  };
  // From behind: the forearm bends forward, in front of the body, out of
  // sight. Only the real one is hidden (cut just under the elbow).
  // (Traced round the arm in the back view's own art, so clothes beside it stay.)
  const BACK_FOREARM = [[94, 192], [120, 192], [120, 222], [109, 226], [99, 224], [92, 208]];
  const backBend = (h, on) => {
    if (on === Boolean(h.bent)) return;
    if (on) {
      const fb = frameBox(h.v), hidden = [];
      for (const layer of [...h.v.children]) {
        if (isOurs(layer)) continue;
        const m = holeMask(fb, layer, BACK_FOREARM);
        if (m) { layer.style.webkitMask = m; layer.style.mask = m; hidden.push(layer); }
      }
      h.bent = hidden;
    } else {
      h.bent.forEach((l) => { l.style.webkitMask = ''; l.style.mask = ''; });
      h.bent = null;
    }
  };
  const armDown = (h) => {
    backBend(h, false);
    if (!h.arm) return;
    h.arm.hidden.forEach((l) => { l.style.webkitMask = ''; l.style.mask = ''; });
    h.arm.el.remove();
    h.arm = null;
  };
  // Everyone carrying a bong (by name): { el, v, lift }.
  const holds = new Map();
  // Draw the bong in the hand; h.lift: 0 carried at the side, 1 at the mouth.
  const pose = (h) => {
    const t = h.lift, v = h.v, fi = frameIndex(v), back = fi >= 9, step = !back && WALK_HAND[fi] || [0, 0];
    const fb = frameBox(v), svg = h.el.firstChild, live = svg && svg.tagName.toLowerCase() === 'svg';
    if (live) {
      svg.setAttribute('viewBox', `0 0 ${boxW(v) || 1} ${boxH(v) || 1}`);
      svg.querySelector('.hxh-frame').setAttribute('transform', `translate(${fb.ox} ${fb.oy}) scale(${fb.ux} ${fb.uy})`);
    }
    const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    let hand, tilt = 0;
    const REST = [HAND[0] + 6 + step[0], HAND[1] - 4 + step[1]];      // carried loosely by the neck, tipped out so the tube clears the elbow; follows the hand as you walk
    if (back) {
      // From behind: the hand goes round the elbow up to the face (the head
      // and body hide the bong).
      hand = lerp2([CELL - REST[0], REST[1]], rot(HAND_B, ELBOW_B, -CURL * e), Math.min(1, e * 4));
    } else {
      // The hand goes round the elbow with the forearm; the bong tips so its
      // mouthpiece lands on the mouth.
      hand = lerp2(REST, rot(HAND, ELBOW, CURL_F * e), Math.min(1, e * 4));
      tilt = (Math.atan2(MOUTH[0] - hand[0], hand[1] - MOUTH[1]) * 180 / Math.PI) * e + 6 * (1 - e);      // carried: upright, a light lean to the right
    }
    // Facing you (standing or walking) it's in your hand, in front of you; raised for a hit it's in front, under
    // the forearm; from behind, the body hides it.
    h.el.classList.toggle('hx-back', back);

    const gy = GRIP[1] + (GRIP_HIT[1] - GRIP[1]) * e;
    if (live) svg.querySelector('.hxh-bong').setAttribute('transform', `translate(${hand[0]} ${hand[1]}) rotate(${tilt}) scale(${SC}) translate(${-GRIP[0]} ${-gy})`);
    else if (svg) {
      const tf = `translate(${fb.ox}px, ${fb.oy}px) scale(${fb.ux}, ${fb.uy}) translate(${hand[0]}px, ${hand[1]}px) rotate(${tilt}deg) scale(${SC}) translate(${-GRIP[0]}px, ${-gy}px)`;
      if (svg.style.transform !== tf) svg.style.transform = tf;
    }
    if (t > 0.001) {
      if (h.arm && h.arm.back !== back) armDown(h);      // turned round mid-hit
      if (!h.arm) armUp(h, back);
      h.arm.el.style.transform = `rotate(${(back ? -CURL : CURL_F) * e}deg)`;
    } else armDown(h);
  };
  const NS = 'http://www.w3.org/2000/svg';
  // Who carries one: from everyone's saved looks (fx/<player>.bong).
  const carriers = () => {
    let L = null; try { L = JSON.parse(document.documentElement.dataset.hexedLooks || 'null'); } catch (_) {}
    const out = new Map();     // name -> colour
    if (!L) return out;
    const me = String(myName()).toLowerCase();
    const col = (n, c) => (c >= 0 && c <= 3 ? c : colourFor(n));
    if (L.self && L.self.bong && me) out.set(me, col(me, L.self.bongc));
    Object.entries(L.names || {}).forEach(([n, e]) => { if (e && e.bong && n !== me) out.set(n, col(n, e.bongc)); });   // (yours: from this game, not the saved copy)
    return out;
  };
  // Stoned (3 hits): red eyes, for whoever it is.
  // name -> when the red eyes end (60 s after the third hit).
  const stonedSet = () => {
    let L = null; try { L = JSON.parse(document.documentElement.dataset.hexedLooks || 'null'); } catch (_) {}
    const out = new Map(), now = Date.now(), me = String(myName()).toLowerCase();
    if (!L) return out;
    if (L.self && L.self.stoned > now && me) out.set(me, L.self.stoned);
    Object.entries(L.names || {}).forEach(([n, e]) => { if (e && e.stoned > now && n !== me) out.set(n, e.stoned); });
    return out;
  };
  // Fade in over 6 s, red, fade out over the last 12 s.
  const redness = (end) => { const left = end - Date.now(), gone = 60000 - left; return Math.max(0, Math.min(1, gone / 6000, left / 12000)); };
  // The red is a colour filter on the eye picture itself, so it moves with
  // every frame (walking, turning) with nothing to keep in step. 20 strengths,
  // for the fade.
  const STEPS = 100;
  const filters = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  filters.setAttribute('width', '0'); filters.setAttribute('height', '0');
  filters.setAttribute('aria-hidden', 'true');
  filters.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;';
  let fdefs = '';
  for (let k = 1; k <= STEPS; k++) {
    const t = k / STEPS, g = (1 - 0.7 * t).toFixed(3), r = (1 + 0.1 * t).toFixed(3);
    fdefs += `<filter id="hx-red-${k}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${r} 0 0 0 0  0 ${g} 0 0 0  0 0 ${g} 0 0  0 0 0 1 0"/></filter>`;
  }
  filters.innerHTML = fdefs;
  (document.body || document.documentElement).appendChild(filters);
  const tinted = new Set();      // eye pictures we've tinted
  let highFx = null;
  // Your own high (20 s after the third hit): the room and the top bar float
  // and the colours get richer, easing in from where everything is, peaking,
  // and easing back to exactly normal. Moved frame by frame (only the
  // graphics card's kind of change: turn, size, position, colour filter), on
  // a handful of elements. The menu and its button stay still (the game
  // keeps that button against the menu itself).
  // The room; the game's whole UI layer as one piece (top cards, menu and its
  // button stay locked together); the pad chat and the dance button (each on
  // its own, in a layer of no size). All get the very same motion on screen.
  // (The room moves as one piece: moving its parts separately made each a
  // layer of its own, and the floor could then cover every avatar and bong.
  // What the game measures reads at rest, see hexedRectFix.)
  const FLOAT = ['#room-angle-scene', '#ui', '.mp-chat', '.mp-dance-button'];
  const floaters = () => FLOAT.flatMap((q) => [...document.querySelectorAll(q)]).filter((el) => el.isConnected && el.getClientRects().length);
  // Each part's own turning point, on screen (measured once, untouched).
  const pins = new Map();
  const clearFloat = (el) => {
    el.style.rotate = ''; el.style.scale = ''; el.style.translate = ''; el.style.filter = ''; el.style.willChange = '';
    const t = pins.get(el);
    if (t) { el.style.transition = t.transition; if (t.room) { el.style.transform = t.keepT; el.style.transformOrigin = t.keepO; } }
    el.removeAttribute('data-hx-float');
    pins.delete(el);
  };
  // Where a part's turning point is on screen, measured with no motion on it
  // (all set back within the same instant, so nothing is drawn meanwhile).
  const measure = (el) => {
    // A part already floating: its box reads at rest (see the resting place above).
    if (el.hasAttribute('data-hx-float') && document.documentElement.hasAttribute('data-hx-f')) {
      const r = el.getBoundingClientRect(), o = String(getComputedStyle(el).transformOrigin).split(' ').map(parseFloat);
      return [r.left + (o[0] || 0), r.top + (o[1] || 0)];
    }
    const keep = [el.style.transform, el.style.rotate, el.style.scale, el.style.translate];
    el.style.transform = 'none'; el.style.rotate = 'none'; el.style.scale = 'none'; el.style.translate = 'none';
    const r = el.getBoundingClientRect(), o = String(getComputedStyle(el).transformOrigin).split(' ').map(parseFloat);
    [el.style.transform, el.style.rotate, el.style.scale, el.style.translate] = keep;
    return [r.left + (o[0] || 0), r.top + (o[1] || 0)];
  };
  const pinOrigins = (on) => {
    if (!on) { [...pins.keys()].forEach(clearFloat); return; }
    floaters().forEach((el) => {
      if (pins.has(el)) return;
      const o = measure(el);
      const room = el.parentElement && el.parentElement.id === 'room-angle-scene' ? el.parentElement : null;
      if (room && getComputedStyle(el).transform !== 'none') return;     // (a part with its own transform: left alone)
      pins.set(el, { o, transition: el.style.transition, room, keepT: el.style.transform, keepO: el.style.transformOrigin });
      el.setAttribute('data-hx-float', '');
      el.style.transition = 'none';        // (no easing between frames: that's what makes things bounce)
      el.style.willChange = 'rotate, scale, translate, filter';
    });
  };
  let highStart = 0, highRaf = 0;
  const smooth = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const highFrame = () => {
    highRaf = 0;
    const since = Date.now() - highStart;
    // In over 5 s, full until 12 s, out by 20 s.
    const A = since >= 20000 ? 0 : Math.min(smooth(since / 5000), smooth((20000 - since) / 8000));
    if (A <= 0 && since > 1000) { stopHigh(); return; }   // (A eases to exactly 0, so nothing moves when it stops)
    const t = since / 1000, w = (p) => Math.sin((2 * Math.PI * t) / p);
    const rot = A * (1.0 * w(9) + 0.25 * w(4.1)), sc = 1 + A * (0.03 + 0.012 * w(6.3));
    const tx = A * (9 * w(9.7) + 2 * w(3.3)), ty = A * (6 * w(7.4) + 1.5 * w(2.9));
    const sat = 1 + A * (0.4 + 0.12 * w(5.5)), con = 1 + A * (0.08 + 0.015 * w(7.9));
    // (A chat that opens during the high joins in.)
    const cx = innerWidth / 2, cy = innerHeight / 2, ra = (rot * Math.PI) / 180, cos = Math.cos(ra), sin = Math.sin(ra);
    // Parts the game took away or replaced let go; new ones join.
    for (const el of [...pins.keys()]) if (!el.isConnected) pins.delete(el);
    pinOrigins(true);
    document.documentElement.setAttribute('data-hx-f', [cx, cy, tx, ty, rot, sc].map((n) => +n.toFixed(4)).join(','));
    // The room's own mapping to the screen (the game stretches it to fit the
    // window, not always evenly): its contents move in its units.
    let rm = null;
    pins.forEach(({ o, room }, el) => {
      el.style.filter = `saturate(${sat.toFixed(3)}) contrast(${con.toFixed(3)})`;
      if (room) {
        if (!rm) {
          const rr = room.getBoundingClientRect();
          rm = { ax: rr.width / (room.offsetWidth || rr.width || 1), ay: rr.height / (room.offsetHeight || rr.height || 1), bx: rr.left, by: rr.top };
        }
        // Screen: S' = C + T + sc R (S - C); room units P with S = A P + b:
        // P' = A^-1 (S'(A P + b) - b). As a matrix on the part (origin 0 0).
        const { ax, ay, bx, by } = rm, px = el.offsetLeft, py = el.offsetTop;
        const Sx = ax * px + bx - cx, Sy = ay * py + by - cy;
        const Gx = (cx + tx + sc * (cos * Sx - sin * Sy) - bx) / ax, Gy = (cy + ty + sc * (sin * Sx + cos * Sy) - by) / ay;
        const a = sc * cos, b = sc * sin * ax / ay, c = -sc * sin * ay / ax, d = sc * cos;
        el.style.transformOrigin = '0 0';
        el.style.transform = `matrix(${a.toFixed(6)}, ${b.toFixed(6)}, ${c.toFixed(6)}, ${d.toFixed(6)}, ${(Gx - px).toFixed(3)}, ${(Gy - py).toFixed(3)})`;
        return;
      }
      // Turn and grow about the screen's middle: the same as turning about
      // the part's own point, then moving by (C - O) - R*S*(C - O).
      const dx = cx - o[0], dy = cy - o[1];
      const mx = dx - sc * (cos * dx - sin * dy), my = dy - sc * (sin * dx + cos * dy);
      el.style.rotate = rot.toFixed(3) + 'deg';
      el.style.scale = sc.toFixed(4);
      el.style.translate = `${(tx + mx).toFixed(2)}px ${(ty + my).toFixed(2)}px`;
    });
    if (highFx) highFx.style.opacity = (A * 0.85).toFixed(3);
    highRaf = requestAnimationFrame(highFrame);
  };
  const stopHigh = () => {
    if (highRaf) cancelAnimationFrame(highRaf);
    highRaf = 0; highStart = 0;
    delete document.documentElement.dataset.hxHigh;
    document.documentElement.removeAttribute('data-hx-f');
    pinOrigins(false);
    if (highFx) highFx.remove();
  };
  const startHigh = (at) => {
    if (highStart === at) return;
    highStart = at;
    document.documentElement.dataset.hxHigh = '1';
    pinOrigins(true);
    if (!highFx) { highFx = document.createElement('div'); highFx.id = 'hx-high-fx'; highFx.setAttribute('data-html2canvas-ignore', 'true'); }
    highFx.style.opacity = '0';
    if (!highFx.isConnected) (document.body || document.documentElement).appendChild(highFx);
    if (!highRaf) highRaf = requestAnimationFrame(highFrame);
  };
  // A resize (phones send them constantly) re-measures in place; nothing snaps back.
  addEventListener('resize', () => { if (highStart) pins.forEach((v, el) => { v.o = measure(el); }); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) FLOAT.length = 1;
  const drawEyes = () => {
    const want = stonedSet(), now = new Set();
    for (const [n, end] of want) {
      const v = visualOf(n);
      const eyes = v && v.querySelector('#player-eyes, [data-mp-part="player-eyes"]');
      if (!eyes) continue;
      const k = dancing(v) ? 0 : Math.round(redness(end) * STEPS);
      const f = k ? `url(#hx-red-${k})` : '';
      if (eyes.style.filter !== f) eyes.style.filter = f;
      if (k) { now.add(eyes); tinted.add(eyes); }
    }
    for (const e of tinted) if (!now.has(e)) { if (e.style.filter.indexOf('hx-red-') >= 0) e.style.filter = ''; tinted.delete(e); }
    // Your own screen: the high, from the third hit.
    const mine = want.get(String(myName()).toLowerCase());
    if (mine) { const at = mine - 60000; if (Date.now() - at < 20000) startHigh(at); }
    if (!filters.isConnected) (document.body || document.documentElement).appendChild(filters);
  };
  const carryingMe = () => carriers().has(String(myName()).toLowerCase());
  const letGo = (h) => { if (h.watch) h.watch.disconnect(); armDown(h); h.v.classList.remove('hx-holding'); h.el.remove(); };
  const dancing = (v) => { const c = v && v.querySelector('#local-dance-canvas, .mp-dance-canvas'); return Boolean(c && c.offsetWidth && getComputedStyle(c).display !== 'none'); };
  const switching = () => { const l = document.querySelector('.mp-loading'); return Boolean(l && l.offsetParent !== null && getComputedStyle(l).visibility !== 'hidden'); };
  // In the hand: a ready-made picture between hits (drawn once, cheap to move);
  // the live drawing during a hit, for its bubbles.
  // Turned into a plain bitmap once (at 2x its size, so it stays sharp): a
  // vector picture would be redrawn every time its spot changes as you walk.
  const bongUrls = new Map();
  const bongUrl = (c) => {
    if (bongUrls.has(c)) return bongUrls.get(c);
    // (with its real size: without one a picture is taken as 300 x 150 and the bong squeezed thin)
    const vec = 'data:image/svg+xml,' + encodeURIComponent(SVG(c).replace('<svg ', '<svg width="48" height="112" preserveAspectRatio="none" ')
      .replace('>', '><style>.hxb-bubbles{opacity:0}</style>'));   // (bubbles only show in a hit, on the live drawing)
    bongUrls.set(c, vec);
    const img = new Image();
    img.onload = () => {
      try {
        const cv = document.createElement('canvas'); cv.width = 48 * 2; cv.height = 112 * 2;
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        const png = cv.toDataURL('image/png');
        bongUrls.set(c, png);
        document.querySelectorAll('.hx-bong-held > img.hxh-pic, .hx-bong-floor > img').forEach((im) => { if (im.getAttribute('src') === vec) im.src = png; });
      } catch (_) {}
    };
    img.src = vec;
    return vec;
  };
  const fill = (el, c, live) => {
    el.innerHTML = live
      ? `<svg xmlns="${NS}" preserveAspectRatio="none"><g class="hxh-frame"><g class="hxh-bong">${BONG(c)}</g></g></svg>`
      : `<img class="hxh-pic" alt="" draggable="false" src="${bongUrl(c)}">`;
  };
  const drawHeld = () => {
    const hide = switching();
    for (const h of holds.values()) h.el.style.visibility = hide ? 'hidden' : '';
    if (hide) return;
    const want = carriers();
    for (const [n, h] of holds) {
      const v = want.has(n) ? visualOf(n) : null;
      if (!v || !v.isConnected) { if (!want.has(n)) { letGo(h); holds.delete(n); } continue; }   // (out of sight for now: kept, not rebuilt)
      if (v !== h.v) { letGo(h); holds.delete(n); continue; }
      if (!h.el.isConnected) v.appendChild(h.el);
      remeasure(v);
      const d = dancing(v);
      h.el.style.display = d ? 'none' : '';
      if (d) { h.lift = 0; armDown(h); }
    }
    for (const [n, c] of want) {
      if (holds.has(n) && holds.get(n).c !== c) { letGo(holds.get(n)); holds.delete(n); }
      if (holds.has(n)) { const h = holds.get(n); if (!h.anim && !dancing(h.v)) pose(h); continue; }
      const v = visualOf(n);
      if (!v) continue;
      const el = document.createElement('div');
      el.className = 'hx-bong-held';
      el.setAttribute('data-html2canvas-ignore', 'true');
      fill(el, c, false);
      v.appendChild(el);
      remeasure(v);
      v.classList.add('hx-holding');
      const h = { el, v, c, lift: 0, anim: false };
      holds.set(n, h);
      const sp = v.querySelector('#player-sprite, [data-mp-part="player-sprite"]');
      // Re-placed only when the walking pose really changes.
      h.watch = new MutationObserver(() => {
        if (h.anim || !h.el.isConnected) return;
        const k = frameKey(v);
        if (k === h.key) return;
        h.key = k; pose(h);
      });
      h.watch.observe(v, { attributes: true, attributeFilter: ['style', 'data-pixi-frame'] });
      if (sp) h.watch.observe(sp, { attributes: true, attributeFilter: ['style'] });
      pose(h);
    }
  };
  const draw = () => { drawFloor(); drawHeld(); drawEyes(); };

  document.addEventListener('hexed-bong-state', (e) => {
    try { state = JSON.parse(e.detail) || state; } catch (_) {}
    draw();
  });
  // Someone picked one up or put it down (their saved looks changed).
  new MutationObserver(() => { drawHeld(); drawEyes(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-hexed-looks'] });
  // Keep it in place as the room scrolls, zooms or people come and go, and
  // turned the right way as they walk (cheap).
  setInterval(draw, 400);
  // While eyes are fading in or out, every 50 ms (fine steps, smooth).
  const eyesTick = () => {
    const want = stonedSet();
    let fading = false;
    for (const end of want.values()) { const k = redness(end); if (k > 0 && k < 1) fading = true; }
    if (tinted.size || want.size) drawEyes();
    setTimeout(eyesTick, fading ? 50 : 300);
  };
  eyesTick();
  addEventListener('resize', draw);

  // ---- Click it: walk over, then pick it up ----
  // Your click goes on to the game as usual (so you walk there); once you're
  // next to it, it's yours.
  let wantAt = 0, wantTimer = 0;
  const editing = () => document.body.classList.contains('room-editing') || document.body.classList.contains('mp-locked');
  document.addEventListener('pointerdown', (e) => {
    if (!e.isTrusted || e.button > 0 || !floors.size || editing()) return;
    const pad = 6;
    const hitEl = [...floors.values()].find((el) => { if (!el.isConnected) return false; const r = el.getBoundingClientRect(); return e.clientX >= r.left - pad && e.clientX <= r.right + pad && e.clientY >= r.top - pad && e.clientY <= r.bottom + pad; });
    if (!hitEl) return;
    const wantId = hitEl.dataset.id;
    wantAt = Date.now();
    clearInterval(wantTimer);
    wantTimer = setInterval(() => {
      const b = (state.bongs || []).find((x) => x.id === wantId);
      if (!b || carryingMe() || Date.now() - wantAt > 12000) { clearInterval(wantTimer); return; }
      const f = myFeet();
      if (!f) return;
      const [lx, ly] = toLayer(b.x, b.y);
      if (Math.hypot(f[0] - lx, (f[1] - ly) * 1.6) < avatarH() * 0.55) {
        clearInterval(wantTimer);
        document.dispatchEvent(new CustomEvent('hexed-bong-do', { detail: JSON.stringify({ action: 'pickup', id: wantId }) }));
      }
    }, 200);
  }, true);

  // ---- Your avatar menu: Hit / Put down (holding it), Place / Remove (owner) ----
  let lastHit = 0;
  const hit = () => {
    if (Date.now() - lastHit < 2600) return;
    lastHit = Date.now();
    document.dispatchEvent(new CustomEvent('hexed-puff-show', { detail: JSON.stringify({ by: myName() }) }));
    document.dispatchEvent(new CustomEvent('hexed-puff-send'));
  };
  const act = (action, extra) => document.dispatchEvent(new CustomEvent('hexed-bong-do', { detail: JSON.stringify(Object.assign({ action }, extra || {})) }));
  const closeMenu = () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  const here = () => { const f = myFeet(); return f ? toRoom(f[0], f[1]) : null; };
  const addMenu = (menu) => {
    if (menu.querySelector('.hx-bong-btn')) return;
    const items = [], p0 = here();
    // Bong: on puts your one bong in your hand (a beaker or a straight tube,
    // either one, the first time); off puts it away. While it's in your hand:
    // Hit, Swap bong, and Place bong (on the floor of the pad you're in).
    const holding = carryingMe();
    items.push(['Bong', () => act(holding ? 'unequip' : 'equip', { c: Math.random() < 0.5 ? 0 : 1 }), holding ? 'on' : '']);
    if (holding) {
      items.push(['Hit', hit]);
      const now = designOf(carriers().get(String(myName()).toLowerCase()));
      items.push(['Swap bong', () => document.dispatchEvent(new CustomEvent('hexed-carry', { detail: JSON.stringify({ on: true, c: now ? 0 : 1 }) }))]);
      if (state.pad) items.push(['Place bong', () => { const p = here(); if (p) act('drop', { x: p[0] + 34, y: p[1], c: carriers().get(String(myName()).toLowerCase()) }); }]);
    }
    // The pad owner can clear the floor (only when there's more than one):
    // every bong on it is gone, and their owners can get a new one.
    if (state.mine && (state.bongs || []).length > 1) items.push(['Remove all bongs', () => act('removeAll'), 'wide']);
    items.forEach(([label, fn, cls]) => {
      const x = document.createElement('button');
      x.type = 'button'; x.className = 'hx-bong-btn' + (cls ? ' ' + cls : ''); x.textContent = label;
      if (!fn) { x.disabled = true; x.style.opacity = '.55'; menu.appendChild(x); return; }
      x.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); fn(); closeMenu(); });
      menu.appendChild(x);
    });
  };
  new MutationObserver((recs) => {
    for (const r of recs) for (const n of r.addedNodes) if (n.nodeType === 1 && n.id === 'hexed-look-menu') addMenu(n);
  }).observe(document.body, { childList: true });

  // ---- A hit: raise it, bubbles, then smoke ----
  let fx = null, g2 = null, raf = 0, smoke = [];
  // Facing away, the smoke is drawn on a second canvas just behind that
  // avatar, so the head hides what's behind it.
  let fxB = null, gB = null, backNode = null;
  const canvas = () => {
    if (!fx) {
      fx = document.createElement('canvas');
      fx.setAttribute('data-html2canvas-ignore', 'true');
      g2 = fx.getContext('2d');
    }
    // In the room itself, so it moves and scales with the room.
    const host = layer();
    if (host && fx.parentElement !== host) host.appendChild(fx);
    else if (!host && !fx.isConnected) (document.body || document.documentElement).appendChild(fx);
    const W = host ? host.offsetWidth || innerWidth : innerWidth, H = host ? host.offsetHeight || innerHeight : innerHeight;
    fx.style.cssText = `position:${host ? 'absolute' : 'fixed'};left:0;top:0;width:${W}px;height:${H}px;pointer-events:none;z-index:2147483645;`;
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = Math.round(W * dpr), h = Math.round(H * dpr);
    if (fx.width !== w || fx.height !== h) { fx.width = w; fx.height = h; }
    g2.setTransform(dpr, 0, 0, dpr, 0, 0);
    fx._w = W; fx._h = H;
    if (!fxB) { fxB = document.createElement('canvas'); fxB.setAttribute('data-html2canvas-ignore', 'true'); gB = fxB.getContext('2d'); }
    if (host && fxB.parentElement !== host) host.appendChild(fxB);
    const bz = backNode && backNode.isConnected ? (parseInt(backNode.style.zIndex, 10) || 20) - 1 : -1;
    fxB.style.cssText = `position:${host ? 'absolute' : 'fixed'};left:0;top:0;width:${W}px;height:${H}px;pointer-events:none;z-index:${bz};`;
    if (fxB.width !== w || fxB.height !== h) { fxB.width = w; fxB.height = h; }
    gB.setTransform(dpr, 0, 0, dpr, 0, 0);
    return g2;
  };
  const frame = (t) => {
    raf = 0;
    const g0 = canvas();
    g0.clearRect(0, 0, fx._w, fx._h); gB.clearRect(0, 0, fx._w, fx._h);
    smoke = smoke.filter((p) => t - p.t0 < p.life);
    for (const p of smoke) {
      if (t < p.t0) continue;
      const k = (t - p.t0) / p.life, s = (t - p.t0) / 1000;
      // Out of the mouth first (a small puff pushed out, slowing), then it
      // rises and spreads.
      const out = 1 - Math.exp(-s * 2.2);
      const x = p.x + p.ox * out + p.vx * s * 0.5 + Math.sin(s * 2 + p.ph) * 4 * k;
      const y = p.y + p.oy * out - p.vy * s * s * 0.6;
      const r = p.r0 + p.grow * Math.pow(k, 0.8);
      const g = p.back ? gB : g0;
      const grad = g.createRadialGradient(x, y, 0, x, y, r);
      const a = 0.42 * (1 - k) * Math.min(1, k * 6);
      grad.addColorStop(0, `rgba(232,232,236,${a})`); grad.addColorStop(1, 'rgba(232,232,236,0)');
      g.fillStyle = grad; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
    if (smoke.length) raf = requestAnimationFrame(frame);
    else { g0.clearRect(0, 0, fx._w, fx._h); gB.clearRect(0, 0, fx._w, fx._h); }
  };
  document.addEventListener('hexed-puff-show', (e) => {
    let d = null; try { d = JSON.parse(e.detail); } catch (_) {}
    if (!d) return;
    drawHeld();
    const h = holds.get(String(d.by).toLowerCase());
    if (h && !h.anim && !dancing(h.v)) {
      // Arm up (0.45 s), hold while it bubbles, then back down: 2.2 s.
      h.anim = true;
      fill(h.el, h.c, true);
      h.el.classList.remove('hx-hit'); void h.el.offsetWidth; h.el.classList.add('hx-hit');
      const t0 = performance.now(), D = 2200;
      const step = (t) => {
        const k = (t - t0) / D;
        h.lift = k < 0.2 ? k / 0.2 : k < 0.72 ? 1 : Math.max(0, 1 - (k - 0.72) / 0.28);
        if (h.el.isConnected) pose(h);
        if (k < 1) requestAnimationFrame(step); else { h.lift = 0; h.anim = false; fill(h.el, h.c, false); h.key = ''; if (h.el.isConnected) pose(h); h.el.classList.remove('hx-hit'); }
      };
      requestAnimationFrame(step);
    }
    const v = visualOf(d.by);
    if (!v) return;
    const r = v.getBoundingClientRect();
    if (!r.width) return;
    const away = facingAway(v), m = toBox(frameBox(v), [away ? CELL - MOUTH[0] : MOUTH[0], MOUTH[1]]);
    const kx = r.width / (v.offsetWidth || r.width), ky = r.height / (v.offsetHeight || r.height);
    // The mouth, in the room's own pixels (the room may be scaled or moving).
    const host = layer(), lr = host ? host.getBoundingClientRect() : { left: 0, top: 0, width: 1 };
    const lk = host ? lr.width / (host.offsetWidth || lr.width) : 1;
    const mx = (r.left + m[0] * kx - lr.left) / lk, my = (r.top + m[1] * ky - lr.top) / lk;
    const now = performance.now(), scale = (v.offsetHeight || r.height) / 208;
    if (away) backNode = v.closest('#player, .mp-remote') || v;
    for (let i = 0; i < 22; i++) {
      const dir = (Math.random() - 0.5) * 1.6;      // mostly straight out, a little either way
      smoke.push({ back: away, t0: now + 1400 + i * 45, life: 2200 + Math.random() * 900, x: mx, y: my, ph: Math.random() * 6,
        ox: Math.sin(dir) * (10 + Math.random() * 14) * scale, oy: (3 + Math.random() * 5) * scale,
        vx: (Math.random() - 0.5) * 12 * scale, vy: (14 + Math.random() * 16) * scale, r0: 2.5 * scale, grow: (30 + Math.random() * 26) * scale });
    }
    if (!raf) raf = requestAnimationFrame(frame);
  });
}
function partLookTags() {
  const LOOKS_OK = /^zombie$/;
  // The gun (muzzle to the right; turned to hang down the back) and its sling.
  const GUN = '<svg viewBox="0 0 240 50" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs>' +
    '<linearGradient id="hxgM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4d52"/><stop offset=".5" stop-color="#2f3135"/><stop offset="1" stop-color="#1d1e21"/></linearGradient>' +
    '<linearGradient id="hxgP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#36383b"/><stop offset="1" stop-color="#18191b"/></linearGradient>' +
    '<linearGradient id="hxgB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c3f43"/><stop offset="1" stop-color="#131416"/></linearGradient></defs>' +
    '<g stroke="rgba(8,8,10,.88)" stroke-width=".85" stroke-linejoin="round">' +
    // collapsible stock, butt pad, buffer tube
    '<path d="M6 13.6 L44 16.6 L44 26.4 L36 26.6 L15 34.6 Q8 35.8 6 32.4 Z" fill="url(#hxgP)"/><rect x="2.6" y="13" width="3.8" height="22" rx="1.1" fill="#121314"/>' +
    '<rect x="42" y="18.5" width="22" height="5.5" rx="1" fill="url(#hxgM)"/>' +
    // pistol grip, trigger guard, trigger
    '<path d="M92 28.5 L100 28.5 L97.5 42 Q97 44 94.5 43.6 L90 42.6 Q88.8 42 89.4 40 Z" fill="url(#hxgP)"/>' +
    '<path d="M100 28.5 Q101.5 34 106 33.4 L107.5 28.5" fill="none" stroke="#1b1c1e" stroke-width="1"/><path d="M102.6 28.5 Q102.4 31 103.6 31.8" fill="none" stroke="#2c2e31" stroke-width=".8"/>' +
    // magazine (slight curve)
    '<path d="M112 29 L124 29 Q124.6 39 127.4 47 L117.6 48.6 Q114 39 112 29 Z" fill="url(#hxgP)"/>' +
    // lower + upper receiver, magwell
    '<path d="M62 21.5 L130 21.5 L130 29 L86 29 Q83.5 29 82.5 30.6 L62 28.5 Z" fill="url(#hxgM)"/>' +
    '<rect x="62" y="13.5" width="70" height="8.5" rx="1" fill="url(#hxgM)"/>' +
    '<rect x="96" y="15.5" width="13" height="3.5" rx=".6" fill="#141517"/><rect x="62.5" y="14.5" width="5" height="2" fill="#26282b"/><circle cx="118" cy="19" r="1.4" fill="#26292c"/>' +
    // top rail + rear sight
    '<rect x="64" y="10.3" width="114" height="3.4" fill="#26282c"/>' +
    '<path d="M67 10.3V13.7M72 10.3V13.7M77 10.3V13.7M82 10.3V13.7M87 10.3V13.7M92 10.3V13.7M97 10.3V13.7M102 10.3V13.7M107 10.3V13.7M112 10.3V13.7M117 10.3V13.7M122 10.3V13.7M137 10.3V13.7M142 10.3V13.7M147 10.3V13.7M152 10.3V13.7M157 10.3V13.7M162 10.3V13.7M167 10.3V13.7M172 10.3V13.7" stroke="#141517" stroke-width=".6"/>' +
    '<path d="M70 10.3 L71.5 6.2 L77.5 6.2 L79 10.3 Z" fill="#222428"/>' +
    // slim handguard with slots
    '<rect x="132" y="13.5" width="46" height="12.5" rx="1" fill="url(#hxgM)"/>' +
    '<g fill="#131416" stroke="none"><rect x="136" y="16.5" width="6" height="2.4" rx="1.2"/><rect x="145" y="16.5" width="6" height="2.4" rx="1.2"/><rect x="154" y="16.5" width="6" height="2.4" rx="1.2"/><rect x="163" y="16.5" width="6" height="2.4" rx="1.2"/>' +
    '<rect x="136" y="21" width="6" height="2.2" rx="1.1"/><rect x="145" y="21" width="6" height="2.2" rx="1.1"/><rect x="154" y="21" width="6" height="2.2" rx="1.1"/><rect x="163" y="21" width="6" height="2.2" rx="1.1"/></g>' +
    // gas block + front sight, thin barrel, flash hider
    '<rect x="178" y="16" width="5" height="6.5" fill="#25272b"/><path d="M178.6 16 L179.6 7 L182 7 L182.6 16 Z" fill="#1f2124"/>' +
    '<rect x="183" y="17.6" width="34" height="3" fill="url(#hxgB)"/><rect x="216" y="16.4" width="11" height="5.4" rx=".6" fill="url(#hxgB)"/>' +
    '<path d="M219 16.4V18.4M222 16.4V18.4M225 16.4V18.4" stroke="#0a0b0c" stroke-width=".6"/>' +
    '</g>' +
    // soft highlights
    '<g fill="none" stroke-linecap="round" stroke-width=".6" opacity=".5"><path d="M63 14.4 H131" stroke="#8b9097"/><path d="M133 14.3 H177" stroke="#80868d"/><path d="M9 14.6 L43 17.4" stroke="#5c6066"/><path d="M184 18 H216" stroke="#6c7076"/></g></svg>';
  const STRAP = '<svg viewBox="0 0 120 228" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs>' +
    '<linearGradient id="hxgS" gradientUnits="userSpaceOnUse" x1="38.9" y1="111.2" x2="46.1" y2="105.8"><stop offset="0" stop-color="#2b2a24"/><stop offset=".5" stop-color="#3f3d33"/><stop offset="1" stop-color="#25241f"/></linearGradient></defs>' +
    // From the shoulder steeply across the chest, down to hand height, ending
    // straight down the side of the body, where it goes on behind the arm.
    '<path d="M46.09 105.78 L80 150.54 L80 165.46 L38.91 111.22 Q41.2 106.8 46.09 105.78 Z" fill="url(#hxgS)" stroke="#0e0e0c" stroke-width=".8" stroke-linejoin="round"/>' +
    '<path d="M39.3 110.8 Q41.5 107.2 45.7 106.2" stroke="#0a0a09" stroke-width="2" fill="none" opacity=".6"/>' +
    '<path d="M45.2 106.45 L80 152.4 M39.8 110.55 L80 163.6" stroke="#5b584b" stroke-width=".45" stroke-dasharray="1.4 1.1" fill="none"/>' +
    '<path d="M42.5 108.5 L80 158" stroke="#1d1c18" stroke-width=".5" fill="none" opacity=".7"/>' +
    '<path d="M76 145.26 L80 150.54 L80 165.46 L76 160.18 Z" fill="#0e0d0b" opacity=".38"/>' +
    '<g transform="rotate(52.85 61.25 133.25)"><rect x="55.25" y="128.85" width="12" height="8.8" rx="1" fill="#2b2d31" stroke="#0d0e10" stroke-width=".7"/>' +
    '<rect x="57.25" y="130.85" width="8" height="4.8" rx=".6" fill="none" stroke="#5f646b" stroke-width=".7"/></g></svg>';
  const GUN_URL = 'data:image/svg+xml,' + encodeURIComponent(GUN);
  const STRAP_URL = 'data:image/svg+xml,' + encodeURIComponent(STRAP);
  const picture = (url) => { const im = document.createElement('img'); im.src = url; im.alt = ''; im.draggable = false; im.decoding = 'async'; return im; };
  // Which frame of the game's 6 x 3 picture grid is showing (9-17 face away;
  // 7, 8, 16 and 17 are sitting). Seen from behind? Worked out from which frame of the game's 6 x 3
  // picture grid is showing (frames 9-17 face away).
  const facingAway = (visual) => {
    // The game draws walking avatars from --walk-* values when it can.
    const sp = visual.querySelector('#player-sprite, [data-mp-part="player-sprite"]');
    const pixi = visual.hasAttribute('data-pixi-frame') && visual.style.getPropertyValue('--walk-frame');
    const size = pixi ? visual.style.getPropertyValue('--walk-sheet') : sp && sp.style.backgroundSize;
    const pos = pixi ? visual.style.getPropertyValue('--walk-frame') : sp && sp.style.backgroundPosition;
    const sz = String(size).match(/-?[\d.]+/g), ps = String(pos).match(/-?[\d.]+/g);
    if (!sz || !ps || sz.length < 2 || ps.length < 2) return -1;
    const sw = +sz[0], sh = +sz[1], bx = +ps[0], by = +ps[1];
    if (!(sw > 0 && sh > 0)) return -1;
    const row = Math.round(-by / (sh / 3)), col = Math.floor((visual.offsetWidth / 2 - bx) / (sw / 6));
    return row * 6 + col;
  };
  const arm = (visual, on) => {
    if (!visual) return;
    let gun = visual.querySelector(':scope > .hx-gun');
    if (!on) {
      if (gun) { gun.remove(); visual.querySelectorAll(':scope > .hx-strap').forEach((n) => n.remove()); visual.classList.remove('hx-armed', 'hx-back'); }
      return;
    }
    if (!gun) {
      // Ready-made pictures (drawn once, shared by every avatar), not live
      // drawings that would be redrawn every time a walking avatar repaints.
      gun = document.createElement('div'); gun.className = 'hx-gun'; gun.appendChild(picture(GUN_URL));
      const strap = document.createElement('div'); strap.className = 'hx-strap'; strap.appendChild(picture(STRAP_URL));
      visual.append(gun, strap);
      visual.classList.add('hx-armed');
    }
  };
  const set = (el, fx, visual) => {
    const look = fx && LOOKS_OK.test(fx.look || '') ? fx.look : '';
    if (el.classList.contains('hx-look-zombie') !== (look === 'zombie')) el.classList.toggle('hx-look-zombie', look === 'zombie');
    arm(visual, Boolean(fx && fx.gun === true));
    const tat = Boolean(fx && fx.tat === true);
    if (el.classList.contains('hx-tat') !== tat) el.classList.toggle('hx-tat', tat);
  };
  // Facing: the gun goes over the back (or behind the body), the face marks
  // hide from behind, and the strap sits lower when seated. Worked out the
  // moment the game changes the avatar's frame, not on a timer.
  const face = (v) => {
    if (!v || !v.isConnected || v.dataset.hxDance) return;      // dancing: the pose says which way
    const f = facingAway(v), away = f >= 9, sit = f === 7 || f === 8 || f === 16 || f === 17;
    if (v.classList.contains('hx-back') !== away) v.classList.toggle('hx-back', away);
    if (v.classList.contains('hx-sit') !== sit) v.classList.toggle('hx-sit', sit);
  };
  const watched = new WeakSet();
  const frameWatch = new MutationObserver((recs) => {
    const seen = new Set();
    recs.forEach((r) => { const v = r.target.closest && r.target.closest('#player-visual, [data-mp-part="player-visual"]'); if (v) seen.add(v); });
    seen.forEach(face);
  });
  const watchFrames = (visual) => {
    if (!visual || watched.has(visual)) return;
    watched.add(visual);
    frameWatch.observe(visual, { attributes: true, attributeFilter: ['style'] });
    const sp = visual.querySelector('#player-sprite, [data-mp-part="player-sprite"]');
    if (sp) frameWatch.observe(sp, { attributes: true, attributeFilter: ['style'] });
  };
  const tick = () => {
    let want = null;
    try { want = JSON.parse(document.documentElement.dataset.hexedLooks || 'null'); } catch (_) {}
    want = want || {};
    const ids = want.ids || {}, names = want.names || {};
    const me = document.getElementById('player');
    if (me) set(me, want.self || {}, document.getElementById('player-visual'));
    document.querySelectorAll('#furniture-layer .mp-remote').forEach((el) => {
      const d = el._playerData || {};
      set(el, ids[String(d.id || '')] || names[String(d.name || '').trim().toLowerCase()] || null, el.querySelector('[data-mp-part="player-visual"]'));
    });
    document.querySelectorAll('.hx-armed, :is(#player.hx-look-zombie, #player.hx-tat) #player-visual, .mp-remote:is(.hx-look-zombie, .hx-tat) [data-mp-part="player-visual"]').forEach((v) => { watchFrames(v); face(v); });
    // Tell the zombie pictures part (in Hexed's own sandbox) to dress them now.
    document.dispatchEvent(new CustomEvent('hexed-looks-applied'));
  };
  // Right away when a look changes or a player comes into the room; a slow
  // timer only as a backstop.
  let queued = false;
  const soon = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; tick(); }); } };
  new MutationObserver(soon).observe(document.documentElement, { attributes: true, attributeFilter: ['data-hexed-looks'] });
  const watchRoom = () => {
    const layer = document.getElementById('furniture-layer');
    if (!layer || layer.dataset.hxLookWatch) return;
    layer.dataset.hxLookWatch = '1';
    new MutationObserver((recs) => {
      if (recs.some((r) => [...r.addedNodes].some((n) => n.nodeType === 1 && (n.classList.contains('mp-remote') || n.id === 'player')))) soon();
    }).observe(layer, { childList: true });
  };
  setInterval(() => { watchRoom(); tick(); }, 2000);
  watchRoom();
  tick();

  // ---- Dancing --------------------------------------------------------------
  // While dancing, the game hides the avatar's pictures and draws one of six
  // poses on a canvas of its own, bobbing up and down. So that the gun, the
  // tattoo and the zombie look dance along: the face marks and the gun move with
  // the pose (offsets worked out from the game's own pose sizes), and a zombie's
  // canvas is recoloured. All of it runs only when the game draws a new pose
  // (at most every 300 ms), and each pose's zombie colours are made once.
  const CELL = 887 / 3;                                  // the game's frame height (source px)
  const POSE_H = [283, 276, 283, 282, 274, 280];         // the game's DANCE_SPRITE_FRAMES heights
  const FACE_Y = 107, BODY_Y = 165;                      // tattoo / gun height in a standing frame
  // How far (source px) a point at height y of a standing frame moves in pose p
  // (the game stands each pose on the floor line, the dip squashed 3%).
  const poseShift = (p, y) => {
    const dip = p % 3 === 1, q = dip ? 0.97 : 1, foot = 281 + (dip ? 2 * CELL / 208 : 0);
    return foot - POSE_H[p] * q + q * (y - 5) - y;
  };
  const visualOf = (root) => root.id === 'player' ? document.getElementById('player-visual') : root.querySelector('[data-mp-part="player-visual"]');
  // Which pose is showing: [row, frame] from the game's own key for the frame.
  const poseOf = (root, v) => {
    let c, key = '';
    if (root.id === 'player') {
      if (!root.classList.contains('sprite-dance-active')) return null;
      c = document.getElementById('local-dance-canvas'); key = c && c._danceFrameKey || '';
    } else {
      c = root._danceCanvas;
      if (!c || c.style.display !== 'block') return null;
      key = String(root._danceRenderKey || ''); key = key.slice(key.indexOf('|') + 1);
    }
    if (!c) return null;
    let row = -1, frame = -1;
    try { const k = JSON.parse(key); row = k[0]; frame = k[1]; } catch (_) {}
    if (!(row === 0 || row === 1) || !(frame >= 0 && frame <= 2)) {
      const dp = root.id === 'player' && window.getMiPlanetDancePose && window.getMiPlanetDancePose();
      if (!dp || !dp.dance) return null;
      row = v.classList.contains('hx-back') ? 1 : 0; frame = [0, 1, 2, 1][dp.danceBeat] || 0; key = '';
    }
    return { p: row * 3 + frame, row, c, key };
  };
  // The avatar's real skin and hair colours, read once from its own
  // (un-recoloured) pictures, so while dancing only that skin turns green and
  // only that hair turns grey: never a hat or clothes that happen to be close.
  const colourRefs = new Map();                          // picture -> {r, g, b, L} (null while reading)
  const readRef = (src, box) => {
    const k = src + '|' + box.join(',');   // (box: x, y, w, h in frames, then an optional 'iris')
    if (colourRefs.has(k)) return colourRefs.get(k);
    colourRefs.set(k, null);
    const img = new Image();
    img.onload = () => {
      try {
        const cw = img.naturalWidth / 6, ch = img.naturalHeight / 3;
        const sw = Math.max(1, Math.round(cw * box[2])), sh = Math.max(1, Math.round(ch * box[3]));
        const c = document.createElement('canvas'); c.width = sw; c.height = sh;
        const g = c.getContext('2d');
        g.drawImage(img, cw * box[0], ch * box[1], sw, sh, 0, 0, sw, sh);
        const px = g.getImageData(0, 0, sw, sh).data;
        // The average, plus its dark, middle and light shades (hair has highlights).
        // For eyes, only the coloured part (the iris), not whites or outlines.
        const all = [];
        for (let i = 0; i < px.length; i += 4) {
          if (px[i + 3] <= 200) continue;
          const r = px[i], g2 = px[i + 1], b = px[i + 2];
          if (box[4] === 'iris' && Math.max(r, g2, b) - Math.min(r, g2, b) < 40) continue;
          all.push([r, g2, b, 0.3 * r + 0.59 * g2 + 0.11 * b]);
        }
        if (all.length) {
          const avg = (list) => { const s = list.reduce((a, p) => [a[0] + p[0], a[1] + p[1], a[2] + p[2]], [0, 0, 0]).map((v) => v / list.length); return { r: s[0], g: s[1], b: s[2], L: 0.3 * s[0] + 0.59 * s[1] + 0.11 * s[2] }; };
          all.sort((p, q) => p[3] - q[3]);
          const third = Math.max(1, Math.floor(all.length / 3));
          const ref = avg(all);
          ref.shades = [all.slice(0, third), all.slice(third, 2 * third), all.slice(2 * third)].filter((x) => x.length).map(avg);
          colourRefs.set(k, ref);
        }
      } catch (_) {}
    };
    img.src = new URL(src, location.href).href;
    return null;
  };
  const layerSrc = (root, part) => {
    const l = root.id === 'player' ? document.getElementById('player-' + part) : root.querySelector(`[data-mp-part="player-${part}"]`);
    if (!l) return '';
    const m = /url\(["']?([^"')]+)["']?\)/.exec(l.style.backgroundImage || '');
    return l.dataset.hxSrc || (m && m[1]) || '';
  };
  const refsFor = (root) => {
    const skinSrc = layerSrc(root, 'sprite'), hairSrc = layerSrc(root, 'hair');
    // Everything worn is read too, so nothing worn is ever taken for skin or hair.
    // (Hats are drawn as their own stacked pictures.)
    const hats = [...root.querySelectorAll('.avatar-stacked-hat')].map((h) => {
      const m = /url\(["']?([^"')]+)["']?\)/.exec(h.style.backgroundImage || ''); return m ? m[1] : '';
    });
    const worn = ['hat', 'top', 'outfit', 'mask', 'glasses', 'neck'].map((part) => layerSrc(root, part)).concat(hats).filter(Boolean)
      .map((src) => readRef(src, [0, 0, 6, 3]));             // the whole picture
    return {
      skin: skinSrc ? readRef(skinSrc, [0.47, 0.25, 0.06, 0.04]) : null,          // the cheek, first frame
      hair: hairSrc ? readRef(hairSrc, [0.3, 0.04, 0.4, 0.22]) : null,            // the top of the head
      eyes: layerSrc(root, 'eyes') ? readRef(layerSrc(root, 'eyes'), [0, 0, 6, 3, 'iris']) : null,
      // Underwear shows only with no pants or outfit on: then it turns green
      // like the rest of the body, as it does standing.
      under: skinSrc && !layerSrc(root, 'bottom') && !layerSrc(root, 'outfit') ? readRef(skinSrc, [0.47, 0.715, 0.06, 0.025]) : null,
      worn: worn.filter(Boolean),
      wornPending: worn.some((w) => !w)
    };
  };
  // Zombie colours for a dance pose: each pixel is judged as this avatar's
  // skin or hair by whichever tint it's closer to (and only within range of
  // it); skin goes grey-green, hair dead grey, everything else stays.
  const zPoses = new Map();                              // colours + frame key -> recoloured copy
  const tint = (c) => [(c.r - c.g) / c.L, (c.g - c.b) / c.L];
  const zombieDance = (c, key, refs) => {
    const skin = refs && refs.skin, hair = refs && refs.hair;
    if (!skin || refs.wornPending) return;
    const id = (o) => o ? Math.round(o.r) + ',' + Math.round(o.g) + ',' + Math.round(o.b) : '-';
    const tag = key ? key + '|' + id(skin) + '|' + id(hair) + '|' + id(refs.eyes) + '|' + id(refs.under) + '|' + refs.worn.map(id).join(';') + '|6' : '';
    if (tag && c._hxZ === tag) return;
    const g = c.getContext('2d');
    if (!g || !c.width || !c.height) return;
    const done = tag && zPoses.get(tag);
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (done && done.width === c.width && done.height === c.height) { g.clearRect(0, 0, c.width, c.height); g.drawImage(done, 0, 0); }
    else {
      const im = g.getImageData(0, 0, c.width, c.height), px = im.data;
      const [srg, sgb] = tint(skin);
      const hairTints = hair ? (hair.shades || [hair]).map(tint) : [];
      const wornTints = [].concat(...refs.worn.map((w) => (w.shades || [w]).map(tint)));
      const eyeTints = refs.eyes ? (refs.eyes.shades || [refs.eyes]).map(tint) : [];
      const headBottom = c.height * 0.45;                       // eyes are only ever up here
      const under = refs.under, hipTop = c.height * 0.5, hipBottom = c.height * 0.88;
      for (let i = 0; i < px.length; i += 4) {
        if (px[i + 3] < 40) continue;
        const r = px[i], gg = px[i + 1], b = px[i + 2], L = 0.3 * r + 0.59 * gg + 0.11 * b;
        if (L < 12) continue;
        const rg = (r - gg) / L, gb = (gg - b) / L;
        const ds = Math.hypot(rg - srg, gb - sgb);
        let dh = 9, dw = 9;
        for (const [a, b2] of hairTints) dh = Math.min(dh, Math.hypot(rg - a, gb - b2));
        for (const [a, b2] of wornTints) dw = Math.min(dw, Math.hypot(rg - a, gb - b2));
        // Eyes (the iris colour, in the head): pale, like the zombie's standing eyes.
        if (eyeTints.length && (i / 4 / c.width) < headBottom && Math.max(r, gg, b) - Math.min(r, gg, b) >= 30) {
          let de = 9;
          for (const [a, b2] of eyeTints) de = Math.min(de, Math.hypot(rg - a, gb - b2));
          if (de < 0.25 && de < ds && de < dh && de < dw * 0.8) {
            const v = Math.min(255, L * 1.45 + 30); px[i] = v * 0.96; px[i + 1] = v; px[i + 2] = v * 0.82;
            continue;
          }
        }
        if (under) {
          const y = i / 4 / c.width;
          if (y > hipTop && y < hipBottom && Math.max(r, gg, b) - Math.min(r, gg, b) < 34 && Math.abs(L - under.L) < 70) {
            px[i] = 0.6 * L + 20; px[i + 1] = 0.72 * L + 30; px[i + 2] = 0.45 * L + 10;
            continue;
          }
        }
        if (ds < 0.07 && ds < dh * 0.6 && ds < dw * 0.6 && L > skin.L * 0.5 && L < skin.L * 1.06) {
          px[i] = 0.6 * L + 20; px[i + 1] = 0.72 * L + 30; px[i + 2] = 0.45 * L + 10;
        } else if (hair && dh < 0.2 && dh <= ds * 1.6 && dh < dw * 0.7 && L > hair.L * 0.3 && L < hair.L * 2) {
          const v = L * 0.72 + 18; px[i] = v + 3; px[i + 1] = v; px[i + 2] = v - 2;
        }
      }
      g.putImageData(im, 0, 0);
      if (tag) {
        const copy = document.createElement('canvas'); copy.width = c.width; copy.height = c.height;
        copy.getContext('2d').drawImage(c, 0, 0);
        zPoses.set(tag, copy);
        if (zPoses.size > 48) { const old = zPoses.keys().next().value; zPoses.get(old).width = 0; zPoses.delete(old); }
      }
    }
    c._hxZ = tag || null;
  };
  const setVar = (v, name, val) => { if (v.style.getPropertyValue(name) !== val) v.style.setProperty(name, val); };
  // Read zombies' colours ahead of time, so the first dance pose is already right.
  const readZombieColours = () => document.querySelectorAll('#player.hx-look-zombie, #furniture-layer .mp-remote.hx-look-zombie').forEach(refsFor);
  setInterval(readZombieColours, 1500);
  readZombieColours();
  const danceUpdate = (root) => {
    if (!root || root.nodeType !== 1) return;
    const v = visualOf(root);
    if (!v) return;
    const zombie = root.classList.contains('hx-look-zombie');
    const dressed = zombie || root.classList.contains('hx-tat') || v.classList.contains('hx-armed');
    const d = dressed ? poseOf(root, v) : null;
    if (!d) {
      if (v.dataset.hxDance) {
        delete v.dataset.hxDance;
        v.style.removeProperty('--hx-dy-face'); v.style.removeProperty('--hx-dy-body');
        face(v);                                          // facing back from the standing frame
      }
      return;
    }
    v.dataset.hxDance = '1';
    const k = v.offsetHeight / CELL;
    setVar(v, '--hx-dy-face', (poseShift(d.p, FACE_Y) * k).toFixed(1) + 'px');
    setVar(v, '--hx-dy-body', (poseShift(d.p, BODY_Y) * k).toFixed(1) + 'px');
    if (v.classList.contains('hx-back') !== (d.row === 1)) v.classList.toggle('hx-back', d.row === 1);
    if (zombie) zombieDance(d.c, d.key, refsFor(root));
  };
  // The game says when it has drawn a new pose for you; for other players,
  // right after it draws theirs.
  window.addEventListener('miplanet-avatar-frame', (e) => danceUpdate(e.detail));
  window.addEventListener('miplanet-dance-change', () => danceUpdate(document.getElementById('player')));
  const hookRemote = () => {
    const orig = window.renderMiPlanetRemoteDance;
    if (typeof orig !== 'function' || orig.__hexed) return;
    const wrapped = function (root) { const r = orig.apply(this, arguments); try { danceUpdate(root); } catch (_) {} return r; };
    wrapped.__hexed = true;
    window.renderMiPlanetRemoteDance = wrapped;
  };
  hookRemote();
  setInterval(hookRemote, 5000);
}
function partLooks() {
  if (!CINEMA_DB) return;
  const base = CINEMA_DB.replace(/\/+$/, '');
  const KEY = 'hexed_look';
  let mine = LOOKS[localStorage.getItem(KEY)] ? localStorage.getItem(KEY) : '';
  let gunOn = localStorage.getItem('hexed_gun') === '1';
  let tatOn = localStorage.getItem('hexed_tat') === '1';
  const VIS = (look) => `:is(#player.hx-look-${look} #player-visual, .mp-remote.hx-look-${look} [data-mp-part="player-visual"])`;
  const EYES = (look) => `:is(#player.hx-look-${look} #player-eyes, .mp-remote.hx-look-${look} [data-mp-part="player-eyes"])`;
  const PARTS = (look, parts) => ':is(' + parts.map((x) => `#player.hx-look-${look} #player-${x}, .mp-remote.hx-look-${look} [data-mp-part="player-${x}"]`).join(', ') + ')';
  const css = document.createElement('style');
  css.id = 'hexed-looks-style';
  css.textContent = `
    /* Zombie: grey-green rotting skin, dead grey hair, pale dead eyes, dirty
       torn clothes, cracks and a stitched scar on the face, a slow lurch. */
    ${VIS('zombie')} { transform-origin: 50% 100%; }
    /* Skin, hair, eyes and clothes use zombie copies of their pictures (made
       once by Hexed), so walking and sitting cost nothing extra. */
    ${PARTS('zombie', ['sprite', 'hair', 'facialHair', 'expression', 'eyes', 'top', 'bottom', 'outfit', 'shoes'])}[data-hx-z] { background-image: var(--hx-zimg) !important; }
    ${VIS('zombie')}::after { content: ''; position: absolute; left: 22%; top: 13%; width: 56%; height: 35%; pointer-events: none; z-index: 30;
      background: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none' fill='none' stroke-linecap='round' stroke-linejoin='round'><g stroke='%232e3b1f' stroke-opacity='.85' stroke-width='1.6'><path d='M80 66 L73 74 L78 82 L74 90'/><path d='M14.4 72.7 L34.4 86.7'/><path d='M18.4 70.7 L16.4 79.7 M24.4 74.7 L21.4 83.7 M30.4 78.7 L27.4 87.7'/></g></svg>") center / 100% 100% no-repeat; }
    /* Tat: the anarchy tattoo under the left eye (with or without Zombie). */
    :is(#player.hx-tat #player-visual, .mp-remote.hx-tat [data-mp-part="player-visual"])::before { content: ''; position: absolute; left: 22%; top: 13%; width: 56%; height: 35%;
      pointer-events: none; z-index: 31; background: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><g stroke='%232b333c' stroke-opacity='.82' fill='none' stroke-linecap='round' stroke-linejoin='round' transform='translate(-3.4 -3.4) rotate(-5 22.5 66.5) translate(22.5 66.5) scale(.93) translate(-22.5 -66.5)'><ellipse cx='22.5' cy='66.5' rx='4.9' ry='4.2' stroke-width='1.6'/><path d='M18.1 72.3 L22.5 60.1 L26.9 72.3' stroke-width='1.6'/><path d='M16.7 67.6 L28.3 67.6' stroke-width='1.4'/></g></svg>") center / 100% 100% no-repeat; }
    :is(#player.hx-tat #player-visual, .mp-remote.hx-tat [data-mp-part="player-visual"]).hx-back::before { display: none; }
    /* Face marks don't show from behind. */
    ${VIS('zombie')}.hx-back::after { display: none; }
    /* Dancing: face marks and gun move with the pose (set by Look Tags). */
    ${VIS('zombie')}::after, :is(#player.hx-tat #player-visual, .mp-remote.hx-tat [data-mp-part="player-visual"])::before { translate: 0 var(--hx-dy-face, 0px); }
    .hx-armed > .hx-gun, .hx-armed > .hx-strap { translate: 0 var(--hx-dy-body, 0px); }
    /* The gun: slung on the back at 30 degrees, muzzle down, behind the body
       (or over the back when facing away), with its sling across the body. */
    .hx-armed { isolation: isolate; }
    .hx-armed > .hx-gun { position: absolute; left: 40%; top: 58%; width: 130%; aspect-ratio: 240 / 55; z-index: -1;
      transform: translate(-50%, -50%) rotate(60deg); pointer-events: none; }
    .hx-armed > .hx-strap { position: absolute; inset: 0; z-index: 6; pointer-events: none; }
    .hx-armed.hx-back > .hx-strap { z-index: 39; }
    .hx-armed.hx-sit > .hx-strap { transform-origin: 35% 47%; transform: translateY(5%) scale(.9); }
    .hx-armed.hx-back > .hx-gun { z-index: 40; }
    .hx-armed > .hx-gun img, .hx-armed > .hx-strap img { display: block; width: 100%; height: 100%; pointer-events: none; user-select: none; }
    /* The picker. */
    #hexed-look-menu { position: fixed; z-index: 2147483600; display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding: 7px; border-radius: 12px;
      background: #242424; border: 1px solid #000; box-shadow: 0 0 0 1px #3a3a3a inset, 0 12px 30px rgba(0,0,0,.5);
      transform: translate(-50%, calc(-100% - 10px)); font: 800 13px system-ui, -apple-system, "Segoe UI", Arial, sans-serif; }
    #hexed-look-menu button { padding: 7px 11px; border-radius: 8px; border: 1px solid #000; background: #363636; color: #fff; cursor: pointer; font: inherit; white-space: nowrap; text-align: center; }
    #hexed-look-menu button.wide { grid-column: 1 / -1; }
    #hexed-look-menu button:hover { filter: brightness(1.18); }
    #hexed-look-menu button.on { background: var(--hx-acc, #F07818); }
    /* Matches the Hexed background: white or glass (charcoal above). */
    #hexed-look-menu.light { background: #ffffff; border-color: #cfcfcf; box-shadow: 0 12px 30px rgba(0,0,0,.22); }
    #hexed-look-menu.light button { background: #ececec; color: #242424; border-color: #c4c4c4; }
    #hexed-look-menu.light button.on { background: var(--hx-acc, #F07818); color: #fff; border-color: #000; }
    /* Glass: the same clear frost as Hexed's other Glass panels. */
    #hexed-look-menu.glass { background: rgba(255,255,255,.16); -webkit-backdrop-filter: blur(16px) saturate(115%); backdrop-filter: blur(16px) saturate(115%);
      border-color: #000; box-shadow: 0 8px 24px rgba(0,0,0,.14); }
    #hexed-look-menu.glass button { background: rgba(255,255,255,.16); border-color: #000; color: #fff; text-shadow: 0 0 3px rgba(0,0,0,.75); }
    #hexed-look-menu.glass button.on { background: var(--hx-acc, #F07818); }
    #hexed-look-menu button.emo { font-size: 17px; padding: 4px 10px; }
  `;
  (document.head || document.documentElement).appendChild(css);

  // ---- Zombie pictures: each avatar picture recoloured once, then reused ----
  const ZPART = { sprite: 'skin', hair: 'hair', facialHair: 'hair', expression: 'hair', eyes: 'eyes', top: 'top', bottom: 'bottom', outfit: 'outfit', shoes: 'shoe' };
  const zCache = new Map();            // original url + kind -> Promise<blob url | ''>
  const hash2 = (x, y, sd) => { let h = (x * 374761393 + y * 668265263 + sd * 1442695041) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const noise = (x, y, sd) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash2(xi, yi, sd), b = hash2(xi + 1, yi, sd), c = hash2(xi, yi + 1, sd), d = hash2(xi + 1, yi + 1, sd);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const isSkin = (r, g, b) => r > 70 && r - g >= 14 && r - g <= 100 && g - b >= 10 && g - b <= 95;
  const zombieSkin = (L) => [0.6 * L + 20, 0.72 * L + 30, 0.45 * L + 10];
  const zombify = (url, kind) => {
    const key = kind + '|' + url;
    if (zCache.has(key)) return zCache.get(key);
    const job = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const w = img.naturalWidth, h = img.naturalHeight;
          if (!w || !h || w * h > 16e6) { resolve(''); return; }
          const c = document.createElement('canvas'); c.width = w; c.height = h;
          const g = c.getContext('2d', { willReadFrequently: true });
          g.drawImage(img, 0, 0);
          const im = g.getImageData(0, 0, w, h), px = im.data;
          // The picture is the game's 6 x 3 grid of avatar frames. Grime and
          // tears are placed by where they are inside a frame, so every frame
          // (walking, sitting, turning) has them in the same place.
          const cw = w / 6, ch = h / 3, cell = Math.max(4, cw / 34);
          const cloth = kind === 'top' || kind === 'bottom' || kind === 'outfit';
          // A bite out of the side of one sleeve: found in each frame (the arm
          // swings), at the outer edge of the arm halfway down.
          const bites = [];
          if (kind === 'top' || kind === 'outfit') {
            for (let cell = 0; cell < 9; cell++) {
              const cx0 = Math.floor((cell % 6) * cw), cy0 = Math.floor(Math.floor(cell / 6) * ch);
              const yy = Math.floor(cy0 + ch * 0.565);
              let ex = -1;
              for (let xx = Math.floor(cx0 + cw * 0.85); xx > cx0 + cw * 0.5; xx--) if (px[(yy * w + xx) * 4 + 3] > 60) { ex = xx; break; }
              bites[cell] = ex < 0 ? null : [ex - cx0, yy - cy0];
            }
          }
          for (let y = 0, i = 0; y < h; y++) {
            const ly = y % ch, v = ly / ch;
            for (let x = 0; x < w; x++, i += 4) {
              const lx = x % cw, u = lx / cw;
              if (px[i + 3] === 0) continue;
              const r = px[i], gg = px[i + 1], b = px[i + 2], L = 0.3 * r + 0.59 * gg + 0.11 * b;
              let o;
              if (kind === 'skin') o = zombieSkin(L);
              else if (kind === 'hair') { const v = L * 0.72 + 18; o = [v + 3, v, v - 2]; }
              else if (kind === 'eyes') { const v = Math.min(255, L * 1.45 + 30); o = [v * 0.96, v, v * 0.82]; }
              else if (cloth && isSkin(r, gg, b)) o = zombieSkin(L);
              else {
                // Dirty: a little duller and browner, with grime blotches.
                o = [0.86 * r + 0.08 * gg + 0.02 * b + 3, 0.06 * r + 0.84 * gg + 0.02 * b + 2, 0.04 * r + 0.06 * gg + 0.74 * b];
                const n = noise(lx / (cell * 2.2), ly / (cell * 2.2), 3) * 0.65 + noise(lx / cell, ly / cell, 5) * 0.35;
                const t = Math.max(0, Math.min(1, (n - 0.52) * 2.6)) * 0.62;
                if (t > 0) { o[0] += (62 - o[0]) * t; o[1] += (48 - o[1]) * t; o[2] += (28 - o[2]) * t; }
                // Torn holes: mostly down the legs of the pants (never at the
                // crotch or the middle seam), a few on the chest and belly.
                if (cloth) {
                  // Frames 9-17 of the grid show the avatar from behind: there,
                  // just one tear, low on the right side of the back.
                  const back = Math.floor(y / ch) * 6 + Math.floor(x / cw) >= 9;
                  if (back) {
                    if (kind === 'top' || kind === 'outfit') {
                      const du = (u - 0.565) / 0.03, dv = (v - 0.6) / 0.021, rim = (noise(lx / 2.5, ly / 2.5, 17) - 0.5) * 0.7;
                      if (du * du + dv * dv < 1 + rim) { px[i + 3] = 0; continue; }
                    }
                  }
                  const legs = !back && (kind === 'bottom' || kind === 'outfit') && v > 0.76 && v < 0.89 && Math.abs(u - 0.5) > 0.025;
                  // The chest: five bullet holes (the zombie was shot).
                  const chest = false;
                  if (!back && (kind === 'top' || kind === 'outfit') && v > 0.4 && v < 0.7 && Math.abs(u - 0.5) < 0.2) {
                    const X = (u - 0.5) / 0.06, Y = (v - 0.545) / 0.06, rim = (noise(lx / 2.5, ly / 2.5, 17) - 0.5) * 0.5;
                    if ([[-0.9, -0.4], [0.3, -0.6], [0.8, 0.3], [-0.3, 0.5], [1.3, -0.2]].some(([cx, cy]) => (X - cx) ** 2 + (Y - cy) ** 2 < 0.04 * (1 + rim))) { px[i + 3] = 0; continue; }
                  }
                  if (!back && (kind === 'top' || kind === 'outfit')) {
                    // A rip in the sleeve, halfway down the arm (set in from
                    // the edge, so the arm shows through).
                    const bite = bites[Math.floor(y / ch) * 6 + Math.floor(x / cw)];
                    if (bite) {
                      // (a bullet hole: small and round, a little in from the edge)
                      const rim = (noise(lx / 2.5, ly / 2.5, 19) - 0.5) * 0.35;
                      const bx = (lx - (bite[0] - cw * 0.036)) / (cw * 0.012), by = (ly - bite[1]) / (cw * 0.012);
                      if (bx * bx + by * by < 1 + rim) { px[i + 3] = 0; continue; }
                    }
                  }
                  if (legs || chest) {
                    const tear = noise(lx / (cell * 1.4), ly / (cell * 1.4), 11) * 0.7 + noise(lx / (cell * 0.5), ly / (cell * 0.5), 13) * 0.3;
                    if (tear > (legs ? 0.66 : 0.76)) { px[i + 3] = 0; continue; }
                  }
                }
              }
              px[i] = o[0] < 0 ? 0 : o[0] > 255 ? 255 : o[0];
              px[i + 1] = o[1] < 0 ? 0 : o[1] > 255 ? 255 : o[1];
              px[i + 2] = o[2] < 0 ? 0 : o[2] > 255 ? 255 : o[2];
            }
          }
          g.putImageData(im, 0, 0);
          c.toBlob((blob) => resolve(blob ? URL.createObjectURL(blob) : ''), 'image/png');
        } catch (e) { console.warn('[Hexed] Looks: picture', e.message); resolve(''); }
      };
      img.onerror = () => resolve('');
      img.src = url;
    });
    zCache.set(key, job);
    return job;
  };
  const urlOf = (bg) => { const m = /url\(["']?([^"')]+)["']?\)/.exec(bg || ''); return m ? m[1] : ''; };
  const dressZombies = () => {
    document.querySelectorAll('#player.hx-look-zombie, #furniture-layer .mp-remote.hx-look-zombie').forEach((av) => {
      const layers = av.id === 'player'
        ? [...document.querySelectorAll('#player-visual > [id^="player-"]')].map((l) => [l, l.id.slice(7)])
        : [...av.querySelectorAll('[data-mp-part="player-visual"] > [data-mp-part^="player-"]')].map((l) => [l, l.dataset.mpPart.slice(7)]);
      layers.forEach(([l, part]) => {
        const kind = ZPART[part];
        if (!kind) return;
        const src = urlOf(l.style.backgroundImage);
        if (!src) { if (l.hasAttribute('data-hx-z')) l.removeAttribute('data-hx-z'); return; }
        if (l.dataset.hxSrc === src) return;
        l.dataset.hxSrc = src;
        l.removeAttribute('data-hx-z');
        zombify(new URL(src, location.href).href, kind).then((out) => {
          if (!out || l.dataset.hxSrc !== src) return;
          l.style.setProperty('--hx-zimg', `url("${out}")`);
          l.setAttribute('data-hx-z', '');
        });
      });
    });
  };
  setInterval(dressZombies, 1500);
  document.addEventListener('hexed-looks-applied', () => dressZombies());
  // The lurch: a few set poses a second, not a smooth animation, so a zombie
  // costs no more to draw than anyone else (even while walking).
  const LURCH = [[-7, -2, 0], [-4, -1, -0.4], [-0.5, 0.5, -0.8], [2.5, 1.6, -1], [3, 2, -0.6], [2, 2, 0], [-2.5, 0, 0]];
  const lurching = new Set();
  let lurchStep = 0;
  const lurch = () => {
    if (document.hidden) return;
    lurchStep = (lurchStep + 1) % LURCH.length;
    // (Not while dancing: the dance moves as the game animates it.)
    const now = new Set([...document.querySelectorAll('#player.hx-look-zombie #player-visual, #furniture-layer .mp-remote.hx-look-zombie [data-mp-part="player-visual"]')].filter((v) => !v.dataset.hxDance));
    lurching.forEach((v) => { if (!now.has(v)) { v.style.removeProperty('rotate'); v.style.removeProperty('translate'); lurching.delete(v); } });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    now.forEach((v, i) => {
      const [r, x, y] = LURCH[(lurchStep + i) % LURCH.length];
      v.style.rotate = r + 'deg'; v.style.translate = x + 'px ' + y + 'px';
      lurching.add(v);
    });
  };
  setInterval(lurch, 400);

  const req = (method, path, body) => new Promise((resolve, reject) => {
    const url = base + path, data = body === undefined ? undefined : JSON.stringify(body);
    if (typeof GM_xmlhttpRequest === 'function') {
      GM_xmlhttpRequest({ method, url, data, timeout: 15000, headers: { 'Content-Type': 'application/json' },
        onload: (r) => (r.status >= 200 && r.status < 300 ? resolve(r.responseText) : reject(new Error('HTTP ' + r.status))),
        onerror: () => reject(new Error('network')), ontimeout: () => reject(new Error('timeout')) });
    } else fetch(url, { method, body: data }).then((r) => (r.ok ? resolve(r.text()) : reject(new Error('HTTP ' + r.status))), reject);
  });

  // Who am I: the game's account (ID, when its name matches the one on screen).
  let me = null;
  const myName = () => { const el = document.getElementById('hud-player-name'); const n = el && el.textContent.trim(); return n && n !== 'Player' ? n : ''; };
  const keyFor = (m) => m.id ? 'id_' + String(m.id).replace(/[.#$\[\]\/]/g, '_') : 'n_' + m.name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  const whoAmI = async () => {
    if (me) return me;
    const name = myName();
    if (!name) return null;
    let id = '';
    try {
      const r = await (await fetch('/api/me', { credentials: 'same-origin', cache: 'no-store' })).json();
      const u = (r && r.user) || {};
      if (String(u.name || u.username || '').trim().toLowerCase() === name.toLowerCase()) id = String(u.id || u._id || u.userId || '');
    } catch (_) {}
    me = { id, name };
    return me;
  };
  const publish = async () => {
    const m = await whoAmI();
    if (!m) { setTimeout(publish, 1500); return; }
    const path = `/fx/${keyFor(m)}.json`;
    const body = { name: m.name.slice(0, 40) };
    if (mine) body.look = mine;
    if (gunOn) body.gun = true;
    if (tatOn) body.tat = true;
    if (carrying) body.bong = true;
    if (carrying && carryC >= 0) body.bongc = carryC;
    if (carrying && puffAt) body.puff = { '.sv': 'timestamp' };
    if (stoned > Date.now()) body.stoned = stoned;
    (mine || gunOn || tatOn || carrying || stoned > Date.now() ? req('PUT', path, body) : req('DELETE', path))
      .catch((e) => console.warn('[Hexed] Looks:', e.message));
  };

  // Carrying the bong (it goes everywhere with you, logged out too), and the
  // time of your last hit (everyone with Hexed sees the smoke).
  let carrying = false, puffAt = 0, carryC = -1;
  try { carrying = localStorage.getItem('hexed_bong') === '1'; carryC = Number(localStorage.getItem('hexed_bong_c') ?? -1); } catch (_) {}
  if (!(carryC >= 0 && carryC <= 3)) carryC = -1;
  document.addEventListener('hexed-carry', (e) => {
    let d = null; try { d = JSON.parse(e.detail); } catch (_) {}
    if (!d) return;
    carrying = Boolean(d.on); puffAt = 0;
    if (carrying) carryC = Number(d.c) >= 0 && Number(d.c) <= 3 ? Math.round(Number(d.c)) : -1;
    try { localStorage.setItem('hexed_bong', carrying ? '1' : '0'); localStorage.setItem('hexed_bong_c', String(carryC)); } catch (_) {}
    show(); publish();
  });
  // Every third hit (within half an hour): red eyes for 60 seconds.
  let stoned = 0;
  try { stoned = Number(localStorage.getItem('hexed_stoned')) || 0; } catch (_) {}
  document.addEventListener('hexed-puff-send', () => {
    if (!carrying) return;
    puffAt = Date.now();
    let hits = [];
    try { hits = JSON.parse(localStorage.getItem('hexed_hits') || '[]'); } catch (_) {}
    hits = hits.filter((t) => puffAt - t < 30 * 60000).concat(puffAt).slice(-10);
    if (hits.length >= 3) { stoned = puffAt + 60000; hits = []; }
    try { localStorage.setItem('hexed_hits', JSON.stringify(hits)); localStorage.setItem('hexed_stoned', String(stoned)); } catch (_) {}
    show(); publish();
  });
  const puffSeen = {};
  let fxLoaded = false;

  // Everyone's looks, live from Firebase, handed to the page part.
  let fx = {};
  const show = () => {
    const ids = {}, names = {}, self = String(myName()).trim().toLowerCase();
    Object.entries(fx || {}).forEach(([k, v]) => {
      if (!v) return;
      const e = { look: LOOKS[v.look] ? v.look : '', gun: v.gun === true, tat: v.tat === true, bong: v.bong === true, bongc: typeof v.bongc === 'number' ? v.bongc : -1, stoned: typeof v.stoned === 'number' ? v.stoned : 0 };
      // A new hit by someone else: their smoke.
      if (typeof v.puff === 'number' && puffSeen[k] !== v.puff) {
        const fresh = fxLoaded && puffSeen[k] !== undefined || Date.now() - v.puff < 8000;
        puffSeen[k] = v.puff;
        if (fresh && v.name && String(v.name).trim().toLowerCase() !== self && Math.abs(Date.now() - v.puff) < 15000)
          document.dispatchEvent(new CustomEvent('hexed-puff-show', { detail: JSON.stringify({ by: String(v.name) }) }));
      } else if (puffSeen[k] === undefined) puffSeen[k] = typeof v.puff === 'number' ? v.puff : 0;
      if (!e.look && !e.gun && !e.tat && !e.bong && !(e.stoned > Date.now())) return;
      if (k.indexOf('id_') === 0) ids[k.slice(3)] = e;
      if (v.name) names[String(v.name).trim().toLowerCase()] = e;
    });
    fxLoaded = true;
    document.documentElement.dataset.hexedLooks = JSON.stringify({ self: { look: mine, gun: gunOn, tat: tatOn, bong: carrying, bongc: carryC, stoned }, ids, names });
  };
  const listen = () => {
    try {
      const es = new EventSource(base + '/fx.json');
      const apply = (merge) => (ev) => {
        try {
          const { path, data } = JSON.parse(ev.data);
          const parts = String(path || '/').split('/').filter(Boolean);
          if (!parts.length) fx = merge ? { ...fx, ...(data || {}) } : (data || {});
          else if (data === null && parts.length === 1) delete fx[parts[0]];
          else if (parts.length === 1) fx[parts[0]] = merge ? { ...(fx[parts[0]] || {}), ...data } : data;
          else fx[parts[0]] = { ...(fx[parts[0]] || {}), [parts[1]]: data };
          show();
        } catch (_) {}
      };
      es.addEventListener('put', apply(false));
      es.addEventListener('patch', apply(true));
    } catch (_) {
      setInterval(() => req('GET', '/fx.json').then((t) => { fx = JSON.parse(t) || {}; show(); }).catch(() => {}), 10000);
    }
  };

  // Click yourself: the picker.
  let menu = null;
  const close = () => { if (menu) { menu.remove(); menu = null; } };
  const pick = (what) => {
    if (what === 'zombie') mine = mine === 'zombie' ? '' : 'zombie';
    else if (what === 'gun') gunOn = !gunOn;
    else if (what === 'tat') tatOn = !tatOn;
    else { mine = ''; gunOn = false; tatOn = false; }
    try { localStorage.setItem(KEY, mine); localStorage.setItem('hexed_gun', gunOn ? '1' : '0'); localStorage.setItem('hexed_tat', tatOn ? '1' : '0'); } catch (_) {}
    show(); publish(); close();
  };
  const openMenu = (x, y) => {
    close();
    menu = document.createElement('div');
    menu.id = 'hexed-look-menu';
    menu.setAttribute('data-html2canvas-ignore', 'true');
    let acc = '#F07818';
    try {
      const st = JSON.parse(localStorage.getItem('miplanet_theme_state_v2200') || '{}');
      const presets = { orange: '#F07818', red: '#E04848', blue: '#6AA8E8', green: '#2EA043', purple: '#8B5CF6', pink: '#E07AA5', amber: '#D98A1C', charcoal: '#5a5a5a' };
      acc = st.mode === 'custom' && /^#[0-9a-f]{6}$/i.test(st.customHex || '') ? st.customHex : (presets[st.presetKey] || acc);
      if (st.backgroundMode === 'light' || st.backgroundMode === 'white') menu.classList.add('light');
      else if (st.backgroundMode === 'glass') menu.classList.add('glass');
    } catch (_) {}
    menu.style.setProperty('--hx-acc', acc);
    [['zombie', 'Zombie', mine === 'zombie'], ['gun', 'Gun', gunOn], ['tat', 'Tat', tatOn]].forEach(([what, label, on]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = label;
      if (on) b.classList.add('on');
      b.onclick = (e) => { e.stopPropagation(); pick(what); };
      menu.appendChild(b);
    });

    menu.style.left = Math.max(150, Math.min(innerWidth - 150, x)) + 'px';
    menu.style.top = Math.max(70, y) + 'px';
    document.body.appendChild(menu);
  };
  const editing = () => document.body.classList.contains('room-editing') || document.body.classList.contains('mp-locked') ||
    Boolean(document.querySelector('#ui.editing'));
  // Your avatar, to the pixel: only a click on a pixel your head, torso or
  // arms actually draw (hair, hats and clothes count), never the empty space
  // around you, the gaps under your arms, or your legs. Each picture is read
  // once into a small canvas so the check is instant.
  const hitPics = new Map();
  const hitPic = (url) => {
    let e = hitPics.get(url);
    if (e) return e;
    e = { ready: false };
    hitPics.set(url, e);
    if (hitPics.size > 40) hitPics.delete(hitPics.keys().next().value);
    const img = new Image();
    img.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
        const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
        Object.assign(e, { g, w: c.width, h: c.height, ready: true });
      } catch (_) {}
    };
    img.src = url;
    return e;
  };
  const HIT_PARTS = ['sprite', 'top', 'outfit', 'hair', 'facialHair', 'hat', 'mask', 'glasses', 'neck'];
  const hitLayers = () => {
    const v = document.getElementById('player-visual');
    return v ? HIT_PARTS.map((part) => document.getElementById('player-' + part)).filter(Boolean) : [];
  };
  // Read the pictures ahead of time (pants and shoes too: they tell legs from hands).
  setInterval(() => {
    [...hitLayers(), document.getElementById('player-bottom'), document.getElementById('player-shoes')].forEach((l) => {
      const u = l && ((l.hasAttribute('data-hx-z') && l.dataset.hxSrc) || urlOf(getComputedStyle(l).backgroundImage));
      if (u) hitPic(new URL(u, location.href).href);
    });
  }, 1500);
  const onMe = (x, y) => {
    const v = document.getElementById('player-visual');
    if (!v) return false;
    // Measure without the zombie lurch, then turn the click back the same way.
    const rot = v.style.rotate, tr = v.style.translate;
    if (rot || tr) { v.style.rotate = ''; v.style.translate = ''; }
    const r = v.getBoundingClientRect();
    if (rot || tr) { v.style.rotate = rot; v.style.translate = tr; }
    if (!r.width || !v.offsetWidth || !v.offsetHeight) return false;
    // The game draws avatars a little narrower and taller than their box.
    const kx = r.width / v.offsetWidth, ky = r.height / v.offsetHeight;
    let px = x, py = y;
    const ang = parseFloat(rot) || 0;
    if (ang) {
      const ox = r.left + r.width / 2, oy = r.bottom, a = -ang * Math.PI / 180, dx = px - ox, dy = py - oy;
      px = ox + dx * Math.cos(a) - dy * Math.sin(a); py = oy + dx * Math.sin(a) + dy * Math.cos(a);
    }
    const t = String(tr || '').match(/-?[\d.]+/g);
    if (t) { px -= +t[0] * kx; py -= +(t[1] || 0) * ky; }
    const lx = (px - r.left) / kx, ly = (py - r.top) / ky;
    const hu = lx / v.offsetWidth - 0.5, hv = ly / v.offsetHeight;
    if (lx < 0 || ly < 0 || lx > v.offsetWidth || hv > 0.8) return false;
    let anyReady = false;
    // Is this layer's picture solid at the click?
    const solid = (l) => {
      if (!l) return false;
      const cs = getComputedStyle(l);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      // Zombie pictures have rips; judge by the original picture.
      const u = (l.hasAttribute('data-hx-z') && l.dataset.hxSrc) || urlOf(cs.backgroundImage);
      if (!u) return false;
      const pic = hitPic(new URL(u, location.href).href);
      if (!pic.ready) return false;
      anyReady = true;
      const sz = String(cs.backgroundSize).match(/-?[\d.]+/g), ps = String(cs.backgroundPosition).match(/-?[\d.]+/g);
      if (!sz || !ps) return false;
      const sw = +sz[0], sh = +(sz[1] || sz[0]);
      const ix = Math.floor((lx - l.offsetLeft - +ps[0]) / sw * pic.w), iy = Math.floor((ly - l.offsetTop - +(ps[1] || 0)) / sh * pic.h);
      if (ix < 0 || iy < 0 || ix >= pic.w || iy >= pic.h) return false;
      try { return pic.g.getImageData(ix, iy, 1, 1).data[3] > 60; } catch (_) { return false; }
    };
    if (hv > 0.72) {
      // Low down only the hands count: bare skin, not under pants or shoes.
      const part = (n) => document.getElementById('player-' + n);
      // (Some tops draw the hands themselves, past the sleeve.)
      if (Math.abs(hu) > 0.1 && (solid(part('sprite')) || solid(part('top'))) && !solid(part('bottom')) && !solid(part('shoes'))) return true;
      if (anyReady) return false;
    } else {
      for (const l of hitLayers()) if (solid(l)) return true;
    }
    // Pictures not read yet (just after loading): the middle of the body only.
    if (!anyReady) { const u = lx / v.offsetWidth, w = ly / v.offsetHeight; return u > 0.32 && u < 0.68 && w > 0.12 && w < 0.7; }
    return false;
  };
  const onPress = (e) => {
    if (menu && menu.contains(e.target)) return;
    // Only a click that lands on the room itself (not a shop, panel, button
    // or anything else drawn over your avatar).
    const onRoom = e.target && e.target.closest && e.target.closest('#room-angle-scene') &&
      !e.target.closest('#ui, .mp-ui, .catalog-modal, #top-hud, #bottom-nav, #hexed-cinema, #hexed-cinema-wall, button, a, input');
    if (e.button > 0 || editing() || !onRoom || !onMe(e.clientX, e.clientY)) { if (e.type === 'pointerdown') close(); return; }
    e.preventDefault(); e.stopPropagation();           // don't walk there
    if (e.type !== 'pointerdown') return;
    if (menu) { close(); return; }
    const r = document.getElementById('player-visual').getBoundingClientRect();
    openMenu(r.left + r.width / 2, r.top + r.height * 0.08);
  };
  ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach((t) => document.addEventListener(t, onPress, true));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  show();
  if (mine || gunOn || tatOn || carrying || stoned > Date.now()) publish();
  listen();
}

function partPreviewGuard() {
  if (window.__hexedPreviewGuard) return;
  window.__hexedPreviewGuard = true;
  const clean = (doc) => {
    try {
      const root = doc.documentElement;
      [...root.classList].forEach((c) => { if (/^mp-perf-/.test(c)) root.classList.remove(c); });
      doc.querySelectorAll('#hexed-cinema-wall, #hexed-cinema, #hexed-cinema-wall-style').forEach((n) => n.remove());
    } catch (_) {}
  };
  const wrap = (fn) => {
    if (typeof fn !== 'function' || fn.__hexedWrapped) return fn;
    const wrapped = function (el, opts) {
      const o = Object.assign({}, opts || {});
      const theirs = o.onclone;
      o.onclone = function (doc, clone) { clean(doc); if (typeof theirs === 'function') return theirs.apply(this, arguments); };
      return fn.call(this, el, o);
    };
    wrapped.__hexedWrapped = true;
    return wrapped;
  };
  // html2canvas may already be on the page, or arrive later.
  let current = wrap(window.html2canvas);
  try {
    Object.defineProperty(window, 'html2canvas', {
      configurable: true, enumerable: true,
      get() { return current; },
      set(v) { current = wrap(v); }
    });
  } catch (_) { if (window.html2canvas) window.html2canvas = current; }
}

/* ==========================================================================
 * CINEMA – watch YouTube together in a pad
 * The pad's owner gets a "Watch together" button there: paste a YouTube link,
 * then play, pause, skip or stop. Everyone with Hexed in that pad sees it in a
 * floating window (move, resize, minimise, mute), in sync, late arrivals too.
 * Sync goes through a Firebase Realtime Database (cinema/CINEMA-SETUP.md); only
 * the video, play/pause, position and a timestamp are shared. "Only the owner
 * controls it" is enforced by this script, so an edited copy could fake it.
 * ========================================================================== */
// Firebase Realtime Database URL, e.g. https://your-project-default-rtdb.firebaseio.com
const CINEMA_DB = 'https://hexed-cinema-default-rtdb.firebaseio.com';
function partCinema() {
  if (document.documentElement.dataset.hexedCinema) return;
  document.documentElement.dataset.hexedCinema = '1';
  const DB = CINEMA_DB;

  const log = (...a) => { try { console.info('[Hexed] Cinema:', ...a); } catch (_) {} };
  const store = {
    get: (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }
  };

  // ---- Network -------------------------------------------------------------------
  const base = DB.replace(/\/+$/, '');
  const req = (method, path, body) => new Promise((resolve, reject) => {
    const url = base + path;
    const data = body === undefined ? undefined : JSON.stringify(body);
    const done = (status, text) => {
      if (status >= 200 && status < 300) { try { resolve(text ? JSON.parse(text) : null); } catch (_) { resolve(null); } }
      else reject(new Error('HTTP ' + status + ' ' + String(text || '').slice(0, 120)));
    };
    if (typeof GM_xmlhttpRequest === 'function') {
      GM_xmlhttpRequest({
        method, url, data, timeout: 15000, anonymous: true, headers: { 'Content-Type': 'application/json' },
        onload: (r) => done(r.status, r.responseText),
        onerror: () => reject(new Error('network error')),
        ontimeout: () => reject(new Error('timeout'))
      });
    } else {
      fetch(url, { method, body: data, headers: { 'Content-Type': 'application/json' }, cache: 'no-store' })
        .then(async (r) => done(r.status, await r.text()), reject);
    }
  });

  // One clock for everyone, so a video is at the same second on every screen.
  let clockOffset = 0;
  const serverNow = () => Date.now() + clockOffset;
  const syncClock = async () => {
    const id = Math.random().toString(36).slice(2, 12);
    let best = null;
    for (let i = 0; i < 3; i++) {
      const t0 = Date.now();
      try {
        const ts = await req('PUT', `/cinema_clock/${id}.json`, { '.sv': 'timestamp' });
        const t1 = Date.now();
        if (typeof ts === 'number' && (!best || t1 - t0 < best.rtt)) best = { rtt: t1 - t0, off: ts - (t0 + t1) / 2 };
      } catch (e) { log('clock:', e.message); }
    }
    req('DELETE', `/cinema_clock/${id}.json`).catch(() => {});
    if (best) clockOffset = best.off;
  };

  // ---- Where am I -------------------------------------------------------------------
  // The room panel reads "Current pad: NAME, owned by OWNER"; its properties
  // button says "View my properties" in your own pad.
  const hash = (s) => {
    let a = 0x811c9dc5, b = 0x9747b28c;
    for (const ch of s) { const c = ch.codePointAt(0); a = Math.imul(a ^ c, 16777619); b = Math.imul(b ^ c, 2246822507); }
    return (a >>> 0).toString(36) + (b >>> 0).toString(36);
  };
  const currentRoom = () => {
    const panel = document.getElementById('current-room-panel');
    if (!panel || panel.hidden || document.body.classList.contains('mp-locked')) return null;
    const m = /^Current pad: (.*?)(?:, owned by (.+))?$/.exec(panel.getAttribute('aria-label') || '');
    if (!m) return null;
    const title = m[1].trim(), owner = (m[2] || '').trim();
    const mine = Boolean(panel.querySelector('[aria-label*="View my properties"]'));
    return { title, owner, mine, key: hash((owner + '|' + title).toLowerCase()) };
  };

  // Each player's own sound and picture choices (saved on this device).
  const prefs = Object.assign({ vol: 80, muted: false, yt: false, cc: false, fit: false }, store.get('hexed_cinema_prefs') || {});
  const ccLang = String(navigator.language || 'en').slice(0, 2).toLowerCase();
  const savePrefs = () => store.set('hexed_cinema_prefs', prefs);

  const applyCaptions = () => {
    if (prefs.cc) { player.cmd('loadModule', ['captions']); player.cmd('setOption', ['captions', 'track', { languageCode: ccLang }]); }
    else player.cmd('unloadModule', ['captions']);
  };

  // ---- YouTube ------------------------------------------------------------------------
  const videoIdOf = (text) => {
    const s = String(text || '').trim();
    const m = /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/|v\/))([A-Za-z0-9_-]{11})/.exec(s) ||
      /^([A-Za-z0-9_-]{11})$/.exec(s);
    return m ? m[1] : '';
  };
  const fmt = (t) => {
    t = Math.max(0, Math.floor(t || 0));
    const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0');
  };
  // ---- Other links: Vimeo, Internet Archive, Twitch, video files ------------------------
  // What's on (v) is a YouTube id, or "vm:<id>[:<hash>]", "ia:<item>/<file>",
  // "tw:<channel>", "twv:<video id>" or "url:<https link to a video file>".
  const validV = (v) => typeof v === 'string' && v.length <= 500 &&
    (/^[A-Za-z0-9_-]{11}$/.test(v) || /^(vm|ia|tw|twv|url):\S+$/.test(v));
  const kindOf = (v) => { const m = /^(vm|ia|tw|twv|url):/.exec(String(v || '')); return m ? m[1] : 'yt'; };
  const keyOfV = (v) => String(v).slice(String(v).indexOf(':') + 1);
  const getJson = (url) => new Promise((resolve, reject) => {
    const done = (t) => { try { resolve(JSON.parse(t)); } catch (e) { reject(e); } };
    if (typeof GM_xmlhttpRequest === 'function') {
      GM_xmlhttpRequest({ method: 'GET', url, timeout: 15000, anonymous: true, onload: (r) => (r.status >= 200 && r.status < 300 ? done(r.responseText) : reject(new Error('HTTP ' + r.status))), onerror: () => reject(new Error('network')), ontimeout: () => reject(new Error('timeout')) });
    } else fetch(url, { credentials: 'omit' }).then((r) => (r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status)))).then(done, reject);
  });
  const mediaUrl = (v) => {
    const k = kindOf(v), rest = keyOfV(v);
    if (k === 'url') return rest;
    const i = rest.indexOf('/');
    return 'https://archive.org/download/' + encodeURIComponent(rest.slice(0, i)) + '/' + rest.slice(i + 1).split('/').map(encodeURIComponent).join('/');
  };
  const fileName = (u) => { try { return decodeURIComponent(new URL(u).pathname.split('/').pop()).replace(/\.[a-z0-9]+$/i, ''); } catch (_) { return 'Video'; } };

  // (Stremio support was removed in 6.2.122; clear what it saved on this device.)
  try { localStorage.removeItem('hexed_cinema_stremio_addons'); } catch (_) {}
  // A title for anything that isn't YouTube (YouTube says its own).
  const titleFor = async (v) => {
    const k = kindOf(v), rest = keyOfV(v);
    try {
      if (k === 'vm') { const [id, h] = rest.split(':'); return String((await getJson('https://vimeo.com/api/oembed.json?url=' + encodeURIComponent('https://vimeo.com/' + id + (h ? '/' + h : '')))).title || ''); }
      if (k === 'ia') { const t = (await getJson('https://archive.org/metadata/' + encodeURIComponent(rest.split('/')[0]) + '/metadata/title')).result; return String(Array.isArray(t) ? t[0] : t || ''); }
    } catch (_) {}
    if (k === 'tw') return rest + ' (live)';
    if (k === 'twv') return 'Twitch video';
    if (k === 'ia') return rest.split('/')[0];
    if (k === 'url') return fileName(rest);
    return '';
  };
  // A pasted link -> { v, title }, { error }, or null (not a link we play).
  const parseLink = async (text) => {
    const s = String(text || '').trim();
    const yt = videoIdOf(s);
    if (yt) return { v: yt, title: '' };
    let u; try { u = new URL(s); } catch (_) { return null; }
    if (!/^https?:$/.test(u.protocol)) return null;
    const host = u.hostname.replace(/^(www|m)\./, '');
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const m = /\/(\d{5,12})(?:\/([0-9a-f]{6,20}))?\/?$/.exec(u.pathname.replace(/\/embed$/, ''));
      if (!m) return { error: 'That link isn’t a video.' };
      const h = m[2] || u.searchParams.get('h') || '';
      const v = 'vm:' + m[1] + (/^[0-9a-f]{6,20}$/.test(h) ? ':' + h : '');
      return { v, title: await titleFor(v) };
    }
    if (host === 'archive.org') {
      const m = /^\/(?:details|embed|download)\/([^/?#]+)(?:\/(.+?))?\/?$/.exec(u.pathname);
      if (!m) return { error: 'That link isn’t a video.' };
      const item = decodeURIComponent(m[1]);
      let file = m[2] ? decodeURIComponent(m[2]) : '';
      let meta = null;
      try { meta = await getJson('https://archive.org/metadata/' + encodeURIComponent(item)); } catch (_) {}
      if (!meta || !Array.isArray(meta.files)) return { error: 'Couldn’t open that link. Try again.' };
      const vids = meta.files.filter((f) => /\.(mp4|m4v|webm|ogv)$/i.test(f.name || ''));
      if (!vids.some((f) => f.name === file)) {
        const pick = vids.find((f) => /h\.264/i.test(f.format || '')) || vids.find((f) => /mpeg4/i.test(f.format || '')) ||
          vids.find((f) => /\.mp4$/i.test(f.name)) || vids[0];
        if (!pick) return { error: 'There’s no video on that page.' };
        file = pick.name;
      }
      const t = meta.metadata && meta.metadata.title;
      return { v: 'ia:' + item + '/' + file, title: String(Array.isArray(t) ? t[0] : t || item) };
    }
    if (host === 'twitch.tv') {
      const vm = /^\/videos\/(\d+)/.exec(u.pathname);
      if (vm) return { v: 'twv:' + vm[1], title: 'Twitch video' };
      const cm = /^\/([A-Za-z0-9_]{3,25})\/?$/.exec(u.pathname);
      if (cm) return { v: 'tw:' + cm[1].toLowerCase(), title: cm[1] + ' (live)' };
      return { error: 'That link isn’t a video or a channel.' };
    }
    if (/\.(mp4|m4v|webm|ogv|mov)$/i.test(u.pathname)) {
      if (u.protocol !== 'https:') return { error: 'That link has to start with https://' };
      if (u.href.length > 480) return { error: 'That link is too long.' };
      return { v: 'url:' + u.href, title: fileName(u.href) };
    }
    return null;
  };
  const hms = (t) => { t = Math.max(0, Math.floor(t)); return Math.floor(t / 3600) + 'h' + Math.floor((t % 3600) / 60) + 'm' + (t % 60) + 's'; };
  const frameFor = (src, controls) => {
    const f = document.createElement('iframe');
    f.src = src;
    f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    f.setAttribute('frameborder', '0');
    f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;background:#000;pointer-events:' + (controls ? 'auto' : 'none');
    return f;
  };

  const player = {
    iframe: null, vid: '', time: 0, timeAt: 0, state: -1, duration: 0, title: '', muted: false,
    heard: false, error: 0, listenTimer: 0, controls: false, soundSet: false,
    kind: 'yt', media: null, frame: null,
    rate: 1,
    now() { return this.time + (this.state === 1 ? (performance.now() - this.timeAt) / 1000 * this.rate : 0); },
    // Speed up or slow down a little (to catch up without jumping).
    // (YouTube and video files only: Vimeo and Twitch just jump when far off.)
    setRate(r) {
      if (r === this.rate || !(this.kind === 'yt' || this.media)) return;
      this.time = this.now(); this.timeAt = performance.now(); this.rate = r;
      if (this.kind === 'yt') this.cmd('setPlaybackRate', [r]);
      else if (this.media) { try { this.media.playbackRate = r; } catch (_) {} }
    },
    cmd(func, args = []) {
      if (this.kind !== 'yt') { this.extCmd(func, args); return; }
      try { this.iframe && this.iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), '*'); } catch (_) {}
    },
    load(host, vid, start, playing, controls) {
      this.unload();
      this.vid = vid; this.time = start; this.timeAt = performance.now(); this.state = -1; this.heard = false;
      this.error = 0; this.duration = 0; this.title = ''; this.controls = Boolean(controls); this.soundSet = false;
      this.muted = prefs.muted; this.rate = 1;
      this.kind = kindOf(vid);
      if (this.kind !== 'yt') { this.extLoad(host, vid, start, playing, controls); return; }
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${vid}?enablejsapi=1&autoplay=${playing ? 1 : 0}&controls=${controls ? 1 : 0}&disablekb=${controls ? 0 : 1}` +
        `&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&start=${Math.floor(start)}&origin=${encodeURIComponent(location.origin)}` +
        (this.muted ? '&mute=1' : '') +
        // Subtitles are each player's choice, off unless they turn them on.
        `&cc_load_policy=${prefs.cc ? 1 : 0}&cc_lang_pref=${ccLang}`;
      f.allow = 'autoplay; encrypted-media; picture-in-picture';
      // YouTube refuses players that don't say which site they're on (Error
      // 153), and the game tells browsers not to say. Just for this frame,
      // send the site name (miplanetgame.com, never the full address).
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      f.title = 'YouTube video';
      f.setAttribute('frameborder', '0');
      f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;background:#000;pointer-events:' + (controls ? 'auto' : 'none');
      host.appendChild(f);
      this.iframe = f;
      this.fitYouTube();
      let tries = 0;
      this.listenTimer = setInterval(() => {
        if (this.heard || ++tries > 60) { clearInterval(this.listenTimer); return; }
        try { f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'hexed-cinema', channel: 'widget' }), '*'); } catch (_) {}
      }, 250);
    },
    // "Fit" (each player's own choice): YouTube lays itself out as a full-size
    // 1280x720 player, scaled down to the screen, so its small-player layout
    // never cuts the picture off (and it picks a sharper quality). Off: YouTube
    // fills the screen as before. Cheap: only writes when the size changes.
    fitYouTube() {
      const f = this.kind === 'yt' && this.iframe;
      if (!f || !f.parentElement) return;
      const host = f.parentElement, w = host.clientWidth, h = host.clientHeight;
      const key = prefs.fit && w && h ? w + 'x' + h : '';
      if (f._fit === key) return;
      f._fit = key;
      if (!key) { f.style.width = '100%'; f.style.height = '100%'; f.style.left = '0'; f.style.top = '0'; f.style.transform = ''; return; }
      const VW = 1280, VH = 720, k = Math.min(w / VW, h / VH);
      f.style.width = VW + 'px'; f.style.height = VH + 'px';
      f.style.left = (w - VW * k) / 2 + 'px'; f.style.top = (h - VH * k) / 2 + 'px';
      f.style.right = 'auto'; f.style.bottom = 'auto';
      f.style.transformOrigin = '0 0'; f.style.transform = 'scale(' + k + ')';
    },
    unload() {
      clearInterval(this.listenTimer);
      if (this.media) { try { this.media.pause(); this.media.removeAttribute('src'); this.media.load(); } catch (_) {} }
      if (this.iframe) this.iframe.remove();
      this.iframe = null; this.media = null; this.frame = null; this.vid = ''; this.state = -1;
    },
    // Everything that isn't YouTube plays in a box of its own; the box stands
    // in for the YouTube frame, so the rest of Hexed treats them all alike.
    extLoad(host, vid, start, playing, controls) {
      const box = document.createElement('div');
      box.style.cssText = 'position:absolute;inset:0;background:#000;pointer-events:' + (controls ? 'auto' : 'none');
      host.appendChild(box);
      this.iframe = box;
      const k = this.kind;
      titleFor(vid).then((t) => { if (this.vid === vid && t) { this.title = t; ui.refresh(); } });
      if (k === 'ia' || k === 'url') {
        const m = document.createElement('video');
        m.preload = 'auto'; m.playsInline = true; m.muted = this.muted; m.volume = prefs.vol / 100;
        m.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;background:#000;object-fit:contain';
        const tick = () => { this.time = m.currentTime; this.timeAt = performance.now(); };
        m.addEventListener('loadedmetadata', () => {
          this.heard = true;
          if (isFinite(m.duration)) this.duration = m.duration;
          if (Math.abs(m.currentTime - start) > 1) m.currentTime = start;
          tick(); if (this.state === -1) this.state = m.paused ? 2 : 1;
        });
        m.addEventListener('durationchange', () => { if (isFinite(m.duration) && m.duration > 0) this.duration = m.duration; });
        m.addEventListener('timeupdate', tick);
        m.addEventListener('seeked', tick);
        m.addEventListener('playing', () => { tick(); this.state = 1; });
        m.addEventListener('pause', () => { tick(); this.state = m.ended ? 0 : 2; });
        m.addEventListener('waiting', () => { if (!m.paused) this.state = 3; });
        m.addEventListener('ended', () => { tick(); this.state = 0; });
        m.addEventListener('volumechange', () => { this.muted = m.muted; });
        m.addEventListener('error', () => { this.error = 1; ui.refresh(); });
        m.src = mediaUrl(vid) + (start > 0 ? '#t=' + Math.floor(start) : '');
        box.appendChild(m);
        this.media = m;
        if (playing) m.play().catch(() => {});
        return;
      }
      if (k === 'vm') {
        const [id, h] = keyOfV(vid).split(':');
        const f = frameFor(`https://player.vimeo.com/video/${id}?${h ? 'h=' + h + '&' : ''}autoplay=${playing ? 1 : 0}&muted=${this.muted ? 1 : 0}` +
          `&controls=${controls ? 1 : 0}&title=0&byline=0&portrait=0&dnt=1&playsinline=1&autopause=0#t=${Math.floor(start)}s`, controls);
        f.title = 'Video';
        box.appendChild(f);
        this.frame = f;
        return;
      }
      // Twitch: no remote control, so pausing takes the picture down and
      // playing puts it back (a saved video starts at the right second).
      this.heard = true;
      this.twShow(playing, start);
    },
    twShow(playing, at) {
      const box = this.iframe;
      if (!box) return;
      box.replaceChildren();
      this.frame = null;
      this.state = playing ? 1 : 2; this.time = at; this.timeAt = performance.now();
      if (!playing) return;
      const key = keyOfV(this.vid), parent = encodeURIComponent(location.hostname);
      const src = this.kind === 'twv'
        ? `https://player.twitch.tv/?video=v${key}&time=${hms(at)}&parent=${parent}&autoplay=true&muted=${this.muted}`
        : `https://player.twitch.tv/?channel=${encodeURIComponent(key)}&parent=${parent}&autoplay=true&muted=${this.muted}`;
      const f = frameFor(src, false);
      f.title = 'Twitch';
      box.appendChild(f);
      this.frame = f;
    },
    vmPost(method, value) {
      try { this.frame && this.frame.contentWindow.postMessage(JSON.stringify(value === undefined ? { method } : { method, value }), 'https://player.vimeo.com'); } catch (_) {}
    },
    extCmd(func, args) {
      const k = this.kind, a = args[0];
      if (this.media) {
        const m = this.media;
        if (func === 'playVideo') m.play().catch(() => {});
        else if (func === 'pauseVideo') m.pause();
        else if (func === 'seekTo') { try { m.currentTime = a; } catch (_) {} this.time = a; this.timeAt = performance.now(); }
        else if (func === 'setVolume') m.volume = Math.max(0, Math.min(1, a / 100));
        else if (func === 'mute') m.muted = true;
        else if (func === 'unMute') m.muted = false;
        return;
      }
      if (k === 'vm') {
        if (func === 'playVideo') this.vmPost('play');
        else if (func === 'pauseVideo') this.vmPost('pause');
        else if (func === 'seekTo') { this.vmPost('setCurrentTime', a); this.time = a; this.timeAt = performance.now(); }
        else if (func === 'setVolume') this.vmPost('setVolume', Math.max(0, Math.min(1, a / 100)));
        else if (func === 'mute') { this.vmPost('setMuted', true); this.muted = true; }
        else if (func === 'unMute') { this.vmPost('setMuted', false); this.muted = false; }
        return;
      }
      if (k === 'tw' || k === 'twv') {
        if (func === 'playVideo' && this.state !== 1) this.twShow(true, this.now());
        else if (func === 'pauseVideo' && this.state === 1) this.twShow(false, this.now());
        else if (func === 'seekTo') {
          if (k === 'twv' && this.state === 1 && Math.abs(a - this.now()) > 3) this.twShow(true, a);
          else { this.time = a; this.timeAt = performance.now(); }
        } else if ((func === 'mute' || func === 'unMute') && this.muted !== (func === 'mute')) {
          this.muted = func === 'mute';
          if (this.state === 1) this.twShow(true, this.now());
        }
      }
    }
  };
  // Vimeo's player talks back the same way YouTube's does.
  window.addEventListener('message', (e) => {
    if (player.kind !== 'vm' || !player.frame || e.source !== player.frame.contentWindow) return;
    let d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (_) { return; }
    if (!d || typeof d !== 'object') return;
    const tick = (t) => { player.time = t; player.timeAt = performance.now(); };
    if (d.event === 'ready') {
      player.heard = true;
      ['timeupdate', 'play', 'pause', 'ended', 'bufferstart', 'bufferend', 'error', 'seeked'].forEach((ev) => player.vmPost('addEventListener', ev));
      player.vmPost('getDuration'); player.vmPost('getVideoTitle');
      player.vmPost('setVolume', prefs.muted ? 0 : prefs.vol / 100);
      if (player.state === -1) player.state = 2;
      return;
    }
    if (d.method === 'getDuration' && typeof d.value === 'number') { player.duration = d.value; return; }
    if (d.method === 'getVideoTitle' && d.value) { player.title = String(d.value); ui.refresh(); return; }
    const data = d.data || {};
    if (typeof data.seconds === 'number') tick(data.seconds);
    if (typeof data.duration === 'number' && data.duration > 0) player.duration = data.duration;
    if (d.event === 'play' || d.event === 'bufferend') player.state = 1;
    else if (d.event === 'pause') player.state = 2;
    else if (d.event === 'ended') player.state = 0;
    else if (d.event === 'bufferstart') player.state = 3;
    else if (d.event === 'error') { player.error = 1; ui.refresh(); }
  });
  window.addEventListener('message', (e) => {
    if (player.kind !== 'yt' || !player.iframe || e.source !== player.iframe.contentWindow) return;
    let d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (_) { return; }
    if (!d || typeof d !== 'object') return;
    player.heard = true;
    if (!player.soundSet) {
      player.soundSet = true;
      player.cmd('setVolume', [prefs.vol]);
      player.cmd(prefs.muted ? 'mute' : 'unMute');
      applyCaptions();
    }
    if (d.event === 'onError') { player.error = Number(d.info) || 1; ui.refresh(); return; }
    const info = d.info || {};
    if (typeof info.currentTime === 'number') { player.time = info.currentTime; player.timeAt = performance.now(); }
    if (typeof info.playerState === 'number') player.state = info.playerState;
    if (typeof info.duration === 'number' && info.duration > 0) player.duration = info.duration;
    if (typeof info.muted === 'boolean') player.muted = info.muted;
    if (info.videoData && info.videoData.title) player.title = info.videoData.title;
  });

  // ---- Shared state for this pad -------------------------------------------------------
  // cinema/rooms/<pad>/play:  { v, owner, by, playing, pos, at }   what's on (by: who chose it)
  // cinema/rooms/<pad>/mount: { x, y, w, skew, owner }        the screen on the wall
  // cinema/rooms/<pad>/cfg:   { guests, owner }               may others control it
  let room = null, raw = null, current = null, mount = null;
  let es = null, pollTimer = 0, streamErrors = 0;
  let popped = false;        // this player took the wall screen off to watch normally
  let setup = false;         // the owner is placing the screen on the wall
  let normalView = false;    // this player is viewing the wall screen flat, centred (their choice only)
  const mode = () => (mount && !popped ? 'wall' : 'float');

  const expected = (st) => st.playing ? st.pos + Math.max(0, serverNow() - st.at) / 1000 : st.pos;
  const ownerOk = (o) => room && room.owner && String(o && o.owner || '').toLowerCase() === room.owner.toLowerCase();
  const validState = (st) => {
    if (!st || typeof st !== 'object' || !ownerOk(st)) return null;
    if (!validV(st.v)) return null;
    if (typeof st.pos !== 'number' || typeof st.at !== 'number' || typeof st.playing !== 'boolean') return null;
    if (serverNow() - st.at > 12 * 3600 * 1000) return null;
    return st;
  };
  const validMount = (m) => {
    if (!m || typeof m !== 'object' || !ownerOk(m)) return null;
    return ['x', 'y', 'w', 'skew'].every((k) => typeof m[k] === 'number' && isFinite(m[k])) ? m : null;
  };
  let loaded = false;        // this pad's TV data has arrived from Firebase
  // "(Name) paused the video" etc. across the top, for everyone in the pad.
  // play.who is who did the last thing (empty when it happened by itself,
  // like the next video in the queue starting).
  let toastEl = null, toastTimer = 0;
  const toast = (text) => {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.setAttribute('data-html2canvas-ignore', 'true');
      toastEl.style.cssText = 'position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:2147483647;padding:9px 16px;border-radius:999px;' +
        'background:#242424;color:#fff;border:1px solid #000;box-shadow:0 0 0 1px #3a3a3a inset,0 8px 22px rgba(0,0,0,.45);pointer-events:none;' +
        'font:700 13px system-ui,-apple-system,"Segoe UI",Arial,sans-serif;white-space:nowrap;max-width:calc(100vw - 24px);overflow:hidden;text-overflow:ellipsis;transition:opacity .25s;';
    }
    toastEl.replaceChildren();
    if (typeof text === 'string') toastEl.textContent = text;
    else if (Array.isArray(text.parts)) {
      // [[text, nameKey?], ...]: a part with a name key is drawn in that player's colour.
      text.parts.forEach(([t, key]) => {
        const span = document.createElement('span');
        span.textContent = t;
        const c = key && typeof window.__hexedNameColor === 'function' ? window.__hexedNameColor(key) : '';
        if (c) span.style.color = c;
        toastEl.append(span);
      });
    } else {
      const who = document.createElement('span');
      who.textContent = text.name;
      const c = typeof window.__hexedNameColor === 'function' && text.key ? window.__hexedNameColor(text.key) : '';
      if (c) who.style.color = c;
      toastEl.append(who, document.createTextNode(' ' + text.rest));
    }
    toastEl.style.opacity = '1';
    (document.body || document.documentElement).appendChild(toastEl);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.style.opacity = '0'; setTimeout(() => toastEl.remove(), 300); }, 3500);
  };
  const announce = (a, b) => {
    if (!b || !b.who) return;
    const name = String(b.who).toLowerCase() === String(myName()).toLowerCase() ? 'You' : String(b.who);
    const say = (rest) => toast({ name, key: String(b.who), rest });
    if (!a || a.v !== b.v) say('started a video');
    else if (!a.playing && b.playing) say('resumed the video');
    else if (a.playing && !b.playing) say('paused the video');
  };
  // ---- Assassinate (players wearing the gun) -------------------------------
  // The page part "Shots" puts "Assassinate" in the game's player menu and draws
  // the shot. This part sends it to everyone in the pad through the pad's own
  // live connection (cinema/rooms/<pad>/shots: { by, to, at }), no extra
  // connection, and shows other people's shots. Each shot deletes itself.
  const shotsSeen = new Set();
  let lastShotAt = 0, ownShot = null;
  const showShot = (sh) => document.dispatchEvent(new CustomEvent('hexed-shot-show', { detail: JSON.stringify({ by: sh.by, to: sh.to }) }));
  // The page part says the shot is real (the shooter is here): the note.
  document.addEventListener('hexed-shot-toast', (e) => {
    let sh = null; try { sh = JSON.parse(e.detail); } catch (_) {}
    if (!sh || typeof sh.by !== 'string' || typeof sh.to !== 'string') return;
    const me = String(myName()).toLowerCase();
    const isMe = (n) => String(n).toLowerCase() === me;
    toast({ parts: [[isMe(sh.by) ? 'You' : String(sh.by), sh.by], [' assassinated '], [isMe(sh.to) ? 'you' : String(sh.to), sh.to]] });
  });
  const shotPath = (id) => `/cinema/rooms/${room.key}/shots${id ? '/' + id : ''}.json`;
  const handleShots = (first) => {
    const shots = raw && raw.shots && typeof raw.shots === 'object' ? raw.shots : {};
    const now = serverNow();
    Object.entries(shots).forEach(([id, sh]) => {
      if (shotsSeen.has(id) || !sh || typeof sh.by !== 'string' || typeof sh.to !== 'string' || typeof sh.at !== 'number') return;
      shotsSeen.add(id);
      if (now - sh.at > 60000) { if (room) req('DELETE', shotPath(id)).catch(() => {}); return; }    // a leftover: tidy it up
      // Our own shot coming back: already shown.
      if (ownShot && ownShot.by === sh.by && ownShot.to === sh.to && Date.now() - ownShot.t < 6000) { ownShot = null; return; }
      if (!first && now - sh.at < 10000) showShot(sh);
    });
  };
  // ---- Ammo: 100 shots a day per player, the day starting at 6:00 PM
  // Central time (Chicago, daylight saving included). Kept in Firebase
  // (ammo/<player>: { period, used }) so it follows the player everywhere.
  const AMMO = 100;
  const ammoPeriod = () => {
    // The date (Chicago) on which the current 6 PM-to-6 PM day began.
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date(serverNow())).map((x) => [x.type, x.value]));
    let d = new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day));
    if (+parts.hour < 18) d = new Date(d.getTime() - 86400000);
    return d.toISOString().slice(0, 10);
  };
  const ammoKey = () => 'n_' + String(myName()).toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 60);
  let ammo = null;            // { period, used } once read
  const ammoLeft = () => (!ammo || ammo.period !== ammoPeriod() ? AMMO : Math.max(0, AMMO - (ammo.used || 0)));
  const sendAmmo = () => document.dispatchEvent(new CustomEvent('hexed-ammo', { detail: JSON.stringify({ left: ammoLeft(), max: AMMO }) }));
  const loadAmmo = () => {
    if (!myName()) { setTimeout(loadAmmo, 2000); return; }
    req('GET', `/ammo/${ammoKey()}.json`).then((v) => {
      ammo = v && typeof v === 'object' && typeof v.used === 'number' ? v : { period: ammoPeriod(), used: 0 };
      sendAmmo();
    }).catch(() => { ammo = ammo || { period: ammoPeriod(), used: 0 }; sendAmmo(); });
  };
  setTimeout(loadAmmo, 1500);               // (after the rest of this part has started)
  setInterval(sendAmmo, 60000);              // the count comes back at 6 PM even with nobody shooting
  document.addEventListener('hexed-ammo-ask', sendAmmo);
  document.addEventListener('hexed-shoot', (e) => {
    let d = null; try { d = JSON.parse(e.detail); } catch (_) {}
    if (!d || !d.to || !room) return;
    const t = Date.now();
    if (t - lastShotAt < 1500) return;                     // a short cooldown
    if (ammoLeft() <= 0) { sendAmmo(); return; }           // out of ammo until 6 PM Central
    lastShotAt = t;
    const period = ammoPeriod();
    ammo = { period, used: (ammo && ammo.period === period ? ammo.used || 0 : 0) + 1 };
    req('PUT', `/ammo/${ammoKey()}.json`, ammo).catch(() => {});
    sendAmmo();
    const by = String(myName()).slice(0, 40), to = String(d.to).slice(0, 40);
    ownShot = { by, to, t };
    showShot({ by, to });
    req('POST', shotPath(), { by, to, at: { '.sv': 'timestamp' } }).then((r) => {
      if (!r || !r.name) return;
      shotsSeen.add(r.name);
      const key = room && room.key;
      setTimeout(() => { if (key) req('DELETE', `/cinema/rooms/${key}/shots/${r.name}.json`).catch(() => {}); }, 8000);
    }).catch((err) => log('shot not sent:', err.message));
  });
  // ---- The pad's bong ------------------------------------------------------
  // cinema/rooms/<pad>/bong: { x, y, held, owner, at }: a bong on this pad's
  // floor (room coordinates; it stays while everyone's away). In someone's
  // hand it's saved on that player instead (fx/<player>.bong). The page part
  // "Bong" draws it and asks for changes; this part writes them.
  // cinema/rooms/<pad>/bongs/<id>: { x, y, c, at }: bongs on this pad's
  // floor (room coordinates, colour 0-3); they stay while everyone's away.
  // (9.0.11-9.0.19 kept one at .../bong: still shown and picked up.)
  const bongsPath = (id) => `/cinema/rooms/${room.key}/bongs${id ? '/' + id : ''}.json`;
  const oldBongPath = () => `/cinema/rooms/${room.key}/bong.json`;
  const puffPath = (id) => `/cinema/rooms/${room.key}/puffs${id ? '/' + id : ''}.json`;
  const colourOf = () => 0;      // (the bong's design: 0 beaker, 1 straight tube)
  const bongKey = (name) => { const n = String(name || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 60); return n ? 'o_' + n : ''; };
  const bongsNow = () => {
    const out = [];
    const list = raw && raw.bongs && typeof raw.bongs === 'object' ? raw.bongs : {};
    Object.entries(list).forEach(([id, b]) => { if (b && typeof b.x === 'number' && typeof b.y === 'number') out.push({ id, x: b.x, y: b.y, c: typeof b.c === 'number' ? b.c : colourOf(room && room.owner) }); });
    const o = raw && raw.bong;
    if (o && typeof o.x === 'number' && typeof o.y === 'number') {
      const m = /^c([0-3])$/.exec(String(o.held || ''));
      out.push({ id: '_old', x: o.x, y: o.y, c: m ? +m[1] : colourOf(o.owner) });
    }
    return out;
  };
  let bongSig = '';
  const sendBong = () => {
    const detail = JSON.stringify({ bongs: room ? bongsNow() : [], pad: Boolean(room && loaded), mine: Boolean(room && room.mine) });
    if (detail === bongSig) return;
    bongSig = detail;
    document.dispatchEvent(new CustomEvent('hexed-bong-state', { detail }));
  };
  const puffsSeen = new Set();
  const handlePuffs = () => {
    // (9.0.11 sent smoke through the pad; it now goes with the player. Old ones are cleared.)
    const puffs = raw && raw.puffs && typeof raw.puffs === 'object' ? raw.puffs : {};
    Object.keys(puffs).forEach((id) => { if (!puffsSeen.has(id)) { puffsSeen.add(id); if (room) req('DELETE', puffPath(id)).catch(() => {}); } });
  };
  // Picked up: it leaves the pad and goes with you (the Looks part saves it on
  // your player, so it stays in your hand in every room and after you log
  // out). Put down: it's on the floor of the pad you're in.
  const carry = (on, c) => document.dispatchEvent(new CustomEvent('hexed-carry', { detail: JSON.stringify({ on, c }) }));
  document.addEventListener('hexed-bong-do', (e) => {
    let d = null; try { d = JSON.parse(e.detail); } catch (_) {}
    if (!d) return;
    if ((!room || !loaded) && d.action !== 'equip' && d.action !== 'unequip') return;   // (the Bong switch works anywhere)
    raw = raw && typeof raw === 'object' ? raw : {};
    const list = bongsNow(), find = (id) => list.find((b) => b.id === id);
    const xy = (v) => Math.max(-500, Math.min(2500, Math.round(Number(v) || 0)));
    const col = (c) => (c >= 0 && c <= 3 ? Math.round(c) : colourOf(myName()));
    const add = (b) => {
      // Shown at once; saved with a new id.
      const tmp = 'tmp' + Date.now();
      raw.bongs = { ...(raw.bongs || {}), [tmp]: { ...b, at: serverNow() } }; sendBong();
      return req('POST', bongsPath(), { ...b, at: { '.sv': 'timestamp' } }).then((r) => {
        const next = { ...(raw.bongs || {}) }; delete next[tmp];
        if (r && r.name) next[r.name] = { ...b, at: serverNow() };
        raw.bongs = next; sendBong();
      }, (err) => { const next = { ...(raw.bongs || {}) }; delete next[tmp]; raw.bongs = next; sendBong(); throw err; });
    };
    const take = (id) => {
      if (id === '_old') { delete raw.bong; sendBong(); return req('DELETE', oldBongPath()); }
      const next = { ...(raw.bongs || {}) }; delete next[id]; raw.bongs = next; sendBong();
      return req('DELETE', bongsPath(id));
    };
    // Each player's own bong is saved under their name (o_<name>), on the
    // floor of whichever pad it's in; bongat/o_<name> says where it is
    // (that pad, or "held").
    const put = (b, key) => {
      raw.bongs = { ...(raw.bongs || {}), [key]: { ...b, at: serverNow() } }; sendBong();
      return req('PUT', bongsPath(key), { ...b, at: { '.sv': 'timestamp' } })
        .catch((err) => { const next = { ...(raw.bongs || {}) }; delete next[key]; raw.bongs = next; sendBong(); throw err; });
    };
    const whereIs = (key) => req('PUT', `/bongat/${key}.json`, room.key);
    const owned = (id) => /^o_/.test(String(id));
    let carriedBy = ''; try { carriedBy = localStorage.getItem('hexed_bong_o') || ''; } catch (_) {}
    const setCarried = (k) => { try { if (k) localStorage.setItem('hexed_bong_o', k); else localStorage.removeItem('hexed_bong_o'); } catch (_) {} };
    if (d.action === 'place') {
      const mine = bongKey(myName());
      if (!mine) return;
      req('GET', `/bongat/${mine}.json`).then((at) => {
        if (at) { toast(at === 'held' ? 'You already have a bong: it\'s in someone\'s hand' : at === room.key ? 'You already have a bong: it\'s in this pad' : 'You already have a bong: go and find it'); return; }
        return put({ x: xy(d.x), y: xy(d.y), c: d.c === 1 ? 1 : 0 }, mine).then(() => whereIs(mine));
      }).catch((err) => { log('bong:', err.message); toast("Couldn't place the bong, try again"); });
    } else if (d.action === 'equip') {
      // Your one bong into your hand: only if it isn't lying somewhere.
      const mine = bongKey(myName());
      if (!mine) return;
      req('GET', `/bongat/${mine}.json`).then((at) => {
        if (at) { toast(at === 'held' ? 'Your bong is in someone\'s hand' : room && at === room.key ? 'Your bong is on the floor here: click it to pick it up' : 'Your bong is in another pad: go and find it'); return; }
        carry(true, d.c === 1 ? 1 : 0); setCarried(mine);
        return req('PUT', `/bongat/${mine}.json`, 'held');
      }).catch((err) => { log('bong:', err.message); toast("Couldn't get your bong, try again"); });
    } else if (d.action === 'unequip') {
      // Put away (not on any floor): its owner can get it back with Bong.
      carry(false);
      if (carriedBy) req('DELETE', `/bongat/${carriedBy}.json`).catch(() => {});
      setCarried('');
    } else if (d.action === 'removeAll' && room.mine) {
      list.forEach((b) => { take(b.id).catch(() => {}); if (owned(b.id)) req('DELETE', `/bongat/${b.id}.json`).catch(() => {}); });
    } else if (d.action === 'pickup' && find(d.id)) {
      carry(true, find(d.id).c); setCarried(owned(d.id) ? d.id : '');
      take(d.id).catch(() => {});
      if (owned(d.id)) req('PUT', `/bongat/${d.id}.json`, 'held').catch(() => {});
    } else if (d.action === 'drop') {
      let c = d.c;
      if (!(c >= 0 && c <= 3)) { try { c = JSON.parse(document.documentElement.dataset.hexedLooks || '{}').self.bongc; } catch (_) {} }
      const b = { x: xy(d.x), y: xy(d.y), c: col(c) };
      // Out of your hand only once it's saved on the floor (else it stays with you).
      (carriedBy ? put(b, carriedBy).then(() => whereIs(carriedBy)) : add(b))
        .then(() => { carry(false); setCarried(''); })
        .catch((err) => { log('bong:', err.message); toast("Couldn't put the bong down, try again"); });
    }
  });
  const setRaw = (data) => {
    const first = !loaded;
    loaded = true;
    raw = data && typeof data === 'object' ? data : null;
    const before = current;
    current = validState(raw && raw.play);
    if (!first) announce(before, current);
    handleShots(first);
    handlePuffs();
    sendBong();
    mount = validMount(raw && raw.mount);
    if (!mount) { popped = false; normalView = false; }
    reconcile(); ui.refresh(); wall.update();
  };
  const applyEvent = (path, data, merge) => {
    const parts = String(path || '/').split('/').filter(Boolean);
    if (!parts.length) { setRaw(merge && raw && data ? { ...raw, ...data } : data); return; }
    // Shots, smoke puffs and the bong: only that part changes, so the TV isn't
    // checked again, and nothing else is copied.
    if ((parts[0] === 'shots' || parts[0] === 'puffs' || parts[0] === 'bong' || parts[0] === 'bongs') && loaded) {
      raw = raw && typeof raw === 'object' ? raw : {};
      const top = parts[0];
      if (parts.length === 1) {
        if (data === null) delete raw[top];
        else raw[top] = merge && raw[top] && typeof raw[top] === 'object' ? { ...raw[top], ...data } : data;
      } else {
        const sub = raw[top] && typeof raw[top] === 'object' ? { ...raw[top] } : {};
        let o = sub;
        for (let i = 1; i < parts.length - 1; i++) { o[parts[i]] = o[parts[i]] && typeof o[parts[i]] === 'object' ? { ...o[parts[i]] } : {}; o = o[parts[i]]; }
        const last = parts[parts.length - 1];
        if (data === null) delete o[last];
        else o[last] = merge && o[last] && typeof o[last] === 'object' ? { ...o[last], ...data } : data;
        raw[top] = sub;
      }
      if (top === 'shots') handleShots(false);
      else if (top === 'puffs') handlePuffs();
      else sendBong();
      return;
    }
    setRawSlow(parts, data, merge);
  };
  const setRawSlow = (parts, data, merge) => {
    const next = JSON.parse(JSON.stringify(raw || {}));
    let o = next;
    for (let i = 0; i < parts.length - 1; i++) { if (!o[parts[i]] || typeof o[parts[i]] !== 'object') o[parts[i]] = {}; o = o[parts[i]]; }
    const last = parts[parts.length - 1];
    if (data === null) delete o[last];
    else o[last] = merge && o[last] && typeof o[last] === 'object' && typeof data === 'object' ? { ...o[last], ...data } : data;
    setRaw(next);
  };
  const unsubscribe = () => { if (es) { es.close(); es = null; } clearInterval(pollTimer); pollTimer = 0; streamErrors = 0; };
  const subscribe = () => {
    unsubscribe();
    raw = null; current = null; mount = null; popped = false; setup = false; normalView = false; loaded = false;
    if (!room || !base) { reconcile(); ui.refresh(); wall.update(); return; }
    const path = `/cinema/rooms/${room.key}.json`;
    const startPolling = () => {
      if (pollTimer) return;
      log('live connection unavailable; checking every 3 s instead');
      const poll = () => req('GET', path).then((d) => setRaw(d)).catch((e) => log('poll:', e.message));
      poll(); pollTimer = setInterval(poll, 3000);
    };
    try {
      es = new EventSource(base + path);
      const on = (merge) => (ev) => { try { const { path: p, data } = JSON.parse(ev.data); streamErrors = 0; applyEvent(p, data, merge); } catch (_) {} };
      es.addEventListener('put', on(false));
      es.addEventListener('patch', on(true));
      es.addEventListener('cancel', () => { es.close(); es = null; startPolling(); });
      es.onerror = () => { if (++streamErrors > 4 && es) { es.close(); es = null; startPolling(); } };
    } catch (e) { startPolling(); }
  };

  const playPath = () => `/cinema/rooms/${room.key}/play.json`;
  const mountPath = () => `/cinema/rooms/${room.key}/mount.json`;
  const cfgPath = () => `/cinema/rooms/${room.key}/cfg.json`;
  // Who may do what. The pad owner: everything. Everyone else, while the owner
  // lets them (cfg.guests, on unless the owner turns it off): play, pause and
  // seek any video; start, stop, skip or replace one only if the pad owner
  // didn't choose it (play.by is who chose what's on).
  const guestsAllowed = () => {
    const c = raw && raw.cfg;
    return !(c && typeof c === 'object' && ownerOk(c) && c.guests === false);
  };
  const canControl = () => Boolean(room && (room.mine || guestsAllowed()));
  const ownerChose = (st) => Boolean(st && room && (!st.by || String(st.by).toLowerCase() === String(room.owner).toLowerCase()));
  const canOverride = () => Boolean(room && (room.mine || (canControl() && !ownerChose(current))));
  const setGuests = (on) => {
    if (!room || !room.mine) return;
    const next = { guests: Boolean(on), owner: room.owner };
    setRaw({ ...(raw || {}), cfg: next });
    req('PUT', cfgPath(), next).catch((e) => ui.flash('Couldn’t save that: ' + e.message));
  };
  // st: what to put on. chosen: true when this is a new pick (it becomes this
  // player's choice); otherwise whoever chose it stays the chooser.
  // auto: it happens by itself (the queue moving on at the end of a video), so
  // anyone's game may do it and nobody is named for it.
  const write = (st, chosen, auto) => {
    if (!room || (!auto && !canControl())) return Promise.resolve();
    if (chosen && !room.mine && current && ownerChose(current)) return Promise.resolve();   // the owner's pick stays
    const by = String((chosen ? (room.mine ? room.owner : myName()) : st.by) || room.owner).slice(0, 40);
    const who = auto ? '' : String(myName()).slice(0, 40);
    const next = { v: st.v, owner: room.owner, by, who, playing: st.playing, pos: Math.max(0, Math.round(st.pos * 10) / 10) };
    setRaw({ ...(raw || {}), play: { ...next, at: serverNow() } });       // at once here; others via Firebase
    const at = { '.sv': 'timestamp' };
    // Firebase rules older than this Hexed refuse the newer fields (by, who) and
    // with them the whole video. Then it's sent the old way, so it still
    // reaches everyone (only the "(Name) paused" notices and the owner's-pick
    // protection need the new rules).
    const legacy = () => req('PUT', playPath(), { v: next.v, owner: next.owner, playing: next.playing, pos: next.pos, at });
    if (oldRules) return legacy().catch((e) => ui.flash('Couldn’t send that: ' + e.message));
    return req('PUT', playPath(), { ...next, at }).catch((e) => {
      if (!/^HTTP 40[013]/.test(e.message)) { ui.flash('Couldn’t send that: ' + e.message); return; }
      return legacy().then(() => {
        oldRules = true;
        log('the Firebase rules are older than this Hexed (no play.by / play.who): sending videos the old way');
        if (room && room.mine) ui.flash('Your Firebase rules are out of date: videos still work; publish cinema/firebase-rules.json for the rest.');
      }, (e2) => ui.flash('Couldn’t send that: ' + e2.message));
    });
  };
  let oldRules = false;
  // Play/pause for everyone (a click on the TV, or the remote's buttons).
  const togglePlay = () => { if (current && canControl()) write({ ...current, playing: !current.playing, pos: expected(current) }); };
  const stopShared = () => {
    if (!room || !canOverride()) return;
    const next = { ...(raw || {}) }; delete next.play; setRaw(next);
    req('DELETE', playPath()).catch((e) => ui.flash('Couldn’t stop it: ' + e.message));
  };
  let mountTimer = 0;
  // The screen's spot stays saved when the TV is off: its owner field is then
  // "~" + the owner, which no game treats as a TV that's on.
  const writeMount = (m, now, opts = {}) => {
    if (!room || (!room.mine && !opts.anyone)) return;
    const who = opts.off ? ('~' + room.owner).slice(0, 40) : room.owner;
    const next = { x: Math.round(m.x), y: Math.round(m.y), w: Math.round(m.w), skew: Math.round(m.skew * 10) / 10, owner: who };
    setRaw({ ...(raw || {}), mount: next });
    clearTimeout(mountTimer);
    mountTimer = setTimeout(() => req('PUT', mountPath(), next).catch((e) => ui.flash('Couldn’t save the screen: ' + e.message)), now ? 0 : 350);
  };
  // The TV's power (the TV Remote item, or ⏻ Off in the remote): on puts it on
  // the wall (showing "Hexed Cinema") for everyone in the pad and opens the
  // remote; off stops the video and takes the TV down for everyone.
  const hasRemote = () => Boolean(document.querySelector('#furniture-layer .furniture.everyday-tv-remote'));
  // The owner's saved spot for the screen (kept while the TV is off).
  const savedSpot = () => {
    const m = raw && raw.mount;
    const o = String(m && m.owner || '').toLowerCase().replace(/^~/, '');
    return m && typeof m === 'object' && room && o === String(room.owner || '').toLowerCase() && ['x', 'y', 'w', 'skew'].every((k) => typeof m[k] === 'number' && isFinite(m[k])) ? m : null;
  };
  // Anyone in the pad can turn the TV on with a TV Remote: it goes up where the
  // owner last had it (or the default spot).
  const powerOn = () => {
    if (!room) return;
    normalView = false; setup = false;
    writeMount(savedSpot() || wall.defaultMount(), true, { anyone: true });
    ui.show();
  };
  const powerOff = () => {
    if (!room || !room.mine) return;
    stopShared(); removeMount(); ui.close();
  };
  // ---- The queue ---------------------------------------------------------------------------
  // cinema/rooms/<pad>/queue/<id>: { v, title, by, at }. Anyone in the pad can
  // add; the owner (and whoever added a video) can take it out. The owner's
  // game plays them in order.
  const myName = () => {
    const el = document.getElementById('hud-player-name');
    const n = el && el.textContent.trim();
    return n && n !== 'Player' ? n : (room && room.mine ? room.owner : 'Someone');
  };
  const validItem = (it) => it && typeof it === 'object' && validV(it.v) &&
    typeof it.at === 'number' && typeof it.by === 'string';
  const queueList = () => Object.entries((raw && raw.queue) || {})
    .map(([id, it]) => ({ id, ...it })).filter(validItem).sort((a, b) => a.at - b.at);
  const queuePath = (id) => `/cinema/rooms/${room.key}/queue${id ? '/' + id : ''}.json`;
  const titleOf = (v) => kindOf(v) !== 'yt' ? titleFor(v) : new Promise((resolve) => {
    const url = 'https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + v);
    const done = (t) => { try { resolve(String(JSON.parse(t).title || '').slice(0, 140)); } catch (_) { resolve(''); } };
    if (typeof GM_xmlhttpRequest === 'function') GM_xmlhttpRequest({ method: 'GET', url, timeout: 10000, anonymous: true, onload: (r) => done(r.responseText), onerror: () => resolve(''), ontimeout: () => resolve('') });
    else fetch(url).then((r) => r.text()).then(done, () => resolve(''));
  });
  const enqueue = async (v, title) => {
    if (!room) return 'Go to a pad first.';
    const q = queueList(), me = myName();
    if (!room.mine && q.filter((i) => i.by.toLowerCase() === me.toLowerCase()).length >= 3) return 'You already have 3 videos in the queue.';
    if (q.length >= 25) return 'The queue is full.';
    // Nothing on: straight onto the TV (paused until Start), for the owner, or
    // for anyone the owner lets control it while the TV is up.
    if (!current && (room.mine || (canControl() && mount))) {
      if (!mount) writeMount(savedSpot() || wall.defaultMount(), true);
      write({ v, playing: false, pos: 0 }, true);
      return '';
    }
    const t = (title || await titleOf(v) || '').slice(0, 140);
    const item = { v, title: t, by: me.slice(0, 40), at: { '.sv': 'timestamp' } };
    try {
      const r = await req('POST', queuePath(), item);
      if (r && r.name) { setRaw({ ...(raw || {}), queue: { ...((raw && raw.queue) || {}), [r.name]: { ...item, at: serverNow() } } }); }
      return 'Added to the queue.';
    } catch (e) { return 'Couldn’t add it: ' + e.message; }
  };
  const unqueue = (id) => {
    if (!room) return;
    const q = { ...((raw && raw.queue) || {}) }; delete q[id];
    setRaw({ ...(raw || {}), queue: q });
    req('DELETE', queuePath(id)).catch(() => {});
  };
  // A queued video onto the TV; it stays the choice of whoever queued it.
  const playItem = (it, playing, auto) => {
    if (!room || !it || (!auto && !canOverride())) return;
    if (!mount && !room.mine) return;
    if (!mount) writeMount(savedSpot() || wall.defaultMount(), true);
    write({ v: it.v, by: it.by, playing, pos: 0 }, false, auto).then(() => unqueue(it.id));
  };
  const playNext = (playing) => playItem(queueList()[0], playing);
  // Finished videos stay finished (YouTube can say "ended" a moment before our
  // clock does; pressing play then would start it over).
  let finishedKey = '';
  const keyOf = (st) => st ? st.v + '@' + st.at : '';
  let advancing = '';
  // Anyone's game can move the queue on (the owner may have left the pad). Each
  // waits a random moment and checks again, so they don't all do it at once;
  // if two still do, they make the same change.
  let advanceTimer = 0;
  const autoAdvance = () => {
    if (!room || !mount || advanceTimer) return;
    const st = current, q = queueList();
    let key;
    if (!st) { if (!q.length) return; key = 'idle:' + q[0].id; }
    else {
      // Over by the shared clock, not by what one player's video says.
      if (!st.playing || !player.duration || player.vid !== st.v || expected(st) < player.duration - 0.6) return;
      key = keyOf(st);
    }
    if (advancing === key) return;
    advanceTimer = setTimeout(() => {
      advanceTimer = 0;
      const st2 = current, q2 = queueList();
      if (keyOf(st2) !== (st ? key : '') || advancing === key) return;      // someone else already did it
      advancing = key;
      if (!st2) { if (q2.length) playItem(q2[0], false, true); return; }
      if (q2.length) playItem(q2[0], true, true);                                       // next in the queue
      else write({ ...st2, playing: false, pos: player.duration || expected(st2) }, false, true);   // stop at the end
    }, (room.mine ? 0 : 600) + Math.random() * 1500);
  };
  const removeMount = () => {
    if (!room || !room.mine) return;
    setup = false;
    const spot = savedSpot();
    if (spot) { writeMount(spot, true, { off: true }); return; }    // off, but keep where it goes
    const next = { ...(raw || {}) }; delete next.mount; setRaw(next);
    req('DELETE', mountPath()).catch((e) => ui.flash('Couldn’t remove it: ' + e.message));
  };

  // YouTube search goes through the owner's Google Script (the key stays there).
  const decodeHtml = (t) => { const x = document.createElement('textarea'); x.innerHTML = String(t || ''); return x.value; };
  const searchYouTube = (q) => new Promise((resolve, reject) => {
    if (!ACCESS_URL) { reject(new Error('Search isn’t set up yet. Paste a YouTube link instead.')); return; }
    const url = ACCESS_URL + '?' + new URLSearchParams({ action: 'yt', q });
    const handle = (text) => {
      try {
        const r = JSON.parse(text);
        if (r && r.items) resolve(r.items.map((i) => ({ ...i, title: decodeHtml(i.title), channel: decodeHtml(i.channel) })));
        else reject(new Error(r && r.error === 'search not set up' ? 'Search isn’t switched on in your Google Script yet.' : 'Search didn’t work. Try again.'));
      } catch (_) { reject(new Error('Search didn’t work. Try again.')); }
    };
    if (typeof GM_xmlhttpRequest === 'function') {
      GM_xmlhttpRequest({ method: 'GET', url, timeout: 20000, anonymous: true, onload: (r) => handle(r.responseText), onerror: () => reject(new Error('Couldn’t reach search.')), ontimeout: () => reject(new Error('Search timed out.')) });
    } else fetch(url, { credentials: 'omit' }).then((r) => r.text()).then(handle, () => reject(new Error('Couldn’t reach search.')));
  });

  // ---- Keeping the player in step --------------------------------------------------------
  let autoplayTries = 0, lastSeek = 0;
  // Browsers allow video with sound once you've clicked or typed on the page.
  // Before that (rare: joining without a click yet) it plays muted, and the
  // sound comes on by itself at the first click or key anywhere. No buttons.
  const soundAllowed = () => Boolean(navigator.userActivation && navigator.userActivation.hasBeenActive);
  let soundArmed = false;
  const soundOnFirstTouch = () => {
    if (soundArmed) return;
    soundArmed = true;
    const on = () => {
      soundArmed = false;
      ['pointerdown', 'keydown', 'touchstart'].forEach((t) => removeEventListener(t, on, true));
      if (player.muted && !prefs.muted) { player.cmd('unMute'); player.cmd('setVolume', [prefs.vol]); player.muted = false; ui.refresh(); }
    };
    ['pointerdown', 'keydown', 'touchstart'].forEach((t) => addEventListener(t, on, true));
  };
  function reconcile() {
    const st = current;
    const host = !st ? null : mode() === 'wall' ? wall.screen() : (ui.isOpen() ? ui.screen() : null);
    if (!st || !host) { if (player.vid) player.unload(); return; }
    // Still loading into the pad (the game's loading screen is up): no video and
    // no sound yet; it starts at the right second once you're in.
    const loadingEl = document.querySelector('.mp-loading');
    if (loadingEl && !loadingEl.hidden) { if (player.vid) player.unload(); return; }
    const exp = expected(st);
    const controls = prefs.yt && host === ui.screen() && kindOf(st.v) === 'yt';
    if (player.vid !== st.v || !player.iframe || player.iframe.parentElement !== host || player.controls !== controls) {
      autoplayTries = 0; player.load(host, st.v, exp, st.playing, controls); return;
    }
    player.fitYouTube();
    if (!player.heard || player.error) return;
    // This player's video saying "ended" only counts near the real end.
    if (player.state === 0 && st.playing && (!player.duration || exp >= player.duration - 3)) finishedKey = keyOf(st);
    const ended = finishedKey === keyOf(st) || (player.duration && exp >= player.duration - 0.5);
    if (ended && st.playing) {
      // Over: hold it on its last frame (after a refresh YouTube would start it again).
      finishedKey = keyOf(st);
      if (player.state === 1 || player.state === 3) {
        player.cmd('pauseVideo');
        if (player.duration) player.cmd('seekTo', [Math.max(0, player.duration - 0.05), true]);
      }
      return;
    }
    if (st.playing && !ended) {
      if (player.state !== 1 && player.state !== 3) {
        player.cmd('playVideo');
        // Still not playing: the browser wants a click before sound, so start
        // muted and offer "Tap to unmute".
        if (++autoplayTries >= 6 && !player.muted && !soundAllowed()) { player.cmd('mute'); player.muted = true; soundOnFirstTouch(); }
      } else autoplayTries = 0;
      // Behind (lag, buffering) or ahead: it jumps back in step when more than
      // 2.5 s off, at most every 5 s. Always at normal speed: changing the
      // speed to catch up made the sound pop and crackle. This only ever
      // changes this player's own video, never anyone else's.
      const d = exp - player.now(), t = performance.now();
      player.setRate(1);
      if (player.kind === 'tw') { /* Twitch live has no position to match */ }
      else if (player.state === 1) {
        if (Math.abs(d) > 2.5 && t - lastSeek > 5000) { player.cmd('seekTo', [exp + (d > 0 ? 0.4 : 0), true]); lastSeek = t; }
      } else if (player.state === 3 && Math.abs(d) > 10 && t - lastSeek > 8000) {
        player.cmd('seekTo', [exp + 1, true]); lastSeek = t;              // stuck loading far behind: skip ahead
      }
    } else if (!st.playing) {
      player.setRate(1);
      if (player.state === 1 || player.state === 3) player.cmd('pauseVideo');
      if (Math.abs(player.now() - exp) > 0.5) player.cmd('seekTo', [exp, true]);
    }
  }

  // ---- Look: follows Hexed's theme (background and accent) -----------------------------------
  const theme = () => {
    const presets = { orange: '#F07818', red: '#E04848', blue: '#6AA8E8', green: '#2EA043', purple: '#8B5CF6', pink: '#E07AA5', amber: '#D98A1C', charcoal: '#3a3a3a' };
    const st = store.get('miplanet_theme_state_v2200') || {};
    const acc = st.mode === 'custom' && /^#[0-9a-f]{6}$/i.test(st.customHex || '') ? st.customHex : (presets[st.presetKey] || '#F07818');
    const bg = st.backgroundMode === 'light' || st.backgroundMode === 'white' ? 'light' : st.backgroundMode === 'glass' ? 'glass' : 'charcoal';
    return { acc, bg };
  };

  // ---- The screen on the wall (inside the room, so it scales with it) ---------------------------
  const WALL_CSS = `
    /* A real wall-mounted flat-screen TV: a thin matte black bezel with a
       hairline dark-grey edge, the picture set just inside it, and a soft
       shadow on the wall behind. No glow, no shine. */
    #hexed-cinema-wall { position:absolute; z-index:10; box-sizing:border-box; transform-origin:50% 50%; cursor:pointer;
      pointer-events:auto; overflow:visible; border-radius:var(--hc-r,3px); padding:var(--hc-bz,6px);
      background:#0b0b0c; border:1px solid #2b2b2e;
      box-shadow:inset 0 0 0 1px #050506, 0 calc(var(--hc-bz,6px) * .8) calc(var(--hc-bz,6px) * 2.4) rgba(0,0,0,.38),
        0 1px 2px rgba(0,0,0,.45); }
    #hexed-cinema-wall .hc-frame { position:absolute; inset:var(--hc-bz,6px); overflow:hidden; border-radius:1px; background:#000;
      box-shadow:inset 0 0 0 1px #000; }
    /* Idle screen: "Hexed Cinema" in the welcome window's style. */
    #hexed-cinema-wall .hc-idle { position:absolute; inset:var(--hc-bz,10px); display:flex; flex-direction:column; align-items:center;
      justify-content:center; gap:.12em; background:radial-gradient(120% 90% at 50% 40%, #17121f 0%, #07060a 70%, #000 100%);
      font-size:var(--hc-fs,28px); overflow:hidden; }
    #hexed-cinema-wall .hc-logo { font-family:"Cinzel","Trajan Pro","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif;
      font-size:1.9em; font-weight:700; line-height:1; letter-spacing:.06em;
      background:linear-gradient(100deg,#b98cff 0%,#e9dcff 38%,#ffffff 50%,#e9dcff 62%,#9a6cf0 100%); background-size:250% 100%;
      -webkit-background-clip:text; background-clip:text; color:transparent; -webkit-text-fill-color:transparent;
      filter:drop-shadow(0 0 .35em rgba(139,92,246,.5)); animation:hcSweep 5s ease-in-out infinite; }
    #hexed-cinema-wall .hc-sub { font:900 .62em/1 system-ui,-apple-system,"Segoe UI",Arial,sans-serif; letter-spacing:.42em; padding-left:.42em;
      text-transform:uppercase; background:linear-gradient(90deg,#F07818,#E07AA5,#8B5CF6,#6AA8E8,#F07818); background-size:200% auto;
      -webkit-background-clip:text; background-clip:text; color:transparent; -webkit-text-fill-color:transparent;
      animation:hcShimmer 4s linear infinite; }
    @keyframes hcSweep { 0%,100% { background-position:100% 0 } 50% { background-position:0 0 } }
    @keyframes hcShimmer { to { background-position:200% center } }
    @media (prefers-reduced-motion: reduce) { #hexed-cinema-wall .hc-logo, #hexed-cinema-wall .hc-sub { animation:none } }
    #hexed-cinema-wall .hc-hint { position:absolute; left:50%; bottom:8px; transform:translateX(-50%); padding:4px 9px; border-radius:6px;
      background:rgba(0,0,0,.7); color:#fff; font:600 11px system-ui,-apple-system,"Segoe UI",Arial,sans-serif; white-space:nowrap;
      opacity:0; transition:opacity .15s; pointer-events:none; }
    #hexed-cinema-wall:hover .hc-hint, #hexed-cinema-wall.hc-hov .hc-hint { opacity:1; }
    #hexed-cinema-wall.hc-setup { cursor:move; outline:2px dashed var(--hc-acc,#F07818); outline-offset:3px; }
    #hexed-cinema-wall.hc-setup .hc-hint { opacity:1; }
    #hexed-cinema-wall .hc-size { display:none; position:absolute; right:-9px; bottom:-9px; width:18px; height:18px; border-radius:50%;
      background:#242424; border:2px solid #000; box-shadow:inset 0 0 0 1px #3a3a3a; cursor:nwse-resize; }
    #hexed-cinema-wall.hc-setup .hc-size { display:block; }
    #hexed-cinema-wall [hidden] { display:none !important; }
    #hexed-cinema-wall.hc-normal { z-index:2147483647 !important; cursor:grab; touch-action:none; }
    @media (hover: none) and (pointer: coarse) { #hexed-cinema-wall { touch-action: manipulation; } }
    #hexed-cinema-wall.hc-normal .hc-size { display:block; }
  `;
  const wall = (() => {
    const el = document.createElement('div');
    el.id = 'hexed-cinema-wall';
    // Never in the game's saved-room picture (the game skips anything marked so).
    el.setAttribute('data-html2canvas-ignore', 'true');
    el.innerHTML = '<div class="hc-frame"></div><div class="hc-idle"><div class="hc-logo">Hexed</div><div class="hc-sub">Cinema</div></div>' +
      '<div class="hc-hint"></div><div class="hc-size" title="Drag to resize"></div>';
    const frame = el.querySelector('.hc-frame'), idle = el.querySelector('.hc-idle'), hint = el.querySelector('.hc-hint');
    const style = document.createElement('style'); style.id = 'hexed-cinema-wall-style'; style.textContent = WALL_CSS;
    const scene = () => document.getElementById('room-angle-scene');
    const layer = () => document.getElementById('furniture-layer') || scene();
    const scale = () => {
      const s = scene(); if (!s || !s.offsetWidth) return { x: 1, y: 1 };
      const r = s.getBoundingClientRect();
      return { x: r.width / s.offsetWidth || 1, y: r.height / s.offsetHeight || 1 };
    };
    // The TV is placed in room-picture coordinates (the game's 1920×1080 room,
    // fitted into each player's window the way the game fits it), so it stays
    // on the same spot of the wall at any window size.
    const ROOM = { w: 1920, h: 1080, back: { x: 960, y: 209 }, right: { x: 1729, y: 653 }, left: { x: 191, y: 653 }, wall: 291 };
    // Exactly how the game fits the room picture (its getRenderedLayerRect):
    // the floor picture, contained in the game area, centred.
    const roomRect = () => {
      const g = document.getElementById('game'), f = document.getElementById('floor');
      const W = g && g.clientWidth || innerWidth, H = g && g.clientHeight || innerHeight;
      const sw = f && f.naturalWidth || ROOM.w, sh = f && f.naturalHeight || ROOM.h;
      const k = Math.min(W / sw, H / sh);
      const rw = sw * k, rh = sh * k;
      return { left: (W - rw) / 2, top: (H - rh) / 2, s: rw / ROOM.w };
    };
    const bezelOf = (w) => Math.max(3, Math.round(w * 0.016));
    const tvHeight = (w) => { const bz = bezelOf(w); return (w - 2 * bz) * 9 / 16 + 2 * bz; };
    // A wall's fitted spot: the middle of that wall, centred between the floor
    // and the top of the wall (just under its white cap line), parallel to both.
    const fittedMount = (side) => {
      const end = side === 'left' ? ROOM.left : ROOM.right;
      const cx = (ROOM.back.x + end.x) / 2;
      const floorY = (ROOM.back.y + end.y) / 2;                // the floor line under cx
      const cy = floorY - ROOM.wall / 2 - 8;                   // halfway up the wall, a touch higher
      const h = ROOM.wall * 0.88;
      const w = h / tvHeight(1000) * 1000;                     // width giving that height
      const skew = Math.round(Math.atan((end.y - ROOM.back.y) / Math.abs(end.x - ROOM.back.x)) * 1800 / Math.PI) / 10;
      return { x: cx - w / 2, y: cy - h / 2, w, skew: side === 'left' ? -skew : skew };
    };
    // The TV's home spot (set by PrøxyLAB in his pad): right wall, or the same
    // spot mirrored on the left wall.
    const HOME = { x: 1082, y: 135, w: 474 };
    const homeMount = (side) => side === 'left'
      ? { x: ROOM.w - HOME.x - HOME.w, y: HOME.y, w: HOME.w, skew: -fittedMount('right').skew }
      : { x: HOME.x, y: HOME.y, w: HOME.w, skew: fittedMount('right').skew };
    const defaultMount = () => homeMount('right');
    // This player's flat screen (in window pixels): starts in the top-left
    // corner; drag it anywhere, corner dot to resize. Kept on screen.
    const FLAT_GAP = 8;
    const flatBox = () => {
      const pf = prefs.flat || {};
      const w0 = typeof pf.w === 'number' ? pf.w : Math.round(Math.min(520, innerWidth * 0.38));
      const w = Math.max(200, Math.min(w0, innerWidth - 2 * FLAT_GAP, (innerHeight - 2 * FLAT_GAP) * 16 / 9));
      const h = tvHeight(w);
      const x = typeof pf.x === 'number' ? Math.max(FLAT_GAP, Math.min(pf.x, innerWidth - w - FLAT_GAP)) : FLAT_GAP;
      const y = typeof pf.y === 'number' ? Math.max(FLAT_GAP, Math.min(pf.y, innerHeight - h - FLAT_GAP)) : FLAT_GAP;
      return { x, y, w };
    };
    // Drag to move, corner dot to resize (owner, while placing it).
    let drag = null;
    let flatDrag = null, justDragged = false, clickTimer = 0;
    el.addEventListener('pointerdown', (e) => {
      if (!setup && normalView && mount) {
        e.preventDefault(); e.stopPropagation();
        flatDrag = { sx: e.clientX, sy: e.clientY, f: { ...flatBox() }, resize: e.target.classList.contains('hc-size'), moved: false };
        el.setPointerCapture(e.pointerId);
        return;
      }
      if (!setup || !mount) return;
      e.preventDefault(); e.stopPropagation();
      const k = scale(), rr = roomRect();
      drag = { sx: e.clientX, sy: e.clientY, kx: k.x * rr.s, ky: k.y * rr.s, m: { ...mount }, resize: e.target.classList.contains('hc-size') };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', (e) => {
      if (flatDrag) {
        const dx = e.clientX - flatDrag.sx, dy = e.clientY - flatDrag.sy;
        if (!flatDrag.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
        flatDrag.moved = true;
        prefs.flat = flatDrag.resize ? { ...flatDrag.f, w: flatDrag.f.w + dx } : { ...flatDrag.f, x: flatDrag.f.x + dx, y: flatDrag.f.y + dy };
        update();
        return;
      }
      if (!drag) return;
      const dx = (e.clientX - drag.sx) / drag.kx, dy = (e.clientY - drag.sy) / drag.ky;
      const m = drag.resize ? { ...drag.m, w: Math.min(1800, Math.max(80, drag.m.w + dx * 2)), x: drag.m.x - dx, y: drag.m.y - dx * 9 / 16 } : { ...drag.m, x: drag.m.x + dx, y: drag.m.y + dy };
      writeMount(m);
    });
    el.addEventListener('pointerup', () => {
      if (flatDrag) { justDragged = flatDrag.moved; flatDrag = null; if (justDragged) { prefs.flat = flatBox(); savePrefs(); } return; }
      if (drag) { drag = null; writeMount(mount, true); }
    });
    // Click: play/pause for everyone (anyone the owner lets control it). It
    // waits a moment, so the two clicks of a double-click don't pause it.
    // Double-click: watch it flat on your own screen, or put it back on the
    // wall. That's each player's own choice; nobody can do it for them.
    // Phones don't reliably send double-clicks, so there two quick taps count.
    const touchScreen = () => matchMedia('(hover: none) and (pointer: coarse)').matches;
    let lastTap = 0, toggledAt = 0;
    // A single click waits long enough to know it isn't the first half of a
    // double-click (Windows allows up to half a second between the two). If a
    // pause still went out just before a double-click, it's undone.
    const CLICK_WAIT = 420;
    const clickPlay = () => { toggledAt = performance.now(); togglePlay(); };
    const toggleFlat = () => {
      clearTimeout(clickTimer);
      if (performance.now() - toggledAt < 900) { toggledAt = 0; togglePlay(); }   // undo
      normalView = !normalView; update(); ui.refresh();
    };
    el.addEventListener('click', (e) => {
      if (setup) return;
      e.stopPropagation();
      if (justDragged) { justDragged = false; return; }   // that was a move, not a click
      clearTimeout(clickTimer);
      if (touchScreen()) {
        const t = performance.now();
        if (t - lastTap < CLICK_WAIT) { lastTap = 0; toggleFlat(); return; }   // double tap
        lastTap = t;
        clickTimer = setTimeout(clickPlay, CLICK_WAIT);
        return;
      }
      if (e.detail > 1) return;                            // part of a double-click
      clickTimer = setTimeout(clickPlay, CLICK_WAIT);
    });
    el.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      clearTimeout(clickTimer);
      if (setup || touchScreen()) return;                  // phones: handled by the taps above
      toggleFlat();
    });
    ['pointerdown', 'mousedown', 'touchstart'].forEach((t) => el.addEventListener(t, (e) => { if (!setup) e.stopPropagation(); }));
    // Hover, even when a game layer sits over the TV: check what's under the pointer.
    let hovRaf = 0;
    document.addEventListener('pointermove', (e) => {
      if (hovRaf || !el.isConnected) return;
      hovRaf = requestAnimationFrame(() => {
        hovRaf = 0;
        // Outside the TV's box: nothing to look up.
        const b = el.getBoundingClientRect();
        const inBox = e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom;
        const over = inBox && document.elementsFromPoint(e.clientX, e.clientY).some((n) => n === el || el.contains(n));
        el.classList.toggle('hc-hov', over);
      });
    }, { passive: true, capture: true });
    el.addEventListener('pointerleave', () => el.classList.remove('hc-hov'));
    let lastSig = '';
    function update() {
      const show = Boolean(mount && room && hasRemote() && (mode() === 'wall' || (setup && room.mine)));
      if (!show) { if (el.isConnected) el.remove(); lastSig = ''; return; }
      if (!style.isConnected) (document.head || document.documentElement).appendChild(style);
      const flat = normalView && !setup;
      // On the wall it lives in the room (so it scales with it); flat, on the
      // page itself, so it sits over every card and panel of the game.
      const host = flat ? document.body : layer();
      if (!host) return;
      if (el.parentElement !== host) {
        const ref = flat ? null : host.firstChild;
        // Chrome and Edge can move it without reloading the video (it keeps
        // playing, sound and all). Elsewhere moving a video frame reloads it:
        // then it starts again at the right second.
        let kept = false;
        if (el.isConnected && typeof host.moveBefore === 'function') { try { host.moveBefore(el, ref); kept = true; } catch (_) {} }
        if (!kept) {
          const moving = el.isConnected;
          host.insertBefore(el, ref);
          if (moving && player.vid) { player.unload(); reconcile(); }
        }
      }
      // Nothing changed since last time (same spot, size, view and state):
      // leave the TV alone.
      const sr = scene() ? scene().getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 };
      const sig = [JSON.stringify(mount), flat, setup, flat ? JSON.stringify(flatBox()) : '', Boolean(current), Boolean(current && current.playing),
        room && room.mine, canControl(), theme().acc, sr.left, sr.top, sr.width, sr.height, innerWidth, innerHeight].join('|');
      if (sig === lastSig) return;
      lastSig = sig;
      el.style.setProperty('--hc-acc', theme().acc);
      if (flat) {
        // Flat, facing this player, fixed in the top-left corner of the window.
        const f = flatBox();
        el.style.position = 'fixed';
        el.style.left = f.x + 'px'; el.style.top = f.y + 'px';
        el.style.width = f.w + 'px'; el.style.height = tvHeight(f.w) + 'px';   // 16:9 picture inside the bezel
        el.style.transform = 'none';
      } else {
        const rr = roomRect(), wPx = mount.w * rr.s;
        el.style.position = '';
        el.style.left = rr.left + mount.x * rr.s + 'px'; el.style.top = rr.top + mount.y * rr.s + 'px';
        el.style.width = wPx + 'px'; el.style.height = tvHeight(wPx) + 'px';
        el.style.transform = `skewY(${mount.skew}deg)`;
      }
      // Bezel and corners in proportion to the screen, on the wall and flat.
      const bz = flat ? bezelOf(flatBox().w)
        : bezelOf(mount.w * roomRect().s);
      el.style.setProperty('--hc-bz', bz + 'px');
      el.style.setProperty('--hc-r', Math.max(2, Math.round(bz * 0.45)) + 'px');
      el.style.setProperty('--hc-fs', Math.max(9, Math.round((flat ? flatBox().w : mount.w * roomRect().s) * 0.085)) + 'px');
      el.classList.toggle('hc-on', Boolean(current && current.playing));
      el.classList.toggle('hc-normal', flat);
      el.classList.toggle('hc-setup', setup);
      // (Written only when they change: every write counts as a page change.)
      if (idle.hidden !== Boolean(current)) idle.hidden = Boolean(current);
      // On hover: what a click and a double-click do. While moving the TV, how to move it.
      const hintText = setup ? 'Drag to move · corner dot to resize'
        : (current && canControl() ? (touchScreen() ? 'tap' : 'click') + ': pause/play · ' : '') + (touchScreen() ? 'double-tap: ' : 'double-click: ') + (flat ? 'back to wall' : 'watch normally');
      if (hint.textContent !== hintText) hint.textContent = hintText;
      if (hint.hidden !== !hintText) hint.hidden = !hintText;
    }
    return { update, screen: () => (el.isConnected ? frame : null), defaultMount, fittedMount: homeMount, isUp: () => el.isConnected };
  })();

  // ---- The in-game panel (themed like Hexed's other panels) ------------------------------------------
  const CSS = `
    :host { all: initial; }
    * { box-sizing: border-box; font-family: system-ui, -apple-system, "Segoe UI", Arial, sans-serif; }
    .win, .pill { --surface:#242424; --inner:#1b1b1b; --text:#fff; --sub:#bdbdbd; --btn:#3a3a3a; --btntext:#fff; --line:#000; }
    .glass { --surface:rgba(28,28,30,.58); --inner:rgba(0,0,0,.28); --btn:rgba(255,255,255,.14); }
    .light { --surface:#ffffff; --inner:#f1f1f1; --text:#242424; --sub:#5a5a5a; --btn:#e8e8e8; --btntext:#242424; }
    .win { position: fixed; z-index: 2147483000; width: 480px; min-width: 300px; max-width: calc(100vw - 16px);
      background: var(--surface); color: var(--text); border: 2px solid var(--line); border-radius: 14px; overflow: hidden;
      box-shadow: 0 18px 50px rgba(0,0,0,.5); display: flex; flex-direction: column; }
    .win.glass, .pill.glass { -webkit-backdrop-filter: blur(16px) saturate(115%); backdrop-filter: blur(16px) saturate(115%); }
    [hidden] { display: none !important; }
    header { display: flex; align-items: center; gap: 6px; padding: 8px 8px 8px 14px; cursor: move; user-select: none; touch-action: none;
      background: #1b1b1b; color: #fff; border-bottom: 1px solid var(--line); }
    .title { flex: 1; min-width: 0; font-size: 15px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      text-shadow: 0 1px 2px rgba(0,0,0,.35); }
    button { font: 700 12px/1 system-ui, -apple-system, "Segoe UI", Arial, sans-serif; color: var(--btntext); cursor: pointer;
      border: 1px solid var(--line); border-radius: 7px; background: var(--btn); padding: 7px 10px; white-space: nowrap; }
    button:hover:not(:disabled) { filter: brightness(1.12); }
    button:disabled { opacity: .45; cursor: default; }
    button.acc { background: var(--acc); color: #fff; }
    button.on { background: var(--acc); color: #fff; }
    header button { width: 28px; height: 28px; padding: 0; font-size: 14px; background: #3a3a3a; color: #fff; border-color: #000; }
    header button.wallbtn { width: auto; padding: 0 9px; font-size: 12px; }
    header button.x { background: #D9363E; border-color: #000; font-size: 17px; }
    .screen { position: relative; width: 100%; aspect-ratio: 16 / 9; background: #000; }
    .empty { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; text-align: center;
      padding: 18px; color: #9a9a9a; font-size: 13px; line-height: 1.45; }
    .unmute { position: absolute; left: 50%; bottom: 12px; transform: translateX(-50%); z-index: 2; }
    .ctl { display: flex; flex-direction: column; gap: 8px; padding: 10px 12px 12px; }
    .label { font-size: 11px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--sub); margin-top: 2px;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .row { display: flex; align-items: center; gap: 6px; }
    input[type=text] { flex: 1; min-width: 0; padding: 8px 10px; border: 1px solid var(--line); border-radius: 7px; background: var(--inner);
      color: var(--text); font: 13px system-ui, -apple-system, "Segoe UI", Arial, sans-serif; outline: none; }
    input[type=text]:focus { border-color: var(--acc); }
    input[type=range] { flex: 1; min-width: 60px; accent-color: var(--acc); }
    .time, .deg { font-size: 11px; color: var(--sub); white-space: nowrap; font-variant-numeric: tabular-nums; }
    .deg { min-width: 38px; text-align: right; }
    .note { font-size: 11px; color: var(--sub); line-height: 1.4; }
    .msg { font-size: 11px; color: #E5484D; }
    .msg:empty { display: none; }
    .viewer { display: flex; align-items: center; gap: 7px; padding: 9px 12px; border-bottom: 1px solid var(--line); }
    .viewer .vol { max-width: 150px; }
    .volv { font-size: 11px; color: var(--sub); min-width: 26px; font-variant-numeric: tabular-nums; }
    .results { display: flex; flex-direction: column; gap: 4px; max-height: 260px; overflow: auto; }
    .results:empty { display: none; }
    .res { display: flex; gap: 9px; align-items: center; padding: 5px; border: 1px solid transparent; border-radius: 8px; cursor: pointer; text-align: left;
      background: var(--inner); color: var(--text); font: inherit; width: 100%; }
    .res:hover { border-color: var(--acc); filter: none; }
    .res img { width: 96px; height: 54px; object-fit: cover; border-radius: 5px; flex: none; background: #000; }
    .res .rt { font-size: 12px; font-weight: 700; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; white-space: normal; }
    .res .rc { font-size: 11px; color: var(--sub); font-weight: 600; margin-top: 2px; white-space: normal; }
    .np { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
    .np .label { flex: none; margin: 0; }
    .nptitle { font-size: 13px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .queue { display: flex; flex-direction: column; gap: 4px; max-height: 170px; overflow: auto; }
    .qi { display: flex; align-items: center; gap: 6px; padding: 6px 8px; background: var(--inner); border-radius: 8px; }
    .qi .qt { flex: 1; min-width: 0; }
    .qi .rt { -webkit-line-clamp: 1; }
    .qi button { padding: 5px 8px; }
    .min .screen, .min .ctl, .min .viewer { display: none; }
    .remote .screen { display: none; }
    .pill { position: fixed; z-index: 2147483000; left: 50%; transform: translateX(-50%); display: flex; align-items: center; gap: 8px;
      padding: 8px 14px; border: 1px solid var(--line); border-radius: 999px; background: var(--surface); color: var(--text); cursor: pointer;
      box-shadow: 0 8px 22px rgba(0,0,0,.4); font: 700 12px system-ui, -apple-system, "Segoe UI", Arial, sans-serif; }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--acc); box-shadow: 0 0 8px var(--acc); flex: none; }
  `;
  const ui = (() => {
    const host = document.createElement('div');
    host.id = 'hexed-cinema';
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${CSS}</style>
      <div class="pill" hidden><span class="dot"></span><span class="pill-text">Watch together</span></div>
      <div class="win" hidden role="dialog" aria-label="TV Remote">
        <header>
          <span class="title">TV Remote</span>
          <button class="wallbtn" hidden>Back to wall</button>
          <button class="minbtn" title="Minimise" aria-label="Minimise">–</button>
          <button class="x" title="Close" aria-label="Close">×</button>
        </header>
        <div class="screen"><div class="empty"></div><button class="unmute acc" hidden>🔊 Tap to unmute</button></div>
        <div class="ctl">
          <div class="np"><span class="label">Now playing</span><span class="nptitle">Nothing yet</span></div>
          <div class="row ctl-only">
            <button class="startbtn acc" title="Start for everyone">▶</button><button class="pausebtn" title="Pause for everyone">❚❚</button>
            <button class="stopbtn" title="Stop this video for everyone">■</button>
            <input type="range" class="seek" min="0" max="100" step="1" value="0"><span class="time">0:00</span>
            <button class="nextbtn" title="Play the next video in the queue">⏭ Next</button>
          </div>
          <div class="note ownpick" hidden>The pad owner picked this video: you can play and pause it, but not stop or skip it.</div>
          <div class="row"><input type="text" class="link" placeholder="Search, or paste YouTube, Twitch, Archive or Vimeo links…" spellcheck="false"><button class="go acc">Add</button></div>
          <div class="results"></div>
          <div class="label qhead">Up next</div>
          <div class="queue"></div>
          <div class="row">
            <button class="mute" title="Mute / unmute" aria-label="Mute or unmute">🔊</button>
            <input type="range" class="vol" min="0" max="100" step="1" aria-label="Volume">
            <button class="ccbtn" title="Subtitles (when the video has them)">CC</button>
            <button class="fitbtn" title="Fit the whole YouTube picture to the screen (just for you)">⤢ Fit</button>
            <button class="ytbtn" title="YouTube's own controls for you: pick 1080p, 720p… from its ⚙ gear">⚙ Quality</button>
          </div>
          <div class="row owner-only tvrow">
            <span class="label" style="margin:0">TV</span>
            <button class="placebtn">Move / resize</button><button class="preset" data-side="left">Left wall</button><button class="preset" data-side="right">Right wall</button>
            <span style="flex:1"></span><button class="offbtn acc" title="Turn the TV off for everyone">⏻ Off</button>
          </div>
          <div class="row owner-only"><span class="label" style="margin:0">Guests</span>
            <button class="guestbtn" title="Let everyone in the pad play, pause, stop and pick videos (your own picks stay yours)">Can control the TV</button></div>
          <div class="row wall-edit"><span class="note">Angle</span><input type="range" class="skew" min="-45" max="45" step="0.5" value="0"><span class="deg">0°</span><button class="donebtn acc">Done</button></div>
          <div class="msg"></div>
        </div>
      </div>`;
    const $ = (s) => root.querySelector(s);
    const win = $('.win'), pill = $('.pill'), screen = $('.screen'), empty = $('.empty');
    const seek = $('.seek'), time = $('.time'), msg = $('.msg'), mute = $('.mute');
    const startBtn = $('.startbtn'), pauseBtn = $('.pausebtn'), nextBtn = $('.nextbtn');
    const skew = $('.skew'), deg = $('.deg'), results = $('.results'), queueEl = $('.queue');
    let open = false, closedFor = '', seeking = false, flashTimer = 0;

    // Always charcoal; the player's accent colour only on the main buttons.
    const paint = () => {
      const t = theme();
      [win, pill].forEach((n) => { n.style.setProperty('--acc', t.acc); n.classList.remove('glass', 'light'); });
    };
    // Pops up in the middle of the screen; drag the header to move it.
    const placeWin = () => {
      const w = Math.min(440, innerWidth - 16);
      win.style.width = w + 'px';
      win.style.left = Math.round((innerWidth - w) / 2) + 'px';
      win.style.top = '0px';
      requestAnimationFrame(() => { win.style.top = Math.max(8, Math.round((innerHeight - win.offsetHeight) / 2)) + 'px'; });
    };
    const placePill = () => {};
    $('header').addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      const r = win.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
      const move = (ev) => {
        win.style.left = Math.min(Math.max(0, ev.clientX - dx), innerWidth - 60) + 'px';
        win.style.top = Math.min(Math.max(0, ev.clientY - dy), innerHeight - 40) + 'px';
      };
      const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); };
      addEventListener('pointermove', move); addEventListener('pointerup', up);
    });
    // Typing in the panel isn't game input (walking, chat shortcuts).
    ['keydown', 'keyup', 'keypress'].forEach((t) => win.addEventListener(t, (e) => e.stopPropagation()));

    const show = () => { open = true; closedFor = ''; paint(); win.hidden = false; placeWin(); reconcile(); refresh(); };
    const hide = () => {
      open = false; win.hidden = true; win.classList.remove('min');
      closedFor = current ? current.v + '@' + current.at : 'idle';
      if (popped) { popped = false; wall.update(); }
      if (setup) { setup = false; if (mount) writeMount(mount, true); wall.update(); }
      reconcile(); refresh();
    };
    $('.x').onclick = hide;
    $('.minbtn').onclick = () => win.classList.toggle('min');
    $('.wallbtn').onclick = () => {
      if (mode() === 'wall') { normalView = !normalView; wall.update(); refresh(); return; }   // flat view <-> wall
      popped = false; reconcile(); wall.update(); refresh();
    };
    // A "TV Remote" item in the room opens this remote (not while editing the
    // pad, so it can still be moved). The game decides furniture clicks by
    // pixels, so the click point is checked against each remote's box.
    const editing = () => document.body.classList.contains('room-editing') || document.body.classList.contains('mp-locked') ||
      Boolean(document.querySelector('#ui.editing'));
    const remoteAt = (x, y) => [...document.querySelectorAll('#furniture-layer .furniture.everyday-tv-remote')].some((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
    });
    // A small note by the remote (the remote panel isn't open).
    let tipEl = null, tipTimer = 0;
    const tip = (text, x, y) => {
      if (!tipEl) {
        tipEl = document.createElement('div');
        tipEl.setAttribute('data-html2canvas-ignore', 'true');
        tipEl.style.cssText = 'position:fixed;z-index:2147483600;transform:translate(-50%,-130%);padding:7px 11px;border-radius:9px;' +
          'background:#242424;color:#fff;border:1px solid #000;box-shadow:0 0 0 1px #3a3a3a inset,0 8px 22px rgba(0,0,0,.45);' +
          'font:700 12px system-ui,-apple-system,"Segoe UI",Arial,sans-serif;white-space:nowrap;pointer-events:none;transition:opacity .2s;';
      }
      tipEl.textContent = text;
      tipEl.style.left = x + 'px'; tipEl.style.top = y + 'px'; tipEl.style.opacity = '1';
      document.body.appendChild(tipEl);
      clearTimeout(tipTimer);
      tipTimer = setTimeout(() => { tipEl.style.opacity = '0'; setTimeout(() => tipEl.remove(), 250); }, 2200);
    };
    const onRemote = (e) => {
      if (!room || editing() || e.button > 0) return;
      if (e.target.closest && e.target.closest('#hexed-cinema, #hexed-cinema-wall, #ui, .mp-ui, #top-hud, #bottom-nav')) return;
      if (!remoteAt(e.clientX, e.clientY)) return;
      e.preventDefault(); e.stopPropagation();          // pick up the remote, don't walk there
      if (e.type !== 'pointerdown') return;
      if (open) { hide(); return; }
      if (mount) { show(); return; }
      // A pad's TV works only if its owner has Hexed: their game saves the
      // TV's spot for the pad (see ownerSetup), so no spot = no Hexed.
      if (room.mine || savedSpot()) powerOn();
      else tip(loaded ? 'This pad’s owner doesn’t have Hexed.' : 'One moment…', e.clientX, e.clientY);
    };
    ['pointerdown', 'mousedown', 'click'].forEach((t) => document.addEventListener(t, onRemote, true));

    // Each player's own sound, subtitles and picture.
    const vol = $('.vol');
    vol.value = String(prefs.vol);
    mute.onclick = () => { prefs.muted = !(prefs.muted || player.muted); player.muted = prefs.muted; player.cmd(prefs.muted ? 'mute' : 'unMute'); ui.needsUnmute = false; savePrefs(); refresh(); };
    vol.addEventListener('input', () => {
      prefs.vol = +vol.value; player.cmd('setVolume', [prefs.vol]);
      if (prefs.muted && prefs.vol > 0) { prefs.muted = false; player.muted = false; player.cmd('unMute'); }
      savePrefs(); refresh();
    });
    $('.ytbtn').onclick = () => { prefs.yt = !prefs.yt; savePrefs(); reconcile(); refresh(); };
    $('.ccbtn').onclick = () => { prefs.cc = !prefs.cc; savePrefs(); applyCaptions(); refresh(); };
    $('.fitbtn').onclick = () => { prefs.fit = !prefs.fit; savePrefs(); player.fitYouTube(); refresh(); };
    $('.unmute').onclick = () => { prefs.muted = false; player.cmd('unMute'); player.cmd('playVideo'); player.muted = false; ui.needsUnmute = false; savePrefs(); refresh(); };

    // Adding a video: anyone. It goes in the queue (the owner's first one,
    // with nothing on, loads straight onto the TV, paused).
    const addVideo = (v, title) => {
      $('.link').value = ''; results.replaceChildren();
      enqueue(v, title).then((r) => { if (r) flash(r); });
    };
    const note = (text) => Object.assign(document.createElement('div'), { className: 'note', textContent: text });
    const searchOrAdd = () => {
      const text = $('.link').value.trim();
      if (!text) return;
      const v = videoIdOf(text);
      if (v) { addVideo(v, ''); return; }
      if (/^https?:\/\//i.test(text)) {
        results.replaceChildren(note('Loading…'));
        parseLink(text).then((r) => {
          results.replaceChildren();
          if (r && r.v) addVideo(r.v, r.title);
          else flash((r && r.error) || 'That link can’t be played here.');
        });
        return;
      }
      results.replaceChildren(note('Searching…'));
      searchYouTube(text).then((items) => {
        results.replaceChildren();
        if (!items.length) { results.append(Object.assign(document.createElement('div'), { className: 'note', textContent: 'No videos found.' })); return; }
        items.forEach((it) => {
          const b = document.createElement('button'); b.type = 'button'; b.className = 'res';
          const img = document.createElement('img'); img.src = it.thumb || `https://i.ytimg.com/vi/${it.id}/mqdefault.jpg`; img.alt = '';
          const txt = document.createElement('div');
          txt.append(Object.assign(document.createElement('div'), { className: 'rt', textContent: it.title }), Object.assign(document.createElement('div'), { className: 'rc', textContent: it.channel }));
          b.append(img, txt);
          b.onclick = () => addVideo(it.id, it.title);
          results.append(b);
        });
      }, (e) => { results.replaceChildren(); flash(e.message); });
    };
    $('.go').onclick = searchOrAdd;
    $('.link').addEventListener('keydown', (e) => { if (e.key === 'Enter') searchOrAdd(); });

    // Playback: the owner, and anyone the owner lets control the TV.
    startBtn.onclick = () => { if (current && !current.playing) togglePlay(); };
    pauseBtn.onclick = () => { if (current && current.playing) togglePlay(); };
    $('.stopbtn').onclick = () => stopShared();
    nextBtn.onclick = () => playNext(true);
    $('.guestbtn').onclick = () => setGuests(!guestsAllowed());
    seek.addEventListener('input', () => { seeking = true; time.textContent = fmt(+seek.value) + ' / ' + fmt(player.duration); });
    seek.addEventListener('change', () => { seeking = false; if (current) write({ ...current, pos: +seek.value }); });

    // Owner: the TV.
    $('.placebtn').onclick = () => { setup = !setup; popped = false; normalView = false; if (!setup && mount) writeMount(mount, true); reconcile(); wall.update(); refresh(); };
    $('.donebtn').onclick = () => { setup = false; if (mount) writeMount(mount, true); wall.update(); refresh(); };
    $('.offbtn').onclick = powerOff;
    skew.addEventListener('input', () => { if (mount) writeMount({ ...mount, skew: +skew.value }); });
    root.querySelectorAll('.preset').forEach((b) => {
      b.onclick = () => {
        if (!mount) return;
        // Same size and height, mirrored onto the other wall if it isn't there yet.
        const onLeft = mount.skew < 0 || (mount.skew === 0 && mount.x + mount.w / 2 < 960);
        const angle = Math.abs(mount.skew) || Math.abs(wall.fittedMount('right').skew);
        const want = b.dataset.side === 'left';
        const x = onLeft === want ? mount.x : 1920 - mount.x - mount.w;
        writeMount({ ...mount, x, skew: want ? -angle : angle }, true);
      };
    });

    const flash = (text) => { msg.textContent = text; clearTimeout(flashTimer); flashTimer = setTimeout(() => { msg.textContent = ''; }, 6000); };

    let queueSig = '';
    const drawQueue = (q, mine, canPlay) => {
      const me = myName().toLowerCase();
      const sig = JSON.stringify([q.map((i) => i.id), mine, canPlay, me]);
      if (sig === queueSig) return;
      queueSig = sig;
      queueEl.replaceChildren();
      if (!q.length) { queueEl.append(Object.assign(document.createElement('div'), { className: 'note', textContent: 'Nothing queued. Add a video above.' })); return; }
      q.forEach((it, i) => {
        const row = document.createElement('div'); row.className = 'qi';
        const t = document.createElement('div'); t.className = 'qt';
        t.append(Object.assign(document.createElement('div'), { className: 'rt', textContent: (i + 1) + '. ' + (it.title || it.v) }),
          Object.assign(document.createElement('div'), { className: 'rc', textContent: 'added by ' + it.by }));
        row.append(t);
        if (canPlay) {
          const p = document.createElement('button'); p.textContent = '▶'; p.title = 'Play now'; p.className = 'acc';
          p.onclick = () => playItem(it, true);
          row.append(p);
        }
        if (mine || String(it.by).toLowerCase() === me) {
          const x = document.createElement('button'); x.textContent = '✕'; x.title = 'Remove from the queue';
          x.onclick = () => unqueue(it.id);
          row.append(x);
        }
        queueEl.append(row);
      });
    };

    function refresh() {
      const st = current, r = room, onWall = mode() === 'wall';
      const key = st ? st.v + '@' + st.at : 'idle';
      pill.hidden = true;
      // No TV on the wall and something new plays: open for viewers.
      if (!open && st && st.playing && !onWall && closedFor !== key && closedFor.split('@')[0] !== st.v) show();
      if (!open) return;
      if (!r) { hide(); return; }
      if (!st && !mount && !r.mine) { hide(); return; }
      paint();
      win.classList.toggle('remote', onWall);
      root.querySelectorAll('.owner-only').forEach((n) => { n.hidden = !r.mine; });
      const ctl = canControl(), over = canOverride();
      root.querySelectorAll('.ctl-only').forEach((n) => { n.hidden = !ctl; });
      $('.ownpick').hidden = !(ctl && st && !over);
      $('.stopbtn').disabled = !st || !over;
      $('.guestbtn').textContent = guestsAllowed() ? '✓ Can control the TV' : '✕ Can’t control the TV';
      $('.guestbtn').classList.toggle('on', guestsAllowed());
      $('.wallbtn').hidden = !(mount && st);
      $('.wallbtn').textContent = onWall && !normalView ? 'Watch normally' : 'Back to wall';
      $('.nptitle').textContent = st ? (player.title || 'Loading…') + (st.playing ? '' : ' (paused)') : 'Nothing yet';
      mute.textContent = prefs.muted || player.muted ? '🔇' : '🔊';
      if (root.activeElement !== vol) vol.value = String(prefs.vol);
      $('.ytbtn').classList.toggle('on', prefs.yt);
      const isYt = !st || kindOf(st.v) === 'yt';
      $('.ytbtn').hidden = onWall || !isYt;
      $('.ccbtn').hidden = !isYt;
      $('.fitbtn').hidden = !isYt;
      $('.fitbtn').classList.toggle('on', Boolean(prefs.fit));
      $('.ccbtn').classList.toggle('on', prefs.cc);
      empty.textContent = player.error
        ? (player.error === 101 || player.error === 150 ? 'This video can’t be played outside YouTube.' : 'This video can’t be played.')
        : st ? '' : 'Nothing is playing.';
      empty.hidden = Boolean(st && !player.error && player.vid);
      $('.unmute').hidden = true;
      startBtn.disabled = !st || st.playing;
      pauseBtn.disabled = !st || !st.playing;
      // The seek bar only once the video has started (not for one that's
      // just loaded and waiting at 0:00).
      const started = Boolean(st && (st.playing || st.pos > 0.5));
      seek.hidden = !started; time.hidden = !started;
      pauseBtn.hidden = !started;
      seek.disabled = !started;
      const q = queueList();
      nextBtn.disabled = !q.length || !over;
      $('.qhead').textContent = q.length ? `Up next (${q.length})` : 'Up next';
      drawQueue(q, r.mine, over && Boolean(mount || r.mine));
      if (!seeking) {
        const t = st ? expected(st) : 0;
        seek.max = String(Math.max(1, Math.floor(player.duration || t + 1)));
        seek.value = String(Math.floor(t));
        time.textContent = fmt(t) + (player.duration ? ' / ' + fmt(player.duration) : '');
      }
      $('.tvrow').hidden = !r.mine || !mount;
      $('.placebtn').textContent = setup ? 'Done moving' : 'Move / resize';
      $('.wall-edit').hidden = !r.mine || !mount || !setup;
      if (mount && root.activeElement !== skew) skew.value = String(mount.skew);
      if (mount) deg.textContent = (Math.round(mount.skew * 10) / 10) + '°';
    }

    const mount_ = () => { if (!host.isConnected) (document.body || document.documentElement).appendChild(host); };
    mount_();
    addEventListener('resize', () => { placePill(); wall.update(); });
    return { refresh, flash, show, close: () => { if (open) hide(); }, mount: mount_, needsUnmute: false, isOpen: () => open, screen: () => screen };
  })();

  // ---- Start -------------------------------------------------------------------------------
  if (!base) { log('not set up yet (no Firebase link)'); return; }
  syncClock().then(() => setInterval(syncClock, 10 * 60 * 1000));
  const checkRoom = () => {
    ui.mount();
    const r = currentRoom();
    const changed = (r && r.key) !== (room && room.key);
    // Leaving a pad (the owner too) stops the video for that player only; it
    // keeps playing for everyone still there.
    room = r;
    if (changed) { log('pad:', r ? `${r.title} (${r.owner})${r.mine ? ' · yours' : ''}` : 'none'); player.unload(); subscribe(); sendBong(); }
    else { current = validState(raw && raw.play); mount = validMount(raw && raw.mount); }
    wall.update(); ui.refresh();
  };
  // Rule: the TV needs a TV Remote in the pad. If the owner's pad has
  // furniture but no remote for a few seconds (it was put away), the TV goes.
  // Everyone: no remote in the room, no TV on the wall. The owner's game also
  // turns it off for good after a few seconds without one.
  let remoteMiss = 0, remoteRoom = null;
  const remoteGuard = () => {
    if (!room || !room.mine || !mount) { remoteMiss = 0; return; }
    if (remoteRoom !== room.key) { remoteRoom = room.key; remoteMiss = 0; }
    if (!document.getElementById('furniture-layer') || hasRemote()) { remoteMiss = 0; return; }
    if (++remoteMiss >= 5) { remoteMiss = 0; log('no TV Remote in the pad: TV off'); powerOff(); }
  };
  // The owner's game marks their pad as a Hexed pad by saving the TV's spot
  // (with the TV off), so guests can use the remotes there.
  const ownerSetup = () => {
    if (room && room.mine && loaded && !savedSpot() && document.getElementById('furniture-layer')) {
      writeMount(wall.defaultMount(), true, { off: true });
    }
  };
  checkRoom();
  setInterval(checkRoom, 1500);
  setInterval(() => { reconcile(); autoAdvance(); remoteGuard(); ownerSetup(); ui.refresh(); wall.update(); }, 1000);
  log('ready');
}

// ---- Staying up to date ------------------------------------------------------
// On every game load Hexed asks GitHub for the newest version. If this copy is
// older (the manager didn't update it, or the tab predates the update), a small
// notice offers a one-click update. A second installed copy is pointed out too.
const INSTALL_URL = 'https://raw.githubusercontent.com/proxylabmedia/hexed-proxylab/main/hexed.user.js';
const RUNNING_VERSION = (() => { try { return GM_info.script.version || ''; } catch (_) { return ''; } })();
function partUpdateCheck() {
  const newer = (a, b) => {
    const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
      const d = (x[i] || 0) - (y[i] || 0);
      if (d) return d > 0;
    }
    return false;
  };
  // A clean charcoal card at the bottom centre, in the player's accent colour.
  // The player's Hexed theme: background (charcoal / white / glass) and accent.
  const themeOf = () => {
    // Hexed off: no theme is on, so the plain charcoal card with orange.
    if (hexedOff) return { acc: '#F07818', bg: 'charcoal' };
    const presets = { orange: '#F07818', red: '#E04848', blue: '#6AA8E8', green: '#2EA043', purple: '#8B5CF6', pink: '#E07AA5', amber: '#D98A1C', charcoal: '#5a5a5a' };
    let st = {};
    try { st = JSON.parse(localStorage.getItem('miplanet_theme_state_v2200') || '{}'); } catch (_) {}
    const acc = st.mode === 'custom' && /^#[0-9a-f]{6}$/i.test(st.customHex || '') ? st.customHex : (presets[st.presetKey] || '#F07818');
    const bg = st.backgroundMode === 'light' || st.backgroundMode === 'white' ? 'light' : st.backgroundMode === 'glass' ? 'glass' : 'charcoal';
    return { acc, bg };
  };
  // Shown only once the player is fully in the game: loading done, signed in,
  // and no welcome screen up, steadily for a moment.
  const whenInGame = (done) => {
    let calm = 0;
    const tick = () => {
      const loading = document.querySelector('.mp-loading');
      const name = document.getElementById('hud-player-name');
      const welcomeUp = [...document.querySelectorAll('body > *')].some((e) => e.shadowRoot && e.shadowRoot.querySelector('.win .grid'));
      const ready = document.body && !document.body.classList.contains('mp-locked') && (!loading || loading.hidden) &&
        name && name.textContent.trim() && name.textContent.trim() !== 'Player' && !welcomeUp;
      calm = ready ? calm + 1 : 0;
      if (calm >= 3) done(); else setTimeout(tick, 700);
    };
    tick();
  };
  // Shown on every load while it still applies (once per page).
  const shownKeys = new Set();
  // inStack: put the card in the game's own notification stack (bottom right),
  // the width of the notifications there, instead of at the bottom centre.
  const notice = (key, title, detail, button, now, inStack = false) => {
    if (shownKeys.has(key)) return;
    shownKeys.add(key);
    const show = () => {
      if (!document.body) return setTimeout(show, 500);
      if (now) document.querySelectorAll('.hexed-notice-host').forEach((n) => n.remove());   // one at a time
      const host = document.createElement('div');
      host.className = 'hexed-notice-host';
      host.setAttribute('data-html2canvas-ignore', 'true');
      const root = host.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>
        :host { all: initial; }
        .card { position: fixed; left: 50%; bottom: 22px; z-index: 2147483645; display: flex; align-items: center; gap: 13px;
          width: max-content; max-width: calc(100vw - 24px); box-sizing: border-box; padding: 12px 12px 12px 14px;
          background: #242424; color: #fff; border: 1px solid #000; border-radius: 14px;
          box-shadow: 0 0 0 1px #3a3a3a inset, 0 14px 36px rgba(0,0,0,.5);
          font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
          transform: translateX(-50%); animation: up .38s cubic-bezier(.2,1.2,.4,1) both; }
        @keyframes up { from { opacity: 0; transform: translate(-50%, 14px); } }
        .icon { flex: none; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center;
          background: color-mix(in srgb, var(--acc) 18%, transparent); border: 1px solid color-mix(in srgb, var(--acc) 55%, #000); }
        .icon svg { width: 18px; height: 18px; }
        .text { min-width: 0; }
        .t { font-size: 14px; font-weight: 800; line-height: 1.2; }
        .d { margin-top: 3px; font-size: 12px; font-weight: 600; color: #b8b8b8; line-height: 1.3; }
        .go { flex: none; margin-left: 4px; padding: 8px 14px; border: 1px solid #000; border-radius: 9px; cursor: pointer;
          background: var(--acc); color: #fff; font: 800 13px system-ui, -apple-system, "Segoe UI", Arial, sans-serif; }
        .go:hover { filter: brightness(1.1); }
        .x { flex: none; width: 26px; height: 26px; padding: 0; border: 0; border-radius: 7px; background: transparent; color: #8d8d8d;
          font: 18px/1 Arial, sans-serif; cursor: pointer; }
        .x:hover { background: #333; color: #fff; }
        .card.light { background: #ffffff; color: #242424; box-shadow: 0 14px 36px rgba(0,0,0,.25); }
        .card.light .d { color: #5a5a5a; }
        .card.light .x { color: #777; } .card.light .x:hover { background: #ececec; color: #242424; }
        .card.glass { background: rgba(28,28,30,.58); -webkit-backdrop-filter: blur(16px) saturate(115%); backdrop-filter: blur(16px) saturate(115%);
          box-shadow: 0 0 0 1px rgba(255,255,255,.08) inset, 0 14px 36px rgba(0,0,0,.4); }
        .card.glass .d { color: #d6d6d6; } .card.glass .x { color: #cfcfcf; } .card.glass .x:hover { background: rgba(255,255,255,.12); }
        /* In the game's notification stack: same card, the stack's width. */
        .card.stacked { position: relative; left: auto; bottom: auto; z-index: auto; width: 100%; max-width: none; transform: none;
          animation: inStack .32s cubic-bezier(.2,1.2,.4,1) both; }
        @keyframes inStack { from { opacity: 0; transform: translateX(24px); } }
        .card.stacked { gap: 10px; padding: 10px 8px 10px 11px; }
        .card.stacked .text { flex: 1; min-width: 0; }
        .card.stacked .icon { width: 30px; height: 30px; }
        .card.stacked .icon svg { width: 15px; height: 15px; }
        .card.stacked .t { font-size: 13.5px; white-space: nowrap; }
        .card.stacked .d { font-size: 11.5px; }
        .card.stacked .go { padding: 7px 11px; font-size: 12.5px; margin-left: 0; }
        .card.stacked .x { width: 22px; height: 22px; }
        @media (prefers-reduced-motion: reduce) { .card { animation: none; } }
      </style>
      <div class="card" role="status">
        <div class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="color:var(--acc)">
          <path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v5h-5"/></svg></div>
        <div class="text"><div class="t"></div><div class="d"></div></div>
        ${button ? '<button class="go" type="button"></button>' : ''}
        <button class="x" type="button" aria-label="Close" title="Close">×</button>
      </div>`;
      const card = root.querySelector('.card');
      const th = themeOf();
      card.style.setProperty('--acc', th.acc);
      if (th.bg !== 'charcoal') card.classList.add(th.bg);
      root.querySelector('.t').textContent = title;
      root.querySelector('.d').textContent = detail;
      root.querySelector('.x').onclick = () => host.remove();
      const go = root.querySelector('.go');
      if (go) {
        go.textContent = button.label;
        go.onclick = () => {
          root.querySelector('.t').textContent = button.reloads ? 'Updating…' : 'Install it, then reload the game';
          root.querySelector('.d').textContent = button.reloads ? 'Loading the new version.' : 'Your script manager opened the update in a new tab.';
          go.remove();
          button.onClick();
        };
      }
      const stack = inStack && [...document.querySelectorAll('.mp-notifications')].find((n) => n.getClientRects().length);
      if (stack) {
        card.classList.add('stacked');
        host.style.cssText = 'display:block;pointer-events:auto';
        stack.append(host);
      } else document.body.appendChild(host);
    };
    if (now) show(); else whenInGame(show);
  };
  // See it any time: script menu > "Preview update notice" (nothing is installed).
  try {
    GM_registerMenuCommand('Preview update notice', () => {
      const v = RUNNING_VERSION || '6.2';
      const next = v.replace(/(\d+)$/, (n) => String(+n + 1));
      notice('hexed_notice_preview_' + Date.now(), 'Update available', 'A new update for Hexed 9.0 is out now.', {
        label: 'Update', onClick: () => {}
      }, true);
    });
  } catch (_) {}
  if (extraCopy) {
    notice('hexed_notice_two_copies', 'Two copies of Hexed are installed', 'Open Violentmonkey or Tampermonkey and remove the older one.');
  }
  if (!RUNNING_VERSION || typeof GM_xmlhttpRequest !== 'function') return;
  const autoOn = () => Boolean(gmGet(AUTO_ON_KEY, false));
  const gmSet = (k, v) => { try { if (typeof GM_setValue === 'function') GM_setValue(k, v); } catch (_) {} };
  // Auto-update on: the newest version is kept ready and Update applies it by
  // reloading the game. Off: Update opens the install page as before.
  const updateButton = () => autoOn()
    ? { label: 'Update', onClick: () => location.reload(), reloads: true }
    : { label: 'Update', onClick: () => window.open(INSTALL_URL, '_blank') };
  // Ask GitHub for the newest version. On load, only an update is shown;
  // from the menu ("Check for updates") there's always an answer.
  const check = (asked, lead = '', live = false) => GM_xmlhttpRequest({
    method: 'GET', url: INSTALL_URL + '?check=' + Date.now(), timeout: 20000, anonymous: true,
    onload: (r) => {
      const text = r.responseText || '';
      const m = /^\/\/\s*@version\s+(\S+)/m.exec(text);
      try { console.info('[Hexed] running', RUNNING_VERSION, '· newest', m ? m[1] : '?'); } catch (_) {}
      if (m && newer(m[1], RUNNING_VERSION)) {
        if (autoOn() && /==\/UserScript==/.test(text) && text.length < 6e6) gmSet(AUTO_CODE_KEY, text);
        notice('hexed_notice_update_' + m[1] + (asked ? '_' + Date.now() : ''), lead ? lead + ' · update available' : 'Update available',
          'A new update for Hexed 9.0 is out now.', updateButton(), asked, live);
      } else {
        // Up to date: no stored copy is needed once the installed one is as new.
        if (m && !newer(m[1], INSTALLED_VERSION)) gmSet(AUTO_CODE_KEY, '');
        if (asked) {
          notice('hexed_notice_current_' + Date.now(), m ? (lead ? lead + ' · up to date' : 'Hexed is up to date') : 'Couldn’t check for updates',
            m ? 'You have the newest Hexed 9.0.' : 'GitHub didn’t answer. Try again in a minute.', null, true);
        }
      }
    },
    onerror: () => { if (asked) notice('hexed_notice_current_' + Date.now(), 'Couldn’t check for updates', 'GitHub didn’t answer. Try again in a minute.', null, true); }
  });
  try { GM_registerMenuCommand('Check for updates', () => check(true)); } catch (_) {}
  try {
    GM_registerMenuCommand(autoOn() ? 'Auto-update: On (click to turn off)' : 'Auto-update: Off (click to turn on)', () => {
      const on = !autoOn();
      gmSet(AUTO_ON_KEY, on);
      if (!on) gmSet(AUTO_CODE_KEY, '');
      if (on) check(true, 'Auto-update is on');
      else notice('hexed_notice_auto_' + Date.now(), 'Auto-update is off', 'Updates come through Tampermonkey / Violentmonkey again.', null, true);
    });
  } catch (_) {}
  check(false);
  // Live: while the game is open, a tiny look at GitHub every 5 minutes (just
  // the first lines of the script, where its version is). A new version
  // brings up the notice right away, mid-game, once per version.
  let lastPeek = Date.now(), told = '';
  const peek = () => {
    if (document.hidden) return;
    lastPeek = Date.now();
    GM_xmlhttpRequest({
      method: 'GET', url: INSTALL_URL + '?peek=' + Date.now(), timeout: 20000, anonymous: true,
      headers: { Range: 'bytes=0-1499' },
      onload: (r) => {
        const m = /^\/\/\s*@version\s+(\S+)/m.exec(r.responseText || '');
        if (!m || told === m[1] || !newer(m[1], RUNNING_VERSION)) return;
        told = m[1];
        check(false, '', true);            // the full check: notice (in the game's stack) and Auto-update's copy
      }
    });
  };
  setInterval(peek, 5 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - lastPeek > 5 * 60 * 1000) peek(); });
}

// With Hexed off in Settings, the update check is all that runs (once, even
// with two copies installed), so updates are never missed.
if (!hexedOff || !document.documentElement.dataset.hexedOffCheck) {
  if (hexedOff) document.documentElement.dataset.hexedOffCheck = '1';
  runHere('Update check', partUpdateCheck);
}
if (hexedOff) return;

if (ACCESS_URL) runHere('Access', partAccess); else startHexed();
})();
