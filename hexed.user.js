// ==UserScript==
// @name         Hexed 6.1 by PrøxyLAB
// @namespace    https://miplanetgame.com/proxylab
// @version      6.1
// @description  PrøxyLAB tools in one: Night Shift theme, Performance controls, Floating Game Hub, Room Copier and Emojis.
// @author       PrøxyLAB
// @match        https://miplanetgame.com/*
// @match        https://www.miplanetgame.com/*
// @grant        GM_registerMenuCommand
// @run-at       document-end
// @updateURL    https://raw.githubusercontent.com/r8vnb4tjth-png/hexed-proxylab/main/hexed.user.js
// @downloadURL  https://raw.githubusercontent.com/r8vnb4tjth-png/hexed-proxylab/main/hexed.user.js
// ==/UserScript==

/*
 * Hexed 6.1 by PrøxyLAB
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
 */
(() => {
  'use strict';
  if (!/(^|\.)miplanetgame\.com$/i.test(location.hostname)) return;
  if (document.documentElement.dataset.hexedRunning) {
    console.warn('[Hexed 6.1 by PrøxyLAB] Already running; this extra copy is not starting.');
    return;
  }
  document.documentElement.dataset.hexedRunning = '6.1';

  const TAG = '[Hexed 6.1 by PrøxyLAB]';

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
  (function(_0x4f7521,_0x4556fb){const _0x49138a=_hxa_0x4324,_0x296326=_0x4f7521();while(!![]){try{const _0x87da70=parseInt(_0x49138a(0x671))/0x1*(-parseInt(_0x49138a(0x42f))/0x2)+-parseInt(_0x49138a(0x362))/0x3*(-parseInt(_0x49138a(0x240))/0x4)+parseInt(_0x49138a(0x23d))/0x5*(-parseInt(_0x49138a(0x2f2))/0x6)+-parseInt(_0x49138a(0x1ea))/0x7*(parseInt(_0x49138a(0x723))/0x8)+-parseInt(_0x49138a(0x30d))/0x9+parseInt(_0x49138a(0x404))/0xa+parseInt(_0x49138a(0x463))/0xb;if(_0x87da70===_0x4556fb)break;else _0x296326['push'](_0x296326['shift']());}catch(_0x195853){_0x296326['push'](_0x296326['shift']());}}}(_hxa_0x18c4,0xa4a70));const _hxa_0x56fe41=(function(){let _0x23c12a=!![];return function(_0x4a6588,_0x6da087){const _0x2c813c=_0x23c12a?function(){if(_0x6da087){const _0x2efc6c=_0x6da087['apply'](_0x4a6588,arguments);return _0x6da087=null,_0x2efc6c;}}:function(){};return _0x23c12a=![],_0x2c813c;};}()),_hxa_0x39cb69=_hxa_0x56fe41(this,function(){const _0x5452ee=_hxa_0x4324,_0x5d48b1={'EPrTy':_0x5452ee(0x107)};return _hxa_0x39cb69['toString']()[_0x5452ee(0x171)](_0x5d48b1['EPrTy'])['toString']()[_0x5452ee(0x3b8)](_hxa_0x39cb69)[_0x5452ee(0x171)]('(((.+)+)+)+$');});function _hxa_0x18c4(){const _0x28d9b4=['translate','uItKP','clown\x20face\x20circus','hand\x20with\x20fingers\x20splayed','Purple','blue\x20heart\x20love','alt','mp-corner-tools-startup-hide','raising\x20hands\x20celebration\x20hooray','\x20!important;\x20border-color:\x20','inset\x200\x200\x205px\x20rgba(224,\x2072,\x2072,\x200.95),\x20inset\x200\x200\x2012px\x20rgba(224,\x2072,\x2072,\x200.55),\x200\x200\x202px\x20rgba(224,\x2072,\x2072,\x200.18)','mp-corner-tools-preclose-style','label','opacity\x20250ms\x20ease,\x20transform\x20250ms\x20ease','HCkZW','MuajB','setItem','MTivD','Tcumz',':not(#pad-lock-button):not(#pad-lock-button\x20*)','MuKHI','\x0a\x20\x20\x20\x20\x20\x20','face\x20savoring\x20food\x20yummy\x20delicious\x20tongue','bomb','hoverTint','vaykb','click','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20fill:\x20currentColor\x20!important;\x20stroke:\x20currentColor\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20filter:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#corner-tools-toggle','hidden','RYdXV','okcGh','top','raised\x20hand\x20stop\x20high\x20five','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20position:\x20fixed\x20!important;\x20z-index:\x202147483647\x20!important;\x20flex-direction:\x20column\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20align-items:\x20center\x20!important;\x20gap:\x205px\x20!important;\x20padding:\x206px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20','Faces','Unlock','sort','[role=\x22status\x22]','filter','aspect-ratio','),\x0a\x20\x20\x20\x20\x20\x20\x20\x20#','linear-gradient(135deg,\x20rgba(255,255,255,0.95)\x200%,\x20rgba(205,225,245,0.75)\x2055%,\x20rgba(150,180,215,0.8)\x20100%)','\x20{\x20border-top-color:\x20#000000\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat.mp-chat','button:not([data-mp-rate]):not(.mp-swatch-btn):not(#','\x20!important;\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#bottom-nav','wdFBn','has','shushing\x20face\x20quiet\x20secret\x20shh','INPUT','resize','TmVur','smiling\x20face\x20with\x20horns\x20devil\x20evil\x20purple','-1px','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20transparent\x20!important;\x20background-color:\x20transparent\x20!important;\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x20none\x20!important;\x20border-radius:\x200\x20!important;\x20box-shadow:\x20none\x20!important;\x20outline:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#hud-level,\x20#hud-level\x20*\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-text-fill-color:\x20#FFFFFF\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20Level-up\x20reward\x20badge\x20(game\x27s\x20.mp-nav-count)\x20on\x20the\x20level\x20card.\x20The\x20game\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20places\x20it\x20with\x20--hud-corner-*\x20variables\x20that\x20only\x20exist\x20inside\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20#currency-hud.\x20Once\x20the\x20card\x20sits\x20elsewhere\x20(next\x20to\x20Random)\x20those\x20are\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20undefined,\x20top/right\x20fall\x20back\x20to\x20auto\x20and\x20the\x20badge\x20drops\x20out\x20of\x20the\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20corner.\x20Same\x20values\x20as\x20the\x20game,\x20used\x20only\x20when\x20its\x20variables\x20are\x20missing.\x20*/\x0a\x20\x20\x20\x20\x20\x20#player-hud-card\x20>\x20.mp-nav-count\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20position:\x20absolute\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20top:\x20var(--hud-corner-top,\x20-7px)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20right:\x20var(--hud-corner-right,\x20-4px)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20left:\x20auto\x20!important;\x20bottom:\x20auto\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20height:\x20var(--hud-corner-size,\x2020px)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20min-width:\x20var(--hud-corner-size,\x2020px)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20margin:\x200\x20!important;\x20transform:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20@media\x20(max-width:\x20760px)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20#player-hud-card\x20>\x20.mp-nav-count\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20top:\x20var(--hud-corner-top,\x20-5px)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20right:\x20var(--hud-corner-right,\x20-2px)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20height:\x20var(--hud-corner-size,\x2016px)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20min-width:\x20var(--hud-corner-size,\x2016px)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#hud-xp-track','player','smiling\x20face\x20with\x20hearts\x20love\x20crush\x20adore','#E04848','2px\x20solid\x20#6AA8E8',':not([id*=\x22','NMosl','xfIZH','cSnHh','[id*=\x22event\x22\x20i]','hushed\x20face\x20surprised','kWSZd','t\x20rex\x20dinosaur','headphone\x20music','borderRightWidth','value','#F3C2D6','\x20[aria-pressed=\x22true\x22],\x0a\x20\x20\x20\x20\x20\x20#bottom-nav','createDocumentFragment','KRfBM','currentColor','innerWidth','):not(.mp-emoji-toggle):hover,\x0a\x20\x20\x20\x20\x20\x20#bottom-nav','face\x20vomiting\x20puke\x20throw\x20up','IMG','astonished\x20face\x20shocked\x20amazed','miplanet_theme_state_v2200','#pad-set-spawn','FXCZe','dock-right','anchor\x20boat\x20ship\x20marine','BHlMx','lUJSL','IPyFL','\x22\x20i]:not(html):not(body)\x20*)','nltcg','.mp-whisper-target\x20button','expressionless\x20face\x20blank','dWRtZ','random-room-button',',\x20#corner-tools\x20*','pointerdown','active','getAttribute','sqCwA','znrqn','[data-editing=\x22true\x22]','PGgJu','tagName','replaceChildren','#phone-chat','min','\x20i\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20fill:\x20currentColor\x20!important;\x20filter:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#navigation-toggle','html\x20body\x20','firstChild','querySelectorAll','#top-hud\x20button','Custom\x20accent\x20color','dGioY','PYgoq','wySiL','mpKeepOpenEventsBound','RalZx','miplanet_nav_bottom_button_height_v1','background-position','sourceEl','delete','#pad-lock-button','face\x20with\x20raised\x20eyebrow\x20suspicious\x20skeptical','TElTq','.mp-chat-log\x20[class*=\x22whisper\x22\x20i],\x20.mp-chat-log\x20[id*=\x22whisper\x22\x20i],\x20.mp-chat-log\x20[data-type=\x22whisper\x22],\x20.mp-chat-log\x20[data-message-type=\x22whisper\x22]','every','kfIrU','mpPadLockPulse\x203.2s\x20ease-in-out\x20infinite','[class*=\x22bubble\x22\x20i]','padding-right','korea\x20korean','wdByS','\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20button:not([data-mp-rate]):not(.mp-swatch-btn):not(#','contain','\x20[role=\x22button\x22]','#hud-level','EQhKY','ujhTe','data-mp-nav-selected','visibility','auto','width:20px;height:20px;object-fit:contain;display:block;pointer-events:none;','Enter','.mp-emoji-panel','IlVoD','mp-theme-nav-item','sparkling\x20heart\x20love','.mp-chat-input-wrap','box-shadow','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20border-color:\x20#000000\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20Expand\x20/\x20Collapse\x20/\x20new-messages\x20outlines.\x20*/\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat#phone-pad-chat\x20[data-mp-pad-aux=\x22true\x22]','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20display:\x20block\x20!important;\x20width:\x2018px\x20!important;\x20height:\x2018px\x20!important;\x20min-width:18px\x20!important;\x20min-height:18px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20padding:\x200\x20!important;\x20border:\x202px\x20solid\x20#000000\x20!important;\x20border-radius:\x204px\x20!important;\x20cursor:\x20pointer\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20linear-gradient(135deg,\x20#FF3B30\x200%,\x20#FF9500\x2017%,\x20#FFCC00\x2034%,\x20#34C759\x2051%,\x20#00C7BE\x2068%,\x20#007AFF\x2084%,\x20#AF52DE\x20100%)\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#','grinning\x20face\x20smile\x20happy','grinning\x20squinting\x20face\x20laugh\x20lol\x20haha','\x20{\x20border:\x201px\x20solid\x20','HvrSe','faces','exploding\x20head\x20mind\x20blown\x20shocked','#6AA8E8','Charcoal','-webkit-filter','mpPlacedTop','UwcMr','SuOKN','aaRSF',':focus,\x0a\x20\x20\x20\x20\x20\x20.room-info-name','offsetWidth',':not([aria-label=\x22Stop\x20whispering\x20and\x20return\x20to\x20pad\x20chat\x22]):not([data-mp-wb])','transition','#inventory-panel','wAyNI','target','#phone-chat\x20.mp-emoji-picker','backhand\x20index\x20pointing\x20left','jQwUZ','haaQG','toggle','uOJBY','face\x20with\x20thermometer\x20sick\x20fever','sleeping\x20face\x20zzz\x20tired','padding','VtOpc','bLvzj','0\x206px\x206px\x200','TEXTAREA','vJRxe','world','OaZPU','PMYiM','bat','UAwgH','10000','12px','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20#3A3A3A\x20!important;\x20background-color:\x20#3A3A3A\x20!important;\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20#000000\x20!important;\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20span#hud-xp-fill,\x20#hud-xp-fill,\x20#hud-xp-fill\x20*\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20#F07818\x20!important;\x20background-color:\x20#F07818\x20!important;\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20#000000\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20.mp-dance-button','rolling\x20on\x20floor\x20laughing\x20rofl\x20lol','corner-tools-toggle','OvGos','.nav-button:hover','canadian',',\x20#phone-pad-chat#phone-pad-chat\x20>\x20header','size','zkoJN',',\x20#navigation-toggle,\x20#','overflow','#1D74A5','kind','center','maxHeight','mpEmojiTab','.edit-mode','__mpCornerShift','scaleX(-1)','innerHeight','mjSwa','#6A2FD0','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Keep\x20native\x20color\x20inputs\x20rendered\x20and\x20connected\x20so\x20showPicker()\x20works\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20reliably\x20from\x20the\x20visible\x20rainbow\x20buttons,\x20including\x20Safari.\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20position:\x20fixed\x20!important;\x20left:\x20-10000px\x20!important;\x20top:\x20-10000px\x20!important;\x20width:\x2018px\x20!important;\x20height:\x2018px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20opacity:\x200.01\x20!important;\x20visibility:\x20visible\x20!important;\x20pointer-events:\x20auto\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20Performance\x20script\x27s\x20bolt\x20button:\x20its\x20fill\x20and\x20border\x20come\x20only\x20from\x20the\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20Night\x20Shift\x20background\x20choice\x20(charcoal,\x20white\x20or\x20custom),\x20like\x20the\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20other\x20HUD\x20buttons.\x20Its\x20own\x20yellow\x20hover\x20border,\x20brightness\x20and\x20open\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20ring\x20are\x20switched\x20off.\x20The\x20bolt\x20icon\x20keeps\x20its\x20own\x20colors.\x20*/\x0a\x20\x20\x20\x20\x20\x20html\x20body\x20#mp-perf-launcher#mp-perf-launcher,\x0a\x20\x20\x20\x20\x20\x20html\x20body\x20#mp-perf-launcher#mp-perf-launcher:hover,\x0a\x20\x20\x20\x20\x20\x20html\x20body\x20#mp-perf-launcher#mp-perf-launcher:focus,\x0a\x20\x20\x20\x20\x20\x20html\x20body\x20#mp-perf-launcher#mp-perf-launcher:active,\x0a\x20\x20\x20\x20\x20\x20html\x20body\x20#mp-perf-launcher#mp-perf-launcher.mp-perf-open\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20','rXzwA','LGdaI','dlgvS','#242424','.mp-emoji-picker','#bottom-nav','#E8404F','.mp-emoji-toggle,\x20button,\x20[role=\x22button\x22]','background-clip','border','UaFrr','flex-wrap','Oiqmk','fccpF','smiling\x20face\x20with\x20halo\x20angel\x20innocent','iRfxq','NnPQL','transparent','getBoundingClientRect','grid-template-columns','flags','dataset','AXDZf','OuBvj','mpDismissAnywhereBound',':has(#corner-tools-toggle[aria-expanded=\x22false\x22])\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20transparent\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20transparent\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20transparent\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-width:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20padding:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20Text\x20is\x20only\x20recolored\x20inside\x20HUD\x20cards\x20whose\x20background\x20the\x20theme\x20also\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20sets\x20(top\x20bar\x20and\x20player\x20card).\x20Before,\x20every\x20card\x20in\x20the\x20game\x20got\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20white\x20text,\x20which\x20turned\x20the\x20candy\x20cane\x20counter\x20white-on-white.\x20*/\x0a\x20\x20\x20\x20\x20\x20#top-hud\x20.hud-card\x20*','\x20.mp-theme-label\x20{\x20font-size:\x2010px\x20!important;\x20font-weight:\x20700\x20!important;\x20line-height:\x201.1\x20!important;\x20color:\x20#FFFFFF\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#','removeAttribute','trkLv','4px\x2010px','YxasS','__mpEmojiChoiceGuard22113','kxfos','string','11444mXXvqW','row','IHInm','rXfdl','zGveD','[class*=\x22shop\x22\x20i]','QpChS','\x20svg,\x20#navigation-toggle','PvsaR','QFmxq','data-type','right','Ufpbu','HxBzU',',\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20button:not([data-mp-rate]):not(.mp-swatch-btn):not(.mp-emoji-toggle)','\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20','\x20[aria-selected=\x22true\x22],\x20#bottom-nav','gBhNB','DjLfe',':not([id*=\x22follow\x22\x20i]\x20*):not([class*=\x22follow\x22\x20i]\x20*)','change',',\x20#pad-lock-button','sleepy\x20face\x20tired','aVWDm','cpMrR','loYzc','min-width','#A8E5E0','\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log\x20[data-mp-w]','ISyPM','slightly\x20smiling\x20face\x20smile','rgba(24,\x2024,\x2024,\x200.40)','peLJh','fontFamily','random','jHdoW','izBsx',',\x20#phone-pad-chat\x20.mp-whisper-target','mp-theme-panel-close','VKqTI','setTimeout','yRuqN','bpvih','XcvIQ','hkNiK',':scope\x20>\x20header',',\x20#phone-chat\x20textarea','dUrur','SPhdx','ifWPI','\x20i\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20','load','relieved\x20face\x20calm\x20peaceful','vRpvD','showPicker','block','nwFFq','100%','ceil','Smunl','wZLQd','join',':not(.edit-mode):not(.edit-mode\x20*):not(.mp-edit-mode):not(.mp-edit-mode\x20*)','mp-emoji-cat-bar','UTFVB','.mp-bubble.mp-message-stack','wmcMU','data-nav-id','cowboy\x20hat\x20face\x20western','unlock','BgkJA','GqvIi','\x20{\x20background:\x20transparent\x20!important;\x20background-color:\x20transparent\x20!important;\x20border:\x20none\x20!important;\x20outline:\x20none\x20!important;\x20box-shadow:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#mp-ios-faces-close,\x0a\x20\x20\x20\x20\x20\x20#mp-ios-faces-close:hover,\x0a\x20\x20\x20\x20\x20\x20#mp-ios-faces-close:active,\x0a\x20\x20\x20\x20\x20\x20#mp-ios-faces-close:focus,\x0a\x20\x20\x20\x20\x20\x20#mp-ios-faces-close:focus-visible,\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20#mp-ios-faces-close,\x0a\x20\x20\x20\x20\x20\x20#phone-chat\x20#mp-ios-faces-close\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20#DA3633\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20#DA3633\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-text-fill-color:\x20#FFFFFF\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20#000000\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x206px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20opacity:\x201\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20.mp-emoji-search-clear,\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-emoji-search-clear,\x0a\x20\x20\x20\x20\x20\x20#phone-chat\x20.mp-emoji-search-clear\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20margin-right:\x204px\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20[data-mp-emoji-tab=\x22default\x22]\x20.mp-emoji-heading,\x0a\x20\x20\x20\x20\x20\x20.mp-emoji-heading\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20display:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20[data-mp-emoji-tab=\x22default\x22]\x20>\x20:not(.mp-ios-faces-tab-bar):not(.mp-emoji-search-wrap):not(.mp-emoji-cat-bar):not(.mp-ios-faces-grid)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20margin-left:\x20auto\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20margin-right:\x20auto\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20justify-content:\x20center\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20align-content:\x20center\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20text-align:\x20center\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20[data-mp-emo]\x20button:hover','qGvOx','3px','gJylW','gridTemplateColumns','uk\x20britain\x20british\x20england','function','background-position-y','XprIO','removeProperty','[data-mp-x],\x20[data-mp-xs],\x20[data-mp-w],\x20[data-mp-emo],\x20[data-mp-wb]','true','nextSibling',':not(#phone-pad-chat):not(#phone-pad-chat\x20*):not(#phone-chat):not(#phone-chat\x20*)',':hover,\x20#','#FFB612','\x20.nav-button,\x0a\x20\x20\x20\x20\x20\x20#bottom-nav','translateY(-5px)','aria-hidden','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Remove\x20the\x20dark\x20native\x20button\x20borders\x20from\x20the\x20bottom-right\x20menu\x20items.\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20The\x20separate\x20menu\x20toggle\x20and\x20its\x20lightning\x20glyph\x20keep\x20their\x20own\x20styling.\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20#corner-tools\x20button:not(#corner-tools-toggle),\x0a\x20\x20\x20\x20\x20\x20\x20\x20#corner-tools\x20[role=\x22button\x22]:not(#corner-tools-toggle),\x0a\x20\x20\x20\x20\x20\x20\x20\x20#corner-tools\x20a,\x20#corner-tools\x20.menu-item\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20transparent\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20outline:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Pad\x20Lock\x20text\x20inherits\x20ink\x20in\x20light/custom\x20mode,\x20including\x20nested\x20spans.\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20#pad-lock-button,\x20#pad-lock-button\x20*\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20color:\x20','rgba(217,\x20138,\x2028,\x200.22)',',\x20[class*=\x22emoji\x22\x20i]','datalist','.mp-emoji-tab-btn,\x20#mp-ios-faces-tab,\x20#mp-ios-faces-close,\x20.mp-ios-faces-tab-bar','INmkt','transform-origin','display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;font-size:18px;line-height:1.25;padding:3px;cursor:pointer;border-radius:6px;color:','TEXT_NODE','\x20!important;\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20','.editing','JOyCf','lACGU','dQtrT','GPvzR','NBYAq','\x20!important;\x20opacity:\x201\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20','getPropertyValue','#mp-emoji-picker','koala','__mpEditVisibilityObserved22107','GMuQw','aria-selected','GPypq','#edit-bar,\x20#edit-items,\x20#edit-bar-header,\x20#pad-remove-item,\x20#pad-link-door,\x20#pad-set-spawn','initial','.mp-bubble','#1C8059','LawXP','Seslu','editMode','whisper','input','dxfGl',',\x20.room-name-stem','#edit-bar-title','unlocked\x20lock\x20open','#EED096','MONFP','top-bottom-v2',':not(#phone-pad-chat\x20*):not(#phone-chat\x20*):not(.mp-bubble\x20*)','outline','mpFitWidth','BIeOR','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20border:\x201px\x20solid\x20#000000\x20!important;\x20border-radius:\x208px\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20button:not([data-mp-rate]):not(.mp-swatch-btn):not(#','#mp-emoji-picker,\x20.mp-emoji-picker,\x20.mp-emoji-panel,\x20.emoji-picker,\x20.emoji-panel','-webkit-background-clip','folded\x20hands\x20please\x20thanks\x20pray','Close\x20theme\x20picker','pizza\x20slice\x20food','locked','bUipi','ROTXC','button:not([data-mp-emoji-plain]),\x20[role=\x22button\x22]:not([data-mp-emoji-plain]),\x20span:not([data-mp-emoji-plain]),\x20a:not([data-mp-emoji-plain])','ngrjs','ZFqfg','1\x201\x20auto','winking\x20face\x20wink','first\x20place\x20medal\x20gold','YFqpS',':not(#edit-items):not(#edit-items\x20*)','ravML','#edit-items,\x20#edit-bar,\x20#edit-bar-header,\x20#edit-bar-title,\x20#pad-lock-button,\x20#pad-remove-item,\x20#pad-link-door,\x20#pad-set-spawn,\x20#pad-spawn-hint','\x20*\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#E6E6E6\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-text-fill-color:\x20#E6E6E6\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-clip:\x20border-box\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-background-clip:\x20border-box\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20','light','left',',\x20#navigation-toggle','OMvUM','touchend','accentKey','DjeaO','bCJSi','IrTaE','fLvdk','CEjxB','addedNodes','mp-theme-nav-btn','self','data-mp-locked-notice','GAHfz','oqbeH','\x20!important;\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20#000000\x20!important;\x20padding:\x207px\x2011px\x20!important;\x20box-sizing:\x20border-box\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20','#8B5CF6','game','overscrollBehavior','entries','\x20.mp-emoji','21104ErNbHN','border-radius','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-bottom:\x201px\x20solid\x20#ffffff26\x20!important;\x20padding-bottom:\x206px\x20!important;\x20margin-bottom:\x206px\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20Whisper\x20followed\x20by\x20whisper:\x20a\x20divider\x20across\x20the\x20red\x20block\x20between\x20them.\x20*/\x0a\x20\x20\x20\x20\x20\x20.mp-bubble.mp-message-stack\x20>\x20.mp-stacked-message.mp-whisper-message\x20+\x20.mp-stacked-message.mp-whisper-message','childNodes','lhYYm','#current-room-panel','head','BJCkX',',\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log\x20[data-mp-w]\x20[data-mp-pastel-name=\x22','#phone-pad-chat','.is-editing','measureText','QiGDk','data-mp-rate','closest','.nav-icon','#F4A6A6','purple\x20heart\x20love','#top-hud\x20.hud-card','max','WphZf','(((.+)+)+)+$','crying\x20face\x20tear\x20sad','Flags','gtFwK','[class*=\x22modal\x22\x20i]','[data-active=\x22true\x22]','oFEMq','VnRTo','\x20!important;\x20--mp-gloss-orange:\x20','nCpUJ','mp-theme-emoji','UZdTy','textBaseline',':scope\x20>\x20header\x20button,\x20:scope\x20>\x20header\x20[role=\x22button\x22]','mGpct','requestSubmit','[class*=\x22whisper\x22\x20i]:not(.mp-message-stack):not(.mp-bubble)','#hud-player-name','AkAkv','victory\x20hand\x20peace\x20sign','frowning\x20face\x20sad',',\x20.room-house-icon','WXDTc','uvdrQ','VbkxR','KMXdW',':not([id*=\x22community\x22\x20i]):not([class*=\x22community\x22\x20i]):not([id*=\x22community\x22\x20i]\x20*):not([id*=\x22community\x22\x20i]\x20*):not([id*=\x22event\x22\x20i]):not([class*=\x22event\x22\x20i]):not([id*=\x22event\x22\x20i]\x20*):not([id*=\x22event\x22\x20i]\x20*)','ZPGae','ylcId','NTelj','WkqGv','glowing\x20star\x20sparkle','hsjcg','rhArL','dUkfq','Themes','Recently\x20used','.mp-stacked-message.mp-whisper-message','HQWSG','ZlLgc','wiioI','4|2|3|1|0','HjFWr','data-mp-title-host','index','zYzjh','Ybtnd','#currency-hud,\x20#hud-level,\x20#hud-xp-fill,\x20#top-hud\x20.hud-card,\x20#player-hud-card\x20.hud-card','RzfPL','VqUaS','offsetHeight','slice','cssText','data-mp-x','#2EA043','isArray','smiling\x20face\x20smiling\x20eyes\x20blush\x20happy','jurgt','scrollHeight','submit','kbWcK','#8FCB9B','false','margin-left','searchText','NlfqH','HVPHU','#phone-pad-chat,\x20#phone-chat,\x20.mp-chat-form,\x20form','[class*=\x22edit-mode\x22\x20i]','scroll','#bottom-nav\x20button:not(#','monkey\x20face','.mp-chat','WjgdJ','yellow\x20heart\x20love','mp-ios-face-item','thumbs\x20down\x20no\x20bad\x20dislike','grid','dispatchEvent','parse','orange\x20heart\x20love','sun\x20sunny\x20bright','xzKfb','createTreeWalker','some','classList','sneezing\x20face\x20sick\x20ache','\x20.nav-button.active,\x20#home-button.active','#edit-items','getContext','edit-mode','face\x20with\x20symbols\x20on\x20mouth\x20swearing\x20angry\x20curse','DITOw','FVuuC','XGtMZ','pointer-events','tJWQc','ULCLX','IABca','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-text-fill-color:\x20','xyIut','VCsXb','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20#000000\x20!important;\x20border-color:\x20#000000\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x20outline:\x20none\x20!important;\x20filter:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20','fonts','pleading\x20face\x20puppy\x20eyes\x20please\x20beg','xmas','search','outlineOffset','mpWasOpenAtPointerDown','prototype','#pad-remove-item','weary\x20face\x20exhausted\x20tired','\x20!important;\x20-webkit-text-fill-color:\x20','items','khlZN','2px\x20solid\x20#E04848',':hover,\x20#corner-tools-toggle','[id*=\x22community\x22\x20i],\x20[class*=\x22community\x22\x20i],\x20','sad\x20but\x20relieved\x20face\x20sweat','wrap','WOrNc','fGpLP','\x20button','DKRPT','FkZFh','mpOriginalLayout','NIDdo','mpCornerArrowGlyph','yzqrr','Glass','jmoep','fcdTY','mhnIu','\x20*\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20-webkit-text-fill-color:\x20#FFFFFF\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-image:\x20none\x20!important;\x20background-clip:\x20border-box\x20!important;\x20-webkit-background-clip:\x20border-box\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20Lock\x20/\x20Unlock\x20pad\x20button:\x20always\x20the\x20same\x20size,\x20whatever\x20its\x20label\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20(\x22Lock\x22\x20or\x20\x22Unlock\x22),\x20its\x20icon\x20or\x20its\x20state.\x20Sizes\x20are\x20the\x20game\x27s\x20own.\x20*/\x0a\x20\x20\x20\x20\x20\x20html\x20body\x20#pad-lock-button,\x20html\x20body\x20#corner-tools\x20#corner-tools-list\x20>\x20#pad-lock-button\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x2065px\x20!important;\x20min-width:\x2065px\x20!important;\x20max-width:\x2065px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20height:\x2064px\x20!important;\x20min-height:\x2064px\x20!important;\x20max-height:\x2064px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20flex:\x200\x200\x2065px\x20!important;\x20box-sizing:\x20border-box\x20!important;\x20overflow:\x20hidden\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20html.mp-phone\x20body\x20#pad-lock-button\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x2050px\x20!important;\x20min-width:\x2050px\x20!important;\x20max-width:\x2050px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20height:\x2044px\x20!important;\x20min-height:\x2044px\x20!important;\x20max-height:\x2044px\x20!important;\x20flex:\x200\x200\x2050px\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20html.mp-phone\x20body\x20#corner-tools\x20#corner-tools-list\x20>\x20#pad-lock-button\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x2056px\x20!important;\x20min-width:\x2056px\x20!important;\x20max-width:\x2056px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20height:\x2048px\x20!important;\x20min-height:\x2048px\x20!important;\x20max-height:\x2048px\x20!important;\x20flex:\x200\x200\x2056px\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20html\x20body\x20#pad-lock-button\x20img\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x2034px\x20!important;\x20height:\x2034px\x20!important;\x20min-width:\x2034px\x20!important;\x20min-height:\x2034px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20max-width:\x2034px\x20!important;\x20max-height:\x2034px\x20!important;\x20flex:\x200\x200\x2034px\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20html.mp-phone\x20body\x20#pad-lock-button\x20img\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x2024px\x20!important;\x20height:\x2024px\x20!important;\x20min-width:\x2024px\x20!important;\x20min-height:\x2024px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20max-width:\x2024px\x20!important;\x20max-height:\x2024px\x20!important;\x20flex:\x200\x200\x2024px\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20html\x20body\x20#pad-lock-button\x20span\x20{\x20white-space:\x20nowrap\x20!important;\x20flex:\x200\x200\x20auto\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat','OrPqa','WsYJM','#000000','growing\x20heart\x20love','labelWords','aria-expanded','#EFECE4','#edit-bar-header','bottom','mpForceClosed','SKkGa','skull\x20dead\x20skeleton\x20death',':not(#inventory-panel):not(#inventory-panel\x20*):not(#clothes-panel):not(#clothes-panel\x20*)','replace','GDdoq','rabbit\x20face\x20bunny','#mp-author-credit-banner','[aria-selected=\x22true\x22]','PfIHz','\x20svg,\x20#corner-tools-toggle','childList','background-color','.room-vote-up','createElement','mp-author-credit-banner','selfName','Xgjpv','border-color','data-mp-emo','margin-top','byEmoji','svg,\x20svg\x20*','max-content','face\x20holding\x20back\x20tears\x20emotional\x20touched','dkgOW','className','number','NuoUU','iGXfz','\x22\x20i]):not([id*=\x22','FsBeG','isTrusted','clear','nodeType','\x20a\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x200\x20!important;\x20border-width:\x200\x20!important;\x20border-color:\x20transparent\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20outline:\x20none\x20!important;\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#bottom-nav','collapsed','margin-right','LjGUH','position','\x20!important;\x20border-radius:\x208px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x20text-shadow:\x20',',\x20#','touchstart','insertText','xICht','love\x20you\x20gesture\x20rock','HxVLZ','keydown',',\x0a\x20\x20\x20\x20\x20\x20\x20\x20#top-hud\x20.hud-card,\x20#top-hud\x20.hud-card\x20*,\x20#player-hud-card\x20.hud-card,\x20#player-hud-card\x20.hud-card\x20*,\x0a\x20\x20\x20\x20\x20\x20\x20\x20#top-hud\x20button,\x20#top-hud\x20button\x20*,\x20#player-hud-card\x20button,\x20#player-hud-card\x20button\x20*,\x0a\x20\x20\x20\x20\x20\x20\x20\x20#currency-hud\x20button,\x20#currency-hud\x20button\x20*,\x20#top-hud\x20[role=\x22button\x22],\x20#top-hud\x20[role=\x22button\x22]\x20*,\x0a\x20\x20\x20\x20\x20\x20\x20\x20#player-hud-card\x20[role=\x22button\x22],\x20#player-hud-card\x20[role=\x22button\x22]\x20*,\x0a\x20\x20\x20\x20\x20\x20\x20\x20#current-room-panel,\x20#current-room-panel\x20*,\x20#mailbox-button,\x20#mailbox-button\x20*,\x0a\x20\x20\x20\x20\x20\x20\x20\x20#random-room-button,\x20#random-room-button\x20*,\x20#places-panel,\x20#places-panel\x20*,\x0a\x20\x20\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20>\x20header,\x20#phone-pad-chat\x20input','IZQki','qeypE','IElSM','[id*=\x22locked\x22\x20i]','align-content','call','nature','mpNavCycleHandler','mp-edit-mode','xbizV','BFnWC','2147483646','AxJKt','avIsb','like\x20yes\x20ok\x20approve','GeUcf','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20-webkit-text-fill-color:\x20','__mpPlaceOffset','border-width','KLqfZ','[id*=\x22shop\x22\x20i]','querySelector','\x22\x20i]:not(html):not(body)\x20*):not([class*=\x22','mofZJ','\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20','hundred\x20perfect','mpEmojiCleanReopenBound','state','border-top-right-radius','#3A3A3A','uQueg','disconnect','.mp-emoji-cat-bar\x20button[data-active=\x22true\x22]','data-mp-self-whisper','xvrYJ','1561dsEzcV','[aria-expanded=\x22true\x22]\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20display:\x20inline-flex\x20!important;\x20flex-direction:\x20column\x20!important;\x20align-items:\x20center\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20justify-content:\x20center\x20!important;\x20gap:\x202px\x20!important;\x20padding:\x204px\x206px\x20!important;\x20border-radius:\x206px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20','FKlxi','[class*=\x22follow\x22\x20i]','ZnZxw','objects','trim','mpIosEmojiBuilt','wlYLJ','mp-emoji-search-wrap','MSRLT',':not(#hud-level):not(#hud-level\x20*):not([id*=\x22level-card\x22\x20i]):not([id*=\x22level-card\x22\x20i]\x20*):not([class*=\x22level-card\x22\x20i]):not([class*=\x22level-card\x22\x20i]\x20*)','mNqIZ','thtfD','6px\x208px\x206px\x208px','YFZUE','Arial,\x20sans-serif','LkRUX','PjTSD','data-mp-emoji-plain','2.21.51','GMdTn','selected','[id*=\x22follow\x22\x20i]','anxious\x20face\x20with\x20sweat\x20nervous','[class*=\x22self\x22\x20i],\x20[class*=\x22own\x22\x20i],\x20[class*=\x22local\x22\x20i],\x20[data-self=\x22true\x22],\x20[data-is-self=\x22true\x22]','width:100%;height:1px;min-height:1px;margin:2px\x200\x203px;background:#777;opacity:.8;flex:0\x200\x201px;','#hud-player-name,\x20#player-hud-card\x20[class*=\x22name\x22\x20i],\x20#player-hud-card\x20[id*=\x22name\x22\x20i],\x20[class*=\x22self-name\x22\x20i],\x20[class*=\x22my-name\x22\x20i],\x20[class*=\x22local-player\x22\x20i]\x20[class*=\x22name\x22\x20i],\x20[data-self=\x22true\x22]\x20[class*=\x22name\x22\x20i],\x20[data-is-self=\x22true\x22]\x20[class*=\x22name\x22\x20i]','.mp-chat-log\x20>\x20div[data-player],\x20.mp-emoji-picker,\x20#mp-emoji-picker,\x20.emoji-picker,\x20.mp-emoji-panel,\x20.emoji-panel,\x20.mp-chat-form',',\x0a\x20\x20\x20\x20\x20\x20\x20\x20','festive','button.mp-whisper-reply','Clear','tiger\x20face','NDrkN','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20border:\x201px\x20solid\x20#000000\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x20outline:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#corner-tools','mpUserOpened','.mp-ios-face-item,\x20.mp-emoji-choice','mp-emoji-search-clear','corner-tools','):not(.mp-emoji-toggle)','mp-room-locked','card','8px','floor','#corner-tools','data-player','gridTemplateRows','get','.selected','disguised\x20face\x20glasses\x20nose','justify-items','XsQcJ','[data-mp-locked-notice]','lit\x20hot','area','[class*=\x22whisper\x22\x20i],\x20[id*=\x22whisper\x22\x20i],\x20[data-type=\x22whisper\x22],\x20[data-message-type=\x22whisper\x22]','.mp-chat-form,\x20form','ZjTyI','add','VIyJE','NQPjl','\x20*,\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log\x20[data-mp-w]','trBTr','src','Ktint','KWNLP','PujlL','[class*=\x22name\x22\x20i],\x20[class*=\x22sender\x22\x20i],\x20[class*=\x22author\x22\x20i],\x20[class*=\x22user\x22\x20i],\x20[class*=\x22speaker\x22\x20i],\x20header','.mp-emoji-cat-bar','flexed\x20biceps\x20strong\x20muscle\x20workout','title','RNAsP','Pad\x20Chat','WQuWq','crossed\x20fingers\x20luck\x20wish','column','DeZJK','kissing\x20face\x20closed\x20eyes','[data-mp-pad-aux]','font-size','setMiPlanetAccent','tgYpa','20oMyjom','uEqsd','):not(.mp-emoji-toggle):hover','124wToVuD','saluting\x20face\x20salute\x20respect','warn','lying\x20face\x20lie\x20pinocchio','KJFcy','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20position:\x20relative\x20!important;\x20display:\x20inline-flex\x20!important;\x20align-items:\x20stretch\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20justify-content:\x20center\x20!important;\x20width:\x20auto\x20!important;\x20height:\x20fit-content\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20min-height:\x200\x20!important;\x20flex:\x200\x200\x20auto\x20!important;\x20pointer-events:\x20auto\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#',':active,\x20#','BmXDc','selectionEnd','OTnko','kvWMi',',\x0a\x20\x20\x20\x20\x20\x20','corner-tools-list','tyilc','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x20outline:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20>\x20header','QJodd','hasAttribute','CykLO','green\x20heart\x20love','span','isFinite','pile\x20of\x20poo\x20poop','[aria-expanded=\x22true\x22]\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20','.mp-ios-face-item','bmRNW','\x20!important;\x20border-radius:\x208px\x20!important;\x20border:\x201px\x20solid\x20',':not([data-editing=\x22true\x22]):not([data-editing=\x22true\x22]\x20*)','VeiMl','crescent\x20moon\x20night','\x20!important;\x20text-shadow:\x20','LFDGP','none','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20text-shadow:\x20','key','.mp-pad-chat-title','german','\x20!important;\x20color:\x20#FFFFFF\x20!important;\x20border:\x201px\x20solid\x20#000000\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20outline:\x20none\x20!important;\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20','QLMtP','grid-column:1/-1;padding:4px\x202px\x202px;font-size:10px;font-weight:700;letter-spacing:.3px;text-transform:uppercase;','HdIIc',':hover\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20display:\x20inline-flex\x20!important;\x20align-items:\x20center\x20!important;\x20justify-content:\x20center\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x2018px\x20!important;\x20height:\x2018px\x20!important;\x20padding:\x200\x20!important;\x20border-radius:\x204px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20','brown\x20heart\x20love','includes','\x20!important;\x20caret-color:\x20','DTOmY','6px\x208px',':hover,\x20','presetKey','ANpkw','AYjRQ','colors','KvWkY','Custom\x20color','player-hud-card','jbWQL','JidMS','RbPMy','Uqvhh','caret-color','christmas','eagle','#1B6F35','kissing\x20face\x20smiling\x20eyes','fhWem','backgroundMode','#4A1014','[id*=\x22dialog\x22\x20i]','roomLocked','ngHqV','locked\x20lock\x20security','XtMAV','#E6E6E6','mQIQw','mp-corner-tools-closed-default','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20','IOIQS','[role=\x22button\x22]:not(#',',\x20#phone-chat\x20[data-mp-emo]\x20button:hover','aILIa','#C8392E','lJunp','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20','):hover,\x0a\x20\x20\x20\x20\x20\x20#bottom-nav','White','VdQMJ','eGIgj','\x20!important;\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20border:\x201px\x20solid\x20#000000\x20!important;\x20border-color:\x20#000000\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x20outline:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#bottom-nav','OKhiu','QWDNd','KNkHW','#mailbox-button','WRucH','[data-mp-pastel-name],\x20[data-mp-self-name]','jGeHZ','[class*=\x22locked\x22\x20i]','setAttribute','div','BIQiF','logGlow','paddingBottom','p\x09😀\x09grinning\x20face\x09cheerful\x20cheery\x20grin\x20happy\x20laugh\x20nice\x20smile\x20smiling\x20teeth\x0ap\x09😃\x09grinning\x20face\x20with\x20big\x20eyes\x09awesome\x20grin\x20happy\x20mouth\x20open\x20smile\x20smiling\x20teeth\x20yay\x20smiley\x0ap\x09😄\x09grinning\x20face\x20with\x20smiling\x20eyes\x09eye\x20grin\x20happy\x20laugh\x20lol\x20mouth\x20open\x20smile\x0ap\x09😁\x09beaming\x20face\x20with\x20smiling\x20eyes\x09eye\x20grin\x20grinning\x20happy\x20nice\x20smile\x20teeth\x0ap\x09😆\x09grinning\x20squinting\x20face\x09closed\x20eyes\x20haha\x20hahaha\x20happy\x20laugh\x20lol\x20mouth\x20open\x20rofl\x20smile\x20smiling\x20laughing\x20satisfied\x0ap\x09😅\x09grinning\x20face\x20with\x20sweat\x09cold\x20dejected\x20excited\x20mouth\x20nervous\x20open\x20smile\x20smiling\x20stress\x20stressed\x0ap\x09🤣\x09rolling\x20on\x20the\x20floor\x20laughing\x09crying\x20face\x20funny\x20haha\x20happy\x20hehe\x20hilarious\x20joy\x20laugh\x20lmao\x20lol\x20rofl\x20roflmao\x20tear\x0ap\x09😂\x09face\x20with\x20tears\x20of\x20joy\x09crying\x20feels\x20funny\x20haha\x20happy\x20hehe\x20hilarious\x20laugh\x20lmao\x20lol\x20rofl\x20roflmao\x20tear\x0ap\x09🙂\x09slightly\x20smiling\x20face\x09happy\x20smile\x0ap\x09🙃\x09upside\x20down\x20face\x09hehe\x20smile\x0ap\x09🫠\x09melting\x20face\x09disappear\x20dissolve\x20embarrassed\x20haha\x20heat\x20hot\x20liquid\x20lol\x20melt\x20sarcasm\x20sarcastic\x0ap\x09😉\x09winking\x20face\x09flirt\x20heartbreaker\x20sexy\x20slide\x20tease\x20wink\x20winks\x0ap\x09😊\x09smiling\x20face\x20with\x20smiling\x20eyes\x09blush\x20eye\x20glad\x20satisfied\x20smile\x0ap\x09😇\x09smiling\x20face\x20with\x20halo\x09angel\x20angelic\x20angels\x20blessed\x20fairy\x20fairytale\x20fantasy\x20happy\x20innocent\x20peaceful\x20smile\x20spirit\x20tale\x0ap\x09🥰\x09smiling\x20face\x20with\x20hearts\x093\x20adore\x20crush\x20heart\x20ily\x20love\x20romance\x20smile\x20you\x20three\x0ap\x09😍\x09smiling\x20face\x20with\x20heart\x20eyes\x09143\x20bae\x20eye\x20feels\x20hearts\x20ily\x20kisses\x20love\x20romance\x20romantic\x20smile\x20xoxo\x0ap\x09🤩\x09star\x20struck\x09excited\x20eyes\x20face\x20grinning\x20smile\x20starry\x20eyed\x20wow\x0ap\x09😘\x09face\x20blowing\x20a\x20kiss\x09adorbs\x20bae\x20flirt\x20heart\x20ily\x20love\x20lover\x20miss\x20muah\x20romantic\x20smooch\x20xoxo\x20you\x20kissing\x0ap\x09😗\x09kissing\x20face\x09143\x20date\x20dating\x20flirt\x20ily\x20kiss\x20love\x20smooch\x20smooches\x20xoxo\x20you\x0ap\x09☺️\x09smiling\x20face\x09happy\x20outlined\x20relaxed\x20smile\x0ap\x09😚\x09kissing\x20face\x20with\x20closed\x20eyes\x09143\x20bae\x20blush\x20date\x20dating\x20eye\x20flirt\x20ily\x20kisses\x20smooches\x20xoxo\x0ap\x09😙\x09kissing\x20face\x20with\x20smiling\x20eyes\x09143\x20closed\x20date\x20dating\x20eye\x20flirt\x20ily\x20kiss\x20kisses\x20love\x20night\x20smile\x0ap\x09🥲\x09smiling\x20face\x20with\x20tear\x09glad\x20grateful\x20happy\x20joy\x20pain\x20proud\x20relieved\x20smile\x20smiley\x20touched\x0ap\x09😋\x09face\x20savoring\x20food\x09delicious\x20eat\x20full\x20hungry\x20savor\x20smile\x20smiling\x20tasty\x20um\x20yum\x20yummy\x0ap\x09😛\x09face\x20with\x20tongue\x09awesome\x20cool\x20nice\x20party\x20stuck\x20out\x20sweet\x0ap\x09😜\x09winking\x20face\x20with\x20tongue\x09crazy\x20epic\x20eye\x20funny\x20joke\x20loopy\x20nutty\x20party\x20stuck\x20out\x20wacky\x20weirdo\x20wink\x20yolo\x0ap\x09🤪\x09zany\x20face\x09crazy\x20eye\x20eyes\x20goofy\x20large\x20small\x0ap\x09😝\x09squinting\x20face\x20with\x20tongue\x09closed\x20eye\x20eyes\x20gross\x20horrible\x20omg\x20stuck\x20out\x20taste\x20whatever\x20yolo\x0ap\x09🤑\x09money\x20mouth\x20face\x09paid\x0ap\x09🤗\x09smiling\x20face\x20with\x20open\x20hands\x09hug\x20hugging\x20hugs\x0ap\x09🤭\x09face\x20with\x20hand\x20over\x20mouth\x09giggle\x20giggling\x20oops\x20realization\x20secret\x20shock\x20sudden\x20surprise\x20whoops\x0ap\x09🫢\x09face\x20with\x20open\x20eyes\x20and\x20hand\x20over\x20mouth\x09amazement\x20awe\x20disbelief\x20embarrass\x20gasp\x20omg\x20quiet\x20scared\x20shock\x20surprise\x0ap\x09🫣\x09face\x20with\x20peeking\x20eye\x09captivated\x20embarrass\x20hide\x20hiding\x20peek\x20peep\x20scared\x20shy\x20stare\x0ap\x09🤫\x09shushing\x20face\x09quiet\x20shh\x20shush\x0ap\x09🤔\x09thinking\x20face\x09chin\x20consider\x20hmm\x20ponder\x20pondering\x20wondering\x0ap\x09🫡\x09saluting\x20face\x09good\x20luck\x20ma\x20am\x20ok\x20respect\x20salute\x20sir\x20troops\x20yes\x0ap\x09🤐\x09zipper\x20mouth\x20face\x09keep\x20quiet\x20secret\x20shut\x20zip\x0ap\x09🤨\x09face\x20with\x20raised\x20eyebrow\x09disapproval\x20disbelief\x20distrust\x20emoji\x20hmm\x20mild\x20skeptic\x20skeptical\x20skepticism\x20surprise\x20what\x0ap\x09😐️\x09neutral\x20face\x09awkward\x20blank\x20deadpan\x20expressionless\x20fine\x20jealous\x20meh\x20oh\x20shade\x20straight\x20unamused\x20unhappy\x20unimpressed\x20whatever\x0ap\x09😑\x09expressionless\x20face\x09awkward\x20dead\x20fine\x20inexpressive\x20jealous\x20meh\x20not\x20oh\x20omg\x20straight\x20uh\x20unhappy\x20unimpressed\x20whatever\x0ap\x09😶\x09face\x20without\x20mouth\x09awkward\x20blank\x20expressionless\x20mouthless\x20mute\x20quiet\x20secret\x20silence\x20silent\x20speechless\x20no\x0ap\x09🫥\x09dotted\x20line\x20face\x09depressed\x20disappear\x20hidden\x20hide\x20introvert\x20invisible\x20meh\x20whatever\x20wtv\x0ap\x09😶‍🌫️\x09face\x20in\x20clouds\x09absentminded\x20fog\x20head\x0ap\x09😏\x09smirking\x20face\x09boss\x20dapper\x20flirt\x20homie\x20kidding\x20leer\x20shade\x20slick\x20sly\x20smirk\x20smug\x20snicker\x20suave\x20suspicious\x20swag\x0ap\x09😒\x09unamused\x20face\x09bored\x20fine\x20jealous\x20jel\x20jelly\x20pissed\x20smh\x20ugh\x20uhh\x20unhappy\x20weird\x20whatever\x0ap\x09🙄\x09face\x20with\x20rolling\x20eyes\x09eyeroll\x20shade\x20ugh\x20whatever\x20roll\x0ap\x09😬\x09grimacing\x20face\x09awk\x20awkward\x20dentist\x20grimace\x20grinning\x20smile\x20smiling\x0ap\x09😮‍💨\x09face\x20exhaling\x09blow\x20blowing\x20exhale\x20exhausted\x20gasp\x20groan\x20relief\x20sigh\x20smiley\x20smoke\x20whisper\x20whistle\x0ap\x09🤥\x09lying\x20face\x09liar\x20lie\x20pinocchio\x0ap\x09🫨\x09shaking\x20face\x09crazy\x20daze\x20earthquake\x20omg\x20panic\x20shock\x20surprise\x20vibrate\x20whoa\x20wow\x0ap\x09🙂‍↔️\x09head\x20shaking\x20horizontally\x09no\x20shake\x0ap\x09🙂‍↕️\x09head\x20shaking\x20vertically\x09nod\x20yes\x0ap\x09😌\x09relieved\x20face\x09calm\x20peace\x20relief\x20zen\x0ap\x09😔\x09pensive\x20face\x09awful\x20bored\x20dejected\x20died\x20disappointed\x20losing\x20lost\x20sad\x20sucks\x0ap\x09😪\x09sleepy\x20face\x09crying\x20good\x20night\x20sad\x20sleep\x20sleeping\x20tired\x0ap\x09🤤\x09drooling\x20face\x09\x0ap\x09😴\x09sleeping\x20face\x09bed\x20bedtime\x20good\x20goodnight\x20nap\x20night\x20sleep\x20tired\x20whatever\x20yawn\x20zzz\x0ap\x09😷\x09face\x20with\x20medical\x20mask\x09cold\x20dentist\x20dermatologist\x20doctor\x20dr\x20germs\x20medicine\x20sick\x0ap\x09🤒\x09face\x20with\x20thermometer\x09ill\x20sick\x0ap\x09🤕\x09face\x20with\x20head\x20bandage\x09hurt\x20injury\x20ouch\x0ap\x09🤢\x09nauseated\x20face\x09gross\x20nasty\x20sick\x20vomit\x0ap\x09🤮\x09face\x20vomiting\x09barf\x20ew\x20gross\x20puke\x20sick\x20spew\x20throw\x20up\x20vomit\x0ap\x09🤧\x09sneezing\x20face\x09fever\x20flu\x20gesundheit\x20sick\x20sneeze\x0ap\x09🥵\x09hot\x20face\x09dying\x20feverish\x20heat\x20panting\x20red\x20faced\x20stroke\x20sweating\x20tongue\x0ap\x09🥶\x09cold\x20face\x09blue\x20faced\x20freezing\x20frostbite\x20icicles\x20subzero\x20teeth\x0ap\x09🥴\x09woozy\x20face\x09dizzy\x20drunk\x20eyes\x20intoxicated\x20mouth\x20tipsy\x20uneven\x20wavy\x0ap\x09😵\x09face\x20with\x20crossed\x20out\x20eyes\x09dead\x20dizzy\x20feels\x20knocked\x20sick\x20tired\x0ap\x09😵‍💫\x09face\x20with\x20spiral\x20eyes\x09confused\x20dizzy\x20hypnotized\x20omg\x20smiley\x20trouble\x20whoa\x20woah\x20woozy\x0ap\x09🤯\x09exploding\x20head\x09blown\x20explode\x20mind\x20mindblown\x20no\x20shocked\x20way\x0ap\x09🤠\x09cowboy\x20hat\x20face\x09cowgirl\x0ap\x09🥳\x09partying\x20face\x09bday\x20birthday\x20celebrate\x20celebration\x20excited\x20happy\x20hat\x20hooray\x20horn\x20party\x0ap\x09🥸\x09disguised\x20face\x09disguise\x20eyebrow\x20glasses\x20incognito\x20moustache\x20mustache\x20nose\x20person\x20spy\x20tache\x20tash\x0ap\x09😎\x09smiling\x20face\x20with\x20sunglasses\x09awesome\x20beach\x20bright\x20bro\x20chilling\x20cool\x20rad\x20relaxed\x20shades\x20slay\x20smile\x20style\x20swag\x20win\x0ap\x09🤓\x09nerd\x20face\x09brainy\x20clever\x20expert\x20geek\x20gifted\x20glasses\x20intelligent\x20smart\x0ap\x09🧐\x09face\x20with\x20monocle\x09classy\x20fancy\x20rich\x20stuffy\x20wealthy\x0ap\x09😕\x09confused\x20face\x09befuddled\x20confusing\x20dunno\x20frown\x20hm\x20meh\x20not\x20sad\x20sorry\x20sure\x0ap\x09🫤\x09face\x20with\x20diagonal\x20mouth\x09confused\x20confusion\x20disappointed\x20doubt\x20doubtful\x20frustrated\x20frustration\x20meh\x20skeptical\x20unsure\x20whatever\x20wtv\x0ap\x09😟\x09worried\x20face\x09anxious\x20butterflies\x20nerves\x20nervous\x20sad\x20stress\x20stressed\x20surprised\x20worry\x0ap\x09🙁\x09slightly\x20frowning\x20face\x09frown\x20sad\x0ap\x09☹️\x09frowning\x20face\x09frown\x20sad\x0ap\x09😮\x09face\x20with\x20open\x20mouth\x09believe\x20forgot\x20omg\x20shocked\x20surprised\x20sympathy\x20unbelievable\x20unreal\x20whoa\x20wow\x20you\x0ap\x09😯\x09hushed\x20face\x09epic\x20omg\x20stunned\x20surprised\x20whoa\x20woah\x0ap\x09😲\x09astonished\x20face\x09cost\x20no\x20omg\x20shocked\x20totally\x20way\x0ap\x09😳\x09flushed\x20face\x09amazed\x20awkward\x20crazy\x20dazed\x20dead\x20disbelief\x20embarrassed\x20geez\x20heat\x20hot\x20impressed\x20jeez\x20what\x20wow\x0ap\x09🥺\x09pleading\x20face\x09begging\x20big\x20eyes\x20mercy\x20not\x20please\x20pretty\x20puppy\x20sad\x20why\x0ap\x09🥹\x09face\x20holding\x20back\x20tears\x09admiration\x20aww\x20cry\x20embarrassed\x20feelings\x20grateful\x20gratitude\x20joy\x20please\x20proud\x20resist\x20sad\x0ap\x09😦\x09frowning\x20face\x20with\x20open\x20mouth\x09caught\x20frown\x20guard\x20scared\x20scary\x20surprise\x20what\x20wow\x0ap\x09😧\x09anguished\x20face\x09forgot\x20scared\x20scary\x20stressed\x20surprise\x20unhappy\x20what\x20wow\x0ap\x09😨\x09fearful\x20face\x09afraid\x20anxious\x20blame\x20fear\x20scared\x20worried\x0ap\x09😰\x09anxious\x20face\x20with\x20sweat\x09blue\x20cold\x20eek\x20mouth\x20nervous\x20open\x20rushed\x20scared\x20yikes\x0ap\x09😥\x09sad\x20but\x20relieved\x20face\x09anxious\x20call\x20close\x20complicated\x20disappointed\x20not\x20sweat\x20time\x20whew\x0ap\x09😢\x09crying\x20face\x09awful\x20cry\x20feels\x20miss\x20sad\x20tear\x20triste\x20unhappy\x0ap\x09😭\x09loudly\x20crying\x20face\x09bawling\x20cry\x20sad\x20sob\x20tear\x20tears\x20unhappy\x0ap\x09😱\x09face\x20screaming\x20in\x20fear\x09epic\x20fearful\x20munch\x20scared\x20scream\x20screamer\x20shocked\x20surprised\x20woah\x0ap\x09😖\x09confounded\x20face\x09annoyed\x20confused\x20cringe\x20distraught\x20feels\x20frustrated\x20mad\x20sad\x0ap\x09😣\x09persevering\x20face\x09concentrate\x20concentration\x20focus\x20headache\x20persevere\x0ap\x09😞\x09disappointed\x20face\x09awful\x20blame\x20dejected\x20fail\x20losing\x20sad\x20unhappy\x0ap\x09😓\x09downcast\x20face\x20with\x20sweat\x09close\x20cold\x20feels\x20headache\x20nervous\x20sad\x20scared\x20yikes\x0ap\x09😩\x09weary\x20face\x09crying\x20fail\x20feels\x20hungry\x20mad\x20nooo\x20sad\x20sleepy\x20tired\x20unhappy\x0ap\x09😫\x09tired\x20face\x09cost\x20feels\x20nap\x20sad\x20sneeze\x0ap\x09🥱\x09yawning\x20face\x09bedtime\x20bored\x20goodnight\x20nap\x20night\x20sleep\x20sleepy\x20tired\x20whatever\x20yawn\x20zzz\x0ap\x09😤\x09face\x20with\x20steam\x20from\x20nose\x09anger\x20angry\x20feels\x20fume\x20fuming\x20furious\x20fury\x20mad\x20triumph\x20unhappy\x20won\x0ap\x09😡\x09enraged\x20face\x09anger\x20angry\x20feels\x20mad\x20maddening\x20pouting\x20rage\x20red\x20shade\x20unhappy\x20upset\x20pout\x0ap\x09😠\x09angry\x20face\x09anger\x20blame\x20feels\x20frustrated\x20mad\x20maddening\x20rage\x20shade\x20unhappy\x20upset\x0ap\x09🤬\x09face\x20with\x20symbols\x20on\x20mouth\x09censor\x20cursing\x20cussing\x20mad\x20pissed\x20swearing\x0ap\x09😈\x09smiling\x20face\x20with\x20horns\x09demon\x20devil\x20evil\x20fairy\x20fairytale\x20fantasy\x20purple\x20shade\x20smile\x20tale\x20imp\x0ap\x09👿\x09angry\x20face\x20with\x20horns\x09demon\x20devil\x20evil\x20fairy\x20fairytale\x20fantasy\x20imp\x20mischievous\x20purple\x20shade\x20tale\x0ap\x09💀\x09skull\x09body\x20dead\x20death\x20face\x20fairy\x20fairytale\x20i\x20m\x20lmao\x20monster\x20tale\x20yolo\x0ap\x09☠️\x09skull\x20and\x20crossbones\x09bone\x20dead\x20death\x20face\x20monster\x0ap\x09💩\x09pile\x20of\x20poo\x09bs\x20comic\x20doo\x20dung\x20face\x20fml\x20monster\x20poop\x20smelly\x20smh\x20stink\x20stinks\x20stinky\x20turd\x20hankey\x20shit\x0ap\x09🤡\x09clown\x20face\x09\x0ap\x09👹\x09ogre\x09creature\x20devil\x20face\x20fairy\x20fairytale\x20fantasy\x20mask\x20monster\x20scary\x20tale\x20japanese\x0ap\x09👺\x09goblin\x09angry\x20creature\x20face\x20fairy\x20fairytale\x20fantasy\x20mask\x20mean\x20monster\x20tale\x20japanese\x0ap\x09👻\x09ghost\x09boo\x20creature\x20excited\x20face\x20fairy\x20fairytale\x20fantasy\x20halloween\x20haunting\x20monster\x20scary\x20silly\x20tale\x0ap\x09👽️\x09alien\x09creature\x20extraterrestrial\x20face\x20fairy\x20fairytale\x20fantasy\x20monster\x20space\x20tale\x20ufo\x0ap\x09👾\x09alien\x20monster\x09creature\x20extraterrestrial\x20face\x20fairy\x20fairytale\x20fantasy\x20game\x20gamer\x20games\x20pixelated\x20space\x20tale\x20ufo\x20invader\x0ap\x09🤖\x09robot\x09face\x20monster\x0ap\x09😺\x09grinning\x20cat\x09animal\x20face\x20mouth\x20open\x20smile\x20smiling\x20smiley\x0ap\x09😸\x09grinning\x20cat\x20with\x20smiling\x20eyes\x09animal\x20eye\x20face\x20grin\x20smile\x0ap\x09😹\x09cat\x20with\x20tears\x20of\x20joy\x09animal\x20face\x20laugh\x20laughing\x20lol\x20tear\x0ap\x09😻\x09smiling\x20cat\x20with\x20heart\x20eyes\x09animal\x20eye\x20face\x20love\x20smile\x0ap\x09😼\x09cat\x20with\x20wry\x20smile\x09animal\x20face\x20ironic\x20smirk\x0ap\x09😽\x09kissing\x20cat\x09animal\x20closed\x20eye\x20eyes\x20face\x20kiss\x0ap\x09🙀\x09weary\x20cat\x09animal\x20face\x20oh\x20surprised\x20scream\x0ap\x09😿\x09crying\x20cat\x09animal\x20cry\x20face\x20sad\x20tear\x0ap\x09😾\x09pouting\x20cat\x09animal\x20face\x0ap\x09🙈\x09see\x20no\x20evil\x20monkey\x09embarrassed\x20face\x20forbidden\x20forgot\x20gesture\x20hide\x20omg\x20prohibited\x20scared\x20secret\x20smh\x20watch\x0ap\x09🙉\x09hear\x20no\x20evil\x20monkey\x09animal\x20ears\x20face\x20forbidden\x20gesture\x20listen\x20not\x20prohibited\x20secret\x20shh\x20tmi\x0ap\x09🙊\x09speak\x20no\x20evil\x20monkey\x09animal\x20face\x20forbidden\x20gesture\x20not\x20oops\x20prohibited\x20quiet\x20secret\x20stealth\x0ap\x09💌\x09love\x20letter\x09heart\x20mail\x20romance\x20valentine\x0ap\x09💘\x09heart\x20with\x20arrow\x09143\x20adorbs\x20cupid\x20date\x20emotion\x20ily\x20love\x20romance\x20valentine\x0ap\x09💝\x09heart\x20with\x20ribbon\x09143\x20anniversary\x20emotion\x20ily\x20kisses\x20valentine\x20xoxo\x20gift\x0ap\x09💖\x09sparkling\x20heart\x09143\x20emotion\x20excited\x20good\x20ily\x20kisses\x20morning\x20night\x20sparkle\x20xoxo\x0ap\x09💗\x09growing\x20heart\x09143\x20emotion\x20excited\x20heartpulse\x20ily\x20kisses\x20muah\x20nervous\x20pulse\x20xoxo\x0ap\x09💓\x09beating\x20heart\x09143\x20cardio\x20emotion\x20heartbeat\x20ily\x20love\x20pulsating\x20pulse\x0ap\x09💞\x09revolving\x20hearts\x09143\x20adorbs\x20anniversary\x20emotion\x20heart\x0ap\x09💕\x09two\x20hearts\x09143\x20anniversary\x20date\x20dating\x20emotion\x20heart\x20ily\x20kisses\x20love\x20loving\x20xoxo\x0ap\x09💟\x09heart\x20decoration\x09143\x20emotion\x20hearth\x20purple\x20white\x0ap\x09❣️\x09heart\x20exclamation\x09heavy\x20mark\x20punctuation\x0ap\x09💔\x09broken\x20heart\x09break\x20crushed\x20emotion\x20heartbroken\x20lonely\x20sad\x0ap\x09❤️‍🔥\x09heart\x20on\x20fire\x09burn\x20love\x20lust\x20sacred\x0ap\x09❤️‍🩹\x09mending\x20heart\x09healthier\x20improving\x20recovering\x20recuperating\x20well\x0ap\x09❤️\x09red\x20heart\x09emotion\x20love\x0ap\x09🩷\x09pink\x20heart\x09143\x20adorable\x20cute\x20emotion\x20ily\x20like\x20love\x20special\x20sweet\x0ap\x09🧡\x09orange\x20heart\x09143\x0ap\x09💛\x09yellow\x20heart\x09143\x20cardiac\x20emotion\x20ily\x20love\x0ap\x09💚\x09green\x20heart\x09143\x20emotion\x20ily\x20love\x20romantic\x0ap\x09💙\x09blue\x20heart\x09143\x20emotion\x20ily\x20love\x20romance\x0ap\x09🩵\x09light\x20blue\x20heart\x09143\x20cute\x20cyan\x20emotion\x20ily\x20like\x20love\x20sky\x20special\x20teal\x0ap\x09💜\x09purple\x20heart\x09143\x20bestest\x20emotion\x20ily\x20love\x0ap\x09🤎\x09brown\x20heart\x09143\x0ap\x09🖤\x09black\x20heart\x09evil\x20wicked\x0ap\x09🩶\x09grey\x20heart\x09143\x20emotion\x20gray\x20ily\x20love\x20silver\x20slate\x20special\x0ap\x09🤍\x09white\x20heart\x09143\x0ap\x09💋\x09kiss\x20mark\x09dating\x20emotion\x20heart\x20kissing\x20lips\x20romance\x20sexy\x0ap\x09💯\x09hundred\x20points\x09100\x20a\x20agree\x20clearly\x20definitely\x20faithful\x20fleek\x20full\x20keep\x20perfect\x20point\x20score\x20true\x20truth\x20yup\x0ap\x09💢\x09anger\x20symbol\x09angry\x20comic\x20mad\x20upset\x0ap\x09💥\x09collision\x09bomb\x20boom\x20collide\x20comic\x20explode\x0ap\x09💫\x09dizzy\x09comic\x20shining\x20shooting\x20star\x20stars\x0ap\x09💦\x09sweat\x20droplets\x09comic\x20drip\x20droplet\x20drops\x20splashing\x20squirt\x20water\x20wet\x20work\x20workout\x0ap\x09💨\x09dashing\x20away\x09cloud\x20comic\x20dash\x20fart\x20fast\x20go\x20gone\x20gotta\x20running\x20smoke\x0ap\x09🕳️\x09hole\x09\x0ap\x09💬\x09speech\x20balloon\x09bubble\x20comic\x20dialog\x20message\x20sms\x20talk\x20text\x20typing\x0ap\x09👁️‍🗨️\x09eye\x20in\x20speech\x20bubble\x09balloon\x20witness\x0ap\x09🗨️\x09left\x20speech\x20bubble\x09balloon\x20dialog\x0ap\x09🗯️\x09right\x20anger\x20bubble\x09angry\x20balloon\x20mad\x0ap\x09💭\x09thought\x20balloon\x09bubble\x20cartoon\x20cloud\x20comic\x20daydream\x20decisions\x20dream\x20idea\x20invent\x20invention\x20realize\x20think\x20thoughts\x20wonder\x0ap\x09💤\x09zzz\x09comic\x20good\x20goodnight\x20night\x20sleep\x20sleeping\x20sleepy\x20tired\x0ap\x09👋\x09waving\x20hand\x09bye\x20cya\x20g2g\x20greetings\x20gtg\x20hello\x20hey\x20hi\x20later\x20outtie\x20ttfn\x20ttyl\x20wave\x20yo\x20you\x0ap\x09🤚\x09raised\x20back\x20of\x20hand\x09backhand\x0ap\x09🖐️\x09hand\x20with\x20fingers\x20splayed\x09finger\x20raised\x20stop\x0ap\x09✋️\x09raised\x20hand\x095\x20five\x20high\x20stop\x0ap\x09🖖\x09vulcan\x20salute\x09finger\x20hand\x20hands\x0ap\x09🫱\x09rightwards\x20hand\x09handshake\x20hold\x20reach\x20right\x20rightward\x20shake\x0ap\x09🫲\x09leftwards\x20hand\x09handshake\x20hold\x20left\x20leftward\x20reach\x20shake\x0ap\x09🫳\x09palm\x20down\x20hand\x09dismiss\x20drop\x20dropped\x20pick\x20shoo\x20up\x0ap\x09🫴\x09palm\x20up\x20hand\x09beckon\x20catch\x20come\x20hold\x20know\x20lift\x20me\x20offer\x20tell\x0ap\x09🫷\x09leftwards\x20pushing\x20hand\x09block\x20five\x20halt\x20high\x20hold\x20leftward\x20pause\x20push\x20refuse\x20slap\x20stop\x20wait\x0ap\x09🫸\x09rightwards\x20pushing\x20hand\x09block\x20five\x20halt\x20high\x20hold\x20pause\x20push\x20refuse\x20rightward\x20slap\x20stop\x20wait\x0ap\x09👌\x09ok\x20hand\x09awesome\x20bet\x20dope\x20fleek\x20fosho\x20got\x20gotcha\x20legit\x20okay\x20pinch\x20rad\x20sure\x20sweet\x20three\x0ap\x09🤌\x09pinched\x20fingers\x09gesture\x20hand\x20hold\x20huh\x20interrogation\x20patience\x20relax\x20sarcastic\x20ugh\x20what\x20zip\x0ap\x09🤏\x09pinching\x20hand\x09amount\x20bit\x20fingers\x20little\x20small\x20sort\x0ap\x09✌️\x09victory\x20hand\x09peace\x20v\x0ap\x09🤞\x09crossed\x20fingers\x09cross\x20finger\x20hand\x20luck\x0ap\x09🫰\x09hand\x20with\x20index\x20finger\x20and\x20thumb\x20crossed\x093\x20expensive\x20heart\x20love\x20money\x20snap\x0ap\x09🤟\x09love\x20you\x20gesture\x09fingers\x20hand\x20ily\x20three\x0ap\x09🤘\x09sign\x20of\x20the\x20horns\x09finger\x20hand\x20rock\x20on\x20metal\x0ap\x09🤙\x09call\x20me\x20hand\x09hang\x20loose\x20shaka\x0ap\x09👈️\x09backhand\x20index\x20pointing\x20left\x09finger\x20hand\x20point\x0ap\x09👉️\x09backhand\x20index\x20pointing\x20right\x09finger\x20hand\x20point\x0ap\x09👆️\x09backhand\x20index\x20pointing\x20up\x09finger\x20hand\x20point\x202\x0ap\x09🖕\x09middle\x20finger\x09hand\x20fu\x0ap\x09👇️\x09backhand\x20index\x20pointing\x20down\x09finger\x20hand\x20point\x0ap\x09☝️\x09index\x20pointing\x20up\x09finger\x20hand\x20point\x20this\x0ap\x09🫵\x09index\x20pointing\x20at\x20the\x20viewer\x09finger\x20hand\x20poke\x20you\x0ap\x09👍️\x09thumbs\x20up\x091\x20good\x20hand\x20like\x20thumb\x20yes\x20thumbsup\x0ap\x09👎️\x09thumbs\x20down\x091\x20bad\x20dislike\x20good\x20hand\x20no\x20nope\x20thumb\x20thumbsdown\x0ap\x09✊️\x09raised\x20fist\x09clenched\x20hand\x20punch\x20solidarity\x0ap\x09👊\x09oncoming\x20fist\x09absolutely\x20agree\x20boom\x20bro\x20bruh\x20bump\x20clenched\x20correct\x20hand\x20knuckle\x20pound\x20punch\x20rock\x20ttyl\x20facepunch\x0ap\x09🤛\x09left\x20facing\x20fist\x09leftwards\x0ap\x09🤜\x09right\x20facing\x20fist\x09rightwards\x0ap\x09👏\x09clapping\x20hands\x09applause\x20approval\x20awesome\x20clap\x20congrats\x20congratulations\x20excited\x20good\x20great\x20hand\x20homie\x20job\x20nice\x20prayed\x20well\x20yay\x0ap\x09🙌\x09raising\x20hands\x09celebration\x20gesture\x20hand\x20hooray\x20praise\x20raised\x0ap\x09🫶\x09heart\x20hands\x093\x20love\x20you\x0ap\x09👐\x09open\x20hands\x09hand\x20hug\x20jazz\x20swerve\x0ap\x09🤲\x09palms\x20up\x20together\x09cupped\x20dua\x20hands\x20pray\x20prayer\x20wish\x0ap\x09🤝\x09handshake\x09agreement\x20deal\x20hand\x20meeting\x20shake\x0ap\x09🙏\x09folded\x20hands\x09appreciate\x20ask\x20beg\x20blessed\x20bow\x20cmon\x20five\x20gesture\x20hand\x20high\x20please\x20pray\x20thanks\x20thx\x0ap\x09✍️\x09writing\x20hand\x09write\x0ap\x09💅\x09nail\x20polish\x09bored\x20care\x20cosmetics\x20done\x20makeup\x20manicure\x20whatever\x0ap\x09🤳\x09selfie\x09camera\x20phone\x0ap\x09💪\x09flexed\x20biceps\x09arm\x20beast\x20bench\x20bodybuilder\x20bro\x20curls\x20flex\x20gains\x20gym\x20jacked\x20muscle\x20press\x20ripped\x20strong\x20weightlift\x0ap\x09🦾\x09mechanical\x20arm\x09accessibility\x20prosthetic\x0ap\x09🦿\x09mechanical\x20leg\x09accessibility\x20prosthetic\x0ap\x09🦵\x09leg\x09bent\x20foot\x20kick\x20knee\x20limb\x0ap\x09🦶\x09foot\x09ankle\x20feet\x20kick\x20stomp\x0ap\x09👂️\x09ear\x09body\x20ears\x20hear\x20hearing\x20listen\x20listening\x20sound\x0ap\x09🦻\x09ear\x20with\x20hearing\x20aid\x09accessibility\x20hard\x0ap\x09👃\x09nose\x09body\x20noses\x20nosey\x20odor\x20smell\x20smells\x0ap\x09🧠\x09brain\x09intelligent\x20smart\x0ap\x09🫀\x09anatomical\x20heart\x09beat\x20cardiology\x20heartbeat\x20organ\x20pulse\x20real\x20red\x0ap\x09🫁\x09lungs\x09breath\x20breathe\x20exhalation\x20inhalation\x20lung\x20organ\x20respiration\x0ap\x09🦷\x09tooth\x09dentist\x20pearly\x20teeth\x20white\x0ap\x09🦴\x09bone\x09bones\x20dog\x20skeleton\x20wishbone\x0ap\x09👀\x09eyes\x09body\x20eye\x20face\x20googly\x20look\x20looking\x20omg\x20peep\x20see\x20seeing\x0ap\x09👁️\x09eye\x091\x20body\x20one\x0ap\x09👅\x09tongue\x09body\x20lick\x20slurp\x0ap\x09👄\x09mouth\x09beauty\x20body\x20kiss\x20kissing\x20lips\x20lipstick\x0ap\x09🫦\x09biting\x20lip\x09anxious\x20bite\x20fear\x20flirt\x20flirting\x20kiss\x20lipstick\x20nervous\x20sexy\x20uncomfortable\x20worried\x20worry\x0ap\x09👶\x09baby\x09babies\x20children\x20goo\x20infant\x20newborn\x20pregnant\x20young\x0ap\x09🧒\x09child\x09bright\x20eyed\x20grandchild\x20kid\x20young\x20younger\x0ap\x09👦\x09boy\x09bright\x20eyed\x20child\x20grandson\x20kid\x20son\x20young\x20younger\x0ap\x09👧\x09girl\x09bright\x20eyed\x20child\x20daughter\x20granddaughter\x20kid\x20virgo\x20young\x20younger\x20zodiac\x0ap\x09🧑\x09person\x09adult\x0ap\x09👱\x09person\x20blond\x20hair\x09haired\x20human\x0ap\x09👨\x09man\x09adult\x20bro\x0ap\x09🧔\x09person\x20beard\x09bearded\x20whiskers\x0ap\x09🧔‍♂️\x09man\x20beard\x09bearded\x20whiskers\x0ap\x09🧔‍♀️\x09woman\x20beard\x09bearded\x20whiskers\x0ap\x09👨‍🦰\x09man\x20red\x20hair\x09adult\x20bro\x20haired\x0ap\x09👨‍🦱\x09man\x20curly\x20hair\x09adult\x20bro\x20haired\x0ap\x09👨‍🦳\x09man\x20white\x20hair\x09adult\x20bro\x20haired\x0ap\x09👨‍🦲\x09man\x20bald\x09adult\x20bro\x0ap\x09👩\x09woman\x09adult\x20lady\x0ap\x09👩‍🦰\x09woman\x20red\x20hair\x09adult\x20lady\x20haired\x0ap\x09🧑‍🦰\x09person\x20red\x20hair\x09adult\x0ap\x09👩‍🦱\x09woman\x20curly\x20hair\x09adult\x20lady\x20haired\x0ap\x09🧑‍🦱\x09person\x20curly\x20hair\x09adult\x0ap\x09👩‍🦳\x09woman\x20white\x20hair\x09adult\x20lady\x20haired\x0ap\x09🧑‍🦳\x09person\x20white\x20hair\x09adult\x0ap\x09👩‍🦲\x09woman\x20bald\x09adult\x20lady\x0ap\x09🧑‍🦲\x09person\x20bald\x09adult\x0ap\x09👱‍♀️\x09woman\x20blond\x20hair\x09haired\x20blonde\x0ap\x09👱‍♂️\x09man\x20blond\x20hair\x09haired\x0ap\x09🧓\x09older\x20person\x09adult\x20elderly\x20grandparent\x20old\x20wise\x0ap\x09👴\x09old\x20man\x09adult\x20bald\x20elderly\x20gramps\x20grandfather\x20grandpa\x20wise\x20older\x0ap\x09👵\x09old\x20woman\x09adult\x20elderly\x20grandma\x20grandmother\x20granny\x20lady\x20wise\x20older\x0ap\x09🙍\x09person\x20frowning\x09annoyed\x20disappointed\x20disgruntled\x20disturbed\x20frown\x20frustrated\x20gesture\x20irritated\x20upset\x0ap\x09🙍‍♂️\x09man\x20frowning\x09annoyed\x20disappointed\x20disgruntled\x20disturbed\x20frown\x20frustrated\x20gesture\x20irritated\x20upset\x0ap\x09🙍‍♀️\x09woman\x20frowning\x09annoyed\x20disappointed\x20disgruntled\x20disturbed\x20frown\x20frustrated\x20gesture\x20irritated\x20upset\x0ap\x09🙎\x09person\x20pouting\x09disappointed\x20downtrodden\x20frown\x20grimace\x20scowl\x20sulk\x20upset\x20whine\x20face\x0ap\x09🙎‍♂️\x09man\x20pouting\x09disappointed\x20downtrodden\x20frown\x20grimace\x20scowl\x20sulk\x20upset\x20whine\x0ap\x09🙎‍♀️\x09woman\x20pouting\x09disappointed\x20downtrodden\x20frown\x20grimace\x20scowl\x20sulk\x20upset\x20whine\x0ap\x09🙅\x09person\x20gesturing\x20no\x09forbidden\x20gesture\x20hand\x20not\x20prohibit\x20good\x0ap\x09🙅‍♂️\x09man\x20gesturing\x20no\x09forbidden\x20gesture\x20hand\x20not\x20prohibit\x20ng\x20good\x0ap\x09🙅‍♀️\x09woman\x20gesturing\x20no\x09forbidden\x20gesture\x20hand\x20not\x20prohibit\x20ng\x20good\x0ap\x09🙆\x09person\x20gesturing\x20ok\x09exercise\x20gesture\x20hand\x20omg\x0ap\x09🙆‍♂️\x09man\x20gesturing\x20ok\x09exercise\x20gesture\x20hand\x20omg\x0ap\x09🙆‍♀️\x09woman\x20gesturing\x20ok\x09exercise\x20gesture\x20hand\x20omg\x0ap\x09💁\x09person\x20tipping\x20hand\x09fetch\x20flick\x20flip\x20gossip\x20sarcasm\x20sarcastic\x20sassy\x20seriously\x20whatever\x20information\x20desk\x0ap\x09💁‍♂️\x09man\x20tipping\x20hand\x09fetch\x20flick\x20flip\x20gossip\x20sarcasm\x20sarcastic\x20sassy\x20seriously\x20whatever\x0ap\x09💁‍♀️\x09woman\x20tipping\x20hand\x09fetch\x20flick\x20flip\x20gossip\x20sarcasm\x20sarcastic\x20sassy\x20seriously\x20whatever\x0ap\x09🙋\x09person\x20raising\x20hand\x09gesture\x20here\x20know\x20me\x20pick\x20question\x20raise\x0ap\x09🙋‍♂️\x09man\x20raising\x20hand\x09gesture\x20here\x20know\x20me\x20pick\x20question\x20raise\x0ap\x09🙋‍♀️\x09woman\x20raising\x20hand\x09gesture\x20here\x20know\x20me\x20pick\x20question\x20raise\x0ap\x09🧏\x09deaf\x20person\x09accessibility\x20ear\x20gesture\x20hear\x0ap\x09🧏‍♂️\x09deaf\x20man\x09accessibility\x20ear\x20gesture\x20hear\x0ap\x09🧏‍♀️\x09deaf\x20woman\x09accessibility\x20ear\x20gesture\x20hear\x0ap\x09🙇\x09person\x20bowing\x09apology\x20ask\x20beg\x20bow\x20favor\x20forgive\x20gesture\x20meditate\x20meditation\x20pity\x20regret\x20sorry\x0ap\x09🙇‍♂️\x09man\x20bowing\x09apology\x20ask\x20beg\x20bow\x20favor\x20forgive\x20gesture\x20meditate\x20meditation\x20pity\x20regret\x20sorry\x0ap\x09🙇‍♀️\x09woman\x20bowing\x09apology\x20ask\x20beg\x20bow\x20favor\x20forgive\x20gesture\x20meditate\x20meditation\x20pity\x20regret\x20sorry\x0ap\x09🤦\x09person\x20facepalming\x09again\x20bewilder\x20disbelief\x20exasperation\x20facepalm\x20no\x20not\x20oh\x20omg\x20shock\x20smh\x0ap\x09🤦‍♂️\x09man\x20facepalming\x09again\x20bewilder\x20disbelief\x20exasperation\x20facepalm\x20no\x20not\x20oh\x20omg\x20shock\x20smh\x0ap\x09🤦‍♀️\x09woman\x20facepalming\x09again\x20bewilder\x20disbelief\x20exasperation\x20facepalm\x20no\x20not\x20oh\x20omg\x20shock\x20smh\x0ap\x09🤷\x09person\x20shrugging\x09doubt\x20dunno\x20guess\x20idk\x20ignorance\x20indifference\x20knows\x20maybe\x20shrug\x20whatever\x20who\x0ap\x09🤷‍♂️\x09man\x20shrugging\x09doubt\x20dunno\x20guess\x20idk\x20ignorance\x20indifference\x20knows\x20maybe\x20shrug\x20whatever\x20who\x0ap\x09🤷‍♀️\x09woman\x20shrugging\x09doubt\x20dunno\x20guess\x20idk\x20ignorance\x20indifference\x20knows\x20maybe\x20shrug\x20whatever\x20who\x0ap\x09🧑‍⚕️\x09health\x20worker\x09doctor\x20healthcare\x20nurse\x20therapist\x0ap\x09👨‍⚕️\x09man\x20health\x20worker\x09doctor\x20healthcare\x20nurse\x20therapist\x0ap\x09👩‍⚕️\x09woman\x20health\x20worker\x09doctor\x20healthcare\x20nurse\x20therapist\x0ap\x09🧑‍🎓\x09student\x09graduate\x0ap\x09👨‍🎓\x09man\x20student\x09graduate\x0ap\x09👩‍🎓\x09woman\x20student\x09graduate\x0ap\x09🧑‍🏫\x09teacher\x09instructor\x20lecturer\x20professor\x0ap\x09👨‍🏫\x09man\x20teacher\x09instructor\x20lecturer\x20professor\x0ap\x09👩‍🏫\x09woman\x20teacher\x09instructor\x20lecturer\x20professor\x0ap\x09🧑‍⚖️\x09judge\x09justice\x20law\x20scales\x0ap\x09👨‍⚖️\x09man\x20judge\x09justice\x20law\x20scales\x0ap\x09👩‍⚖️\x09woman\x20judge\x09justice\x20law\x20scales\x0ap\x09🧑‍🌾\x09farmer\x09gardener\x20rancher\x0ap\x09👨‍🌾\x09man\x20farmer\x09gardener\x20rancher\x0ap\x09👩‍🌾\x09woman\x20farmer\x09gardener\x20rancher\x0ap\x09🧑‍🍳\x09cook\x09chef\x0ap\x09👨‍🍳\x09man\x20cook\x09chef\x0ap\x09👩‍🍳\x09woman\x20cook\x09chef\x0ap\x09🧑‍🔧\x09mechanic\x09electrician\x20plumber\x20tradesperson\x0ap\x09👨‍🔧\x09man\x20mechanic\x09electrician\x20plumber\x20tradesperson\x0ap\x09👩‍🔧\x09woman\x20mechanic\x09electrician\x20plumber\x20tradesperson\x0ap\x09🧑‍🏭\x09factory\x20worker\x09assembly\x20industrial\x0ap\x09👨‍🏭\x09man\x20factory\x20worker\x09assembly\x20industrial\x0ap\x09👩‍🏭\x09woman\x20factory\x20worker\x09assembly\x20industrial\x0ap\x09🧑‍💼\x09office\x20worker\x09architect\x20business\x20manager\x20white\x20collar\x0ap\x09👨‍💼\x09man\x20office\x20worker\x09architect\x20business\x20manager\x20white\x20collar\x0ap\x09👩‍💼\x09woman\x20office\x20worker\x09architect\x20business\x20manager\x20white\x20collar\x0ap\x09🧑‍🔬\x09scientist\x09biologist\x20chemist\x20engineer\x20mathematician\x20physicist\x0ap\x09👨‍🔬\x09man\x20scientist\x09biologist\x20chemist\x20engineer\x20mathematician\x20physicist\x0ap\x09👩‍🔬\x09woman\x20scientist\x09biologist\x20chemist\x20engineer\x20mathematician\x20physicist\x0ap\x09🧑‍💻\x09technologist\x09coder\x20computer\x20developer\x20inventor\x20software\x0ap\x09👨‍💻\x09man\x20technologist\x09coder\x20computer\x20developer\x20inventor\x20software\x0ap\x09👩‍💻\x09woman\x20technologist\x09coder\x20computer\x20developer\x20inventor\x20software\x0ap\x09🧑‍🎤\x09singer\x09actor\x20entertainer\x20rock\x20rockstar\x20star\x0ap\x09👨‍🎤\x09man\x20singer\x09actor\x20entertainer\x20rock\x20rockstar\x20star\x0ap\x09👩‍🎤\x09woman\x20singer\x09actor\x20entertainer\x20rock\x20rockstar\x20star\x0ap\x09🧑‍🎨\x09artist\x09palette\x0ap\x09👨‍🎨\x09man\x20artist\x09palette\x0ap\x09👩‍🎨\x09woman\x20artist\x09palette\x0ap\x09🧑‍✈️\x09pilot\x09plane\x0ap\x09👨‍✈️\x09man\x20pilot\x09plane\x0ap\x09👩‍✈️\x09woman\x20pilot\x09plane\x0ap\x09🧑‍🚀\x09astronaut\x09rocket\x20space\x0ap\x09👨‍🚀\x09man\x20astronaut\x09rocket\x20space\x0ap\x09👩‍🚀\x09woman\x20astronaut\x09rocket\x20space\x0ap\x09🧑‍🚒\x09firefighter\x09fire\x20firetruck\x0ap\x09👨‍🚒\x09man\x20firefighter\x09fire\x20firetruck\x0ap\x09👩‍🚒\x09woman\x20firefighter\x09fire\x20firetruck\x0ap\x09👮\x09police\x20officer\x09apprehend\x20arrest\x20citation\x20cop\x20law\x20over\x20pulled\x20undercover\x0ap\x09👮‍♂️\x09man\x20police\x20officer\x09apprehend\x20arrest\x20citation\x20cop\x20law\x20over\x20pulled\x20undercover\x20policeman\x0ap\x09👮‍♀️\x09woman\x20police\x20officer\x09apprehend\x20arrest\x20citation\x20cop\x20law\x20over\x20pulled\x20undercover\x20policewoman\x0ap\x09🕵️\x09detective\x09sleuth\x20spy\x0ap\x09🕵️‍♂️\x09man\x20detective\x09sleuth\x20spy\x20male\x0ap\x09🕵️‍♀️\x09woman\x20detective\x09sleuth\x20spy\x20female\x0ap\x09💂\x09guard\x09buckingham\x20helmet\x20london\x20palace\x0ap\x09💂‍♂️\x09man\x20guard\x09buckingham\x20helmet\x20london\x20palace\x20guardsman\x0ap\x09💂‍♀️\x09woman\x20guard\x09buckingham\x20helmet\x20london\x20palace\x20guardswoman\x0ap\x09🥷\x09ninja\x09assassin\x20fight\x20fighter\x20hidden\x20person\x20secret\x20skills\x20sly\x20soldier\x20stealth\x20war\x0ap\x09👷\x09construction\x20worker\x09build\x20fix\x20hardhat\x20hat\x20man\x20person\x20rebuild\x20remodel\x20repair\x20work\x0ap\x09👷‍♂️\x09man\x20construction\x20worker\x09build\x20fix\x20hardhat\x20hat\x20rebuild\x20remodel\x20repair\x20work\x0ap\x09👷‍♀️\x09woman\x20construction\x20worker\x09build\x20fix\x20hardhat\x20hat\x20man\x20rebuild\x20remodel\x20repair\x20work\x0ap\x09🫅\x09person\x20with\x20crown\x09monarch\x20noble\x20regal\x20royal\x20royalty\x0ap\x09🤴\x09prince\x09crown\x20fairy\x20fairytale\x20fantasy\x20king\x20royal\x20royalty\x20tale\x0ap\x09👸\x09princess\x09crown\x20fairy\x20fairytale\x20fantasy\x20queen\x20royal\x20royalty\x20tale\x0ap\x09👳\x09person\x20wearing\x20turban\x09with\x0ap\x09👳‍♂️\x09man\x20wearing\x20turban\x09with\x0ap\x09👳‍♀️\x09woman\x20wearing\x20turban\x09with\x0ap\x09👲\x09person\x20with\x20skullcap\x09cap\x20chinese\x20gua\x20guapi\x20hat\x20mao\x20pi\x20man\x0ap\x09🧕\x09woman\x20with\x20headscarf\x09bandana\x20head\x20hijab\x20kerchief\x20mantilla\x20tichel\x0ap\x09🤵\x09person\x20in\x20tuxedo\x09formal\x20wedding\x0ap\x09🤵‍♂️\x09man\x20in\x20tuxedo\x09formal\x20groom\x20wedding\x0ap\x09🤵‍♀️\x09woman\x20in\x20tuxedo\x09formal\x20wedding\x0ap\x09👰\x09person\x20with\x20veil\x09wedding\x0ap\x09👰‍♂️\x09man\x20with\x20veil\x09wedding\x0ap\x09👰‍♀️\x09woman\x20with\x20veil\x09bride\x20wedding\x0ap\x09🤰\x09pregnant\x20woman\x09\x0ap\x09🫃\x09pregnant\x20man\x09belly\x20bloated\x20full\x20overeat\x0ap\x09🫄\x09pregnant\x20person\x09belly\x20bloated\x20full\x20overeat\x20stuffed\x0ap\x09🤱\x09breast\x20feeding\x09baby\x20mom\x20mother\x20nursing\x20woman\x0ap\x09👩‍🍼\x09woman\x20feeding\x20baby\x09feed\x20mom\x20mother\x20nanny\x20newborn\x20nursing\x0ap\x09👨‍🍼\x09man\x20feeding\x20baby\x09dad\x20father\x20feed\x20nanny\x20newborn\x20nursing\x0ap\x09🧑‍🍼\x09person\x20feeding\x20baby\x09feed\x20nanny\x20newborn\x20nursing\x20parent\x0ap\x09👼\x09baby\x20angel\x09church\x20face\x20fairy\x20fairytale\x20fantasy\x20tale\x0ap\x09🎅\x09santa\x20claus\x09celebration\x20christmas\x20fairy\x20fantasy\x20father\x20holiday\x20merry\x20tale\x20xmas\x0ap\x09🤶\x09mrs\x20claus\x09celebration\x20christmas\x20fairy\x20fantasy\x20holiday\x20merry\x20mother\x20santa\x20tale\x20xmas\x0ap\x09🧑‍🎄\x09mx\x20claus\x09celebration\x20christmas\x20fairy\x20fantasy\x20holiday\x20merry\x20santa\x20tale\x20xmas\x0ap\x09🦸\x09superhero\x09good\x20hero\x20superpower\x0ap\x09🦸‍♂️\x09man\x20superhero\x09good\x20hero\x20superpower\x0ap\x09🦸‍♀️\x09woman\x20superhero\x09good\x20hero\x20heroine\x20superpower\x0ap\x09🦹\x09supervillain\x09bad\x20criminal\x20evil\x20superpower\x20villain\x0ap\x09🦹‍♂️\x09man\x20supervillain\x09bad\x20criminal\x20evil\x20superpower\x20villain\x0ap\x09🦹‍♀️\x09woman\x20supervillain\x09bad\x20criminal\x20evil\x20superpower\x20villain\x0ap\x09🧙\x09mage\x09fantasy\x20magic\x20play\x20sorcerer\x20sorceress\x20sorcery\x20spell\x20summon\x20witch\x20wizard\x0ap\x09🧙‍♂️\x09man\x20mage\x09fantasy\x20magic\x20play\x20sorcerer\x20sorceress\x20sorcery\x20spell\x20summon\x20witch\x20wizard\x0ap\x09🧙‍♀️\x09woman\x20mage\x09fantasy\x20magic\x20play\x20sorcerer\x20sorceress\x20sorcery\x20spell\x20summon\x20witch\x20wizard\x0ap\x09🧚\x09fairy\x09fairytale\x20fantasy\x20myth\x20person\x20pixie\x20tale\x20wings\x0ap\x09🧚‍♂️\x09man\x20fairy\x09fairytale\x20fantasy\x20myth\x20oberon\x20person\x20pixie\x20puck\x20tale\x20wings\x0ap\x09🧚‍♀️\x09woman\x20fairy\x09fairytale\x20fantasy\x20myth\x20person\x20pixie\x20tale\x20titania\x20wings\x0ap\x09🧛\x09vampire\x09blood\x20dracula\x20fangs\x20halloween\x20scary\x20supernatural\x20teeth\x20undead\x0ap\x09🧛‍♂️\x09man\x20vampire\x09blood\x20fangs\x20halloween\x20scary\x20supernatural\x20teeth\x20undead\x0ap\x09🧛‍♀️\x09woman\x20vampire\x09blood\x20fangs\x20halloween\x20scary\x20supernatural\x20teeth\x20undead\x0ap\x09🧜\x09merperson\x09creature\x20fairytale\x20folklore\x20ocean\x20sea\x20siren\x20trident\x0ap\x09🧜‍♂️\x09merman\x09creature\x20fairytale\x20folklore\x20neptune\x20ocean\x20poseidon\x20sea\x20siren\x20trident\x20triton\x0ap\x09🧜‍♀️\x09mermaid\x09creature\x20fairytale\x20folklore\x20merwoman\x20ocean\x20sea\x20siren\x20trident\x0ap\x09🧝\x09elf\x09elves\x20enchantment\x20fantasy\x20folklore\x20magic\x20magical\x20myth\x0ap\x09🧝‍♂️\x09man\x20elf\x09elves\x20enchantment\x20fantasy\x20folklore\x20magic\x20magical\x20myth\x0ap\x09🧝‍♀️\x09woman\x20elf\x09elves\x20enchantment\x20fantasy\x20folklore\x20magic\x20magical\x20myth\x0ap\x09🧞\x09genie\x09djinn\x20fantasy\x20jinn\x20lamp\x20myth\x20rub\x20wishes\x0ap\x09🧞‍♂️\x09man\x20genie\x09djinn\x20fantasy\x20jinn\x20lamp\x20myth\x20rub\x20wishes\x0ap\x09🧞‍♀️\x09woman\x20genie\x09djinn\x20fantasy\x20jinn\x20lamp\x20myth\x20rub\x20wishes\x0ap\x09🧟\x09zombie\x09apocalypse\x20dead\x20halloween\x20horror\x20scary\x20undead\x20walking\x0ap\x09🧟‍♂️\x09man\x20zombie\x09apocalypse\x20dead\x20halloween\x20horror\x20scary\x20undead\x20walking\x0ap\x09🧟‍♀️\x09woman\x20zombie\x09apocalypse\x20dead\x20halloween\x20horror\x20scary\x20undead\x20walking\x0ap\x09🧌\x09troll\x09fairy\x20fantasy\x20monster\x20tale\x20trolling\x0ap\x09💆\x09person\x20getting\x20massage\x09face\x20headache\x20relax\x20relaxing\x20salon\x20soothe\x20spa\x20tension\x20therapy\x20treatment\x0ap\x09💆‍♂️\x09man\x20getting\x20massage\x09face\x20headache\x20relax\x20relaxing\x20salon\x20soothe\x20spa\x20tension\x20therapy\x20treatment\x0ap\x09💆‍♀️\x09woman\x20getting\x20massage\x09face\x20headache\x20relax\x20relaxing\x20salon\x20soothe\x20spa\x20tension\x20therapy\x20treatment\x0ap\x09💇\x09person\x20getting\x20haircut\x09barber\x20beauty\x20chop\x20cosmetology\x20cut\x20groom\x20hair\x20parlor\x20shears\x20style\x0ap\x09💇‍♂️\x09man\x20getting\x20haircut\x09barber\x20beauty\x20chop\x20cosmetology\x20cut\x20groom\x20hair\x20parlor\x20person\x20shears\x20style\x0ap\x09💇‍♀️\x09woman\x20getting\x20haircut\x09barber\x20beauty\x20chop\x20cosmetology\x20cut\x20groom\x20hair\x20parlor\x20person\x20shears\x20style\x0ap\x09🚶\x09person\x20walking\x09amble\x20gait\x20hike\x20man\x20pace\x20pedestrian\x20stride\x20stroll\x20walk\x0ap\x09🚶‍♂️\x09man\x20walking\x09amble\x20gait\x20hike\x20pace\x20pedestrian\x20stride\x20stroll\x20walk\x0ap\x09🚶‍♀️\x09woman\x20walking\x09amble\x20gait\x20hike\x20man\x20pace\x20pedestrian\x20stride\x20stroll\x20walk\x0ap\x09🚶‍➡️\x09person\x20walking\x20facing\x20right\x09amble\x20gait\x20hike\x20man\x20pace\x20pedestrian\x20stride\x20stroll\x20walk\x0ap\x09🚶‍♀️‍➡️\x09woman\x20walking\x20facing\x20right\x09amble\x20gait\x20hike\x20man\x20pace\x20pedestrian\x20stride\x20stroll\x20walk\x0ap\x09🚶‍♂️‍➡️\x09man\x20walking\x20facing\x20right\x09amble\x20gait\x20hike\x20pace\x20pedestrian\x20stride\x20stroll\x20walk\x0ap\x09🧍\x09person\x20standing\x09stand\x0ap\x09🧍‍♂️\x09man\x20standing\x09stand\x0ap\x09🧍‍♀️\x09woman\x20standing\x09stand\x0ap\x09🧎\x09person\x20kneeling\x09kneel\x20knees\x0ap\x09🧎‍♂️\x09man\x20kneeling\x09kneel\x20knees\x0ap\x09🧎‍♀️\x09woman\x20kneeling\x09kneel\x20knees\x0ap\x09🧎‍➡️\x09person\x20kneeling\x20facing\x20right\x09kneel\x20knees\x0ap\x09🧎‍♀️‍➡️\x09woman\x20kneeling\x20facing\x20right\x09kneel\x20knees\x0ap\x09🧎‍♂️‍➡️\x09man\x20kneeling\x20facing\x20right\x09kneel\x20knees\x0ap\x09🧑‍🦯\x09person\x20with\x20white\x20cane\x09accessibility\x20blind\x20probing\x0ap\x09🧑‍🦯‍➡️\x09person\x20with\x20white\x20cane\x20facing\x20right\x09accessibility\x20blind\x20probing\x0ap\x09👨‍🦯\x09man\x20with\x20white\x20cane\x09accessibility\x20blind\x20probing\x0ap\x09👨‍🦯‍➡️\x09man\x20with\x20white\x20cane\x20facing\x20right\x09accessibility\x20blind\x20probing\x0ap\x09👩‍🦯\x09woman\x20with\x20white\x20cane\x09accessibility\x20blind\x20probing\x0ap\x09👩‍🦯‍➡️\x09woman\x20with\x20white\x20cane\x20facing\x20right\x09accessibility\x20blind\x20probing\x0ap\x09🧑‍🦼\x09person\x20in\x20motorized\x20wheelchair\x09accessibility\x0ap\x09🧑‍🦼‍➡️\x09person\x20in\x20motorized\x20wheelchair\x20facing\x20right\x09accessibility\x0ap\x09👨‍🦼\x09man\x20in\x20motorized\x20wheelchair\x09accessibility\x0ap\x09👨‍🦼‍➡️\x09man\x20in\x20motorized\x20wheelchair\x20facing\x20right\x09accessibility\x0ap\x09👩‍🦼\x09woman\x20in\x20motorized\x20wheelchair\x09accessibility\x0ap\x09👩‍🦼‍➡️\x09woman\x20in\x20motorized\x20wheelchair\x20facing\x20right\x09accessibility\x0ap\x09🧑‍🦽\x09person\x20in\x20manual\x20wheelchair\x09accessibility\x0ap\x09🧑‍🦽‍➡️\x09person\x20in\x20manual\x20wheelchair\x20facing\x20right\x09accessibility\x0ap\x09👨‍🦽\x09man\x20in\x20manual\x20wheelchair\x09accessibility\x0ap\x09👨‍🦽‍➡️\x09man\x20in\x20manual\x20wheelchair\x20facing\x20right\x09accessibility\x0ap\x09👩‍🦽\x09woman\x20in\x20manual\x20wheelchair\x09accessibility\x0ap\x09👩‍🦽‍➡️\x09woman\x20in\x20manual\x20wheelchair\x20facing\x20right\x09accessibility\x0ap\x09🏃\x09person\x20running\x09fast\x20hurry\x20marathon\x20move\x20quick\x20race\x20racing\x20run\x20rush\x20speed\x20runner\x0ap\x09🏃‍♂️\x09man\x20running\x09fast\x20hurry\x20marathon\x20move\x20quick\x20race\x20racing\x20run\x20rush\x20speed\x0ap\x09🏃‍♀️\x09woman\x20running\x09fast\x20hurry\x20marathon\x20move\x20quick\x20race\x20racing\x20run\x20rush\x20speed\x0ap\x09🏃‍➡️\x09person\x20running\x20facing\x20right\x09fast\x20hurry\x20marathon\x20move\x20quick\x20race\x20racing\x20run\x20rush\x20speed\x0ap\x09🏃‍♀️‍➡️\x09woman\x20running\x20facing\x20right\x09fast\x20hurry\x20marathon\x20move\x20quick\x20race\x20racing\x20run\x20rush\x20speed\x0ap\x09🏃‍♂️‍➡️\x09man\x20running\x20facing\x20right\x09fast\x20hurry\x20marathon\x20move\x20quick\x20race\x20racing\x20run\x20rush\x20speed\x0ap\x09💃\x09woman\x20dancing\x09dance\x20dancer\x20elegant\x20festive\x20flair\x20flamenco\x20groove\x20let\x20s\x20salsa\x20tango\x0ap\x09🕺\x09man\x20dancing\x09dance\x20dancer\x20elegant\x20festive\x20flair\x20flamenco\x20groove\x20let\x20s\x20salsa\x20tango\x0ap\x09🕴️\x09person\x20in\x20suit\x20levitating\x09business\x0ap\x09👯\x09people\x20with\x20bunny\x20ears\x09bestie\x20bff\x20counterpart\x20dancer\x20double\x20ear\x20identical\x20pair\x20party\x20partying\x20soulmate\x20twin\x20twinsies\x20dancers\x0ap\x09👯‍♂️\x09men\x20with\x20bunny\x20ears\x09bestie\x20bff\x20counterpart\x20dancer\x20double\x20ear\x20identical\x20pair\x20party\x20partying\x20people\x20soulmate\x20twin\x20twinsies\x20dancing\x0ap\x09👯‍♀️\x09women\x20with\x20bunny\x20ears\x09bestie\x20bff\x20counterpart\x20dancer\x20double\x20ear\x20identical\x20pair\x20party\x20partying\x20people\x20soulmate\x20twin\x20twinsies\x20dancing\x0ap\x09🧖\x09person\x20in\x20steamy\x20room\x09day\x20luxurious\x20pamper\x20relax\x20sauna\x20spa\x20steam\x20steambath\x20unwind\x0ap\x09🧖‍♂️\x09man\x20in\x20steamy\x20room\x09day\x20luxurious\x20pamper\x20relax\x20sauna\x20spa\x20steam\x20steambath\x20unwind\x0ap\x09🧖‍♀️\x09woman\x20in\x20steamy\x20room\x09day\x20luxurious\x20pamper\x20relax\x20sauna\x20spa\x20steam\x20steambath\x20unwind\x0ap\x09🧗\x09person\x20climbing\x09climb\x20climber\x20mountain\x20rock\x20scale\x20up\x0ap\x09🧗‍♂️\x09man\x20climbing\x09climb\x20climber\x20mountain\x20rock\x20scale\x20up\x0ap\x09🧗‍♀️\x09woman\x20climbing\x09climb\x20climber\x20mountain\x20rock\x20scale\x20up\x0ap\x09🤺\x09person\x20fencing\x09fencer\x20sword\x0ap\x09🏇\x09horse\x20racing\x09jockey\x20racehorse\x20riding\x20sport\x0ap\x09⛷️\x09skier\x09ski\x20snow\x0ap\x09🏂️\x09snowboarder\x09ski\x20snow\x20snowboard\x20sport\x0ap\x09🏌️\x09person\x20golfing\x09ball\x20birdie\x20caddy\x20driving\x20golf\x20green\x20pga\x20putt\x20range\x20tee\x0ap\x09🏌️‍♂️\x09man\x20golfing\x09ball\x20birdie\x20caddy\x20driving\x20golf\x20green\x20pga\x20putt\x20range\x20tee\x0ap\x09🏌️‍♀️\x09woman\x20golfing\x09ball\x20birdie\x20caddy\x20driving\x20golf\x20green\x20pga\x20putt\x20range\x20tee\x0ap\x09🏄️\x09person\x20surfing\x09beach\x20ocean\x20sport\x20surf\x20surfer\x20swell\x20waves\x0ap\x09🏄‍♂️\x09man\x20surfing\x09beach\x20ocean\x20sport\x20surf\x20surfer\x20swell\x20waves\x0ap\x09🏄‍♀️\x09woman\x20surfing\x09beach\x20ocean\x20person\x20sport\x20surf\x20surfer\x20swell\x20waves\x0ap\x09🚣\x09person\x20rowing\x20boat\x09canoe\x20cruise\x20fishing\x20lake\x20oar\x20paddle\x20raft\x20river\x20row\x20rowboat\x0ap\x09🚣‍♂️\x09man\x20rowing\x20boat\x09canoe\x20cruise\x20fishing\x20lake\x20oar\x20paddle\x20raft\x20river\x20row\x20rowboat\x0ap\x09🚣‍♀️\x09woman\x20rowing\x20boat\x09canoe\x20cruise\x20fishing\x20lake\x20oar\x20paddle\x20raft\x20river\x20row\x20rowboat\x0ap\x09🏊️\x09person\x20swimming\x09freestyle\x20sport\x20swim\x20swimmer\x20triathlon\x0ap\x09🏊‍♂️\x09man\x20swimming\x09freestyle\x20sport\x20swim\x20swimmer\x20triathlon\x0ap\x09🏊‍♀️\x09woman\x20swimming\x09freestyle\x20man\x20sport\x20swim\x20swimmer\x20triathlon\x0ap\x09⛹️\x09person\x20bouncing\x20ball\x09athletic\x20basketball\x20championship\x20dribble\x20net\x20player\x20throw\x0ap\x09⛹️‍♂️\x09man\x20bouncing\x20ball\x09athletic\x20basketball\x20championship\x20dribble\x20net\x20player\x20throw\x0ap\x09⛹️‍♀️\x09woman\x20bouncing\x20ball\x09athletic\x20basketball\x20championship\x20dribble\x20net\x20player\x20throw\x0ap\x09🏋️\x09person\x20lifting\x20weights\x09barbell\x20bodybuilder\x20deadlift\x20lifter\x20powerlifting\x20weight\x20weightlifter\x20workout\x0ap\x09🏋️‍♂️\x09man\x20lifting\x20weights\x09barbell\x20bodybuilder\x20deadlift\x20lifter\x20powerlifting\x20weight\x20weightlifter\x20workout\x0ap\x09🏋️‍♀️\x09woman\x20lifting\x20weights\x09barbell\x20bodybuilder\x20deadlift\x20lifter\x20powerlifting\x20weight\x20weightlifter\x20workout\x0ap\x09🚴\x09person\x20biking\x09bicycle\x20bicyclist\x20bike\x20cycle\x20cyclist\x20riding\x20sport\x0ap\x09🚴‍♂️\x09man\x20biking\x09bicycle\x20bicyclist\x20bike\x20cycle\x20cyclist\x20riding\x20sport\x0ap\x09🚴‍♀️\x09woman\x20biking\x09bicycle\x20bicyclist\x20bike\x20cycle\x20cyclist\x20riding\x20sport\x0ap\x09🚵\x09person\x20mountain\x20biking\x09bicycle\x20bicyclist\x20bike\x20cycle\x20cyclist\x20riding\x20sport\x0ap\x09🚵‍♂️\x09man\x20mountain\x20biking\x09bicycle\x20bicyclist\x20bike\x20cycle\x20cyclist\x20riding\x20sport\x0ap\x09🚵‍♀️\x09woman\x20mountain\x20biking\x09bicycle\x20bicyclist\x20bike\x20cycle\x20cyclist\x20riding\x20sport\x0ap\x09🤸\x09person\x20cartwheeling\x09active\x20cartwheel\x20excited\x20flip\x20gymnastics\x20happy\x20somersault\x0ap\x09🤸‍♂️\x09man\x20cartwheeling\x09active\x20cartwheel\x20excited\x20flip\x20gymnastics\x20happy\x20somersault\x0ap\x09🤸‍♀️\x09woman\x20cartwheeling\x09active\x20cartwheel\x20excited\x20flip\x20gymnastics\x20happy\x20somersault\x0ap\x09🤼\x09people\x20wrestling\x09combat\x20duel\x20grapple\x20ring\x20tournament\x20wrestle\x0ap\x09🤼‍♂️\x09men\x20wrestling\x09combat\x20duel\x20grapple\x20ring\x20tournament\x20wrestle\x0ap\x09🤼‍♀️\x09women\x20wrestling\x09combat\x20duel\x20grapple\x20ring\x20tournament\x20wrestle\x0ap\x09🤽\x09person\x20playing\x20water\x20polo\x09sport\x20swimming\x20waterpolo\x0ap\x09🤽‍♂️\x09man\x20playing\x20water\x20polo\x09sport\x20swimming\x20waterpolo\x0ap\x09🤽‍♀️\x09woman\x20playing\x20water\x20polo\x09sport\x20swimming\x20waterpolo\x0ap\x09🤾\x09person\x20playing\x20handball\x09athletics\x20ball\x20catch\x20chuck\x20hurl\x20lob\x20pitch\x20sport\x20throw\x20toss\x0ap\x09🤾‍♂️\x09man\x20playing\x20handball\x09athletics\x20ball\x20catch\x20chuck\x20hurl\x20lob\x20pitch\x20sport\x20throw\x20toss\x0ap\x09🤾‍♀️\x09woman\x20playing\x20handball\x09athletics\x20ball\x20catch\x20chuck\x20hurl\x20lob\x20pitch\x20sport\x20throw\x20toss\x0ap\x09🤹\x09person\x20juggling\x09act\x20balance\x20balancing\x20handle\x20juggle\x20manage\x20multitask\x20skill\x0ap\x09🤹‍♂️\x09man\x20juggling\x09act\x20balance\x20balancing\x20handle\x20juggle\x20manage\x20multitask\x20skill\x0ap\x09🤹‍♀️\x09woman\x20juggling\x09act\x20balance\x20balancing\x20handle\x20juggle\x20manage\x20multitask\x20skill\x0ap\x09🧘\x09person\x20in\x20lotus\x20position\x09cross\x20legged\x20legs\x20meditation\x20peace\x20relax\x20serenity\x20yoga\x20yogi\x20zen\x0ap\x09🧘‍♂️\x09man\x20in\x20lotus\x20position\x09cross\x20legged\x20legs\x20meditation\x20peace\x20relax\x20serenity\x20yoga\x20yogi\x20zen\x0ap\x09🧘‍♀️\x09woman\x20in\x20lotus\x20position\x09cross\x20legged\x20legs\x20meditation\x20peace\x20relax\x20serenity\x20yoga\x20yogi\x20zen\x0ap\x09🛀\x09person\x20taking\x20bath\x09bathtub\x20tub\x0ap\x09🛌\x09person\x20in\x20bed\x09bedtime\x20good\x20goodnight\x20hotel\x20nap\x20night\x20sleep\x20tired\x20zzz\x20sleeping\x0ap\x09🧑‍🤝‍🧑\x09people\x20holding\x20hands\x09bae\x20bestie\x20bff\x20couple\x20dating\x20flirt\x20friends\x20hand\x20hold\x20twins\x0ap\x09👭\x09women\x20holding\x20hands\x09bae\x20bestie\x20bff\x20couple\x20dating\x20flirt\x20friends\x20girls\x20hand\x20hold\x20sisters\x20twins\x20two\x0ap\x09👫\x09woman\x20and\x20man\x20holding\x20hands\x09bae\x20bestie\x20bff\x20couple\x20dating\x20flirt\x20friends\x20hand\x20hold\x20twins\x0ap\x09👬\x09men\x20holding\x20hands\x09bae\x20bestie\x20bff\x20boys\x20brothers\x20couple\x20dating\x20flirt\x20friends\x20hand\x20hold\x20twins\x20two\x0ap\x09💏\x09kiss\x09anniversary\x20babe\x20bae\x20couple\x20date\x20dating\x20heart\x20love\x20mwah\x20person\x20romance\x20together\x20xoxo\x20couplekiss\x0ap\x09👩‍❤️‍💋‍👨\x09kiss\x20woman\x20man\x09anniversary\x20babe\x20bae\x20couple\x20date\x20dating\x20heart\x20love\x20mwah\x20person\x20romance\x20together\x20xoxo\x20couplekiss\x0ap\x09👨‍❤️‍💋‍👨\x09kiss\x20man\x20man\x09anniversary\x20babe\x20bae\x20couple\x20date\x20dating\x20heart\x20love\x20mwah\x20person\x20romance\x20together\x20xoxo\x20couplekiss\x0ap\x09👩‍❤️‍💋‍👩\x09kiss\x20woman\x20woman\x09anniversary\x20babe\x20bae\x20couple\x20date\x20dating\x20heart\x20love\x20mwah\x20person\x20romance\x20together\x20xoxo\x20couplekiss\x0ap\x09💑\x09couple\x20with\x20heart\x09anniversary\x20babe\x20bae\x20dating\x20kiss\x20love\x20person\x20relationship\x20romance\x20together\x20you\x0ap\x09👩‍❤️‍👨\x09couple\x20with\x20heart\x20woman\x20man\x09anniversary\x20babe\x20bae\x20dating\x20kiss\x20love\x20person\x20relationship\x20romance\x20together\x20you\x0ap\x09👨‍❤️‍👨\x09couple\x20with\x20heart\x20man\x20man\x09anniversary\x20babe\x20bae\x20dating\x20kiss\x20love\x20person\x20relationship\x20romance\x20together\x20you\x0ap\x09👩‍❤️‍👩\x09couple\x20with\x20heart\x20woman\x20woman\x09anniversary\x20babe\x20bae\x20dating\x20kiss\x20love\x20person\x20relationship\x20romance\x20together\x20you\x0ap\x09👨‍👩‍👦\x09family\x20man\x20woman\x20boy\x09child\x0ap\x09👨‍👩‍👧\x09family\x20man\x20woman\x20girl\x09child\x0ap\x09👨‍👩‍👧‍👦\x09family\x20man\x20woman\x20girl\x20boy\x09child\x0ap\x09👨‍👩‍👦‍👦\x09family\x20man\x20woman\x20boy\x20boy\x09child\x0ap\x09👨‍👩‍👧‍👧\x09family\x20man\x20woman\x20girl\x20girl\x09child\x0ap\x09👨‍👨‍👦\x09family\x20man\x20man\x20boy\x09child\x0ap\x09👨‍👨‍👧\x09family\x20man\x20man\x20girl\x09child\x0ap\x09👨‍👨‍👧‍👦\x09family\x20man\x20man\x20girl\x20boy\x09child\x0ap\x09👨‍👨‍👦‍👦\x09family\x20man\x20man\x20boy\x20boy\x09child\x0ap\x09👨‍👨‍👧‍👧\x09family\x20man\x20man\x20girl\x20girl\x09child\x0ap\x09👩‍👩‍👦\x09family\x20woman\x20woman\x20boy\x09child\x0ap\x09👩‍👩‍👧\x09family\x20woman\x20woman\x20girl\x09child\x0ap\x09👩‍👩‍👧‍👦\x09family\x20woman\x20woman\x20girl\x20boy\x09child\x0ap\x09👩‍👩‍👦‍👦\x09family\x20woman\x20woman\x20boy\x20boy\x09child\x0ap\x09👩‍👩‍👧‍👧\x09family\x20woman\x20woman\x20girl\x20girl\x09child\x0ap\x09👨‍👦\x09family\x20man\x20boy\x09child\x0ap\x09👨‍👦‍👦\x09family\x20man\x20boy\x20boy\x09child\x0ap\x09👨‍👧\x09family\x20man\x20girl\x09child\x0ap\x09👨‍👧‍👦\x09family\x20man\x20girl\x20boy\x09child\x0ap\x09👨‍👧‍👧\x09family\x20man\x20girl\x20girl\x09child\x0ap\x09👩‍👦\x09family\x20woman\x20boy\x09child\x0ap\x09👩‍👦‍👦\x09family\x20woman\x20boy\x20boy\x09child\x0ap\x09👩‍👧\x09family\x20woman\x20girl\x09child\x0ap\x09👩‍👧‍👦\x09family\x20woman\x20girl\x20boy\x09child\x0ap\x09👩‍👧‍👧\x09family\x20woman\x20girl\x20girl\x09child\x0ap\x09🗣️\x09speaking\x20head\x09face\x20silhouette\x20speak\x0ap\x09👤\x09bust\x20in\x20silhouette\x09mysterious\x20shadow\x0ap\x09👥\x09busts\x20in\x20silhouette\x09bff\x20bust\x20everyone\x20friend\x20friends\x20people\x0ap\x09🫂\x09people\x20hugging\x09comfort\x20embrace\x20farewell\x20friendship\x20goodbye\x20hello\x20hug\x20love\x20thanks\x0ap\x09👪️\x09family\x09child\x0ap\x09🧑‍🧑‍🧒\x09family\x20adult\x20adult\x20child\x09\x0ap\x09🧑‍🧑‍🧒‍🧒\x09family\x20adult\x20adult\x20child\x20child\x09\x0ap\x09🧑‍🧒\x09family\x20adult\x20child\x09\x0ap\x09🧑‍🧒‍🧒\x09family\x20adult\x20child\x20child\x09\x0ap\x09👣\x09footprints\x09barefoot\x20clothing\x20footprint\x20omw\x20print\x20walk\x0an\x09🐵\x09monkey\x20face\x09animal\x20banana\x0an\x09🐒\x09monkey\x09animal\x20banana\x0an\x09🦍\x09gorilla\x09animal\x0an\x09🦧\x09orangutan\x09animal\x20ape\x20monkey\x0an\x09🐶\x09dog\x20face\x09adorbs\x20animal\x20pet\x20puppies\x20puppy\x0an\x09🐕️\x09dog\x09animal\x20animals\x20dogs\x20pet\x20dog2\x0an\x09🦮\x09guide\x20dog\x09accessibility\x20animal\x20blind\x0an\x09🐕‍🦺\x09service\x20dog\x09accessibility\x20animal\x20assistance\x0an\x09🐩\x09poodle\x09animal\x20dog\x20fluffy\x0an\x09🐺\x09wolf\x09animal\x20face\x0an\x09🦊\x09fox\x09animal\x20face\x0an\x09🦝\x09raccoon\x09animal\x20curious\x20sly\x0an\x09🐱\x09cat\x20face\x09animal\x20kitten\x20kitty\x20pet\x0an\x09🐈️\x09cat\x09animal\x20animals\x20cats\x20kitten\x20pet\x20cat2\x0an\x09🐈‍⬛\x09black\x20cat\x09animal\x20feline\x20halloween\x20meow\x20unlucky\x0an\x09🦁\x09lion\x09alpha\x20animal\x20face\x20leo\x20mane\x20order\x20rawr\x20roar\x20safari\x20strong\x20zodiac\x0an\x09🐯\x09tiger\x20face\x09animal\x20big\x20cat\x20predator\x0an\x09🐅\x09tiger\x09animal\x20big\x20cat\x20predator\x20zoo\x20tiger2\x0an\x09🐆\x09leopard\x09animal\x20big\x20cat\x20predator\x20zoo\x0an\x09🐴\x09horse\x20face\x09animal\x20dressage\x20equine\x20farm\x20horses\x0an\x09🫎\x09moose\x09alces\x20animal\x20antlers\x20elk\x20mammal\x0an\x09🫏\x09donkey\x09animal\x20ass\x20burro\x20hinny\x20mammal\x20mule\x20stubborn\x0an\x09🐎\x09horse\x09animal\x20equestrian\x20farm\x20racehorse\x20racing\x0an\x09🦄\x09unicorn\x09face\x0an\x09🦓\x09zebra\x09animal\x20stripe\x0an\x09🦌\x09deer\x09animal\x0an\x09🦬\x09bison\x09animal\x20buffalo\x20herd\x20wisent\x0an\x09🐮\x09cow\x20face\x09animal\x20farm\x20milk\x20moo\x0an\x09🐂\x09ox\x09animal\x20animals\x20bull\x20farm\x20taurus\x20zodiac\x0an\x09🐃\x09water\x20buffalo\x09animal\x20zoo\x0an\x09🐄\x09cow\x09animal\x20animals\x20farm\x20milk\x20moo\x20cow2\x0an\x09🐷\x09pig\x20face\x09animal\x20bacon\x20farm\x20pork\x0an\x09🐖\x09pig\x09animal\x20bacon\x20farm\x20pork\x20sow\x20pig2\x0an\x09🐗\x09boar\x09animal\x20pig\x0an\x09🐽\x09pig\x20nose\x09animal\x20face\x20farm\x20smell\x20snout\x0an\x09🐏\x09ram\x09animal\x20aries\x20horns\x20male\x20sheep\x20zodiac\x20zoo\x0an\x09🐑\x09ewe\x09animal\x20baa\x20farm\x20female\x20fluffy\x20lamb\x20sheep\x20wool\x0an\x09🐐\x09goat\x09animal\x20capricorn\x20farm\x20milk\x20zodiac\x0an\x09🐪\x09camel\x09animal\x20desert\x20dromedary\x20hump\x20one\x0an\x09🐫\x09two\x20hump\x20camel\x09animal\x20bactrian\x20desert\x0an\x09🦙\x09llama\x09alpaca\x20animal\x20guanaco\x20vicu\x20a\x20wool\x0an\x09🦒\x09giraffe\x09animal\x20spots\x0an\x09🐘\x09elephant\x09animal\x0an\x09🦣\x09mammoth\x09animal\x20extinction\x20large\x20tusk\x20wooly\x0an\x09🦏\x09rhinoceros\x09animal\x0an\x09🦛\x09hippopotamus\x09animal\x20hippo\x0an\x09🐭\x09mouse\x20face\x09animal\x0an\x09🐁\x09mouse\x09animal\x20animals\x20mouse2\x0an\x09🐀\x09rat\x09animal\x0an\x09🐹\x09hamster\x09animal\x20face\x20pet\x0an\x09🐰\x09rabbit\x20face\x09animal\x20bunny\x20pet\x0an\x09🐇\x09rabbit\x09animal\x20bunny\x20pet\x20rabbit2\x0an\x09🐿️\x09chipmunk\x09animal\x20squirrel\x0an\x09🦫\x09beaver\x09animal\x20dam\x20teeth\x0an\x09🦔\x09hedgehog\x09animal\x20spiny\x0an\x09🦇\x09bat\x09animal\x20vampire\x0an\x09🐻\x09bear\x09animal\x20face\x20grizzly\x20growl\x20honey\x0an\x09🐻‍❄️\x09polar\x20bear\x09animal\x20arctic\x20white\x0an\x09🐨\x09koala\x09animal\x20australia\x20bear\x20down\x20face\x20marsupial\x20under\x0an\x09🐼\x09panda\x09animal\x20bamboo\x20face\x0an\x09🦥\x09sloth\x09lazy\x20slow\x0an\x09🦦\x09otter\x09animal\x20fishing\x20playful\x0an\x09🦨\x09skunk\x09animal\x20stink\x0an\x09🦘\x09kangaroo\x09animal\x20joey\x20jump\x20marsupial\x0an\x09🦡\x09badger\x09animal\x20honey\x20pester\x0an\x09🐾\x09paw\x20prints\x09feet\x20paws\x20print\x0an\x09🦃\x09turkey\x09bird\x20gobble\x20thanksgiving\x0an\x09🐔\x09chicken\x09animal\x20bird\x20ornithology\x0an\x09🐓\x09rooster\x09animal\x20bird\x20ornithology\x0an\x09🐣\x09hatching\x20chick\x09animal\x20baby\x20bird\x20egg\x0an\x09🐤\x09baby\x20chick\x09animal\x20bird\x20ornithology\x0an\x09🐥\x09front\x20facing\x20baby\x20chick\x09animal\x20bird\x20newborn\x20ornithology\x20hatched\x0an\x09🐦️\x09bird\x09animal\x20ornithology\x0an\x09🐧\x09penguin\x09animal\x20antarctica\x20bird\x20ornithology\x0an\x09🕊️\x09dove\x09bird\x20fly\x20ornithology\x20peace\x0an\x09🦅\x09eagle\x09animal\x20bird\x20ornithology\x0an\x09🦆\x09duck\x09animal\x20bird\x20ornithology\x0an\x09🦢\x09swan\x09animal\x20bird\x20cygnet\x20duckling\x20ornithology\x20ugly\x0an\x09🦉\x09owl\x09animal\x20bird\x20ornithology\x20wise\x0an\x09🦤\x09dodo\x09animal\x20bird\x20extinction\x20large\x20ornithology\x0an\x09🪶\x09feather\x09bird\x20flight\x20light\x20plumage\x0an\x09🦩\x09flamingo\x09animal\x20bird\x20flamboyant\x20ornithology\x20tropical\x0an\x09🦚\x09peacock\x09animal\x20bird\x20colorful\x20ornithology\x20ostentatious\x20peahen\x20pretty\x20proud\x0an\x09🦜\x09parrot\x09animal\x20bird\x20ornithology\x20pirate\x20talk\x0an\x09🪽\x09wing\x09angelic\x20ascend\x20aviation\x20bird\x20fly\x20flying\x20heavenly\x20mythology\x20soar\x0an\x09🐦‍⬛\x09black\x20bird\x09animal\x20beak\x20caw\x20corvid\x20crow\x20ornithology\x20raven\x20rook\x0an\x09🪿\x09goose\x09animal\x20bird\x20duck\x20flock\x20fowl\x20gaggle\x20gander\x20geese\x20honk\x20ornithology\x20silly\x0an\x09🐦‍🔥\x09phoenix\x09ascend\x20ascension\x20emerge\x20fantasy\x20firebird\x20glory\x20immortal\x20rebirth\x20reincarnation\x20reinvent\x20renewal\x20revival\x20revive\x20rise\x20transform\x0an\x09🐸\x09frog\x09animal\x20face\x0an\x09🐊\x09crocodile\x09animal\x20zoo\x0an\x09🐢\x09turtle\x09animal\x20terrapin\x20tortoise\x0an\x09🦎\x09lizard\x09animal\x20reptile\x0an\x09🐍\x09snake\x09animal\x20bearer\x20ophiuchus\x20serpent\x20zodiac\x0an\x09🐲\x09dragon\x20face\x09animal\x20fairy\x20fairytale\x20tale\x0an\x09🐉\x09dragon\x09animal\x20fairy\x20fairytale\x20knights\x20tale\x0an\x09🦕\x09sauropod\x09brachiosaurus\x20brontosaurus\x20dinosaur\x20diplodocus\x0an\x09🦖\x09t\x20rex\x09dinosaur\x20tyrannosaurus\x0an\x09🐳\x09spouting\x20whale\x09animal\x20beach\x20face\x20ocean\x0an\x09🐋\x09whale\x09animal\x20beach\x20ocean\x20whale2\x0an\x09🐬\x09dolphin\x09animal\x20beach\x20flipper\x20ocean\x0an\x09🦭\x09seal\x09animal\x20lion\x20ocean\x20sea\x0an\x09🐟️\x09fish\x09animal\x20dinner\x20fishes\x20fishing\x20pisces\x20zodiac\x0an\x09🐠\x09tropical\x20fish\x09animal\x20fishes\x0an\x09🐡\x09blowfish\x09animal\x20fish\x0an\x09🦈\x09shark\x09animal\x20fish\x0an\x09🐙\x09octopus\x09animal\x20creature\x20ocean\x0an\x09🐚\x09spiral\x20shell\x09animal\x20beach\x20conch\x20sea\x0an\x09🪸\x09coral\x09change\x20climate\x20ocean\x20reef\x20sea\x0an\x09🪼\x09jellyfish\x09animal\x20aquarium\x20burn\x20invertebrate\x20jelly\x20life\x20marine\x20ocean\x20ouch\x20plankton\x20sea\x20sting\x20stinger\x20tentacles\x0an\x09🦀\x09crab\x09cancer\x20zodiac\x0an\x09🦞\x09lobster\x09animal\x20bisque\x20claws\x20seafood\x0an\x09🦐\x09shrimp\x09food\x20shellfish\x20small\x0an\x09🦑\x09squid\x09animal\x20food\x20mollusk\x0an\x09🦪\x09oyster\x09diving\x20pearl\x0an\x09🐌\x09snail\x09animal\x20escargot\x20garden\x20nature\x20slug\x0an\x09🦋\x09butterfly\x09insect\x20pretty\x0an\x09🐛\x09bug\x09animal\x20garden\x20insect\x0an\x09🐜\x09ant\x09animal\x20garden\x20insect\x0an\x09🐝\x09honeybee\x09animal\x20bee\x20bumblebee\x20honey\x20insect\x20nature\x20spring\x0an\x09🪲\x09beetle\x09animal\x20bug\x20insect\x0an\x09🐞\x09lady\x20beetle\x09animal\x20garden\x20insect\x20ladybird\x20ladybug\x20nature\x0an\x09🦗\x09cricket\x09animal\x20bug\x20grasshopper\x20insect\x20orthoptera\x0an\x09🪳\x09cockroach\x09animal\x20insect\x20pest\x20roach\x0an\x09🕷️\x09spider\x09animal\x20insect\x0an\x09🕸️\x09spider\x20web\x09\x0an\x09🦂\x09scorpion\x09scorpio\x20scorpius\x20zodiac\x0an\x09🦟\x09mosquito\x09bite\x20disease\x20fever\x20insect\x20malaria\x20pest\x20virus\x0an\x09🪰\x09fly\x09animal\x20disease\x20insect\x20maggot\x20pest\x20rotting\x0an\x09🪱\x09worm\x09animal\x20annelid\x20earthworm\x20parasite\x0an\x09🦠\x09microbe\x09amoeba\x20bacteria\x20science\x20virus\x0an\x09💐\x09bouquet\x09anniversary\x20birthday\x20date\x20flower\x20love\x20plant\x20romance\x0an\x09🌸\x09cherry\x20blossom\x09flower\x20plant\x20spring\x20springtime\x0an\x09💮\x09white\x20flower\x09\x0an\x09🪷\x09lotus\x09beauty\x20buddhism\x20calm\x20flower\x20hinduism\x20peace\x20purity\x20serenity\x0an\x09🏵️\x09rosette\x09plant\x0an\x09🌹\x09rose\x09beauty\x20elegant\x20flower\x20love\x20plant\x20red\x20valentine\x0an\x09🥀\x09wilted\x20flower\x09dying\x0an\x09🌺\x09hibiscus\x09flower\x20plant\x0an\x09🌻\x09sunflower\x09flower\x20outdoors\x20plant\x20sun\x0an\x09🌼\x09blossom\x09buttercup\x20dandelion\x20flower\x20plant\x0an\x09🌷\x09tulip\x09blossom\x20flower\x20growth\x20plant\x0an\x09🪻\x09hyacinth\x09bloom\x20bluebonnet\x20flower\x20indigo\x20lavender\x20lilac\x20lupine\x20plant\x20purple\x20shrub\x20snapdragon\x20spring\x20violet\x0an\x09🌱\x09seedling\x09plant\x20sapling\x20sprout\x20young\x0an\x09🪴\x09potted\x20plant\x09decor\x20grow\x20house\x20nurturing\x20pot\x0an\x09🌲\x09evergreen\x20tree\x09christmas\x20forest\x20pine\x0an\x09🌳\x09deciduous\x20tree\x09forest\x20green\x20habitat\x20shedding\x0an\x09🌴\x09palm\x20tree\x09beach\x20plant\x20tropical\x0an\x09🌵\x09cactus\x09desert\x20drought\x20nature\x20plant\x0an\x09🌾\x09sheaf\x20of\x20rice\x09ear\x20grain\x20grains\x20plant\x0an\x09🌿\x09herb\x09leaf\x20plant\x0an\x09☘️\x09shamrock\x09irish\x20plant\x0an\x09🍀\x09four\x20leaf\x20clover\x094\x20irish\x20lucky\x20plant\x0an\x09🍁\x09maple\x20leaf\x09falling\x0an\x09🍂\x09fallen\x20leaf\x09autumn\x20fall\x20falling\x0an\x09🍃\x09leaf\x20fluttering\x20in\x20wind\x09blow\x20flutter\x20leaves\x0an\x09🪹\x09empty\x20nest\x09branch\x20home\x20nesting\x0an\x09🪺\x09nest\x20with\x20eggs\x09bird\x20branch\x20egg\x20nesting\x0an\x09🍄\x09mushroom\x09fungus\x20toadstool\x0ad\x09🍇\x09grapes\x09dionysus\x20fruit\x20grape\x0ad\x09🍈\x09melon\x09cantaloupe\x20fruit\x0ad\x09🍉\x09watermelon\x09fruit\x0ad\x09🍊\x09tangerine\x09c\x20citrus\x20fruit\x20nectarine\x20orange\x20vitamin\x20mandarin\x0ad\x09🍋\x09lemon\x09citrus\x20fruit\x20sour\x0ad\x09🍋‍🟩\x09lime\x09acidity\x20citrus\x20cocktail\x20fruit\x20garnish\x20key\x20margarita\x20mojito\x20refreshing\x20salsa\x20sour\x20tangy\x20tequila\x20tropical\x20zest\x0ad\x09🍌\x09banana\x09fruit\x20potassium\x0ad\x09🍍\x09pineapple\x09colada\x20fruit\x20pina\x20tropical\x0ad\x09🥭\x09mango\x09food\x20fruit\x20tropical\x0ad\x09🍎\x09red\x20apple\x09diet\x20food\x20fruit\x20health\x20ripe\x0ad\x09🍏\x09green\x20apple\x09fruit\x0ad\x09🍐\x09pear\x09fruit\x0ad\x09🍑\x09peach\x09fruit\x0ad\x09🍒\x09cherries\x09berries\x20cherry\x20fruit\x20red\x0ad\x09🍓\x09strawberry\x09berry\x20fruit\x0ad\x09🫐\x09blueberries\x09berries\x20berry\x20bilberry\x20blue\x20blueberry\x20food\x20fruit\x0ad\x09🥝\x09kiwi\x20fruit\x09food\x0ad\x09🍅\x09tomato\x09food\x20fruit\x20vegetable\x0ad\x09🫒\x09olive\x09food\x0ad\x09🥥\x09coconut\x09colada\x20palm\x20pi\x20a\x0ad\x09🥑\x09avocado\x09food\x20fruit\x0ad\x09🍆\x09eggplant\x09aubergine\x20vegetable\x0ad\x09🥔\x09potato\x09food\x20vegetable\x0ad\x09🥕\x09carrot\x09food\x20vegetable\x0ad\x09🌽\x09ear\x20of\x20corn\x09crops\x20farm\x20maize\x20maze\x0ad\x09🌶️\x09hot\x20pepper\x09\x0ad\x09🫑\x09bell\x20pepper\x09capsicum\x20food\x20vegetable\x0ad\x09🥒\x09cucumber\x09food\x20pickle\x20vegetable\x0ad\x09🥬\x09leafy\x20green\x09bok\x20burgers\x20cabbage\x20choy\x20kale\x20lettuce\x20salad\x0ad\x09🥦\x09broccoli\x09cabbage\x20wild\x0ad\x09🧄\x09garlic\x09flavoring\x0ad\x09🧅\x09onion\x09flavoring\x0ad\x09🥜\x09peanuts\x09food\x20nut\x20peanut\x20vegetable\x0ad\x09🫘\x09beans\x09food\x20kidney\x20legume\x20small\x0ad\x09🌰\x09chestnut\x09almond\x20plant\x0ad\x09🫚\x09ginger\x20root\x09beer\x20health\x20herb\x20natural\x20spice\x0ad\x09🫛\x09pea\x20pod\x09beans\x20beanstalk\x20edamame\x20legume\x20soybean\x20vegetable\x20veggie\x0ad\x09🍄‍🟫\x09brown\x20mushroom\x09food\x20fungi\x20fungus\x20nature\x20pizza\x20portobello\x20shiitake\x20shroom\x20spore\x20sprout\x20toppings\x20truffle\x20vegetable\x20vegetarian\x20veggie\x0ad\x09🍞\x09bread\x09carbs\x20food\x20grain\x20loaf\x20restaurant\x20toast\x20wheat\x0ad\x09🥐\x09croissant\x09bread\x20breakfast\x20crescent\x20food\x20french\x20roll\x0ad\x09🥖\x09baguette\x20bread\x09food\x20french\x0ad\x09🫓\x09flatbread\x09arepa\x20bread\x20food\x20gordita\x20lavash\x20naan\x20pita\x0ad\x09🥨\x09pretzel\x09convoluted\x20twisted\x0ad\x09🥯\x09bagel\x09bakery\x20bread\x20breakfast\x20schmear\x0ad\x09🥞\x09pancakes\x09breakfast\x20cr\x20pe\x20food\x20hotcake\x20pancake\x0ad\x09🧇\x09waffle\x09breakfast\x20indecisive\x20iron\x0ad\x09🧀\x09cheese\x20wedge\x09\x0ad\x09🍖\x09meat\x20on\x20bone\x09\x0ad\x09🍗\x09poultry\x20leg\x09bone\x20chicken\x20drumstick\x20hungry\x20turkey\x0ad\x09🥩\x09cut\x20of\x20meat\x09chop\x20lambchop\x20porkchop\x20red\x20steak\x0ad\x09🥓\x09bacon\x09breakfast\x20food\x20meat\x0ad\x09🍔\x09hamburger\x09burger\x20eat\x20fast\x20food\x20hungry\x0ad\x09🍟\x09french\x20fries\x09fast\x20food\x0ad\x09🍕\x09pizza\x09cheese\x20food\x20hungry\x20pepperoni\x20slice\x0ad\x09🌭\x09hot\x20dog\x09frankfurter\x20hotdog\x20sausage\x0ad\x09🥪\x09sandwich\x09bread\x0ad\x09🌮\x09taco\x09mexican\x0ad\x09🌯\x09burrito\x09mexican\x20wrap\x0ad\x09🫔\x09tamale\x09food\x20mexican\x20pamonha\x20wrapped\x0ad\x09🥙\x09stuffed\x20flatbread\x09falafel\x20food\x20gyro\x20kebab\x0ad\x09🧆\x09falafel\x09chickpea\x20meatball\x0ad\x09🥚\x09egg\x09breakfast\x20food\x0ad\x09🍳\x09cooking\x09breakfast\x20easy\x20egg\x20fry\x20frying\x20over\x20pan\x20restaurant\x20side\x20sunny\x20up\x20fried\x0ad\x09🥘\x09shallow\x20pan\x20of\x20food\x09casserole\x20paella\x0ad\x09🍲\x09pot\x20of\x20food\x09soup\x20stew\x0ad\x09🫕\x09fondue\x09cheese\x20chocolate\x20food\x20melted\x20pot\x20ski\x0ad\x09🥣\x09bowl\x20with\x20spoon\x09breakfast\x20cereal\x20congee\x20oatmeal\x20porridge\x0ad\x09🥗\x09green\x20salad\x09food\x0ad\x09🍿\x09popcorn\x09corn\x20movie\x20pop\x0ad\x09🧈\x09butter\x09dairy\x0ad\x09🧂\x09salt\x09condiment\x20flavor\x20mad\x20salty\x20shaker\x20taste\x20upset\x0ad\x09🥫\x09canned\x20food\x09can\x0ad\x09🍱\x09bento\x20box\x09food\x0ad\x09🍘\x09rice\x20cracker\x09food\x0ad\x09🍙\x09rice\x20ball\x09food\x20japanese\x0ad\x09🍚\x09cooked\x20rice\x09food\x0ad\x09🍛\x09curry\x20rice\x09food\x0ad\x09🍜\x09steaming\x20bowl\x09chopsticks\x20food\x20noodle\x20pho\x20ramen\x20soup\x0ad\x09🍝\x09spaghetti\x09food\x20meatballs\x20pasta\x20restaurant\x0ad\x09🍠\x09roasted\x20sweet\x20potato\x09food\x0ad\x09🍢\x09oden\x09food\x20kebab\x20restaurant\x20seafood\x20skewer\x20stick\x0ad\x09🍣\x09sushi\x09food\x0ad\x09🍤\x09fried\x20shrimp\x09prawn\x20tempura\x0ad\x09🍥\x09fish\x20cake\x20with\x20swirl\x09food\x20pastry\x20restaurant\x0ad\x09🥮\x09moon\x20cake\x09autumn\x20festival\x20yu\x20b\x20ng\x0ad\x09🍡\x09dango\x09dessert\x20japanese\x20skewer\x20stick\x20sweet\x0ad\x09🥟\x09dumpling\x09empanada\x20gy\x20za\x20jiaozi\x20pierogi\x20potsticker\x0ad\x09🥠\x09fortune\x20cookie\x09prophecy\x0ad\x09🥡\x09takeout\x20box\x09chopsticks\x20delivery\x20food\x20oyster\x20pail\x0ad\x09🍦\x09soft\x20ice\x20cream\x09dessert\x20food\x20icecream\x20restaurant\x20serve\x20sweet\x0ad\x09🍧\x09shaved\x20ice\x09dessert\x20restaurant\x20sweet\x0ad\x09🍨\x09ice\x20cream\x09dessert\x20food\x20restaurant\x20sweet\x0ad\x09🍩\x09doughnut\x09breakfast\x20dessert\x20donut\x20food\x20sweet\x0ad\x09🍪\x09cookie\x09chip\x20chocolate\x20dessert\x20sweet\x0ad\x09🎂\x09birthday\x20cake\x09bday\x20celebration\x20dessert\x20happy\x20pastry\x20sweet\x0ad\x09🍰\x09shortcake\x09cake\x20dessert\x20pastry\x20slice\x20sweet\x0ad\x09🧁\x09cupcake\x09bakery\x20dessert\x20sprinkles\x20sugar\x20sweet\x20treat\x0ad\x09🥧\x09pie\x09apple\x20filling\x20fruit\x20meat\x20pastry\x20pumpkin\x20slice\x0ad\x09🍫\x09chocolate\x20bar\x09candy\x20dessert\x20halloween\x20sweet\x20tooth\x0ad\x09🍬\x09candy\x09cavities\x20dessert\x20halloween\x20restaurant\x20sweet\x20tooth\x20wrapper\x0ad\x09🍭\x09lollipop\x09candy\x20dessert\x20food\x20restaurant\x20sweet\x0ad\x09🍮\x09custard\x09dessert\x20pudding\x20sweet\x0ad\x09🍯\x09honey\x20pot\x09barrel\x20bear\x20food\x20honeypot\x20jar\x20sweet\x0ad\x09🍼\x09baby\x20bottle\x09babies\x20birth\x20born\x20drink\x20infant\x20milk\x20newborn\x0ad\x09🥛\x09glass\x20of\x20milk\x09drink\x0ad\x09☕️\x09hot\x20beverage\x09cafe\x20caffeine\x20chai\x20coffee\x20drink\x20morning\x20steaming\x20tea\x0ad\x09🫖\x09teapot\x09brew\x20drink\x20food\x20pot\x20tea\x0ad\x09🍵\x09teacup\x20without\x20handle\x09beverage\x20cup\x20drink\x20oolong\x20tea\x0ad\x09🍶\x09sake\x09bar\x20beverage\x20bottle\x20cup\x20drink\x20restaurant\x0ad\x09🍾\x09bottle\x20with\x20popping\x20cork\x09bar\x20drink\x20champagne\x0ad\x09🍷\x09wine\x20glass\x09alcohol\x20bar\x20beverage\x20booze\x20club\x20drink\x20drinking\x20drinks\x20restaurant\x0ad\x09🍸️\x09cocktail\x20glass\x09alcohol\x20bar\x20booze\x20club\x20drink\x20drinking\x20drinks\x20mad\x20martini\x20men\x0ad\x09🍹\x09tropical\x20drink\x09alcohol\x20bar\x20booze\x20club\x20cocktail\x20drinking\x20drinks\x20drunk\x20mai\x20party\x20tai\x20tropics\x0ad\x09🍺\x09beer\x20mug\x09alcohol\x20ale\x20bar\x20booze\x20drink\x20drinking\x20drinks\x20octoberfest\x20oktoberfest\x20pint\x20stein\x20summer\x0ad\x09🍻\x09clinking\x20beer\x20mugs\x09alcohol\x20bar\x20booze\x20bottoms\x20cheers\x20clink\x20drinking\x20drinks\x20beers\x0ad\x09🥂\x09clinking\x20glasses\x09celebrate\x20clink\x20drink\x20glass\x0ad\x09🥃\x09tumbler\x20glass\x09liquor\x20scotch\x20shot\x20whiskey\x20whisky\x0ad\x09🫗\x09pouring\x20liquid\x09accident\x20drink\x20empty\x20glass\x20oops\x20pour\x20spill\x20water\x0ad\x09🥤\x09cup\x20with\x20straw\x09drink\x20juice\x20malt\x20soda\x20soft\x20water\x0ad\x09🧋\x09bubble\x20tea\x09boba\x20food\x20milk\x20pearl\x0ad\x09🧃\x09beverage\x20box\x09juice\x20straw\x20sweet\x0ad\x09🧉\x09mate\x09drink\x0ad\x09🧊\x09ice\x09cold\x20cube\x20iceberg\x0ad\x09🥢\x09chopsticks\x09hashi\x20jeotgarak\x20kuaizi\x0ad\x09🍽️\x09fork\x20and\x20knife\x20with\x20plate\x09cooking\x20dinner\x20eat\x20cutlery\x0ad\x09🍴\x09fork\x20and\x20knife\x09breakfast\x20breaky\x20cooking\x20cutlery\x20delicious\x20dinner\x20eat\x20feed\x20food\x20hungry\x20lunch\x20restaurant\x20yum\x20yummy\x0ad\x09🥄\x09spoon\x09eat\x20tableware\x0ad\x09🔪\x09kitchen\x20knife\x09chef\x20cooking\x20hocho\x20tool\x20weapon\x0ad\x09🫙\x09jar\x09condiment\x20container\x20empty\x20nothing\x20sauce\x20store\x0ad\x09🏺\x09amphora\x09aquarius\x20cooking\x20drink\x20jug\x20tool\x20weapon\x20zodiac\x0ao\x09🌍️\x09globe\x20showing\x20europe\x20africa\x09earth\x20world\x0ao\x09🌎️\x09globe\x20showing\x20americas\x09earth\x20world\x0ao\x09🌏️\x09globe\x20showing\x20asia\x20australia\x09earth\x20world\x0ao\x09🌐\x09globe\x20with\x20meridians\x09earth\x20internet\x20web\x20world\x20worldwide\x0ao\x09🗺️\x09world\x20map\x09\x0ao\x09🗾\x09map\x20of\x20japan\x09\x0ao\x09🧭\x09compass\x09direction\x20magnetic\x20navigation\x20orienteering\x0ao\x09🏔️\x09snow\x20capped\x20mountain\x09cold\x0ao\x09⛰️\x09mountain\x09\x0ao\x09🌋\x09volcano\x09eruption\x20mountain\x20nature\x0ao\x09🗻\x09mount\x20fuji\x09mountain\x20nature\x0ao\x09🏕️\x09camping\x09\x0ao\x09🏖️\x09beach\x20with\x20umbrella\x09\x0ao\x09🏜️\x09desert\x09\x0ao\x09🏝️\x09desert\x20island\x09\x0ao\x09🏞️\x09national\x20park\x09\x0ao\x09🏟️\x09stadium\x09\x0ao\x09🏛️\x09classical\x20building\x09\x0ao\x09🏗️\x09building\x20construction\x09crane\x0ao\x09🧱\x09brick\x09bricks\x20clay\x20mortar\x20wall\x0ao\x09🪨\x09rock\x09boulder\x20heavy\x20solid\x20stone\x20tough\x0ao\x09🪵\x09wood\x09log\x20lumber\x20timber\x0ao\x09🛖\x09hut\x09home\x20house\x20roundhouse\x20shelter\x20yurt\x0ao\x09🏘️\x09houses\x09house\x0ao\x09🏚️\x09derelict\x20house\x09home\x0ao\x09🏠️\x09house\x09building\x20country\x20heart\x20home\x20ranch\x20settle\x20simple\x20suburban\x20suburbia\x20where\x0ao\x09🏡\x09house\x20with\x20garden\x09building\x20country\x20heart\x20home\x20ranch\x20settle\x20simple\x20suburban\x20suburbia\x20where\x0ao\x09🏢\x09office\x20building\x09city\x20cubical\x20job\x0ao\x09🏣\x09japanese\x20post\x20office\x09building\x0ao\x09🏤\x09post\x20office\x09building\x20european\x0ao\x09🏥\x09hospital\x09building\x20doctor\x20medicine\x0ao\x09🏦\x09bank\x09building\x0ao\x09🏨\x09hotel\x09building\x0ao\x09🏩\x09love\x20hotel\x09building\x0ao\x09🏪\x09convenience\x20store\x0924\x20building\x20hours\x0ao\x09🏫\x09school\x09building\x0ao\x09🏬\x09department\x20store\x09building\x0ao\x09🏭️\x09factory\x09building\x0ao\x09🏯\x09japanese\x20castle\x09building\x0ao\x09🏰\x09castle\x09building\x20european\x0ao\x09💒\x09wedding\x09chapel\x20hitched\x20nuptials\x20romance\x0ao\x09🗼\x09tokyo\x20tower\x09\x0ao\x09🗽\x09statue\x20of\x20liberty\x09new\x20ny\x20nyc\x20york\x0ao\x09⛪️\x09church\x09bless\x20chapel\x20christian\x20cross\x20religion\x0ao\x09🕌\x09mosque\x09islam\x20masjid\x20muslim\x20religion\x0ao\x09🛕\x09hindu\x20temple\x09\x0ao\x09🕍\x09synagogue\x09jew\x20jewish\x20judaism\x20religion\x20temple\x0ao\x09⛩️\x09shinto\x20shrine\x09religion\x0ao\x09🕋\x09kaaba\x09hajj\x20islam\x20muslim\x20religion\x20umrah\x0ao\x09⛲️\x09fountain\x09\x0ao\x09⛺️\x09tent\x09camping\x0ao\x09🌁\x09foggy\x09fog\x0ao\x09🌃\x09night\x20with\x20stars\x09star\x0ao\x09🏙️\x09cityscape\x09city\x0ao\x09🌄\x09sunrise\x20over\x20mountains\x09morning\x20sun\x0ao\x09🌅\x09sunrise\x09morning\x20nature\x20sun\x0ao\x09🌆\x09cityscape\x20at\x20dusk\x09building\x20city\x20evening\x20landscape\x20sun\x20sunset\x0ao\x09🌇\x09sunset\x09building\x20dusk\x20sun\x20city\x20sunrise\x0ao\x09🌉\x09bridge\x20at\x20night\x09\x0ao\x09♨️\x09hot\x20springs\x09hotsprings\x20steaming\x0ao\x09🎠\x09carousel\x20horse\x09entertainment\x0ao\x09🛝\x09playground\x20slide\x09amusement\x20park\x20play\x20playing\x20sliding\x20theme\x0ao\x09🎡\x09ferris\x20wheel\x09amusement\x20park\x20theme\x0ao\x09🎢\x09roller\x20coaster\x09amusement\x20park\x20theme\x0ao\x09💈\x09barber\x20pole\x09cut\x20fresh\x20haircut\x20shave\x0ao\x09🎪\x09circus\x20tent\x09\x0ao\x09🚂\x09locomotive\x09caboose\x20engine\x20railway\x20steam\x20train\x20trains\x20travel\x0ao\x09🚃\x09railway\x20car\x09electric\x20train\x20tram\x20travel\x20trolleybus\x0ao\x09🚄\x09high\x20speed\x20train\x09railway\x20shinkansen\x20bullettrain\x20side\x0ao\x09🚅\x09bullet\x20train\x09high\x20speed\x20nose\x20railway\x20shinkansen\x20travel\x20bullettrain\x20front\x0ao\x09🚆\x09train\x09arrived\x20choo\x20railway\x20train2\x0ao\x09🚇️\x09metro\x09subway\x20travel\x0ao\x09🚈\x09light\x20rail\x09arrived\x20monorail\x20railway\x0ao\x09🚉\x09station\x09railway\x20train\x0ao\x09🚊\x09tram\x09trolleybus\x0ao\x09🚝\x09monorail\x09vehicle\x0ao\x09🚞\x09mountain\x20railway\x09car\x20trip\x0ao\x09🚋\x09tram\x20car\x09bus\x20trolley\x20trolleybus\x20train\x0ao\x09🚌\x09bus\x09school\x20vehicle\x0ao\x09🚍️\x09oncoming\x20bus\x09cars\x0ao\x09🚎\x09trolleybus\x09bus\x20tram\x20trolley\x0ao\x09🚐\x09minibus\x09bus\x20drive\x20van\x20vehicle\x0ao\x09🚑️\x09ambulance\x09emergency\x20vehicle\x0ao\x09🚒\x09fire\x20engine\x09truck\x0ao\x09🚓\x09police\x20car\x095\x200\x20cops\x20patrol\x0ao\x09🚔️\x09oncoming\x20police\x20car\x09\x0ao\x09🚕\x09taxi\x09cab\x20cabbie\x20car\x20drive\x20vehicle\x20yellow\x0ao\x09🚖\x09oncoming\x20taxi\x09cab\x20cabbie\x20cars\x20drove\x20hail\x20yellow\x0ao\x09🚗\x09automobile\x09car\x20driving\x20vehicle\x20red\x0ao\x09🚘️\x09oncoming\x20automobile\x09car\x20cars\x20drove\x20vehicle\x0ao\x09🚙\x09sport\x20utility\x20vehicle\x09car\x20drive\x20recreational\x20sportutility\x20blue\x0ao\x09🛻\x09pickup\x20truck\x09automobile\x20car\x20flatbed\x20pick\x20up\x20transportation\x0ao\x09🚚\x09delivery\x20truck\x09car\x20drive\x20vehicle\x0ao\x09🚛\x09articulated\x20lorry\x09car\x20drive\x20move\x20semi\x20truck\x20vehicle\x0ao\x09🚜\x09tractor\x09vehicle\x0ao\x09🏎️\x09racing\x20car\x09zoom\x0ao\x09🏍️\x09motorcycle\x09racing\x0ao\x09🛵\x09motor\x20scooter\x09\x0ao\x09🦽\x09manual\x20wheelchair\x09accessibility\x0ao\x09🦼\x09motorized\x20wheelchair\x09accessibility\x0ao\x09🛺\x09auto\x20rickshaw\x09tuk\x0ao\x09🚲️\x09bicycle\x09bike\x20class\x20cycle\x20cycling\x20cyclist\x20gang\x20ride\x20spin\x20spinning\x0ao\x09🛴\x09kick\x20scooter\x09\x0ao\x09🛹\x09skateboard\x09board\x20skate\x20skater\x20wheels\x0ao\x09🛼\x09roller\x20skate\x09blades\x20skates\x20sport\x0ao\x09🚏\x09bus\x20stop\x09busstop\x0ao\x09🛣️\x09motorway\x09highway\x20road\x0ao\x09🛤️\x09railway\x20track\x09train\x0ao\x09🛢️\x09oil\x20drum\x09\x0ao\x09⛽️\x09fuel\x20pump\x09diesel\x20fuelpump\x20gas\x20gasoline\x20station\x0ao\x09🛞\x09wheel\x09car\x20circle\x20tire\x20turn\x20vehicle\x0ao\x09🚨\x09police\x20car\x20light\x09alarm\x20alert\x20beacon\x20emergency\x20revolving\x20siren\x20rotating\x0ao\x09🚥\x09horizontal\x20traffic\x20light\x09intersection\x20signal\x20stop\x20stoplight\x0ao\x09🚦\x09vertical\x20traffic\x20light\x09drove\x20intersection\x20signal\x20stop\x20stoplight\x0ao\x09🛑\x09stop\x20sign\x09octagonal\x0ao\x09🚧\x09construction\x09barrier\x0ao\x09⚓️\x09anchor\x09ship\x20tool\x0ao\x09🛟\x09ring\x20buoy\x09float\x20life\x20lifesaver\x20preserver\x20rescue\x20safety\x20save\x20saver\x20swim\x0ao\x09⛵️\x09sailboat\x09boat\x20resort\x20sailing\x20sea\x20yacht\x0ao\x09🛶\x09canoe\x09boat\x0ao\x09🚤\x09speedboat\x09billionaire\x20boat\x20lake\x20luxury\x20millionaire\x20summer\x20travel\x0ao\x09🛳️\x09passenger\x20ship\x09\x0ao\x09⛴️\x09ferry\x09boat\x20passenger\x0ao\x09🛥️\x09motor\x20boat\x09motorboat\x0ao\x09🚢\x09ship\x09boat\x20passenger\x20travel\x0ao\x09✈️\x09airplane\x09aeroplane\x20fly\x20flying\x20jet\x20plane\x20travel\x0ao\x09🛩️\x09small\x20airplane\x09aeroplane\x20plane\x0ao\x09🛫\x09airplane\x20departure\x09aeroplane\x20check\x20in\x20departures\x20plane\x20flight\x0ao\x09🛬\x09airplane\x20arrival\x09aeroplane\x20arrivals\x20arriving\x20landing\x20plane\x20flight\x0ao\x09🪂\x09parachute\x09hang\x20glide\x20parasail\x20skydive\x0ao\x09💺\x09seat\x09chair\x0ao\x09🚁\x09helicopter\x09copter\x20roflcopter\x20travel\x20vehicle\x0ao\x09🚟\x09suspension\x20railway\x09\x0ao\x09🚠\x09mountain\x20cableway\x09cable\x20gondola\x20lift\x20ski\x0ao\x09🚡\x09aerial\x20tramway\x09cable\x20car\x20gondola\x20ropeway\x0ao\x09🛰️\x09satellite\x09space\x20artificial\x0ao\x09🚀\x09rocket\x09launch\x20rockets\x20space\x20travel\x0ao\x09🛸\x09flying\x20saucer\x09aliens\x20extra\x20terrestrial\x20ufo\x0ao\x09🛎️\x09bellhop\x20bell\x09hotel\x0ao\x09🧳\x09luggage\x09bag\x20packing\x20roller\x20suitcase\x20travel\x0ao\x09⌛️\x09hourglass\x20done\x09sand\x20time\x20timer\x0ao\x09⏳️\x09hourglass\x20not\x20done\x09flowing\x20hours\x20sand\x20timer\x20waiting\x20yolo\x0ao\x09⌚️\x09watch\x09clock\x20time\x0ao\x09⏰️\x09alarm\x20clock\x09hours\x20hrs\x20late\x20time\x20waiting\x0ao\x09⏱️\x09stopwatch\x09clock\x20time\x0ao\x09⏲️\x09timer\x20clock\x09\x0ao\x09🕰️\x09mantelpiece\x20clock\x09time\x0ao\x09🕛️\x09twelve\x20o\x20clock\x0912\x2000\x20time\x20clock12\x0ao\x09🕧️\x09twelve\x20thirty\x0912\x2030\x20clock\x20time\x20clock1230\x0ao\x09🕐️\x09one\x20o\x20clock\x091\x2000\x20time\x20clock1\x0ao\x09🕜️\x09one\x20thirty\x091\x2030\x20clock\x20time\x20clock130\x0ao\x09🕑️\x09two\x20o\x20clock\x092\x2000\x20time\x20clock2\x0ao\x09🕝️\x09two\x20thirty\x092\x2030\x20clock\x20time\x20clock230\x0ao\x09🕒️\x09three\x20o\x20clock\x093\x2000\x20time\x20clock3\x0ao\x09🕞️\x09three\x20thirty\x093\x2030\x20clock\x20time\x20clock330\x0ao\x09🕓️\x09four\x20o\x20clock\x094\x2000\x20time\x20clock4\x0ao\x09🕟️\x09four\x20thirty\x0930\x204\x20clock\x20time\x20clock430\x0ao\x09🕔️\x09five\x20o\x20clock\x095\x2000\x20time\x20clock5\x0ao\x09🕠️\x09five\x20thirty\x0930\x205\x20clock\x20time\x20clock530\x0ao\x09🕕️\x09six\x20o\x20clock\x096\x2000\x20time\x20clock6\x0ao\x09🕡️\x09six\x20thirty\x0930\x206\x20clock\x20clock630\x0ao\x09🕖️\x09seven\x20o\x20clock\x090\x207\x2000\x20clock7\x0ao\x09🕢️\x09seven\x20thirty\x0930\x207\x20clock\x20clock730\x0ao\x09🕗️\x09eight\x20o\x20clock\x098\x2000\x20time\x20clock8\x0ao\x09🕣️\x09eight\x20thirty\x0930\x208\x20clock\x20time\x20clock830\x0ao\x09🕘️\x09nine\x20o\x20clock\x099\x2000\x20time\x20clock9\x0ao\x09🕤️\x09nine\x20thirty\x0930\x209\x20clock\x20time\x20clock930\x0ao\x09🕙️\x09ten\x20o\x20clock\x090\x2010\x2000\x20clock10\x0ao\x09🕥️\x09ten\x20thirty\x0910\x2030\x20clock\x20time\x20clock1030\x0ao\x09🕚️\x09eleven\x20o\x20clock\x0911\x2000\x20time\x20clock11\x0ao\x09🕦️\x09eleven\x20thirty\x0911\x2030\x20clock\x20time\x20clock1130\x0ao\x09🌑\x09new\x20moon\x09dark\x20space\x0ao\x09🌒\x09waxing\x20crescent\x20moon\x09dreams\x20space\x0ao\x09🌓\x09first\x20quarter\x20moon\x09space\x0ao\x09🌔\x09waxing\x20gibbous\x20moon\x09space\x0ao\x09🌕️\x09full\x20moon\x09space\x0ao\x09🌖\x09waning\x20gibbous\x20moon\x09space\x0ao\x09🌗\x09last\x20quarter\x20moon\x09space\x0ao\x09🌘\x09waning\x20crescent\x20moon\x09space\x0ao\x09🌙\x09crescent\x20moon\x09ramadan\x20space\x0ao\x09🌚\x09new\x20moon\x20face\x09space\x20with\x0ao\x09🌛\x09first\x20quarter\x20moon\x20face\x09space\x20with\x0ao\x09🌜️\x09last\x20quarter\x20moon\x20face\x09dreams\x20with\x0ao\x09🌡️\x09thermometer\x09weather\x0ao\x09☀️\x09sun\x09bright\x20rays\x20space\x20sunny\x20weather\x0ao\x09🌝\x09full\x20moon\x20face\x09bright\x20with\x0ao\x09🌞\x09sun\x20with\x20face\x09beach\x20bright\x20day\x20heat\x20shine\x20sunny\x20sunshine\x20weather\x0ao\x09🪐\x09ringed\x20planet\x09saturn\x20saturnine\x0ao\x09⭐️\x09star\x09astronomy\x20medium\x20stars\x20white\x0ao\x09🌟\x09glowing\x20star\x09glittery\x20glow\x20night\x20shining\x20sparkle\x20win\x20star2\x0ao\x09🌠\x09shooting\x20star\x09falling\x20night\x20space\x20stars\x0ao\x09🌌\x09milky\x20way\x09space\x0ao\x09☁️\x09cloud\x09weather\x0ao\x09⛅️\x09sun\x20behind\x20cloud\x09cloudy\x20weather\x20partly\x20sunny\x0ao\x09⛈️\x09cloud\x20with\x20lightning\x20and\x20rain\x09thunder\x20thunderstorm\x0ao\x09🌤️\x09sun\x20behind\x20small\x20cloud\x09weather\x0ao\x09🌥️\x09sun\x20behind\x20large\x20cloud\x09weather\x0ao\x09🌦️\x09sun\x20behind\x20rain\x20cloud\x09weather\x0ao\x09🌧️\x09cloud\x20with\x20rain\x09weather\x0ao\x09🌨️\x09cloud\x20with\x20snow\x09cold\x20weather\x0ao\x09🌩️\x09cloud\x20with\x20lightning\x09weather\x0ao\x09🌪️\x09tornado\x09cloud\x20weather\x20whirlwind\x0ao\x09🌫️\x09fog\x09cloud\x20weather\x0ao\x09🌬️\x09wind\x20face\x09blow\x20cloud\x0ao\x09🌀\x09cyclone\x09dizzy\x20hurricane\x20twister\x20typhoon\x20weather\x0ao\x09🌈\x09rainbow\x09gay\x20genderqueer\x20glbt\x20glbtq\x20lesbian\x20lgbt\x20lgbtq\x20lgbtqia\x20nature\x20pride\x20queer\x20rain\x20trans\x20transgender\x20weather\x0ao\x09🌂\x09closed\x20umbrella\x09clothing\x20rain\x0ao\x09☂️\x09umbrella\x09clothing\x20rain\x20open\x0ao\x09☔️\x09umbrella\x20with\x20rain\x20drops\x09clothing\x20drop\x20weather\x0ao\x09⛱️\x09umbrella\x20on\x20ground\x09rain\x20sun\x20parasol\x0ao\x09⚡️\x09high\x20voltage\x09danger\x20electric\x20electricity\x20lightning\x20nature\x20thunder\x20thunderbolt\x20zap\x0ao\x09❄️\x09snowflake\x09cold\x20snow\x20weather\x0ao\x09☃️\x09snowman\x09cold\x20man\x20snow\x20with\x0ao\x09⛄️\x09snowman\x20without\x20snow\x09cold\x20man\x0ao\x09☄️\x09comet\x09space\x0ao\x09🔥\x09fire\x09af\x20burn\x20flame\x20hot\x20lit\x20litaf\x20tool\x0ao\x09💧\x09droplet\x09cold\x20comic\x20drop\x20nature\x20sad\x20sweat\x20tear\x20water\x20weather\x0ao\x09🌊\x09water\x20wave\x09nature\x20ocean\x20surf\x20surfer\x20surfing\x0ao\x09🎃\x09jack\x20o\x20lantern\x09celebration\x20halloween\x20pumpkin\x0ao\x09🎄\x09christmas\x20tree\x09celebration\x0ao\x09🎆\x09fireworks\x09boom\x20celebration\x20entertainment\x20yolo\x0ao\x09🎇\x09sparkler\x09boom\x20celebration\x20fireworks\x20sparkle\x0ao\x09🧨\x09firecracker\x09dynamite\x20explosive\x20fire\x20fireworks\x20light\x20pop\x20popping\x20spark\x0ao\x09✨️\x09sparkles\x09magic\x20sparkle\x20star\x0ao\x09🎈\x09balloon\x09birthday\x20celebrate\x20celebration\x0ao\x09🎉\x09party\x20popper\x09awesome\x20birthday\x20celebrate\x20celebration\x20excited\x20hooray\x20tada\x20woohoo\x0ao\x09🎊\x09confetti\x20ball\x09celebrate\x20celebration\x20party\x20woohoo\x0ao\x09🎋\x09tanabata\x20tree\x09banner\x20celebration\x20japanese\x0ao\x09🎍\x09pine\x20decoration\x09bamboo\x20celebration\x20japanese\x20plant\x0ao\x09🎎\x09japanese\x20dolls\x09celebration\x20doll\x20festival\x0ao\x09🎏\x09carp\x20streamer\x09celebration\x20flags\x0ao\x09🎐\x09wind\x20chime\x09bell\x20celebration\x0ao\x09🎑\x09moon\x20viewing\x20ceremony\x09celebration\x20rice\x20scene\x0ao\x09🧧\x09red\x20envelope\x09gift\x20good\x20h\x20ngb\x20o\x20lai\x20luck\x20money\x20see\x0ao\x09🎀\x09ribbon\x09celebration\x0ao\x09🎁\x09wrapped\x20gift\x09birthday\x20bow\x20box\x20celebration\x20christmas\x20present\x20surprise\x0ao\x09🎗️\x09reminder\x20ribbon\x09celebration\x0ao\x09🎟️\x09admission\x20tickets\x09ticket\x0ao\x09🎫\x09ticket\x09admission\x20stub\x0ao\x09🎖️\x09military\x20medal\x09award\x20celebration\x0ao\x09🏆️\x09trophy\x09champion\x20champs\x20prize\x20slay\x20sport\x20victory\x20win\x20winning\x0ao\x09🏅\x09sports\x20medal\x09award\x20gold\x20winner\x0ao\x09🥇\x091st\x20place\x20medal\x09first\x20gold\x0ao\x09🥈\x092nd\x20place\x20medal\x09second\x20silver\x0ao\x09🥉\x093rd\x20place\x20medal\x09bronze\x20third\x0ao\x09⚽️\x09soccer\x20ball\x09football\x20futbol\x20sport\x0ao\x09⚾️\x09baseball\x09ball\x20sport\x0ao\x09🥎\x09softball\x09ball\x20glove\x20sports\x20underarm\x0ao\x09🏀\x09basketball\x09ball\x20hoop\x20sport\x0ao\x09🏐\x09volleyball\x09ball\x20game\x0ao\x09🏈\x09american\x20football\x09ball\x20bowl\x20sport\x20super\x0ao\x09🏉\x09rugby\x20football\x09ball\x20sport\x0ao\x09🎾\x09tennis\x09ball\x20racquet\x20sport\x0ao\x09🥏\x09flying\x20disc\x09ultimate\x0ao\x09🎳\x09bowling\x09ball\x20game\x20sport\x20strike\x0ao\x09🏏\x09cricket\x20game\x09ball\x20bat\x0ao\x09🏑\x09field\x20hockey\x09ball\x20game\x20stick\x0ao\x09🏒\x09ice\x20hockey\x09game\x20puck\x20stick\x0ao\x09🥍\x09lacrosse\x09ball\x20goal\x20sports\x20stick\x0ao\x09🏓\x09ping\x20pong\x09ball\x20bat\x20game\x20paddle\x20pingpong\x20table\x20tennis\x0ao\x09🏸\x09badminton\x09birdie\x20game\x20racquet\x20shuttlecock\x0ao\x09🥊\x09boxing\x20glove\x09\x0ao\x09🥋\x09martial\x20arts\x20uniform\x09judo\x20karate\x20taekwondo\x0ao\x09🥅\x09goal\x20net\x09\x0ao\x09⛳️\x09flag\x20in\x20hole\x09golf\x20sport\x0ao\x09⛸️\x09ice\x20skate\x09skating\x0ao\x09🎣\x09fishing\x20pole\x09entertainment\x20fish\x20sport\x20and\x0ao\x09🤿\x09diving\x20mask\x09scuba\x20snorkeling\x0ao\x09🎽\x09running\x20shirt\x09athletics\x20sash\x20with\x0ao\x09🎿\x09skis\x09ski\x20snow\x20sport\x0ao\x09🛷\x09sled\x09luge\x20sledge\x20sleigh\x20snow\x20toboggan\x0ao\x09🥌\x09curling\x20stone\x09game\x20rock\x0ao\x09🎯\x09bullseye\x09bull\x20dart\x20direct\x20entertainment\x20game\x20hit\x20target\x0ao\x09🪀\x09yo\x20yo\x09fluctuate\x20toy\x0ao\x09🪁\x09kite\x09fly\x20soar\x0ao\x09🔫\x09water\x20pistol\x09gun\x20handgun\x20revolver\x20tool\x20weapon\x0ao\x09🎱\x09pool\x208\x20ball\x098ball\x20billiard\x20eight\x20game\x0ao\x09🔮\x09crystal\x20ball\x09fairy\x20fairytale\x20fantasy\x20fortune\x20future\x20magic\x20tale\x20tool\x0ao\x09🪄\x09magic\x20wand\x09magician\x20witch\x20wizard\x0ao\x09🎮️\x09video\x20game\x09controller\x20entertainment\x0ao\x09🕹️\x09joystick\x09game\x20video\x20videogame\x0ao\x09🎰\x09slot\x20machine\x09casino\x20gamble\x20gambling\x20game\x20slots\x0ao\x09🎲\x09game\x20die\x09dice\x20entertainment\x0ao\x09🧩\x09puzzle\x20piece\x09clue\x20interlocking\x20jigsaw\x0ao\x09🧸\x09teddy\x20bear\x09plaything\x20plush\x20stuffed\x20toy\x0ao\x09🪅\x09pi\x20ata\x09candy\x20celebrate\x20celebration\x20cinco\x20de\x20festive\x20mayo\x20party\x20pinada\x20pinata\x0ao\x09🪩\x09mirror\x20ball\x09dance\x20disco\x20glitter\x20party\x0ao\x09🪆\x09nesting\x20dolls\x09babooshka\x20baboushka\x20babushka\x20doll\x20matryoshka\x20russia\x0ao\x09♠️\x09spade\x20suit\x09card\x20game\x20spades\x0ao\x09♥️\x09heart\x20suit\x09card\x20emotion\x20game\x20hearts\x0ao\x09♦️\x09diamond\x20suit\x09card\x20game\x20diamonds\x0ao\x09♣️\x09club\x20suit\x09card\x20clubs\x20game\x0ao\x09♟️\x09chess\x20pawn\x09dupe\x20expendable\x0ao\x09🃏\x09joker\x09card\x20game\x20wildcard\x20black\x0ao\x09🀄️\x09mahjong\x20red\x20dragon\x09game\x0ao\x09🎴\x09flower\x20playing\x20cards\x09card\x20game\x20japanese\x0ao\x09🎭️\x09performing\x20arts\x09actor\x20actress\x20art\x20entertainment\x20mask\x20theater\x20theatre\x20thespian\x0ao\x09🖼️\x09framed\x20picture\x09art\x20frame\x20museum\x20painting\x0ao\x09🎨\x09artist\x20palette\x09art\x20artsy\x20arty\x20colorful\x20creative\x20entertainment\x20museum\x20painter\x20painting\x0ao\x09🧵\x09thread\x09needle\x20sewing\x20spool\x20string\x0ao\x09🪡\x09sewing\x20needle\x09embroidery\x20sew\x20stitches\x20sutures\x20tailoring\x20thread\x0ao\x09🧶\x09yarn\x09ball\x20crochet\x20knit\x0ao\x09🪢\x09knot\x09cord\x20rope\x20tangled\x20tie\x20twine\x20twist\x0ao\x09👓️\x09glasses\x09clothing\x20eye\x20eyeglasses\x20eyewear\x0ao\x09🕶️\x09sunglasses\x09dark\x20eye\x20eyewear\x20glasses\x0ao\x09🥽\x09goggles\x09dive\x20eye\x20protection\x20scuba\x20swimming\x20welding\x0ao\x09🥼\x09lab\x20coat\x09clothes\x20doctor\x20dr\x20experiment\x20jacket\x20scientist\x20white\x0ao\x09🦺\x09safety\x20vest\x09emergency\x0ao\x09👔\x09necktie\x09clothing\x20employed\x20serious\x20shirt\x20tie\x0ao\x09👕\x09t\x20shirt\x09blue\x20casual\x20clothes\x20clothing\x20collar\x20dressed\x20shopping\x20tshirt\x20weekend\x0ao\x09👖\x09jeans\x09blue\x20casual\x20clothes\x20clothing\x20denim\x20dressed\x20pants\x20shopping\x20trousers\x20weekend\x0ao\x09🧣\x09scarf\x09bundle\x20cold\x20neck\x20up\x0ao\x09🧤\x09gloves\x09hand\x0ao\x09🧥\x09coat\x09brr\x20bundle\x20cold\x20jacket\x20up\x0ao\x09🧦\x09socks\x09stocking\x0ao\x09👗\x09dress\x09clothes\x20clothing\x20dressed\x20fancy\x20shopping\x0ao\x09👘\x09kimono\x09clothing\x20comfortable\x0ao\x09🥻\x09sari\x09clothing\x20dress\x0ao\x09🩱\x09one\x20piece\x20swimsuit\x09bathing\x20suit\x0ao\x09🩲\x09briefs\x09bathing\x20one\x20piece\x20suit\x20swimsuit\x20underwear\x20swim\x20brief\x0ao\x09🩳\x09shorts\x09bathing\x20pants\x20suit\x20swimsuit\x20underwear\x0ao\x09👙\x09bikini\x09bathing\x20beach\x20clothing\x20pool\x20suit\x20swim\x0ao\x09👚\x09woman\x20s\x20clothes\x09blouse\x20clothing\x20collar\x20dress\x20dressed\x20lady\x20shirt\x20shopping\x20womans\x0ao\x09🪭\x09folding\x20hand\x20fan\x09clack\x20clap\x20cool\x20cooling\x20dance\x20flirt\x20flutter\x20hot\x20shy\x0ao\x09👛\x09purse\x09clothes\x20clothing\x20coin\x20dress\x20fancy\x20handbag\x20shopping\x0ao\x09👜\x09handbag\x09bag\x20clothes\x20clothing\x20dress\x20lady\x20purse\x20shopping\x0ao\x09👝\x09clutch\x20bag\x09clothes\x20clothing\x20dress\x20handbag\x20pouch\x20purse\x0ao\x09🛍️\x09shopping\x20bags\x09bag\x20hotel\x0ao\x09🎒\x09backpack\x09backpacking\x20bag\x20bookbag\x20education\x20rucksack\x20satchel\x20school\x0ao\x09🩴\x09thong\x20sandal\x09beach\x20flip\x20flop\x20sandals\x20shoe\x20thongs\x20z\x20ri\x0ao\x09👞\x09man\x20s\x20shoe\x09brown\x20clothes\x20clothing\x20feet\x20foot\x20kick\x20shoes\x20shopping\x20mans\x0ao\x09👟\x09running\x20shoe\x09athletic\x20clothes\x20clothing\x20fast\x20kick\x20shoes\x20shopping\x20sneaker\x20tennis\x0ao\x09🥾\x09hiking\x20boot\x09backpacking\x20brown\x20camping\x20outdoors\x20shoe\x0ao\x09🥿\x09flat\x20shoe\x09ballet\x20comfy\x20flats\x20slip\x20on\x20slipper\x0ao\x09👠\x09high\x20heeled\x20shoe\x09clothes\x20clothing\x20dress\x20fashion\x20heel\x20heels\x20shoes\x20shopping\x20stiletto\x20woman\x0ao\x09👡\x09woman\x20s\x20sandal\x09clothing\x20shoe\x0ao\x09🩰\x09ballet\x20shoes\x09dance\x0ao\x09👢\x09woman\x20s\x20boot\x09clothes\x20clothing\x20dress\x20shoe\x20shoes\x20shopping\x0ao\x09🪮\x09hair\x20pick\x09afro\x20comb\x20groom\x0ao\x09👑\x09crown\x09clothing\x20family\x20king\x20medieval\x20queen\x20royal\x20royalty\x20win\x0ao\x09👒\x09woman\x20s\x20hat\x09clothes\x20clothing\x20garden\x20hats\x20party\x20womans\x0ao\x09🎩\x09top\x20hat\x09clothes\x20clothing\x20fancy\x20formal\x20magic\x20tophat\x0ao\x09🎓️\x09graduation\x20cap\x09celebration\x20clothing\x20education\x20hat\x20scholar\x20mortar\x20board\x0ao\x09🧢\x09billed\x20cap\x09baseball\x20bent\x20dad\x20hat\x0ao\x09🪖\x09military\x20helmet\x09army\x20soldier\x20war\x20warrior\x0ao\x09⛑️\x09rescue\x20worker\x20s\x20helmet\x09aid\x20cross\x20face\x20hat\x0ao\x09📿\x09prayer\x20beads\x09clothing\x20necklace\x20religion\x0ao\x09💄\x09lipstick\x09cosmetics\x20date\x20makeup\x0ao\x09💍\x09ring\x09diamond\x20engaged\x20engagement\x20married\x20romance\x20shiny\x20sparkling\x20wedding\x0ao\x09💎\x09gem\x20stone\x09diamond\x20engagement\x20jewel\x20money\x20romance\x20wedding\x0ao\x09🔇\x09muted\x20speaker\x09mute\x20quiet\x20silent\x20sound\x0ao\x09🔈️\x09speaker\x20low\x20volume\x09soft\x20sound\x0ao\x09🔉\x09speaker\x20medium\x20volume\x09sound\x0ao\x09🔊\x09speaker\x20high\x20volume\x09loud\x20music\x20sound\x0ao\x09📢\x09loudspeaker\x09address\x20communication\x20loud\x20public\x20sound\x0ao\x09📣\x09megaphone\x09cheering\x20sound\x20mega\x0ao\x09📯\x09postal\x20horn\x09post\x0ao\x09🔔\x09bell\x09break\x20church\x20sound\x0ao\x09🔕\x09bell\x20with\x20slash\x09forbidden\x20mute\x20no\x20not\x20prohibited\x20quiet\x20silent\x20sound\x0ao\x09🎼\x09musical\x20score\x09music\x20note\x0ao\x09🎵\x09musical\x20note\x09music\x20sound\x0ao\x09🎶\x09musical\x20notes\x09music\x20note\x20sound\x0ao\x09🎙️\x09studio\x20microphone\x09mic\x20music\x0ao\x09🎚️\x09level\x20slider\x09music\x0ao\x09🎛️\x09control\x20knobs\x09music\x0ao\x09🎤\x09microphone\x09karaoke\x20mic\x20music\x20sing\x20sound\x0ao\x09🎧️\x09headphone\x09earbud\x20sound\x20headphones\x0ao\x09📻️\x09radio\x09entertainment\x20tbt\x20video\x0ao\x09🎷\x09saxophone\x09instrument\x20music\x20sax\x0ao\x09🪗\x09accordion\x09box\x20concertina\x20instrument\x20music\x20squeeze\x20squeezebox\x0ao\x09🎸\x09guitar\x09instrument\x20music\x20strat\x0ao\x09🎹\x09musical\x20keyboard\x09instrument\x20music\x20piano\x0ao\x09🎺\x09trumpet\x09instrument\x20music\x0ao\x09🎻\x09violin\x09instrument\x20music\x0ao\x09🪕\x09banjo\x09music\x20stringed\x0ao\x09🥁\x09drum\x09drumsticks\x20music\x0ao\x09🪘\x09long\x20drum\x09beat\x20conga\x20instrument\x20rhythm\x0ao\x09🪇\x09maracas\x09cha\x20dance\x20instrument\x20music\x20party\x20percussion\x20rattle\x20shake\x20shaker\x0ao\x09🪈\x09flute\x09band\x20fife\x20flautist\x20instrument\x20marching\x20music\x20orchestra\x20piccolo\x20pipe\x20recorder\x20woodwind\x0ao\x09📱\x09mobile\x20phone\x09cell\x20communication\x20telephone\x20iphone\x0ao\x09📲\x09mobile\x20phone\x20with\x20arrow\x09build\x20call\x20cell\x20communication\x20receive\x20telephone\x20calling\x0ao\x09☎️\x09telephone\x09phone\x0ao\x09📞\x09telephone\x20receiver\x09communication\x20phone\x20voip\x0ao\x09📟️\x09pager\x09communication\x0ao\x09📠\x09fax\x20machine\x09communication\x0ao\x09🔋\x09battery\x09\x0ao\x09🪫\x09low\x20battery\x09drained\x20electronic\x20energy\x20power\x0ao\x09🔌\x09electric\x20plug\x09electricity\x0ao\x09💻️\x09laptop\x09computer\x20office\x20pc\x20personal\x0ao\x09🖥️\x09desktop\x20computer\x09monitor\x0ao\x09🖨️\x09printer\x09computer\x0ao\x09⌨️\x09keyboard\x09computer\x0ao\x09🖱️\x09computer\x20mouse\x09\x0ao\x09🖲️\x09trackball\x09computer\x0ao\x09💽\x09computer\x20disk\x09minidisk\x20optical\x20minidisc\x0ao\x09💾\x09floppy\x20disk\x09computer\x0ao\x09💿️\x09optical\x20disk\x09blu\x20ray\x20cd\x20computer\x20dvd\x0ao\x09📀\x09dvd\x09blu\x20ray\x20cd\x20computer\x20disk\x20optical\x0ao\x09🧮\x09abacus\x09calculation\x20calculator\x0ao\x09🎥\x09movie\x20camera\x09bollywood\x20cinema\x20film\x20hollywood\x20record\x0ao\x09🎞️\x09film\x20frames\x09cinema\x20movie\x20strip\x0ao\x09📽️\x09film\x20projector\x09cinema\x20movie\x20video\x0ao\x09🎬️\x09clapper\x20board\x09action\x20movie\x0ao\x09📺️\x09television\x09tv\x20video\x0ao\x09📷️\x09camera\x09photo\x20selfie\x20snap\x20tbt\x20trip\x20video\x0ao\x09📸\x09camera\x20with\x20flash\x09video\x0ao\x09📹️\x09video\x20camera\x09camcorder\x20tbt\x0ao\x09📼\x09videocassette\x09old\x20school\x20tape\x20vcr\x20vhs\x20video\x0ao\x09🔍️\x09magnifying\x20glass\x20tilted\x20left\x09lab\x20pointing\x20science\x20search\x20tool\x20mag\x0ao\x09🔎\x09magnifying\x20glass\x20tilted\x20right\x09contact\x20lab\x20pointing\x20science\x20search\x20tool\x20mag\x0ao\x09🕯️\x09candle\x09light\x0ao\x09💡\x09light\x20bulb\x09comic\x20electric\x20idea\x0ao\x09🔦\x09flashlight\x09electric\x20light\x20tool\x20torch\x0ao\x09🏮\x09red\x20paper\x20lantern\x09bar\x20light\x20restaurant\x20izakaya\x0ao\x09🪔\x09diya\x20lamp\x09light\x20oil\x0ao\x09📔\x09notebook\x20with\x20decorative\x20cover\x09book\x20decorated\x20education\x20school\x20writing\x0ao\x09📕\x09closed\x20book\x09education\x0ao\x09📖\x09open\x20book\x09education\x20fantasy\x20knowledge\x20library\x20novels\x20reading\x0ao\x09📗\x09green\x20book\x09education\x20fantasy\x20library\x20reading\x0ao\x09📘\x09blue\x20book\x09education\x20fantasy\x20library\x20reading\x0ao\x09📙\x09orange\x20book\x09education\x20fantasy\x20library\x20reading\x0ao\x09📚️\x09books\x09book\x20education\x20fantasy\x20knowledge\x20library\x20novels\x20reading\x20school\x20study\x0ao\x09📓\x09notebook\x09\x0ao\x09📒\x09ledger\x09notebook\x0ao\x09📃\x09page\x20with\x20curl\x09document\x20paper\x0ao\x09📜\x09scroll\x09paper\x0ao\x09📄\x09page\x20facing\x20up\x09document\x20paper\x0ao\x09📰\x09newspaper\x09communication\x20news\x20paper\x0ao\x09🗞️\x09rolled\x20up\x20newspaper\x09news\x20paper\x20roll\x0ao\x09📑\x09bookmark\x20tabs\x09mark\x20marker\x0ao\x09🔖\x09bookmark\x09mark\x0ao\x09🏷️\x09label\x09tag\x0ao\x09💰️\x09money\x20bag\x09bank\x20bet\x20billion\x20cash\x20cost\x20dollar\x20gold\x20million\x20moneybag\x20paid\x20paying\x20pot\x20rich\x20win\x0ao\x09🪙\x09coin\x09dollar\x20euro\x20gold\x20metal\x20money\x20rich\x20silver\x20treasure\x0ao\x09💴\x09yen\x20banknote\x09bank\x20bill\x20currency\x20money\x20note\x0ao\x09💵\x09dollar\x20banknote\x09bank\x20bill\x20currency\x20money\x20note\x0ao\x09💶\x09euro\x20banknote\x09100\x20bank\x20bill\x20currency\x20money\x20note\x20rich\x0ao\x09💷\x09pound\x20banknote\x09bank\x20bill\x20billion\x20cash\x20currency\x20money\x20note\x20pounds\x0ao\x09💸\x09money\x20with\x20wings\x09bank\x20banknote\x20bill\x20billion\x20cash\x20dollar\x20fly\x20million\x20note\x20pay\x0ao\x09💳️\x09credit\x20card\x09bank\x20cash\x20charge\x20money\x20pay\x0ao\x09🧾\x09receipt\x09accounting\x20bookkeeping\x20evidence\x20invoice\x20proof\x0ao\x09💹\x09chart\x20increasing\x20with\x20yen\x09bank\x20currency\x20graph\x20growth\x20market\x20money\x20rise\x20trend\x20upward\x0ao\x09✉️\x09envelope\x09e\x20mail\x20email\x20letter\x0ao\x09📧\x09e\x20mail\x09email\x20letter\x0ao\x09📨\x09incoming\x20envelope\x09delivering\x20e\x20mail\x20email\x20letter\x20receive\x20sent\x0ao\x09📩\x09envelope\x20with\x20arrow\x09communication\x20down\x20e\x20mail\x20email\x20letter\x20outgoing\x20send\x20sent\x0ao\x09📤️\x09outbox\x20tray\x09box\x20email\x20letter\x20mail\x20sent\x0ao\x09📥️\x09inbox\x20tray\x09box\x20email\x20letter\x20mail\x20receive\x20zero\x0ao\x09📦️\x09package\x09box\x20communication\x20delivery\x20parcel\x20shipping\x0ao\x09📫️\x09closed\x20mailbox\x20with\x20raised\x20flag\x09communication\x20mail\x20postbox\x0ao\x09📪️\x09closed\x20mailbox\x20with\x20lowered\x20flag\x09mail\x20postbox\x0ao\x09📬️\x09open\x20mailbox\x20with\x20raised\x20flag\x09mail\x20postbox\x0ao\x09📭️\x09open\x20mailbox\x20with\x20lowered\x20flag\x09mail\x20postbox\x20no\x0ao\x09📮\x09postbox\x09mail\x20mailbox\x0ao\x09🗳️\x09ballot\x20box\x20with\x20ballot\x09\x0ao\x09✏️\x09pencil\x09pencil2\x0ao\x09✒️\x09black\x20nib\x09pen\x0ao\x09🖋️\x09fountain\x20pen\x09\x0ao\x09🖊️\x09pen\x09ballpoint\x0ao\x09🖌️\x09paintbrush\x09painting\x0ao\x09🖍️\x09crayon\x09\x0ao\x09📝\x09memo\x09communication\x20media\x20notes\x20pencil\x0ao\x09💼\x09briefcase\x09office\x0ao\x09📁\x09file\x20folder\x09\x0ao\x09📂\x09open\x20file\x20folder\x09\x0ao\x09🗂️\x09card\x20index\x20dividers\x09\x0ao\x09📅\x09calendar\x09date\x0ao\x09📆\x09tear\x20off\x20calendar\x09\x0ao\x09🗒️\x09spiral\x20notepad\x09note\x20pad\x0ao\x09🗓️\x09spiral\x20calendar\x09pad\x0ao\x09📇\x09card\x20index\x09old\x20rolodex\x20school\x0ao\x09📈\x09chart\x20increasing\x09data\x20graph\x20growth\x20right\x20trend\x20up\x20upward\x20with\x20upwards\x0ao\x09📉\x09chart\x20decreasing\x09data\x20down\x20downward\x20graph\x20negative\x20trend\x20with\x20downwards\x0ao\x09📊\x09bar\x20chart\x09data\x20graph\x0ao\x09📋️\x09clipboard\x09do\x20list\x20notes\x0ao\x09📌\x09pushpin\x09collage\x20pin\x0ao\x09📍\x09round\x20pushpin\x09location\x20map\x20pin\x0ao\x09📎\x09paperclip\x09\x0ao\x09🖇️\x09linked\x20paperclips\x09link\x20paperclip\x0ao\x09📏\x09straight\x20ruler\x09angle\x20edge\x20math\x20straightedge\x0ao\x09📐\x09triangular\x20ruler\x09angle\x20math\x20rule\x20set\x20slide\x20triangle\x0ao\x09✂️\x09scissors\x09cut\x20cutting\x20paper\x20tool\x0ao\x09🗃️\x09card\x20file\x20box\x09\x0ao\x09🗄️\x09file\x20cabinet\x09filing\x20paper\x0ao\x09🗑️\x09wastebasket\x09can\x20garbage\x20trash\x20waste\x0ao\x09🔒️\x09locked\x09closed\x20lock\x20private\x0ao\x09🔓️\x09unlocked\x09cracked\x20lock\x20open\x20unlock\x0ao\x09🔏\x09locked\x20with\x20pen\x09ink\x20lock\x20nib\x20privacy\x0ao\x09🔐\x09locked\x20with\x20key\x09bike\x20closed\x20lock\x20secure\x0ao\x09🔑\x09key\x09keys\x20lock\x20major\x20password\x20unlock\x0ao\x09🗝️\x09old\x20key\x09clue\x20lock\x0ao\x09🔨\x09hammer\x09home\x20improvement\x20repairs\x20tool\x0ao\x09🪓\x09axe\x09ax\x20chop\x20hatchet\x20split\x20wood\x0ao\x09⛏️\x09pick\x09hammer\x20mining\x20tool\x0ao\x09⚒️\x09hammer\x20and\x20pick\x09tool\x0ao\x09🛠️\x09hammer\x20and\x20wrench\x09spanner\x20tool\x0ao\x09🗡️\x09dagger\x09knife\x20weapon\x0ao\x09⚔️\x09crossed\x20swords\x09weapon\x0ao\x09💣️\x09bomb\x09boom\x20comic\x20dangerous\x20explosion\x20hot\x0ao\x09🪃\x09boomerang\x09rebound\x20repercussion\x20weapon\x0ao\x09🏹\x09bow\x20and\x20arrow\x09archer\x20archery\x20sagittarius\x20tool\x20weapon\x20zodiac\x0ao\x09🛡️\x09shield\x09weapon\x0ao\x09🪚\x09carpentry\x20saw\x09carpenter\x20cut\x20lumber\x20tool\x20trim\x0ao\x09🔧\x09wrench\x09home\x20improvement\x20spanner\x20tool\x0ao\x09🪛\x09screwdriver\x09flathead\x20handy\x20screw\x20tool\x0ao\x09🔩\x09nut\x20and\x20bolt\x09home\x20improvement\x20tool\x0ao\x09⚙️\x09gear\x09cog\x20cogwheel\x20tool\x0ao\x09🗜️\x09clamp\x09compress\x20tool\x20vice\x0ao\x09⚖️\x09balance\x20scale\x09justice\x20libra\x20scales\x20tool\x20weight\x20zodiac\x0ao\x09🦯\x09white\x20cane\x09accessibility\x20blind\x20probing\x0ao\x09🔗\x09link\x09links\x0ao\x09⛓️‍💥\x09broken\x20chain\x09break\x20breaking\x20cuffs\x20freedom\x0ao\x09⛓️\x09chains\x09chain\x0ao\x09🪝\x09hook\x09catch\x20crook\x20curve\x20ensnare\x20point\x20selling\x0ao\x09🧰\x09toolbox\x09box\x20chest\x20mechanic\x20red\x20tool\x0ao\x09🧲\x09magnet\x09attraction\x20horseshoe\x20magnetic\x20negative\x20positive\x20shape\x20u\x0ao\x09🪜\x09ladder\x09climb\x20rung\x20step\x0ao\x09⚗️\x09alembic\x09chemistry\x20tool\x0ao\x09🧪\x09test\x20tube\x09chemist\x20chemistry\x20experiment\x20lab\x20science\x0ao\x09🧫\x09petri\x20dish\x09bacteria\x20biologist\x20biology\x20culture\x20lab\x0ao\x09🧬\x09dna\x09biologist\x20evolution\x20gene\x20genetics\x20life\x0ao\x09🔬\x09microscope\x09experiment\x20lab\x20science\x20tool\x0ao\x09🔭\x09telescope\x09contact\x20extraterrestrial\x20science\x20tool\x0ao\x09📡\x09satellite\x20antenna\x09aliens\x20contact\x20dish\x20science\x0ao\x09💉\x09syringe\x09doctor\x20flu\x20medicine\x20needle\x20shot\x20sick\x20tool\x20vaccination\x0ao\x09🩸\x09drop\x20of\x20blood\x09bleed\x20donation\x20injury\x20medicine\x20menstruation\x0ao\x09💊\x09pill\x09doctor\x20drugs\x20medicated\x20medicine\x20pills\x20sick\x20vitamin\x0ao\x09🩹\x09adhesive\x20bandage\x09\x0ao\x09🩼\x09crutch\x09aid\x20cane\x20disability\x20help\x20hurt\x20injured\x20mobility\x20stick\x0ao\x09🩺\x09stethoscope\x09doctor\x20heart\x20medicine\x0ao\x09🩻\x09x\x20ray\x09bones\x20doctor\x20medical\x20skeleton\x20skull\x20xray\x0ao\x09🚪\x09door\x09back\x20closet\x20front\x0ao\x09🛗\x09elevator\x09accessibility\x20hoist\x20lift\x0ao\x09🪞\x09mirror\x09makeup\x20reflection\x20reflector\x20speculum\x0ao\x09🪟\x09window\x09air\x20frame\x20fresh\x20opening\x20transparent\x20view\x0ao\x09🛏️\x09bed\x09hotel\x20sleep\x0ao\x09🛋️\x09couch\x20and\x20lamp\x09hotel\x0ao\x09🪑\x09chair\x09seat\x20sit\x0ao\x09🚽\x09toilet\x09bathroom\x0ao\x09🪠\x09plunger\x09cup\x20force\x20plumber\x20poop\x20suction\x20toilet\x0ao\x09🚿\x09shower\x09water\x0ao\x09🛁\x09bathtub\x09bath\x0ao\x09🪤\x09mouse\x20trap\x09bait\x20cheese\x20lure\x20mousetrap\x20snare\x0ao\x09🪒\x09razor\x09sharp\x20shave\x0ao\x09🧴\x09lotion\x20bottle\x09moisturizer\x20shampoo\x20sunscreen\x0ao\x09🧷\x09safety\x20pin\x09diaper\x20punk\x20rock\x0ao\x09🧹\x09broom\x09cleaning\x20sweeping\x20witch\x0ao\x09🧺\x09basket\x09farming\x20laundry\x20picnic\x0ao\x09🧻\x09roll\x20of\x20paper\x09toilet\x20towels\x0ao\x09🪣\x09bucket\x09cask\x20pail\x20vat\x0ao\x09🧼\x09soap\x09bar\x20bathing\x20clean\x20cleaning\x20lather\x20soapdish\x0ao\x09🫧\x09bubbles\x09bubble\x20burp\x20clean\x20floating\x20pearl\x20soap\x20underwater\x0ao\x09🪥\x09toothbrush\x09bathroom\x20brush\x20clean\x20dental\x20hygiene\x20teeth\x20toiletry\x0ao\x09🧽\x09sponge\x09absorbing\x20cleaning\x20porous\x20soak\x0ao\x09🧯\x09fire\x20extinguisher\x09extinguish\x20quench\x0ao\x09🛒\x09shopping\x20cart\x09trolley\x0ao\x09🚬\x09cigarette\x09smoking\x0ao\x09⚰️\x09coffin\x09dead\x20death\x20vampire\x0ao\x09🪦\x09headstone\x09cemetery\x20dead\x20grave\x20graveyard\x20memorial\x20rip\x20tomb\x20tombstone\x0ao\x09⚱️\x09funeral\x20urn\x09ashes\x20death\x0ao\x09🧿\x09nazar\x20amulet\x09bead\x20blue\x20charm\x20evil\x20eye\x20talisman\x0ao\x09🪬\x09hamsa\x09amulet\x20fatima\x20fortune\x20guide\x20hand\x20mary\x20miriam\x20palm\x20protect\x20protection\x0ao\x09🗿\x09moai\x09face\x20moyai\x20statue\x20stoneface\x20travel\x0ao\x09🪧\x09placard\x09card\x20demonstration\x20notice\x20picket\x20plaque\x20protest\x20sign\x0ao\x09🪪\x09identification\x20card\x09credentials\x20document\x20id\x20license\x20security\x0ao\x09🏧\x09atm\x20sign\x09automated\x20bank\x20cash\x20money\x20teller\x0ao\x09🚮\x09litter\x20in\x20bin\x20sign\x09litterbin\x20put\x20its\x20place\x0ao\x09🚰\x09potable\x20water\x09drinking\x0ao\x09♿️\x09wheelchair\x20symbol\x09access\x20handicap\x0ao\x09🚹️\x09men\x20s\x20room\x09bathroom\x20lavatory\x20man\x20restroom\x20toilet\x20wc\x20mens\x0ao\x09🚺️\x09women\x20s\x20room\x09bathroom\x20lavatory\x20restroom\x20toilet\x20wc\x20woman\x20womens\x0ao\x09🚻\x09restroom\x09bathroom\x20lavatory\x20toilet\x20wc\x0ao\x09🚼️\x09baby\x20symbol\x09changing\x0ao\x09🚾\x09water\x20closet\x09bathroom\x20lavatory\x20restroom\x20toilet\x20wc\x0ao\x09🛂\x09passport\x20control\x09\x0ao\x09🛃\x09customs\x09packing\x0ao\x09🛄\x09baggage\x20claim\x09arrived\x20bags\x20case\x20checked\x20journey\x20packing\x20plane\x20ready\x20travel\x20trip\x0ao\x09🛅\x09left\x20luggage\x09baggage\x20case\x20locker\x0ao\x09⚠️\x09warning\x09caution\x0ao\x09🚸\x09children\x20crossing\x09child\x20pedestrian\x20traffic\x0ao\x09⛔️\x09no\x20entry\x09do\x20fail\x20forbidden\x20not\x20pass\x20prohibited\x20traffic\x0ao\x09🚫\x09prohibited\x09entry\x20forbidden\x20no\x20not\x20smoke\x20sign\x0ao\x09🚳\x09no\x20bicycles\x09bicycle\x20bike\x20forbidden\x20not\x20prohibited\x0ao\x09🚭️\x09no\x20smoking\x09forbidden\x20not\x20prohibited\x20smoke\x0ao\x09🚯\x09no\x20littering\x09forbidden\x20litter\x20not\x20prohibited\x20do\x0ao\x09🚱\x09non\x20potable\x20water\x09dry\x20drinking\x20prohibited\x0ao\x09🚷\x09no\x20pedestrians\x09forbidden\x20not\x20pedestrian\x20prohibited\x0ao\x09📵\x09no\x20mobile\x20phones\x09cell\x20forbidden\x20not\x20phone\x20prohibited\x20telephone\x0ao\x09🔞\x09no\x20one\x20under\x20eighteen\x0918\x20age\x20forbidden\x20not\x20prohibited\x20restriction\x20underage\x0ao\x09☢️\x09radioactive\x09sign\x0ao\x09☣️\x09biohazard\x09sign\x0ao\x09⬆️\x09up\x20arrow\x09cardinal\x20direction\x20north\x0ao\x09↗️\x09up\x20right\x20arrow\x09direction\x20intercardinal\x20northeast\x20upper\x0ao\x09➡️\x09right\x20arrow\x09cardinal\x20direction\x20east\x0ao\x09↘️\x09down\x20right\x20arrow\x09direction\x20intercardinal\x20southeast\x20lower\x0ao\x09⬇️\x09down\x20arrow\x09cardinal\x20direction\x20south\x0ao\x09↙️\x09down\x20left\x20arrow\x09direction\x20intercardinal\x20southwest\x20lower\x0ao\x09⬅️\x09left\x20arrow\x09cardinal\x20direction\x20west\x0ao\x09↖️\x09up\x20left\x20arrow\x09direction\x20intercardinal\x20northwest\x20upper\x0ao\x09↕️\x09up\x20down\x20arrow\x09\x0ao\x09↔️\x09left\x20right\x20arrow\x09\x0ao\x09↩️\x09right\x20arrow\x20curving\x20left\x09leftwards\x20with\x20hook\x0ao\x09↪️\x09left\x20arrow\x20curving\x20right\x09hook\x0ao\x09⤴️\x09right\x20arrow\x20curving\x20up\x09heading\x0ao\x09⤵️\x09right\x20arrow\x20curving\x20down\x09heading\x0ao\x09🔃\x09clockwise\x20vertical\x20arrows\x09arrow\x20refresh\x20reload\x0ao\x09🔄\x09counterclockwise\x20arrows\x20button\x09again\x20anticlockwise\x20arrow\x20deja\x20refresh\x20rewindershins\x20vu\x0ao\x09🔙\x09back\x20arrow\x09\x0ao\x09🔚\x09end\x20arrow\x09\x0ao\x09🔛\x09on\x20arrow\x09mark\x0ao\x09🔜\x09soon\x20arrow\x09brb\x20omw\x0ao\x09🔝\x09top\x20arrow\x09homie\x20up\x0ao\x09🛐\x09place\x20of\x20worship\x09pray\x20religion\x0ao\x09⚛️\x09atom\x20symbol\x09atheist\x0ao\x09🕉️\x09om\x09hindu\x20religion\x0ao\x09✡️\x09star\x20of\x20david\x09jew\x20jewish\x20judaism\x20religion\x0ao\x09☸️\x09wheel\x20of\x20dharma\x09buddhist\x20religion\x0ao\x09☯️\x09yin\x20yang\x09difficult\x20lives\x20religion\x20tao\x20taoist\x20total\x20yinyang\x0ao\x09✝️\x09latin\x20cross\x09christ\x20christian\x20religion\x0ao\x09☦️\x09orthodox\x20cross\x09christian\x20religion\x0ao\x09☪️\x09star\x20and\x20crescent\x09islam\x20muslim\x20ramadan\x20religion\x0ao\x09☮️\x09peace\x20symbol\x09healing\x20peaceful\x0ao\x09🕎\x09menorah\x09candelabrum\x20candlestick\x20hanukkah\x20jewish\x20judaism\x20religion\x0ao\x09🔯\x09dotted\x20six\x20pointed\x20star\x09fortune\x20jewish\x20judaism\x0ao\x09🪯\x09khanda\x09deg\x20fateh\x20khalsa\x20religion\x20sikh\x20sikhism\x20tegh\x0ao\x09♈️\x09aries\x09horoscope\x20ram\x20zodiac\x0ao\x09♉️\x09taurus\x09bull\x20horoscope\x20ox\x20zodiac\x0ao\x09♊️\x09gemini\x09horoscope\x20twins\x20zodiac\x0ao\x09♋️\x09cancer\x09crab\x20horoscope\x20zodiac\x0ao\x09♌️\x09leo\x09horoscope\x20lion\x20zodiac\x0ao\x09♍️\x09virgo\x09horoscope\x20zodiac\x0ao\x09♎️\x09libra\x09balance\x20horoscope\x20justice\x20scales\x20zodiac\x0ao\x09♏️\x09scorpio\x09horoscope\x20scorpion\x20scorpius\x20zodiac\x0ao\x09♐️\x09sagittarius\x09archer\x20horoscope\x20zodiac\x0ao\x09♑️\x09capricorn\x09goat\x20horoscope\x20zodiac\x0ao\x09♒️\x09aquarius\x09bearer\x20horoscope\x20water\x20zodiac\x0ao\x09♓️\x09pisces\x09fish\x20horoscope\x20zodiac\x0ao\x09⛎️\x09ophiuchus\x09bearer\x20serpent\x20snake\x20zodiac\x0ao\x09🔀\x09shuffle\x20tracks\x20button\x09arrow\x20crossed\x20twisted\x20rightwards\x20arrows\x0ao\x09🔁\x09repeat\x20button\x09arrow\x20clockwise\x0ao\x09🔂\x09repeat\x20single\x20button\x09arrow\x20clockwise\x20once\x20one\x0ao\x09▶️\x09play\x20button\x09arrow\x20right\x20triangle\x20forward\x0ao\x09⏩️\x09fast\x20forward\x20button\x09arrow\x20double\x0ao\x09⏭️\x09next\x20track\x20button\x09arrow\x20scene\x20triangle\x0ao\x09⏯️\x09play\x20or\x20pause\x20button\x09arrow\x20right\x20triangle\x0ao\x09◀️\x09reverse\x20button\x09arrow\x20left\x20triangle\x20backward\x0ao\x09⏪️\x09fast\x20reverse\x20button\x09arrow\x20double\x20rewind\x0ao\x09⏮️\x09last\x20track\x20button\x09arrow\x20previous\x20scene\x20triangle\x0ao\x09🔼\x09upwards\x20button\x09arrow\x20red\x20up\x20small\x0ao\x09⏫️\x09fast\x20up\x20button\x09arrow\x20double\x0ao\x09🔽\x09downwards\x20button\x09arrow\x20down\x20red\x20small\x0ao\x09⏬️\x09fast\x20down\x20button\x09arrow\x20double\x0ao\x09⏸️\x09pause\x20button\x09bar\x20double\x20vertical\x0ao\x09⏹️\x09stop\x20button\x09square\x0ao\x09⏺️\x09record\x20button\x09circle\x0ao\x09⏏️\x09eject\x20button\x09\x0ao\x09🎦\x09cinema\x09camera\x20film\x20movie\x0ao\x09🔅\x09dim\x20button\x09brightness\x20low\x0ao\x09🔆\x09bright\x20button\x09brightness\x20light\x20high\x0ao\x09📶\x09antenna\x20bars\x09bar\x20cell\x20communication\x20mobile\x20phone\x20signal\x20telephone\x20strength\x0ao\x09🛜\x09wireless\x09broadband\x20computer\x20connectivity\x20hotspot\x20internet\x20network\x20router\x20smartphone\x20wi\x20fi\x20wifi\x20wlan\x0ao\x09📳\x09vibration\x20mode\x09cell\x20communication\x20mobile\x20phone\x20telephone\x0ao\x09📴\x09mobile\x20phone\x20off\x09cell\x20telephone\x0ao\x09♀️\x09female\x20sign\x09woman\x0ao\x09♂️\x09male\x20sign\x09man\x0ao\x09⚧️\x09transgender\x20symbol\x09\x0ao\x09✖️\x09multiply\x09cancel\x20multiplication\x20sign\x20x\x20heavy\x0ao\x09➕️\x09plus\x09heavy\x20sign\x0ao\x09➖️\x09minus\x09heavy\x20math\x20sign\x0ao\x09➗️\x09divide\x09division\x20heavy\x20math\x20sign\x0ao\x09🟰\x09heavy\x20equals\x20sign\x09answer\x20equal\x20equality\x20math\x0ao\x09♾️\x09infinity\x09forever\x20unbounded\x20universal\x0ao\x09‼️\x09double\x20exclamation\x20mark\x09bangbang\x20punctuation\x0ao\x09⁉️\x09exclamation\x20question\x20mark\x09interrobang\x20punctuation\x0ao\x09❓️\x09red\x20question\x20mark\x09punctuation\x0ao\x09❔️\x09white\x20question\x20mark\x09outlined\x20punctuation\x20grey\x0ao\x09❕️\x09white\x20exclamation\x20mark\x09outlined\x20punctuation\x20grey\x0ao\x09❗️\x09red\x20exclamation\x20mark\x09punctuation\x20heavy\x0ao\x09〰️\x09wavy\x20dash\x09punctuation\x0ao\x09💱\x09currency\x20exchange\x09bank\x20money\x0ao\x09💲\x09heavy\x20dollar\x20sign\x09billion\x20cash\x20charge\x20currency\x20million\x20money\x20pay\x0ao\x09⚕️\x09medical\x20symbol\x09aesculapius\x20medicine\x20staff\x0ao\x09♻️\x09recycling\x20symbol\x09recycle\x0ao\x09⚜️\x09fleur\x20de\x20lis\x09knights\x0ao\x09🔱\x09trident\x20emblem\x09anchor\x20poseidon\x20ship\x20tool\x0ao\x09📛\x09name\x20badge\x09\x0ao\x09🔰\x09japanese\x20symbol\x20for\x20beginner\x09chevron\x20green\x20leaf\x20tool\x20yellow\x0ao\x09⭕️\x09hollow\x20red\x20circle\x09heavy\x20large\x20o\x0ao\x09✅️\x09check\x20mark\x20button\x09checked\x20checkmark\x20complete\x20completed\x20done\x20fixed\x20tick\x20white\x0ao\x09☑️\x09check\x20box\x20with\x20check\x09ballot\x20checked\x20done\x20off\x20tick\x0ao\x09✔️\x09check\x20mark\x09checked\x20checkmark\x20done\x20heavy\x20tick\x0ao\x09❌️\x09cross\x20mark\x09cancel\x20multiplication\x20multiply\x20x\x0ao\x09❎️\x09cross\x20mark\x20button\x09multiplication\x20multiply\x20square\x20x\x20negative\x20squared\x0ao\x09➰️\x09curly\x20loop\x09curl\x0ao\x09➿️\x09double\x20curly\x20loop\x09curl\x0ao\x09〽️\x09part\x20alternation\x20mark\x09\x0ao\x09✳️\x09eight\x20spoked\x20asterisk\x09\x0ao\x09✴️\x09eight\x20pointed\x20star\x09black\x0ao\x09❇️\x09sparkle\x09\x0ao\x09©️\x09copyright\x09c\x0ao\x09®️\x09registered\x09r\x0ao\x09™️\x09trade\x20mark\x09tm\x20trademark\x0ao\x09#️⃣\x09keycap\x09hash\x0ao\x09*️⃣\x09keycap\x09asterisk\x0ao\x090️⃣\x09keycap\x200\x09zero\x0ao\x091️⃣\x09keycap\x201\x09one\x0ao\x092️⃣\x09keycap\x202\x09two\x0ao\x093️⃣\x09keycap\x203\x09three\x0ao\x094️⃣\x09keycap\x204\x09four\x0ao\x095️⃣\x09keycap\x205\x09five\x0ao\x096️⃣\x09keycap\x206\x09six\x0ao\x097️⃣\x09keycap\x207\x09seven\x0ao\x098️⃣\x09keycap\x208\x09eight\x0ao\x099️⃣\x09keycap\x209\x09nine\x0ao\x09🔟\x09keycap\x2010\x09ten\x0ao\x09🔠\x09input\x20latin\x20uppercase\x09abcd\x20letters\x20capital\x0ao\x09🔡\x09input\x20latin\x20lowercase\x09abcd\x20letters\x0ao\x09🔢\x09input\x20numbers\x091234\x0ao\x09🔣\x09input\x20symbols\x09\x0ao\x09🔤\x09input\x20latin\x20letters\x09abc\x20alphabet\x0ao\x09🅰️\x09a\x20button\x20blood\x20type\x09\x0ao\x09🆎\x09ab\x20button\x20blood\x20type\x09\x0ao\x09🅱️\x09b\x20button\x20blood\x20type\x09\x0ao\x09🆑\x09cl\x20button\x09\x0ao\x09🆒\x09cool\x20button\x09\x0ao\x09🆓\x09free\x20button\x09\x0ao\x09ℹ️\x09information\x09i\x20source\x0ao\x09🆔\x09id\x20button\x09identity\x0ao\x09Ⓜ️\x09circled\x20m\x09circle\x0ao\x09🆕\x09new\x20button\x09\x0ao\x09🆖\x09ng\x20button\x09\x0ao\x09🅾️\x09o\x20button\x20blood\x20type\x09o2\x0ao\x09🆗\x09ok\x20button\x09okay\x0ao\x09🅿️\x09p\x20button\x09parking\x0ao\x09🆘\x09sos\x20button\x09help\x0ao\x09🆙\x09up\x20button\x09mark\x0ao\x09🆚\x09vs\x20button\x09versus\x0ao\x09🈁\x09japanese\x20here\x20button\x09katakana\x20koko\x0ao\x09🈂️\x09japanese\x20service\x20charge\x20button\x09katakana\x20sa\x0ao\x09🈷️\x09japanese\x20monthly\x20amount\x20button\x09ideograph\x20u6708\x0ao\x09🈶\x09japanese\x20not\x20free\x20of\x20charge\x20button\x09ideograph\x20u6709\x0ao\x09🈯️\x09japanese\x20reserved\x20button\x09ideograph\x20u6307\x0ao\x09🉐\x09japanese\x20bargain\x20button\x09ideograph\x20advantage\x0ao\x09🈹\x09japanese\x20discount\x20button\x09ideograph\x20u5272\x0ao\x09🈚️\x09japanese\x20free\x20of\x20charge\x20button\x09ideograph\x20u7121\x0ao\x09🈲\x09japanese\x20prohibited\x20button\x09ideograph\x20u7981\x0ao\x09🉑\x09japanese\x20acceptable\x20button\x09ideograph\x20accept\x0ao\x09🈸\x09japanese\x20application\x20button\x09ideograph\x20u7533\x0ao\x09🈴\x09japanese\x20passing\x20grade\x20button\x09ideograph\x20u5408\x0ao\x09🈳\x09japanese\x20vacancy\x20button\x09ideograph\x20u7a7a\x0ao\x09㊗️\x09japanese\x20congratulations\x20button\x09ideograph\x0ao\x09㊙️\x09japanese\x20secret\x20button\x09ideograph\x0ao\x09🈺\x09japanese\x20open\x20for\x20business\x20button\x09ideograph\x20u55b6\x0ao\x09🈵\x09japanese\x20no\x20vacancy\x20button\x09ideograph\x20u6e80\x0ao\x09🔴\x09red\x20circle\x09geometric\x0ao\x09🟠\x09orange\x20circle\x09\x0ao\x09🟡\x09yellow\x20circle\x09\x0ao\x09🟢\x09green\x20circle\x09\x0ao\x09🔵\x09blue\x20circle\x09geometric\x20large\x0ao\x09🟣\x09purple\x20circle\x09\x0ao\x09🟤\x09brown\x20circle\x09\x0ao\x09⚫️\x09black\x20circle\x09geometric\x0ao\x09⚪️\x09white\x20circle\x09geometric\x0ao\x09🟥\x09red\x20square\x09card\x20penalty\x0ao\x09🟧\x09orange\x20square\x09\x0ao\x09🟨\x09yellow\x20square\x09card\x20penalty\x0ao\x09🟩\x09green\x20square\x09\x0ao\x09🟦\x09blue\x20square\x09\x0ao\x09🟪\x09purple\x20square\x09\x0ao\x09🟫\x09brown\x20square\x09\x0ao\x09⬛️\x09black\x20large\x20square\x09geometric\x0ao\x09⬜️\x09white\x20large\x20square\x09geometric\x0ao\x09◼️\x09black\x20medium\x20square\x09geometric\x0ao\x09◻️\x09white\x20medium\x20square\x09geometric\x0ao\x09◾️\x09black\x20medium\x20small\x20square\x09geometric\x0ao\x09◽️\x09white\x20medium\x20small\x20square\x09geometric\x0ao\x09▪️\x09black\x20small\x20square\x09geometric\x0ao\x09▫️\x09white\x20small\x20square\x09geometric\x0ao\x09🔶\x09large\x20orange\x20diamond\x09geometric\x0ao\x09🔷\x09large\x20blue\x20diamond\x09geometric\x0ao\x09🔸\x09small\x20orange\x20diamond\x09geometric\x0ao\x09🔹\x09small\x20blue\x20diamond\x09geometric\x0ao\x09🔺\x09red\x20triangle\x20pointed\x20up\x09geometric\x20small\x0ao\x09🔻\x09red\x20triangle\x20pointed\x20down\x09geometric\x20small\x0ao\x09💠\x09diamond\x20with\x20a\x20dot\x09comic\x20geometric\x20shape\x20inside\x0ao\x09🔘\x09radio\x20button\x09geometric\x0ao\x09🔳\x09white\x20square\x20button\x09geometric\x20outlined\x0ao\x09🔲\x09black\x20square\x20button\x09geometric\x0ag\x09🏁\x09chequered\x20flag\x09checkered\x20finish\x20flags\x20game\x20race\x20racing\x20sport\x20win\x0ag\x09🚩\x09triangular\x20flag\x09construction\x20golf\x20post\x20on\x0ag\x09🎌\x09crossed\x20flags\x09celebration\x20cross\x20japanese\x0ag\x09🏴\x09black\x20flag\x09waving\x0ag\x09🏳️\x09white\x20flag\x09waving\x0ag\x09🏳️‍🌈\x09rainbow\x20flag\x09bisexual\x20gay\x20genderqueer\x20glbt\x20glbtq\x20lesbian\x20lgbt\x20lgbtq\x20lgbtqia\x20pride\x20queer\x20trans\x20transgender\x0ag\x09🏳️‍⚧️\x09transgender\x20flag\x09blue\x20light\x20pink\x20white\x0ag\x09🏴‍☠️\x09pirate\x20flag\x09jolly\x20plunder\x20roger\x20treasure\x0ag\x09🇦🇨\x09flag\x20ascension\x20island\x09ac\x0ag\x09🇦🇩\x09flag\x20andorra\x09ad\x0ag\x09🇦🇪\x09flag\x20united\x20arab\x20emirates\x09ae\x0ag\x09🇦🇫\x09flag\x20afghanistan\x09af\x0ag\x09🇦🇬\x09flag\x20antigua\x20barbuda\x09ag\x0ag\x09🇦🇮\x09flag\x20anguilla\x09ai\x0ag\x09🇦🇱\x09flag\x20albania\x09al\x0ag\x09🇦🇲\x09flag\x20armenia\x09am\x0ag\x09🇦🇴\x09flag\x20angola\x09ao\x0ag\x09🇦🇶\x09flag\x20antarctica\x09aq\x0ag\x09🇦🇷\x09flag\x20argentina\x09ar\x0ag\x09🇦🇸\x09flag\x20american\x20samoa\x09as\x0ag\x09🇦🇹\x09flag\x20austria\x09at\x0ag\x09🇦🇺\x09flag\x20australia\x09au\x0ag\x09🇦🇼\x09flag\x20aruba\x09aw\x0ag\x09🇦🇽\x09flag\x20land\x20islands\x09ax\x20aland\x0ag\x09🇦🇿\x09flag\x20azerbaijan\x09az\x0ag\x09🇧🇦\x09flag\x20bosnia\x20herzegovina\x09ba\x0ag\x09🇧🇧\x09flag\x20barbados\x09bb\x0ag\x09🇧🇩\x09flag\x20bangladesh\x09bd\x0ag\x09🇧🇪\x09flag\x20belgium\x09be\x0ag\x09🇧🇫\x09flag\x20burkina\x20faso\x09bf\x0ag\x09🇧🇬\x09flag\x20bulgaria\x09bg\x0ag\x09🇧🇭\x09flag\x20bahrain\x09bh\x0ag\x09🇧🇮\x09flag\x20burundi\x09bi\x0ag\x09🇧🇯\x09flag\x20benin\x09bj\x0ag\x09🇧🇱\x09flag\x20st\x20barth\x20lemy\x09bl\x20barthelemy\x0ag\x09🇧🇲\x09flag\x20bermuda\x09bm\x0ag\x09🇧🇳\x09flag\x20brunei\x09bn\x0ag\x09🇧🇴\x09flag\x20bolivia\x09bo\x0ag\x09🇧🇶\x09flag\x20caribbean\x20netherlands\x09bq\x0ag\x09🇧🇷\x09flag\x20brazil\x09br\x0ag\x09🇧🇸\x09flag\x20bahamas\x09bs\x0ag\x09🇧🇹\x09flag\x20bhutan\x09bt\x0ag\x09🇧🇻\x09flag\x20bouvet\x20island\x09bv\x0ag\x09🇧🇼\x09flag\x20botswana\x09bw\x0ag\x09🇧🇾\x09flag\x20belarus\x09by\x0ag\x09🇧🇿\x09flag\x20belize\x09bz\x0ag\x09🇨🇦\x09flag\x20canada\x09ca\x0ag\x09🇨🇨\x09flag\x20cocos\x20keeling\x20islands\x09cc\x0ag\x09🇨🇩\x09flag\x20congo\x20kinshasa\x09cd\x0ag\x09🇨🇫\x09flag\x20central\x20african\x20republic\x09cf\x0ag\x09🇨🇬\x09flag\x20congo\x20brazzaville\x09cg\x0ag\x09🇨🇭\x09flag\x20switzerland\x09ch\x0ag\x09🇨🇮\x09flag\x20c\x20te\x20d\x20ivoire\x09ci\x20cote\x20divoire\x0ag\x09🇨🇰\x09flag\x20cook\x20islands\x09ck\x0ag\x09🇨🇱\x09flag\x20chile\x09cl\x0ag\x09🇨🇲\x09flag\x20cameroon\x09cm\x0ag\x09🇨🇳\x09flag\x20china\x09cn\x0ag\x09🇨🇴\x09flag\x20colombia\x09co\x0ag\x09🇨🇵\x09flag\x20clipperton\x20island\x09cp\x0ag\x09🇨🇷\x09flag\x20costa\x20rica\x09cr\x0ag\x09🇨🇺\x09flag\x20cuba\x09cu\x0ag\x09🇨🇻\x09flag\x20cape\x20verde\x09cv\x0ag\x09🇨🇼\x09flag\x20cura\x20ao\x09cw\x20curacao\x0ag\x09🇨🇽\x09flag\x20christmas\x20island\x09cx\x0ag\x09🇨🇾\x09flag\x20cyprus\x09cy\x0ag\x09🇨🇿\x09flag\x20czechia\x09cz\x20czech\x20republic\x0ag\x09🇩🇪\x09flag\x20germany\x09de\x0ag\x09🇩🇬\x09flag\x20diego\x20garcia\x09dg\x0ag\x09🇩🇯\x09flag\x20djibouti\x09dj\x0ag\x09🇩🇰\x09flag\x20denmark\x09dk\x0ag\x09🇩🇲\x09flag\x20dominica\x09dm\x0ag\x09🇩🇴\x09flag\x20dominican\x20republic\x09do\x0ag\x09🇩🇿\x09flag\x20algeria\x09dz\x0ag\x09🇪🇦\x09flag\x20ceuta\x20melilla\x09ea\x0ag\x09🇪🇨\x09flag\x20ecuador\x09ec\x0ag\x09🇪🇪\x09flag\x20estonia\x09ee\x0ag\x09🇪🇬\x09flag\x20egypt\x09eg\x0ag\x09🇪🇭\x09flag\x20western\x20sahara\x09eh\x0ag\x09🇪🇷\x09flag\x20eritrea\x09er\x0ag\x09🇪🇸\x09flag\x20spain\x09es\x0ag\x09🇪🇹\x09flag\x20ethiopia\x09et\x0ag\x09🇪🇺\x09flag\x20european\x20union\x09eu\x0ag\x09🇫🇮\x09flag\x20finland\x09fi\x0ag\x09🇫🇯\x09flag\x20fiji\x09fj\x0ag\x09🇫🇰\x09flag\x20falkland\x20islands\x09fk\x0ag\x09🇫🇲\x09flag\x20micronesia\x09fm\x0ag\x09🇫🇴\x09flag\x20faroe\x20islands\x09fo\x0ag\x09🇫🇷\x09flag\x20france\x09fr\x0ag\x09🇬🇦\x09flag\x20gabon\x09ga\x0ag\x09🇬🇧\x09flag\x20united\x20kingdom\x09gb\x20uk\x0ag\x09🇬🇩\x09flag\x20grenada\x09gd\x0ag\x09🇬🇪\x09flag\x20georgia\x09ge\x0ag\x09🇬🇫\x09flag\x20french\x20guiana\x09gf\x0ag\x09🇬🇬\x09flag\x20guernsey\x09gg\x0ag\x09🇬🇭\x09flag\x20ghana\x09gh\x0ag\x09🇬🇮\x09flag\x20gibraltar\x09gi\x0ag\x09🇬🇱\x09flag\x20greenland\x09gl\x0ag\x09🇬🇲\x09flag\x20gambia\x09gm\x0ag\x09🇬🇳\x09flag\x20guinea\x09gn\x0ag\x09🇬🇵\x09flag\x20guadeloupe\x09gp\x0ag\x09🇬🇶\x09flag\x20equatorial\x20guinea\x09gq\x0ag\x09🇬🇷\x09flag\x20greece\x09gr\x0ag\x09🇬🇸\x09flag\x20south\x20georgia\x20south\x20sandwich\x20islands\x09gs\x0ag\x09🇬🇹\x09flag\x20guatemala\x09gt\x0ag\x09🇬🇺\x09flag\x20guam\x09gu\x0ag\x09🇬🇼\x09flag\x20guinea\x20bissau\x09gw\x0ag\x09🇬🇾\x09flag\x20guyana\x09gy\x0ag\x09🇭🇰\x09flag\x20hong\x20kong\x20sar\x20china\x09hk\x0ag\x09🇭🇲\x09flag\x20heard\x20mcdonald\x20islands\x09hm\x0ag\x09🇭🇳\x09flag\x20honduras\x09hn\x0ag\x09🇭🇷\x09flag\x20croatia\x09hr\x0ag\x09🇭🇹\x09flag\x20haiti\x09ht\x0ag\x09🇭🇺\x09flag\x20hungary\x09hu\x0ag\x09🇮🇨\x09flag\x20canary\x20islands\x09ic\x0ag\x09🇮🇩\x09flag\x20indonesia\x09id\x0ag\x09🇮🇪\x09flag\x20ireland\x09ie\x0ag\x09🇮🇱\x09flag\x20israel\x09il\x0ag\x09🇮🇲\x09flag\x20isle\x20of\x20man\x09im\x0ag\x09🇮🇳\x09flag\x20india\x09in\x0ag\x09🇮🇴\x09flag\x20british\x20indian\x20ocean\x20territory\x09io\x0ag\x09🇮🇶\x09flag\x20iraq\x09iq\x0ag\x09🇮🇷\x09flag\x20iran\x09ir\x0ag\x09🇮🇸\x09flag\x20iceland\x09is\x0ag\x09🇮🇹\x09flag\x20italy\x09it\x0ag\x09🇯🇪\x09flag\x20jersey\x09je\x0ag\x09🇯🇲\x09flag\x20jamaica\x09jm\x0ag\x09🇯🇴\x09flag\x20jordan\x09jo\x0ag\x09🇯🇵\x09flag\x20japan\x09jp\x0ag\x09🇰🇪\x09flag\x20kenya\x09ke\x0ag\x09🇰🇬\x09flag\x20kyrgyzstan\x09kg\x0ag\x09🇰🇭\x09flag\x20cambodia\x09kh\x0ag\x09🇰🇮\x09flag\x20kiribati\x09ki\x0ag\x09🇰🇲\x09flag\x20comoros\x09km\x0ag\x09🇰🇳\x09flag\x20st\x20kitts\x20nevis\x09kn\x0ag\x09🇰🇵\x09flag\x20north\x20korea\x09kp\x0ag\x09🇰🇷\x09flag\x20south\x20korea\x09kr\x0ag\x09🇰🇼\x09flag\x20kuwait\x09kw\x0ag\x09🇰🇾\x09flag\x20cayman\x20islands\x09ky\x0ag\x09🇰🇿\x09flag\x20kazakhstan\x09kz\x0ag\x09🇱🇦\x09flag\x20laos\x09la\x0ag\x09🇱🇧\x09flag\x20lebanon\x09lb\x0ag\x09🇱🇨\x09flag\x20st\x20lucia\x09lc\x0ag\x09🇱🇮\x09flag\x20liechtenstein\x09li\x0ag\x09🇱🇰\x09flag\x20sri\x20lanka\x09lk\x0ag\x09🇱🇷\x09flag\x20liberia\x09lr\x0ag\x09🇱🇸\x09flag\x20lesotho\x09ls\x0ag\x09🇱🇹\x09flag\x20lithuania\x09lt\x0ag\x09🇱🇺\x09flag\x20luxembourg\x09lu\x0ag\x09🇱🇻\x09flag\x20latvia\x09lv\x0ag\x09🇱🇾\x09flag\x20libya\x09ly\x0ag\x09🇲🇦\x09flag\x20morocco\x09ma\x0ag\x09🇲🇨\x09flag\x20monaco\x09mc\x0ag\x09🇲🇩\x09flag\x20moldova\x09md\x0ag\x09🇲🇪\x09flag\x20montenegro\x09me\x0ag\x09🇲🇫\x09flag\x20st\x20martin\x09mf\x0ag\x09🇲🇬\x09flag\x20madagascar\x09mg\x0ag\x09🇲🇭\x09flag\x20marshall\x20islands\x09mh\x0ag\x09🇲🇰\x09flag\x20north\x20macedonia\x09mk\x0ag\x09🇲🇱\x09flag\x20mali\x09ml\x0ag\x09🇲🇲\x09flag\x20myanmar\x20burma\x09mm\x0ag\x09🇲🇳\x09flag\x20mongolia\x09mn\x0ag\x09🇲🇴\x09flag\x20macao\x20sar\x20china\x09mo\x20macau\x0ag\x09🇲🇵\x09flag\x20northern\x20mariana\x20islands\x09mp\x0ag\x09🇲🇶\x09flag\x20martinique\x09mq\x0ag\x09🇲🇷\x09flag\x20mauritania\x09mr\x0ag\x09🇲🇸\x09flag\x20montserrat\x09ms\x0ag\x09🇲🇹\x09flag\x20malta\x09mt\x0ag\x09🇲🇺\x09flag\x20mauritius\x09mu\x0ag\x09🇲🇻\x09flag\x20maldives\x09mv\x0ag\x09🇲🇼\x09flag\x20malawi\x09mw\x0ag\x09🇲🇽\x09flag\x20mexico\x09mx\x0ag\x09🇲🇾\x09flag\x20malaysia\x09my\x0ag\x09🇲🇿\x09flag\x20mozambique\x09mz\x0ag\x09🇳🇦\x09flag\x20namibia\x09na\x0ag\x09🇳🇨\x09flag\x20new\x20caledonia\x09nc\x0ag\x09🇳🇪\x09flag\x20niger\x09ne\x0ag\x09🇳🇫\x09flag\x20norfolk\x20island\x09nf\x0ag\x09🇳🇬\x09flag\x20nigeria\x09ng\x0ag\x09🇳🇮\x09flag\x20nicaragua\x09ni\x0ag\x09🇳🇱\x09flag\x20netherlands\x09nl\x0ag\x09🇳🇴\x09flag\x20norway\x09no\x0ag\x09🇳🇵\x09flag\x20nepal\x09np\x0ag\x09🇳🇷\x09flag\x20nauru\x09nr\x0ag\x09🇳🇺\x09flag\x20niue\x09nu\x0ag\x09🇳🇿\x09flag\x20new\x20zealand\x09nz\x0ag\x09🇴🇲\x09flag\x20oman\x09om\x0ag\x09🇵🇦\x09flag\x20panama\x09pa\x0ag\x09🇵🇪\x09flag\x20peru\x09pe\x0ag\x09🇵🇫\x09flag\x20french\x20polynesia\x09pf\x0ag\x09🇵🇬\x09flag\x20papua\x20new\x20guinea\x09pg\x0ag\x09🇵🇭\x09flag\x20philippines\x09ph\x0ag\x09🇵🇰\x09flag\x20pakistan\x09pk\x0ag\x09🇵🇱\x09flag\x20poland\x09pl\x0ag\x09🇵🇲\x09flag\x20st\x20pierre\x20miquelon\x09pm\x0ag\x09🇵🇳\x09flag\x20pitcairn\x20islands\x09pn\x0ag\x09🇵🇷\x09flag\x20puerto\x20rico\x09pr\x0ag\x09🇵🇸\x09flag\x20palestinian\x20territories\x09ps\x0ag\x09🇵🇹\x09flag\x20portugal\x09pt\x0ag\x09🇵🇼\x09flag\x20palau\x09pw\x0ag\x09🇵🇾\x09flag\x20paraguay\x09py\x0ag\x09🇶🇦\x09flag\x20qatar\x09qa\x0ag\x09🇷🇪\x09flag\x20r\x20union\x09re\x20reunion\x0ag\x09🇷🇴\x09flag\x20romania\x09ro\x0ag\x09🇷🇸\x09flag\x20serbia\x09rs\x0ag\x09🇷🇺\x09flag\x20russia\x09ru\x0ag\x09🇷🇼\x09flag\x20rwanda\x09rw\x0ag\x09🇸🇦\x09flag\x20saudi\x20arabia\x09sa\x0ag\x09🇸🇧\x09flag\x20solomon\x20islands\x09sb\x0ag\x09🇸🇨\x09flag\x20seychelles\x09sc\x0ag\x09🇸🇩\x09flag\x20sudan\x09sd\x0ag\x09🇸🇪\x09flag\x20sweden\x09se\x0ag\x09🇸🇬\x09flag\x20singapore\x09sg\x0ag\x09🇸🇭\x09flag\x20st\x20helena\x09sh\x0ag\x09🇸🇮\x09flag\x20slovenia\x09si\x0ag\x09🇸🇯\x09flag\x20svalbard\x20jan\x20mayen\x09sj\x0ag\x09🇸🇰\x09flag\x20slovakia\x09sk\x0ag\x09🇸🇱\x09flag\x20sierra\x20leone\x09sl\x0ag\x09🇸🇲\x09flag\x20san\x20marino\x09sm\x0ag\x09🇸🇳\x09flag\x20senegal\x09sn\x0ag\x09🇸🇴\x09flag\x20somalia\x09so\x0ag\x09🇸🇷\x09flag\x20suriname\x09sr\x0ag\x09🇸🇸\x09flag\x20south\x20sudan\x09ss\x0ag\x09🇸🇹\x09flag\x20s\x20o\x20tom\x20pr\x20ncipe\x09st\x20sao\x20tome\x20principe\x0ag\x09🇸🇻\x09flag\x20el\x20salvador\x09sv\x0ag\x09🇸🇽\x09flag\x20sint\x20maarten\x09sx\x0ag\x09🇸🇾\x09flag\x20syria\x09sy\x0ag\x09🇸🇿\x09flag\x20eswatini\x09sz\x20swaziland\x0ag\x09🇹🇦\x09flag\x20tristan\x20da\x20cunha\x09ta\x0ag\x09🇹🇨\x09flag\x20turks\x20caicos\x20islands\x09tc\x0ag\x09🇹🇩\x09flag\x20chad\x09td\x0ag\x09🇹🇫\x09flag\x20french\x20southern\x20territories\x09tf\x0ag\x09🇹🇬\x09flag\x20togo\x09tg\x0ag\x09🇹🇭\x09flag\x20thailand\x09th\x0ag\x09🇹🇯\x09flag\x20tajikistan\x09tj\x0ag\x09🇹🇰\x09flag\x20tokelau\x09tk\x0ag\x09🇹🇱\x09flag\x20timor\x20leste\x09tl\x0ag\x09🇹🇲\x09flag\x20turkmenistan\x09tm\x0ag\x09🇹🇳\x09flag\x20tunisia\x09tn\x0ag\x09🇹🇴\x09flag\x20tonga\x09to\x0ag\x09🇹🇷\x09flag\x20t\x20rkiye\x09tr\x0ag\x09🇹🇹\x09flag\x20trinidad\x20tobago\x09tt\x0ag\x09🇹🇻\x09flag\x20tuvalu\x09tv\x0ag\x09🇹🇼\x09flag\x20taiwan\x09tw\x0ag\x09🇹🇿\x09flag\x20tanzania\x09tz\x0ag\x09🇺🇦\x09flag\x20ukraine\x09ua\x0ag\x09🇺🇬\x09flag\x20uganda\x09ug\x0ag\x09🇺🇲\x09flag\x20u\x20s\x20outlying\x20islands\x09um\x20us\x0ag\x09🇺🇳\x09flag\x20united\x20nations\x09un\x0ag\x09🇺🇸\x09flag\x20united\x20states\x09us\x0ag\x09🇺🇾\x09flag\x20uruguay\x09uy\x0ag\x09🇺🇿\x09flag\x20uzbekistan\x09uz\x0ag\x09🇻🇦\x09flag\x20vatican\x20city\x09va\x0ag\x09🇻🇨\x09flag\x20st\x20vincent\x20grenadines\x09vc\x0ag\x09🇻🇪\x09flag\x20venezuela\x09ve\x0ag\x09🇻🇬\x09flag\x20british\x20virgin\x20islands\x09vg\x0ag\x09🇻🇮\x09flag\x20u\x20s\x20virgin\x20islands\x09vi\x20us\x0ag\x09🇻🇳\x09flag\x20vietnam\x09vn\x0ag\x09🇻🇺\x09flag\x20vanuatu\x09vu\x0ag\x09🇼🇫\x09flag\x20wallis\x20futuna\x09wf\x0ag\x09🇼🇸\x09flag\x20samoa\x09ws\x0ag\x09🇽🇰\x09flag\x20kosovo\x09xk\x0ag\x09🇾🇪\x09flag\x20yemen\x09ye\x0ag\x09🇾🇹\x09flag\x20mayotte\x09yt\x0ag\x09🇿🇦\x09flag\x20south\x20africa\x09za\x0ag\x09🇿🇲\x09flag\x20zambia\x09zm\x0ag\x09🇿🇼\x09flag\x20zimbabwe\x09zw\x0ag\x09🏴󠁧󠁢󠁥󠁮󠁧󠁿\x09flag\x20england\x09gbeng\x0ag\x09🏴󠁧󠁢󠁳󠁣󠁴󠁿\x09flag\x20scotland\x09gbsct\x0ag\x09🏴󠁧󠁢󠁷󠁬󠁳󠁿\x09flag\x20wales\x09gbwls','abs','[class*=\x22dialog\x22\x20i]','z-index','WpWeD','mWrlQ','crossed\x20swords\x20battle','#D98A1C','holiday','ooiPc','EZukN','Food','form,\x20.mp-chat-form','):not(.mp-emoji-toggle),\x0a\x20\x20\x20\x20\x20\x20\x20\x20#bottom-nav','dotted\x20line\x20face\x20invisible\x20hidden','height','mode','yeZSF','wrapped\x20present\x20gift\x20birthday','backgroundHex','bird','#B4B2AC','border-style','WEjwc','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Saturation\x20kept\x20low\x20so\x20the\x20game\x20behind\x20isn\x27t\x20exaggerated.\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20-webkit-backdrop-filter:\x20blur(16px)\x20saturate(115%)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20backdrop-filter:\x20blur(16px)\x20saturate(115%)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20#000000\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x208px\x2024px\x20rgba(0,\x200,\x200,\x200.14)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20#phone-pad-chat.mp-chat','SELECT',':not(#pad-spawn-hint):not(#pad-spawn-hint\x20*)','svg,\x20i,\x20[class*=\x22icon\x22\x20i]','[data-mp-rate=\x22up\x22]',':scope\x20>\x20.mp-bubble-speaker,\x20.mp-bubble-speaker,\x20[class*=\x22speaker\x22\x20i],\x20[class*=\x22sender\x22\x20i],\x20[class*=\x22author\x22\x20i],\x20[class*=\x22name\x22\x20i]','attributeName','cat\x20face\x20kitten','\x20!important;\x20--mp-gloss-white:\x20',':scope\x20>\x20.mp-stacked-message.mp-whisper-message','AGGOr','hFyft','red\x20heart\x20love','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-bottom-width:\x200\x20!important;\x20margin-bottom:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-bottom-left-radius:\x200\x20!important;\x20border-bottom-right-radius:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20[data-mp-self-name=\x22true\x22]','lmao','setSelectionRange','rgba(','reefa','rxcHC','#edit-bar','\x20button:not(#','IaBXS',',\x20#phone-pad-chat','star','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20color:\x20','EZScp','display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;pointer-events:none;','background-origin','max-height','set','vKNNB','charcoal','test','PGtip','0|2|1|3|4','DIzNF','#12807D','#hud-xp-fill','squinting\x20face\x20with\x20tongue\x20playful','YcDPt',':active,\x20','#phone-pad-chat\x20','my-rooms-button','data-user','alignItems','lpiCr','UnihJ','emoji','poultry\x20leg\x20chicken','swiss','\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log::-webkit-scrollbar-track,\x20#phone-chat\x20.mp-chat-log::-webkit-scrollbar-track,\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20[class*=\x22chat-log\x22\x20i]::-webkit-scrollbar-track,\x20#phone-chat\x20[class*=\x22chat-log\x22\x20i]::-webkit-scrollbar-track,\x0a\x20\x20\x20\x20\x20\x20.mp-ios-faces-grid::-webkit-scrollbar-track\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20','#settings-button','\x20!important;\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20border:\x200\x20!important;\x20border-color:\x20transparent\x20!important;\x20box-shadow:\x20none\x20!important;\x20outline:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20cursor:\x20pointer\x20!important;\x20font-family:\x20system-ui,\x20-apple-system,\x20sans-serif\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#','2px\x20solid\x20#FFFFFF','1513752GzIyOf','[id*=\x22message\x22\x20i]','input:not([type=\x22color\x22]),\x20textarea','inner','1px\x20solid\x20#000000','flushed\x20face\x20embarrassed\x20shy','syMOe','TFBSW','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20','custom','VtjCK','hamburger\x20burger\x20food','NYIFS','GeLMw','hUYlq','mp-theme-label','pxfAR','meat\x20on\x20bone','GCANI','cards','matches','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20#DA3633\x20!important;\x20background-color:\x20#DA3633\x20!important;\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20border:\x201px\x20solid\x20#000000\x20!important;\x20outline:\x20none\x20!important;\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20','animation',',\x20[class*=\x22emoji\x22\x20i],\x20form,\x20input,\x20textarea','\x20!important;\x20color:\x20#FFFFFF\x20!important;\x20border:\x201px\x20solid\x20#000000\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20font-size:\x2011px\x20!important;\x20font-weight:\x20700\x20!important;\x20cursor:\x20pointer\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#','preset','disappointed\x20face\x20sad','10826190HQlDHc','\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log::-webkit-scrollbar-thumb,\x20#phone-chat\x20.mp-chat-log::-webkit-scrollbar-thumb,\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20[class*=\x22chat-log\x22\x20i]::-webkit-scrollbar-thumb,\x20#phone-chat\x20[class*=\x22chat-log\x22\x20i]::-webkit-scrollbar-thumb,\x0a\x20\x20\x20\x20\x20\x20.mp-ios-faces-grid::-webkit-scrollbar-thumb\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20','bad','doughnut\x20donut\x20sweet','tGAAP','now','Lock','airplane\x20flight\x20travel',',\x20#bottom-nav','stroke-width','zFWfP','neutral\x20face\x20meh\x20straight','mpNightShiftRunning','font-weight','WVvnm','ntjnt','rzzuw','2|4|3|1|0','page','1px\x20solid\x20#555555','NCefU','pfkco','qxuRh','cMLia','clinking\x20beer\x20mugs\x20cheers','list','#phone-chat\x20','nnrQd','DYTuc','fullscreenElement','\x20{\x20border-color:\x20','mexican','soft\x20ice\x20cream\x20dessert','type','rhqym','#top-hud','RNgoH','glow','PvVVV','all','#edit-mode-button','.mp-ios-faces-grid','lock','6px','[aria-current=\x22page\x22]','down','face\x20with\x20open\x20mouth\x20surprised\x20gasp',',\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log\x20[data-mp-w]','miplanet_emoji_recents_v1','quiet','gap','mpIsDragging','button,\x20[role=\x22button\x22]','kUIQp','appendChild','chicken','DbkpG','data-mp-w','.mp-emoji-search-wrap,\x20.mp-emoji-picker,\x20#mp-emoji-picker,\x20.emoji-picker,\x20.mp-emoji-panel,\x20.emoji-panel','[role=\x22dialog\x22]','Hamcf','bottom-nav','.mp-chat-log\x20[class*=\x22whisper\x22\x20i],\x20.mp-whisper-target','selectionStart','__mpNavEditVisibilityWatchdog22107','nBVIw','mp-pad-chat-title','measureCards',':not(#pad-link-door):not(#pad-link-door\x20*)','color','dog\x20face\x20puppy','visible','.active','BCfOp','smiling\x20face\x20with\x20tear\x20bittersweet','oWaMB','spanish','getComputedStyle','mp-color-wheel-input','toLowerCase','\x20.nav-button:hover,\x0a\x20\x20\x20\x20\x20\x20#bottom-nav','black\x20heart\x20dark\x20love',';cursor:pointer;box-shadow:none;','\x20!important;\x20border:\x201px\x20solid\x20#000000\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x20outline:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#corner-tools-toggle',',\x0a\x20\x20\x20\x20\x20\x20[data-mp-self-name=\x22true\x22]','85869OUElaA','lsjIw','__mpChoose','aecqh','emgcu','paddingLeft','class','qGpaK','SsAoK',',\x20#bottom-nav.mp-nav-scrollable','\x20[class*=\x22name\x22\x20i]:not(.mp-bubble-speaker)','forEach','#B8C5F5',':not(#edit-bar-header):not(#edit-bar-header\x20*)','button','getItem','[id*=\x22popup\x22\x20i]','attributes','face\x20with\x20diagonal\x20mouth\x20unsure\x20meh','#currency-hud\x20button','text','data-emoji','\x0a\x20\x20\x20\x20\x20\x20#navigation-toggle:not([data-mp-position-ready=\x22true\x22])\x20{\x20visibility:\x20hidden\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#top-hud',',\x0a\x20\x20\x20\x20\x20\x20.mp-ios-faces-grid\x20>\x20div.mp-emoji-section-label.mp-emoji-section-label\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20','pSatY','VWAZR','data-sender','orange','pointerup','#A8E6CF','button,\x20[role=\x22button\x22],\x20a','1px\x20solid\x20','contains','drooling\x20face\x20hungry\x20drool','XFvwo','body','min-height','\x20!important;\x20opacity:\x200.7\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20','solid','gift','oNNau','Set\x20theme\x20color\x20to\x20','no-repeat','glass','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20display:\x20block\x20!important;\x20width:\x20auto\x20!important;\x20max-width:\x20100%\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20margin:\x200\x20!important;\x20padding:\x207px\x2010px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20#4A1014\x20!important;\x20background-color:\x20#4A1014\x20!important;\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20border:\x201px\x20solid\x20#E04848\x20!important;\x20border-radius:\x208px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-sizing:\x20border-box\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20.mp-bubble.mp-message-stack\x20.mp-stacked-message.mp-whisper-message','whcXj','nIRJQ','#C8B6F8','oUdxh','):not(.mp-emoji-toggle),\x0a\x20\x20\x20\x20\x20\x20#bottom-nav','observe','\x20!important;\x20border-radius:\x208px\x20!important;\x20overflow:\x20hidden\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat','\x20!important;\x20border-radius:\x208px\x20!important;\x20min-height:\x2024px\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log::-webkit-scrollbar-thumb:hover,\x20#phone-chat\x20.mp-chat-log::-webkit-scrollbar-thumb:hover,\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20[class*=\x22chat-log\x22\x20i]::-webkit-scrollbar-thumb:hover,\x20#phone-chat\x20[class*=\x22chat-log\x22\x20i]::-webkit-scrollbar-thumb:hover,\x0a\x20\x20\x20\x20\x20\x20.mp-ios-faces-grid::-webkit-scrollbar-thumb:hover\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20','[class*=\x22player-preview\x22\x20i]','button,\x20[role=\x22button\x22],\x20input[type=\x22button\x22],\x20input[type=\x22submit\x22]','ZXgAd','MiZco','#bottom-nav-backdrop,\x20#nav-backdrop,\x20#bottom-bar,\x20[id*=\x22bottom-nav\x22\x20i][id*=\x22wrap\x22\x20i],\x20[id*=\x22bottom-nav\x22\x20i][id*=\x22bg\x22\x20i],\x20[class*=\x22bottom-nav\x22\x20i][id*=\x22wrap\x22\x20i],\x20[class*=\x22bottom-nav\x22\x20i][id*=\x22bg\x22\x20i]','.mp-emoji-search-wrap','joySR','vYPte','hostname','[id*=\x22edit-mode\x22\x20i]','h1,\x20h2,\x20h3,\x20h4,\x20h5,\x20h6,\x20label,\x20p,\x20span,\x20div','8px\x208px\x200\x200','hQEqm','2px\x202px\x208px\x208px','ZBPGb',',\x20#player-hud-card\x20.hud-card\x20*','.emoji-picker','worried\x20face\x20concerned','parentElement','#player-hud-card\x20.hud-card','MJBUO','navigation-toggle','XgsYA','OeWdF','backgroundColor','rgba(255,\x20255,\x20255,\x200.16)','[class*=\x22chat\x22\x20i]','\x20!important;\x20box-shadow:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-chat','overflow-y','stopImmediatePropagation','lpWtU',':not(#pad-remove-item):not(#pad-remove-item\x20*)','hKcHX','constructor','OdJxo','__MP_AUTHOR_BANNER_SHOWN__','\x20{\x20display:\x20flex\x20!important;\x20align-items:\x20center\x20!important;\x20gap:\x208px\x20!important;\x20padding:\x208px\x20!important;\x20border-top:\x201px\x20solid\x20','data-mp-position-ready','addEventListener','\x20.mp-swatch-btn[data-active=\x22true\x22]\x20{\x20border:\x202px\x20solid\x20#FFFFFF\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#','[id*=\x22level-card\x22\x20i]','border-bottom-width','lTuaD','MOAzu','video\x20game\x20controller\x20gaming','.room-vote-down',',\x0a\x20\x20\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20textarea','money\x20mouth\x20face\x20rich\x20dollar\x20cash','TEPRj','handshake\x20deal\x20agreement','heart\x20on\x20fire\x20passion\x20love','ewNsU','\x20!important;\x20background-color:\x20','\x20.emoji-item','overflow-x','Close','data-message-type','CXbiR','length','AwsUf','uiLeJ','margin','__mpRoomEditToggleHandler22107','AFJZZ','align-items','smiling\x20face\x20with\x20sunglasses\x20cool','AirxE','unicode','downcast\x20face\x20with\x20sweat\x20tired','#CDB8F5','input[type=\x22text\x22],\x20input:not([type=\x22hidden\x22]):not([type=\x22color\x22]):not([type=\x22checkbox\x22]):not([type=\x22radio\x22]):not([type=\x22search\x22]),\x20textarea','border-bottom-right-radius','\x0a\x20\x20\x20\x20\x20\x20/*\x20Emoji\x20section\x20labels:\x20charcoal\x20on\x20white,\x20light\x20gray\x20on\x20charcoal.\x20*/\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-ios-faces-grid\x20>\x20div.mp-emoji-section-label.mp-emoji-section-label','from','nXETz','sparkles\x20shine\x20glitter\x20magic','DkFvK','data-mp-self-name','\x20+\x20*','):not(.mp-emoji-toggle),\x20#phone-chat\x20button:not([data-mp-rate]):not(.mp-swatch-btn):not(#','#navigation-toggle:not([data-mp-position-ready=\x22true\x22])\x20{\x20visibility:\x20hidden\x20!important;\x20}','[class*=\x22emoji\x22\x20i]','RRcPC','data-mp-xs','IscMm','BMcju','\x20!important;\x0a\x20\x20\x20\x20\x20\x20}','flatMap','\x20*\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20-webkit-text-fill-color:\x20#FFFFFF\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20fill:\x20currentColor;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20\x22Pad\x20Chat\x22\x20and\x20the\x20Expand\x20/\x20Collapse\x20/\x20new-messages\x20buttons:\x20charcoal\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20text\x20and\x20outlines\x20on\x20the\x20charcoal\x20theme,\x20white\x20on\x20the\x20white\x20theme.\x20*/\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat#phone-pad-chat\x20>\x20header','\x0a\x0a\x20\x20\x20\x20\x20\x20/*\x20Scrollbars\x20are\x20hidden\x20only\x20on\x20this\x20script\x27s\x20own\x20menu\x20and\x20theme\x20panel.\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20(They\x20used\x20to\x20be\x20hidden\x20on\x20every\x20element\x20in\x20the\x20game.)\x20*/\x0a\x20\x20\x20\x20\x20\x20#bottom-nav,\x20#','upside\x20down\x20face\x20silly','HEADER','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-image:\x20none\x20!important;\x20background-clip:\x20border-box\x20!important;\x20-webkit-background-clip:\x20border-box\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20@keyframes\x20mpPadLockPulse\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x200%,\x20100%\x20{\x20box-shadow:\x20inset\x200\x200\x204px\x20rgba(224,\x2072,\x2072,\x200.65),\x20inset\x200\x200\x209px\x20rgba(224,\x2072,\x2072,\x200.3),\x200\x200\x201px\x20rgba(224,\x2072,\x2072,\x200.12);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x2050%\x20{\x20box-shadow:\x20inset\x200\x200\x208px\x20rgba(255,\x2065,\x2065,\x201),\x20inset\x200\x200\x2016px\x20rgba(224,\x2072,\x2072,\x200.65),\x200\x200\x203px\x20rgba(224,\x2072,\x2072,\x200.25);\x20}\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#pad-lock-button','SHOW_TEXT','\x20*:not([data-mp-pastel-name]),\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat#phone-pad-chat\x20[data-mp-pad-aux=\x22true\x22]','childElementCount','vRkRI','editing','0\x200\x203px\x20rgba(0,\x200,\x200,\x200.85)',';background:',',\x20#phone-pad-chat\x20textarea','grinning\x20face\x20smiling\x20eyes\x20happy\x20laugh','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-clip:\x20border-box\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-background-clip:\x20border-box\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20','JkITA','JBrZz','hot\x20dog\x20food','shield\x20guard','JEVHa','high\x20voltage\x20zap\x20lightning\x20bolt\x20electric','11026780CKqbGZ','jMGmU','transform','img','beaming\x20face\x20grinning\x20eyes\x20smile','data-mp-pastel-name','WubOc','broken\x20heart\x20heartbreak\x20sad','BDZFt','OStSB','fixed','):not(.mp-emoji-toggle),\x20.nav-button,\x20[role=\x22button\x22]:not(#','):hover','sQDKy','\x20{\x20border:\x200\x20!important;\x20border-radius:\x200\x20!important;\x20padding:\x2010px\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-form','snYDt','surfaceMode','getPropertyPriority','backhand\x20index\x20pointing\x20up','.mp-dance-button','Msgkd','data-recipient','),\x0a\x20\x20\x20\x20\x20\x20#bottom-nav',':hover,\x20#navigation-toggle','background','LPqQA','data-edit-mode','#phone-pad-chat\x20.mp-chat-log\x20>\x20.mp-whisper[data-player]','qMJBS','#F6D6D3','MYmVo',',\x20#top-hud\x20.hud-card,\x20#player-hud-card\x20.hud-card,\x0a\x20\x20\x20\x20\x20\x20\x20\x20#currency-hud\x20button,\x20#phone-pad-chat\x20input','font','700','find','oAmkz','min-inline-size','XKzCU',',\x0a\x20\x20\x20\x20\x20\x20[data-mp-pastel-name=\x22',',\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log\x20[data-mp-pastel-name=\x22','currentSrc','#random-room-button','flex','166AjQwzA','split','Nemhs','🇺🇸\x20Made\x20by\x20PrøxyLAB','\x20.mp-swatch-btn\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20display:\x20block\x20!important;\x20width:\x2018px\x20!important;\x20height:\x2018px\x20!important;\x20padding:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x204px\x20!important;\x20border:\x202px\x20solid\x20#000000\x20!important;\x20cursor:\x20pointer\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#','vMORi',',\x20#current-room-panel\x20*','startsWith','winter','button,\x20.nav-button,\x20[role=\x22button\x22],\x20a','\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#','aGuSI','style','children','#pad-spawn-hint','stopPropagation','hamster\x20face','1px',',\x20#places-panel\x20*','Maukg','#corner-tools-list','tApSZ','#phone-pad-chat\x20>\x20header','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20--mp-panel:\x20','paddingTop','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-top-width:\x200\x20!important;\x20margin-top:\x20-1px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-top-left-radius:\x200\x20!important;\x20border-top-right-radius:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20.mp-bubble.mp-message-stack\x20>\x20.mp-stacked-message.mp-whisper-message.mp-whisper-message:has(+\x20.mp-stacked-message.mp-whisper-message)','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x202px\x20solid\x20#E04848\x20!important;\x20outline:\x202px\x20solid\x20#E04848\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20outline-offset:\x200\x20!important;\x20box-shadow:\x200\x200\x2010px\x20#E04848,\x200\x200\x2020px\x20rgba(224,\x2072,\x2072,\x200.85)\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20>\x20header','mpLockedLeft','SQNzi','#181818','map','#E8B8A8','10002','.mp-speech','documentElement','toUpperCase','EiOhF','[id*=\x22overlay\x22\x20i]',':not(#edit-bar-title):not(#edit-bar-title\x20*)','swatch','pinched\x20fingers\x20italian\x20chef\x20kiss','translateY(0)','width','margin-bottom','lmao\x20rofl','otlUd','unamused\x20face\x20annoyed\x20side\x20eye','XuTfO','YMfAk','UIOeI','knboQ','Background:\x20','26780919VAXGgo','skull\x20and\x20crossbones\x20danger\x20poison\x20death','aria-label','reduce','0\x200\x208px\x208px','round','phone-pad-chat','Jvdgr','backhand\x20index\x20pointing\x20down','#F07818','\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20.mp-bubble.mp-message-stack\x20.mp-stacked-message.mp-whisper-message','#phone-pad-chat,\x20#phone-chat','jYiYm','rgba(46,\x20160,\x2067,\x200.22)','rgba(255,\x20255,\x20255,\x200.40)','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20text-shadow:\x200\x200\x203px\x20rgba(0,\x200,\x200,\x200.75)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Pad\x20chat\x20log\x20words\x20on\x20Glass:\x20a\x20very\x20slightly\x20stronger\x20black\x20glow.\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20html\x20body\x20#phone-pad-chat','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20','#top-hud,\x20#currency-hud,\x20#player-hud-card,\x20#current-room-panel','JWWdh','mp-corner-tools-list-boot-hide','chinese','toString','#FFFFFF','[class*=\x22community\x22\x20i],\x20[class*=\x22event\x22\x20i],\x20[class*=\x22trade\x22\x20i],\x20[class*=\x22trading\x22\x20i]','JnWut','french','snake','lazy','.mp-emoji-grid\x20.mp-emoji-choice,\x20.mp-emoji-grid\x20button,\x20.mp-emoji-choice','border-top-width','grid-auto-rows','OZpqT','8px\x208px\x202px\x202px','oeECS','border-box','mp-color-input-hidden','null','IUCUB','ixoJs',';min-height:28px;',',\x0a\x20\x20\x20\x20\x20\x20.mp-bubble.mp-message-stack:has(>\x20.mp-stacked-message.mp-whisper-message)','textContent','\x20!important;\x20border-color:\x20#000000\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20The\x20line\x20between\x20the\x20accent\x20header\x20and\x20the\x20chat\x20body\x20stays\x20black.\x20*/\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20>\x20header','#navigation-toggle','KjAJG','accent','[id*=\x22edit-mode\x22\x20i],\x20[class*=\x22edit-mode\x22\x20i],\x20[id*=\x22editmode\x22\x20i],\x20[class*=\x22editmode\x22\x20i],\x20','JPrca','.mp-emoji-toggle','#phone-pad-chat\x20.mp-chat-log','hFpTF','fGxhB','data-editing','borderBottom','rOmjx','unicorn\x20face','),\x20#bottom-nav\x20a,\x20#corner-tools-toggle,\x20#phone-pad-chat\x20>\x20header,\x20#phone-pad-chat\x20button:not([data-mp-rate]):not(.mp-swatch-btn):not(#','cold\x20face\x20freezing\x20ice','removedNodes','\x20.is-active,\x0a\x20\x20\x20\x20\x20\x20#bottom-nav','face\x20with\x20peeking\x20eye\x20peek\x20shy','background-size','2px','background-repeat','call\x20me\x20hand\x20shaka\x20hang\x20loose','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20#2EA043\x20!important;\x20background-color:\x20#2EA043\x20!important;\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20border:\x201px\x20solid\x20#000000\x20!important;\x20outline:\x20none\x20!important;\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20',',\x20#phone-pad-chat\x20.mp-emoji-search-wrap\x20button','ODxnD','kjGLC','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20#000000\x20!important;\x20border-radius:\x208px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x20outline:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20input:not([type=\x22color\x22])','[role=\x22alert\x22]','\x20[aria-current=\x22page\x22],\x20#bottom-nav','honeybee\x20bee','important','face\x20with\x20medical\x20mask\x20sick','0\x200\x20','opacity','mpPlacedLeft','mp-background-rainbow-button','iWkdc','\x20i\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20transform:\x20scaleX(-1)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20transform-origin:\x20center\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20',':not([id*=\x22trade\x22\x20i]):not([class*=\x22trade\x22\x20i]):not([id*=\x22trade\x22\x20i]\x20*):not([id*=\x22trade\x22\x20i]\x20*):not([id*=\x22trading\x22\x20i]):not([class*=\x22trading\x22\x20i]):not([id*=\x22trading\x22\x20i]\x20*):not([id*=\x22trading\x22\x20i]\x20*)','score','-webkit-text-fill-color','#mp-perf-launcher','face\x20with\x20monocle\x20inspect\x20classy','face\x20with\x20tears\x20of\x20joy\x20laugh\x20crying\x20lol','mp-corner-tools-startup-guard','isConnected','[id*=\x22edit-mode\x22\x20i],\x20[class*=\x22edit-mode\x22\x20i],\x20[id*=\x22editmode\x22\x20i],\x20[class*=\x22editmode\x22\x20i],\x20[data-edit-mode=\x22true\x22],\x20[data-editing=\x22true\x22],\x20.editing,\x20.is-editing,\x20.edit-mode,\x20.mp-edit-mode','borderLeftWidth','GdUye','beer\x20mug\x20drink','face\x20with\x20rolling\x20eyes\x20eye\x20roll\x20whatever','sweat\x20droplets\x20splash\x20water','#pad-link-door','data-code','11px','AEoGy','hMUnq','keyup','setProperty','min(420px,\x20calc(100dvh\x20-\x2016px))','preventDefault','text-shadow','cxtEv','CCFKE','.mp-chat-log\x20.mp-whisper\x20button','closed','mp-nav-position-reopen','[class*=\x22overlay\x22\x20i]','fnMaX','thumbs\x20up\x20yes\x20good\x20like\x20ok','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log\x20[data-mp-w]','):not(#','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20--mp-orange:\x20','mDWut','face\x20with\x20hand\x20over\x20mouth\x20oops\x20giggle','\x20svg,\x20#bottom-nav','nowrap','burrito\x20food','inline-flex','insertBefore','usableWidth','\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20','clapping\x20hands\x20clap\x20bravo','getElementById','\x20button.selected,\x20#bottom-nav','otmCh',':not([id*=\x22profile-preview\x22\x20i]):not([class*=\x22profile-preview\x22\x20i])','#A9D8F2','#corner-tools-toggle','.mp-whisper-stack','columns','#phone-pad-chat,\x20#phone-chat,\x20form,\x20.mp-chat-form','padding:2px\x207px;font-size:10px;border-radius:6px;border:1px\x20solid\x20#000000;color:','[id*=\x22editmode\x22\x20i]','miplanet_nav_position_v1','[class*=\x22notif\x22\x20i]','vFWqt','gradient','XXbFD','cow\x20face','outline-offset','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-image:\x20','lzhFl','DqDst','fox\x20face',':focus,\x0a\x20\x20\x20\x20\x20\x20#current-room-panel\x20.room-vote-up','penguin','XSCPB','Psqie','rgba(106,\x20168,\x20232,\x200.22)',':focus,\x20#','rrAqV','#inventory-panel,\x20#inventory-panel\x20*,\x20#clothes-panel,\x20#clothes-panel\x20*','cdbwa','game\x20die\x20dice','\x20.nav-button,\x20#bottom-nav','rjjSq','frhki','display','mp-surface-divider','\x20*:not([data-mp-pastel-name])\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20Normal\x20message\x20followed\x20by\x20a\x20whisper:\x20same\x20divider\x20the\x20game\x20draws\x20the\x20other\x20way\x20round.\x20*/\x0a\x20\x20\x20\x20\x20\x20.mp-bubble.mp-message-stack\x20>\x20.mp-stacked-message:not(.mp-whisper-message):has(+\x20.mp-stacked-message.mp-whisper-message)','focus','sRqcR','mouseup','ezilM','mp-emoji-toggle','hSKKT','\x20!important;\x20text-shadow:\x20none\x20!important;\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20.mp-bubble.mp-message-stack.mp-whisper-stack','tIVby','\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20Inside\x20the\x20emoji\x20picker\x20the\x20lines\x20stay\x20gray\x20on\x20white.\x20*/\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-emoji-cat-bar\x20button.mp-emoji-cat-pill','DGErX','AJbEv','box-sizing','.mp-bubble-speaker','#E07AA5','mousedown','oabzy','\x20*:not([data-mp-pastel-name]):not([data-mp-self-name=\x22true\x22])\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20','aaDGr','[Night\x20Shift]\x20Another\x20copy\x20is\x20already\x20running\x20(','data-author','candy','Puzvk','min(420px,\x20calc(100vh\x20-\x2016px))','\x20[data-active=\x22true\x22],\x0a\x20\x20\x20\x20\x20\x20#bottom-nav','mMRcf','wXtTt','SkZKi','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20','.mp-whisper','[id*=\x22notif\x22\x20i]','birthday\x20cake\x20dessert','[contenteditable=\x22true\x22]','taco\x20food','wFJoY','is-active','0\x200\x203px\x20rgba(0,\x200,\x200,\x200.75)','yUnUm','getImageData','#phone-pad-chat\x20input:not([type=\x22search\x22]),\x20#phone-pad-chat\x20textarea,\x20#phone-chat\x20input:not([type=\x22search\x22]),\x20#phone-chat\x20textarea','\x20[role=\x22button\x22]:not(#','SWGPK','fPfMb','miplanet_emoji_support_v1','Pick\x20custom\x20color\x20from\x20color\x20wheel','buttonHeight',',\x20#phone-chat\x20input','Search...','All','.mp-emoji-search-wrap,\x20.mp-emoji-cat-bar,\x20.mp-ios-faces-grid','KMMxv','NBSim','VqKlk','\x20*\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20',',\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-emoji-cat-bar\x20button','stroke','FyGDB','ZRbRO','__mpPlacementOffset','\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20','uae\x20emirates','NkhsF','stringify','Choose\x20a\x20custom\x20accent\x20color','background-image','parentNode','vdalx','[class*=\x22message\x22\x20i]','fpVJT','SVprB','MAcFb','2147483647','Pink','max-width','mouse\x20face','#clothes-panel','WbapV','lion\x20face','wukXo','camera\x20photo','balloon\x20party','::-webkit-scrollbar\x20{\x20display:\x20none\x20!important;\x20width:\x200\x20!important;\x20height:\x200\x20!important;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20/*\x20Pad\x20chat\x20and\x20emoji\x20picker:\x20a\x20real,\x20always-visible\x20scroll\x20bar\x20in\x20the\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20accent\x20color.\x20Chrome\x20and\x20Safari\x20use\x20the\x20custom\x20bar\x20below;\x20Firefox,\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20which\x20has\x20no\x20custom\x20bar,\x20uses\x20its\x20colored\x20standard\x20one.\x20*/\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log,\x20#phone-chat\x20.mp-chat-log,\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20[class*=\x22chat-log\x22\x20i],\x20#phone-chat\x20[class*=\x22chat-log\x22\x20i]\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20overflow-x:\x20hidden\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20overflow-y:\x20auto\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20@supports\x20not\x20selector(::-webkit-scrollbar)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log,\x20#phone-chat\x20.mp-chat-log,\x0a\x20\x20\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20[class*=\x22chat-log\x22\x20i],\x20#phone-chat\x20[class*=\x22chat-log\x22\x20i],\x20.mp-ios-faces-grid\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20scrollbar-width:\x20thin\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20scrollbar-color:\x20','Nature','\x20.active,\x20#bottom-nav','[id*=\x22modal\x22\x20i]','phone-chat','HtBKp','2px\x20solid\x20#000000','uQJwY','pointerleave','mpCornerMenuSide','#player-hud-card','#navigation-toggle,\x20#mp-theme-nav-item,\x20#mp-theme-nav-btn,\x20#mp-theme-nav-panel,\x20#mp-theme-panel-close','mp-accent-rainbow-button','rgba(224,\x2072,\x2072,\x200.22)','lCGXZ','octopus','vJUOl','OGTeo','push',',\x20#player-hud-card','uhDuS','OAKhj','QruwI','remove','winking\x20face\x20with\x20tongue\x20crazy\x20playful','#places-panel','TeADV','AKLIa','customHex','#edit-items,\x20#edit-bar,\x20#edit-bar-header,\x20#edit-bar-title,\x20','YqrmA','nerd\x20face\x20glasses\x20geek','margin-left:auto;margin-right:4px;padding:3px\x208px;font-size:11px;font-weight:700;line-height:1.1;border-radius:6px;border:1px\x20solid\x20','[id*=\x22trade\x22\x20i]'];_hxa_0x18c4=function(){return _0x28d9b4;};return _hxa_0x18c4();}_hxa_0x39cb69();function _hxa_0x4324(_0x1c2b0b,_0x2f3499){_0x1c2b0b=_0x1c2b0b-0xfb;const _0x4004f9=_hxa_0x18c4();let _0x39cb69=_0x4004f9[_0x1c2b0b];return _0x39cb69;}function partNightShift(){const _0x26e349=_hxa_0x4324,_0x324afc={'yUnUm':_0x26e349(0x3e7),'oWaMB':function(_0x1d13dd,_0x845480){return _0x1d13dd(_0x845480);},'OrPqa':function(_0x58d1b,_0x50e484){return _0x58d1b/_0x50e484;},'IHInm':function(_0x3b2924,_0x49676b){return _0x3b2924*_0x49676b;},'SPhdx':function(_0x1a3e8f,_0x25ce9a){return _0x1a3e8f-_0x25ce9a;},'LGdQq':function(_0x3c5820,_0x304ef3){return _0x3c5820%_0x304ef3;},'Hamcf':function(_0x11d951,_0x3395de){return _0x11d951<_0x3395de;},'EIPUU':function(_0x287afa,_0x553a79){return _0x287afa<_0x553a79;},'PXBaC':function(_0xded516,_0x58415a){return _0xded516>_0x58415a;},'Uqvhh':function(_0x5504bc,_0x541e92){return _0x5504bc===_0x541e92;},'YqrmA':_0x26e349(0x67b),'NkhsF':function(_0x364b1b,_0xee5017){return _0x364b1b instanceof _0xee5017;},'xbizV':'bottom-nav','VdQMJ':function(_0x11abb6,_0xdf0c04){return _0x11abb6&_0xdf0c04;},'vaykb':function(_0x42d738,_0xf8ddb2){return _0x42d738&_0xf8ddb2;},'PjTSD':function(_0xfc178e,_0x11054a){return _0xfc178e%_0x11054a;},'GDdoq':_0x26e349(0x25f),'hvCqW':_0x26e349(0x4a1),'sEHmb':_0x26e349(0x215),'BDZFt':_0x26e349(0x494),'wdByS':function(_0x27380e,_0x550d74,_0x517b68,_0x1bae53){return _0x27380e(_0x550d74,_0x517b68,_0x1bae53);},'LawXP':_0x26e349(0x55b),'bLvzj':function(_0x217640,_0x4bb80c){return _0x217640(_0x4bb80c);},'ULCLX':function(_0x3e971f,_0x453048){return _0x3e971f+_0x453048;},'ANpkw':_0x26e349(0x604),'uOJBY':_0x26e349(0x637),'syMOe':function(_0x50deca,_0x4ab29b){return _0x50deca+_0x4ab29b;},'KWNLP':function(_0x3cadbc,_0xcd2d71){return _0x3cadbc+_0xcd2d71;},'BPbhv':function(_0x196fe5,_0x3ac7a1){return _0x196fe5(_0x3ac7a1);},'IlVoD':function(_0x2b3b4a,_0x2e606b){return _0x2b3b4a<_0x2e606b;},'ZPGae':function(_0x5b0e30,_0x3d2f35,_0x285580,_0x4e5a19){return _0x5b0e30(_0x3d2f35,_0x285580,_0x4e5a19);},'nCpUJ':_0x26e349(0x595),'ncBfP':_0x26e349(0x4dc),'AKLIa':function(_0x11ea7e,_0xa0aede,_0x44ce9c,_0x18ec05){return _0x11ea7e(_0xa0aede,_0x44ce9c,_0x18ec05);},'KRfBM':_0x26e349(0x67c),'dxfGl':_0x26e349(0x1a2),'JkITA':'border','khlZN':_0x26e349(0x598),'LHlWp':function(_0x423f4c,_0x1abb2b){return _0x423f4c-_0x1abb2b;},'DTOmY':function(_0x522061,_0x4c7b99){return _0x522061+_0x4c7b99;},'OTnko':function(_0x34cfdb,_0x233495){return _0x34cfdb!==_0x233495;},'BHlMx':_0x26e349(0x603),'SVprB':function(_0x2ffac3,_0x3ddd6d){return _0x2ffac3===_0x3ddd6d;},'jHdoW':'bottom','FyGDB':function(_0x1f2820){return _0x1f2820();},'oJIEQ':'overflow-y','JPrca':_0x26e349(0x3cd),'kuzUI':function(_0x3ce2be,_0x515448,_0x3f4a76,_0x632adc){return _0x3ce2be(_0x515448,_0x3f4a76,_0x632adc);},'ISyPM':function(_0x38c155,_0x26ca9e){return _0x38c155!==_0x26ca9e;},'sntmA':_0x26e349(0x6bf),'jurgt':'border-box','VtOpc':function(_0x3e70ce,_0x5527d8){return _0x3e70ce(_0x5527d8);},'GPvzR':function(_0x5b4116,_0x2f47c2){return _0x5b4116>=_0x2f47c2;},'jYiYm':function(_0x5bfb72,_0x4bf784){return _0x5bfb72(_0x4bf784);},'YFqpS':'corner-tools-list','dUrur':function(_0x108449,_0x3f68f8){return _0x108449+_0x3f68f8;},'OAKhj':function(_0x67bc69,_0x834b9a){return _0x67bc69-_0x834b9a;},'WphZf':function(_0x258007,_0x4481cf){return _0x258007>=_0x4481cf;},'QJodd':function(_0x3d9ae0,_0x339442){return _0x3d9ae0-_0x339442;},'mQIQw':'false','wigQP':'#corner-tools-toggle','AYjRQ':_0x26e349(0x289),'Crfem':_0x26e349(0x580),'vJRxe':_0x26e349(0x192),'oNNau':function(_0x395e35,_0x1853be){return _0x395e35 instanceof _0x1853be;},'JEVHa':function(_0x4206f4,_0x245969){return _0x4206f4 instanceof _0x245969;},'lTuaD':function(_0x4e46ab,_0x24709d){return _0x4e46ab||_0x24709d;},'SpuXM':'aria-hidden','IUCUB':function(_0x4a9df3,_0x342af3,_0x3b243d){return _0x4a9df3(_0x342af3,_0x3b243d);},'dlgvS':'display','kUIQp':_0x26e349(0x4ac),'UwcMr':'background-image','HvrSe':_0x26e349(0x41c),'cpMrR':'#242424','LFDGP':function(_0xfb8477,_0x4dec52,_0x24e373,_0x4873ce){return _0xfb8477(_0x4dec52,_0x24e373,_0x4873ce);},'vTXQH':function(_0x2a0ea8,_0x404924){return _0x2a0ea8(_0x404924);},'aGuSI':'corner-tools','GeUcf':_0x26e349(0x660),'XKzCU':_0x26e349(0x2f6),'wAyNI':function(_0x33165a,_0x324723,_0x4ce1d6,_0x49da72){return _0x33165a(_0x324723,_0x4ce1d6,_0x49da72);},'YMfAk':_0x26e349(0x4f2),'rxcHC':_0x26e349(0x724),'AFJZZ':_0x26e349(0x5f4),'IrTaE':function(_0x5d2f77,_0x2ae94e){return _0x5d2f77!==_0x2ae94e;},'rrAqV':function(_0x579772){return _0x579772();},'wukXo':function(_0x5f55bb,_0x2f0221){return _0x5f55bb&&_0x2f0221;},'BMcju':function(_0x133520,_0x3489a3){return _0x133520(_0x3489a3);},'ShUqz':'Themes','EbRlS':_0x26e349(0x6fc),'IaBXS':'White','EQhKY':'glass','LcVjv':_0x26e349(0x2a0),'QqRlc':_0x26e349(0x204),'DeZJK':_0x26e349(0x6cf),'hoUse':_0x26e349(0x370),'gnBZG':_0x26e349(0x465),'BIeOR':_0x26e349(0x487),'avIsb':'sans-serif','wZLQd':'button,\x20input[type=\x22submit\x22]','reefa':function(_0x2c9644,_0x2ab2be){return _0x2c9644===_0x2ab2be;},'HDjxT':function(_0x50c92a,_0x2964da){return _0x50c92a instanceof _0x2964da;},'vRpvD':_0x26e349(0x2de),'ylcId':_0x26e349(0x60b),'aZxjc':function(_0x18456c,_0x3d9de0){return _0x18456c-_0x3d9de0;},'JBrZz':function(_0x40e272,_0xeb8a45){return _0x40e272-_0xeb8a45;},'kLMGH':function(_0x3f6580,_0x284de0){return _0x3f6580!==_0x284de0;},'kjGLC':'left','mNqIZ':_0x26e349(0x2d8),'FKlxi':'min-height','bUipi':function(_0x19410c){return _0x19410c();},'GzvPe':_0x26e349(0x479),'XFvwo':function(_0x1fe192,_0x3dc77c,_0x2ae8ab,_0x15edb9){return _0x1fe192(_0x3dc77c,_0x2ae8ab,_0x15edb9);},'HIXDo':_0x26e349(0x275),'lJunp':'z-index','uEqsd':function(_0x5ad7eb){return _0x5ad7eb();},'loYzc':function(_0xd75a05,_0x103239){return _0xd75a05(_0x103239);},'gSZmo':function(_0x36cafd,_0x2ea59f){return _0x36cafd===_0x2ea59f;},'JIgng':function(_0x410327,_0x248505){return _0x410327+_0x248505;},'gJylW':'Tab','jMGmU':function(_0x5ceb96,_0x311d39){return _0x5ceb96===_0x311d39;},'NeeOU':'.mp-bubble.mp-message-stack','cxtEv':function(_0xf39549){return _0xf39549();},'PfIHz':function(_0x4a3504,_0x245684){return _0x4a3504||_0x245684;},'OMvUM':function(_0x395069,_0x2b11ba){return _0x395069*_0x2b11ba;},'FPlGK':function(_0x8babe9,_0x16be8c){return _0x8babe9-_0x16be8c;},'BgkJA':_0x26e349(0x421),'KNkHW':function(_0x313fd7,_0x1be6c8,_0x5477ee){return _0x313fd7(_0x1be6c8,_0x5477ee);},'FDwRR':function(_0x534e09,_0x1c7b4e){return _0x534e09!==_0x1c7b4e;},'HWWtv':function(_0x54ea79,_0x2dd134){return _0x54ea79(_0x2dd134);},'GYMxF':_0x26e349(0x4b6),'kfIrU':function(_0x46f2a5,_0x344178){return _0x46f2a5(_0x344178);},'pSatY':function(_0x770b7d,_0x19df37,_0xda390d,_0x2a3b80){return _0x770b7d(_0x19df37,_0xda390d,_0x2a3b80);},'NZSiT':'button,\x20[role=\x22button\x22],\x20a,\x20.menu-item','LjGUH':_0x26e349(0x71a),'rjjSq':'border-color','yzqrr':function(_0x47e35a,_0x18e4c9,_0x48a0cc,_0x499045){return _0x47e35a(_0x18e4c9,_0x48a0cc,_0x499045);},'UIJYq':_0x26e349(0x570),'AkAkv':'calc(100vh\x20-\x2016px)','UaFrr':function(_0x4f1d5f,_0x45cb3b,_0x25e421,_0x3110e2){return _0x4f1d5f(_0x45cb3b,_0x25e421,_0x3110e2);},'Seslu':_0x26e349(0x320),'lBMXh':_0x26e349(0x338),'ZnZxw':_0x26e349(0x425),'LfkKd':_0x26e349(0x2e1),'RMwci':_0x26e349(0x6ec),'BSDyd':_0x26e349(0x210),'mtAyR':_0x26e349(0x59b),'OaZPU':_0x26e349(0x672),'Ufpbu':function(_0x59ea65,_0x18742e){return _0x59ea65>_0x18742e;},'OStSB':_0x26e349(0x519),'hkNiK':'miplanet-dark-mode-test','PNOIm':_0x26e349(0x5c8),'MzUyU':'rgba(240,\x20120,\x2024,\x200.22)','VqUaS':'#F5BC8C','zGveD':'Red','MYmVo':_0x26e349(0x564),'XGtMZ':_0x26e349(0x54e),'WVvnm':_0x26e349(0x514),'QIVKh':'rgba(224,\x20122,\x20165,\x200.22)','ROTXC':_0x26e349(0x690),'tbDBI':'#E0E0E0','dkgOW':_0x26e349(0x5d2),'bXpex':':not(.mp-whisper-reply):not(.mp-whisper\x20button):not(.mp-whisper-target\x20button)','VbQsE':_0x26e349(0x2d7),'VWLHy':_0x26e349(0x708),'lZmzU':_0x26e349(0x351),'xyIut':_0x26e349(0x6af),'ZjTyI':_0x26e349(0x4e4),'UTFVB':':not([id*=\x22profile-preview\x22\x20i]\x20*):not([class*=\x22profile-preview\x22\x20i]\x20*)','FVuuC':_0x26e349(0x437),'VpvQb':'snow','yOdig':_0x26e349(0x5b7),'ewNsU':'#inventory-panel','MiZco':_0x26e349(0x194),'hKcHX':_0x26e349(0x175),'GgGqZ':'[data-edit-mode=\x22true\x22]','ZFDOB':_0x26e349(0x6d6),'EXLVt':_0x26e349(0x201),'MJBMV':_0x26e349(0x1ed),'DKRPT':'#hud-level','fcdTY':_0x26e349(0x3bf),'AGGOr':_0x26e349(0x47a),'clsHt':_0x26e349(0x28f),'Dvsbw':_0x26e349(0x643),'ifWPI':_0x26e349(0x4bc),'EQWRp':'.mp-emoji-picker','SuOKN':'.emoji-panel','kxfos':'#phone-pad-chat\x20.mp-emoji-picker','fhWem':'#phone-pad-chat\x20.mp-emoji-panel','ZttMV':_0x26e349(0x623),'DkFvK':'.mp-say','mMRcf':'#top-hud\x20.hud-card','MEQFh':_0x26e349(0x29a),'WpWeD':_0x26e349(0x2ef),'fnMaX':_0x26e349(0x68b),'jbMFn':_0x26e349(0x54f),'KMMxv':_0x26e349(0x2b3),'WRucH':_0x26e349(0x42e),'HuGqD':'#player-hud-group','VbkxR':_0x26e349(0x14f),'fPfMb':_0x26e349(0x5aa),'PGtip':'click','CEjxB':_0x26e349(0x474),'EZmoL':_0x26e349(0x348),'ODxnD':'[class*=\x22popup\x22\x20i]','TFBSW':_0x26e349(0x282),'emgcu':_0x26e349(0x1ca),'hkCXJ':'#corner-tools','dgRnm':'#phone-pad-chat','zvfxB':_0x26e349(0x2cf),'dUkfq':_0x26e349(0x6fa),'CHXrq':_0x26e349(0x4cb),'HJuRM':'grinning\x20face\x20sweat\x20nervous\x20laugh','CykLO':_0x26e349(0x13f),'HxVLZ':'face\x20with\x20tongue\x20playful','Atioq':_0x26e349(0x2e2),'GMdTn':_0x26e349(0x3c6),'GksCW':_0x26e349(0x49f),'izBsx':_0x26e349(0x5f2),'abStJ':_0x26e349(0x4c0),'MSRLT':_0x26e349(0x243),'RRcPC':'face\x20with\x20head\x20bandage\x20hurt\x20injured','RalZx':'nauseated\x20face\x20sick\x20green','WXDTc':'face\x20with\x20crossed\x20out\x20eyes\x20dizzy\x20knocked\x20out','QFmxq':'face\x20with\x20spiral\x20eyes\x20dizzy\x20confused','sqRmu':'partying\x20face\x20party\x20birthday\x20celebration','QpChS':_0x26e349(0x202),'tyilc':_0x26e349(0x108),'qeypE':'face\x20screaming\x20in\x20fear\x20scream\x20scared\x20horror','JBjbQ':_0x26e349(0x176),'cdbwa':'face\x20with\x20steam\x20from\x20nose\x20mad\x20hmph','YcDPt':'angry\x20face\x20with\x20horns\x20devil\x20evil\x20demon','YxzSQ':_0x26e349(0x464),'gcVAK':_0x26e349(0x2c8),'FkZFh':_0x26e349(0x157),'Maukg':_0x26e349(0x57e),'dWRtZ':'two\x20hearts\x20love','hQEqm':'heart\x20with\x20arrow\x20cupid\x20love','IABca':_0x26e349(0x3c8),'XSCPB':_0x26e349(0x11a),'dgAOm':'sign\x20of\x20the\x20horns\x20metal\x20rock','RTgUk':'index\x20pointing\x20up','OGTeo':_0x26e349(0x57c),'KJFcy':'waving\x20hand\x20hello\x20bye\x20wave','Uzhgn':_0x26e349(0x550),'JWWdh':_0x26e349(0x553),'VIyJE':_0x26e349(0x14e),'KLqfZ':_0x26e349(0x4f8),'RzfPL':_0x26e349(0x634),'LmiOO':_0x26e349(0x527),'JOyCf':'steaming\x20bowl\x20ramen\x20noodles','GndWh':_0x26e349(0x310),'WzaiO':_0x26e349(0x4bf),'otlUd':'party\x20popper\x20celebration\x20tada','MuKHI':_0x26e349(0x706),'NnPQL':_0x26e349(0x3c3),'sscxo':_0x26e349(0x500),'LeLxO':_0x26e349(0x6f0),'frhki':_0x26e349(0x401),'SkZKi':'food','nwFFq':_0x26e349(0x531),'znrqn':_0x26e349(0x47c),'Puzvk':'japanese','qQAXe':_0x26e349(0x1e0),'HdIIc':_0x26e349(0x37e),'AnXCE':_0x26e349(0x48e),'HjFWr':_0x26e349(0x561),'PcZOZ':_0x26e349(0x5f1),'ZFqfg':_0x26e349(0x4b7),'fGpLP':_0x26e349(0x417),'IZAKh':_0x26e349(0x368),'snYDt':_0x26e349(0x41e),'ZSirG':function(_0x869770){return _0x869770();}};((()=>{'use strict';const _0x54b7d9=_0x26e349,_0x25c293={'trBTr':function(_0x2fd179,_0x5824a8,_0x3e48fa,_0x15b46b){return _0x2fd179(_0x5824a8,_0x3e48fa,_0x15b46b);},'sQDKy':function(_0x38dba5,_0x5c214b){return _0x38dba5+_0x5c214b;},'fpVJT':function(_0x560c7d,_0x37ff1a){return _0x560c7d-_0x37ff1a;},'vJUOl':'custom','QlFAA':function(_0xf76f1f,_0x5b9c09){return _0xf76f1f>_0x5b9c09;},'iWkdc':function(_0x561150,_0x310fdf){const _0x4343a1=_hxa_0x4324;return _0x324afc[_0x4343a1(0x70f)](_0x561150,_0x310fdf);},'NIDdo':_0x54b7d9(0x193),'BmXDc':_0x54b7d9(0x487),'MONFP':function(_0x1f1198,_0x47f40f){return _0x1f1198>=_0x47f40f;},'VGCxX':function(_0x5b12a7,_0x31375c){return _0x324afc['OrPqa'](_0x5b12a7,_0x31375c);},'lCGXZ':function(_0x4f38c7,_0x2156b0){return _0x4f38c7===_0x2156b0;},'nltcg':function(_0x47a504,_0x33a907){return _0x47a504===_0x33a907;},'cOcbZ':function(_0x471c32,_0x80ff1d){return _0x324afc['FPlGK'](_0x471c32,_0x80ff1d);},'MNjab':function(_0x1b12b2,_0x11f4cd){const _0x472984=_0x54b7d9;return _0x324afc[_0x472984(0x673)](_0x1b12b2,_0x11f4cd);},'hFyft':function(_0x1adb6a,_0x131aee){return _0x1adb6a(_0x131aee);},'TEPRj':function(_0x4c693a,_0x3c8e96){return _0x324afc['KWNLP'](_0x4c693a,_0x3c8e96);},'XcvIQ':function(_0x19df4b,_0x1a6a26,_0x3bef2d){return _0x19df4b(_0x1a6a26,_0x3bef2d);},'nGbXo':_0x324afc[_0x54b7d9(0x6b7)],'QiGDk':'#FFFFFF','uQJwY':function(_0x26515f,_0x442640){return _0x26515f===_0x442640;},'SWGPK':function(_0x21237b,_0x7a84d){return _0x324afc['PXBaC'](_0x21237b,_0x7a84d);},'MTivD':function(_0xca15a3,_0x2cc35c,_0x5a58ce){const _0x53f810=_0x54b7d9;return _0x324afc[_0x53f810(0x299)](_0xca15a3,_0x2cc35c,_0x5a58ce);},'KNpah':function(_0xb37269,_0x396d04){return _0xb37269===_0x396d04;},'yeZSF':function(_0x53a7d2,_0x2d7ad6){return _0x53a7d2===_0x2d7ad6;},'tApSZ':_0x54b7d9(0x13c),'jQwUZ':'data-mp-xs','VeiMl':_0x54b7d9(0x1a9),'oFEMq':function(_0x4c884d,_0x2c94b6){return _0x4c884d(_0x2c94b6);},'fDlPb':'[data-edit-mode=\x22true\x22],\x20[data-editing=\x22true\x22],\x20.editing,\x20.is-editing,\x20.edit-mode,\x20.mp-edit-mode','nnrQd':_0x54b7d9(0x6c4),'pPSlb':'#places-panel,\x20#corner-tools,\x20[id*=\x22pad-\x22\x20i]','otmCh':function(_0x4f33fb,_0x12240a){return _0x4f33fb(_0x12240a);},'OeWdF':_0x54b7d9(0x3f8),'PMYiM':_0x54b7d9(0x21f),'wFJoY':function(_0x2c86a2,_0x57072e){return _0x2c86a2===_0x57072e;},'OoQtn':function(_0x432f30,_0x552941){return _0x432f30!==_0x552941;},'INmkt':function(_0x1664d4,_0x447061){return _0x324afc['FDwRR'](_0x1664d4,_0x447061);},'MAUQN':_0x54b7d9(0xff),'yRuqN':'down','BCfOp':_0x54b7d9(0x2c5),'hsjcg':_0x54b7d9(0x37c),'HtnYc':_0x54b7d9(0x6fa),'zYzjh':function(_0x50a21d,_0x1a9a3b,_0x3674c4){return _0x50a21d(_0x1a9a3b,_0x3674c4);},'wXtTt':_0x54b7d9(0x22e),'rXfdl':function(_0x217514,_0xc1a5b4){return _0x217514(_0xc1a5b4);},'oUdxh':function(_0x1c78d9,_0x38e9a7){return _0x1c78d9!==_0x38e9a7;},'cMLia':'span','nYzQV':function(_0x126a11,_0x5778b7){return _0x324afc['HWWtv'](_0x126a11,_0x5778b7);},'uiLeJ':function(_0x2b3505){return _0x2b3505();},'XsQcJ':'data-mp-title-host','SKkGa':_0x324afc['GYMxF'],'sRqcR':function(_0x4c738f,_0x238677){return _0x4c738f(_0x238677);},'xICht':_0x54b7d9(0x438),'AirxE':function(_0x47b662,_0x2b62ba){const _0x4358c4=_0x54b7d9;return _0x324afc[_0x4358c4(0x5f6)](_0x47b662,_0x2b62ba);},'GCANI':function(_0x2bc62d,_0x1828a3){return _0x2bc62d instanceof _0x1828a3;},'otobe':'top-bottom-v2','cSnHh':_0x54b7d9(0x469),'juLAr':function(_0x213797,_0x4f4ab1){return _0x213797<_0x4f4ab1;},'dZNBP':function(_0x50b8e8,_0x5013cd){return _0x50b8e8/_0x5013cd;},'Ktint':function(_0x30b159,_0x24b354){return _0x30b159+_0x24b354;},'wmcMU':function(_0x2fddb3,_0xf713ff){return _0x324afc['vTXQH'](_0x2fddb3,_0xf713ff);},'TZFsJ':'img','PvVVV':function(_0x3ed44f){return _0x3ed44f();},'cOuTo':function(_0x46c05b,_0x95a5fa){return _0x46c05b/_0x95a5fa;},'qGpaK':function(_0x40816c,_0x40bb0c){return _0x40816c-_0x40bb0c;},'AJbEv':function(_0x38f20b,_0x2605a1,_0x2c3c11,_0x4ccae8){return _0x38f20b(_0x2605a1,_0x2c3c11,_0x4ccae8);},'OvGos':_0x54b7d9(0x485),'rahNa':function(_0x8e93cc,_0x3a0ada,_0x1cc184,_0xa31acb){return _0x8e93cc(_0x3a0ada,_0x1cc184,_0xa31acb);},'thtfD':_0x54b7d9(0x2b3),'PvsaR':_0x324afc[_0x54b7d9(0x1f6)],'kvWMi':_0x54b7d9(0x68b),'rhArL':_0x54b7d9(0x25f),'lsjIw':function(_0xf0818d,_0xa13d06,_0x3db93b){return _0xf0818d(_0xa13d06,_0x3db93b);},'iGXfz':_0x324afc['dlgvS'],'JQKWs':_0x54b7d9(0x195),'OYUwu':_0x54b7d9(0x3d4),'nFwqi':_0x54b7d9(0x4cf),'eKpIU':_0x54b7d9(0x481),'AEoGy':'max-content','NDrkN':function(_0x20588d,_0x246690,_0x23061c,_0x4aff0b){const _0x4ee49c=_0x54b7d9;return _0x324afc[_0x4ee49c(0x37a)](_0x20588d,_0x246690,_0x23061c,_0x4aff0b);},'nXETz':function(_0x3e52a6,_0x517b13,_0x4518fd,_0x33c3d2){return _0x3e52a6(_0x517b13,_0x4518fd,_0x33c3d2);},'CwGJk':_0x54b7d9(0x70d),'jXNnE':_0x54b7d9(0x54f),'NQPjl':function(_0x2f3aad,_0x28dc70){return _0x2f3aad(_0x28dc70);},'WsYJM':_0x324afc['NZSiT'],'IElSM':function(_0x66f28a,_0x2b0760){return _0x66f28a(_0x2b0760);},'LeQfF':_0x324afc[_0x54b7d9(0x707)],'bpvih':'right','RNgoH':_0x54b7d9(0x2bf),'VCsXb':function(_0x5172bb,_0x2de149,_0xe5c3d0,_0x339318){return _0x5172bb(_0x2de149,_0xe5c3d0,_0x339318);},'GMuQw':function(_0x1beff8,_0x103360){return _0x1beff8&&_0x103360;},'JidMS':'style','ntjnt':_0x54b7d9(0x595),'ebeBE':function(_0x174314,_0x2d05b1){return _0x174314 instanceof _0x2d05b1;},'DITOw':_0x324afc[_0x54b7d9(0x1bc)],'whcXj':'#corner-tools-toggle','WkqGv':function(_0x4a319c,_0x2c2458,_0x53e1f8,_0x8f7d3e){return _0x4a319c(_0x2c2458,_0x53e1f8,_0x8f7d3e);},'jmoep':_0x54b7d9(0x41c),'koDtt':_0x54b7d9(0x546),'bgZtB':function(_0x11f78e,_0xaa9b1b){return _0x11f78e(_0xaa9b1b);},'xvrYJ':'background-color','QltOw':_0x54b7d9(0x4cb),'haaQG':_0x324afc[_0x54b7d9(0x502)],'wdFBn':_0x54b7d9(0x658),'Nemhs':function(_0x2bc360,_0x420360,_0x308979,_0x16ff32){return _0x324afc['ZPGae'](_0x2bc360,_0x420360,_0x308979,_0x16ff32);},'MuajB':function(_0x478bc2,_0x126f8c,_0x11a945,_0x10370d){const _0x384ea3=_0x54b7d9;return _0x324afc[_0x384ea3(0x187)](_0x478bc2,_0x126f8c,_0x11a945,_0x10370d);},'FsBeG':_0x54b7d9(0x352),'XtMAV':'#242424','VAokC':function(_0x4e6bee){return _0x4e6bee();},'LkRUX':',\x0a\x20\x20\x20\x20\x20\x20','kRmBa':'transparent','fccpF':function(_0x4e84ab){return _0x4e84ab();},'aecqh':_0x54b7d9(0x19e),'ZXgAd':_0x54b7d9(0x339),'NMosl':_0x54b7d9(0x207),'TElTq':_0x54b7d9(0x375),'trkLv':_0x324afc['UIJYq'],'SRspw':_0x54b7d9(0x3aa),'ooiPc':'#settings-button','YFZUE':function(_0x2559f3,_0x3ae15b){return _0x2559f3||_0x3ae15b;},'HCkZW':function(_0x5c24db,_0x2a2d0a,_0x2a674b){const _0x52ecda=_0x54b7d9;return _0x324afc[_0x52ecda(0x299)](_0x5c24db,_0x2a2d0a,_0x2a674b);},'pxfAR':function(_0x273958){return _0x273958();},'ZlLgc':'visibility','yFOig':_0x54b7d9(0x4af),'aSyFt':_0x54b7d9(0x604),'OKhiu':function(_0x575fb3,_0xe86323,_0x97f219,_0x190601){return _0x575fb3(_0xe86323,_0x97f219,_0x190601);},'MOAzu':function(_0x318bc3,_0x46198b){return _0x318bc3-_0x46198b;},'Ybtnd':function(_0x445b52,_0x4053b6){return _0x445b52/_0x4053b6;},'ezilM':function(_0x3e224a,_0x4694ba){return _0x3e224a/_0x4694ba;},'nqRWQ':function(_0xf37102,_0x13702f,_0x2be0d3,_0x21c914){return _0xf37102(_0x13702f,_0x2be0d3,_0x21c914);},'tbzHr':function(_0x5dd55a,_0x24166e,_0x5f5d35,_0x512f6e){return _0x5dd55a(_0x24166e,_0x5f5d35,_0x512f6e);},'oWchT':_0x324afc[_0x54b7d9(0x119)],'vRkRI':_0x54b7d9(0x5b2),'jdLcV':_0x54b7d9(0x130),'DHQoC':function(_0x3e0f89,_0x3c2657,_0x9f3dba,_0x5eb68e){const _0x5e7e23=_0x54b7d9;return _0x324afc[_0x5e7e23(0x659)](_0x3e0f89,_0x3c2657,_0x9f3dba,_0x5eb68e);},'lzhFl':function(_0x57f642,_0xacc7b7){return _0x57f642!==_0xacc7b7;},'wiioI':'false','YbDCI':_0x54b7d9(0x66c),'eQCwi':_0x324afc[_0x54b7d9(0x6e9)],'xzKfb':_0x324afc['lBMXh'],'wocEo':_0x54b7d9(0x4c4),'zFWfP':_0x324afc[_0x54b7d9(0x1ee)],'oqbeH':_0x54b7d9(0x645),'NBYAq':'translateY(-5px)','hSKKT':_0x54b7d9(0x586),'NbMpl':'2147483647','pfkco':_0x54b7d9(0x4ac),'vFWqt':function(_0x2e262b){return _0x2e262b();},'HxBzU':function(_0x26d23a,_0x11c5f9){return _0x26d23a!==_0x11c5f9;},'YPfuA':function(_0x360052,_0x3e8050){return _0x360052!==_0x3e8050;},'elnQw':_0x54b7d9(0x465),'AqXXM':function(_0x4c36c7){return _0x4c36c7();},'vMORi':'room-locked','EiOhF':_0x54b7d9(0x4f2),'VWhFw':_0x54b7d9(0x583),'NCefU':'#pad-lock-button,\x20button[id*=\x22pad-lock\x22\x20i],\x20[role=\x22button\x22][id*=\x22pad-lock\x22\x20i]','okcGh':function(_0x37a917,_0x399599){return _0x37a917(_0x399599);},'hhQRE':_0x54b7d9(0x46c),'CAFLs':_0x324afc['LfkKd'],'gtFwK':function(_0x260b9c,_0x574ddd){return _0x260b9c<_0x574ddd;},'QqrTN':function(_0x30d9f9,_0x4650c3){return _0x30d9f9+_0x4650c3;},'JjZaL':function(_0x58f46c,_0x60dc87){return _0x58f46c===_0x60dc87;},'PBehc':_0x54b7d9(0x656),'tYKpo':'pointerdown','tgYpa':_0x324afc['RMwci'],'jbWQL':_0x54b7d9(0x22f),'aWUoJ':'div','aVWDm':_0x54b7d9(0x171),'mGpct':_0x54b7d9(0x535),'GPypq':_0x324afc['BSDyd'],'RYdXV':_0x54b7d9(0x6b0),'zoXTj':'mp-ios-faces-grid','ngHqV':_0x324afc['mtAyR'],'evlWy':'nature','MQxCX':_0x54b7d9(0x558),'qLYeT':_0x54b7d9(0x2af),'Psqie':'Objects','KjAJG':_0x54b7d9(0x593),'bFDXY':_0x54b7d9(0x334),'ENHRf':_0x54b7d9(0x1e7),'HQWSG':_0x54b7d9(0x42e),'VnRTo':_0x324afc[_0x54b7d9(0x1ec)],'vKNNB':_0x54b7d9(0x308),'peLJh':_0x54b7d9(0x406),'tRPZJ':_0x54b7d9(0x354),'NlfqH':function(_0x41f96f,_0x38845c,_0xd7e362,_0x34d5b6){return _0x41f96f(_0x38845c,_0xd7e362,_0x34d5b6);},'Jvdgr':_0x54b7d9(0x1f8),'mDWut':function(_0x557f3a){return _0x557f3a();},'DYTuc':'5px\x208px','zQuSk':function(_0x45a665,_0x42ae82,_0x7b56c2,_0x5d2643){const _0xc46b10=_0x54b7d9;return _0x324afc[_0xc46b10(0x25e)](_0x45a665,_0x42ae82,_0x7b56c2,_0x5d2643);},'EBCJN':_0x54b7d9(0x27a),'sqCwA':function(_0x1d15e2,_0x1d2c13,_0x25aaa7,_0x265867){return _0x1d15e2(_0x1d2c13,_0x25aaa7,_0x265867);},'UnihJ':_0x324afc[_0x54b7d9(0x632)],'AwsUf':_0x54b7d9(0x215),'hUYlq':_0x54b7d9(0x6aa),'iXIDo':function(_0x4a074f,_0x3019f2){return _0x4a074f!==_0x3019f2;},'OdJxo':function(_0x5bd134,_0x193ca5){const _0x2b0742=_0x54b7d9;return _0x324afc[_0x2b0742(0x3ec)](_0x5bd134,_0x193ca5);},'WEjwc':_0x54b7d9(0x494),'Oiqmk':_0x54b7d9(0x6e6),'yRIXm':_0x54b7d9(0x6f9),'kWSZd':function(_0x12ab97,_0x1ff67b){const _0x17b02b=_0x54b7d9;return _0x324afc[_0x17b02b(0x67d)](_0x12ab97,_0x1ff67b);},'wySiL':function(_0x50460f,_0x2a4711){return _0x50460f instanceof _0x2a4711;},'oKXmF':function(_0x195e01,_0x297844){return _0x195e01(_0x297844);},'JBWAL':_0x54b7d9(0x373),'mofZJ':function(_0x4b4461,_0x45b40e){return _0x4b4461===_0x45b40e;},'mjSwa':_0x54b7d9(0x368),'wtCQr':function(_0x5f0f41,_0x5eb442){return _0x5f0f41===_0x5eb442;},'joySR':_0x54b7d9(0x33e)};if(!/(^|\.)miplanetgame\.com$/i['test'](location[_0x54b7d9(0x39f)]))return;if(document['documentElement'][_0x54b7d9(0x664)][_0x54b7d9(0x319)]){console[_0x54b7d9(0x242)](_0x324afc[_0x54b7d9(0x40d)]+document[_0x54b7d9(0x451)][_0x54b7d9(0x664)][_0x54b7d9(0x319)]+');\x20this\x20copy\x20is\x20not\x20starting.\x20Disable\x20the\x20extra\x20copy\x20in\x20your\x20userscript\x20manager.');return;}document[_0x54b7d9(0x451)][_0x54b7d9(0x664)][_0x54b7d9(0x319)]=_0x54b7d9(0x1fe);const _0x1d0176=_0x324afc[_0x54b7d9(0x69d)];((()=>{const _0x5846fc=_0x54b7d9,_0x1ecc7b=document[_0x5846fc(0x729)]||document['documentElement'];if(!_0x1ecc7b||document['getElementById'](_0x1d0176))return;const _0x1a0749=document[_0x5846fc(0x1a4)](_0x5846fc(0x43b));_0x1a0749['id']=_0x1d0176,_0x1a0749['textContent']=_0x324afc[_0x5846fc(0x52b)],_0x1ecc7b['appendChild'](_0x1a0749);})());const _0x370e64=_0x54b7d9(0x609),_0x248038=_0x54b7d9(0x718),_0xce46fb='mp-theme-nav-panel',_0x1aba45=_0x54b7d9(0x697),_0x4a49d7=_0x54b7d9(0x35b),_0x10b6e5='mp-background-color-input',_0x244e70=_0x54b7d9(0x4b1),_0x3dd316=_0x54b7d9(0x563),_0x4ee6d0=_0x324afc['PNOIm'],_0x3811c9=_0x54b7d9(0x4ec),_0xf6b9f4='miplanet_nav_left_card_dims_v1',_0xa10647=0x45,_0x34afe5=_0x54b7d9(0x5ed),_0x400a09=0x2b,_0x487b71=0x1,_0x3429ec='miplanet_nav_closed_v2',_0x597454='mp-nav-position-controls',_0x42e76b=_0x54b7d9(0x4d0),_0x10ba03=new WeakMap(),_0x1674ef={'orange':{'label':'Orange','accent':_0x54b7d9(0x46c),'hoverTint':_0x324afc['MzUyU'],'selfName':_0x324afc[_0x54b7d9(0x138)]},'red':{'label':_0x324afc[_0x54b7d9(0x675)],'accent':'#E04848','hoverTint':_0x324afc[_0x54b7d9(0x422)],'selfName':_0x54b7d9(0x102)},'blue':{'label':'Blue','accent':_0x54b7d9(0x615),'hoverTint':_0x54b7d9(0x4fb),'selfName':'#B9D8F7'},'green':{'label':'Green','accent':_0x54b7d9(0x13d),'hoverTint':_0x54b7d9(0x470),'selfName':'#9FD8B8'},'purple':{'label':_0x54b7d9(0x57d),'accent':_0x54b7d9(0x71e),'hoverTint':'rgba(139,\x2092,\x20246,\x200.22)','selfName':_0x54b7d9(0x391)},'pink':{'label':_0x324afc[_0x54b7d9(0x165)],'accent':_0x324afc[_0x54b7d9(0x31b)],'hoverTint':_0x324afc['QIVKh'],'selfName':_0x54b7d9(0x5be)},'amber':{'label':'Amber','accent':_0x54b7d9(0x2ab),'hoverTint':_0x54b7d9(0x6cd),'selfName':_0x54b7d9(0x6f1)},'charcoal':{'label':_0x54b7d9(0x616),'accent':_0x54b7d9(0x44c),'hoverTint':_0x324afc[_0x54b7d9(0x700)],'selfName':_0x324afc['tbDBI']}},_0x2e5093=_0x4cf3b3=>{const _0x5d6ff8=_0x54b7d9,_0x5b4ab7=(_0x4cf3b3||'')[_0x5d6ff8(0x19a)]('#','')['trim']();if(!/^[0-9a-fA-F]{6}$/['test'](_0x5b4ab7))return{'r':0xf0,'g':0x78,'b':0x18};return{'r':parseInt(_0x5b4ab7[_0x5d6ff8(0x13a)](0x0,0x2),0x10),'g':parseInt(_0x5b4ab7[_0x5d6ff8(0x13a)](0x2,0x4),0x10),'b':parseInt(_0x5b4ab7['slice'](0x4,0x6),0x10)};},_0x517e05=(_0x397d9e,_0xc2dc68,_0x286711)=>{const _0x38511d=_0x54b7d9,_0x5881c0=_0x4c00bf=>Math['max'](0x0,Math[_0x38511d(0x5e1)](0xff,Math[_0x38511d(0x468)](_0x4c00bf)));return'#'+[_0x324afc[_0x38511d(0x358)](_0x5881c0,_0x397d9e),_0x5881c0(_0xc2dc68),_0x5881c0(_0x286711)][_0x38511d(0x44d)](_0x2b14e2=>_0x2b14e2[_0x38511d(0x478)](0x10)['padStart'](0x2,'0'))[_0x38511d(0x6ae)]('')[_0x38511d(0x452)]();},_0x33070b=_0xc2420b=>{const _0x5c0aed=_0x54b7d9,{r:_0x50ee27,g:_0x36ada0,b:_0x5f3faa}=_0x2e5093(_0xc2420b);return _0x25c293['trBTr'](_0x517e05,_0x25c293[_0x5c0aed(0x411)](_0x50ee27,_0x25c293[_0x5c0aed(0x54a)](0xff,_0x50ee27)*0.52),_0x36ada0+_0x25c293[_0x5c0aed(0x54a)](0xf8,_0x36ada0)*0.52,_0x5f3faa+(0xf0-_0x5f3faa)*0.52);},_0x2ef886=_0x3a23bf=>{const _0x2b4090=_0x54b7d9,_0x62f7cd=/^#[0-9a-fA-F]{6}$/[_0x2b4090(0x2dc)](_0x3a23bf||'')?_0x3a23bf[_0x2b4090(0x452)]():_0x2b4090(0x615),{r:_0x30595d,g:_0x4c0bcf,b:_0x4260f1}=_0x2e5093(_0x62f7cd);return{'label':'Custom','accent':_0x62f7cd,'hoverTint':_0x2b4090(0x2cc)+_0x30595d+',\x20'+_0x4c0bcf+',\x20'+_0x4260f1+',\x200.22)','selfName':_0x33070b(_0x62f7cd)};},_0x5aa83c=()=>{const _0x3b74e5=_0x54b7d9;try{const _0x317b67=localStorage['getItem'](_0x4ee6d0);if(_0x317b67){const _0x32d254=JSON[_0x3b74e5(0x156)](_0x317b67),_0x398986=_0x32d254&&_0x32d254[_0x3b74e5(0x2b4)]===_0x3b74e5(0x2fb)?'custom':_0x3b74e5(0x30b),_0x27831e=_0x32d254&&_0x1674ef[_0x32d254[_0x3b74e5(0x26f)]]?_0x32d254['presetKey']:_0x3b74e5(0x37d),_0x148e81=_0x32d254&&/^#[0-9a-fA-F]{6}$/[_0x3b74e5(0x2dc)](_0x32d254[_0x3b74e5(0x573)]||'')?_0x32d254['customHex'][_0x3b74e5(0x452)]():_0x3b74e5(0x615);let _0x3d1f15=_0x32d254&&[_0x3b74e5(0x70c),_0x3b74e5(0x38d)]['includes'](_0x32d254[_0x3b74e5(0x280)])?_0x32d254[_0x3b74e5(0x280)]:_0x3b74e5(0x2db);if(_0x32d254&&_0x32d254[_0x3b74e5(0x280)]===_0x25c293[_0x3b74e5(0x567)]&&/^#[0-9a-fA-F]{6}$/[_0x3b74e5(0x2dc)](_0x32d254[_0x3b74e5(0x2b7)]||'')){const {r:_0x34060c,g:_0x1adedc,b:_0x3c8e3d}=_0x2e5093(_0x32d254['backgroundHex']);_0x3d1f15=_0x25c293['QlFAA']((0.299*_0x34060c+0.587*_0x1adedc+_0x25c293[_0x3b74e5(0x4b2)](0.114,_0x3c8e3d))/0xff,0.55)?_0x3b74e5(0x70c):_0x3b74e5(0x2db);}const _0x3066c4='#EFECE4';return{'mode':_0x398986,'presetKey':_0x27831e,'customHex':_0x148e81,'backgroundMode':_0x3d1f15,'backgroundHex':_0x3066c4};}}catch(_0x2a8199){}return{'mode':'preset','presetKey':'orange','customHex':'#6AA8E8','backgroundMode':'charcoal','backgroundHex':_0x25c293[_0x3b74e5(0x185)]};};let _0x446a20=_0x5aa83c(),_0x270e00=![],_0x5089eb=![],_0x326ecd=![],_0x37e266=((()=>{const _0x152567=_0x54b7d9;try{const _0x1b047b=localStorage[_0x152567(0x371)](_0x3811c9);return _0x1b047b===_0x152567(0x70d)||_0x1b047b===_0x152567(0x195)?_0x1b047b:_0x152567(0x70d);}catch(_0x446326){return _0x152567(0x70d);}})()),_0x57d07c=![],_0x19a8c0=![];const _0x589d12=((()=>{const _0x909c95=_0x54b7d9;try{const _0x20026b=JSON['parse'](localStorage[_0x909c95(0x371)](_0xf6b9f4)||_0x909c95(0x487));if(_0x20026b&&Array[_0x909c95(0x13e)](_0x20026b['cards']))return _0x20026b[_0x909c95(0x305)];}catch(_0x19ada5){}return[];})());let _0x1f7119=new Map(_0x589d12['filter'](_0x3b86dc=>_0x3b86dc&&typeof _0x3b86dc[_0x54b7d9(0x261)]==='string')[_0x54b7d9(0x44d)](_0x545b67=>[_0x545b67['key'],_0x545b67])),_0x33011b=((()=>{const _0x2a641b=_0x54b7d9;try{const _0x43cd93=JSON[_0x2a641b(0x156)](localStorage[_0x2a641b(0x371)](_0xf6b9f4)||_0x25c293[_0x2a641b(0x247)]);if(_0x43cd93&&Number[_0x2a641b(0x254)](_0x43cd93[_0x2a641b(0x459)])&&Number['isFinite'](_0x43cd93[_0x2a641b(0x2b3)])&&_0x25c293[_0x2a641b(0x6f2)](_0x43cd93[_0x2a641b(0x459)],0x14)&&_0x25c293['MONFP'](_0x43cd93[_0x2a641b(0x2b3)],0x14))return{'width':Math['round'](_0x43cd93['width']),'height':Math['round'](_0x43cd93[_0x2a641b(0x2b3)])};}catch(_0x35dbf4){}return{'width':0x45,'height':0x2b};})()),_0xd81c81={'width':0x0,'height':0x0},_0x3b8f22=-0x1,_0x270d15=![];const _0xd9defb=_0x54b7d9(0x3b0),_0x5d49c6=()=>_0x446a20[_0x54b7d9(0x280)]===_0x54b7d9(0x38d),_0x2a6b01=()=>_0x446a20[_0x54b7d9(0x280)]==='light'?_0x54b7d9(0x193):_0x5d49c6()?_0xd9defb:_0x54b7d9(0x652),_0x5cc773=()=>_0x5d49c6()?'transparent':_0x2a6b01(),_0x230ea2=()=>_0x5d49c6()?'rgba(255,\x20255,\x20255,\x200.30)':_0x2a6b01(),_0x3038b4=()=>_0x54b7d9(0x18f),_0x8cf5ef=()=>_0x446a20[_0x54b7d9(0x280)]==='light',_0x773a4=()=>_0x8cf5ef()?_0x54b7d9(0x652):_0x54b7d9(0x479),_0x25dabf=()=>{const {r:_0x35f446,g:_0x37b6b4,b:_0x6518ac}=_0x2e5093(_0x4a37d9()['accent']);return _0x324afc['OrPqa'](0.299*_0x35f446+0.587*_0x37b6b4+0.114*_0x6518ac,0xff)<0.25;},_0x16e467=()=>_0x25dabf()||_0x5d49c6()?'#FFFFFF':_0x2a6b01(),_0x439ca6=()=>_0x5d49c6()?'rgba(0,\x200,\x200,\x200.14)':_0x8cf5ef()?_0x54b7d9(0x2b9):_0x54b7d9(0x18f),_0x423189=()=>_0x8cf5ef()||_0x25dabf()||_0x5d49c6()?'#FFFFFF':'#242424',_0x4c2a5d=/^[\s↓↑▼▲⌄⌃›‹•·()\d]*(?:expand|collapse|new\s+messages?|jump\s+to\s+(?:latest|bottom)|scroll\s+to\s+(?:latest|bottom))[\s↓↑▼▲⌄⌃›‹•·()\d!]*$/i,_0x192d23=_0x3df916=>{const _0x1e8647=_0x54b7d9,_0x5f26c0=new Set();return _0x3df916[_0x1e8647(0x5e5)]('*')[_0x1e8647(0x36d)](_0x38a543=>{const _0x4d0728=_0x1e8647;if(_0x38a543[_0x4d0728(0x100)](_0x4d0728(0x206)))return;const _0x123b39=(_0x38a543[_0x4d0728(0x43c)][_0x4d0728(0x3d1)]===0x0?_0x38a543[_0x4d0728(0x48c)]||'':'')[_0x4d0728(0x1f0)](),_0xf33f25=(''+(_0x38a543[_0x4d0728(0x5d9)](_0x4d0728(0x465))||''))[_0x4d0728(0x1f0)]()||(''+(_0x38a543['title']||''))['trim']();if(!(_0x123b39&&_0x123b39['length']<=0x1e&&_0x4c2a5d[_0x4d0728(0x2dc)](_0x123b39))&&!(_0xf33f25&&_0xf33f25[_0x4d0728(0x3d1)]<=0x1e&&_0x4c2a5d['test'](_0xf33f25)))return;const _0xc5ae1b=_0x38a543[_0x4d0728(0x100)](_0x4d0728(0x380))||_0x38a543;if(_0x3df916[_0x4d0728(0x382)](_0xc5ae1b)&&_0xc5ae1b!==_0x3df916)_0x5f26c0['add'](_0xc5ae1b);}),_0x3df916[_0x1e8647(0x5e5)](_0x1e8647(0x114))[_0x1e8647(0x36d)](_0x5cb1f3=>_0x5f26c0[_0x1e8647(0x225)](_0x5cb1f3)),_0x5f26c0;},_0xfe116c=/\b(expand|collapse|new\s+messages?|jump\s+to\s+(latest|bottom)|scroll\s+to\s+(latest|bottom))\b/i,_0x4d945a=({r:_0xa9ed5c,g:_0x449cf7,b:_0x3e2794})=>{const _0xc8ecf9=_0x54b7d9,_0xef3690=_0x25c293['VGCxX'](_0xa9ed5c,0xff),_0x517b42=_0x449cf7/0xff,_0xb68ae7=_0x3e2794/0xff,_0x2d90ec=Math['max'](_0xef3690,_0x517b42,_0xb68ae7),_0x3ccabf=Math[_0xc8ecf9(0x5e1)](_0xef3690,_0x517b42,_0xb68ae7),_0x58a012=(_0x2d90ec+_0x3ccabf)/0x2;if(_0x25c293[_0xc8ecf9(0x565)](_0x2d90ec,_0x3ccabf))return{'h':0x0,'s':0x0,'l':_0x58a012};const _0x1d4e2c=_0x2d90ec-_0x3ccabf,_0x598dbd=_0x58a012>0.5?_0x1d4e2c/_0x25c293[_0xc8ecf9(0x54a)](0x2-_0x2d90ec,_0x3ccabf):_0x1d4e2c/(_0x2d90ec+_0x3ccabf);let _0x54f08b;if(_0x2d90ec===_0xef3690)_0x54f08b=(_0x517b42-_0xb68ae7)/_0x1d4e2c+(_0x517b42<_0xb68ae7?0x6:0x0);else{if(_0x25c293[_0xc8ecf9(0x5d1)](_0x2d90ec,_0x517b42))_0x54f08b=_0x25c293['cOcbZ'](_0xb68ae7,_0xef3690)/_0x1d4e2c+0x2;else _0x54f08b=(_0xef3690-_0x517b42)/_0x1d4e2c+0x4;}return{'h':_0x25c293['MNjab'](_0x54f08b,0x3c),'s':_0x598dbd,'l':_0x58a012};},_0x33169f=({h:_0x4b8059,s:_0x599c9e,l:_0x49b4f0})=>{const _0x2075ac=_0x54b7d9,_0x18be94=(0x1-Math[_0x2075ac(0x2a5)](0x2*_0x49b4f0-0x1))*_0x599c9e,_0x3753af=_0x324afc['IHInm'](_0x18be94,_0x324afc['SPhdx'](0x1,Math['abs'](_0x324afc['LGdQq'](_0x4b8059/0x3c,0x2)-0x1))),_0x215eaa=_0x49b4f0-_0x18be94/0x2;let _0x31eb2e;if(_0x324afc[_0x2075ac(0x349)](_0x4b8059,0x3c))_0x31eb2e=[_0x18be94,_0x3753af,0x0];else{if(_0x4b8059<0x78)_0x31eb2e=[_0x3753af,_0x18be94,0x0];else{if(_0x4b8059<0xb4)_0x31eb2e=[0x0,_0x18be94,_0x3753af];else{if(_0x324afc['EIPUU'](_0x4b8059,0xf0))_0x31eb2e=[0x0,_0x3753af,_0x18be94];else{if(_0x4b8059<0x12c)_0x31eb2e=[_0x3753af,0x0,_0x18be94];else _0x31eb2e=[_0x18be94,0x0,_0x3753af];}}}}return _0x517e05((_0x31eb2e[0x0]+_0x215eaa)*0xff,(_0x31eb2e[0x1]+_0x215eaa)*0xff,(_0x31eb2e[0x2]+_0x215eaa)*0xff);},_0x2a6d0e=_0x3fdff1=>{const _0x435832=_0x54b7d9,_0x104f2e={'tIVby':function(_0x27fbea,_0x190d8d){return _0x27fbea/_0x190d8d;},'PiooF':function(_0x38979e,_0x145ab0){return _0x38979e+_0x145ab0;}},{r:_0x4bd909,g:_0x31fd36,b:_0x2b88a9}=_0x2e5093(_0x3fdff1),_0x34fc83=_0x553db2=>{const _0x2d5c76=_hxa_0x4324;return _0x553db2/=0xff,_0x553db2<=0.03928?_0x553db2/12.92:Math['pow'](_0x104f2e[_0x2d5c76(0x50e)](_0x104f2e['PiooF'](_0x553db2,0.055),1.055),2.4);};return 0.2126*_0x34fc83(_0x4bd909)+0.7152*_0x34fc83(_0x31fd36)+0.0722*_0x25c293[_0x435832(0x2c7)](_0x34fc83,_0x2b88a9);},_0x21bce6=(_0x5dc0f7,_0xec50df)=>{const _0x52f3cf=_0x54b7d9,_0x4549fc=_0x2a6d0e(_0x5dc0f7),_0x3607ff=_0x2a6d0e(_0xec50df);return _0x25c293[_0x52f3cf(0x3c7)](Math['max'](_0x4549fc,_0x3607ff),0.05)/(Math['min'](_0x4549fc,_0x3607ff)+0.05);},_0x183c7f=new Map(),_0x3bb149=(_0x7922fc,_0x1dcbb1)=>{const _0x5d140a=_0x54b7d9,_0x3a6a60=_0x7922fc+'|'+_0x1dcbb1;if(_0x183c7f[_0x5d140a(0x5a7)](_0x3a6a60))return _0x183c7f[_0x5d140a(0x21a)](_0x3a6a60);const {h:_0x45cbab,s:_0x1d454c}=_0x4d945a(_0x2e5093(_0x7922fc)),_0x514a55=Math[_0x5d140a(0x5e1)](0.7,Math['max'](0.55,_0x1d454c));let _0x430e20=_0x33169f({'h':_0x45cbab,'s':_0x514a55,'l':0.18});for(let _0x5cbd06=0.5;_0x5cbd06>=0.18;_0x5cbd06-=0.01){const _0x4aef90=_0x25c293[_0x5d140a(0x2c7)](_0x33169f,{'h':_0x45cbab,'s':_0x514a55,'l':_0x5cbd06});if(_0x25c293[_0x5d140a(0x69c)](_0x21bce6,_0x4aef90,_0x1dcbb1)>=4.5){_0x430e20=_0x4aef90;break;}}return _0x183c7f[_0x5d140a(0x2d9)](_0x3a6a60,_0x430e20),_0x430e20;},_0xeaa9d3='#F5E69A',_0x292417=_0x54b7d9(0x52a),_0x46d053=_0x54b7d9(0x3f9),_0x54d7b4=['button[aria-label=\x22Stop\x20whispering\x20and\x20return\x20to\x20pad\x20chat\x22]','.mp-chat-log\x20[data-mp-w]\x20button',_0x324afc[_0x54b7d9(0x1af)],'button[data-mp-wb]',_0x54b7d9(0x4ce),_0x54b7d9(0x209)],_0x30ac0a=_0x324afc['bXpex']+_0x54b7d9(0x61e),_0xbff280=_0x698d22=>Boolean(_0x698d22&&_0x698d22[_0x54b7d9(0x306)]&&(_0x698d22[_0x54b7d9(0x5d9)](_0x54b7d9(0x465))==='Stop\x20whispering\x20and\x20return\x20to\x20pad\x20chat'||_0x698d22[_0x54b7d9(0x100)](_0x54b7d9(0x34b))||/whisper|reply/i['test']((_0x698d22['className']||'')+'\x20'+(_0x698d22[_0x54b7d9(0x5d9)](_0x54b7d9(0x465))||'')))),_0x3c28d9=()=>{const _0x340502=_0x54b7d9;if(_0x446a20['backgroundMode']==='light')return{'bg':_0x25c293['nGbXo'],'border':'#E04848','text':_0x340502(0x652),'self':'#242424','glow':_0x340502(0x25f)};if(_0x446a20[_0x340502(0x280)]===_0x340502(0x38d))return{'bg':'rgba(240,\x2096,\x2084,\x200.55)','border':_0x340502(0x5b1),'text':_0x25c293[_0x340502(0xfe)],'self':_0x340502(0x479),'glow':_0x292417,'logGlow':_0x46d053};return{'bg':'#4A1014','border':'#E04848','text':_0x25c293['QiGDk'],'self':'#E6E6E6','glow':'none'};},_0x55f494=_0x493140=>_0x5d49c6()&&_0x493140&&_0x493140[_0x54b7d9(0x5d9)](_0x54b7d9(0x132))==='true'?'#FFFFFF':_0x423189(),_0x70e331='0\x200\x203px\x20rgba(0,\x200,\x200,\x200.8)',_0x466af8=_0x70e331,_0xa5c000=(_0x7f7690,_0xdaa9a5,_0x5e3fd2)=>_0x5d49c6()&&_0xdaa9a5?_0x5e3fd2?_0x466af8:_0x70e331:_0x54b7d9(0x25f),_0x2e7324=()=>({'bg':'rgb(36,\x2036,\x2036)','text':'#FFFFFF','inner':_0x54b7d9(0x287),'glow':_0x54b7d9(0x25f)}),_0x51b509={'bg':_0x54b7d9(0x281),'border':_0x54b7d9(0x5b1),'text':'#FFFFFF','self':_0x54b7d9(0x287),'glow':_0x54b7d9(0x25f)},_0x4998c6=(_0xe99e2b,_0x40b479,_0x2ccd13)=>{const _0x4fc8a6=_0x54b7d9,_0x546024=_0x2e5093(_0xe99e2b),_0x33d7b9=_0x2e5093(_0x40b479);return _0x517e05(_0x546024['r']+_0x324afc[_0x4fc8a6(0x6a1)](_0x33d7b9['r'],_0x546024['r'])*_0x2ccd13,_0x546024['g']+_0x324afc['IHInm'](_0x33d7b9['g']-_0x546024['g'],_0x2ccd13),_0x546024['b']+(_0x33d7b9['b']-_0x546024['b'])*_0x2ccd13);},_0x1eaa11=_0x41bca4=>{if(!_0x8cf5ef())return _0x41bca4;const _0x23154d=_0x44793c[_0x41bca4]||_0x3bb149(_0x41bca4,_0x5d49c6()?'#EFECE4':_0x2a6b01());if(_0x41bca4===_0xeaa9d3)return _0x23154d;return _0x5d49c6()?_0x4998c6(_0x23154d,_0x41bca4,0.25):_0x23154d;},_0x15ac36=new Map(),_0x4d2d74=(_0x35d3bd,_0x5a4863)=>{const _0x59e5fe=_0x54b7d9,_0xbbca20=_0x35d3bd+'|'+_0x5a4863;if(_0x15ac36[_0x59e5fe(0x5a7)](_0xbbca20))return _0x15ac36['get'](_0xbbca20);let _0x131119=_0x5a4863;try{const _0x2d7bc4=document[_0x59e5fe(0x1a4)](_0x59e5fe(0x2a0))['style'];_0x2d7bc4[_0x59e5fe(0x4c8)](_0x35d3bd,_0x5a4863),_0x131119=_0x2d7bc4[_0x59e5fe(0x6dd)](_0x35d3bd);}catch(_0x1a5bfb){}if(_0x324afc['PXBaC'](_0x15ac36[_0x59e5fe(0x63f)],0xfa0))_0x15ac36[_0x59e5fe(0x1b7)]();return _0x15ac36['set'](_0xbbca20,_0x131119),_0x131119;},_0x115844=[_0x324afc[_0x54b7d9(0x6ed)],'background-image','background-repeat',_0x54b7d9(0x4a0),'background-attachment',_0x324afc['VbQsE'],_0x54b7d9(0x657),'background-position-x',_0x54b7d9(0x6c0)],_0x4b891c=new Map(),_0x51ba2a=(_0x4647a3,_0x21ee82,_0x6ddeb6)=>{const _0x3df807=_0x54b7d9,_0x4c8980=_0x21ee82+'|'+_0x6ddeb6;let _0x5c4d5a=_0x4b891c[_0x3df807(0x21a)](_0x4c8980);if(!_0x5c4d5a){try{const _0x32ac5b=document['createElement']('div')[_0x3df807(0x43b)];_0x32ac5b[_0x3df807(0x4c8)]('background',_0x21ee82,_0x6ddeb6),_0x5c4d5a=_0x115844['map'](_0x297b52=>_0x32ac5b[_0x3df807(0x6dd)](_0x297b52));}catch(_0x48c076){_0x5c4d5a=null;}if(_0x25c293[_0x3df807(0x52f)](_0x4b891c['size'],0x1f4))_0x4b891c[_0x3df807(0x1b7)]();_0x4b891c['set'](_0x4c8980,_0x5c4d5a||[]);}if(!_0x5c4d5a||!_0x5c4d5a[_0x3df807(0x3d1)]||_0x5c4d5a[_0x3df807(0x5f5)](_0x452849=>!_0x452849))return![];const _0x4dd929=(_0x7927b7,_0x140b63)=>_0x7927b7===_0x140b63||(_0x7927b7===_0x3df807(0x25f)||_0x7927b7==='initial')&&(_0x140b63===_0x3df807(0x25f)||_0x140b63===_0x3df807(0x6e5)),_0x19f6ec=(_0x40a276,_0x65e316)=>_0x40a276===_0x65e316||(_0x40a276===_0x3df807(0x660)||_0x40a276===_0x3df807(0x6e5))&&(_0x65e316===_0x3df807(0x660)||_0x65e316===_0x3df807(0x6e5));return _0x115844['every']((_0x3be381,_0x20ab41)=>{const _0x582dbd=_0x3df807,_0x34b4f3=_0x4647a3['style'][_0x582dbd(0x6dd)](_0x3be381),_0x41f413=_0x3be381===_0x582dbd(0x546)?_0x4dd929(_0x34b4f3,_0x5c4d5a[_0x20ab41]):_0x3be381===_0x582dbd(0x1a2)?_0x19f6ec(_0x34b4f3,_0x5c4d5a[_0x20ab41]):_0x34b4f3===_0x5c4d5a[_0x20ab41];return _0x41f413&&_0x25c293['uQJwY'](_0x4647a3[_0x582dbd(0x43b)]['getPropertyPriority'](_0x3be381),_0x6ddeb6);});},_0x323333=(_0x2ded33,_0x460204,_0x62c4ba,_0x1884b5=_0x54b7d9(0x4ac))=>{const _0x21a227=_0x54b7d9;if(!_0x2ded33||!_0x2ded33[_0x21a227(0x43b)])return;if((_0x460204===_0x21a227(0x41c)||_0x460204===_0x21a227(0x1a2))&&_0x62c4ba==='#242424')_0x62c4ba=_0x2a6b01();const _0x371811=_0x2ded33[_0x21a227(0x43b)]['getPropertyValue'](_0x460204),_0x4835ba=_0x2ded33[_0x21a227(0x43b)]['getPropertyPriority'](_0x460204);if(_0x4835ba===_0x1884b5&&(_0x371811===_0x62c4ba||_0x371811&&_0x371811===_0x25c293[_0x21a227(0x58a)](_0x4d2d74,_0x460204,_0x62c4ba)))return;if(_0x25c293[_0x21a227(0x565)](_0x460204,'background')&&_0x62c4ba&&_0x51ba2a(_0x2ded33,_0x62c4ba,_0x1884b5))return;if(_0x460204===_0x21a227(0x546)&&_0x62c4ba===_0x21a227(0x25f)&&_0x25c293['KNpah'](_0x371811,'initial')&&_0x4835ba===_0x1884b5)return;if(_0x25c293[_0x21a227(0x2b5)](_0x62c4ba,'')&&!_0x371811)return;_0x2ded33[_0x21a227(0x43b)][_0x21a227(0x4c8)](_0x460204,_0x62c4ba,_0x1884b5);},_0x5f1449=(_0x208882,_0x3c9c43)=>{const _0x401c60=_0x54b7d9;if(!_0x208882||!_0x208882['style'])return;_0x208882[_0x401c60(0x43b)][_0x401c60(0x6dd)](_0x3c9c43)&&_0x208882[_0x401c60(0x43b)]['removeProperty'](_0x3c9c43);},_0x3d79d8=()=>{const _0x3280e1=_0x54b7d9;try{localStorage[_0x3280e1(0x589)](_0x4ee6d0,JSON[_0x3280e1(0x544)](_0x446a20));}catch(_0x230fa4){}},_0x4a37d9=()=>{const _0x5411a8=_0x54b7d9;if(_0x446a20[_0x5411a8(0x2b4)]==='custom')return _0x324afc['oWaMB'](_0x2ef886,_0x446a20['customHex']);return _0x1674ef[_0x446a20[_0x5411a8(0x26f)]]||_0x1674ef[_0x5411a8(0x37d)];},_0x34553f=':not([id*=\x22shop\x22\x20i]):not([class*=\x22shop\x22\x20i]):not([id*=\x22shop\x22\x20i]\x20*):not([class*=\x22shop\x22\x20i]\x20*)',_0x57d4a6=_0x54b7d9(0x121),_0x14f737=_0x54b7d9(0x199),_0x5d2876=_0x54b7d9(0x4b4),_0x579d58=[_0x324afc['VWLHy'],':not(#edit-bar):not(#edit-bar\x20*)',_0x54b7d9(0x36f),_0x54b7d9(0x455),_0x54b7d9(0x58c),_0x54b7d9(0x3b6),_0x324afc['lZmzU'],':not(#pad-set-spawn):not(#pad-set-spawn\x20*)',_0x54b7d9(0x2be),':not([id*=\x22edit-mode\x22\x20i]):not([class*=\x22edit-mode\x22\x20i]):not([id*=\x22edit-mode\x22\x20i]\x20*):not([class*=\x22edit-mode\x22\x20i]\x20*)',':not([id*=\x22editmode\x22\x20i]):not([class*=\x22editmode\x22\x20i]):not([id*=\x22editmode\x22\x20i]\x20*):not([class*=\x22editmode\x22\x20i]\x20*)',':not([data-edit-mode=\x22true\x22]):not([data-edit-mode=\x22true\x22]\x20*)',_0x54b7d9(0x25a),':not(.editing):not(.editing\x20*):not(.is-editing):not(.is-editing\x20*)',_0x324afc[_0x54b7d9(0x16b)]][_0x54b7d9(0x6ae)](''),_0x138971=_0x54b7d9(0x6c6),_0xff4324=[':not([id*=\x22follow\x22\x20i]):not([class*=\x22follow\x22\x20i])',_0x54b7d9(0x684),':not([id*=\x22player-preview\x22\x20i]):not([class*=\x22player-preview\x22\x20i])',':not([id*=\x22player-preview\x22\x20i]\x20*):not([class*=\x22player-preview\x22\x20i]\x20*)',_0x324afc[_0x54b7d9(0x224)],_0x324afc[_0x54b7d9(0x6b1)]]['join'](''),_0x150618=_0x54b7d9(0x1f5),_0x101edd=':not([data-mp-locked-notice]):not([data-mp-locked-notice]\x20*)',_0x28cbda=[_0x54b7d9(0x27b),_0x54b7d9(0x170),'calendar','advent',_0x54b7d9(0x2ac),_0x54b7d9(0x51b),_0x54b7d9(0x389),'seasonal',_0x54b7d9(0x208),_0x324afc[_0x54b7d9(0x164)],_0x324afc['VpvQb']],_0x1cc948=_0x28cbda['map'](_0x75d7ef=>'[id*=\x22'+_0x75d7ef+'\x22\x20i],\x20[class*=\x22'+_0x75d7ef+'\x22\x20i]')['join'](',\x20'),_0x418174=_0x28cbda[_0x54b7d9(0x44d)](_0x19dde7=>_0x54b7d9(0x5b3)+_0x19dde7+'\x22\x20i]):not([class*=\x22'+_0x19dde7+_0x54b7d9(0x1b4)+_0x19dde7+_0x54b7d9(0x1dd)+_0x19dde7+_0x54b7d9(0x5d0))['join'](''),_0x5f31f5=''+_0x34553f+_0x57d4a6+_0x14f737+_0x5d2876+_0x579d58+_0xff4324+_0x150618+_0x101edd+_0x418174,_0xfb45c0=':not([data-mp-x]):not([data-mp-x]\x20*):not([data-mp-xs])',_0x47e491=[_0x54b7d9(0x1db),_0x54b7d9(0x676),'[id*=\x22community\x22\x20i]',_0x324afc['yOdig'],_0x324afc[_0x54b7d9(0x3ca)],'#clothes-panel',_0x54b7d9(0x578),'[id*=\x22trading\x22\x20i]',_0x54b7d9(0x15f),'#edit-bar',_0x324afc[_0x54b7d9(0x39a)],_0x54b7d9(0x6ef),_0x54b7d9(0x5f1),_0x324afc[_0x54b7d9(0x3b7)],_0x54b7d9(0x4c2),_0x54b7d9(0x5c9),_0x54b7d9(0x43d),_0x54b7d9(0x3a0),_0x54b7d9(0x14b),_0x54b7d9(0x4eb),'[class*=\x22editmode\x22\x20i]',_0x324afc['GgGqZ'],_0x54b7d9(0x5dc),_0x324afc['ZFDOB'],_0x54b7d9(0xfc),_0x54b7d9(0x648),'.mp-edit-mode',_0x324afc['EXLVt'],_0x324afc['MJBMV'],'[id*=\x22player-preview\x22\x20i]',_0x54b7d9(0x397),'[id*=\x22profile-preview\x22\x20i]','[class*=\x22profile-preview\x22\x20i]',_0x324afc[_0x54b7d9(0x182)],_0x324afc[_0x54b7d9(0x18a)],'[class*=\x22level-card\x22\x20i]',_0x54b7d9(0x21f)]['join'](',\x20'),_0x3bfaab=_0x324afc[_0x54b7d9(0x2c6)],_0x26baea=_0x54b7d9(0x222),_0x5e1e8a=_0x54b7d9(0x3e8),_0x451981='button[class*=\x22whisper\x22\x20i],\x20button[class*=\x22reply\x22\x20i],\x20button[aria-label*=\x22whisper\x22\x20i],\x20button[aria-label*=\x22reply\x22\x20i]',_0x117db5=_0x47e491+',\x20'+_0x3bfaab+',\x20'+_0x1cc948+',\x20'+_0x26baea+',\x20'+_0x5e1e8a+',\x20'+_0x451981,_0x4ed6d9=(_0x4dee44,_0x47d904,_0x5db47c)=>{const _0x4d1265=_0x54b7d9;if(_0x5db47c){if(!_0x4dee44[_0x4d1265(0x250)](_0x47d904))_0x4dee44['setAttribute'](_0x47d904,'');}else{if(_0x4dee44[_0x4d1265(0x250)](_0x47d904))_0x4dee44['removeAttribute'](_0x47d904);}},_0x3a1c87=new Map(),_0x1b3e61=_0x17e9fa=>{const _0x1c0d03=_0x54b7d9,_0x2d3f57=_0x324afc[_0x1c0d03(0x279)](_0x17e9fa,document[_0x1c0d03(0x451)])||_0x17e9fa===document[_0x1c0d03(0x385)],_0x32f708=(_0x2d3f57?'P':_0x17e9fa[_0x1c0d03(0x5de)])+'\x01'+_0x17e9fa['id']+'\x01'+(_0x17e9fa[_0x1c0d03(0x5d9)]('class')||'')+'\x01'+(_0x17e9fa[_0x1c0d03(0x5d9)](_0x1c0d03(0x41e))||'')+'\x01'+(_0x17e9fa[_0x1c0d03(0x5d9)](_0x1c0d03(0x497))||'')+'\x01'+(_0x17e9fa[_0x1c0d03(0x5d9)](_0x324afc[_0x1c0d03(0x575)])||'')+'\x01'+(_0x17e9fa[_0x1c0d03(0x5d9)](_0x1c0d03(0x3cf))||'')+'\x01'+(_0x17e9fa[_0x1c0d03(0x5d9)](_0x1c0d03(0x465))||'')+'\x01'+(_0x17e9fa[_0x1c0d03(0x250)]('data-mp-locked-notice')?0x1:0x0);let _0x32593d=_0x3a1c87[_0x1c0d03(0x21a)](_0x32f708);if(_0x32593d===undefined){const _0xac39d6=_0x324afc['oWaMB'](_0x1e9b26,_0x17e9fa);_0x32593d={'state':_0xac39d6,'w':_0x17e9fa[_0x1c0d03(0x306)](_0x26baea),'emo':_0x17e9fa[_0x1c0d03(0x306)](_0x5e1e8a),'wb':_0x17e9fa['matches'](_0x451981)};if(_0x3a1c87[_0x1c0d03(0x63f)]>0xfa0)_0x3a1c87[_0x1c0d03(0x1b7)]();_0x3a1c87[_0x1c0d03(0x2d9)](_0x32f708,_0x32593d);}return _0x32593d;},_0x1e9b26=_0x24024b=>{const _0x3468a0=_0x54b7d9,_0x4ce79c=_0x24024b===document[_0x3468a0(0x451)]||_0x24024b===document['body'];if(_0x24024b['matches'](_0x47e491)||!_0x4ce79c&&_0x24024b['matches'](_0x1cc948))return'x';if(_0x24024b[_0x3468a0(0x306)](_0x3bfaab)||_0x4ce79c&&_0x24024b['matches'](_0x1cc948))return'xs';return'';},_0x5ae107=_0x1299e6=>{const _0x56d6db=_0x54b7d9;if(!(_0x1299e6 instanceof Element))return;const _0x130918=_0x1b3e61(_0x1299e6),_0x336b8d=_0x130918[_0x56d6db(0x1e2)],_0x1a9149=_0x1299e6[_0x56d6db(0x250)](_0x25c293[_0x56d6db(0x444)]),_0x15e78e=_0x1299e6['hasAttribute'](_0x25c293[_0x56d6db(0x625)]);if(_0x336b8d==='x'){if(!_0x1a9149)_0x1299e6[_0x56d6db(0x29f)](_0x25c293[_0x56d6db(0x444)],'');if(_0x15e78e)_0x1299e6[_0x56d6db(0x66a)](_0x56d6db(0x3ea));}else{if(_0x336b8d==='xs'){if(!_0x15e78e)_0x1299e6['setAttribute'](_0x56d6db(0x3ea),'');if(_0x1a9149)_0x1299e6['removeAttribute'](_0x56d6db(0x13c));}else{if(_0x1a9149)_0x1299e6[_0x56d6db(0x66a)]('data-mp-x');if(_0x15e78e)_0x1299e6['removeAttribute'](_0x56d6db(0x3ea));}}_0x4ed6d9(_0x1299e6,_0x56d6db(0x346),_0x130918['w']),_0x4ed6d9(_0x1299e6,'data-mp-emo',_0x130918['emo']),_0x25c293[_0x56d6db(0x229)](_0x4ed6d9,_0x1299e6,'data-mp-wb',_0x130918['wb']);},_0x3b1625=_0x420950=>{const _0x50c666=_0x54b7d9;if(!(_0x420950 instanceof Element))return;if(_0x420950[_0x50c666(0x306)](_0x117db5)||_0x420950[_0x50c666(0x250)](_0x25c293[_0x50c666(0x444)])||_0x420950['hasAttribute'](_0x50c666(0x3ea))||_0x420950[_0x50c666(0x250)](_0x50c666(0x346))||_0x420950[_0x50c666(0x250)](_0x25c293[_0x50c666(0x25b)])||_0x420950[_0x50c666(0x250)]('data-mp-wb'))_0x5ae107(_0x420950);_0x420950['querySelectorAll'](_0x117db5)[_0x50c666(0x36d)](_0x5ae107);};let _0x2cce59=0x0;const _0x220a1b=()=>{const _0x2ba544=_0x54b7d9,_0x88ddca=performance[_0x2ba544(0x312)]();if(_0x2cce59&&_0x88ddca-_0x2cce59<0xbb8)return;_0x2cce59=_0x88ddca,_0x454b45();},_0x454b45=()=>{const _0x2cdbef=_0x54b7d9;document['querySelectorAll'](_0x2cdbef(0x6c3))[_0x2cdbef(0x36d)](_0x5ae107);if(document['documentElement'])_0x25c293[_0x2cdbef(0x10d)](_0x5ae107,document[_0x2cdbef(0x451)]);if(document[_0x2cdbef(0x385)])_0x5ae107(document['body']);document[_0x2cdbef(0x5e5)](_0x117db5)[_0x2cdbef(0x36d)](_0x5ae107);},_0x108560=''+_0xfb45c0+_0x138971,_0x140fef=[_0x54b7d9(0x44e),'#FFD1A8','#F5E69A',_0x54b7d9(0x144),_0x54b7d9(0x37f),_0x54b7d9(0x68c),_0x54b7d9(0x4e5),_0x54b7d9(0x36e),_0x54b7d9(0x3dc),'#F5B8D0'],_0x44793c={'#E8B8A8':_0x324afc['clsHt'],'#FFD1A8':'#CB6110','#F5E69A':_0x54b7d9(0x6c8),'#8FCB9B':_0x54b7d9(0x27d),'#A8E6CF':_0x54b7d9(0x6e7),'#A8E5E0':_0x54b7d9(0x2e0),'#A9D8F2':_0x324afc['Dvsbw'],'#B8C5F5':'#264CD9','#CDB8F5':_0x54b7d9(0x64d),'#F5B8D0':'#D02568'},_0x4a1d28=new Map();let _0x2a04e0=0x0;const _0x4c6731=_0x22e949=>{const _0x281bb4=_0x54b7d9;if(!_0x22e949||!_0x324afc[_0x281bb4(0x543)](_0x22e949,Element))return![];return Boolean(_0x22e949[_0x281bb4(0x100)]('[id*=\x22trade\x22\x20i],\x20[class*=\x22trade\x22\x20i],\x20[id*=\x22trading\x22\x20i],\x20[class*=\x22trading\x22\x20i],\x20[data-mode*=\x22trade\x22\x20i],\x20[data-screen*=\x22trade\x22\x20i],\x20[data-view*=\x22trade\x22\x20i]'));},_0x599957=_0xdeeda6=>{const _0x2a1c15=_0x54b7d9;if(!_0xdeeda6||!(_0xdeeda6 instanceof Element))return![];if(_0xdeeda6['closest'](_0x2a1c15(0x574)+'#pad-lock-button,\x20#pad-remove-item,\x20#pad-link-door,\x20#pad-set-spawn,\x20#pad-spawn-hint,\x20'+_0x2a1c15(0x491)+_0x25c293['fDlPb']))return!![];const _0x43f43d=Boolean(document['body']&&(document[_0x2a1c15(0x385)][_0x2a1c15(0x15c)][_0x2a1c15(0x382)](_0x2a1c15(0x161))||document['body'][_0x2a1c15(0x15c)][_0x2a1c15(0x382)](_0x2a1c15(0x1cf))||document['body'][_0x2a1c15(0x15c)]['contains'](_0x2a1c15(0x3f8))||document['body']['dataset'][_0x2a1c15(0x6ea)]===_0x2a1c15(0x6c4)||document[_0x2a1c15(0x385)][_0x2a1c15(0x664)]['editing']===_0x25c293['nnrQd']));return Boolean(_0x43f43d&&_0xdeeda6['closest'](_0x25c293['pPSlb']));},_0x281690=['[id*=\x22trade\x22\x20i],\x20[class*=\x22trade\x22\x20i],\x20[id*=\x22trading\x22\x20i],\x20[class*=\x22trading\x22\x20i],\x20[data-mode*=\x22trade\x22\x20i],\x20[data-screen*=\x22trade\x22\x20i],\x20[data-view*=\x22trade\x22\x20i]',_0x54b7d9(0x70a),_0x324afc[_0x54b7d9(0x6a2)],'[id*=\x22shop\x22\x20i],\x20[class*=\x22shop\x22\x20i],\x20[id*=\x22community\x22\x20i],\x20[class*=\x22community\x22\x20i],\x20[id*=\x22event\x22\x20i],\x20[class*=\x22event\x22\x20i],\x20#inventory-panel,\x20#clothes-panel']['join'](',\x20'),_0x268427='#places-panel,\x20#corner-tools,\x20[id*=\x22pad-\x22\x20i]';let _0x1faa8b=0x0,_0x375e36=0x0,_0x2f5294=![],_0x30e13c=![],_0x2f2140=new WeakMap(),_0x4db316=0x0,_0x5755e9=![],_0x1d1304=new WeakMap(),_0x32c192=null,_0x1b2ca8=0x0;const _0x1c555f=()=>{const _0x59d958=_0x54b7d9;_0x2f2140=new WeakMap(),_0x1d1304=new WeakMap(),_0x4db316=performance[_0x59d958(0x312)]();const _0x4bbe61=document['body'];_0x5755e9=_0x25c293['otmCh'](Boolean,_0x4bbe61&&(_0x4bbe61[_0x59d958(0x15c)][_0x59d958(0x382)]('edit-mode')||_0x4bbe61['classList']['contains']('mp-edit-mode')||_0x4bbe61[_0x59d958(0x15c)][_0x59d958(0x382)](_0x25c293[_0x59d958(0x3ae)])||_0x4bbe61[_0x59d958(0x664)][_0x59d958(0x6ea)]===_0x59d958(0x6c4)||_0x4bbe61[_0x59d958(0x664)][_0x59d958(0x3f8)]==='true'));},_0x4b52a7=_0x3d69a7=>{const _0x251e01=_0x54b7d9;if(!_0x3d69a7)return 0x0;const _0x5a0fd7=_0x2f2140[_0x251e01(0x21a)](_0x3d69a7);if(_0x5a0fd7!==undefined)return _0x5a0fd7;let _0x74fc3b=_0x3d69a7[_0x251e01(0x3a9)]?_0x4b52a7(_0x3d69a7['parentElement']):0x0;if(_0x3d69a7['hasAttribute']('data-mp-locked-notice'))_0x74fc3b|=0x1;if(_0x3d69a7['id']===_0x370e64||_0x324afc['Uqvhh'](_0x3d69a7['id'],_0xce46fb)||_0x3d69a7['id']===_0x324afc['xbizV'])_0x74fc3b|=0x2;if(_0x3d69a7[_0x251e01(0x306)](_0x281690))_0x74fc3b|=0x4;if(_0x3d69a7!==document['body']&&_0x3d69a7!==document[_0x251e01(0x451)]&&_0x3d69a7[_0x251e01(0x306)](_0x1cc948))_0x74fc3b|=0x4;if(_0x3d69a7[_0x251e01(0x306)](_0x268427))_0x74fc3b|=0x8;return _0x2f2140[_0x251e01(0x2d9)](_0x3d69a7,_0x74fc3b),_0x74fc3b;},_0x47cbad=_0x499b47=>{const _0x1b9513=_0x54b7d9;if(!_0x499b47||!(_0x499b47 instanceof Element))return!![];if(performance[_0x1b9513(0x312)]()-_0x4db316>0xfa)_0x1c555f();const _0x17f553=_0x4b52a7(_0x499b47);if(_0x17f553&0x1)return!![];if(_0x324afc[_0x1b9513(0x294)](_0x17f553,0x2))return![];return Boolean(_0x17f553&0x4||_0x5755e9&&_0x324afc[_0x1b9513(0x592)](_0x17f553,0x8));},_0x49d688=_0x62ac54=>{const _0x2ec08b=_0x54b7d9;if(!_0x62ac54||!(_0x62ac54 instanceof Element))return!![];if(_0x62ac54['closest'](_0x25c293[_0x2ec08b(0x633)]))return!![];if(_0x62ac54['id']===_0x370e64||_0x62ac54['id']===_0xce46fb||_0x62ac54['closest']('#'+_0x370e64+_0x2ec08b(0x1bf)+_0xce46fb))return![];if(_0x25c293[_0x2ec08b(0x528)](_0x62ac54['id'],'bottom-nav')||_0x62ac54[_0x2ec08b(0x100)](_0x2ec08b(0x654)))return![];if(_0x4c6731(_0x62ac54)||_0x25c293[_0x2ec08b(0x4e3)](_0x599957,_0x62ac54))return!![];for(let _0x1b47b8=_0x62ac54;_0x1b47b8&&_0x1b47b8!==document['body']&&_0x1b47b8!==document[_0x2ec08b(0x451)];_0x1b47b8=_0x1b47b8['parentElement']){if(_0x1b47b8[_0x2ec08b(0x306)](_0x1cc948))return!![];}return Boolean(_0x62ac54[_0x2ec08b(0x100)]('[id*=\x22shop\x22\x20i],\x20[class*=\x22shop\x22\x20i],\x20'+_0x2ec08b(0x17c)+'[id*=\x22event\x22\x20i],\x20[class*=\x22event\x22\x20i],\x20'+_0x2ec08b(0x4fe)));},_0x5d56d6=_0x16b76f=>(_0x16b76f||'')['toString']()[_0x54b7d9(0x19a)](/\s+/g,'\x20')[_0x54b7d9(0x1f0)]()['replace'](/^whisper(?:ing)?\s+(?:from|to)\s+/i,'')['replace'](/\s*\((?:whisper(?:s|ing)?|you|me)\)\s*$/i,'')['replace'](/[:：]+\s*$/,'')['trim']()['toLowerCase'](),_0x2b3416=()=>{const _0x4b4cd5=_0x54b7d9;if(_0x32c192&&performance[_0x4b4cd5(0x312)]()-_0x1b2ca8<0x7d0)return new Set(_0x32c192);const _0x44d624=new Set();return document['querySelectorAll'](_0x4b4cd5(0x205))[_0x4b4cd5(0x36d)](_0x232b6f=>{const _0x2237b=_0x4b4cd5;if(_0x47cbad(_0x232b6f))return;const _0x366fec=_0x5d56d6(_0x232b6f[_0x2237b(0x48c)]||'');if(_0x366fec&&_0x366fec[_0x2237b(0x3d1)]<=0x28)_0x44d624['add'](_0x366fec);}),_0x32c192=_0x44d624,_0x1b2ca8=performance['now'](),new Set(_0x44d624);},_0x56a87b=(_0x3bcbf1,_0x4dd544,_0x299eda)=>{const _0x54e25a=_0x54b7d9,_0x30e2a0=_0x5d56d6(_0x3bcbf1);if(_0x30e2a0&&_0x299eda['has'](_0x30e2a0))return!![];if(!_0x4dd544||!_0x4dd544['closest'])return![];if(performance[_0x54e25a(0x312)]()-_0x4db316>0xfa)_0x1c555f();const _0x5f2ab9=_0x1d1304['get'](_0x4dd544);if(_0x25c293['OoQtn'](_0x5f2ab9,undefined))return _0x5f2ab9;const _0x365d87=Boolean(_0x4dd544[_0x54e25a(0x100)](_0x54e25a(0x203)));return _0x1d1304[_0x54e25a(0x2d9)](_0x4dd544,_0x365d87),_0x365d87;},_0xedf550=new Array(_0x140fef[_0x54b7d9(0x3d1)])['fill'](0x0);let _0x499054=null;const _0x28da5e=_0x140fef[_0x54b7d9(0x44d)](_0x77d6a4=>_0x4d945a(_0x2e5093(_0x77d6a4))['h']),_0x337438=(_0x5735cf,_0x5c460a)=>{const _0x18eebd=_0x54b7d9,_0x35738a=_0x324afc[_0x18eebd(0x1fc)](Math[_0x18eebd(0x2a5)](_0x5735cf-_0x5c460a),0x168);return _0x35738a>0xb4?0x168-_0x35738a:_0x35738a;},_0x2a0391=()=>{const _0x2d1a35=_0x54b7d9,_0x1d09c2={'XgsYA':function(_0x107e85,_0x445f8f){const _0x3f5475=_hxa_0x4324;return _0x324afc[_0x3f5475(0x6a1)](_0x107e85,_0x445f8f);}};let _0x284d5f=Infinity,_0x582a45=[];_0xedf550[_0x2d1a35(0x36d)]((_0x438a78,_0x4fc3b2)=>{const _0x4a74c0=_0x2d1a35,_0x398497=_0x438a78+(_0x4fc3b2===_0x499054?0.5:0x0);if(_0x398497<_0x284d5f)_0x284d5f=_0x398497,_0x582a45=[_0x4fc3b2];else{if(_0x398497===_0x284d5f)_0x582a45[_0x4a74c0(0x569)](_0x4fc3b2);}});const _0x542522=_0xedf550['map']((_0x2f2dc8,_0x4169d5)=>_0x2f2dc8>0x0?_0x4169d5:-0x1)[_0x2d1a35(0x59f)](_0x33c901=>_0x33c901>=0x0);if(!_0x542522[_0x2d1a35(0x3d1)])return _0x582a45[Math[_0x2d1a35(0x216)](Math['random']()*_0x582a45[_0x2d1a35(0x3d1)])];let _0x56018c=-0x1,_0x1e2f9e=[];return _0x582a45[_0x2d1a35(0x36d)](_0x411cae=>{const _0x2da7df=_0x2d1a35,_0x4a631a=Math['min'](..._0x542522[_0x2da7df(0x59f)](_0x562cb9=>_0x562cb9!==_0x411cae)[_0x2da7df(0x44d)](_0x266802=>_0x337438(_0x28da5e[_0x411cae],_0x28da5e[_0x266802])),0x168);if(_0x4a631a>_0x56018c+0.5)_0x56018c=_0x4a631a,_0x1e2f9e=[_0x411cae];else{if(Math[_0x2da7df(0x2a5)](_0x1d09c2[_0x2da7df(0x3ad)](_0x4a631a,_0x56018c))<=0.5)_0x1e2f9e['push'](_0x411cae);}}),_0x1e2f9e[Math[_0x2d1a35(0x216)](_0x324afc['IHInm'](Math[_0x2d1a35(0x693)](),_0x1e2f9e[_0x2d1a35(0x3d1)]))];},_0x5c62a0=(_0x46813e,_0x1bbfda=![])=>{const _0x3d1684=_0x54b7d9,_0x4d6e20=_0x5d56d6(_0x46813e);if(!_0x4d6e20)return null;if(_0x4a1d28['has'](_0x4d6e20))return _0x4a1d28['get'](_0x4d6e20);let _0xf804ad;return _0x1bbfda?(_0xf804ad=_0x499054!==null?_0x499054:Math[_0x3d1684(0x216)](Math[_0x3d1684(0x693)]()*_0x140fef['length']),_0x499054=_0xf804ad):_0xf804ad=_0x2a0391(),_0xedf550[_0xf804ad]+=0x1,_0x4a1d28[_0x3d1684(0x2d9)](_0x4d6e20,_0xf804ad),_0xf804ad;},_0x5b2676=_0x54b7d9(0x39b),_0x1a600c=[_0x324afc['EQWRp'],'.mp-emoji-panel',_0x54b7d9(0x3a7),_0x324afc['SuOKN'],_0x324afc[_0x54b7d9(0x66f)],_0x324afc[_0x54b7d9(0x27f)],_0x324afc['ZttMV'],'#phone-chat\x20.mp-emoji-panel']['map'](_0x413969=>''+_0x413969+_0xfb45c0)[_0x54b7d9(0x6ae)](','),_0x2f94b6=['#mp-emoji-picker','.mp-emoji-picker',_0x54b7d9(0x607),'.emoji-picker','.emoji-panel'],_0x2868f4=_0x2f94b6[_0x54b7d9(0x3ee)](_0x6a8402=>[_0x6a8402+_0x54b7d9(0x181),_0x6a8402+_0x54b7d9(0x5fe),_0x6a8402+_0x54b7d9(0x722),_0x6a8402+_0x54b7d9(0x3cc)])[_0x54b7d9(0x44d)](_0x1f3ca3=>''+_0x1f3ca3+_0xfb45c0)['join'](','),_0x25c44b=[_0x54b7d9(0x6e6),_0x54b7d9(0x450),_0x324afc[_0x54b7d9(0x3e3)]],_0x2488d7=_0x25c44b[_0x54b7d9(0x6ae)](',\x20'),_0x14c162=_0x25c44b[_0x54b7d9(0x44d)](_0x599942=>''+_0x599942+_0x108560)['join'](','),_0x3f08c6=_0x25c44b[_0x54b7d9(0x3ee)](_0x12ae8f=>[_0x12ae8f+_0x54b7d9(0x36c)+_0x108560,_0x12ae8f+'\x20[class*=\x22sender\x22\x20i]'+_0x108560,_0x12ae8f+'\x20[class*=\x22author\x22\x20i]'+_0x108560,_0x12ae8f+'\x20>\x20header'+_0x108560])[_0x54b7d9(0x6ae)](','),_0x26a851=[_0x54b7d9(0x1a3)+_0xfb45c0,_0x54b7d9(0x2c0)+_0xfb45c0]['join'](','),_0x1aca88=[_0x54b7d9(0x3c4)+_0xfb45c0,'[data-mp-rate=\x22down\x22]'+_0xfb45c0][_0x54b7d9(0x6ae)](','),_0x563622=[_0x324afc[_0x54b7d9(0x51f)],'#player-hud-card\x20.hud-card',_0x54b7d9(0x5e6),'#player-hud-card\x20button',_0x54b7d9(0x375),'#top-hud\x20[role=\x22button\x22]','#player-hud-card\x20[role=\x22button\x22]',_0x54b7d9(0x728),_0x324afc['MEQFh'],_0x54b7d9(0x42d),_0x54b7d9(0x217),_0x54b7d9(0x570),_0x324afc[_0x54b7d9(0x2a8)]][_0x54b7d9(0x44d)](_0x391618=>''+_0x391618+_0xfb45c0)[_0x54b7d9(0x6ae)](','),_0x10d980=()=>{const _0x1b4038=_0x54b7d9;document[_0x1b4038(0x5e5)]('.room-vote-up')['forEach'](_0x29e816=>{const _0x3cf3ac=_0x1b4038;!_0x25c293['hFyft'](_0x47cbad,_0x29e816)&&_0x25c293[_0x3cf3ac(0x6d1)](_0x29e816[_0x3cf3ac(0x5d9)](_0x3cf3ac(0xff)),'up')&&_0x29e816[_0x3cf3ac(0x29f)]('data-mp-rate','up');}),document['querySelectorAll'](_0x1b4038(0x3c4))[_0x1b4038(0x36d)](_0x44735e=>{const _0x2bbe16=_0x1b4038;!_0x47cbad(_0x44735e)&&_0x25c293['INmkt'](_0x44735e[_0x2bbe16(0x5d9)]('data-mp-rate'),_0x2bbe16(0x33a))&&_0x44735e[_0x2bbe16(0x29f)](_0x25c293['MAUQN'],_0x25c293[_0x2bbe16(0x69a)]);});},_0x575604=(_0x57a508=null)=>{const _0x262164=_0x54b7d9,_0x3c2b41={'NLSPl':'7px\x2011px','WubOc':'border-box','gBhNB':_0x262164(0x1a2),'nIRJQ':_0x324afc['GDdoq'],'WjgdJ':function(_0x17c25e,_0x147556,_0x4b18b0,_0x2d5906){return _0x17c25e(_0x147556,_0x4b18b0,_0x2d5906);},'Msgkd':_0x262164(0x504),'uvdrQ':function(_0x525996,_0xa0f67b,_0x32a4d3,_0x38e2d4){return _0x525996(_0xa0f67b,_0x32a4d3,_0x38e2d4);},'ghmxr':_0x262164(0x604),'CCFKE':_0x262164(0x6aa)},_0x324ca1=_0x57a508?_0x57a508[_0x262164(0x5e5)](':scope\x20>\x20.mp-stacked-message.mp-whisper-message'):document[_0x262164(0x5e5)]('.mp-stacked-message.mp-whisper-message');if(!_0x324ca1[_0x262164(0x3d1)])return;const _0x3c0924=_0x2e7324(),_0x2b3361=_0x51b509;_0x324ca1[_0x262164(0x36d)](_0x54caf5=>{const _0x16e54e=_0x262164;if(_0x47cbad(_0x54caf5)||_0x54caf5[_0x16e54e(0x100)](_0x16e54e(0x46e)))return;const _0xd463f5=_0x57a508||_0x54caf5[_0x16e54e(0x100)]('.mp-bubble.mp-message-stack');if(_0xd463f5&&!_0x47cbad(_0xd463f5)){const _0xc0f34e='1|4|2|0|3'[_0x16e54e(0x430)]('|');let _0x31ca8e=0x0;while(!![]){switch(_0xc0f34e[_0x31ca8e++]){case'0':_0x323333(_0xd463f5,_0x16e54e(0x62b),_0x3c2b41['NLSPl']);continue;case'1':_0x323333(_0xd463f5,_0x16e54e(0x1a2),_0x3c0924['bg']);continue;case'2':_0x323333(_0xd463f5,_0x16e54e(0x1a8),_0x16e54e(0x18f));continue;case'3':_0x323333(_0xd463f5,_0x16e54e(0x512),_0x3c2b41[_0x16e54e(0x40a)]);continue;case'4':_0x323333(_0xd463f5,_0x16e54e(0x546),_0x16e54e(0x25f));continue;}break;}}_0x323333(_0x54caf5,_0x3c2b41[_0x16e54e(0x682)],_0x2b3361['bg']),_0x323333(_0x54caf5,_0x16e54e(0x546),_0x3c2b41[_0x16e54e(0x390)]),_0x323333(_0x54caf5,'color',_0x2b3361['text']),_0x323333(_0x54caf5,_0x16e54e(0x4cb),_0x2b3361[_0x16e54e(0x332)]),_0x3c2b41[_0x16e54e(0x150)](_0x323333,_0x54caf5,_0x16e54e(0x658),_0x16e54e(0x381)+_0x2b3361[_0x16e54e(0x658)]),_0x323333(_0x54caf5,'border-radius',_0x16e54e(0x215)),_0x323333(_0x54caf5,'box-sizing','border-box'),_0x323333(_0x54caf5,_0x3c2b41[_0x16e54e(0x418)],'block'),_0x3c2b41[_0x16e54e(0x11e)](_0x323333,_0x54caf5,_0x16e54e(0x459),_0x3c2b41['ghmxr']),_0x323333(_0x54caf5,'max-width',_0x3c2b41[_0x16e54e(0x4cd)]),_0x323333(_0x54caf5,_0x16e54e(0x3d4),'0'),_0x323333(_0x54caf5,_0x16e54e(0x62b),'7px\x2010px'),_0x54caf5[_0x16e54e(0x5e5)]('*')[_0x16e54e(0x36d)](_0x1005b7=>{const _0x5c98df=_0x16e54e;!_0x47cbad(_0x1005b7)&&!_0x1005b7[_0x5c98df(0x100)](_0x5c98df(0x29c))&&!_0x1005b7['hasAttribute']('data-mp-pastel-name')&&!_0x1005b7['hasAttribute']('data-mp-self-name')&&(_0x323333(_0x1005b7,'color',_0x2b3361['text']),_0x323333(_0x1005b7,'text-shadow',_0x2b3361[_0x5c98df(0x332)]));});});},_0x32408d=(_0x5bdf38=null,_0x255c6a=null)=>{const _0x50b931=_0x54b7d9,_0x21d5d1={'YIGlj':_0x324afc['hvCqW'],'QLMtP':_0x324afc['sEHmb'],'fLvdk':function(_0x1fa089,_0x39d9f6,_0x1e4ce6,_0x109336,_0xc047c7,_0x2bebba){return _0x1fa089(_0x39d9f6,_0x1e4ce6,_0x109336,_0xc047c7,_0x2bebba);}},_0x115ca8=(_0x4313b5,_0x5c515d)=>{const _0x5d9216=_hxa_0x4324;if(_0x4313b5&&_0x5c515d)return _0x21d5d1['YIGlj'];if(_0x4313b5)return _0x5d9216(0x3a4);if(_0x5c515d)return _0x5d9216(0x483);return _0x21d5d1[_0x5d9216(0x265)];},_0xaa9511=(_0x2efef8,_0x4dc9d8,_0x448448,_0x2ed2f1,_0x36629c=_0x115ca8)=>{const _0x1aef12=_hxa_0x4324,_0x32284f={'RNAsP':_0x1aef12(0x5ad),'oXUoa':function(_0x50df7b,_0x131766,_0x221e6d,_0xd32ed6){return _0x50df7b(_0x131766,_0x221e6d,_0xd32ed6);},'UIOeI':function(_0x3e85f1,_0x36c1ef){return _0x3e85f1(_0x36c1ef);}},_0x55f4a0=Array[_0x1aef12(0x3e0)](_0x2efef8)[_0x1aef12(0x59f)](_0xa385da=>!_0x47cbad(_0xa385da))['map'](_0x363537=>({'element':_0x363537,'player':_0x4dc9d8(_0x363537)?_0x448448(_0x363537):null,'whisper':_0x4dc9d8(_0x363537)}));_0x55f4a0[_0x1aef12(0x36d)]((_0x6f84ad,_0x985b4f)=>{const _0x1b342b=_0x1aef12,_0x1f1a83={'xfIZH':_0x32284f[_0x1b342b(0x232)],'AXDZf':function(_0x56e438,_0x136b5c,_0x19c206){return _0x56e438(_0x136b5c,_0x19c206);},'DjeaO':_0x1b342b(0x1aa),'GqvIi':function(_0x1fc2ec,_0x538afa,_0x27fb69,_0x4f37b8){return _0x32284f['oXUoa'](_0x1fc2ec,_0x538afa,_0x27fb69,_0x4f37b8);},'tJWQc':function(_0x6f2e7f,_0x385ede,_0x21782b){return _0x6f2e7f(_0x385ede,_0x21782b);}};if(!_0x6f84ad[_0x1b342b(0x6eb)])return;const _0x2aec96=_0x55f4a0[_0x985b4f-0x1],_0x47f7cc=_0x55f4a0[_0x985b4f+0x1],_0x23f02b=Boolean(_0x6f84ad['player']&&_0x2aec96?.[_0x1b342b(0x6eb)]&&_0x2aec96['player']===_0x6f84ad['player']),_0x455069=Boolean(_0x6f84ad[_0x1b342b(0x5af)]&&_0x47f7cc?.[_0x1b342b(0x6eb)]&&_0x47f7cc['player']===_0x6f84ad[_0x1b342b(0x5af)]);_0x32284f[_0x1b342b(0x460)](_0x2ed2f1,_0x6f84ad['element'])['forEach'](_0x64b14f=>{const _0x41225f=_0x1b342b;if(!_0x64b14f||_0x47cbad(_0x64b14f))return;_0x323333(_0x64b14f,_0x41225f(0x724),_0x36629c(_0x23f02b,_0x455069)),_0x23f02b?(_0x323333(_0x64b14f,_0x41225f(0x480),'0'),_0x323333(_0x64b14f,_0x41225f(0x1aa),_0x64b14f['closest']('#phone-pad-chat')?'0':_0x1f1a83[_0x41225f(0x5b5)])):(_0x1f1a83['AXDZf'](_0x5f1449,_0x64b14f,'border-top-width'),_0x1f1a83[_0x41225f(0x665)](_0x5f1449,_0x64b14f,_0x1f1a83[_0x41225f(0x712)])),_0x455069?(_0x1f1a83[_0x41225f(0x6b8)](_0x323333,_0x64b14f,_0x41225f(0x3c0),'0'),_0x323333(_0x64b14f,'margin-bottom','0')):(_0x1f1a83[_0x41225f(0x167)](_0x5f1449,_0x64b14f,_0x41225f(0x3c0)),_0x5f1449(_0x64b14f,_0x41225f(0x45a)));});});},_0x4e9667=_0x1062c7=>{const _0x38b58c=_hxa_0x4324,_0x23a6e3={'XprIO':'8px'};if(!_0x1062c7||_0x47cbad(_0x1062c7))return;_0x21d5d1[_0x38b58c(0x715)](_0xaa9511,_0x1062c7['children'],_0xc7da83=>_0xc7da83['matches']('.mp-whisper'),_0x364ba3=>(_0x364ba3['getAttribute'](_0x38b58c(0x218))||'')[_0x38b58c(0x1f0)]()[_0x38b58c(0x35c)]()+'|'+(_0x364ba3[_0x38b58c(0x5d9)](_0x38b58c(0x419))||'')[_0x38b58c(0x1f0)]()[_0x38b58c(0x35c)](),_0x19a34a=>[_0x19a34a],(_0x263df0,_0x1be668)=>{const _0xb6b2de=_0x38b58c;if(_0x263df0&&_0x1be668)return'0';if(_0x263df0)return _0xb6b2de(0x467);if(_0x1be668)return _0xb6b2de(0x3a2);return _0x23a6e3[_0xb6b2de(0x6c1)];});};if(_0x255c6a)_0x4e9667(_0x255c6a);else!_0x5bdf38&&document['querySelectorAll'](_0x324afc[_0x50b931(0x40c)])['forEach'](_0x4e9667);const _0xcf7c0a=_0x5bdf38?[_0x5bdf38]:_0x255c6a?[]:document[_0x50b931(0x5e5)](_0x50b931(0x6b2));_0xcf7c0a[_0x50b931(0x36d)](_0x554d0e=>{const _0x57ff5f=_0x50b931;if(_0x47cbad(_0x554d0e))return;const _0x411970=_0x554d0e['querySelector'](_0x25c293[_0x57ff5f(0x356)]);if(!_0x411970)return;const _0x5cf576=_0x554d0e['querySelector'](_0x57ff5f(0x2c1)),_0x414a01=(_0x5cf576?.[_0x57ff5f(0x48c)]||'')[_0x57ff5f(0x1f0)]()['replace'](/\s+/g,'\x20')[_0x57ff5f(0x35c)](),_0x213647=(_0x414a01||_0x554d0e[_0x57ff5f(0x5d9)](_0x25c293[_0x57ff5f(0x127)])||_0x554d0e['getAttribute'](_0x57ff5f(0x51a))||_0x554d0e[_0x57ff5f(0x5d9)](_0x57ff5f(0x2e7))||_0x554d0e['getAttribute'](_0x57ff5f(0x218))||'')[_0x57ff5f(0x1f0)]()['toLowerCase']();_0xaa9511(_0x554d0e[_0x57ff5f(0x43c)],_0x446c0e=>_0x446c0e[_0x57ff5f(0x306)](_0x57ff5f(0x12c)),()=>_0x213647,_0x418e10=>[_0x418e10],(_0x1db47c,_0x1dc6a7)=>{const _0x2a62e1=_0x57ff5f;if(_0x1db47c&&_0x1dc6a7)return'0';if(_0x1db47c)return _0x2a62e1(0x467);if(_0x1dc6a7)return'8px\x208px\x200\x200';return _0x2a62e1(0x215);});});},_0x396508=()=>{const _0x51d27e=_0x54b7d9,_0x5cf6f3={'EzuIp':'data-player','qMJBS':_0x25c293['HtnYc'],'NTelj':'border-box','FjSra':'text-shadow','knboQ':'background-image','dGioY':_0x51d27e(0x6c4),'JnWut':function(_0x2b04de,_0x34bc3a,_0x2ce36a){const _0x35b1b8=_0x51d27e;return _0x25c293[_0x35b1b8(0x134)](_0x2b04de,_0x34bc3a,_0x2ce36a);},'NYIFS':function(_0x946d0b,_0x4c66cd,_0x1abea9,_0x24ceb4){return _0x946d0b(_0x4c66cd,_0x1abea9,_0x24ceb4);},'vYPte':_0x51d27e(0x4b6),'MAcFb':function(_0x286f65,_0x37c6cc,_0x39d43a,_0x5a951b){return _0x286f65(_0x37c6cc,_0x39d43a,_0x5a951b);},'IZQki':function(_0x582c95,_0x1980fd){return _0x582c95(_0x1980fd);},'AxJKt':_0x51d27e(0x117),'FpYmF':_0x51d27e(0x6e6),'xZJqe':_0x51d27e(0x719),'WOrNc':'data-mp-pastel-name','mWrlQ':function(_0x580590,_0x2bea28){return _0x580590===_0x2bea28;}},_0x387f09=_0x4a37d9(),_0x38c386=_0x25c293[_0x51d27e(0x520)],_0x12e720=_0x2b3416();_0x12e720[_0x51d27e(0x36d)](_0x37fe43=>_0x5c62a0(_0x37fe43,!![]));const _0x5de812=new Set();document['querySelectorAll']('#phone-pad-chat\x20.mp-chat-log\x20>\x20div[data-player]\x20>\x20strong')[_0x51d27e(0x36d)](_0x3d5e8a=>{const _0x5c8d35=_0x51d27e,_0x3f8e39=_0x3d5e8a['parentElement']?.['getAttribute'](_0x5c8d35(0x218));_0x3f8e39&&!_0x3d5e8a[_0x5c8d35(0x3a9)][_0x5c8d35(0x306)](_0x5c8d35(0x523))&&_0x12e720['has'](_0x5d56d6(_0x3d5e8a['textContent']||''))&&_0x5de812['add'](_0x3f8e39);}),document[_0x51d27e(0x5e5)](_0x51d27e(0x41f))['forEach'](_0xa6c803=>{const _0x45c41e=_0x51d27e;_0x5de812[_0x45c41e(0x5a7)](_0xa6c803['getAttribute'](_0x5cf6f3['EzuIp']))?_0xa6c803[_0x45c41e(0x29f)](_0x45c41e(0x1e8),'true'):_0xa6c803[_0x45c41e(0x66a)](_0x45c41e(0x1e8));});const _0x18f508=_0x446a20['mode']+':'+_0x446a20['presetKey']+':'+_0x446a20['customHex']+':'+_0x446a20[_0x51d27e(0x280)]+':'+[..._0x12e720][_0x51d27e(0x6ae)](','),_0x4825b8=(_0x3d975f,_0x44451f)=>{const _0x101930=_0x51d27e,_0xd3b8ae={'JXLMH':'text-shadow','piVov':'-webkit-text-fill-color','MzKET':_0x101930(0x485)};if(!_0x3d975f||_0x47cbad(_0x3d975f))return;const _0x3625b0=(_0x44451f||'')[_0x101930(0x1f0)](),_0x1417dd=_0x5cf6f3[_0x101930(0x1c7)](Boolean,_0x3d975f[_0x101930(0x100)]('#phone-pad-chat\x20.mp-chat-log')),_0x2053ea=_0x1417dd?_0x12e720['has'](_0x5d56d6(_0x3625b0)):_0x5cf6f3[_0x101930(0x54c)](_0x56a87b,_0x3625b0,_0x3d975f,_0x12e720),_0x3fa4ba=Boolean(_0x3d975f[_0x101930(0x100)](_0x5cf6f3[_0x101930(0x1d3)])),_0x724225=_0x1417dd?null:_0x3d975f[_0x101930(0x100)](_0x5cf6f3['FpYmF']),_0x417269=Boolean(_0x724225&&(_0x724225[_0x101930(0x306)](_0x101930(0x4e7))||_0x724225['querySelector'](_0x101930(0x2c5)))),_0x2695b1=_0x5ec270=>_0x1417dd?!_0x3fa4ba||_0x8cf5ef()||_0x5d49c6()?_0x1eaa11(_0x5ec270):_0x5ec270:_0x5ec270,_0x4596e8=_0x18f508+'|'+_0x3625b0[_0x101930(0x35c)]()+'|'+(_0x2053ea?_0x5cf6f3['xZJqe']:'pastel')+'|'+(_0x1417dd?'pad':_0x101930(0x631))+'|'+(_0x3fa4ba?'w':'n')+'|'+(_0x417269?'wb':'nb');if(_0x3d975f['dataset']['mpSpeakerSig']===_0x4596e8)return;_0x3d975f['dataset']['mpSpeakerSig']=_0x4596e8,_0x3d975f[_0x101930(0x66a)](_0x5cf6f3['WOrNc']),_0x3d975f[_0x101930(0x66a)]('data-mp-self-name');const _0x9d1f29=[_0x3d975f,...Array[_0x101930(0x3e0)](_0x3d975f[_0x101930(0x5e5)]('*'))][_0x101930(0x59f)](_0x22b8ae=>!_0x47cbad(_0x22b8ae));if(_0x2053ea&&_0x1417dd){{const _0x5047a0=_0x5c62a0(_0x3625b0);if(_0x5047a0!==null){const _0x45be11=String(_0x5047a0),_0x278f17=_0x2695b1(_0x140fef[_0x5047a0]),_0x52a88e=_0xa5c000(_0x140fef[_0x5047a0],_0x1417dd,_0x3fa4ba);_0x3d975f['setAttribute'](_0x5cf6f3[_0x101930(0x17f)],_0x45be11),_0x9d1f29[_0x101930(0x36d)](_0x33e9b6=>{const _0x3cded9=_0x101930,_0x3a84d6='3|5|0|2|6|4|1'['split']('|');let _0x5c9290=0x0;while(!![]){switch(_0x3a84d6[_0x5c9290++]){case'0':_0x323333(_0x33e9b6,'color',_0x278f17);continue;case'1':_0x323333(_0x33e9b6,_0x5cf6f3[_0x3cded9(0x420)],_0x3cded9(0x485));continue;case'2':_0x323333(_0x33e9b6,'-webkit-text-fill-color',_0x278f17);continue;case'3':_0x33e9b6['setAttribute']('data-mp-pastel-name',_0x45be11);continue;case'4':_0x323333(_0x33e9b6,_0x3cded9(0x657),_0x5cf6f3[_0x3cded9(0x124)]);continue;case'5':_0x323333(_0x33e9b6,_0x5cf6f3['FjSra'],_0x52a88e);continue;case'6':_0x323333(_0x33e9b6,_0x5cf6f3[_0x3cded9(0x461)],'none');continue;}break;}});}return;}_0x3d975f[_0x101930(0x29f)](_0x101930(0x3e4),'true'),_0x9d1f29['forEach'](_0x1a07e3=>{const _0x31cfb0=_0x101930;_0x1a07e3['setAttribute'](_0x31cfb0(0x3e4),_0x5cf6f3[_0x31cfb0(0x5e8)]),_0x1417dd?(_0x5cf6f3[_0x31cfb0(0x47b)](_0x5f1449,_0x1a07e3,_0x5cf6f3[_0x31cfb0(0x461)]),_0x5f1449(_0x1a07e3,_0x31cfb0(0x657)),_0x5f1449(_0x1a07e3,'-webkit-background-clip'),_0x323333(_0x1a07e3,_0x31cfb0(0x352),'#E6E6E6'),_0x5cf6f3[_0x31cfb0(0x2fe)](_0x323333,_0x1a07e3,_0x5cf6f3[_0x31cfb0(0x39e)],_0x31cfb0(0x287))):(_0x5cf6f3[_0x31cfb0(0x54c)](_0x323333,_0x1a07e3,_0x31cfb0(0x352),'#E6E6E6'),_0x323333(_0x1a07e3,_0x31cfb0(0x4b6),'#E6E6E6'),_0x5f1449(_0x1a07e3,_0x31cfb0(0x546)),_0x5f1449(_0x1a07e3,'background-clip'),_0x5f1449(_0x1a07e3,_0x31cfb0(0x6fa)));});return;}const _0x153247=_0x5c62a0(_0x3625b0);if(_0x153247===null)return;const _0x552de6=_0x2695b1(_0x140fef[_0x153247]),_0x28dc9b=_0xa5c000(_0x140fef[_0x153247],_0x1417dd,_0x3fa4ba),_0x5e291a=String(_0x153247);_0x3d975f[_0x101930(0x29f)](_0x101930(0x409),_0x5e291a),_0x9d1f29[_0x101930(0x36d)](_0x4ce10d=>{const _0x11ea35=_0x101930;_0x4ce10d[_0x11ea35(0x29f)]('data-mp-pastel-name',_0x5e291a),_0x323333(_0x4ce10d,_0xd3b8ae['JXLMH'],_0x28dc9b),_0x323333(_0x4ce10d,_0x11ea35(0x352),_0x552de6),_0x323333(_0x4ce10d,_0xd3b8ae['piVov'],_0x552de6),_0x323333(_0x4ce10d,'background-image',_0x11ea35(0x25f)),_0x323333(_0x4ce10d,_0x11ea35(0x657),_0xd3b8ae['MzKET']),_0x323333(_0x4ce10d,_0x11ea35(0x6fa),_0xd3b8ae['MzKET']);});},_0x403d76=document[_0x51d27e(0x5e5)](_0x2488d7);_0x403d76[_0x51d27e(0x36d)](_0x3ff570=>{const _0x2f87a8=_0x51d27e,_0x5ef4a9={'rzzuw':function(_0x13cccb,_0x1cff22){return _0x5cf6f3['IZQki'](_0x13cccb,_0x1cff22);}};if(_0x47cbad(_0x3ff570)||_0x3ff570[_0x2f87a8(0x100)](_0x2f87a8(0x46e)))return;let _0x53a3f8=_0x3ff570[_0x2f87a8(0x1dc)](':scope\x20>\x20.mp-bubble-speaker')||_0x3ff570['querySelector'](_0x2f87a8(0x513))||_0x3ff570[_0x2f87a8(0x1dc)](_0x38c386);if(_0x53a3f8&&_0x47cbad(_0x53a3f8))_0x53a3f8=null;if(!_0x53a3f8){const _0x3e4561=Array[_0x2f87a8(0x3e0)](_0x3ff570['children'])['find'](_0x313d05=>{const _0x3dd89d=_0x2f87a8;if(_0x5ef4a9[_0x3dd89d(0x31d)](_0x47cbad,_0x313d05))return![];const _0x332d97=(_0x313d05['textContent']||'')[_0x3dd89d(0x1f0)]();return _0x332d97['length']>0x0&&_0x332d97[_0x3dd89d(0x3d1)]<=0x24&&_0x313d05[_0x3dd89d(0x43c)]['length']===0x0;});if(_0x3e4561&&_0x3ff570[_0x2f87a8(0x43c)][_0x2f87a8(0x3d1)]>0x1)_0x53a3f8=_0x3e4561;}const _0x5a3a22=_0x53a3f8&&(_0x53a3f8[_0x2f87a8(0x48c)]||'')[_0x2f87a8(0x1f0)]()||_0x3ff570[_0x2f87a8(0x5d9)](_0x2f87a8(0x37c))||_0x3ff570['getAttribute'](_0x2f87a8(0x51a))||_0x3ff570[_0x2f87a8(0x5d9)]('data-user')||_0x3ff570[_0x2f87a8(0x5d9)](_0x2f87a8(0x218))||'';if(_0x53a3f8)_0x4825b8(_0x53a3f8,_0x5a3a22);}),document[_0x51d27e(0x5e5)](_0x51d27e(0x46e))[_0x51d27e(0x36d)](_0x15caa1=>{const _0x266c30=_0x51d27e,_0x51ff69={'BHWgh':'phone-pad-chat','bmRNW':function(_0x1bb9df,_0x32bd20){return _0x1bb9df(_0x32bd20);},'UZdTy':function(_0x491251,_0x2fc80e,_0xc71ec8){const _0x2049e7=_hxa_0x4324;return _0x25c293[_0x2049e7(0x58a)](_0x491251,_0x2fc80e,_0xc71ec8);}};if(_0x47cbad(_0x15caa1))return;_0x15caa1[_0x266c30(0x5e5)](_0x38c386)[_0x266c30(0x36d)](_0x5f18c1=>{const _0x42bacf=_0x266c30;if(_0x15caa1['id']===_0x51ff69['BHWgh']&&_0x5f18c1[_0x42bacf(0x100)]('#phone-pad-chat\x20>\x20header'))return;if(_0x51ff69[_0x42bacf(0x258)](_0x47cbad,_0x5f18c1)||_0x5f18c1['closest']('#'+_0x370e64+_0x42bacf(0x1bf)+_0xce46fb+_0x42bacf(0x309)))return;const _0x155b05=(_0x5f18c1['textContent']||'')[_0x42bacf(0x1f0)]();if(!_0x155b05||_0x155b05[_0x42bacf(0x3d1)]>0x28)return;_0x51ff69[_0x42bacf(0x112)](_0x4825b8,_0x5f18c1,_0x155b05);}),_0x15caa1['id']===_0x266c30(0x469)&&_0x15caa1['querySelectorAll']('.mp-chat-log\x20>\x20div[data-player]\x20>\x20strong')[_0x266c30(0x36d)](_0x1ca839=>{const _0x157655=_0x266c30,_0x3b979b={'IPyFL':function(_0x1b7dc3,_0x3b31a9,_0x29c7b8,_0x271972){const _0x306bb7=_hxa_0x4324;return _0x5cf6f3[_0x306bb7(0x54c)](_0x1b7dc3,_0x3b31a9,_0x29c7b8,_0x271972);}};if(_0x47cbad(_0x1ca839))return;const _0x1e7ba5=(_0x1ca839['textContent']||'')['trim']();if(!_0x1e7ba5||_0x1e7ba5[_0x157655(0x3d1)]>0x28)return;const _0x5bbaa5=_0x1ca839['parentElement'];let _0xaf7671=_0x1e7ba5;_0x5bbaa5?.[_0x157655(0x306)](_0x157655(0x523))&&(_0xaf7671=_0x1e7ba5['replace'](/^whisper(?:ing)?\s+(?:from|to)\s+/i,'')[_0x157655(0x1f0)]()||_0x1e7ba5);_0x4825b8(_0x1ca839,_0xaf7671);if(_0x5bbaa5?.[_0x157655(0x306)](_0x157655(0x523))){const _0x4fcb05=/^\s*whisper\s+to\b/i[_0x157655(0x2dc)](_0x1e7ba5)?_0x5cf6f3[_0x157655(0x2a9)](_0x446a20[_0x157655(0x280)],_0x157655(0x70c))?_0x157655(0x1e4):_0x157655(0x479):/^\s*whisper\s+from\b/i['test'](_0x1e7ba5)?_0x446a20['backgroundMode']===_0x157655(0x70c)?_0x157655(0x655):'#F2627F':null;_0x4fcb05&&[_0x1ca839,...Array['from'](_0x1ca839[_0x157655(0x5e5)]('*'))][_0x157655(0x36d)](_0x2f4d7f=>{const _0x550e81=_0x157655;if(_0x47cbad(_0x2f4d7f))return;_0x323333(_0x2f4d7f,_0x550e81(0x352),_0x4fcb05),_0x3b979b[_0x550e81(0x5cf)](_0x323333,_0x2f4d7f,'-webkit-text-fill-color',_0x4fcb05);});}});}),_0x3b8f22=_0x403d76['length'];},_0xfca86=()=>{const _0x1b3f2c=_0x54b7d9,_0x4e6f19={'Tcumz':function(_0x4ae6cd,_0x505cd0,_0x36f524){return _0x4ae6cd(_0x505cd0,_0x36f524);}};document['querySelectorAll'](_0x1b3f2c(0x14d)+_0x248038+'):not(#'+_0x1aba45+'):not(.mp-emoji-toggle),\x20#bottom-nav\x20.nav-button,\x20#bottom-nav\x20[role=\x22button\x22]:not(#'+_0x248038+_0x1b3f2c(0x49b)+_0x248038+_0x1b3f2c(0x4d5)+_0x1aba45+_0x1b3f2c(0x3e6)+_0x248038+_0x1b3f2c(0x4d5)+_0x1aba45+'):not(.mp-emoji-toggle)')['forEach'](_0x5c3df0=>{const _0x22ad7c=_0x1b3f2c;if(!_0x5c3df0||_0x47cbad(_0x5c3df0))return;_0x5f1449(_0x5c3df0,'background'),_0x4e6f19[_0x22ad7c(0x58b)](_0x5f1449,_0x5c3df0,_0x22ad7c(0x1a2)),_0x5f1449(_0x5c3df0,_0x22ad7c(0x546));});},_0x370228=_0x2df49d=>{const _0x2fadb4=_0x54b7d9;if(!_0x2df49d||_0x47cbad(_0x2df49d))return;const _0x5be3c8=_0x2df49d['querySelector'](':scope\x20>\x20header');if(!_0x5be3c8||_0x25c293[_0x2fadb4(0x674)](_0x47cbad,_0x5be3c8))return;const _0x3d7b5d=document[_0x2fadb4(0x15a)](_0x5be3c8,NodeFilter[_0x2fadb4(0x3f4)]);let _0x8e26fe,_0x35cb0f=![],_0x2f42b5=null;while(_0x8e26fe=_0x3d7b5d['nextNode']()){if(/^\s*pad(?:\s+chat)?\s*$/i['test'](_0x8e26fe[_0x2fadb4(0x48c)]||'')){if(_0x8e26fe[_0x2fadb4(0x48c)]!==_0x2fadb4(0x233))_0x8e26fe[_0x2fadb4(0x48c)]=_0x2fadb4(0x233);_0x35cb0f=!![],_0x2f42b5=_0x8e26fe['parentElement'];break;}}if(!_0x35cb0f){const _0x1be4b0=Array['from'](_0x5be3c8['querySelectorAll']('*'))[_0x2fadb4(0x426)](_0x2cbcde=>!_0x47cbad(_0x2cbcde)&&_0x2cbcde['children']['length']===0x0&&/^\s*pad(?:\s+chat)?\s*$/i['test'](_0x2cbcde[_0x2fadb4(0x48c)]||''));if(_0x1be4b0){if(_0x25c293[_0x2fadb4(0x392)](_0x1be4b0['textContent'],_0x2fadb4(0x233)))_0x1be4b0['textContent']='Pad\x20Chat';_0x35cb0f=!![],_0x2f42b5=_0x1be4b0;}}if(!_0x35cb0f&&!_0x5be3c8['querySelector']('.mp-pad-chat-title')){const _0x159d60=document[_0x2fadb4(0x1a4)](_0x25c293[_0x2fadb4(0x324)]);_0x159d60[_0x2fadb4(0x1b0)]=_0x2fadb4(0x34f),_0x159d60['textContent']=_0x2fadb4(0x233),_0x5be3c8['insertBefore'](_0x159d60,_0x5be3c8['firstChild']);}const _0xd778a2=_0x5be3c8[_0x2fadb4(0x1dc)](_0x2fadb4(0x262));_0xd778a2&&!_0x25c293['nYzQV'](_0x47cbad,_0xd778a2)&&(_0x323333(_0xd778a2,'color',_0x25c293['uiLeJ'](_0x423189)),_0x25c293[_0x2fadb4(0x229)](_0x323333,_0xd778a2,_0x2fadb4(0x31a),'700'));const _0x2c1f3c=_0xd778a2||_0x2f42b5,_0x4cbb6e=_0x2c1f3c===_0x5be3c8?'true':_0x2fadb4(0x145);if(_0x5be3c8[_0x2fadb4(0x5d9)](_0x25c293[_0x2fadb4(0x21e)])!==_0x4cbb6e)_0x5be3c8[_0x2fadb4(0x29f)](_0x2fadb4(0x132),_0x4cbb6e);if(_0x2c1f3c&&!_0x47cbad(_0x2c1f3c)){if(_0x5d49c6())_0x323333(_0x2c1f3c,_0x2fadb4(0x352),_0x25c293[_0x2fadb4(0xfe)]),_0x323333(_0x2c1f3c,_0x2fadb4(0x4b6),_0x25c293[_0x2fadb4(0xfe)]),_0x323333(_0x2c1f3c,'text-shadow',_0x292417);else{if(_0x2c1f3c[_0x2fadb4(0x43b)][_0x2fadb4(0x6dd)](_0x2fadb4(0x4cb))){_0x2c1f3c[_0x2fadb4(0x43b)][_0x2fadb4(0x6c2)](_0x2fadb4(0x4cb)),_0x2c1f3c[_0x2fadb4(0x43b)][_0x2fadb4(0x6c2)](_0x25c293[_0x2fadb4(0x197)]);if(_0x2c1f3c===_0x5be3c8)_0x25c293['trBTr'](_0x323333,_0x2c1f3c,_0x2fadb4(0x352),_0x25c293[_0x2fadb4(0x508)](_0x55f494,_0x5be3c8));else _0x2c1f3c[_0x2fadb4(0x43b)][_0x2fadb4(0x6c2)](_0x2fadb4(0x352));}}}},_0x504e55=()=>{const _0x1615fb=_0x54b7d9;try{localStorage[_0x1615fb(0x589)](_0x3811c9,_0x37e266);}catch(_0x580a0c){}},_0x386342=(_0x479985,_0xbaf342,_0xb5a4b5=_0x54b7d9(0x214))=>{const _0x1bbfac=_0x54b7d9,_0x5c4d5e=_0x479985[_0x1bbfac(0x306)]('button,\x20.nav-button,\x20[role=\x22button\x22],\x20a')?_0x479985:_0x479985['querySelector'](_0x1bbfac(0x438)),_0x4161cc=_0x479985['id']||_0x5c4d5e?.['id']||_0x479985[_0x1bbfac(0x5d9)](_0x1bbfac(0x6b4))||_0x5c4d5e?.[_0x1bbfac(0x5d9)](_0x1bbfac(0x6b4));return _0xb5a4b5+':'+(_0x4161cc||'index-'+_0xbaf342);},_0x1d8581=_0x5202b3=>{const _0xe48efe=_0x54b7d9;if(!_0x5202b3||_0x37e266!==_0xe48efe(0x70d)||_0x5202b3['dataset'][_0xe48efe(0x340)])return![];const _0x4493a5=Array['from'](_0x5202b3['children'])['filter'](_0x401d4d=>_0x401d4d instanceof HTMLElement&&!_0x47cbad(_0x401d4d)&&!_0x401d4d['matches'](_0xe48efe(0x562))&&!_0x401d4d[_0xe48efe(0x100)]('#mp-theme-nav-item,\x20#mp-theme-nav-panel'));if(!_0x4493a5[_0xe48efe(0x3d1)])return![];const _0x5578a7=[];_0x4493a5[_0xe48efe(0x36d)]((_0x46e1a4,_0x5b88b7)=>{const _0x3f71a2=_0xe48efe,_0x343cd7=_0x46e1a4['getBoundingClientRect']();_0x343cd7[_0x3f71a2(0x459)]>=0x14&&_0x343cd7['height']>=0x14&&_0x5578a7[_0x3f71a2(0x569)]({'key':_0x386342(_0x46e1a4,_0x5b88b7,'card'),'width':Math['round'](_0x343cd7[_0x3f71a2(0x459)]),'height':Math[_0x3f71a2(0x468)](_0x343cd7[_0x3f71a2(0x2b3)])});const _0xe1be5a=_0x46e1a4['matches'](_0x25c293[_0x3f71a2(0x1c2)])?_0x46e1a4:_0x46e1a4['querySelector'](_0x3f71a2(0x438));if(_0xe1be5a&&!_0x25c293[_0x3f71a2(0x3d9)](_0x47cbad,_0xe1be5a)){const _0x197b43=_0xe1be5a['getBoundingClientRect']();_0x197b43[_0x3f71a2(0x459)]>=0x14&&_0x197b43[_0x3f71a2(0x2b3)]>=0x14&&_0x5578a7[_0x3f71a2(0x569)]({'key':_0x386342(_0x46e1a4,_0x5b88b7,'button'),'width':Math[_0x3f71a2(0x468)](_0x197b43['width']),'height':Math[_0x3f71a2(0x468)](_0x197b43[_0x3f71a2(0x2b3)])});}});if(!_0x5578a7['length'])return![];_0x1f7119=new Map(_0x5578a7[_0xe48efe(0x44d)](_0x353331=>[_0x353331['key'],_0x353331]));const _0x8b60b6=_0x5578a7['find'](_0x2dd699=>_0x2dd699[_0xe48efe(0x261)][_0xe48efe(0x436)]('button:')),_0x42d35e=_0x5578a7['find'](_0x17ab77=>_0x17ab77['key']['startsWith']('card:')),_0x29a573=_0x8b60b6||_0x42d35e;if(_0x29a573)_0x33011b={'width':_0x29a573[_0xe48efe(0x459)],'height':_0x29a573[_0xe48efe(0x2b3)]};try{localStorage['setItem'](_0xf6b9f4,JSON[_0xe48efe(0x544)]({'width':_0x33011b['width'],'height':_0x33011b[_0xe48efe(0x2b3)],'cards':_0x5578a7}));}catch(_0x5e8f9a){}return!![];},_0x3c0815=()=>{const _0x23ce62=_0x54b7d9,_0x4f2353={'RMpaU':function(_0x280895,_0x4ba0b7){const _0x28f5ff=_hxa_0x4324;return _0x25c293[_0x28f5ff(0x304)](_0x280895,_0x4ba0b7);},'YxasS':_0x23ce62(0x48e),'LPqQA':_0x23ce62(0x70d),'nlyuc':function(_0x32021f,_0x5c51b6){return _0x32021f===_0x5c51b6;},'PGgJu':function(_0x4e499b,_0x1cfaa8,_0x499ef3){return _0x4e499b(_0x1cfaa8,_0x499ef3);}};if(document['documentElement']['dataset'][_0x23ce62(0x1ce)]===_0x25c293['otobe'])return;document[_0x23ce62(0x451)][_0x23ce62(0x664)]['mpNavCycleHandler']=_0x23ce62(0x6f3);const _0x12a71f=_0x4d1e94=>{const _0x552cee=_0x23ce62,_0x17c7fe=_0x4f2353['RMpaU'](_0x4d1e94['target'],Element)?_0x4d1e94[_0x552cee(0x622)]:null;if(!_0x17c7fe)return;if(_0x17c7fe[_0x552cee(0x100)]('#'+_0x370e64+',\x20#'+_0xce46fb))return;const _0x1dd10f=_0x17c7fe['closest'](_0x4f2353[_0x552cee(0x66d)]);if(!_0x1dd10f||_0x47cbad(_0x1dd10f))return;_0x4d1e94[_0x552cee(0x4ca)](),_0x4d1e94[_0x552cee(0x43e)](),_0x4d1e94['stopImmediatePropagation']();const _0x1c32e9=document['getElementById'](_0x552cee(0x34a));if(!_0x1c32e9||_0x47cbad(_0x1c32e9))return;_0x37e266===_0x4f2353[_0x552cee(0x41d)]&&_0x1d8581(_0x1c32e9);_0x37e266=_0x4f2353['nlyuc'](_0x37e266,_0x552cee(0x195))?'left':'bottom',_0x4d82b8=!![],_0x1c32e9[_0x552cee(0x15c)][_0x552cee(0x56e)]('right',_0x552cee(0x5cb),'collapsed',_0x552cee(0x4cf),'hidden'),_0x504e55(),_0x5357f3(_0x1c32e9,{'measureCards':!![]});if(_0x270e00){const _0x40a0e5=document['getElementById'](_0x248038),_0x2e1deb=document[_0x552cee(0x4e1)](_0xce46fb);if(_0x40a0e5&&_0x2e1deb)_0x4f2353[_0x552cee(0x5dd)](_0x5db444,_0x40a0e5,_0x2e1deb);}};window[_0x23ce62(0x3bd)]('click',_0x12a71f,!![]);},_0x193c39=()=>{const _0x2a6e7c=_0x54b7d9,_0x58dc58=document[_0x2a6e7c(0x1dc)](_0x2a6e7c(0x417));if(!_0x58dc58||_0x47cbad(_0x58dc58))return;_0x323333(_0x58dc58,'position','fixed'),_0x323333(_0x58dc58,_0x2a6e7c(0x3d4),'0'),_0x324afc['wdByS'](_0x323333,_0x58dc58,_0x2a6e7c(0x406),_0x324afc['GDdoq']),_0x323333(_0x58dc58,'translate',_0x2a6e7c(0x25f)),_0x324afc[_0x2a6e7c(0x5fb)](_0x323333,_0x58dc58,_0x2a6e7c(0x2a7),_0x2a6e7c(0x44f));if(_0x5089eb){_0x323333(_0x58dc58,'display',_0x2a6e7c(0x25f));return;}_0x324afc['wdByS'](_0x323333,_0x58dc58,_0x2a6e7c(0x504),'');const _0x28dc8a=document['getElementById']('phone-pad-chat')||document['getElementById'](_0x324afc[_0x2a6e7c(0x6e8)]),_0x5732ee=0x8;if(_0x28dc8a&&!_0x324afc[_0x2a6e7c(0x62d)](_0x47cbad,_0x28dc8a)){const _0x1340e8=_0x28dc8a['getBoundingClientRect'](),_0x263aa8=_0x58dc58['offsetWidth']||0x24,_0x47e872=_0x58dc58[_0x2a6e7c(0x139)]||0x24;if(_0x1340e8[_0x2a6e7c(0x459)]>0x0&&_0x1340e8[_0x2a6e7c(0x2b3)]>0x0){const _0x89ee31=Math[_0x2a6e7c(0x105)](0x8,window[_0x2a6e7c(0x5c3)]-_0x263aa8-0x8),_0x12387d=Math['max'](0x8,_0x324afc['SPhdx'](window['innerHeight']-_0x47e872,0x8)),_0x4e8e20=Math[_0x2a6e7c(0x5e1)](_0x89ee31,Math[_0x2a6e7c(0x468)](_0x324afc[_0x2a6e7c(0x168)](_0x1340e8[_0x2a6e7c(0x67c)],_0x5732ee))),_0x3437f0=Math['max'](0x8,Math['min'](_0x12387d,Math['round'](_0x1340e8['bottom']-_0x47e872)));_0x323333(_0x58dc58,'left',_0x4e8e20+'px'),_0x323333(_0x58dc58,_0x2a6e7c(0x67c),_0x324afc[_0x2a6e7c(0x270)]),_0x323333(_0x58dc58,'top',_0x3437f0+'px'),_0x323333(_0x58dc58,_0x2a6e7c(0x195),'auto');return;}}_0x323333(_0x58dc58,'left',_0x324afc['uOJBY']),_0x323333(_0x58dc58,'right',_0x2a6e7c(0x604)),_0x323333(_0x58dc58,'top',_0x2a6e7c(0x604)),_0x323333(_0x58dc58,_0x2a6e7c(0x195),_0x324afc[_0x2a6e7c(0x628)]);};let _0x289b9c=((()=>{const _0x505d4c=_0x54b7d9;try{const _0x32b25e=Number(localStorage['getItem'](_0x34afe5));if(Number[_0x505d4c(0x254)](_0x32b25e)&&_0x32b25e>=0x14&&_0x32b25e<=0xc8)return Math['round'](_0x32b25e);}catch(_0x5780ec){}return 0x0;})()),_0x4d82b8=!![],_0x5bafc1=null,_0x1e6fd0=-0x1;const _0x1c4c6e=[_0x54b7d9(0x459),_0x324afc[_0x54b7d9(0x4d2)],_0x324afc['jbMFn'],_0x324afc[_0x54b7d9(0x538)],_0x54b7d9(0x386),_0x54b7d9(0x2d8),_0x324afc[_0x54b7d9(0x29b)],'aspect-ratio'],_0x2c9392=_0x276541=>_0x276541[_0x54b7d9(0x306)]('button,\x20.nav-button,\x20[role=\x22button\x22],\x20a')?_0x276541:_0x276541[_0x54b7d9(0x1dc)](_0x54b7d9(0x438)),_0x540f87=_0x13c30d=>{const _0x28c9c1=_0x54b7d9,_0x260c9f={'umGyK':function(_0x48ab69,_0x2f6baa){return _0x48ab69(_0x2f6baa);}};let _0x496005=0x0;return _0x13c30d[_0x28c9c1(0x36d)](_0x1a7922=>{const _0x3a4d74=_0x28c9c1;if(_0x1a7922['id']===_0x370e64)return;const _0x1e28c9=_0x260c9f['umGyK'](_0x2c9392,_0x1a7922),_0x3b2165=_0x1e28c9&&_0x1e28c9!==_0x1a7922?[_0x1a7922,_0x1e28c9]:[_0x1a7922],_0x239bd6=_0x3b2165[_0x3a4d74(0x44d)](_0x186877=>_0x1c4c6e['map'](_0x3e957c=>[_0x3e957c,_0x186877['style'][_0x3a4d74(0x6dd)](_0x3e957c),_0x186877[_0x3a4d74(0x43b)][_0x3a4d74(0x415)](_0x3e957c)]));_0x3b2165['forEach'](_0x4cc0a8=>_0x1c4c6e[_0x3a4d74(0x36d)](_0x550617=>_0x4cc0a8[_0x3a4d74(0x43b)][_0x3a4d74(0x6c2)](_0x550617)));const _0xa5f119=_0x1e28c9&&!_0x47cbad(_0x1e28c9)?_0x1e28c9:_0x1a7922,_0x53afec=_0xa5f119['getBoundingClientRect']()[_0x3a4d74(0x2b3)];if(_0x53afec>_0x496005)_0x496005=_0x53afec;_0x3b2165['forEach']((_0x34d8d3,_0x7f8037)=>_0x239bd6[_0x7f8037][_0x3a4d74(0x36d)](([_0x483ffc,_0x3246a1,_0x23927c])=>{const _0x3bc7a0=_0x3a4d74;if(_0x3246a1)_0x34d8d3[_0x3bc7a0(0x43b)]['setProperty'](_0x483ffc,_0x3246a1,_0x23927c);}));}),Math[_0x28c9c1(0x468)](_0x496005);},_0x3232c=(_0x105732,_0x20c6cd)=>{const _0x2ff254=_0x54b7d9,_0x4fd2d2=_0x4d82b8||_0x5bafc1!==_0x105732||_0x1e6fd0!==_0x20c6cd[_0x2ff254(0x3d1)];if(_0x4fd2d2){const _0x1b9423=_0x105732['getBoundingClientRect']();if(_0x1b9423[_0x2ff254(0x459)]>0x0&&_0x1b9423['height']>0x0){const _0x15a99a=_0x540f87(_0x20c6cd);if(_0x15a99a>=0x14&&_0x15a99a<=0xc8){_0x289b9c=_0x15a99a;try{localStorage[_0x2ff254(0x589)](_0x34afe5,_0x25c293['AirxE'](String,_0x15a99a));}catch(_0x59defe){}}_0x4d82b8=![],_0x5bafc1=_0x105732,_0x1e6fd0=_0x20c6cd[_0x2ff254(0x3d1)];}}return _0x289b9c||_0x400a09;},_0x1ccd8d=()=>{const _0x314a35=_0x54b7d9,_0x346c98=document['getElementById'](_0x25c293[_0x314a35(0x5b6)])||document[_0x314a35(0x4e1)]('phone-chat'),_0x422106=_0x346c98&&!_0x47cbad(_0x346c98)?Math[_0x314a35(0x105)](0x0,_0x346c98[_0x314a35(0x661)]()['right']):0x0,_0xfd6fa2=Math['min'](window[_0x314a35(0x5c3)]-0x18,Math[_0x314a35(0x105)](0xc,_0x422106+0xc)),_0x370e5b=window[_0x314a35(0x5c3)]-0xc,_0xc36db0=Math['max'](0xa0,_0x370e5b-_0xfd6fa2);return{'usableLeft':_0xfd6fa2,'usableWidth':_0xc36db0};},_0x3d586f=0xc,_0x5e5de8=0xc,_0x3c1b42=0x8,_0x41b628=0x31,_0x24190b=0x28,_0x1a297b=[_0x324afc['HuGqD'],_0x54b7d9(0x561),_0x54b7d9(0x728),_0x54b7d9(0x29a),_0x54b7d9(0x42d)],_0x198abf=[_0x324afc[_0x54b7d9(0x11f)],_0x54b7d9(0xfb),_0x54b7d9(0x5e0)],_0x2e5c81=()=>{const _0xfdb05b=_0x54b7d9,_0x19ef6f=window[_0xfdb05b(0x64b)],_0x2c6054=_0x3d586f,_0x4c96c9=_0x3d586f+0x2*_0xa10647+0x18,_0x14aa41=_0x161985=>_0x161985[_0xfdb05b(0x459)]>0x0&&_0x161985['height']>0x0&&_0x161985['left']<_0x4c96c9&&_0x161985[_0xfdb05b(0x67c)]>_0x2c6054;let _0x5d3791=_0x5e5de8,_0x28d6a1=_0x19ef6f-_0x5e5de8;_0x1a297b[_0xfdb05b(0x36d)](_0x3ab610=>{const _0x2d1845=_0xfdb05b,_0x14f701=document['querySelector'](_0x3ab610);if(!_0x14f701||_0x47cbad(_0x14f701))return;const _0x42931d=_0x14f701[_0x2d1845(0x661)]();if(_0x14aa41(_0x42931d)&&_0x25c293['juLAr'](_0x42931d['top'],_0x25c293['dZNBP'](_0x19ef6f,0x2)))_0x5d3791=Math['max'](_0x5d3791,_0x25c293[_0x2d1845(0x22b)](Math[_0x2d1845(0x468)](_0x42931d['bottom']),_0x3c1b42));}),_0x198abf['forEach'](_0x5f4d70=>{const _0x365a74=_0xfdb05b,_0x51c9b8=document[_0x365a74(0x1dc)](_0x5f4d70);if(!_0x51c9b8||_0x47cbad(_0x51c9b8))return;const _0x3a954c=_0x51c9b8[_0x365a74(0x661)]();if(_0x14aa41(_0x3a954c)&&_0x3a954c[_0x365a74(0x598)]>_0x25c293['VGCxX'](_0x19ef6f,0x2))_0x28d6a1=Math[_0x365a74(0x5e1)](_0x28d6a1,Math[_0x365a74(0x468)](_0x3a954c[_0x365a74(0x598)])-_0x3c1b42);});if(_0x324afc[_0xfdb05b(0x6a1)](_0x28d6a1,_0x5d3791)<0x78)_0x28d6a1=Math['min'](_0x19ef6f-_0x5e5de8,_0x324afc[_0xfdb05b(0x2f8)](_0x5d3791,0x78));return{'top':_0x5d3791,'bottom':_0x28d6a1,'height':_0x28d6a1-_0x5d3791};},_0x14550b=(_0x465146,_0x34fa0b)=>{const _0x3f12c0=_0x54b7d9,_0x47a6f0=_0x2e5c81(),_0x5ebde4=window[_0x3f12c0(0x35a)](_0x465146),_0x4aa5df=_0x324afc['KWNLP'](parseFloat(_0x5ebde4[_0x3f12c0(0x447)])||0x0,parseFloat(_0x5ebde4[_0x3f12c0(0x2a3)])||0x0)+(parseFloat(_0x5ebde4['borderTopWidth'])||0x0)+(parseFloat(_0x5ebde4['borderBottomWidth'])||0x0),_0x5aade4=_0x324afc['BPbhv'](parseFloat,_0x5ebde4['rowGap'])||0x0,_0x168f6e=_0x548c13=>Math['floor']((_0x47a6f0[_0x3f12c0(0x2b3)]-_0x4aa5df-Math['max'](0x0,_0x548c13-0x1)*_0x5aade4)/Math['max'](0x1,_0x548c13));let _0x4c8121=0x1,_0x29d185=Math[_0x3f12c0(0x105)](0x1,_0x34fa0b),_0x175856=_0x168f6e(_0x29d185);return _0x175856<_0x24190b&&(_0x4c8121=0x2,_0x29d185=Math[_0x3f12c0(0x105)](0x1,Math[_0x3f12c0(0x6ab)](_0x34fa0b/0x2)),_0x175856=_0x168f6e(_0x29d185)),_0x175856=Math['max'](_0x24190b,Math['min'](_0x41b628,_0x175856)),{'area':_0x47a6f0,'columns':_0x4c8121,'buttonHeight':_0x175856};},_0x572c5a=(_0xdb7b72,_0x574a8d)=>{const _0x315515=_0x54b7d9,_0x48c6ec=Math[_0x315515(0x105)](0x14,Math['min'](0x20,_0x574a8d-0x11));_0xdb7b72['querySelectorAll'](_0x315515(0x101))[_0x315515(0x36d)](_0x4726b1=>{const _0xb152e5=_0x315515;if(_0x25c293[_0xb152e5(0x6b3)](_0x47cbad,_0x4726b1))return;if(_0x4726b1['querySelector'](_0x25c293['TZFsJ'])){_0x323333(_0x4726b1,_0xb152e5(0x2b3),_0x48c6ec+'px'),_0x4726b1[_0xb152e5(0x5e5)](_0xb152e5(0x407))[_0xb152e5(0x36d)](_0x4cba04=>_0x323333(_0x4cba04,_0xb152e5(0x2d8),_0x48c6ec+'px'));return;}[_0xb152e5(0x459),'min-width','max-width',_0xb152e5(0x2b3),'min-height','max-height']['forEach'](_0x429b3c=>_0x323333(_0x4726b1,_0x429b3c,_0x48c6ec+'px')),_0x323333(_0x4726b1,_0xb152e5(0x42e),_0xb152e5(0x4ae)+_0x48c6ec+'px');});},_0x3b711a=_0x52b712=>{const _0x3fbd22=_0x54b7d9,_0x123ee1={'EZScp':_0x3fbd22(0x54f)};_0x52b712[_0x3fbd22(0x5e5)](_0x3fbd22(0x101))[_0x3fbd22(0x36d)](_0x2311b4=>{const _0x56811f=_0x3fbd22;[_0x56811f(0x459),'min-width',_0x123ee1[_0x56811f(0x2d5)],'height',_0x56811f(0x386),'max-height',_0x56811f(0x42e)]['forEach'](_0x51c031=>_0x5f1449(_0x2311b4,_0x51c031)),_0x2311b4[_0x56811f(0x5e5)]('img')[_0x56811f(0x36d)](_0x1b92c3=>_0x5f1449(_0x1b92c3,_0x56811f(0x2d8)));});},_0x163a5d=_0x28fee9=>{const _0x51b3e1=_0x54b7d9;if(!_0x28fee9||_0x19a8c0||_0x47cbad(_0x28fee9))return;const _0x97e1b9=_0x28fee9[_0x51b3e1(0x661)]();if(!_0x97e1b9['width']||!_0x97e1b9[_0x51b3e1(0x2b3)])return;if(_0x37e266==='bottom'){const {usableLeft:_0x3c973c,usableWidth:_0x175d15}=_0x25c293['PvVVV'](_0x1ccd8d),_0x274f46=Math['min'](_0x97e1b9['width'],_0x175d15),_0x10f4ca=_0x3c973c+_0x175d15/0x2-0x19;_0x323333(_0x28fee9,'left',Math['round'](_0x10f4ca-_0x25c293['cOuTo'](_0x274f46,0x2))+'px');}else{const _0x1d7288=_0x2e5c81(),_0x2062ca=Math[_0x51b3e1(0x5e1)](_0x97e1b9[_0x51b3e1(0x2b3)],_0x1d7288[_0x51b3e1(0x2b3)]);_0x323333(_0x28fee9,_0x51b3e1(0x598),Math[_0x51b3e1(0x105)](_0x1d7288[_0x51b3e1(0x598)],Math[_0x51b3e1(0x468)](_0x1d7288[_0x51b3e1(0x598)]+_0x25c293[_0x51b3e1(0x369)](_0x1d7288[_0x51b3e1(0x2b3)],_0x2062ca)/0x2))+'px');}},_0x586186=_0x500441=>{const _0xf2cddc=_0x54b7d9;if(!_0x500441||_0x19a8c0)return;const _0x290766=Array[_0xf2cddc(0x3e0)](document[_0xf2cddc(0x5e5)](_0xf2cddc(0x48e)))[_0xf2cddc(0x59f)](_0x4960d9=>!_0x47cbad(_0x4960d9)),_0x474a18=_0x290766[0x0]||null;if(!_0x474a18)return;for(let _0x145238=0x1;_0x324afc[_0xf2cddc(0x608)](_0x145238,_0x290766[_0xf2cddc(0x3d1)]);_0x145238++){const _0x37f68e=_0x290766[_0x145238];_0x324afc[_0xf2cddc(0x122)](_0x323333,_0x37f68e,_0xf2cddc(0x504),_0x324afc['GDdoq']),_0x323333(_0x37f68e,_0xf2cddc(0x603),_0x324afc[_0xf2cddc(0x110)]),_0x323333(_0x37f68e,'pointer-events',_0xf2cddc(0x25f));if(_0x37f68e[_0xf2cddc(0x5d9)](_0xf2cddc(0x6cb))!=='true')_0x37f68e[_0xf2cddc(0x29f)]('aria-hidden',_0xf2cddc(0x6c4));}if(_0x5089eb){_0x323333(_0x474a18,'display',_0x324afc['GDdoq']);return;}const _0x165a5b=document[_0xf2cddc(0x32a)],_0x1c2804=_0x10ba03[_0xf2cddc(0x21a)](_0x474a18);if(_0x165a5b&&!_0x47cbad(_0x165a5b)&&!_0x165a5b['contains'](_0x474a18))!_0x1c2804&&_0x10ba03['set'](_0x474a18,{'parent':_0x474a18[_0xf2cddc(0x547)],'nextSibling':_0x474a18['nextSibling']}),_0x165a5b[_0xf2cddc(0x343)](_0x474a18);else{if(!_0x165a5b&&_0x1c2804){const _0x51ec9b=_0x1c2804['parent'];if(_0x51ec9b&&_0x51ec9b[_0xf2cddc(0x4bb)]){const _0x1cdd22=_0x1c2804['nextSibling']&&_0x1c2804['nextSibling'][_0xf2cddc(0x547)]===_0x51ec9b?_0x1c2804['nextSibling']:null;_0x51ec9b[_0xf2cddc(0x4dd)](_0x474a18,_0x1cdd22);}else _0x500441['parentNode']&&_0x500441[_0xf2cddc(0x547)][_0xf2cddc(0x343)](_0x474a18);_0x10ba03[_0xf2cddc(0x5f0)](_0x474a18);}}const {accent:_0x26b63a}=_0x4a37d9();_0x323333(_0x474a18,'position','fixed'),_0x323333(_0x474a18,'display',_0x324afc['ncBfP']),_0x323333(_0x474a18,_0xf2cddc(0x3d7),'center'),_0x323333(_0x474a18,'justify-content','center'),_0x323333(_0x474a18,_0xf2cddc(0x4af),'1'),_0x324afc[_0xf2cddc(0x572)](_0x323333,_0x474a18,'pointer-events',_0xf2cddc(0x604)),_0x323333(_0x474a18,'z-index','2147483647'),_0x323333(_0x474a18,_0x324afc[_0xf2cddc(0x5c1)],_0xf2cddc(0x604)),_0x324afc['AKLIa'](_0x323333,_0x474a18,_0xf2cddc(0x195),'auto'),_0x323333(_0x474a18,_0xf2cddc(0x3d4),'0'),_0x323333(_0x474a18,'box-sizing',_0xf2cddc(0x485)),_0x323333(_0x474a18,_0xf2cddc(0x406),_0xf2cddc(0x25f)),_0x323333(_0x474a18,_0xf2cddc(0x579),'none'),_0x323333(_0x474a18,_0xf2cddc(0x61f),_0xf2cddc(0x25f)),_0x323333(_0x474a18,'background',_0x26b63a),_0x323333(_0x474a18,_0x324afc[_0xf2cddc(0x6ed)],_0x26b63a),_0x323333(_0x474a18,'background-image',_0x324afc[_0xf2cddc(0x19b)]),_0x323333(_0x474a18,'color',_0x16e467()),_0x323333(_0x474a18,_0xf2cddc(0x4b6),_0x16e467()),_0x323333(_0x474a18,_0x324afc[_0xf2cddc(0x3fe)],'1px\x20solid\x20#000000'),_0x323333(_0x474a18,'box-shadow','none'),_0x323333(_0x474a18,'outline',_0xf2cddc(0x25f)),_0x323333(_0x474a18,_0xf2cddc(0x724),_0xf2cddc(0x62e));const _0x523ef1=_0x500441[_0xf2cddc(0x661)]();if(!_0x523ef1[_0xf2cddc(0x459)]||!_0x523ef1[_0xf2cddc(0x2b3)])return;const _0x2b7d4f=_0x474a18[_0xf2cddc(0x61d)]||0x1c,_0x4bbcc5=_0x474a18['offsetHeight']||0x1c;let _0x55d45d=Math['round'](_0x523ef1[_0xf2cddc(0x67c)])-_0x487b71;_0x55d45d=Math['min'](_0x55d45d,window[_0xf2cddc(0x5c3)]-_0x2b7d4f-0x4);let _0x41e051=Math['round'](_0x523ef1['top']+(_0x523ef1[_0xf2cddc(0x2b3)]-_0x4bbcc5)/0x2);_0x41e051=Math['max'](0x4,Math[_0xf2cddc(0x5e1)](_0x41e051,window[_0xf2cddc(0x64b)]-_0x4bbcc5-0x4));let _0x13f48c=_0x474a18['__mpPlacementOffset']||{'x':0x0,'y':0x0};if(Math[_0xf2cddc(0x2a5)](_0x13f48c['x'])>0x3c||Math[_0xf2cddc(0x2a5)](_0x13f48c['y'])>0x3c)_0x13f48c={'x':0x0,'y':0x0};let _0x462a77=null;for(let _0x4017f6=0x0;_0x324afc['IlVoD'](_0x4017f6,0x2);_0x4017f6++){_0x323333(_0x474a18,_0xf2cddc(0x70d),_0x55d45d-_0x13f48c['x']+'px'),_0x323333(_0x474a18,_0x324afc[_0xf2cddc(0x179)],_0x41e051-_0x13f48c['y']+'px');const _0x247aaa=_0x474a18['getBoundingClientRect']();if(!_0x247aaa['width']&&!_0x247aaa[_0xf2cddc(0x2b3)])break;if(_0x462a77&&_0x462a77[_0xf2cddc(0x70d)]===_0x247aaa[_0xf2cddc(0x70d)]&&_0x462a77[_0xf2cddc(0x598)]===_0x247aaa['top']){_0x13f48c={'x':0x0,'y':0x0},_0x323333(_0x474a18,_0xf2cddc(0x70d),_0x55d45d+'px'),_0x323333(_0x474a18,_0x324afc[_0xf2cddc(0x179)],_0x41e051+'px');break;}_0x462a77={'left':_0x247aaa['left'],'top':_0x247aaa['top']};const _0x18e8f1=_0x324afc[_0xf2cddc(0x6a1)](Math[_0xf2cddc(0x468)](_0x247aaa[_0xf2cddc(0x70d)]),_0x55d45d),_0x59864c=_0x324afc['LHlWp'](Math[_0xf2cddc(0x468)](_0x247aaa[_0xf2cddc(0x598)]),_0x41e051);if(!_0x18e8f1&&!_0x59864c)break;_0x13f48c={'x':_0x324afc[_0xf2cddc(0x26c)](_0x13f48c['x'],_0x18e8f1),'y':_0x324afc[_0xf2cddc(0x22c)](_0x13f48c['y'],_0x59864c)};}_0x474a18[_0xf2cddc(0x540)]=_0x13f48c,_0x324afc[_0xf2cddc(0x249)](_0x474a18[_0xf2cddc(0x5d9)]('data-mp-position-ready'),_0xf2cddc(0x6c4))&&_0x474a18[_0xf2cddc(0x29f)]('data-mp-position-ready','true'),_0x323333(_0x474a18,_0x324afc[_0xf2cddc(0x5cd)],_0xf2cddc(0x354));},_0x2a0093=_0x59d23d=>{const _0x4bb114=_0x54b7d9;if(!_0x59d23d||_0x19a8c0||_0x47cbad(_0x59d23d))return;const _0x1309e3=_0x59d23d['getBoundingClientRect']();if(!_0x1309e3[_0x4bb114(0x459)]||!_0x1309e3[_0x4bb114(0x2b3)])return;let _0xac895f;_0x324afc['SVprB'](_0x37e266,_0x324afc[_0x4bb114(0x694)])?_0xac895f=_0x1309e3[_0x4bb114(0x459)]>=_0x324afc['FyGDB'](_0x1ccd8d)[_0x4bb114(0x4de)]-0x1:_0xac895f=_0x59d23d[_0x4bb114(0x141)]>_0x324afc['syMOe'](_0x59d23d['clientHeight'],0x2);if(!_0xac895f)_0x323333(_0x59d23d,_0x4bb114(0x3cd),_0x4bb114(0x354)),_0x323333(_0x59d23d,_0x324afc['oJIEQ'],_0x4bb114(0x354));else _0x324afc[_0x4bb114(0x54b)](_0x37e266,_0x4bb114(0x195))?(_0x323333(_0x59d23d,_0x324afc[_0x4bb114(0x492)],_0x4bb114(0x604)),_0x324afc['kuzUI'](_0x323333,_0x59d23d,_0x4bb114(0x3b3),_0x4bb114(0x595))):(_0x323333(_0x59d23d,'overflow-x',_0x324afc[_0x4bb114(0x110)]),_0x324afc['AKLIa'](_0x323333,_0x59d23d,_0x4bb114(0x3b3),_0x4bb114(0x604)));},_0x5cc7c4=_0x2edba0=>{const _0x22ca9a=_0x54b7d9;_0x2a0093(_0x2edba0),_0x163a5d(_0x2edba0),_0x25c293[_0x22ca9a(0x2c7)](_0x586186,_0x2edba0);};let _0x3561ef=null,_0x225c43=null;const _0x4f00a8=_0x5d655f=>{const _0x4073f0=_0x54b7d9;if(!_0x5d655f||_0x225c43===_0x5d655f||_0x324afc['ISyPM'](typeof ResizeObserver,_0x324afc['sntmA']))return;if(_0x3561ef)_0x3561ef[_0x4073f0(0x1e6)]();_0x225c43=_0x5d655f,_0x3561ef=new ResizeObserver(()=>{const _0xcb6eb1=_0x4073f0;if(!_0x5d655f[_0xcb6eb1(0x4bb)]||_0x19a8c0)return;_0x5cc7c4(_0x5d655f);}),_0x3561ef['observe'](_0x5d655f,{'box':_0x324afc[_0x4073f0(0x140)]});const _0x23dc3c=document[_0x4073f0(0x4e1)](_0x4073f0(0x3ac));if(_0x23dc3c)_0x3561ef['observe'](_0x23dc3c,{'box':_0x4073f0(0x485)});},_0xde9df7=()=>{const _0x4888cb=_0x54b7d9,_0x2437aa=document[_0x4888cb(0x4e1)](_0x324afc[_0x4888cb(0x1d0)]);if(_0x2437aa&&_0x2437aa[_0x4888cb(0x4bb)]&&!_0x19a8c0&&!_0x47cbad(_0x2437aa))_0x324afc['bLvzj'](_0x5cc7c4,_0x2437aa);};[0x96,0x190,0x384,0x640,0xbb8,0x1388][_0x54b7d9(0x36d)](_0x4dac68=>window['setTimeout'](_0xde9df7,_0x4dac68));let _0x474982=0x0;const _0x12fac6=()=>{const _0x435818={'NZyHS':function(_0x1348b2,_0x210498){const _0x1972ca=_hxa_0x4324;return _0x324afc[_0x1972ca(0x62c)](_0x1348b2,_0x210498);},'vFpDO':function(_0x384a49,_0x3c67de){return _0x324afc['bLvzj'](_0x384a49,_0x3c67de);}};if(_0x474982)return;_0x474982=window['requestAnimationFrame'](()=>{const _0x700f28=_hxa_0x4324;_0x474982=0x0;const _0x2c6797=document[_0x700f28(0x4e1)]('bottom-nav');if(!_0x2c6797||!_0x2c6797['isConnected']||_0x19a8c0||_0x435818['NZyHS'](_0x47cbad,_0x2c6797))return;_0x435818['vFpDO'](_0x5357f3,_0x2c6797);});};window[_0x54b7d9(0x3bd)](_0x324afc[_0x54b7d9(0x530)],_0x12fac6,{'passive':!![]});if(typeof ResizeObserver==='function'){const _0x1908de=new ResizeObserver(_0x12fac6),_0x426b2f=new WeakSet(),_0x4f6815=()=>{const _0x54630e=_0x54b7d9;[..._0x1a297b,..._0x198abf][_0x54630e(0x36d)](_0x5512d6=>{const _0x528032=_0x54630e,_0x145737=document[_0x528032(0x1dc)](_0x5512d6);_0x145737&&!_0x426b2f[_0x528032(0x5a7)](_0x145737)&&(_0x426b2f['add'](_0x145737),_0x1908de[_0x528032(0x394)](_0x145737));});};_0x4f6815(),[0x3e8,0xbb8,0x1770,0x2ee0][_0x54b7d9(0x36d)](_0x5d9074=>window['setTimeout'](_0x4f6815,_0x5d9074));}window[_0x54b7d9(0x3bd)](_0x54b7d9(0x6a4),()=>{const _0x79b11a=_0x54b7d9;_0xde9df7(),window[_0x79b11a(0x699)](_0xde9df7,0x12c);},{'once':!![]});try{if(document[_0x54b7d9(0x16e)]&&document['fonts']['ready'])document[_0x54b7d9(0x16e)]['ready']['then'](_0xde9df7)['catch'](()=>{});}catch(_0x45f4d1){}let _0x4b3150={'width':0x0,'height':0x0};const _0x405811=[_0x54b7d9(0x512),'width',_0x54b7d9(0x68b),_0x54b7d9(0x54f),_0x54b7d9(0x2b3),_0x54b7d9(0x386),_0x54b7d9(0x2d8),'flex',_0x54b7d9(0x5a0)],_0x37a003=_0x4427fb=>{const _0x39001a=_0x54b7d9,_0x15544d=document['getElementById'](_0x370e64),_0xc86bab=_0x15544d?_0x15544d[_0x39001a(0x1dc)]('#'+_0x248038):null;if(!_0x4427fb||!_0x15544d||!_0xc86bab||_0x15544d['parentElement']!==_0x4427fb)return;let _0x445bbe,_0x571ff5;if(_0x37e266===_0x324afc[_0x39001a(0x694)])_0x445bbe=_0xa10647,_0x571ff5=_0x289b9c||_0x400a09;else{const _0x241a8e=Array['from'](_0x4427fb[_0x39001a(0x43c)])['find'](_0x4dd17b=>_0x4dd17b instanceof HTMLElement&&_0x4dd17b['id']!==_0x370e64&&_0x4dd17b['id']!=='navigation-toggle'&&!_0x47cbad(_0x4dd17b)),_0x304e50=_0x241a8e?_0x2c9392(_0x241a8e)||_0x241a8e:null;if(_0x304e50){const _0x26b798=_0x304e50['getBoundingClientRect']();_0x324afc[_0x39001a(0x6da)](_0x26b798[_0x39001a(0x459)],0x20)&&_0x324afc['GPvzR'](_0x26b798['height'],0x20)&&(_0x4b3150={'width':Math[_0x39001a(0x468)](_0x26b798[_0x39001a(0x459)]),'height':Math['round'](_0x26b798['height'])});}_0x445bbe=_0x4b3150[_0x39001a(0x459)],_0x571ff5=_0x4b3150[_0x39001a(0x2b3)];if(!_0x445bbe||!_0x571ff5)return;}[_0xc86bab,_0x15544d][_0x39001a(0x36d)](_0x28801b=>{const _0x26119a=_0x39001a;_0x25c293[_0x26119a(0x511)](_0x323333,_0x28801b,'box-sizing',_0x25c293[_0x26119a(0x63b)]),_0x323333(_0x28801b,_0x26119a(0x459),_0x445bbe+'px'),_0x25c293['rahNa'](_0x323333,_0x28801b,_0x26119a(0x68b),_0x445bbe+'px'),_0x323333(_0x28801b,'max-width',_0x445bbe+'px'),_0x323333(_0x28801b,_0x25c293[_0x26119a(0x1f7)],_0x571ff5+'px'),_0x323333(_0x28801b,'min-height',_0x571ff5+'px'),_0x323333(_0x28801b,_0x25c293[_0x26119a(0x679)],_0x571ff5+'px'),_0x323333(_0x28801b,_0x26119a(0x42e),_0x26119a(0x4ae)+_0x445bbe+'px'),_0x25c293[_0x26119a(0x229)](_0x323333,_0x28801b,'aspect-ratio',_0x26119a(0x604));});},_0x5d2fc0=[[/^leaderboards?$/i,'Rankings']],_0x2efa93=_0x20de77=>{const _0x2c0ecd=_0x54b7d9;if(!_0x20de77)return;const _0x308e63=document[_0x2c0ecd(0x15a)](_0x20de77,NodeFilter[_0x2c0ecd(0x3f4)]);let _0x3a0dfe;while(_0x3a0dfe=_0x308e63['nextNode']()){const _0x1b3a3a=_0x3a0dfe[_0x2c0ecd(0x3a9)];if(!_0x1b3a3a||_0x1b3a3a['closest']('#'+_0x370e64+',\x20#navigation-toggle'))continue;const _0x46eadd=_0x3a0dfe[_0x2c0ecd(0x48c)]||'',_0x38c88f=_0x46eadd[_0x2c0ecd(0x1f0)]();if(!_0x38c88f)continue;for(const [_0x426e2d,_0x46f4a7]of _0x5d2fc0){if(_0x426e2d['test'](_0x38c88f)){const _0x2a18ec=_0x46eadd[_0x2c0ecd(0x19a)](_0x38c88f,_0x46f4a7);if(_0x2a18ec!==_0x46eadd)_0x3a0dfe[_0x2c0ecd(0x48c)]=_0x2a18ec;break;}}}},_0x5c166a=_0x1b35a4=>{const _0x5de136=_0x54b7d9,_0x262082={'WzRuj':function(_0x17919c,_0x3101ee){return _0x17919c<=_0x3101ee;},'nYFtD':function(_0x284b69,_0x25e5cd,_0x4623a4,_0x53d8b3){return _0x284b69(_0x25e5cd,_0x4623a4,_0x53d8b3);},'eGIgj':function(_0x4ed53d,_0x539833){return _0x324afc['SPhdx'](_0x4ed53d,_0x539833);},'aobHD':function(_0x501dd4,_0x4895a4){const _0x1b7237=_hxa_0x4324;return _0x324afc[_0x1b7237(0x46f)](_0x501dd4,_0x4895a4);},'OuBvj':function(_0xde92,_0x2dd97f){return _0xde92>_0x2dd97f;}};_0x1b35a4[_0x5de136(0x36d)](_0x543c0c=>{const _0x15ae95=_0x5de136,_0x3c3414={'RbPMy':function(_0x2cf52a,_0x551e07){return _0x262082['WzRuj'](_0x2cf52a,_0x551e07);},'KMXdW':_0x15ae95(0x6c4),'uQueg':function(_0x41f673,_0x507710,_0x5db0f5,_0x432be6){return _0x262082['nYFtD'](_0x41f673,_0x507710,_0x5db0f5,_0x432be6);},'DaGfj':'img,\x20picture,\x20video,\x20canvas','BJCkX':_0x15ae95(0x4a0),'iRfxq':_0x15ae95(0x645)},_0x50717b=_0x2c9392(_0x543c0c)||_0x543c0c,_0x33ddfd=_0x50717b[_0x15ae95(0x661)]();if(!_0x33ddfd[_0x15ae95(0x459)])return;const _0x9d6c3c=window['getComputedStyle'](_0x50717b),_0x3faea1=_0x262082[_0x15ae95(0x295)](_0x33ddfd[_0x15ae95(0x459)]-(parseFloat(_0x9d6c3c['paddingLeft'])||0x0)-(parseFloat(_0x9d6c3c['paddingRight'])||0x0),_0x262082['aobHD'](parseFloat,_0x9d6c3c[_0x15ae95(0x4bd)])||0x0)-(parseFloat(_0x9d6c3c[_0x15ae95(0x5bc)])||0x0);if(!_0x262082[_0x15ae95(0x666)](_0x3faea1,0x0))return;_0x50717b[_0x15ae95(0x5e5)]('*')[_0x15ae95(0x36d)](_0x288225=>{const _0x36501c=_0x15ae95;if(!_0x288225['dataset']||_0x288225['dataset']['mpFitWidth']==='true')return;if(_0x3c3414[_0x36501c(0x278)](_0x288225[_0x36501c(0x661)]()[_0x36501c(0x459)],_0x3faea1+0.5))return;_0x288225[_0x36501c(0x664)][_0x36501c(0x6f6)]=_0x3c3414[_0x36501c(0x120)],_0x3c3414['uQueg'](_0x323333,_0x288225,_0x36501c(0x54f),_0x36501c(0x6aa)),_0x323333(_0x288225,_0x36501c(0x68b),'0'),_0x288225['matches'](_0x3c3414['DaGfj'])&&(_0x323333(_0x288225,'height',_0x36501c(0x604)),_0x323333(_0x288225,'object-fit',_0x36501c(0x5fd))),window['getComputedStyle'](_0x288225)['backgroundImage']!==_0x36501c(0x25f)&&(_0x323333(_0x288225,_0x3c3414[_0x36501c(0x72a)],_0x36501c(0x5fd)),_0x3c3414[_0x36501c(0x1e5)](_0x323333,_0x288225,_0x36501c(0x5ee),_0x3c3414[_0x36501c(0x65e)]),_0x323333(_0x288225,_0x36501c(0x4a2),_0x36501c(0x38c)));});});},_0x5357f3=(_0x86019f,_0x5d04e0={})=>{const _0x19e9d3=_0x54b7d9,_0x47ad36={'WQuWq':function(_0x832177,_0x9adb93,_0x19871f,_0x4c8846){return _0x832177(_0x9adb93,_0x19871f,_0x4c8846);},'GIwQd':'visibility','AfmyP':function(_0x57dc86,_0x4529ac,_0x1cd8a0,_0x31f085){return _0x25c293['AJbEv'](_0x57dc86,_0x4529ac,_0x1cd8a0,_0x31f085);},'PujlL':_0x19e9d3(0x3bc),'GeopO':_0x19e9d3(0x642),'ravML':function(_0x3be65a,_0x45a414){return _0x3be65a!==_0x45a414;},'TeADV':'border-box','lUJSL':_0x19e9d3(0x459),'aaDGr':_0x19e9d3(0x5a0),'SQNzi':_0x19e9d3(0x354),'JjlZj':function(_0x5eb5fc,_0x150a43){return _0x5eb5fc(_0x150a43);},'VJGUl':_0x25c293[_0x19e9d3(0x24a)]};if(!_0x86019f)return;if(_0x19a8c0){_0x323333(_0x86019f,_0x19e9d3(0x504),_0x25c293['rhArL']),document[_0x19e9d3(0x5e5)]('#navigation-toggle')['forEach'](_0x2e4f6d=>{const _0x407b2f=_0x19e9d3;_0x47ad36['WQuWq'](_0x323333,_0x2e4f6d,'display',_0x407b2f(0x25f)),_0x323333(_0x2e4f6d,_0x47ad36['GIwQd'],'hidden'),_0x47ad36['AfmyP'](_0x323333,_0x2e4f6d,_0x407b2f(0x166),_0x407b2f(0x25f)),_0x2e4f6d[_0x407b2f(0x66a)](_0x47ad36[_0x407b2f(0x22d)]);});return;}if(_0x86019f['style'][_0x19e9d3(0x6dd)]('display')===_0x19e9d3(0x25f))_0x25c293[_0x19e9d3(0x363)](_0x5f1449,_0x86019f,_0x25c293[_0x19e9d3(0x1b3)]);if(_0x47cbad(_0x86019f))return;_0x2efa93(_0x86019f);const {measureCards:measureCards=![]}=_0x5d04e0,_0xaca517=_0x25c293[_0x19e9d3(0x55e)](_0x37e266,_0x25c293['JQKWs']),_0xf536ee=Array[_0x19e9d3(0x3e0)](_0x86019f[_0x19e9d3(0x43c)])[_0x19e9d3(0x59f)](_0x16c726=>_0x16c726 instanceof HTMLElement&&!_0x47cbad(_0x16c726)&&_0x16c726['id']!==_0x19e9d3(0x3ac)&&_0x16c726['id']!==_0x370e64);measureCards&&!_0xaca517&&_0x1d8581(_0x86019f);_0x25c293['rahNa'](_0x323333,_0x86019f,_0x19e9d3(0x1bd),'fixed'),_0x25c293['AJbEv'](_0x323333,_0x86019f,_0x19e9d3(0x2a7),_0x19e9d3(0x636)),_0x323333(_0x86019f,_0x19e9d3(0x512),'border-box'),_0x25c293['trBTr'](_0x323333,_0x86019f,'right','auto'),_0x323333(_0x86019f,_0x25c293['OYUwu'],'0'),_0x323333(_0x86019f,'transition','none'),_0x323333(_0x86019f,_0x19e9d3(0x406),_0x25c293[_0x19e9d3(0x128)]),_0x323333(_0x86019f,_0x19e9d3(0x579),'none');_0x57d07c||_0x5089eb?_0x25c293['rahNa'](_0x323333,_0x86019f,'display','none'):(_0x86019f[_0x19e9d3(0x15c)][_0x19e9d3(0x56e)](_0x19e9d3(0x1ba),_0x25c293['nFwqi'],_0x19e9d3(0x595)),_0x86019f['removeAttribute']('aria-hidden'),_0x323333(_0x86019f,_0x25c293[_0x19e9d3(0x1b3)],'grid'),_0x323333(_0x86019f,'visibility',_0x19e9d3(0x354)),_0x323333(_0x86019f,_0x19e9d3(0x4af),'1'),_0x323333(_0x86019f,_0x19e9d3(0x166),'auto'));if(_0xaca517){const _0x25c9b7=parseFloat(window[_0x19e9d3(0x35a)](_0x86019f)[_0x19e9d3(0x367)])||0x0;_0x323333(_0x86019f,_0x19e9d3(0x5f9),Math['round'](_0x25c9b7)+'px'),_0x323333(_0x86019f,_0x19e9d3(0x1e3),'0'),_0x323333(_0x86019f,_0x19e9d3(0x3de),'0'),_0x5f1449(_0x86019f,_0x19e9d3(0x662)),_0xf536ee[_0x19e9d3(0x36d)](_0xf798f0=>_0x3b711a(_0xf798f0)),_0x323333(_0x86019f,'grid-auto-flow',_0x19e9d3(0x236)),_0x323333(_0x86019f,'grid-auto-columns',_0xa10647+'px'),_0x323333(_0x86019f,_0x25c293['eKpIU'],_0x25c293[_0x19e9d3(0x4c5)]),_0x323333(_0x86019f,_0x19e9d3(0x21d),'center'),_0x323333(_0x86019f,_0x19e9d3(0x3d7),'center'),_0x323333(_0x86019f,'justify-content','start'),_0x323333(_0x86019f,_0x19e9d3(0x459),_0x19e9d3(0x1ad)),_0x323333(_0x86019f,'height',_0x25c293[_0x19e9d3(0x4c5)]);const _0x32f9bb=_0x3232c(_0x86019f,_0xf536ee),_0xb3f722=_0x4ec95c=>{const _0x2b7981=_0x19e9d3;if(!_0x4ec95c||_0x47cbad(_0x4ec95c))return;_0x323333(_0x4ec95c,_0x2b7981(0x512),_0x2b7981(0x485)),_0x323333(_0x4ec95c,'width',_0xa10647+'px'),_0x323333(_0x4ec95c,_0x2b7981(0x68b),_0xa10647+'px'),_0x323333(_0x4ec95c,_0x2b7981(0x54f),_0xa10647+'px'),_0x323333(_0x4ec95c,_0x47ad36['GeopO'],'visible'),_0x323333(_0x4ec95c,_0x2b7981(0x2b3),_0x32f9bb+'px'),_0x323333(_0x4ec95c,'min-height',_0x32f9bb+'px'),_0x323333(_0x4ec95c,_0x2b7981(0x2d8),_0x32f9bb+'px'),_0x323333(_0x4ec95c,'flex','0\x200\x20'+_0xa10647+'px'),_0x323333(_0x4ec95c,_0x2b7981(0x5a0),'auto');};_0xf536ee['forEach'](_0x44301e=>{const _0x591b69=_0x19e9d3;_0xb3f722(_0x44301e);const _0x18f7ac=_0x2c9392(_0x44301e);_0x18f7ac&&_0x47ad36[_0x591b69(0x709)](_0x18f7ac,_0x44301e)&&!_0x47cbad(_0x18f7ac)&&(_0xb3f722(_0x18f7ac),_0x323333(_0x18f7ac,_0x591b69(0x428),'0'),_0x323333(_0x18f7ac,'overflow',_0x591b69(0x354)));});const {usableWidth:_0x30c812}=_0x1ccd8d();_0x323333(_0x86019f,_0x19e9d3(0x598),_0x19e9d3(0x604)),_0x323333(_0x86019f,_0x19e9d3(0x195),_0x19e9d3(0x637)),_0x25c293[_0x19e9d3(0x20c)](_0x323333,_0x86019f,_0x19e9d3(0x54f),_0x30c812+'px'),_0x323333(_0x86019f,'max-height',_0x25c293['AEoGy']);}else{_0x5f1449(_0x86019f,_0x19e9d3(0x5f9)),_0x5f1449(_0x86019f,_0x19e9d3(0x1e3)),_0x5f1449(_0x86019f,_0x19e9d3(0x3de));const _0x56adde=document[_0x19e9d3(0x4e1)](_0x370e64),_0x133954=_0xf536ee[_0x19e9d3(0x3d1)]+(_0x56adde&&_0x56adde['parentElement']===_0x86019f?0x1:0x0),_0x194f90=_0x14550b(_0x86019f,_0x133954),_0x290875=_0x194f90[_0x19e9d3(0x533)],_0x34a45a=_0x1efa30=>{const _0x3658a2=_0x19e9d3,_0x20e9fa='10|5|9|6|2|1|0|3|11|7|4|8'[_0x3658a2(0x430)]('|');let _0x1dc46e=0x0;while(!![]){switch(_0x20e9fa[_0x1dc46e++]){case'0':_0x323333(_0x1efa30,'box-sizing',_0x47ad36[_0x3658a2(0x571)]);continue;case'1':_0x323333(_0x1efa30,'flex','0\x200\x20'+_0x290875+'px');continue;case'2':_0x323333(_0x1efa30,_0x3658a2(0x2d8),_0x290875+'px');continue;case'3':_0x323333(_0x1efa30,_0x47ad36[_0x3658a2(0x5ce)],_0xa10647+'px');continue;case'4':_0x323333(_0x1efa30,'min-inline-size','0');continue;case'5':_0x5f1449(_0x1efa30,_0x47ad36[_0x3658a2(0x518)]);continue;case'6':_0x323333(_0x1efa30,'min-height',_0x290875+'px');continue;case'7':_0x323333(_0x1efa30,'max-width',_0xa10647+'px');continue;case'8':_0x323333(_0x1efa30,_0x3658a2(0x642),_0x47ad36[_0x3658a2(0x44b)]);continue;case'9':_0x323333(_0x1efa30,'height',_0x290875+'px');continue;case'10':if(!_0x1efa30||_0x47ad36['JjlZj'](_0x47cbad,_0x1efa30))return;continue;case'11':_0x47ad36[_0x3658a2(0x234)](_0x323333,_0x1efa30,_0x47ad36['VJGUl'],_0xa10647+'px');continue;}break;}};_0xf536ee[_0x19e9d3(0x36d)](_0x37df42=>{_0x34a45a(_0x37df42);const _0x581a47=_0x2c9392(_0x37df42);if(_0x581a47&&!_0x47cbad(_0x581a47))_0x34a45a(_0x581a47);_0x572c5a(_0x37df42,_0x290875);}),_0x323333(_0x86019f,'grid-auto-flow',_0x19e9d3(0x672)),_0x323333(_0x86019f,_0x19e9d3(0x662),'repeat('+_0x194f90[_0x19e9d3(0x4e8)]+',\x20'+_0xa10647+'px)'),_0x323333(_0x86019f,'grid-auto-columns',_0x19e9d3(0x1ad)),_0x323333(_0x86019f,_0x19e9d3(0x481),_0x19e9d3(0x1ad)),_0x25c293[_0x19e9d3(0x3e1)](_0x323333,_0x86019f,_0x19e9d3(0x21d),'center'),_0x323333(_0x86019f,_0x19e9d3(0x3d7),_0x19e9d3(0x645)),_0x25c293[_0x19e9d3(0x20c)](_0x323333,_0x86019f,'width',_0x25c293['AEoGy']),_0x323333(_0x86019f,'height','max-content'),_0x323333(_0x86019f,'justify-content','start'),_0x323333(_0x86019f,_0x25c293['CwGJk'],_0x3d586f+'px'),_0x323333(_0x86019f,_0x19e9d3(0x195),_0x19e9d3(0x604)),_0x323333(_0x86019f,_0x25c293['jXNnE'],_0x25c293[_0x19e9d3(0x4c5)]),_0x323333(_0x86019f,'max-height',_0x194f90[_0x19e9d3(0x221)][_0x19e9d3(0x2b3)]+'px');}_0x5c166a(_0xf536ee),_0x37a003(_0x86019f),_0x193c39(),_0x25c293['NQPjl'](_0x5cc7c4,_0x86019f);},_0x54416f=()=>{const _0x322ac9=_0x54b7d9,_0x112cd5={'TmVur':function(_0x144ff5,_0x708c16){return _0x144ff5<=_0x708c16;}},_0x1ff5dc=document[_0x322ac9(0x4e1)](_0x322ac9(0x24c))||document[_0x322ac9(0x4e1)]('corner-tools');if(!_0x1ff5dc)return null;return Array['from'](_0x1ff5dc[_0x322ac9(0x5e5)](_0x25c293[_0x322ac9(0x18e)]))['filter'](_0x6f2227=>_0x6f2227['id']!=='corner-tools-toggle'&&!_0x6f2227['closest']('#corner-tools-toggle'))[_0x322ac9(0x426)](_0x375fe9=>{const _0x34bc9f=_0x322ac9,_0x21528a=(_0x375fe9[_0x34bc9f(0x48c)]||_0x375fe9[_0x34bc9f(0x5d9)]('aria-label')||'')[_0x34bc9f(0x1f0)]();return/^new\b/i['test'](_0x21528a)&&_0x112cd5[_0x34bc9f(0x5ab)](_0x21528a[_0x34bc9f(0x3d1)],0x10)&&_0x339b84(_0x375fe9);})||null;},_0x5d696f=()=>{const _0x2f3348=_0x54b7d9,_0x38d87e=document[_0x2f3348(0x4e1)]('corner-tools-toggle');if(!_0x38d87e||_0x5089eb)return;const _0x1c087b=document[_0x2f3348(0x4e1)](_0x324afc['YFqpS']),_0x1ce401=_0x38d87e['getAttribute']('aria-expanded')==='true'||_0x324afc[_0x2f3348(0x358)](Boolean,_0x1c087b&&!_0x1c087b[_0x2f3348(0x595)]&&window['getComputedStyle'](_0x1c087b)[_0x2f3348(0x504)]!==_0x324afc['GDdoq']),_0x5804db=_0x1ce401?_0x54416f():null,_0x53830f=_0x38d87e[_0x2f3348(0x649)]||{'x':0x0,'y':0x0};if(!_0x5804db){(_0x53830f['x']||_0x53830f['y'])&&(_0x5f1449(_0x38d87e,'translate'),_0x38d87e['__mpCornerShift']={'x':0x0,'y':0x0});return;}const _0x2e6f3a=_0x38d87e[_0x2f3348(0x661)](),_0x12d973=_0x5804db['getBoundingClientRect']();if(!_0x2e6f3a[_0x2f3348(0x459)]||!_0x12d973['width'])return;const _0x62a13d=_0x2e6f3a[_0x2f3348(0x70d)]-_0x53830f['x'],_0x33189b=_0x2e6f3a[_0x2f3348(0x598)]-_0x53830f['y'],_0xfda6d0=_0x12d973['left']+_0x12d973['width']/0x2-_0x324afc[_0x2f3348(0x6a0)](_0x62a13d,_0x2e6f3a[_0x2f3348(0x459)]/0x2),_0xb1584=_0x324afc[_0x2f3348(0x56c)](_0x12d973['top']+_0x12d973[_0x2f3348(0x2b3)]/0x2,_0x33189b+_0x324afc[_0x2f3348(0x18d)](_0x2e6f3a[_0x2f3348(0x2b3)],0x2));let _0x5c7212,_0x3593cc;_0x324afc[_0x2f3348(0x106)](Math['abs'](_0xfda6d0),Math[_0x2f3348(0x2a5)](_0xb1584))?(_0x5c7212=_0xfda6d0>0x0?_0x12d973[_0x2f3348(0x70d)]-_0x2e6f3a['width']+0x1:_0x12d973[_0x2f3348(0x67c)]-0x1,_0x3593cc=_0x12d973['top']+(_0x12d973[_0x2f3348(0x2b3)]-_0x2e6f3a[_0x2f3348(0x2b3)])/0x2):(_0x3593cc=_0x324afc['PXBaC'](_0xb1584,0x0)?_0x12d973[_0x2f3348(0x598)]-_0x2e6f3a['height']+0x1:_0x324afc[_0x2f3348(0x24f)](_0x12d973[_0x2f3348(0x195)],0x1),_0x5c7212=_0x12d973[_0x2f3348(0x70d)]+(_0x12d973[_0x2f3348(0x459)]-_0x2e6f3a[_0x2f3348(0x459)])/0x2);const _0x27c0ed={'x':Math[_0x2f3348(0x468)](_0x5c7212-_0x62a13d),'y':Math['round'](_0x3593cc-_0x33189b)};_0x38d87e[_0x2f3348(0x649)]=_0x27c0ed,_0x323333(_0x38d87e,_0x2f3348(0x579),_0x27c0ed['x']+'px\x20'+_0x27c0ed['y']+'px');};window[_0x54b7d9(0x3bd)](_0x324afc[_0x54b7d9(0x2dd)],_0xa85823=>{const _0x2dfcab=_0x54b7d9,_0x2dc344=_0xa85823['target']instanceof Element?_0xa85823['target']:null;if(!_0x2dc344||!_0x2dc344['closest']('#corner-tools-toggle'))return;[0x0,0x3c,0xb4,0x190][_0x2dfcab(0x36d)](_0x168142=>window[_0x2dfcab(0x699)](_0x5d696f,_0x168142));},!![]),window['addEventListener']('resize',()=>window[_0x54b7d9(0x699)](_0x5d696f,0x78),{'passive':!![]});let _0x43ce10=![],_0x1c102d=0x0,_0x5be3aa=null;const _0x1a0a13=()=>{const _0x11a5fc=_0x54b7d9,_0xa2a987=document[_0x11a5fc(0x4e1)](_0x11a5fc(0x63a)),_0x5a9be7=document[_0x11a5fc(0x4e1)](_0x324afc['YFqpS']);if(!_0xa2a987)return![];const _0x3b0126=_0xa2a987[_0x11a5fc(0x5d9)]('aria-expanded'),_0x31a42e=_0x5a9be7?Boolean(_0x5a9be7[_0x11a5fc(0x595)]||getComputedStyle(_0x5a9be7)[_0x11a5fc(0x504)]===_0x11a5fc(0x25f)):!![];return _0x3b0126===_0x324afc[_0x11a5fc(0x288)]&&_0x31a42e;},_0x2b47a6=_0x3c42bf=>{const _0x4f6def=_0x54b7d9,_0x20fa8c={'oabzy':_0x4f6def(0x406),'fGxhB':_0x4f6def(0x25f),'gLahL':_0x4f6def(0x645)};if(!_0x3c42bf)return;if(!_0x3c42bf['__mpCornerArrowObserver']){const _0x1ddeb3=new MutationObserver(()=>{const _0x715eab=_0x4f6def;if(_0x3c42bf[_0x715eab(0x4bb)])_0x25c293['IElSM'](_0x2b47a6,_0x3c42bf);});_0x1ddeb3[_0x4f6def(0x394)](_0x3c42bf,{'childList':!![],'characterData':!![],'subtree':!![],'attributes':!![],'attributeFilter':[_0x4f6def(0x368),_0x4f6def(0x43b),'aria-expanded']}),_0x3c42bf['__mpCornerArrowObserver']=_0x1ddeb3;}const _0xe17dde=document['getElementById'](_0x25c293['LeQfF']),_0x375175=_0x3c42bf['dataset'][_0x4f6def(0x560)]===_0x25c293[_0x4f6def(0x69b)]||_0x3c42bf[_0x4f6def(0x664)][_0x4f6def(0x560)]===_0x4f6def(0x70d),_0x19628e=_0x3c42bf[_0x4f6def(0x661)]();let _0x310719=_0x375175?_0x3c42bf[_0x4f6def(0x664)]['mpCornerMenuSide']==='right':_0x19628e['left']+_0x19628e['width']/0x2>window[_0x4f6def(0x5c3)]/0x2;!_0x375175&&(_0x3c42bf['dataset'][_0x4f6def(0x560)]=_0x310719?'right':'left');const _0x511863=!![];_0x3c42bf[_0x4f6def(0x5e5)](_0x25c293[_0x4f6def(0x331)])['forEach'](_0x5cbede=>{const _0x5428fe=_0x4f6def;_0x323333(_0x5cbede,_0x20fa8c[_0x5428fe(0x516)],_0x511863?_0x5428fe(0x64a):_0x20fa8c[_0x5428fe(0x496)]),_0x323333(_0x5cbede,_0x5428fe(0x6d2),_0x20fa8c['gLahL']);});const _0x52db39=Array[_0x4f6def(0x3e0)](_0x3c42bf[_0x4f6def(0x726)])[_0x4f6def(0x426)](_0x229217=>_0x229217['nodeType']===Node[_0x4f6def(0x6d4)]&&/^[←→‹›◀▶❮❯⟵⟶⮜⮞]$/['test']((_0x229217['textContent']||'')[_0x4f6def(0x1f0)]()));if(_0x52db39){const _0x3a1649={'←':'→','→':'←','‹':'›','›':'‹','◀':'▶','▶':'◀','❮':'❯','❯':'❮','⟵':'⟶','⟶':'⟵','⮜':'⮞','⮞':'⮜'},_0x179555=_0x52db39['textContent'][_0x4f6def(0x1f0)](),_0x4e58f7=_0x3c42bf['dataset']['mpCornerArrowGlyph']||_0x179555;_0x3c42bf['dataset'][_0x4f6def(0x186)]=_0x4e58f7;const _0x1d99f0=_0x511863?_0x3a1649[_0x4e58f7]:_0x4e58f7,_0x270b2b=_0x52db39[_0x4f6def(0x48c)][_0x4f6def(0x19a)](/[←→‹›◀▶❮❯⟵⟶⮜⮞]/,_0x1d99f0);_0x52db39[_0x4f6def(0x48c)]!==_0x270b2b&&(_0x52db39[_0x4f6def(0x48c)]=_0x270b2b);}_0x25c293[_0x4f6def(0x16c)](_0x323333,_0x3c42bf,'border-radius',_0x511863?'6px\x200\x200\x206px':_0x4f6def(0x62e));};window[_0x54b7d9(0x3bd)]('click',_0x132601=>{const _0xbdfc14=_0x54b7d9;if(!_0x132601[_0xbdfc14(0x1b6)])return;const _0x56a9b9=_0x132601[_0xbdfc14(0x622)]instanceof Element?_0x132601['target']:null;_0x56a9b9&&_0x56a9b9['closest'](_0x324afc['wigQP'])&&(_0x43ce10=!![],_0x5be3aa&&(clearInterval(_0x5be3aa),_0x5be3aa=null));},!![]);const _0x47a58f=()=>{const _0x5450a4=_0x54b7d9;[_0x5450a4(0x4ba),_0x5450a4(0x584),_0x324afc[_0x5450a4(0x271)],_0x324afc['Crfem'],_0x5450a4(0x476),'mp-corner-tools-boot-mask']['forEach'](_0x146824=>{const _0x2f67d2=document['getElementById'](_0x146824);if(_0x2f67d2)_0x2f67d2['remove']();}),document[_0x5450a4(0x451)]['classList'][_0x5450a4(0x56e)]('mp-corner-tools-startup-closed');if(_0x43ce10)return;const _0x1e711e=document[_0x5450a4(0x4e1)](_0x5450a4(0x63a));if(!_0x1e711e)return;if(_0x1a0a13()){_0x5be3aa&&(clearInterval(_0x5be3aa),_0x5be3aa=null);return;}const _0x278354=Date[_0x5450a4(0x312)]();_0x1e711e['getAttribute'](_0x324afc[_0x5450a4(0x630)])===_0x5450a4(0x6c4)&&_0x324afc[_0x5450a4(0x24f)](_0x278354,_0x1c102d)>=0xc8&&(_0x1c102d=_0x278354,_0x1e711e[_0x5450a4(0x593)]()),!_0x5be3aa&&(_0x5be3aa=setInterval(()=>{const _0x306b69=_0x5450a4;if(_0x43ce10||_0x1a0a13()){clearInterval(_0x5be3aa),_0x5be3aa=null;return;}const _0x11445f=document[_0x306b69(0x4e1)](_0x306b69(0x63a));_0x11445f&&_0x11445f[_0x306b69(0x5d9)](_0x306b69(0x192))===_0x25c293[_0x306b69(0x328)]&&Date[_0x306b69(0x312)]()-_0x1c102d>=0xc8&&(_0x1c102d=Date['now'](),_0x11445f[_0x306b69(0x593)]());},0xc8));},_0x400267=_0x54b7d9(0x6e4),_0x3a8c17=0x1c2,_0x226543=0xbb8;let _0x318474=0x0;const _0x339b84=_0x31525e=>{const _0x282177=_0x54b7d9;if(!_0x324afc[_0x282177(0x38a)](_0x31525e,Element)||!_0x31525e[_0x282177(0x4bb)])return![];const _0x18de11=window[_0x282177(0x35a)](_0x31525e);if(_0x324afc['Uqvhh'](_0x18de11['display'],_0x282177(0x25f))||_0x18de11[_0x282177(0x603)]===_0x282177(0x595))return![];if(_0x18de11['opacity']!==''&&Number(_0x18de11[_0x282177(0x4af)])===0x0)return![];const _0x389f58=_0x31525e['getBoundingClientRect']();if(_0x389f58[_0x282177(0x459)]<=0x0||_0x389f58['height']<=0x0)return![];return _0x389f58['bottom']>0x0&&_0x389f58['right']>0x0&&_0x389f58[_0x282177(0x598)]<window[_0x282177(0x64b)]&&_0x389f58[_0x282177(0x70d)]<window[_0x282177(0x5c3)];},_0x3daf7b=()=>{const _0x38bbc7=_0x54b7d9,_0x3bcbf6=document['body'];if(_0x3bcbf6&&(_0x3bcbf6['classList'][_0x38bbc7(0x382)](_0x38bbc7(0x161))||_0x3bcbf6[_0x38bbc7(0x15c)]['contains'](_0x38bbc7(0x1cf))||_0x3bcbf6[_0x38bbc7(0x15c)][_0x38bbc7(0x382)]('editing')||_0x25c293['KNpah'](_0x3bcbf6['dataset']['editMode'],_0x38bbc7(0x6c4))||_0x3bcbf6['dataset'][_0x38bbc7(0x3f8)]===_0x38bbc7(0x6c4)))return!![];return Array[_0x38bbc7(0x3e0)](document[_0x38bbc7(0x5e5)](_0x400267))[_0x38bbc7(0x15b)](_0x339b84);},_0x2de1db=_0x324afc[_0x54b7d9(0x716)],_0x3af26d=_0x48017f=>{const _0x2bbe3f=_0x54b7d9;if(!_0x324afc[_0x2bbe3f(0x402)](_0x48017f,Element)||!_0x48017f['isConnected'])return![];const _0xdfeae1=_0x48017f['getBoundingClientRect']();if(_0xdfeae1[_0x2bbe3f(0x459)]<=0x0||_0xdfeae1[_0x2bbe3f(0x2b3)]<=0x0)return![];if(!(_0xdfeae1['bottom']>0x0&&_0xdfeae1[_0x2bbe3f(0x67c)]>0x0&&_0xdfeae1[_0x2bbe3f(0x598)]<window[_0x2bbe3f(0x64b)]&&_0xdfeae1[_0x2bbe3f(0x70d)]<window[_0x2bbe3f(0x5c3)]))return![];for(let _0x52a2b3=_0x48017f;_0x52a2b3&&_0x324afc[_0x2bbe3f(0x279)](_0x52a2b3['nodeType'],0x1);_0x52a2b3=_0x52a2b3[_0x2bbe3f(0x3a9)]){const _0x2a99b3=window[_0x2bbe3f(0x35a)](_0x52a2b3);if(_0x2a99b3[_0x2bbe3f(0x504)]==='none'||_0x2a99b3[_0x2bbe3f(0x603)]===_0x2bbe3f(0x595))return![];if(_0x2a99b3['opacity']!==''&&Number(_0x2a99b3['opacity'])===0x0)return![];}return!![];},_0x45ebd8=()=>{const _0x41e858=_0x54b7d9,_0x4aea4d=Array[_0x41e858(0x3e0)](document[_0x41e858(0x5e5)](_0x2de1db));if(!_0x4aea4d[_0x41e858(0x3d1)])return null;return!_0x4aea4d['some'](_0x3af26d);},_0x438a9a=()=>{const _0x54d284=_0x54b7d9,_0x52ebfe=Date[_0x54d284(0x312)]()-_0x318474,_0x20075d=_0x3daf7b();if(_0x19a8c0&&!_0x20075d&&(_0x5089eb||_0x45ebd8()===!![]))return![];if(_0x19a8c0&&!_0x20075d&&_0x52ebfe>_0x3a8c17)return _0x19a8c0=![],!![];if(_0x25c293[_0x54d284(0x6e1)](!_0x19a8c0,_0x20075d)&&_0x52ebfe<=_0x226543)return _0x19a8c0=!![],!![];return![];},_0x140abc=()=>{const _0x3bc12b=_0x54b7d9,_0x5292a3=document[_0x3bc12b(0x4e1)](_0x3bc12b(0x34a));if(!_0x5292a3)return;if(_0x19a8c0){_0x5357f3(_0x5292a3);return;}if(_0x324afc[_0x3bc12b(0x3c1)](_0x57d07c,_0x5089eb))return;_0x5292a3[_0x3bc12b(0x66a)](_0x3bc12b(0x595)),_0x5292a3['removeAttribute'](_0x324afc['SpuXM']);for(const _0x44b655 of Array['from'](_0x5292a3[_0x3bc12b(0x15c)])){/^(is-)?(hidden|collapsed|closed|editing|edit-mode|editmode)$/i[_0x3bc12b(0x2dc)](_0x44b655)&&_0x5292a3['classList'][_0x3bc12b(0x56e)](_0x44b655);}_0x5f1449(_0x5292a3,'display'),_0x324afc[_0x3bc12b(0x488)](_0x5f1449,_0x5292a3,_0x3bc12b(0x603)),_0x5f1449(_0x5292a3,'opacity'),_0x5f1449(_0x5292a3,_0x3bc12b(0x166)),_0x5357f3(_0x5292a3),_0x5292a3[_0x3bc12b(0x43b)][_0x3bc12b(0x4c8)](_0x324afc[_0x3bc12b(0x651)],'grid',_0x3bc12b(0x4ac)),_0x5292a3[_0x3bc12b(0x43b)][_0x3bc12b(0x4c8)](_0x3bc12b(0x603),_0x3bc12b(0x354),_0x3bc12b(0x4ac)),_0x5292a3['style']['setProperty'](_0x3bc12b(0x4af),'1',_0x324afc['kUIQp']),_0x5292a3['style']['setProperty'](_0x3bc12b(0x166),_0x3bc12b(0x604),_0x3bc12b(0x4ac)),_0x5cc7c4(_0x5292a3);},_0x1b1eb0=()=>{const _0x454b08=_0x54b7d9,_0x422eeb={'vdalx':_0x454b08(0x595),'NuoUU':function(_0x1a5e33,_0x298a32){return _0x1a5e33===_0x298a32;},'szqFL':_0x454b08(0x25f)};if(window[_0x454b08(0x34d)])return;window['__mpNavEditVisibilityWatchdog22107']=!![];const _0x15054f=()=>{const _0x419c19=_0x454b08;if(_0x19a8c0||_0x57d07c||_0x5089eb)return;const _0x19ceac=document['getElementById'](_0x419c19(0x34a));if(!_0x19ceac)return;const _0x5bc378=window[_0x419c19(0x35a)](_0x19ceac),_0x5806df=_0x19ceac['hasAttribute'](_0x422eeb[_0x419c19(0x548)])||_0x19ceac['getAttribute'](_0x419c19(0x6cb))===_0x419c19(0x6c4)||_0x422eeb[_0x419c19(0x1b2)](_0x5bc378[_0x419c19(0x504)],_0x422eeb['szqFL'])||_0x5bc378[_0x419c19(0x603)]===_0x419c19(0x595);if(_0x5806df)_0x140abc();},_0xfec682=_0x508516=>{const _0x4f1fba=_0x454b08;if(!_0x508516||_0x508516[_0x4f1fba(0x6e0)])return;_0x508516[_0x4f1fba(0x6e0)]=!![],new MutationObserver(_0x15054f)[_0x4f1fba(0x394)](_0x508516,{'attributes':!![],'attributeFilter':[_0x4f1fba(0x368),_0x25c293['JidMS'],_0x25c293['ntjnt'],'aria-hidden']});};_0xfec682(document['getElementById']('bottom-nav')),new MutationObserver(_0x3f4bc6=>{const _0x5e3736=_0x454b08;for(const _0x2440f6 of _0x3f4bc6){for(const _0x51fc9 of _0x2440f6[_0x5e3736(0x717)]){if(_0x25c293['ebeBE'](_0x51fc9,Element)){if(_0x51fc9['matches']('#bottom-nav'))_0xfec682(_0x51fc9);const _0x4d867f=_0x51fc9[_0x5e3736(0x1dc)](_0x5e3736(0x654));if(_0x4d867f)_0x25c293[_0x5e3736(0x227)](_0xfec682,_0x4d867f);}}}_0x15054f();})[_0x454b08(0x394)](document[_0x454b08(0x451)],{'childList':!![],'subtree':!![]});};!window['__mpRoomEditToggleHandler22107']&&(window[_0x54b7d9(0x3d5)]=!![],document[_0x54b7d9(0x3bd)](_0x324afc[_0x54b7d9(0x2dd)],_0x89ac6a=>{const _0x5c36ba=_0x54b7d9,_0x1a1cb1=_0x89ac6a['target']instanceof Element?_0x89ac6a[_0x5c36ba(0x622)]:null;if(!_0x1a1cb1)return;const _0x2cc067=_0x1a1cb1[_0x5c36ba(0x100)](_0x5c36ba(0x335)),_0x327e00=_0x1a1cb1[_0x5c36ba(0x100)](_0x5c36ba(0x398)),_0x568612=_0x327e00?(_0x327e00['innerText']||_0x327e00['value']||_0x327e00[_0x5c36ba(0x5d9)]('aria-label')||_0x327e00[_0x5c36ba(0x5d9)]('title')||'')[_0x5c36ba(0x19a)](/\s+/g,'\x20')['trim']()[_0x5c36ba(0x35c)]():'',_0x3dd5c1=Boolean(_0x19a8c0&&_0x327e00&&/^(save|save changes|save room|cancel|cancel edit|discard|done|finish)$/[_0x5c36ba(0x2dc)](_0x568612));if(_0x2cc067)_0x19a8c0=!_0x3daf7b();else{if(_0x3dd5c1)_0x19a8c0=![];else return;}_0x318474=Date[_0x5c36ba(0x312)]();if(_0x19a8c0)_0x140abc();[0x0,0x50,0xfa,0x258,0x3e8,0x640][_0x5c36ba(0x36d)](_0x5c1771=>{window['setTimeout'](_0x140abc,_0x5c1771);}),[0x1f4,0x3e8,0x708,0xc1c]['forEach'](_0xc7654a=>{const _0x4b52c6={'CwbZc':function(_0x38b577){return _0x38b577();}};window['setTimeout'](()=>{if(_0x4b52c6['CwbZc'](_0x438a9a))_0x140abc();},_0xc7654a);}),_0x1b1eb0();},!![]));const _0x247217=/\b(?:pad|room)\b[^.!?\n]{0,60}\blocked\b|\blocked\b[^.!?\n]{0,30}\b(?:pad|room)\b/i,_0x2693e0=[_0x324afc['EZmoL'],'[role=\x22alertdialog\x22]',_0x54b7d9(0x4a9),_0x54b7d9(0x59e),_0x54b7d9(0x10b),_0x54b7d9(0x2a6),'[class*=\x22toast\x22\x20i]','[class*=\x22notice\x22\x20i]',_0x324afc[_0x54b7d9(0x4a6)],_0x54b7d9(0x4d1),'[class*=\x22alert\x22\x20i]',_0x54b7d9(0x549),_0x54b7d9(0x29e),_0x54b7d9(0x4ed),_0x54b7d9(0x55a),_0x324afc[_0x54b7d9(0x2f9)],'[id*=\x22toast\x22\x20i]','[id*=\x22notice\x22\x20i]',_0x54b7d9(0x372),_0x54b7d9(0x454),'[id*=\x22alert\x22\x20i]',_0x54b7d9(0x2f3),_0x324afc[_0x54b7d9(0x366)],_0x54b7d9(0x524)]['join'](',\x20'),_0x476bf6=_0x2693e0['split'](',\x20')[_0x54b7d9(0x44d)](_0x1170cc=>_0x1170cc+_0x54b7d9(0x6f4))[_0x54b7d9(0x6ae)](',\x20'),_0x3c2a2c=['#'+_0x370e64,'#'+_0xce46fb,_0x54b7d9(0x654),_0x54b7d9(0x48e),_0x324afc['hkCXJ'],_0x324afc['dgRnm'],_0x54b7d9(0x5e0),_0x324afc['zvfxB'],_0x54b7d9(0x15f),_0x54b7d9(0x5f1),'#mp-author-credit-banner',_0x54b7d9(0x5f8),_0x54b7d9(0x3b1)][_0x54b7d9(0x6ae)](',\x20'),_0x3a5858=[_0x54b7d9(0x352),'-webkit-text-fill-color',_0x324afc['HvrSe'],'background-color',_0x324afc['UwcMr'],_0x54b7d9(0x657),_0x324afc[_0x54b7d9(0x129)],'border',_0x54b7d9(0x1a8),_0x54b7d9(0x1d9),_0x54b7d9(0x724),_0x54b7d9(0x6f5),_0x324afc[_0x54b7d9(0x45f)],_0x54b7d9(0x60c),_0x324afc['CHXrq'],_0x54b7d9(0x308),'filter'],_0x284fc8=_0x2d1fa3=>{const _0x537592=_0x54b7d9;if(!(_0x2d1fa3 instanceof HTMLElement)||_0x2d1fa3['closest'](_0x3c2a2c))return![];const _0x30ff17=(_0x2d1fa3['textContent']||'')['trim']();return _0x25c293[_0x537592(0x1c9)](Boolean,_0x30ff17)&&_0x30ff17[_0x537592(0x3d1)]<=0x12c&&_0x247217[_0x537592(0x2dc)](_0x30ff17);},_0x362457=_0x187a54=>{const _0x2fe641=_0x54b7d9;[_0x187a54,..._0x187a54[_0x2fe641(0x5e5)]('*')]['forEach'](_0x28adc2=>{const _0x434095=_0x2fe641,_0x1ee4a4={'XsAsG':_0x434095(0x4ac)};if(!_0x28adc2['style'])return;_0x3a5858[_0x434095(0x36d)](_0x3562aa=>{if(_0x28adc2['style']['getPropertyPriority'](_0x3562aa)===_0x1ee4a4['XsAsG'])_0x28adc2['style']['removeProperty'](_0x3562aa);});});},_0x21e80d=_0x39b906=>{const _0x1e40cb=_0x54b7d9;if(_0x39b906[_0x1e40cb(0x250)]('data-mp-locked-notice')||!_0x284fc8(_0x39b906))return;_0x39b906[_0x1e40cb(0x29f)](_0x25c293[_0x1e40cb(0x163)],_0x25c293['nnrQd']),_0x5ae107(_0x39b906),_0x362457(_0x39b906);},_0xadbaa7=(_0x366a2b,_0x146326=![])=>{const _0x35b7cb=_0x54b7d9;if(!(_0x366a2b instanceof Element)||_0x366a2b['closest']('#phone-pad-chat,\x20#phone-chat,\x20.mp-bubble'))return;if(_0x146326){const _0x91fb7f=_0x366a2b[_0x35b7cb(0x100)](_0x476bf6);if(_0x91fb7f)_0x25c293['AirxE'](_0x21e80d,_0x91fb7f);return;}if(_0x366a2b[_0x35b7cb(0x306)](_0x476bf6))_0x21e80d(_0x366a2b);_0x366a2b[_0x35b7cb(0x5e5)](_0x476bf6)['forEach'](_0x21e80d);};let _0x47fdd7=0x0;const _0x110400=()=>{const _0x1ed9df=_0x54b7d9,_0x5de6d8={'DUDQs':function(_0x8f7fbd,_0x121af8){return _0x8f7fbd(_0x121af8);}},_0x4615b4=performance[_0x1ed9df(0x312)]();if(_0x47fdd7&&_0x4615b4-_0x47fdd7<0x3e8)return;_0x47fdd7=_0x4615b4,document[_0x1ed9df(0x5e5)](_0x1ed9df(0x21f))[_0x1ed9df(0x36d)](_0x299beb=>{const _0x50718b=_0x1ed9df;!_0x5de6d8['DUDQs'](_0x284fc8,_0x299beb)&&(_0x299beb[_0x50718b(0x66a)]('data-mp-locked-notice'),_0x5ae107(_0x299beb));}),document['querySelectorAll'](_0x476bf6)[_0x1ed9df(0x36d)](_0x4188b4=>{const _0x348dd9=_0x1ed9df;if(_0x4188b4[_0x348dd9(0x250)]('data-mp-locked-notice')||!_0x284fc8(_0x4188b4))return;_0x4188b4['setAttribute'](_0x25c293['DITOw'],_0x348dd9(0x6c4)),_0x5ae107(_0x4188b4),_0x362457(_0x4188b4);});};let _0x5dfa95=null;const _0x49928f=()=>{const _0x456bfc=_0x54b7d9,_0x54fece={'DbkpG':_0x456bfc(0x5d8),'ujhTe':function(_0x252663,_0x16317c){return _0x252663===_0x16317c;},'VtjCK':_0x456bfc(0x6e2),'AfZZb':'true','LGdaI':_0x456bfc(0x31f),'NBSim':_0x324afc[_0x456bfc(0x619)],'uItKP':_0x456bfc(0x658),'ixoJs':function(_0x36be95,_0x37c3df,_0x42dd24,_0x327da9){return _0x36be95(_0x37c3df,_0x42dd24,_0x327da9);},'oAmkz':_0x456bfc(0x6f5),'lpiCr':_0x456bfc(0x25f),'aILIa':_0x324afc['HvrSe'],'MJBUO':function(_0x382a94,_0xe6be4){return _0x382a94(_0xe6be4);},'qxuRh':function(_0x5c8912){return _0x5c8912();},'FZkUE':'color','QmhMm':function(_0x46f133,_0x21d95a){return _0x46f133!==_0x21d95a;},'rOmjx':'data-mp-pad-aux','EUQMp':_0x456bfc(0x18f)};_0x47a58f();const _0x5d9c74=_0x446a20['mode']+'|'+_0x446a20[_0x456bfc(0x26f)]+'|'+_0x446a20['customHex']+'|'+_0x446a20['backgroundMode'];_0x324afc['ISyPM'](_0x5d9c74,_0x5dfa95)&&(_0x5dfa95=_0x5d9c74,_0xfca86());const {accent:_0x2ae610}=_0x4a37d9(),_0x514eee=document[_0x456bfc(0x4e1)]('bottom-nav');_0x514eee&&!_0x47cbad(_0x514eee)&&(_0x323333(_0x514eee,_0x456bfc(0x41c),_0x324afc['cpMrR']),_0x324afc['LFDGP'](_0x323333,_0x514eee,_0x324afc[_0x456bfc(0x6ed)],'#242424'),_0x323333(_0x514eee,_0x456bfc(0x352),_0x773a4()),_0x323333(_0x514eee,_0x456bfc(0x1a8),_0x3038b4()),_0x324afc['vTXQH'](_0x5357f3,_0x514eee),_0x514eee['querySelectorAll']('button:not(#'+_0x248038+_0x456bfc(0x4d5)+_0x1aba45+_0x456bfc(0x40f)+_0x248038+'),\x20a')['forEach'](_0x456f54=>{const _0x348ab3=_0x456bfc,_0x64a8c1={'GeLMw':function(_0xcf78dd,_0x221b4a,_0x1c9e5b,_0x5bfad0){return _0xcf78dd(_0x221b4a,_0x1c9e5b,_0x5bfad0);},'OIXZx':_0x348ab3(0x352),'SmsnH':_0x348ab3(0x4b6)};if(_0x47cbad(_0x456f54))return;const _0x2e4f64=_0x456f54['classList'][_0x348ab3(0x382)](_0x54fece[_0x348ab3(0x345)])||_0x456f54['classList']['contains'](_0x348ab3(0x200))||_0x456f54[_0x348ab3(0x15c)][_0x348ab3(0x382)](_0x348ab3(0x529))||_0x54fece[_0x348ab3(0x601)](_0x456f54['getAttribute'](_0x54fece[_0x348ab3(0x2fc)]),_0x54fece['AfZZb'])||_0x54fece[_0x348ab3(0x601)](_0x456f54['getAttribute']('aria-pressed'),_0x348ab3(0x6c4))||_0x456f54['getAttribute']('aria-current')===_0x54fece[_0x348ab3(0x650)]||_0x456f54['dataset']['active']===_0x348ab3(0x6c4),_0x5a337e=[_0x456f54,..._0x456f54[_0x348ab3(0x5e5)]('*')];if(_0x2e4f64){const _0x2d7621='6|5|1|2|4|7|3|0'[_0x348ab3(0x430)]('|');let _0x470608=0x0;while(!![]){switch(_0x2d7621[_0x470608++]){case'0':_0x5a337e[_0x348ab3(0x36d)](_0xb52911=>{const _0x44ffa9=_0x348ab3;_0x64a8c1[_0x44ffa9(0x2ff)](_0x323333,_0xb52911,_0x64a8c1['OIXZx'],_0x44ffa9(0x479)),_0x323333(_0xb52911,_0x64a8c1['SmsnH'],_0x44ffa9(0x479));});continue;case'1':_0x323333(_0x456f54,_0x348ab3(0x1a2),_0x2ae610);continue;case'2':_0x323333(_0x456f54,_0x54fece['NBSim'],'none');continue;case'3':_0x323333(_0x456f54,'box-shadow','none');continue;case'4':_0x323333(_0x456f54,_0x54fece[_0x348ab3(0x57a)],'0');continue;case'5':_0x323333(_0x456f54,'background',_0x2ae610);continue;case'6':_0x456f54[_0x348ab3(0x29f)](_0x348ab3(0x602),'true');continue;case'7':_0x54fece['ixoJs'](_0x323333,_0x456f54,_0x54fece[_0x348ab3(0x427)],_0x54fece['lpiCr']);continue;}break;}}else _0x456f54['getAttribute'](_0x348ab3(0x602))===_0x348ab3(0x6c4)&&(_0x456f54[_0x348ab3(0x66a)]('data-mp-nav-selected'),[_0x54fece[_0x348ab3(0x28e)],'background-color',_0x348ab3(0x546),'border',_0x348ab3(0x6f5),_0x348ab3(0x60c)][_0x348ab3(0x36d)](_0x418cdc=>_0x5f1449(_0x456f54,_0x418cdc)),_0x5a337e['forEach'](_0x1cfec2=>{const _0x4af213=_0x348ab3;_0x5f1449(_0x1cfec2,_0x4af213(0x352)),_0x5f1449(_0x1cfec2,_0x4af213(0x4b6));}));}));const _0x368a07=document[_0x456bfc(0x4e1)](_0x324afc[_0x456bfc(0x43a)]);_0x368a07&&!_0x47cbad(_0x368a07)&&(_0x323333(_0x368a07,'box-sizing',_0x456bfc(0x485)),_0x323333(_0x368a07,_0x456bfc(0x41c),_0x456bfc(0x660)),_0x323333(_0x368a07,_0x456bfc(0x1a2),_0x324afc[_0x456bfc(0x1d6)]),_0x323333(_0x368a07,_0x456bfc(0x546),_0x456bfc(0x25f)),_0x323333(_0x368a07,_0x456bfc(0x658),'0'),_0x323333(_0x368a07,_0x456bfc(0x60c),_0x324afc[_0x456bfc(0x19b)]),_0x323333(_0x368a07,'padding','0'));_0x368a07&&_0x368a07['querySelectorAll']('button,\x20[role=\x22button\x22],\x20a,\x20label,\x20.menu-item,\x20button\x20*,\x20[role=\x22button\x22]\x20*,\x20a\x20*,\x20label\x20*,\x20.menu-item\x20*')[_0x456bfc(0x36d)](_0x10f60a=>{const _0x5a3c45=_0x456bfc;if(_0x10f60a[_0x5a3c45(0x100)](_0x25c293[_0x5a3c45(0x38f)]))return;!_0x47cbad(_0x10f60a)&&(_0x323333(_0x10f60a,_0x5a3c45(0x352),_0x25c293[_0x5a3c45(0x3d3)](_0x773a4)),_0x25c293[_0x5a3c45(0x20c)](_0x323333,_0x10f60a,_0x5a3c45(0x4b6),_0x773a4()));});const _0x2f20af=document['getElementById'](_0x456bfc(0x63a));_0x2f20af&&!_0x47cbad(_0x2f20af)&&(_0x5089eb?_0x323333(_0x2f20af,_0x456bfc(0x504),_0x456bfc(0x25f)):(_0x323333(_0x2f20af,_0x456bfc(0x504),''),_0x323333(_0x2f20af,'background',_0x2ae610),_0x323333(_0x2f20af,'background-color',_0x2ae610),_0x324afc['ZPGae'](_0x323333,_0x2f20af,'background-image',_0x324afc['GDdoq']),_0x323333(_0x2f20af,'color',_0x16e467()),_0x323333(_0x2f20af,_0x456bfc(0x4b6),_0x16e467()),_0x323333(_0x2f20af,_0x456bfc(0x658),_0x324afc[_0x456bfc(0x429)]),_0x2b47a6(_0x2f20af),_0x324afc[_0x456bfc(0x621)](_0x323333,_0x2f20af,_0x456bfc(0x60c),'none'),_0x323333(_0x2f20af,'outline','none'),_0x323333(_0x2f20af,_0x324afc['YMfAk'],'0'),_0x2f20af[_0x456bfc(0x5e5)]('svg,\x20svg\x20*,\x20i,\x20[class*=\x22icon\x22\x20i],\x20span')[_0x456bfc(0x36d)](_0x28c6d3=>{const _0x1827b1=_0x456bfc;_0x323333(_0x28c6d3,'color',_0x25c293['PvVVV'](_0x16e467)),_0x323333(_0x28c6d3,_0x25c293['SKkGa'],_0x25c293['uiLeJ'](_0x16e467)),_0x323333(_0x28c6d3,_0x1827b1(0x59f),_0x1827b1(0x25f)),_0x323333(_0x28c6d3,'text-shadow','none'),_0x28c6d3[_0x1827b1(0x306)](_0x1827b1(0x1ac))&&(_0x25c293[_0x1827b1(0x125)](_0x323333,_0x28c6d3,_0x1827b1(0x53d),_0x1827b1(0x5c2)),_0x323333(_0x28c6d3,_0x1827b1(0x316),''));}),_0x323333(_0x2f20af,'z-index',_0x456bfc(0x1d2)),_0x323333(_0x2f20af,'pointer-events',_0x324afc[_0x456bfc(0x270)])));_0x5d696f();const _0x251a09=document[_0x456bfc(0x4e1)](_0x456bfc(0x2e6));_0x251a09&&!_0x47cbad(_0x251a09)&&(_0x324afc['LFDGP'](_0x323333,_0x251a09,_0x324afc[_0x456bfc(0x612)],'transparent'),_0x323333(_0x251a09,'background-color',_0x456bfc(0x660)),_0x323333(_0x251a09,_0x456bfc(0x546),_0x456bfc(0x25f)),_0x323333(_0x251a09,'border',_0x456bfc(0x25f)),_0x323333(_0x251a09,_0x324afc[_0x456bfc(0x2ce)],'0'),_0x323333(_0x251a09,'box-shadow',_0x456bfc(0x25f)),_0x323333(_0x251a09,'outline',_0x456bfc(0x25f)));const _0x458387=document[_0x456bfc(0x4e1)]('phone-pad-chat');if(_0x458387&&!_0x47cbad(_0x458387)){_0x370228(_0x458387),_0x323333(_0x458387,_0x456bfc(0x41c),_0x324afc[_0x456bfc(0x689)]),_0x323333(_0x458387,_0x324afc[_0x456bfc(0x6ed)],_0x456bfc(0x652)),_0x323333(_0x458387,'color',_0x773a4()),_0x323333(_0x458387,_0x456bfc(0x1a8),_0x3038b4()),Array[_0x456bfc(0x3e0)](_0x458387[_0x456bfc(0x43c)])[_0x456bfc(0x36d)](_0x356dbf=>{const _0x289b76=_0x456bfc;if(_0x47cbad(_0x356dbf))return;const _0x4f165c=_0x356dbf['tagName']==='HEADER'?_0x2ae610:_0x25c293[_0x289b76(0x3d3)](_0x5cc773);_0x323333(_0x356dbf,_0x289b76(0x41c),_0x4f165c),_0x323333(_0x356dbf,'background-color',_0x4f165c),_0x323333(_0x356dbf,_0x289b76(0x546),'none'),_0x25c293['nXETz'](_0x323333,_0x356dbf,'color',_0x356dbf['tagName']===_0x289b76(0x3f2)?_0x55f494(_0x356dbf):_0x25c293['uiLeJ'](_0x773a4)),_0x323333(_0x356dbf,_0x289b76(0x1a8),_0x25c293[_0x289b76(0x528)](_0x356dbf[_0x289b76(0x5de)],_0x289b76(0x3f2))?_0x289b76(0x18f):_0x439ca6());}),_0x458387[_0x456bfc(0x5e5)]('.mp-whisper-target,\x20.mp-chat-log,\x20.mp-chat-form,\x20.mp-chat-input-wrap')[_0x456bfc(0x36d)](_0x3af625=>{const _0x82187=_0x456bfc;if(_0x47cbad(_0x3af625))return;_0x323333(_0x3af625,_0x25c293['jmoep'],_0x5cc773()),_0x323333(_0x3af625,'background-color',_0x5cc773()),_0x323333(_0x3af625,_0x25c293['koDtt'],_0x82187(0x25f)),_0x323333(_0x3af625,_0x82187(0x352),_0x773a4()),_0x323333(_0x3af625,'border-color',_0x25c293[_0x82187(0x333)](_0x439ca6));}),_0x458387[_0x456bfc(0x5e5)](_0x324afc[_0x456bfc(0x3d6)])[_0x456bfc(0x36d)](_0x588bea=>{const _0x3f4f0f=_0x456bfc,_0x4df307={'DqDst':'data-mp-pastel-name','cFZTY':function(_0x39fbc1,_0x14c139,_0x3b1acc,_0x1faaae){const _0x2e9127=_hxa_0x4324;return _0x54fece[_0x2e9127(0x489)](_0x39fbc1,_0x14c139,_0x3b1acc,_0x1faaae);}};if(_0x54fece[_0x3f4f0f(0x3ab)](_0x47cbad,_0x588bea))return;const _0x758757=_0x54fece[_0x3f4f0f(0x323)](_0x3c28d9),_0x10a11e=_0x588bea['getAttribute']('data-mp-self-whisper')===_0x54fece['AfZZb'],_0x21174e=_0x10a11e?_0x758757['self']:_0x758757['text'];_0x323333(_0x588bea,_0x54fece[_0x3f4f0f(0x28e)],_0x758757['bg']),_0x323333(_0x588bea,'background-color',_0x758757['bg']),_0x323333(_0x588bea,_0x54fece[_0x3f4f0f(0x539)],_0x3f4f0f(0x25f)),_0x323333(_0x588bea,_0x54fece['FZkUE'],_0x21174e),_0x323333(_0x588bea,_0x3f4f0f(0x1a8),_0x758757['border']),_0x323333(_0x588bea,'box-shadow',_0x3f4f0f(0x25f)),_0x323333(_0x588bea,'text-shadow',_0x758757[_0x3f4f0f(0x2a2)]||_0x758757['glow']),_0x588bea[_0x3f4f0f(0x5e5)]('*')['forEach'](_0x31f0aa=>{const _0xb873b5=_0x3f4f0f;if(_0x47cbad(_0x31f0aa)||_0x31f0aa['hasAttribute'](_0x4df307[_0xb873b5(0x4f5)])||_0x31f0aa[_0xb873b5(0x250)](_0xb873b5(0x3e4)))return;_0x323333(_0x31f0aa,_0xb873b5(0x352),_0x21174e),_0x4df307['cFZTY'](_0x323333,_0x31f0aa,'text-shadow',_0x758757[_0xb873b5(0x2a2)]||_0x758757[_0xb873b5(0x332)]);});}),_0x458387[_0x456bfc(0x5e5)](_0x456bfc(0x2f4))['forEach'](_0x167af3=>{const _0x2c50d0=_0x456bfc;if(_0x47cbad(_0x167af3))return;_0x323333(_0x167af3,'background',_0x54fece['qxuRh'](_0x230ea2)),_0x323333(_0x167af3,'background-color',_0x230ea2()),_0x323333(_0x167af3,_0x2c50d0(0x352),_0x773a4()),_0x323333(_0x167af3,_0x2c50d0(0x1a8),_0x439ca6());});const _0x37ca45=_0x192d23(_0x458387);_0x458387['querySelectorAll'](_0x456bfc(0x239))['forEach'](_0x1ef1b7=>{if(!_0x37ca45['has'](_0x1ef1b7))_0x1ef1b7['removeAttribute']('data-mp-pad-aux');}),_0x37ca45[_0x456bfc(0x36d)](_0x11d513=>{const _0x3cfd8c=_0x456bfc,_0x497107={'bCJSi':function(_0x4ebbf2,_0x266dd4,_0x4f406e,_0x129517){return _0x4ebbf2(_0x266dd4,_0x4f406e,_0x129517);},'WbapV':_0x3cfd8c(0x4b6)};if(_0x54fece['QmhMm'](_0x11d513['getAttribute'](_0x54fece[_0x3cfd8c(0x499)]),_0x3cfd8c(0x6c4)))_0x11d513[_0x3cfd8c(0x29f)](_0x54fece[_0x3cfd8c(0x499)],'true');const _0x1d8dc8=Boolean(_0x11d513[_0x3cfd8c(0x100)](_0x3cfd8c(0x445))),_0x1166f9=_0x423189();[_0x11d513,..._0x11d513['querySelectorAll']('*')]['forEach'](_0x36d72f=>{const _0xabb326=_0x3cfd8c;_0x323333(_0x36d72f,'color',_0x1166f9),_0x497107[_0xabb326(0x713)](_0x323333,_0x36d72f,_0x497107[_0xabb326(0x552)],_0x1166f9);}),_0x323333(_0x11d513,'border-color',_0x8cf5ef()?_0x1d8dc8?'rgba(255,\x20255,\x20255,\x200.45)':_0x54fece['EUQMp']:'#242424');}),_0x458387[_0x456bfc(0x5e5)](_0x456bfc(0x5a4)+_0x248038+_0x456bfc(0x4d5)+_0x1aba45+'):not(.mp-emoji-toggle):not(#mp-ios-faces-close):not(.mp-ios-face-item)')['forEach'](_0x1bae21=>{const _0x33588d=_0x456bfc;if(_0x1bae21['closest']('#'+_0x370e64+_0x33588d(0x1bf)+_0xce46fb+_0x33588d(0x6ce))||_0x47cbad(_0x1bae21))return;if(_0x25c293['bgZtB'](_0xbff280,_0x1bae21)){const _0xe72578=_0x3c28d9();_0x323333(_0x1bae21,_0x25c293[_0x33588d(0x189)],_0xe72578['bg']),_0x323333(_0x1bae21,_0x25c293['xvrYJ'],_0xe72578['bg']),_0x323333(_0x1bae21,_0x33588d(0x546),'none'),_0x323333(_0x1bae21,'color',_0xe72578[_0x33588d(0x376)]),_0x323333(_0x1bae21,_0x33588d(0x4b6),_0xe72578['text']),_0x323333(_0x1bae21,_0x25c293['QltOw'],_0xe72578['glow']),_0x323333(_0x1bae21,_0x25c293[_0x33588d(0x626)],_0xe72578[_0x33588d(0x658)]),_0x323333(_0x1bae21,_0x25c293[_0x33588d(0x5a6)],_0x33588d(0x381)+_0xe72578[_0x33588d(0x658)]);return;}_0x323333(_0x1bae21,_0x25c293[_0x33588d(0x189)],_0x2ae610),_0x323333(_0x1bae21,_0x33588d(0x1a2),_0x2ae610),_0x25c293[_0x33588d(0x431)](_0x323333,_0x1bae21,_0x33588d(0x546),'none');if(_0x37ca45[_0x33588d(0x5a7)](_0x1bae21))return;_0x25c293[_0x33588d(0x588)](_0x323333,_0x1bae21,_0x25c293[_0x33588d(0x1b5)],_0x33588d(0x479)),_0x323333(_0x1bae21,'border-color',_0x33588d(0x18f));});}document['querySelectorAll']('.mp-emoji-toggle')[_0x456bfc(0x36d)](_0x1535b6=>{const _0xc1a74f=_0x456bfc,_0x50180c='0|1|3|4|2'[_0xc1a74f(0x430)]('|');let _0x24743d=0x0;while(!![]){switch(_0x50180c[_0x24743d++]){case'0':if(_0x47cbad(_0x1535b6))return;continue;case'1':_0x323333(_0x1535b6,'background',_0xc1a74f(0x25f));continue;case'2':_0x323333(_0x1535b6,'box-shadow',_0x54fece[_0xc1a74f(0x2e9)]);continue;case'3':_0x54fece['ixoJs'](_0x323333,_0x1535b6,'background-color',_0xc1a74f(0x660));continue;case'4':_0x323333(_0x1535b6,_0xc1a74f(0x546),_0xc1a74f(0x25f));continue;}break;}}),_0x193c39();},_0x245192=_0x140fef[_0x54b7d9(0x44d)]((_0x5e8b97,_0x5ea467)=>'\x0a\x20\x20\x20\x20\x20\x20[data-mp-pastel-name=\x22'+_0x5ea467+'\x22]'+_0xfb45c0+_0x54b7d9(0x42a)+_0x5ea467+'\x22]'+_0xfb45c0+'\x20*\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20'+_0x5e8b97+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-text-fill-color:\x20'+_0x5e8b97+_0x54b7d9(0x3fd))[_0x54b7d9(0x6ae)]('\x0a'),_0x1bfa74=()=>_0x140fef['map']((_0x187dba,_0x15be18)=>'\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log\x20[data-mp-pastel-name=\x22'+_0x15be18+'\x22]'+_0xfb45c0+_0x54b7d9(0x42b)+_0x15be18+'\x22]'+_0xfb45c0+_0x54b7d9(0x53b)+_0x1eaa11(_0x187dba)+_0x54b7d9(0x16a)+_0x1eaa11(_0x187dba)+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log\x20[data-mp-w]\x20[data-mp-pastel-name=\x22'+_0x15be18+'\x22]'+_0xfb45c0+_0x54b7d9(0x72b)+_0x15be18+'\x22]'+_0xfb45c0+_0x54b7d9(0x53b)+_0x187dba+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-text-fill-color:\x20'+_0x187dba+_0x54b7d9(0x680))[_0x54b7d9(0x6ae)]('\x0a'),_0x5a21b1=()=>{const _0x501cac=_0x54b7d9,_0x369d17=_0x4a37d9(),_0x2243c4=_0x369d17[_0x501cac(0x490)],_0xe033b3=_0x369d17[_0x501cac(0x1a6)],_0x26b843=_0x369d17[_0x501cac(0x4ef)]||_0x2243c4,_0x575d07=_0x369d17['borderGradient']||_0x2243c4,_0x4864e5=_0x369d17[_0x501cac(0x591)],_0x416377=_0x2a6b01(),_0x7257d4=_0x25c293[_0x501cac(0x3d3)](_0x773a4),_0x3bf1e0=_0x7257d4,_0x5bfdbd=_0x8cf5ef()?_0x501cac(0x652):_0x5d49c6()?'#FFFFFF':'#E6E6E6',_0x2677ed=_0x439ca6(),_0x286292=_0x25c293[_0x501cac(0x333)](_0x5d49c6)?_0x501cac(0x471):_0x8cf5ef()?'#DEDAD1':'#181818',_0x25cd01=_0x5cc773(),_0x20ec79=_0x230ea2(),_0x9951da=_0x2e7324(),_0x48d18a=_0x9951da['bg'],_0x4ceaad=_0x8cf5ef()?_0x25c293[_0x501cac(0x286)]:_0x5d49c6()?_0x501cac(0x479):'#C8C8C8',_0x1d6b51=_0x423189(),_0x12351e=_0x16e467(),_0x1e1a23=_0x8cf5ef()?'#000000':_0x25c293['XtMAV'],_0x3e7e77=_0x8cf5ef()?'rgba(255,\x20255,\x20255,\x200.45)':_0x501cac(0x652),_0x12ac22=_0x3c28d9();return _0x501cac(0x378)+_0xfb45c0+_0x501cac(0x56a)+_0xfb45c0+',\x20#currency-hud'+_0xfb45c0+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20transparent\x20!important;\x20background-color:\x20transparent\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20transparent\x20!important;\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20'+_0x5b2676+_0xfb45c0+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20'+_0x416377+'\x20!important;\x20background-color:\x20'+_0x416377+_0x501cac(0x5a5)+_0xfb45c0+_0x501cac(0x36b)+_0xfb45c0+',\x20.mp-nav-scrollable'+_0xfb45c0+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20max-content\x20!important;\x20max-width:\x20max-content\x20!important;\x20flex:\x200\x200\x20auto\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20height:\x20max-content\x20!important;\x20min-height:\x200\x20!important;\x20max-height:\x20max-content\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20overflow-y:\x20visible\x20!important;\x20overflow-x:\x20visible\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20padding-top:\x203px\x20!important;\x20padding-bottom:\x204px\x20!important;\x20margin-bottom:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20align-items:\x20center\x20!important;\x20box-sizing:\x20border-box\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20'+_0x416377+_0x501cac(0x3cb)+_0x416377+_0x501cac(0x296)+_0xfb45c0+'\x20*\x20{\x20color:\x20#FFFFFF\x20!important;\x20text-shadow:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#bottom-nav'+_0xfb45c0+'\x20button:not(#'+_0x248038+'):not(#'+_0x1aba45+'):not(.mp-emoji-toggle),\x0a\x20\x20\x20\x20\x20\x20#bottom-nav'+_0xfb45c0+_0x501cac(0x6c9)+_0xfb45c0+_0x501cac(0x52e)+_0x248038+')\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20'+_0x25cd01+_0x501cac(0x3cb)+_0x25cd01+'\x20!important;\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20border:\x200\x20!important;\x20border-color:\x20transparent\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x20outline:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#bottom-nav'+_0xfb45c0+_0x501cac(0x2d0)+_0x248038+'):not(#'+_0x1aba45+_0x501cac(0x5c4)+_0xfb45c0+_0x501cac(0x35d)+_0xfb45c0+_0x501cac(0x52e)+_0x248038+_0x501cac(0x292)+_0xfb45c0+'\x20button.active,\x20#bottom-nav'+_0xfb45c0+_0x501cac(0x559)+_0xfb45c0+_0x501cac(0x49e)+_0xfb45c0+_0x501cac(0x4e2)+_0xfb45c0+'\x20.selected,\x0a\x20\x20\x20\x20\x20\x20#bottom-nav'+_0xfb45c0+_0x501cac(0x681)+_0xfb45c0+_0x501cac(0x5bf)+_0xfb45c0+_0x501cac(0x4aa)+_0xfb45c0+_0x501cac(0x51e)+_0xfb45c0+_0x501cac(0x15e)+_0xfb45c0+_0x501cac(0x4df)+_0x26b843+_0x501cac(0x3cb)+_0x2243c4+_0x501cac(0x4f3)+(_0x369d17[_0x501cac(0x4ef)]?_0x369d17[_0x501cac(0x4ef)]:_0x501cac(0x25f))+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20border:\x200\x20!important;\x20border-color:\x20transparent\x20!important;\x20box-shadow:\x20none\x20!important;\x20outline:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20Navigation\x20buttons\x20from\x20Home\x20through\x20Themes\x20have\x20no\x20individual\x20border\x20lines.\x20*/\x0a\x20\x20\x20\x20\x20\x20#bottom-nav'+_0xfb45c0+'\x20>\x20button:not(#'+_0x248038+_0x501cac(0x4d5)+_0x1aba45+_0x501cac(0x393)+_0xfb45c0+'\x20button:not(#'+_0x248038+_0x501cac(0x4d5)+_0x1aba45+_0x501cac(0x393)+_0xfb45c0+_0x501cac(0x501)+_0xfb45c0+_0x501cac(0x52e)+_0x248038+_0x501cac(0x41a)+_0xfb45c0+_0x501cac(0x1b9)+_0xfb45c0+_0x501cac(0x4d9)+_0xfb45c0+_0x501cac(0x5e2)+_0xfb45c0+_0x501cac(0x70e)+_0xfb45c0+_0x501cac(0x41b)+_0xfb45c0+':active,\x20#navigation-toggle'+_0xfb45c0+':focus\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20'+_0x26b843+'\x20!important;\x20background-color:\x20'+_0x2243c4+_0x501cac(0x4f3)+(_0x369d17['gradient']?_0x369d17['gradient']:'none')+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20'+_0x12351e+'\x20!important;\x20border:\x201px\x20solid\x20#000000\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x20outline:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#corner-tools-toggle'+_0xfb45c0+',\x20#corner-tools-toggle'+_0xfb45c0+_0x501cac(0x17b)+_0xfb45c0+':active,\x20#corner-tools-toggle'+_0xfb45c0+':focus\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20position:\x20relative\x20!important;\x20z-index:\x202147483646\x20!important;\x20pointer-events:\x20auto\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20'+_0x26b843+_0x501cac(0x3cb)+_0x2243c4+_0x501cac(0x4f3)+(_0x369d17['gradient']?_0x369d17[_0x501cac(0x4ef)]:_0x501cac(0x25f))+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20'+_0x12351e+'\x20!important;\x20-webkit-text-fill-color:\x20'+_0x12351e+_0x501cac(0x360)+_0xfb45c0+'\x20*,\x20#corner-tools-toggle'+_0xfb45c0+_0x501cac(0x1a0)+_0xfb45c0+_0x501cac(0x6a3)+_0x12351e+'\x20!important;\x20-webkit-text-fill-color:\x20'+_0x12351e+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20fill:\x20currentColor\x20!important;\x20stroke:\x20currentColor\x20!important;\x20filter:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#navigation-toggle'+_0xfb45c0+'\x20*,\x20#navigation-toggle'+_0xfb45c0+_0x501cac(0x678)+_0xfb45c0+_0x501cac(0x6a3)+_0x12351e+_0x501cac(0x177)+_0x12351e+_0x501cac(0x594)+_0xfb45c0+'\x20svg,\x0a\x20\x20\x20\x20\x20\x20#corner-tools-toggle'+_0xfb45c0+_0x501cac(0x4b3)+_0x563622+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20--mp-ink:\x20#FFFFFF\x20!important;\x20--mp-orange:\x20'+_0x2243c4+'\x20!important;\x20--mp-gold:\x20'+_0x2243c4+_0x501cac(0x446)+_0x416377+'\x20!important;\x20--mp-gloss-orange:\x20'+_0x2243c4+_0x501cac(0x2c4)+_0x416377+_0x501cac(0x2fa)+_0x416377+_0x501cac(0x3cb)+_0x416377+_0x501cac(0x20d)+_0xfb45c0+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20transparent\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20transparent\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20padding:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#corner-tools'+_0xfb45c0+_0x501cac(0x668)+_0xfb45c0+_0x501cac(0x3a6)+_0xfb45c0+_0x501cac(0x435)+_0xfb45c0+',\x20#mailbox-button\x20*'+_0xfb45c0+',\x0a\x20\x20\x20\x20\x20\x20#random-room-button\x20*'+_0xfb45c0+_0x501cac(0x5d6)+_0xfb45c0+_0x501cac(0x441)+_0xfb45c0+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20border-color:\x20#000000\x20!important;\x20outline-color:\x20#000000\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#my-rooms-button'+_0xfb45c0+',\x20#my-rooms-button'+_0xfb45c0+':hover,\x20#my-rooms-button'+_0xfb45c0+':active,\x20#my-rooms-button'+_0xfb45c0+_0x501cac(0x61c)+_0xfb45c0+_0x501cac(0x6ee)+_0xfb45c0+_0x501cac(0x11c)+_0xfb45c0+_0x501cac(0x5ae)+_0xfb45c0+_0x501cac(0x638)+_0xfb45c0+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20'+_0x26b843+_0x501cac(0x3cb)+_0x2243c4+_0x501cac(0x4f3)+(_0x369d17['gradient']?_0x369d17[_0x501cac(0x4ef)]:_0x25c293['rhArL'])+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20border-color:\x20'+(_0x369d17['gradient']?_0x501cac(0x660):_0x2243c4)+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-image:\x20'+_0x575d07+'\x201\x20!important;\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#current-room-panel\x20.room-vote-button'+_0xfb45c0+',\x20.room-vote-button'+_0xfb45c0+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20'+_0x25cd01+_0x501cac(0x264)+_0x26a851+',\x20'+_0x26a851+':hover,\x20'+_0x26a851+_0x501cac(0x2e4)+_0x26a851+_0x501cac(0x4f7)+_0xfb45c0+_0x501cac(0x4a4)+_0x1aca88+',\x20'+_0x1aca88+_0x501cac(0x26e)+_0x1aca88+':active,\x20'+_0x1aca88+':focus,\x0a\x20\x20\x20\x20\x20\x20#current-room-panel\x20.room-vote-down'+_0xfb45c0+_0x501cac(0x307)+_0x14c162+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20#242424\x20!important;\x20background-color:\x20#242424\x20!important;\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20border:\x201px\x20solid\x20#000000\x20!important;\x20border-radius:\x2010px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20padding:\x207px\x2011px\x20!important;\x20font-size:\x200.96em\x20!important;\x20line-height:\x201.32\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20'+_0x14c162+'\x20*:not([data-mp-pastel-name]):not([data-mp-self-name=\x22true\x22])\x20{\x20color:\x20#E6E6E6\x20!important;\x20box-shadow:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20'+_0x3f08c6+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20display:\x20block\x20!important;\x20align-self:\x20flex-start\x20!important;\x20text-align:\x20left\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20font-size:\x200.74em\x20!important;\x20line-height:\x201.2\x20!important;\x20padding:\x200\x204px\x202px\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20margin:\x200\x200\x204px\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20/*\x20No\x20accent\x20line\x20under\x20(or\x20beside)\x20the\x20name\x20inside\x20chat\x20bubbles.\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x200\x20!important;\x20border-image:\x20none\x20!important;\x20outline:\x20none\x20!important;\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20Overhead\x20whisper\x20bubbles:\x20always\x20charcoal\x20outside,\x20deep\x20red\x20inside.\x20*/\x0a\x20\x20\x20\x20\x20\x20.mp-bubble.mp-message-stack.mp-whisper-stack'+_0xfb45c0+_0x501cac(0x48b)+_0xfb45c0+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20'+_0x48d18a+'\x20!important;\x20background-color:\x20'+_0x48d18a+_0x501cac(0x71d)+_0x9951da['text']+_0x501cac(0x50d)+_0xfb45c0+'\x20*:not([data-mp-pastel-name]):not([data-mp-self-name=\x22true\x22]),\x0a\x20\x20\x20\x20\x20\x20.mp-bubble.mp-message-stack:has(>\x20.mp-stacked-message.mp-whisper-message)'+_0xfb45c0+_0x501cac(0x517)+_0x9951da[_0x501cac(0x2f5)]+_0x501cac(0x25d)+_0x9951da[_0x501cac(0x332)]+_0x501cac(0x46d)+_0xfb45c0+_0x501cac(0x38e)+_0xfb45c0+_0x501cac(0x506)+_0xfb45c0+_0x501cac(0x725)+_0xfb45c0+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20position:\x20relative\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20.mp-bubble.mp-message-stack\x20>\x20.mp-stacked-message.mp-whisper-message\x20+\x20.mp-stacked-message.mp-whisper-message'+_0xfb45c0+'::before\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20content:\x20\x22\x22\x20!important;\x20position:\x20absolute\x20!important;\x20left:\x200\x20!important;\x20right:\x200\x20!important;\x20top:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20height:\x201px\x20!important;\x20background:\x20#ffffff40\x20!important;\x20pointer-events:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20Right\x20from\x20a\x20bubble\x27s\x20first\x20frame\x20(not\x20one\x20frame\x20later,\x20when\x20the\x20script\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20catches\x20up):\x20whisper\x20text\x20is\x20white,\x20and\x20back-to-back\x20whispers\x20already\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20form\x20one\x20red\x20block.\x20The\x20script\x20then\x20sets\x20the\x20same\x20values\x20inline.\x20*/\x0a\x20\x20\x20\x20\x20\x20.mp-bubble.mp-message-stack\x20>\x20.mp-stacked-message.mp-whisper-message.mp-whisper-message.mp-whisper-message'+_0xfb45c0+',\x0a\x20\x20\x20\x20\x20\x20.mp-bubble.mp-message-stack\x20>\x20.mp-stacked-message.mp-whisper-message.mp-whisper-message.mp-whisper-message'+_0xfb45c0+'\x20*:not([data-mp-pastel-name]):not([data-mp-self-name=\x22true\x22])\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20.mp-bubble.mp-message-stack\x20>\x20.mp-stacked-message.mp-whisper-message\x20+\x20.mp-stacked-message.mp-whisper-message.mp-whisper-message'+_0xfb45c0+_0x501cac(0x448)+_0xfb45c0+_0x501cac(0x2c9)+_0xfb45c0+_0x501cac(0x361)+_0xfb45c0+_0x501cac(0x70b)+_0x245192+'\x0a\x20\x20\x20\x20\x20\x20#phone-chat'+_0xfb45c0+',\x20#pad-lock-button'+_0xfb45c0+_0x501cac(0x686)+_0xfb45c0+_0x501cac(0x18c)+_0xfb45c0+',\x20#phone-pad-chat.mp-chat'+_0xfb45c0+_0x501cac(0x28a)+_0x3bf1e0+_0x501cac(0x177)+_0x3bf1e0+_0x501cac(0x3f3)+_0xfb45c0+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x201.5px\x20solid\x20#000000\x20!important;\x20outline:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20outline-offset:\x200\x20!important;\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#pad-lock-button.mp-room-locked'+_0xfb45c0+_0x501cac(0x449)+_0xfb45c0+',\x20#phone-pad-chat\x20>\x20div'+_0xfb45c0+_0x501cac(0x696)+_0xfb45c0+',\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log'+_0xfb45c0+',\x20#phone-pad-chat\x20.mp-chat-form'+_0xfb45c0+',\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-input-wrap'+_0xfb45c0+',\x20#phone-pad-chat\x20[class*=\x22chat\x22\x20i]:not(.mp-chat-emoji)'+_0xfb45c0+_0x501cac(0x4d6)+_0x2243c4+'\x20!important;\x20--mp-gold:\x20'+_0x2243c4+_0x501cac(0x10f)+_0x2243c4+_0x501cac(0x2fa)+_0x25cd01+'\x20!important;\x20background-color:\x20'+_0x25cd01+_0x501cac(0x6d5)+_0x3bf1e0+_0x501cac(0x582)+_0x2677ed+_0x501cac(0x24e)+_0xfb45c0+_0x501cac(0x4df)+_0x26b843+_0x501cac(0x3cb)+_0x2243c4+_0x501cac(0x4f3)+(_0x369d17['gradient']?_0x369d17[_0x501cac(0x4ef)]:'none')+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20'+_0x1d6b51+_0x501cac(0x48d)+_0xfb45c0+_0x501cac(0x3e5)+_0xfb45c0+_0x501cac(0x5a3)+_0xfb45c0+'\x20{\x20border:\x201px\x20solid\x20#000000\x20!important;\x20border-radius:\x2012px\x20!important;\x20overflow:\x20hidden\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log'+_0xfb45c0+_0x501cac(0x412)+_0xfb45c0+_0x501cac(0x3bb)+_0x2677ed+'\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-input-wrap'+_0xfb45c0+_0x501cac(0x611)+_0x2677ed+_0x501cac(0x395)+_0xfb45c0+'\x20*:not([data-mp-pastel-name]):not([data-mp-self-name=\x22true\x22])\x20{\x20color:\x20'+_0x5bfdbd+_0x501cac(0x3b2)+_0xfb45c0+'\x20*:not([data-mp-pastel-name]):not([data-mp-self-name=\x22true\x22])\x20{\x20color:\x20#E6E6E6\x20!important;\x20box-shadow:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20\x22Send\x22\x20and\x20the\x20other\x20pad\x20chat\x20buttons\x20on\x20the\x20accent\x20color:\x20white\x20text.\x20*/\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20button:not([data-mp-rate]):not(.mp-swatch-btn):not(.mp-emoji-toggle)'+_0xfb45c0+_0x501cac(0x67f)+_0xfb45c0+_0x501cac(0x3ef)+_0xfb45c0+_0x501cac(0x63e)+_0xfb45c0+_0x501cac(0x3f5)+_0xfb45c0+',\x20#phone-pad-chat#phone-pad-chat\x20[data-mp-pad-aux=\x22true\x22]'+_0xfb45c0+_0x501cac(0x53b)+_0x1d6b51+_0x501cac(0x177)+_0x1d6b51+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20fill:\x20currentColor;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20/*\x20\x22Say\x20something...\x22\x20*/\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20input::placeholder,\x20#phone-pad-chat\x20textarea::placeholder,\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20input::-webkit-input-placeholder,\x20#phone-pad-chat\x20textarea::-webkit-input-placeholder\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20'+_0x7257d4+_0x501cac(0x177)+_0x7257d4+_0x501cac(0x387)+(_0x5d49c6()?'\x0a\x20\x20\x20\x20\x20\x20/*\x20Glass:\x20\x22Say\x20something...\x22\x20is\x20the\x20same\x20gray\x20as\x20on\x20White\x20(charcoal\x20at\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x2070%),\x20with\x20no\x20glow.\x20*/\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20input::placeholder,\x20#phone-pad-chat\x20textarea::placeholder\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#242424\x20!important;\x20-webkit-text-fill-color:\x20#242424\x20!important;\x20opacity:\x200.7\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20input::-webkit-input-placeholder,\x20#phone-pad-chat\x20textarea::-webkit-input-placeholder\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#242424\x20!important;\x20-webkit-text-fill-color:\x20#242424\x20!important;\x20opacity:\x200.7\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}':'')+_0x501cac(0x58e)+_0x25c293['VAokC'](_0x1bfa74)+'\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log\x20[data-mp-self-name=\x22true\x22],\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log\x20[data-mp-self-name=\x22true\x22]\x20*\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20'+_0x5bfdbd+_0x501cac(0x16a)+_0x5bfdbd+_0x501cac(0x4d4)+_0xfb45c0+_0x501cac(0x33c)+_0xfb45c0+',\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log\x20[data-mp-w]'+_0xfb45c0+_0x501cac(0x33c)+_0xfb45c0+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20'+_0x12ac22['bg']+'\x20!important;\x20background-color:\x20'+_0x12ac22['bg']+_0x501cac(0x6d5)+_0x12ac22[_0x501cac(0x376)]+_0x501cac(0x177)+_0x12ac22['text']+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20'+_0x12ac22['border']+_0x501cac(0x1be)+(_0x12ac22[_0x501cac(0x2a2)]||_0x12ac22[_0x501cac(0x332)])+_0x501cac(0x68d)+_0xfb45c0+_0x501cac(0x228)+_0xfb45c0+'\x20*,\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log\x20[data-mp-w]'+_0xfb45c0+_0x501cac(0x228)+_0xfb45c0+'\x20*\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20'+_0x12ac22[_0x501cac(0x376)]+'\x20!important;\x20-webkit-text-fill-color:\x20'+_0x12ac22['text']+_0x501cac(0x260)+(_0x12ac22[_0x501cac(0x2a2)]||_0x12ac22[_0x501cac(0x332)])+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log\x20.mp-whisper[data-mp-self-whisper=\x22true\x22],\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log\x20.mp-whisper[data-mp-self-whisper=\x22true\x22]\x20*\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20'+_0x12ac22[_0x501cac(0x719)]+_0x501cac(0x16a)+_0x12ac22['self']+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20input:not([type=\x22color\x22])'+_0xfb45c0+',\x20#phone-pad-chat\x20textarea'+_0xfb45c0+',\x0a\x20\x20\x20\x20\x20\x20#phone-chat\x20input:not([type=\x22color\x22])'+_0xfb45c0+_0x501cac(0x69f)+_0xfb45c0+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20'+_0x20ec79+_0x501cac(0x3cb)+_0x20ec79+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20'+_0x7257d4+_0x501cac(0x177)+_0x7257d4+_0x501cac(0x26b)+_0x7257d4+_0x501cac(0x4a8)+_0xfb45c0+_0x501cac(0x3fb)+_0xfb45c0+'\x20{\x20border-color:\x20'+_0x2677ed+_0x501cac(0x5fc)+_0x248038+'):not(#'+_0x1aba45+_0x501cac(0x212)+_0x30ac0a+_0xfb45c0+',\x0a\x20\x20\x20\x20\x20\x20#phone-chat\x20button:not([data-mp-rate]):not(.mp-swatch-btn):not(#'+_0x248038+'):not(#'+_0x1aba45+_0x501cac(0x212)+_0x30ac0a+_0xfb45c0+_0x501cac(0x4df)+_0x26b843+_0x501cac(0x3cb)+_0x2243c4+_0x501cac(0x4f3)+(_0x369d17[_0x501cac(0x4ef)]?_0x369d17['gradient']:'none')+_0x501cac(0x6f8)+_0x248038+_0x501cac(0x4d5)+_0x1aba45+_0x501cac(0x212)+_0x30ac0a+_0xfb45c0+_0x501cac(0x60d)+_0xfb45c0+_0x501cac(0x32b)+_0x1e1a23+'\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat#phone-pad-chat\x20>\x20header\x20[data-mp-pad-aux=\x22true\x22]'+_0xfb45c0+_0x501cac(0x32b)+_0x3e7e77+_0x501cac(0x50f)+_0xfb45c0+_0x501cac(0x53c)+_0xfb45c0+_0x501cac(0x4a5)+_0xfb45c0+_0x501cac(0x473)+_0x2677ed+_0x501cac(0x1df)+_0x54d7b4[_0x501cac(0x3ee)](_0x2c12c0=>[_0x501cac(0x2e5)+_0x2c12c0+_0xfb45c0,_0x501cac(0x327)+_0x2c12c0+_0xfb45c0])[_0x501cac(0x6ae)](_0x501cac(0x24b))+_0x501cac(0x4df)+_0x12ac22['bg']+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20'+_0x12ac22['bg']+_0x501cac(0x541)+_0x12ac22['text']+_0x501cac(0x16a)+_0x12ac22[_0x501cac(0x376)]+_0x501cac(0x260)+_0x12ac22[_0x501cac(0x332)]+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20'+_0x12ac22['border']+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20'+_0x54d7b4[_0x501cac(0x3ee)](_0xe54cee=>[_0x501cac(0x2e5)+_0xe54cee+_0xfb45c0+'\x20*','#phone-chat\x20'+_0xe54cee+_0xfb45c0+'\x20*'])['join'](_0x25c293[_0x501cac(0x1fb)])+_0x501cac(0x28a)+_0x12ac22['text']+_0x501cac(0x177)+_0x12ac22[_0x501cac(0x376)]+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20text-shadow:\x20'+_0x12ac22['glow']+_0x501cac(0x1df)+(_0x5d49c6()?'\x0a\x20\x20\x20\x20\x20\x20/*\x20Glass:\x20words\x20in\x20the\x20whisper\x20bar\x20(\x22Whisper\x20to\x20…\x22)\x20get\x20the\x20black\x20glow.\x20*/\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20[data-mp-w]:not(.mp-chat-log\x20*):not(.mp-chat-log)'+_0xfb45c0+',\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20[data-mp-w]:not(.mp-chat-log\x20*):not(.mp-chat-log)'+_0xfb45c0+'\x20*:not([data-mp-pastel-name])\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20text-shadow:\x20'+_0x292417+_0x501cac(0x3ed):'')+'\x0a\x20\x20\x20\x20\x20\x20.mp-emoji-toggle,\x0a\x20\x20\x20\x20\x20\x20.mp-emoji-toggle:hover,\x0a\x20\x20\x20\x20\x20\x20.mp-emoji-toggle:focus,\x0a\x20\x20\x20\x20\x20\x20.mp-emoji-toggle:focus-visible,\x0a\x20\x20\x20\x20\x20\x20.mp-emoji-toggle:active,\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20button.mp-emoji-toggle,\x0a\x20\x20\x20\x20\x20\x20#phone-chat\x20button.mp-emoji-toggle,\x0a\x20\x20\x20\x20\x20\x20.mp-ui\x20.mp-chat-form\x20.mp-emoji-toggle,\x0a\x20\x20\x20\x20\x20\x20.mp-ui\x20.mp-chat-form\x20.mp-emoji-toggle:hover\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20transparent\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20'+_0x1a600c+'\x20{\x20background:\x20'+_0x416377+'\x20!important;\x20background-color:\x20'+_0x416377+'\x20!important;\x20border:\x201px\x20solid\x20'+_0x2677ed+'\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20.mp-emoji-search-input::placeholder,\x0a\x20\x20\x20\x20\x20\x20.mp-emoji-search-input::-webkit-input-placeholder\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20color:\x20'+_0x7257d4+_0x501cac(0x16a)+_0x7257d4+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20opacity:\x201\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20'+_0x2868f4+_0x501cac(0x6b9)+_0xfb45c0+_0x501cac(0x28d)+_0xfb45c0+_0x501cac(0x4df)+_0x4864e5+'\x20!important;\x20border-radius:\x206px\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#'+_0x370e64+_0x501cac(0x245)+_0x248038+_0x501cac(0x1bf)+_0x248038+_0x501cac(0x6c7)+_0x248038+_0x501cac(0x246)+_0x248038+_0x501cac(0x4fc)+_0x248038+_0x501cac(0x1eb)+_0x25cd01+_0x501cac(0x3cb)+_0x25cd01+_0x501cac(0x2f0)+_0x248038+_0x501cac(0x6c7)+_0x248038+_0x501cac(0x256)+_0x26b843+_0x501cac(0x3cb)+_0x2243c4+_0x501cac(0x439)+_0x248038+'\x20.mp-theme-emoji\x20{\x20font-size:\x2024px\x20!important;\x20line-height:\x201\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#'+_0x248038+_0x501cac(0x669)+_0xce46fb+_0x501cac(0x59a)+_0x416377+_0x501cac(0x3cb)+_0x416377+_0x501cac(0x522)+(_0x369d17[_0x501cac(0x4ef)]?_0x25c293['kRmBa']:_0x2243c4)+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-image:\x20'+_0x575d07+'\x201\x20!important;\x20border-radius:\x208px\x20!important;\x20pointer-events:\x20auto\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#'+_0x1aba45+',\x20#'+_0x1aba45+_0x501cac(0x268)+_0x25cd01+_0x501cac(0x30a)+_0xce46fb+_0x501cac(0x433)+_0xce46fb+_0x501cac(0x3be)+_0x244e70+',\x20#'+_0x3dd316+_0x501cac(0x60e)+_0x244e70+'[data-active=\x22true\x22],\x20#'+_0x3dd316+'[data-active=\x22true\x22]\x20{\x20border:\x202px\x20solid\x20#FFFFFF\x20!important;\x20outline:\x201px\x20solid\x20#6AA8E8\x20!important;\x20outline-offset:\x201px\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#'+_0x10b6e5+',\x20#'+_0x4a49d7+_0x501cac(0x64e)+_0x416377+_0x501cac(0x3cb)+_0x416377+_0x501cac(0x16d)+(_0x25c293[_0x501cac(0x65c)](_0x8cf5ef)?'\x0a\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Light/custom\x20surface\x20text\x20inversion.\x20Chat\x20message\x20bubbles\x20are\x20deliberately\x20excluded.\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20#bottom-nav'+_0xfb45c0+_0x501cac(0x315)+_0xfb45c0+'\x20button:not(#'+_0x248038+_0x501cac(0x4d5)+_0x1aba45+_0x501cac(0x2b1)+_0xfb45c0+'\x20.nav-button,\x20#bottom-nav'+_0xfb45c0+'\x20[role=\x22button\x22]:not(#'+_0x248038+_0x501cac(0x5a1)+_0xce46fb+',\x20#'+_0x1aba45+_0x501cac(0x1c6)+_0xfb45c0+_0x501cac(0x534)+_0xfb45c0+_0x501cac(0x3c5)+_0xfb45c0+_0x501cac(0x69f)+_0xfb45c0+_0x501cac(0x2d4)+_0x7257d4+'\x20!important;\x20-webkit-text-fill-color:\x20'+_0x7257d4+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20#bottom-nav'+_0xfb45c0+_0x501cac(0x1bf)+_0xce46fb+_0x501cac(0x423)+_0xfb45c0+',\x20#phone-chat\x20input'+_0xfb45c0+_0x501cac(0x3c5)+_0xfb45c0+_0x501cac(0x69f)+_0xfb45c0+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20#C9C7C0\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Bottom-right\x20utility\x20menu\x20labels\x20(Settings,\x20Lock\x20Pad,\x20etc.)\x20use\x20ink\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20on\x20light\x20surfaces;\x20leave\x20their\x20backgrounds\x20and\x20chat\x20bubbles\x20untouched.\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20#corner-tools\x20button,\x20#corner-tools\x20button\x20*,\x0a\x20\x20\x20\x20\x20\x20\x20\x20#corner-tools\x20[role=\x22button\x22],\x20#corner-tools\x20[role=\x22button\x22]\x20*,\x0a\x20\x20\x20\x20\x20\x20\x20\x20#corner-tools\x20a,\x20#corner-tools\x20a\x20*,\x20#corner-tools\x20label,\x20#corner-tools\x20label\x20*,\x0a\x20\x20\x20\x20\x20\x20\x20\x20#corner-tools\x20.menu-item,\x20#corner-tools\x20.menu-item\x20*\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20color:\x20'+_0x7257d4+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20-webkit-text-fill-color:\x20'+_0x7257d4+_0x501cac(0x6cc)+_0x7257d4+_0x501cac(0x1d7)+_0x7257d4+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20#corner-tools-toggle\x20{\x20outline:\x20none\x20!important;\x20outline-offset:\x200\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Selected\x20or\x20hovered\x20menu\x20buttons\x20sit\x20on\x20the\x20accent\x20color:\x20white\x20words.\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20'+['button.active',_0x501cac(0x355),_0x501cac(0x21b),'.is-active',_0x25c293[_0x501cac(0x365)],'[aria-pressed=\x22true\x22]',_0x25c293[_0x501cac(0x399)],_0x501cac(0x10c),'[data-mp-nav-selected=\x22true\x22]','button:not(#'+_0x248038+_0x501cac(0x4d5)+_0x1aba45+_0x501cac(0x23f),_0x501cac(0x63c),_0x501cac(0x28c)+_0x248038+_0x501cac(0x410)][_0x501cac(0x3ee)](_0x1e1057=>[_0x501cac(0x654)+_0xfb45c0+'\x20'+_0x1e1057,_0x501cac(0x654)+_0xfb45c0+'\x20'+_0x1e1057+'\x20*'])[_0x501cac(0x6ae)](_0x25c293[_0x501cac(0x5b4)])+'\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#FFFFFF\x20!important;\x20-webkit-text-fill-color:\x20#FFFFFF\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20':'')+_0x501cac(0x3f0)+_0xce46fb+'\x20{\x20scrollbar-width:\x20none\x20!important;\x20-ms-overflow-style:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20#bottom-nav::-webkit-scrollbar,\x20#'+_0xce46fb+_0x501cac(0x557)+_0x2243c4+'\x20'+_0x286292+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20.mp-chat-log::-webkit-scrollbar,\x20#phone-chat\x20.mp-chat-log::-webkit-scrollbar,\x0a\x20\x20\x20\x20\x20\x20#phone-pad-chat\x20[class*=\x22chat-log\x22\x20i]::-webkit-scrollbar,\x20#phone-chat\x20[class*=\x22chat-log\x22\x20i]::-webkit-scrollbar,\x0a\x20\x20\x20\x20\x20\x20.mp-ios-faces-grid::-webkit-scrollbar\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20display:\x20block\x20!important;\x20width:\x209px\x20!important;\x20height:\x209px\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background:\x20'+_0x286292+_0x501cac(0x2ee)+_0x286292+_0x501cac(0x259)+_0x2677ed+_0x501cac(0x30e)+_0x2243c4+'\x20!important;\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20border:\x202px\x20solid\x20'+_0x286292+_0x501cac(0x396)+_0x2243c4+'\x20!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20'+(_0x5d49c6()?'\x0a\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Glass\x20background:\x20frosted\x20blur\x20behind\x20the\x20outer\x20panels,\x20soft\x20light\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20outline\x20and\x20a\x20gentle\x20shadow.\x20Inner\x20parts\x20are\x20clear\x20(set\x20above).\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20#bottom-nav'+_0xfb45c0+_0x501cac(0x1bf)+_0xce46fb+_0x501cac(0x2d2)+_0xfb45c0+_0x501cac(0x207)+[_0x501cac(0x104),_0x501cac(0x3aa),_0x25c293[_0x501cac(0x5f3)],_0x501cac(0x728),'#mailbox-button',_0x501cac(0x42d),_0x25c293['trkLv'],'#settings-button']['map'](_0x33fe1a=>''+_0x33fe1a+_0xfb45c0)['join'](',\x20')+',\x0a\x20\x20\x20\x20\x20\x20\x20\x20'+_0x2f94b6[_0x501cac(0x6ae)](',\x20')+',\x20html\x20body\x20#mp-perf-launcher#mp-perf-launcher,\x20'+_0x5b2676+_0x501cac(0x2bc)+_0xfb45c0+'\x20{\x20border-color:\x20#000000\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Glass:\x20the\x20bottom-right\x20menu\x20buttons\x20(NEW,\x20Lock\x20pad,\x20Socials,\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Settings)\x20get\x20the\x20same\x20frosted\x20glass\x20as\x20the\x20other\x20buttons.\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20html\x20body\x20#corner-tools\x20#corner-tools-list\x20>\x20button\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20-webkit-backdrop-filter:\x20blur(16px)\x20saturate(115%)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20backdrop-filter:\x20blur(16px)\x20saturate(115%)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20#000000\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x208px\x2024px\x20rgba(0,\x200,\x200,\x200.14)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20/*\x20All\x20UI\x20text\x20on\x20Glass:\x20white\x20with\x20a\x20slight\x20black\x20glow.\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20'+[_0x501cac(0x654),'#'+_0xce46fb,_0x501cac(0x104),_0x25c293['SRspw'],'#currency-hud\x20button',_0x501cac(0x728),_0x501cac(0x29a),_0x501cac(0x42d),_0x25c293[_0x501cac(0x66b)],_0x25c293[_0x501cac(0x2ad)],_0x501cac(0x217),'#phone-pad-chat',..._0x2f94b6][_0x501cac(0x3ee)](_0x58d3ca=>[_0x501cac(0x5e3)+_0x58d3ca+_0xfb45c0,_0x501cac(0x5e3)+_0x58d3ca+_0xfb45c0+'\x20*:not([data-mp-pastel-name]):not([data-mp-w]):not([data-mp-w]\x20*)'])['join'](_0x501cac(0x207))+_0x501cac(0x472)+_0xfb45c0+'\x20.mp-chat-log\x20*:not([data-mp-pastel-name]):not([data-mp-w]):not([data-mp-w]\x20*)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20text-shadow:\x20'+_0x46d053+_0x501cac(0x291):'')+_0x501cac(0x3df)+_0xfb45c0+_0x501cac(0x379)+_0x4ceaad+'\x20!important;\x20-webkit-text-fill-color:\x20'+_0x4ceaad+_0x501cac(0x6dc);},_0x55d401=()=>{const _0x59ec98=_0x54b7d9,_0x2a2be7=_0x5a21b1(),_0xad4117=document['head']||document[_0x59ec98(0x451)];if(!_0xad4117)return;let _0x1f2742=document[_0x59ec98(0x4e1)](_0x1d0176);if(!_0x1f2742)_0x1f2742=document[_0x59ec98(0x1a4)](_0x25c293[_0x59ec98(0x277)]),_0x1f2742['id']=_0x1d0176,_0x1f2742['textContent']=_0x2a2be7,_0xad4117[_0x59ec98(0x343)](_0x1f2742);else _0x1f2742['textContent']!==_0x2a2be7&&(_0x1f2742[_0x59ec98(0x48c)]=_0x2a2be7);},_0x343311=(_0x292f94,_0x371047)=>{const _0x2b97b9=_0x54b7d9;if(_0x25c293[_0x2b97b9(0x1f9)](!_0x292f94,!_0x371047))return;const _0x45cc11=_0x371047[_0x2b97b9(0x661)]();if(!_0x45cc11[_0x2b97b9(0x459)]||!_0x45cc11[_0x2b97b9(0x2b3)])return;const _0x273fd5={'position':'fixed','left':Math['round'](_0x45cc11[_0x2b97b9(0x70d)])+'px','top':Math[_0x2b97b9(0x468)](_0x45cc11[_0x2b97b9(0x598)])+'px','width':Math[_0x2b97b9(0x105)](0x12,Math[_0x2b97b9(0x468)](_0x45cc11['width']))+'px','height':Math[_0x2b97b9(0x105)](0x12,Math[_0x2b97b9(0x468)](_0x45cc11[_0x2b97b9(0x2b3)]))+'px','opacity':'0','visibility':'visible','pointer-events':'none','z-index':_0x2b97b9(0x54d)};Object['entries'](_0x273fd5)[_0x2b97b9(0x36d)](([_0x24079c,_0x196f68])=>{const _0x24c24c=_0x2b97b9;_0x292f94['style'][_0x24c24c(0x4c8)](_0x24079c,_0x196f68,_0x24c24c(0x4ac));});},_0x559679=(_0x36c908,_0x4f84fe)=>{const _0x59317e=_0x54b7d9,_0x202539=_0x59317e(0x31e)[_0x59317e(0x430)]('|');let _0x48040a=0x0;while(!![]){switch(_0x202539[_0x48040a++]){case'0':_0x36c908[_0x59317e(0x593)]();continue;case'1':if(typeof _0x36c908[_0x59317e(0x6a7)]===_0x59317e(0x6bf))try{_0x36c908['showPicker']();return;}catch(_0x34a386){}continue;case'2':if(!_0x36c908)return;continue;case'3':void _0x36c908[_0x59317e(0x661)]();continue;case'4':_0x25c293[_0x59317e(0x587)](_0x343311,_0x36c908,_0x4f84fe);continue;}break;}},_0x36c3ef=_0x41d1ff=>{const _0x18f586=_0x54b7d9;if(_0x324afc[_0x18f586(0x714)](_0x41d1ff,'charcoal')&&_0x41d1ff!=='light'&&_0x41d1ff!=='glass')return;_0x446a20={..._0x446a20,'backgroundMode':_0x41d1ff},_0x324afc['rrAqV'](_0x3d79d8),_0x324afc[_0x18f586(0x358)](_0x9c7757,{'force':!![]});},_0x5921f8=_0x5b67f2=>{const _0x83bbd=_0x54b7d9;if(!/^#[0-9a-fA-F]{6}$/[_0x83bbd(0x2dc)](_0x5b67f2||''))return;_0x446a20={..._0x446a20,'backgroundMode':_0x83bbd(0x2fb),'backgroundHex':_0x5b67f2[_0x83bbd(0x452)]()},_0x25c293[_0x83bbd(0x302)](_0x3d79d8),_0x9c7757({'force':!![]});},_0x2f3b84=_0x4c72ef=>{const _0x7bfcfe=_0x54b7d9;if(!_0x1674ef[_0x4c72ef])return;_0x446a20={..._0x446a20,'mode':_0x7bfcfe(0x30b),'presetKey':_0x4c72ef},_0x3d79d8(),_0x9c7757({'force':!![]});},_0xe20d16='miplanet_theme_saved_colors_v1',_0x3f8ad1='mp-saved-custom-colors',_0x15400c=()=>{const _0x5a9bae=_0x54b7d9;try{const _0x1281ee=JSON['parse'](localStorage['getItem'](_0xe20d16)||'[]');return Array['isArray'](_0x1281ee)?_0x1281ee[_0x5a9bae(0x59f)](_0x432ab9=>/^#[0-9A-F]{6}$/[_0x5a9bae(0x2dc)](_0x432ab9))['slice'](0x0,0xc):[];}catch{return[];}},_0x345f02=_0x2c796b=>{const _0x3f369b=_0x54b7d9;if(!_0x2c796b)return;const _0x35e451=_0x15400c();if(_0x2c796b['dataset']['colors']===_0x35e451['join'](','))return;_0x2c796b[_0x3f369b(0x664)][_0x3f369b(0x272)]=_0x35e451[_0x3f369b(0x6ae)](','),_0x2c796b['replaceChildren'](..._0x35e451[_0x3f369b(0x44d)](_0x1f4e16=>{const _0x18ab2b=_0x3f369b,_0x57bb25=document['createElement']('option');return _0x57bb25[_0x18ab2b(0x5bd)]=_0x1f4e16[_0x18ab2b(0x35c)](),_0x57bb25;}));},_0x3f951d=_0x2d16d3=>{const _0x10060c=_0x54b7d9;if(!/^#[0-9a-fA-F]{6}$/[_0x10060c(0x2dc)](_0x2d16d3||''))return;const _0x442665=_0x2d16d3['toUpperCase'](),_0x4fb724=[_0x442665,..._0x15400c()['filter'](_0x4a430e=>_0x4a430e!==_0x442665)][_0x10060c(0x13a)](0x0,0xc);try{localStorage['setItem'](_0xe20d16,JSON[_0x10060c(0x544)](_0x4fb724));}catch{}_0x345f02(document[_0x10060c(0x4e1)](_0x3f8ad1));},_0x1e4a00=_0x5cd90f=>{const _0x18bf6d=_0x54b7d9;if(!/^#[0-9a-fA-F]{6}$/[_0x18bf6d(0x2dc)](_0x5cd90f||''))return;_0x446a20={..._0x446a20,'mode':'custom','customHex':_0x5cd90f[_0x18bf6d(0x452)]()},_0x25c293['PvVVV'](_0x3d79d8),_0x9c7757({'force':!![]});};window[_0x54b7d9(0x23b)]=_0x228388=>{const _0x5d44d9=_0x54b7d9;if(typeof _0x228388==='string'&&/^#[0-9a-fA-F]{6}$/[_0x5d44d9(0x2dc)](_0x228388['trim']()))_0x1e4a00(_0x228388[_0x5d44d9(0x1f0)]());else _0x1674ef[_0x228388]&&_0x2f3b84(_0x228388);};typeof GM_registerMenuCommand==='function'&&([[_0x54b7d9(0x2db),'Charcoal'],[_0x54b7d9(0x70c),_0x54b7d9(0x293)],[_0x54b7d9(0x38d),_0x54b7d9(0x188)]][_0x54b7d9(0x36d)](([_0x42bddb,_0x581500])=>{const _0x38e40d=_0x54b7d9;_0x324afc['IUCUB'](GM_registerMenuCommand,_0x38e40d(0x462)+_0x581500,()=>_0x36c3ef(_0x42bddb));}),Object[_0x54b7d9(0x721)](_0x1674ef)[_0x54b7d9(0x36d)](([_0x46ce9d,_0x25d8bc])=>{const _0x4838cc=_0x54b7d9;GM_registerMenuCommand('Theme\x20Color:\x20'+_0x25d8bc[_0x4838cc(0x585)],()=>_0x2f3b84(_0x46ce9d));}));const _0x5a49cc=_0x128dde=>{if(!_0x128dde||_0x47cbad(_0x128dde))return;_0x37a003(_0x128dde);},_0x5db444=(_0x5b6135,_0x162343)=>{const _0x38bc28=_0x54b7d9;if(!_0x5b6135||!_0x162343||!_0x270e00||_0x5089eb)return;const _0x1921e6=_0x5b6135[_0x38bc28(0x661)]();if(!_0x1921e6||_0x1921e6[_0x38bc28(0x459)]===0x0&&_0x1921e6[_0x38bc28(0x2b3)]===0x0)return;_0x323333(_0x162343,'display',_0x38bc28(0x42e)),_0x323333(_0x162343,_0x25c293[_0x38bc28(0x12e)],'visible'),_0x323333(_0x162343,_0x25c293['yFOig'],'1');if(_0x37e266===_0x38bc28(0x195)){_0x323333(_0x162343,'flex-direction',_0x38bc28(0x672)),_0x323333(_0x162343,_0x38bc28(0x65a),'nowrap'),_0x323333(_0x162343,_0x38bc28(0x3d7),'center'),_0x323333(_0x162343,_0x38bc28(0x54f),'calc(100vw\x20-\x2016px)'),_0x25c293[_0x38bc28(0x588)](_0x323333,_0x162343,_0x38bc28(0x3cd),_0x25c293['aSyFt']),_0x25c293[_0x38bc28(0x297)](_0x323333,_0x162343,'overflow-y',_0x25c293[_0x38bc28(0x31c)]);const _0x1f1850=_0x162343[_0x38bc28(0x661)](),_0x4b0bb7=Math[_0x38bc28(0x5e1)](_0x1f1850[_0x38bc28(0x459)]||0x104,window['innerWidth']-0x10),_0x19c47e=_0x1f1850['height']||0x22,_0x5edca3=Math['max'](0x8,Math[_0x38bc28(0x5e1)](_0x25c293['cOcbZ'](_0x25c293[_0x38bc28(0x3c2)](window['innerWidth'],_0x4b0bb7),0x8),_0x1921e6[_0x38bc28(0x70d)]+_0x25c293[_0x38bc28(0x135)](_0x1921e6[_0x38bc28(0x459)],0x2)-_0x25c293[_0x38bc28(0x50a)](_0x4b0bb7,0x2))),_0x1cfab8=Math[_0x38bc28(0x105)](0x8,_0x25c293[_0x38bc28(0x3c2)](_0x1921e6[_0x38bc28(0x598)]-_0x19c47e,0x8));_0x25c293['nqRWQ'](_0x323333,_0x162343,'top',Math['round'](_0x1cfab8)+'px'),_0x25c293['tbzHr'](_0x323333,_0x162343,'left',Math[_0x38bc28(0x468)](_0x5edca3)+'px');}else{_0x25c293[_0x38bc28(0x431)](_0x323333,_0x162343,'flex-direction',_0x38bc28(0x236)),_0x323333(_0x162343,_0x38bc28(0x65a),_0x38bc28(0x4da)),_0x5f1449(_0x162343,'max-width'),_0x323333(_0x162343,'overflow-x','visible'),_0x25c293['VCsXb'](_0x323333,_0x162343,'overflow-y','auto'),_0x323333(_0x162343,_0x25c293[_0x38bc28(0x679)],_0x25c293['oWchT']);const _0xa3e1=_0x162343[_0x38bc28(0x661)](),_0x1a15f8=_0xa3e1[_0x38bc28(0x459)]||0x22,_0x53bb84=Math['min'](_0xa3e1[_0x38bc28(0x2b3)]||0x104,window[_0x38bc28(0x64b)]-0x10),_0x2ef819=document['getElementById'](_0x38bc28(0x34a)),_0x420127=_0x2ef819?_0x2ef819[_0x38bc28(0x661)]():null,_0x557d54=_0x420127&&_0x420127['height']>0x0?_0x420127[_0x38bc28(0x195)]-_0x53bb84:_0x1921e6[_0x38bc28(0x598)]+_0x1921e6[_0x38bc28(0x2b3)]/0x2-_0x53bb84/0x2,_0xe29a92=Math[_0x38bc28(0x105)](0x8,Math[_0x38bc28(0x5e1)](window['innerHeight']-_0x53bb84-0x8,_0x557d54)),_0x41efda=_0x1921e6[_0x38bc28(0x67c)]+0x8,_0x546f8d=_0x1921e6['left']-_0x1a15f8-0x8,_0x29325c=_0x41efda+_0x1a15f8<=window[_0x38bc28(0x5c3)]-0x8?_0x41efda:Math[_0x38bc28(0x105)](0x8,_0x546f8d);_0x323333(_0x162343,_0x38bc28(0x598),Math[_0x38bc28(0x468)](_0xe29a92)+'px'),_0x323333(_0x162343,_0x38bc28(0x70d),Math[_0x38bc28(0x468)](_0x29325c)+'px');}_0x323333(_0x162343,_0x38bc28(0x195),_0x38bc28(0x604)),_0x323333(_0x162343,_0x38bc28(0x67c),'auto'),_0x323333(_0x162343,_0x38bc28(0x406),_0x38bc28(0x25f));},_0x23dcf1=_0x3d0cba=>{const _0x580c3c=_0x54b7d9,_0x1218c6={'nBVIw':_0x25c293[_0x580c3c(0x3f7)],'zkoJN':_0x580c3c(0x25f),'ykxPT':_0x580c3c(0x546),'IscMm':function(_0x5bf6e3,_0x2d73b1){return _0x5bf6e3===_0x2d73b1;}},_0x2ce9c1=_0x3d0cba||document[_0x580c3c(0x4e1)](_0x370e64),_0x2009c4=document[_0x580c3c(0x4e1)](_0xce46fb),_0x256363=_0x2ce9c1&&_0x2ce9c1[_0x580c3c(0x1dc)]('#'+_0x248038)||document[_0x580c3c(0x4e1)](_0x248038);if(_0x2ce9c1)_0x323333(_0x2ce9c1,_0x580c3c(0x504),_0x5089eb?_0x25c293['rhArL']:_0x580c3c(0x4dc));const _0x7d809d=Boolean(_0x270e00&&!_0x5089eb);if(_0x2009c4){if(_0x7d809d){const _0x3e977a=_0x25c293['jdLcV']['split']('|');let _0x5a4568=0x0;while(!![]){switch(_0x3e977a[_0x5a4568++]){case'0':_0x5db444(_0x256363,_0x2009c4);continue;case'1':_0x323333(_0x2009c4,'pointer-events','auto');continue;case'2':_0x323333(_0x2009c4,_0x25c293['ZlLgc'],_0x580c3c(0x354));continue;case'3':_0x323333(_0x2009c4,_0x580c3c(0x4af),'1');continue;case'4':_0x25c293['DHQoC'](_0x323333,_0x2009c4,_0x25c293['iGXfz'],'flex');continue;}break;}}else _0x323333(_0x2009c4,_0x580c3c(0x504),'none');}_0x256363&&_0x256363[_0x580c3c(0x5d9)]('aria-expanded')!==(_0x7d809d?_0x25c293[_0x580c3c(0x328)]:_0x580c3c(0x145))&&_0x256363['setAttribute'](_0x580c3c(0x192),_0x7d809d?'true':_0x580c3c(0x145));const _0x40f2d2=_0x2009c4||_0x2ce9c1;if(_0x40f2d2){_0x40f2d2[_0x580c3c(0x5e5)]('.mp-surface-choice')[_0x580c3c(0x36d)](_0x48a35f=>{const _0x509f8a=_0x580c3c,_0x238469=_0x48a35f['dataset']['surfaceMode']===(_0x446a20['backgroundMode']||_0x509f8a(0x2db));_0x48a35f[_0x509f8a(0x43b)]['outline']=_0x238469?_0x1218c6[_0x509f8a(0x34e)]:_0x1218c6[_0x509f8a(0x640)],_0x48a35f[_0x509f8a(0x43b)][_0x509f8a(0x172)]=_0x238469?_0x509f8a(0x440):'0',_0x48a35f[_0x509f8a(0x43b)][_0x509f8a(0x658)]=_0x238469?_0x509f8a(0x2f1):_0x509f8a(0x55d);}),_0x40f2d2['querySelectorAll']('.mp-swatch-btn')[_0x580c3c(0x36d)](_0x54991c=>{const _0x3288d8=_0x580c3c,_0x576edc=_0x54991c[_0x3288d8(0x664)]['accentKey'],_0x5759d7=_0x1674ef[_0x576edc];_0x5759d7&&(_0x323333(_0x54991c,_0x3288d8(0x41c),_0x5759d7['swatch']||_0x5759d7['accent']),_0x323333(_0x54991c,'background-color',_0x5759d7[_0x3288d8(0x490)]),_0x323333(_0x54991c,_0x1218c6['ykxPT'],_0x5759d7['swatch']?_0x5759d7[_0x3288d8(0x456)]:_0x1218c6['zkoJN']));const _0x5abc3d=_0x1218c6[_0x3288d8(0x3eb)](_0x446a20['mode'],_0x3288d8(0x30b))&&_0x1218c6['IscMm'](_0x576edc,_0x446a20[_0x3288d8(0x26f)])?'true':_0x3288d8(0x145);if(_0x54991c[_0x3288d8(0x664)][_0x3288d8(0x5d8)]!==_0x5abc3d)_0x54991c[_0x3288d8(0x664)][_0x3288d8(0x5d8)]=_0x5abc3d;});const _0x320a55=_0x40f2d2['querySelector']('#'+_0x10b6e5),_0x3877d2=_0x40f2d2['querySelector']('#'+_0x244e70);if(_0x320a55&&_0x3877d2){const _0x3e607c=_0x446a20[_0x580c3c(0x280)]==='custom';_0x3877d2[_0x580c3c(0x664)]['active']=_0x3e607c?_0x580c3c(0x6c4):_0x580c3c(0x145);if(_0x25c293[_0x580c3c(0x4f4)](_0x320a55[_0x580c3c(0x5bd)],_0x446a20[_0x580c3c(0x2b7)]))_0x320a55[_0x580c3c(0x5bd)]=_0x446a20['backgroundHex']||_0x580c3c(0x193);}const _0x3e58db=_0x40f2d2['querySelector']('#'+_0x4a49d7),_0x155d97=_0x40f2d2[_0x580c3c(0x1dc)]('#'+_0x3dd316);if(_0x3e58db&&_0x155d97){const _0x1b1747=_0x25c293['wFJoY'](_0x446a20['mode'],_0x580c3c(0x2fb))?_0x25c293[_0x580c3c(0x328)]:_0x25c293[_0x580c3c(0x12f)];_0x155d97['dataset'][_0x580c3c(0x5d8)]=_0x1b1747;if(_0x3e58db[_0x580c3c(0x5bd)]!==_0x446a20[_0x580c3c(0x573)])_0x3e58db[_0x580c3c(0x5bd)]=_0x446a20['customHex'];}}},_0xb27d63=_0x54b7d9(0x432);function _0x31d4f6(_0x25f948,_0x285df7=_0x54b7d9(0x3ba)){const _0x28c624=_0x54b7d9;if(!_0x25f948||document['getElementById'](_0x28c624(0x1a5)))return;if(window[_0x285df7])return;window[_0x285df7]=!![];const _0x431f23=document[_0x28c624(0x1a4)]('div');_0x431f23['id']='mp-author-credit-banner',_0x431f23[_0x28c624(0x48c)]=_0xb27d63,Object['assign'](_0x431f23[_0x28c624(0x43b)],{'all':_0x28c624(0x6e5),'display':_0x28c624(0x6a8),'position':'fixed','width':_0x28c624(0x1ad),'maxWidth':'calc(100vw\x20-\x2012px)','boxSizing':_0x25c293[_0x28c624(0x63b)],'whiteSpace':_0x28c624(0x4da),'margin':'0','padding':_0x25c293['YbDCI'],'color':_0x28c624(0x479),'background':_0x25c293[_0x28c624(0x286)],'border':_0x25c293['eQCwi'],'borderRadius':_0x25c293[_0x28c624(0x159)],'fontFamily':_0x28c624(0x1fa),'fontSize':_0x25c293['wocEo'],'fontWeight':_0x25c293[_0x28c624(0x317)],'textAlign':_0x25c293[_0x28c624(0x71c)],'opacity':'0','transform':_0x25c293[_0x28c624(0x6db)],'transition':_0x25c293[_0x28c624(0x50c)],'zIndex':_0x25c293['NbMpl'],'pointerEvents':_0x28c624(0x25f)}),(document['documentElement']||document['body'])['appendChild'](_0x431f23),requestAnimationFrame(()=>{const _0x50d894=_0x28c624,_0xc264da=_0x25f948[_0x50d894(0x661)](),_0x5a8c0d=_0x431f23[_0x50d894(0x661)](),_0x2c4d98=Math[_0x50d894(0x105)](0x6,Math[_0x50d894(0x5e1)](_0x25c293['qGpaK'](window[_0x50d894(0x5c3)],_0x5a8c0d[_0x50d894(0x459)])-0x6,_0xc264da[_0x50d894(0x70d)]+(_0xc264da['width']-_0x5a8c0d[_0x50d894(0x459)])/0x2));_0x431f23['style']['left']=_0x2c4d98+'px';const _0x2953ec=_0xc264da[_0x50d894(0x598)]-_0x5a8c0d['height']-0x3;_0x431f23[_0x50d894(0x43b)][_0x50d894(0x598)]=Math[_0x50d894(0x105)](0x6,_0x2953ec)+'px',_0x431f23[_0x50d894(0x43b)]['opacity']='1',_0x431f23['style'][_0x50d894(0x406)]=_0x50d894(0x458);}),setTimeout(()=>{const _0x43864b=_0x28c624;_0x431f23[_0x43864b(0x43b)]['opacity']='0',_0x431f23['style'][_0x43864b(0x406)]=_0x43864b(0x6ca),setTimeout(()=>_0x431f23[_0x43864b(0x56e)](),0x12c);},0x7d0);}const _0x4df205=_0x2930b4=>{const _0x23814b=_0x54b7d9,_0x444f9e=_0x270e00;_0x270e00=Boolean(_0x2930b4);_0x324afc[_0x23814b(0x554)](_0x270e00,!_0x444f9e)&&_0x31d4f6(document[_0x23814b(0x4e1)](_0xce46fb));const _0x5442a1=document['getElementById'](_0x23814b(0x34a)),_0x4f8139=document['getElementById'](_0x370e64),_0x5b2563=document[_0x23814b(0x4e1)](_0x248038);_0x5442a1&&_0x5b2563&&!_0x47cbad(_0x5442a1)&&!_0x47cbad(_0x5b2563)&&_0x5a49cc(_0x5442a1),_0x23dcf1(_0x4f8139),_0x55d401();},_0x49840f=()=>{const _0x1df94b=_0x54b7d9,_0x134561={'hFpTF':function(_0x108174,_0x2af88b){return _0x324afc['BMcju'](_0x108174,_0x2af88b);},'qGvOx':'button','GAHfz':_0x1df94b(0x4ac)},_0xecdca3=document['createElement']('div');_0xecdca3['id']=_0x370e64;const _0x168e17=document[_0x1df94b(0x1a4)]('button');_0x168e17['type']=_0x1df94b(0x370),_0x168e17['id']=_0x248038,_0x168e17[_0x1df94b(0x231)]=_0x1df94b(0x12a),_0x168e17[_0x1df94b(0x29f)](_0x1df94b(0x465),_0x324afc['ShUqz']),_0x168e17['setAttribute']('aria-expanded',_0x270e00?_0x1df94b(0x6c4):_0x1df94b(0x145));const _0x2d2a97=document[_0x1df94b(0x1a4)](_0x1df94b(0x253));_0x2d2a97['className']=_0x1df94b(0x111),_0x2d2a97['setAttribute'](_0x324afc['SpuXM'],_0x1df94b(0x6c4)),_0x2d2a97['textContent']='🎨',[_0x1df94b(0x4cb),'filter',_0x1df94b(0x60c),_0x1df94b(0x617)][_0x1df94b(0x36d)](_0x5e1fa1=>{const _0xc6e32b=_0x1df94b;_0x2d2a97['style']['setProperty'](_0x5e1fa1,_0xc6e32b(0x25f),_0x25c293['pfkco']);});const _0x439f49=document[_0x1df94b(0x1a4)](_0x1df94b(0x253));_0x439f49[_0x1df94b(0x1b0)]=_0x1df94b(0x301),_0x439f49[_0x1df94b(0x48c)]=_0x1df94b(0x12a),_0x168e17[_0x1df94b(0x343)](_0x2d2a97),_0x168e17[_0x1df94b(0x343)](_0x439f49);const _0x2a1da6=document[_0x1df94b(0x4e1)](_0xce46fb)||document[_0x1df94b(0x1a4)](_0x1df94b(0x2a0));_0x2a1da6['id']=_0xce46fb,_0x2a1da6[_0x1df94b(0x5df)](),_0x168e17['addEventListener'](_0x1df94b(0x5d7),_0x2ff0d8=>{const _0x115f2d=_0x1df94b;_0x2ff0d8[_0x115f2d(0x43e)](),_0x2ff0d8[_0x115f2d(0x3b4)]();},!![]),_0x168e17[_0x1df94b(0x3bd)](_0x1df94b(0x593),_0x1d453b=>{const _0x1af45b=_0x1df94b;_0x1d453b[_0x1af45b(0x4ca)](),_0x1d453b['stopPropagation'](),_0x1d453b[_0x1af45b(0x3b4)](),_0x134561[_0x1af45b(0x495)](_0x4df205,!_0x270e00);},!![]);const _0x593659=document[_0x1df94b(0x1a4)](_0x1df94b(0x370));_0x593659[_0x1df94b(0x32e)]=_0x1df94b(0x370),_0x593659['id']=_0x1aba45,_0x593659[_0x1df94b(0x231)]=_0x1df94b(0x3ce),_0x593659[_0x1df94b(0x29f)](_0x1df94b(0x465),_0x324afc['EbRlS']),_0x593659['textContent']='✕',_0x593659[_0x1df94b(0x3bd)]('pointerdown',_0x5263a0=>_0x5263a0['stopPropagation'](),!![]),_0x593659['addEventListener']('click',_0x29f23d=>{const _0x385833=_0x1df94b;_0x29f23d['preventDefault'](),_0x29f23d[_0x385833(0x43e)](),_0x29f23d[_0x385833(0x3b4)](),_0x4df205(![]);},!![]),_0x2a1da6['appendChild'](_0x593659),[{'key':_0x1df94b(0x2db),'label':'Charcoal','color':_0x1df94b(0x652)},{'key':'light','label':_0x324afc[_0x1df94b(0x2d1)],'color':_0x1df94b(0x193)},{'key':_0x324afc[_0x1df94b(0x600)],'label':'Glass','color':_0x1df94b(0x5a2)}]['forEach'](_0x2b6193=>{const _0x40fdb4=_0x1df94b,_0xa9cb4=document['createElement'](_0x134561[_0x40fdb4(0x6ba)]);_0xa9cb4[_0x40fdb4(0x32e)]=_0x40fdb4(0x370),_0xa9cb4[_0x40fdb4(0x1b0)]='mp-swatch-btn\x20mp-surface-choice',_0xa9cb4[_0x40fdb4(0x664)][_0x40fdb4(0x414)]=_0x2b6193[_0x40fdb4(0x261)],_0xa9cb4['title']=_0x2b6193['label'],_0xa9cb4[_0x40fdb4(0x29f)](_0x40fdb4(0x465),'Set\x20background\x20to\x20'+_0x2b6193[_0x40fdb4(0x585)]),_0xa9cb4['style']['setProperty'](_0x40fdb4(0x41c),_0x2b6193[_0x40fdb4(0x352)],'important'),_0xa9cb4[_0x40fdb4(0x43b)]['setProperty'](_0x40fdb4(0x1a2),_0x2b6193['color'],_0x134561[_0x40fdb4(0x71b)]),_0xa9cb4['addEventListener'](_0x40fdb4(0x5d7),_0x50ee0f=>_0x50ee0f[_0x40fdb4(0x43e)](),!![]),_0xa9cb4[_0x40fdb4(0x3bd)]('click',_0x579de6=>{const _0x29e6ce=_0x40fdb4;_0x579de6[_0x29e6ce(0x4ca)](),_0x579de6[_0x29e6ce(0x43e)](),_0x579de6[_0x29e6ce(0x3b4)](),_0x36c3ef(_0x2b6193['key']);},!![]),_0x2a1da6[_0x40fdb4(0x343)](_0xa9cb4);});const _0x2cb099=document[_0x1df94b(0x1a4)](_0x324afc['LcVjv']);_0x2cb099[_0x1df94b(0x1b0)]=_0x1df94b(0x505),_0x2cb099[_0x1df94b(0x43b)][_0x1df94b(0x13b)]=_0x324afc['QqRlc'],_0x2a1da6[_0x1df94b(0x343)](_0x2cb099),Object[_0x1df94b(0x721)](_0x1674ef)[_0x1df94b(0x36d)](([_0x5dc98a,_0x4361ce])=>{const _0x6b7316=_0x1df94b,_0x85b3bb=document[_0x6b7316(0x1a4)]('button');_0x85b3bb[_0x6b7316(0x32e)]='button',_0x85b3bb['className']='mp-swatch-btn',_0x85b3bb[_0x6b7316(0x664)][_0x6b7316(0x711)]=_0x5dc98a,_0x85b3bb[_0x6b7316(0x231)]=_0x4361ce['label'],_0x85b3bb[_0x6b7316(0x29f)](_0x6b7316(0x465),_0x6b7316(0x38b)+_0x4361ce[_0x6b7316(0x585)]),_0x85b3bb['style']['setProperty']('background',_0x4361ce[_0x6b7316(0x456)]||_0x4361ce[_0x6b7316(0x490)],'important'),_0x85b3bb['style'][_0x6b7316(0x4c8)](_0x6b7316(0x1a2),_0x4361ce['accent'],_0x6b7316(0x4ac)),_0x85b3bb['style'][_0x6b7316(0x4c8)]('background-image',_0x4361ce[_0x6b7316(0x456)]?_0x4361ce[_0x6b7316(0x456)]:_0x6b7316(0x25f),_0x25c293[_0x6b7316(0x322)]),_0x85b3bb[_0x6b7316(0x3bd)](_0x6b7316(0x5d7),_0x2f10c0=>_0x2f10c0[_0x6b7316(0x43e)](),!![]),_0x85b3bb['addEventListener'](_0x6b7316(0x593),_0x4f6b70=>{const _0x1e8418=_0x6b7316;_0x4f6b70[_0x1e8418(0x4ca)](),_0x4f6b70[_0x1e8418(0x43e)](),_0x4f6b70['stopImmediatePropagation'](),_0x2f3b84(_0x5dc98a);},!![]),_0x2a1da6[_0x6b7316(0x343)](_0x85b3bb);});const _0x569a65=document[_0x1df94b(0x1a4)](_0x1df94b(0x6ec));_0x569a65[_0x1df94b(0x32e)]=_0x1df94b(0x352),_0x569a65['id']=_0x4a49d7,_0x569a65[_0x1df94b(0x231)]=_0x1df94b(0x274),_0x569a65[_0x1df94b(0x29f)]('aria-label',_0x1df94b(0x532)),_0x569a65[_0x1df94b(0x5bd)]=_0x446a20[_0x1df94b(0x573)],_0x569a65[_0x1df94b(0x1b0)]=_0x1df94b(0x486);const _0x3db040=_0x15b4df=>{const _0x1ae04c=_0x1df94b;_0x15b4df[_0x1ae04c(0x43e)](),_0x15b4df['stopImmediatePropagation'](),_0x1e4a00(_0x15b4df[_0x1ae04c(0x622)][_0x1ae04c(0x5bd)]);if(_0x15b4df['type']==='change')_0x3f951d(_0x15b4df['target'][_0x1ae04c(0x5bd)]);};_0x569a65['addEventListener'](_0x1df94b(0x6ec),_0x3db040,!![]),_0x569a65['addEventListener']('change',_0x3db040,!![]),_0x569a65[_0x1df94b(0x3bd)]('click',_0x17d50f=>_0x17d50f['stopPropagation'](),!![]);const _0x5ee4dc=document[_0x1df94b(0x4e1)](_0x3f8ad1)||document[_0x1df94b(0x1a4)](_0x324afc[_0x1df94b(0x237)]);_0x5ee4dc['id']=_0x3f8ad1,_0x345f02(_0x5ee4dc),_0x569a65['setAttribute'](_0x1df94b(0x326),_0x3f8ad1);const _0x560462=document[_0x1df94b(0x1a4)](_0x324afc['hoUse']);_0x560462['type']=_0x1df94b(0x370),_0x560462['id']=_0x3dd316,_0x560462['title']=_0x1df94b(0x5e7),_0x560462[_0x1df94b(0x29f)](_0x324afc['gnBZG'],_0x1df94b(0x545)),_0x560462[_0x1df94b(0x3bd)](_0x1df94b(0x5d7),_0xb69b85=>{_0x343311(_0x569a65,_0x560462),_0xb69b85['stopPropagation']();},!![]),_0x560462[_0x1df94b(0x3bd)]('click',_0x44f850=>{const _0x4294dc=_0x1df94b;_0x44f850[_0x4294dc(0x4ca)](),_0x44f850['stopPropagation'](),_0x44f850[_0x4294dc(0x3b4)](),_0x559679(_0x569a65,_0x560462);},!![]),_0x2a1da6[_0x1df94b(0x343)](_0x560462),_0x2a1da6['appendChild'](_0x569a65),_0x2a1da6[_0x1df94b(0x343)](_0x5ee4dc),_0xecdca3['appendChild'](_0x168e17);if(document[_0x1df94b(0x385)]&&_0x2a1da6[_0x1df94b(0x3a9)]!==document['body'])document[_0x1df94b(0x385)]['appendChild'](_0x2a1da6);else!document[_0x1df94b(0x385)]&&_0x2a1da6[_0x1df94b(0x3a9)]!==_0xecdca3&&_0xecdca3[_0x1df94b(0x343)](_0x2a1da6);return _0x23dcf1(_0xecdca3),_0xecdca3;},_0x2f5f74=(_0x1d485f={})=>{const _0x3d5cfe=_0x54b7d9,_0x47c7e9=document[_0x3d5cfe(0x4e1)]('bottom-nav'),_0x566b19=document[_0x3d5cfe(0x4e1)](_0x370e64),_0xc2eae6=document['getElementById'](_0xce46fb);if(!_0x47c7e9||_0x47cbad(_0x47c7e9)){if(_0x566b19)_0x566b19[_0x3d5cfe(0x56e)]();if(_0xc2eae6&&!_0x270e00)_0xc2eae6[_0x3d5cfe(0x56e)]();return;}const _0x521adb=_0x566b19||_0x25c293[_0x3d5cfe(0x4ee)](_0x49840f);if(_0x25c293[_0x3d5cfe(0x67e)](_0x521adb[_0x3d5cfe(0x3a9)],_0x47c7e9))_0x47c7e9[_0x3d5cfe(0x343)](_0x521adb);_0x3c0815(),_0x5357f3(_0x47c7e9,_0x1d485f);const _0x182a84=document['getElementById'](_0xce46fb);_0x182a84&&document['body']&&_0x182a84[_0x3d5cfe(0x3a9)]!==document['body']&&document[_0x3d5cfe(0x385)][_0x3d5cfe(0x343)](_0x182a84);const _0x309a21=_0x521adb[_0x3d5cfe(0x1dc)]('#'+_0x248038);_0x5a49cc(_0x47c7e9),_0x5cc7c4(_0x47c7e9),_0x4f00a8(_0x47c7e9),_0x23dcf1(_0x521adb);},_0x577d37=()=>{const _0x119b30=_0x54b7d9,_0x1fd561={'tkAtn':function(_0x29515e,_0x5cb677){return _0x29515e instanceof _0x5cb677;},'oYTGX':function(_0x2c3b6a,_0x56625d,_0x430ba2,_0x73b6f2){return _0x2c3b6a(_0x56625d,_0x430ba2,_0x73b6f2);},'VqKlk':'none'},_0x41c8ea=Array[_0x119b30(0x3e0)](document['querySelectorAll'](_0x25c293[_0x119b30(0x321)]))[_0x119b30(0x59f)](_0x412edc=>_0x412edc instanceof HTMLElement&&!_0x412edc['closest'](_0x119b30(0x21f))&&!_0x412edc['closest']('[id*=\x22follow\x22\x20i],\x20[class*=\x22follow\x22\x20i],\x20[id*=\x22player-preview\x22\x20i],\x20[class*=\x22player-preview\x22\x20i],\x20[id*=\x22profile-preview\x22\x20i],\x20[class*=\x22profile-preview\x22\x20i]'));if(!_0x41c8ea['length'])return;const _0x3eaf74=_0x4eba9d=>{const _0x4fb5a7=_0x119b30;if(!_0x4eba9d)return _0x4eba9d;return _0x4eba9d['replace'](/\bunlcok\b/gi,_0x11079d=>_0x11079d[0x0]===_0x11079d[0x0]['toUpperCase']()?'Unlock':_0x4fb5a7(0x6b6))['replace'](/\bunlokc\b/gi,_0x53b90b=>_0x53b90b[0x0]===_0x53b90b[0x0][_0x4fb5a7(0x452)]()?_0x4fb5a7(0x59c):_0x4fb5a7(0x6b6))[_0x4fb5a7(0x19a)](/\bunlocak\b/gi,_0x55becd=>_0x55becd[0x0]===_0x55becd[0x0][_0x4fb5a7(0x452)]()?_0x4fb5a7(0x59c):_0x4fb5a7(0x6b6))[_0x4fb5a7(0x19a)](/\blocak\b/gi,_0x17c19b=>_0x17c19b[0x0]===_0x17c19b[0x0][_0x4fb5a7(0x452)]()?_0x4fb5a7(0x313):_0x4fb5a7(0x337))['replace'](/\bloack\b/gi,_0x32e2a4=>_0x32e2a4[0x0]===_0x32e2a4[0x0]['toUpperCase']()?'Lock':'lock')[_0x4fb5a7(0x19a)](/\blokc\b/gi,_0x4fbfa6=>_0x4fbfa6[0x0]===_0x4fbfa6[0x0][_0x4fb5a7(0x452)]()?_0x4fb5a7(0x313):_0x4fb5a7(0x337));};_0x41c8ea['forEach'](_0x2a5c0d=>{const _0x528a85=_0x119b30,_0x67b60=document[_0x528a85(0x15a)](_0x2a5c0d,NodeFilter[_0x528a85(0x3f4)]);let _0x2668a9;while(_0x2668a9=_0x67b60['nextNode']()){const _0x31094d=_0x3eaf74(_0x2668a9[_0x528a85(0x48c)]||'');if(_0x25c293['YPfuA'](_0x31094d,_0x2668a9['textContent']))_0x2668a9[_0x528a85(0x48c)]=_0x31094d;}[_0x25c293['elnQw'],_0x528a85(0x231)][_0x528a85(0x36d)](_0x4ae64d=>{const _0xfe7a5c=_0x528a85,_0x1e383e=_0x2a5c0d[_0xfe7a5c(0x5d9)](_0x4ae64d);if(_0x1e383e){const _0x51f555=_0x3eaf74(_0x1e383e);if(_0x51f555!==_0x1e383e)_0x2a5c0d[_0xfe7a5c(0x29f)](_0x4ae64d,_0x51f555);}});const _0x44c9c3=_0x25c293['AqXXM'](_0x773a4);_0x323333(_0x2a5c0d,_0x528a85(0x352),_0x44c9c3),_0x323333(_0x2a5c0d,'-webkit-text-fill-color',_0x44c9c3),_0x2a5c0d['querySelectorAll']('*')[_0x528a85(0x36d)](_0x371267=>{const _0x3c3610=_0x528a85;if(!_0x1fd561['tkAtn'](_0x371267,HTMLElement))return;_0x323333(_0x371267,_0x3c3610(0x352),_0x44c9c3),_0x323333(_0x371267,'-webkit-text-fill-color',_0x44c9c3),_0x1fd561['oYTGX'](_0x323333,_0x371267,_0x3c3610(0x546),_0x1fd561[_0x3c3610(0x53a)]);});const _0x1bb122=((_0x2a5c0d[_0x528a85(0x48c)]||'')+'\x20'+(_0x2a5c0d['getAttribute'](_0x25c293['elnQw'])||'')+'\x20'+(_0x2a5c0d[_0x528a85(0x5d9)]('title')||'')+'\x20'+(_0x2a5c0d['className']||''))['toLowerCase'](),_0x403f8c=Array[_0x528a85(0x3e0)](_0x2a5c0d['querySelectorAll'](_0x528a85(0x407)))[_0x528a85(0x15b)](_0x1e80ab=>/(?:^|\/)pad-lock\.svg(?:[?#]|$)/i[_0x528a85(0x2dc)](_0x1e80ab['getAttribute'](_0x528a85(0x22a))||'')),_0x21864e=Array[_0x528a85(0x3e0)](_0x2a5c0d[_0x528a85(0x5e5)](_0x528a85(0x407)))[_0x528a85(0x15b)](_0x3a93df=>/(?:^|\/)pad-unlock\.svg(?:[?#]|$)/i[_0x528a85(0x2dc)](_0x3a93df[_0x528a85(0x5d9)](_0x528a85(0x22a))||'')),_0x5511d4=_0x25c293[_0x528a85(0x1f9)](_0x403f8c,_0x21864e),_0x1708d2=_0x5511d4?_0x403f8c:_0x25c293[_0x528a85(0x2b5)](_0x2a5c0d[_0x528a85(0x664)]['locked'],'true')||_0x2a5c0d[_0x528a85(0x5d9)]('aria-pressed')===_0x528a85(0x6c4)||_0x2a5c0d['classList']['contains'](_0x528a85(0x6fe))||_0x2a5c0d[_0x528a85(0x15c)]['contains']('is-locked')||Boolean(document['body']&&(document['body'][_0x528a85(0x664)][_0x528a85(0x283)]===_0x528a85(0x6c4)||document['body'][_0x528a85(0x15c)]['contains'](_0x25c293[_0x528a85(0x434)])))||/\broom\s+is\s+locked\b|\blocked\b/['test'](_0x1bb122['replace'](/\bunlocked\b/g,''));_0x2a5c0d[_0x528a85(0x15c)][_0x528a85(0x382)](_0x528a85(0x213))!==Boolean(_0x1708d2)&&_0x2a5c0d[_0x528a85(0x15c)][_0x528a85(0x627)](_0x528a85(0x213),Boolean(_0x1708d2)),_0x323333(_0x2a5c0d,_0x528a85(0x658),_0x1708d2?_0x528a85(0x17a):'1.5px\x20solid\x20#000000'),_0x323333(_0x2a5c0d,_0x528a85(0x6f5),_0x1708d2?_0x528a85(0x17a):_0x528a85(0x25f)),_0x323333(_0x2a5c0d,_0x25c293[_0x528a85(0x453)],'0'),_0x323333(_0x2a5c0d,_0x528a85(0x60c),_0x1708d2?_0x25c293['VWhFw']:'none'),_0x323333(_0x2a5c0d,_0x528a85(0x308),_0x1708d2?_0x528a85(0x5f7):_0x528a85(0x25f));});},_0x43d80f=()=>{const _0x97cdad=_0x54b7d9;document[_0x97cdad(0x5e5)](_0x25c293['CAFLs'])[_0x97cdad(0x36d)](_0x41efe1=>{const _0x2f473e=_0x97cdad;if(!(_0x41efe1 instanceof HTMLElement)||_0x25c293[_0x2f473e(0x597)](_0x47cbad,_0x41efe1))return;_0x323333(_0x41efe1,_0x25c293[_0x2f473e(0x189)],'#F07818'),_0x323333(_0x41efe1,'background-color',_0x25c293['hhQRE']),_0x323333(_0x41efe1,_0x2f473e(0x546),_0x25c293[_0x2f473e(0x128)]);});},_0xb58acd={'😀':_0x54b7d9(0x60f),'😃':'grinning\x20face\x20big\x20eyes\x20smile\x20happy','😄':_0x54b7d9(0x3fc),'😁':_0x54b7d9(0x408),'😆':_0x54b7d9(0x610),'😅':_0x324afc['HJuRM'],'🤣':_0x54b7d9(0x639),'😂':_0x54b7d9(0x4b9),'🙂':_0x54b7d9(0x68f),'🙃':_0x54b7d9(0x3f1),'😉':_0x54b7d9(0x705),'😊':_0x324afc[_0x54b7d9(0x251)],'😇':_0x54b7d9(0x65d),'🥰':_0x54b7d9(0x5b0),'😍':'smiling\x20face\x20with\x20heart\x20eyes\x20love\x20crush','🤩':'star\x20struck\x20excited\x20eyes','😘':'face\x20blowing\x20a\x20kiss\x20love\x20kiss','😗':'kissing\x20face\x20kiss','☺️':'smiling\x20face\x20warm\x20blush','😚':_0x54b7d9(0x238),'😙':_0x54b7d9(0x27e),'🥲':_0x54b7d9(0x357),'😋':_0x54b7d9(0x58f),'😛':_0x324afc[_0x54b7d9(0x1c4)],'😜':_0x54b7d9(0x56f),'🤪':'zany\x20face\x20goofy\x20wild\x20crazy','😝':_0x324afc['Atioq'],'🤑':_0x324afc[_0x54b7d9(0x1ff)],'🤗':'smiling\x20face\x20with\x20open\x20hands\x20hug','🤭':_0x54b7d9(0x4d8),'🫢':'face\x20with\x20open\x20eyes\x20and\x20hand\x20over\x20mouth\x20gasp','🫣':_0x324afc['GksCW'],'🤫':_0x54b7d9(0x5a8),'🤔':'thinking\x20face\x20hmm\x20think','🫡':_0x54b7d9(0x241),'🤐':'zipper\x20mouth\x20face\x20quiet\x20secret','🤨':_0x324afc[_0x54b7d9(0x695)],'😐':_0x54b7d9(0x318),'😑':_0x54b7d9(0x5d3),'😶':'face\x20without\x20mouth\x20silent\x20mute','🫥':_0x54b7d9(0x2b2),'😏':'smirking\x20face\x20smirk\x20smug','😒':_0x54b7d9(0x45d),'🙄':_0x324afc['abStJ'],'😬':'grimacing\x20face\x20awkward\x20yikes\x20cringe','😮‍💨':'face\x20exhaling\x20sigh\x20relief','🤥':_0x324afc[_0x54b7d9(0x1f4)],'😌':_0x54b7d9(0x6a5),'😔':'pensive\x20face\x20sad\x20down','😪':_0x54b7d9(0x687),'🤤':_0x54b7d9(0x383),'😴':_0x54b7d9(0x62a),'😷':_0x54b7d9(0x4ad),'🤒':_0x54b7d9(0x629),'🤕':_0x324afc[_0x54b7d9(0x3e9)],'🤢':_0x324afc[_0x54b7d9(0x5ec)],'🤮':_0x54b7d9(0x5c5),'🤧':_0x54b7d9(0x15d),'🥵':'hot\x20face\x20sweating\x20heat','🥶':_0x54b7d9(0x49c),'🥴':'woozy\x20face\x20dizzy\x20drunk','😵':_0x324afc[_0x54b7d9(0x11d)],'😵‍💫':_0x324afc[_0x54b7d9(0x67a)],'🤯':_0x54b7d9(0x614),'🤠':_0x54b7d9(0x6b5),'🥳':_0x324afc['sqRmu'],'🥸':_0x54b7d9(0x21c),'😎':_0x54b7d9(0x3d8),'🤓':_0x54b7d9(0x576),'🧐':_0x54b7d9(0x4b8),'😕':'confused\x20face\x20puzzled','🫤':_0x54b7d9(0x374),'😟':_0x54b7d9(0x3a8),'🙁':'slightly\x20frowning\x20face\x20sad','☹️':_0x54b7d9(0x11b),'😮':_0x54b7d9(0x33b),'😯':_0x54b7d9(0x5b8),'😲':_0x54b7d9(0x5c7),'😳':_0x54b7d9(0x2f7),'🥺':_0x54b7d9(0x16f),'🥹':_0x54b7d9(0x1ae),'😦':'frowning\x20face\x20with\x20open\x20mouth','😧':'anguished\x20face\x20distressed','😨':'fearful\x20face\x20scared\x20fear','😰':_0x324afc[_0x54b7d9(0x677)],'😥':_0x54b7d9(0x17d),'😢':_0x324afc[_0x54b7d9(0x24d)],'😭':'loudly\x20crying\x20face\x20sobbing\x20bawling\x20sad','😱':_0x324afc[_0x54b7d9(0x1c8)],'😖':'confounded\x20face\x20frustrated','😣':'persevering\x20face\x20struggling','😞':_0x54b7d9(0x30c),'😓':_0x54b7d9(0x3db),'😩':_0x324afc['JBjbQ'],'😫':'tired\x20face\x20exhausted','🥱':'yawning\x20face\x20sleepy\x20bored','😤':_0x324afc[_0x54b7d9(0x4ff)],'😡':'enraged\x20face\x20angry\x20mad\x20red','😠':'angry\x20face\x20mad','🤬':_0x54b7d9(0x162),'😈':_0x54b7d9(0x5ac),'👿':_0x324afc[_0x54b7d9(0x2e3)],'💀':_0x54b7d9(0x198),'☠️':_0x324afc['YxzSQ'],'💩':_0x54b7d9(0x255),'🤡':_0x54b7d9(0x57b),'👹':'ogre\x20monster\x20mask\x20red','👺':'goblin\x20monster\x20mask\x20tengu','👻':'ghost\x20spooky\x20halloween\x20boo','👽':'alien\x20ufo\x20extraterrestrial\x20space','👾':'alien\x20monster\x20space\x20invader\x20arcade\x20game','🤖':'robot\x20face\x20bot\x20machine','❤️':_0x324afc['gcVAK'],'🧡':_0x324afc[_0x54b7d9(0x183)],'💛':_0x54b7d9(0x151),'💚':_0x54b7d9(0x252),'💙':_0x324afc[_0x54b7d9(0x442)],'💜':_0x54b7d9(0x103),'🖤':_0x54b7d9(0x35e),'🤍':'white\x20heart\x20love','🤎':_0x54b7d9(0x269),'💔':_0x54b7d9(0x40b),'❤️‍🔥':_0x54b7d9(0x3c9),'💕':_0x324afc[_0x54b7d9(0x5d4)],'💖':_0x54b7d9(0x60a),'💗':_0x54b7d9(0x190),'💘':_0x324afc[_0x54b7d9(0x3a3)],'👍':_0x54b7d9(0x4d3),'👎':_0x54b7d9(0x153),'👏':_0x54b7d9(0x4e0),'🙌':_0x54b7d9(0x581),'🙏':_0x54b7d9(0x6fb),'🤝':_0x324afc[_0x54b7d9(0x169)],'✌️':_0x324afc[_0x54b7d9(0x4f9)],'🤞':_0x54b7d9(0x235),'🤟':_0x54b7d9(0x1c3),'🤘':_0x324afc['dgAOm'],'👌':'ok\x20hand\x20okay\x20nice','🤌':_0x54b7d9(0x457),'👈':_0x54b7d9(0x624),'👉':'backhand\x20index\x20pointing\x20right','👆':_0x54b7d9(0x416),'👇':_0x54b7d9(0x46b),'☝️':_0x324afc['RTgUk'],'✋':_0x54b7d9(0x599),'🖐️':_0x324afc[_0x54b7d9(0x568)],'👋':_0x324afc[_0x54b7d9(0x244)],'🤙':_0x54b7d9(0x4a3),'💪':_0x54b7d9(0x230),'🔥':'fire\x20flame\x20lit\x20hot','⭐':_0x54b7d9(0x2d3),'🌟':_0x54b7d9(0x126),'✨':_0x54b7d9(0x3e2),'⚡':_0x54b7d9(0x403),'💥':'collision\x20boom\x20explosion\x20bang','💦':_0x54b7d9(0x4c1),'💧':'droplet\x20tear\x20water','🌈':'rainbow\x20pride\x20color','☀️':_0x54b7d9(0x158),'🌙':_0x54b7d9(0x25c),'🐶':_0x54b7d9(0x353),'🐱':_0x54b7d9(0x2c3),'🐭':_0x324afc['Uzhgn'],'🐹':_0x54b7d9(0x43f),'🐰':_0x54b7d9(0x19c),'🦊':_0x54b7d9(0x4f6),'🐻':'bear\x20face','🐼':'panda\x20bear','🐨':_0x54b7d9(0x6df),'🐯':_0x54b7d9(0x20b),'🦁':_0x324afc[_0x54b7d9(0x475)],'🐮':_0x54b7d9(0x4f1),'🐷':'pig\x20face','🐸':'frog\x20face','🐵':_0x324afc[_0x54b7d9(0x226)],'🐔':_0x54b7d9(0x344),'🐧':_0x324afc[_0x54b7d9(0x1da)],'🐦':_0x54b7d9(0x2b8),'🦅':_0x54b7d9(0x27c),'🦉':'owl','🦇':_0x324afc[_0x54b7d9(0x137)],'🐺':'wolf','🐴':'horse\x20face','🦄':_0x54b7d9(0x49a),'🐝':_0x54b7d9(0x4ab),'🦋':'butterfly','🐍':_0x54b7d9(0x47d),'🦖':_0x54b7d9(0x5ba),'🐙':_0x54b7d9(0x566),'🦈':'shark','🍕':_0x54b7d9(0x6fd),'🍔':_0x54b7d9(0x2fd),'🍟':'french\x20fries\x20food','🌭':_0x54b7d9(0x400),'🌮':_0x324afc['LmiOO'],'🌯':_0x54b7d9(0x4db),'🍗':_0x54b7d9(0x2ec),'🍖':_0x54b7d9(0x303),'🍣':'sushi\x20food','🍜':_0x324afc[_0x54b7d9(0x6d7)],'🍩':_0x324afc['GndWh'],'🍪':'cookie\x20sweet','🎂':_0x54b7d9(0x525),'🍦':_0x54b7d9(0x32d),'☕':'hot\x20beverage\x20coffee\x20tea','🍺':_0x324afc['WzaiO'],'🍻':_0x54b7d9(0x325),'🥤':'cup\x20with\x20straw\x20drink','🎉':_0x324afc[_0x54b7d9(0x45c)],'🎊':'confetti\x20ball\x20party','🎈':_0x54b7d9(0x556),'🎁':_0x54b7d9(0x2b6),'🏆':'trophy\x20winner\x20award','🥇':_0x324afc[_0x54b7d9(0x58d)],'🎮':_0x324afc[_0x54b7d9(0x65f)],'🎲':_0x324afc['sscxo'],'🎵':'musical\x20note\x20music','🎶':'musical\x20notes\x20music','🎤':'microphone\x20singing','🎧':_0x54b7d9(0x5bb),'📱':'mobile\x20phone\x20smartphone','💻':'laptop\x20computer','📷':_0x54b7d9(0x555),'🔑':'key\x20lock','🔒':_0x54b7d9(0x285),'🔓':_0x324afc['LeLxO'],'💣':_0x54b7d9(0x590),'🔫':'water\x20pistol\x20gun','⚔️':_0x54b7d9(0x2aa),'🛡️':_0x324afc[_0x54b7d9(0x503)],'🚀':'rocket\x20space\x20launch','🚗':'automobile\x20car','✈️':_0x54b7d9(0x314),'⚓':_0x54b7d9(0x5cc)},_0x583047=_0x54b7d9(0x2a4),_0xc83a64={'p':_0x54b7d9(0x613),'n':_0x54b7d9(0x1cd),'d':_0x324afc[_0x54b7d9(0x521)],'o':'objects','g':_0x54b7d9(0x663)},_0x4f32e8=_0x54b7d9(0x33d),_0x487227=0x18,_0x640110=_0x324afc[_0x54b7d9(0x6a9)],_0xda4e95=_0x4b250f=>{const _0x486a81=_0x54b7d9,_0x47d8cf=navigator['userAgent']+'|'+_0x4b250f[_0x486a81(0x3d1)];try{const _0x3abdba=JSON['parse'](localStorage[_0x486a81(0x371)](_0x640110)||_0x324afc[_0x486a81(0x6f7)]);if(_0x3abdba&&_0x3abdba[_0x486a81(0x261)]===_0x47d8cf&&Array[_0x486a81(0x13e)](_0x3abdba[_0x486a81(0x30f)]))return new Set(_0x3abdba[_0x486a81(0x30f)]);}catch(_0xda7f05){}const _0x3c8f08=new Set();try{const _0x21ded5=0x20,_0x199c2e=document[_0x486a81(0x1a4)]('canvas');_0x199c2e['width']=_0x21ded5,_0x199c2e[_0x486a81(0x2b3)]=_0x21ded5;const _0xde586e=_0x199c2e[_0x486a81(0x160)]('2d',{'willReadFrequently':!![]});if(!_0xde586e)return _0x3c8f08;const _0x15e6db=document[_0x486a81(0x385)]&&window[_0x486a81(0x35a)](document[_0x486a81(0x385)])[_0x486a81(0x692)]||_0x324afc[_0x486a81(0x1d4)];_0xde586e[_0x486a81(0x424)]='24px\x20'+_0x15e6db+',\x20\x22Apple\x20Color\x20Emoji\x22,\x20\x22Segoe\x20UI\x20Emoji\x22,\x20\x22Noto\x20Color\x20Emoji\x22,\x20sans-serif',_0xde586e[_0x486a81(0x113)]='top';const _0x20cbde=_0x29aa37=>{const _0x34a576=_0x486a81;_0xde586e['clearRect'](0x0,0x0,_0x21ded5,_0x21ded5),_0xde586e['fillText'](_0x29aa37,0x2,0x2);const _0x4e127e=_0xde586e[_0x34a576(0x52c)](0x0,0x0,_0x21ded5,_0x21ded5)['data'];let _0x429b73=0x0;for(let _0x25ac2b=0x0;_0x25c293[_0x34a576(0x10a)](_0x25ac2b,_0x4e127e['length']);_0x25ac2b+=0x4)_0x429b73=_0x25c293[_0x34a576(0x3c7)](_0x429b73*0x1f+_0x4e127e[_0x25ac2b]+_0x4e127e[_0x25ac2b+0x1]*0x3,_0x4e127e[_0x25c293['QqrTN'](_0x25ac2b,0x2)]*0x7)+_0x4e127e[_0x25ac2b+0x3]*0xb|0x0;return _0x429b73;},_0x10208c=_0xde586e['measureText']('😀')[_0x486a81(0x459)];if(!_0x10208c)return _0x3c8f08;const _0x154262=_0x20cbde('􏿽'),_0x532d80=_0x20cbde('􏿼'),_0x1fdf13=_0x154262===_0x532d80&&_0x154262===_0x20cbde('􏿽');_0x4b250f[_0x486a81(0x36d)](_0x89ce86=>{const _0x3f1a72=_0x486a81,_0x1783cc=_0xde586e[_0x3f1a72(0xfd)](_0x89ce86['e'])['width'];if(!_0x1783cc||_0x1783cc>_0x10208c*1.6){_0x3c8f08['add'](_0x89ce86['e']);return;}_0x1fdf13&&Array['from'](_0x89ce86['e'][_0x3f1a72(0x19a)](/\uFE0F/g,''))['length']===0x1&&_0x20cbde(_0x89ce86['e'])===_0x154262&&_0x3c8f08['add'](_0x89ce86['e']);});if(_0x3c8f08[_0x486a81(0x63f)]>_0x4b250f[_0x486a81(0x3d1)]*0.5)_0x3c8f08[_0x486a81(0x1b7)]();}catch(_0x418c78){_0x3c8f08[_0x486a81(0x1b7)]();}try{localStorage['setItem'](_0x640110,JSON[_0x486a81(0x544)]({'key':_0x47d8cf,'bad':[..._0x3c8f08]}));}catch(_0x41dbd4){}return _0x3c8f08;},_0x19e4f1={'🇺🇸':'usa\x20us\x20america\x20american','🇬🇧':_0x54b7d9(0x6be),'🇦🇪':_0x54b7d9(0x542),'🇰🇷':_0x54b7d9(0x5fa),'🇨🇳':_0x54b7d9(0x477),'🇳🇱':'holland\x20dutch','🇨🇭':_0x54b7d9(0x2ed),'🇩🇪':_0x54b7d9(0x263),'🇫🇷':_0x324afc[_0x54b7d9(0x5db)],'🇲🇽':_0x54b7d9(0x32c),'🇨🇦':_0x54b7d9(0x63d),'🇯🇵':_0x324afc[_0x54b7d9(0x51c)],'🇮🇹':'italian','🇪🇸':_0x54b7d9(0x359),'😂':_0x54b7d9(0x2ca),'🤣':_0x54b7d9(0x45b),'💀':'dead\x20lmao','🙏':'thanks\x20please\x20pray','👍':_0x54b7d9(0x1d5),'👎':'dislike\x20no','🔥':_0x54b7d9(0x220),'💯':_0x324afc['qQAXe'],'😭':'crying\x20sob'},_0x1627c7=()=>{const _0x29a14a=_0x54b7d9,_0x275526=_0x583047['split']('\x0a')['map'](_0x283313=>{const _0x4919c0=_hxa_0x4324,[_0x58c82f,_0x4891b4,_0x1909dd,_0x9822df]=_0x283313['split']('\x09'),_0x44ef67=_0x4891b4[_0x4919c0(0x19a)](/\uFE0F/g,''),_0x21d94b=(_0xb58acd[_0x4891b4]||_0xb58acd[_0x44ef67]||'')+'\x20'+(_0x19e4f1[_0x4891b4]||_0x19e4f1[_0x44ef67]||''),_0x409b56=_0x1909dd['split']('\x20')[_0x4919c0(0x59f)](Boolean),_0xdcfd85=((_0x9822df||'')+'\x20'+_0x21d94b)[_0x4919c0(0x35c)]()['split'](/[^a-z0-9]+/)[_0x4919c0(0x59f)](Boolean);return{'e':_0x4891b4,'g':_0xc83a64[_0x58c82f],'label':_0x1909dd,'labelWords':_0x409b56,'otherWords':_0xdcfd85};}),_0x27c256=_0xda4e95(_0x275526),_0x1c1beb=_0x275526[_0x29a14a(0x59f)](_0x44b27a=>!_0x27c256['has'](_0x44b27a['e'])),_0x39b4a5={'all':_0x1c1beb,'faces':[],'nature':[],'food':[],'objects':[],'flags':[],'byEmoji':new Map()};return _0x1c1beb['forEach'](_0x4c51ae=>{_0x39b4a5[_0x4c51ae['g']]['push'](_0x4c51ae),_0x39b4a5['byEmoji']['set'](_0x4c51ae['e'],_0x4c51ae);}),_0x39b4a5;};let _0x1bcec1=null;const _0x3ba201=()=>{if(!_0x1bcec1)_0x1bcec1=_0x1627c7();return _0x1bcec1;},_0x5f2cc2=(_0x31ee4b,_0x17669e)=>{const _0xd48ae2=_0x54b7d9;let _0x4f1c74=0x0;for(const _0x247991 of _0x17669e){if(_0x31ee4b['e']===_0x247991){_0x4f1c74+=0x64;continue;}let _0x15b09b=0x0;for(const _0x26d3df of _0x31ee4b[_0xd48ae2(0x191)]){if(_0x26d3df===_0x247991)_0x15b09b=Math[_0xd48ae2(0x105)](_0x15b09b,0x28);else{if(_0x26d3df[_0xd48ae2(0x436)](_0x247991))_0x15b09b=Math[_0xd48ae2(0x105)](_0x15b09b,0x19);else{if(_0x247991['length']>=0x3&&_0x26d3df['includes'](_0x247991))_0x15b09b=Math[_0xd48ae2(0x105)](_0x15b09b,0x8);}}}for(const _0x563c9a of _0x31ee4b['otherWords']){if(_0x563c9a===_0x247991)_0x15b09b=Math[_0xd48ae2(0x105)](_0x15b09b,0x1e);else{if(_0x563c9a[_0xd48ae2(0x436)](_0x247991))_0x15b09b=Math[_0xd48ae2(0x105)](_0x15b09b,0xc);else{if(_0x247991[_0xd48ae2(0x3d1)]>=0x3&&_0x563c9a[_0xd48ae2(0x26a)](_0x247991))_0x15b09b=Math[_0xd48ae2(0x105)](_0x15b09b,0x5);}}}if(!_0x15b09b)return 0x0;_0x4f1c74+=_0x15b09b;}return _0x4f1c74-_0x31ee4b[_0xd48ae2(0x191)][_0xd48ae2(0x3d1)]*0.1;};!window[_0x54b7d9(0x66e)]&&(window[_0x54b7d9(0x66e)]=!![],['pointerdown',_0x324afc[_0x54b7d9(0x267)],_0x54b7d9(0x515),_0x54b7d9(0x509),_0x54b7d9(0x1c0),_0x54b7d9(0x710),_0x54b7d9(0x593)][_0x54b7d9(0x36d)](_0x13c6a4=>{const _0x3f1ca1=_0x54b7d9,_0x5e3fd0={'ngrjs':_0x3f1ca1(0x515),'kBxYS':function(_0x144a35,_0x1ad401){return _0x144a35===_0x1ad401;}};window[_0x3f1ca1(0x3bd)](_0x13c6a4,_0x164430=>{const _0x460ad6=_0x3f1ca1,_0x5ed768=_0x164430[_0x460ad6(0x622)]instanceof Element?_0x164430['target']['closest'](_0x460ad6(0x257)):null;if(!_0x5ed768)return;_0x164430[_0x460ad6(0x3b4)]();if(_0x13c6a4===_0x5e3fd0[_0x460ad6(0x702)])_0x164430[_0x460ad6(0x4ca)]();if(_0x13c6a4===_0x460ad6(0x593)){_0x164430['preventDefault']();if(_0x5e3fd0['kBxYS'](typeof _0x5ed768[_0x460ad6(0x364)],_0x460ad6(0x6bf)))_0x5ed768[_0x460ad6(0x364)]();}},!![]);}));const _0x355226=()=>{const _0x3684f6=_0x54b7d9;try{const _0x15ecbb=JSON[_0x3684f6(0x156)](localStorage[_0x3684f6(0x371)](_0x4f32e8)||'[]');return Array['isArray'](_0x15ecbb)?_0x15ecbb['filter'](_0x557c35=>_0x557c35&&typeof _0x557c35['key']===_0x3684f6(0x670))['slice'](0x0,_0x487227):[];}catch(_0x42b7d2){return[];}},_0x19ad53=_0x112314=>{const _0x5daec0=_0x54b7d9;if(!_0x112314||!_0x112314['key'])return;const _0x26854a={'key':_0x112314[_0x5daec0(0x261)],'kind':_0x112314[_0x5daec0(0x644)],'text':_0x112314['text']||'','src':_0x112314[_0x5daec0(0x22a)]||'','label':_0x112314[_0x5daec0(0x585)]||''},_0x37b31c=_0x355226()[_0x5daec0(0x59f)](_0x3e80d8=>_0x3e80d8[_0x5daec0(0x261)]!==_0x26854a['key']);_0x37b31c['unshift'](_0x26854a);try{localStorage['setItem'](_0x4f32e8,JSON['stringify'](_0x37b31c[_0x5daec0(0x13a)](0x0,_0x487227)));}catch(_0x4a2a19){}},_0x4f94c7=(_0x6b211d,_0x442420)=>{const _0x5e50f2=_0x54b7d9,_0x2e0b73={'ApQeZ':function(_0x44f61c,_0x85d78f){return _0x44f61c instanceof _0x85d78f;},'ivRQI':function(_0x4f9756,_0x23ca06){return _0x4f9756===_0x23ca06;},'jGeHZ':_0x5e50f2(0x606),'HtBKp':function(_0x20a79d,_0x33aa26){return _0x20a79d===_0x33aa26;}},_0x59e486=_0x120085=>Boolean(_0x120085)&&!_0x120085[_0x5e50f2(0x100)](_0x5e50f2(0x347)),_0x353ef2=_0x6b211d&&(_0x6b211d['closest']('#phone-pad-chat,\x20#phone-chat,\x20form,\x20.mp-chat-form')||_0x6b211d[_0x5e50f2(0x3a9)])||document,_0x3a9294=(_0x354f91,_0xbb720d)=>Array['from'](_0x354f91['querySelectorAll'](_0xbb720d))[_0x5e50f2(0x426)](_0x59e486)||null,_0x160b57=_0x3a9294(_0x353ef2,_0x5e50f2(0x3dd))||_0x3a9294(document,_0x5e50f2(0x52d));if(!(_0x160b57 instanceof HTMLInputElement||_0x160b57 instanceof HTMLTextAreaElement))return![];const _0x2ca53f=_0x402cff=>{const _0x39bef3=_0x5e50f2,_0x898d34=_0x2e0b73['ApQeZ'](_0x160b57,HTMLTextAreaElement)?HTMLTextAreaElement[_0x39bef3(0x174)]:HTMLInputElement[_0x39bef3(0x174)],_0x3ceec1=Object['getOwnPropertyDescriptor'](_0x898d34,_0x39bef3(0x5bd))?.['set'];if(_0x3ceec1)_0x3ceec1[_0x39bef3(0x1cc)](_0x160b57,_0x402cff);else _0x160b57[_0x39bef3(0x5bd)]=_0x402cff;_0x160b57[_0x39bef3(0x155)](new Event('input',{'bubbles':!![]}));},_0x38a9b5=_0x160b57['value'];_0x2ca53f(_0x442420);const _0x179dbe=_0x160b57[_0x5e50f2(0x100)]('form'),_0x34987b=_0x179dbe||_0x160b57['closest']('#phone-pad-chat,\x20#phone-chat,\x20.mp-chat-form')||_0x160b57[_0x5e50f2(0x3a9)]||document,_0x2aefa4=Array['from'](_0x34987b['querySelectorAll'](_0x324afc[_0x5e50f2(0x6ad)]))[_0x5e50f2(0x426)](_0x15ed70=>{const _0x2798d8=_0x5e50f2;if(!_0x59e486(_0x15ed70)||_0x15ed70['matches'](_0x2798d8(0x493)))return![];const _0x4a00e4=((_0x15ed70['textContent']||'')+'\x20'+(_0x15ed70[_0x2798d8(0x5d9)](_0x2798d8(0x465))||'')+'\x20'+(_0x15ed70[_0x2798d8(0x231)]||'')+'\x20'+(_0x15ed70[_0x2798d8(0x5bd)]||''))['trim']();return _0x2e0b73['ivRQI'](_0x15ed70[_0x2798d8(0x32e)],_0x2798d8(0x142))||/\bsend\b/i[_0x2798d8(0x2dc)](_0x4a00e4);});if(_0x2aefa4)_0x2aefa4['click']();else _0x179dbe&&typeof _0x179dbe[_0x5e50f2(0x116)]===_0x5e50f2(0x6bf)?_0x179dbe['requestSubmit']():['keydown','keypress',_0x5e50f2(0x4c7)]['forEach'](_0x18b17d=>{const _0x478284=_0x5e50f2;_0x160b57['dispatchEvent'](new KeyboardEvent(_0x18b17d,{'key':_0x2e0b73[_0x478284(0x29d)],'code':_0x478284(0x606),'keyCode':0xd,'which':0xd,'bubbles':!![]}));});if(_0x38a9b5){const _0x4db931=()=>{const _0x280409=_0x5e50f2;if(_0x2e0b73[_0x280409(0x55c)](_0x160b57[_0x280409(0x5bd)],''))return _0x2ca53f(_0x38a9b5),!![];return![];};window['setTimeout'](()=>{if(!_0x4db931())window['setTimeout'](_0x4db931,0xfa);},0x0);}return!![];},_0x1ebd09=(_0x3d05b6,_0xd1cca6)=>{const _0x2d98aa=_0x54b7d9,_0x26ae10=_0x3d05b6&&(_0x3d05b6[_0x2d98aa(0x100)](_0x2d98aa(0x4e9))||_0x3d05b6[_0x2d98aa(0x3a9)])||document,_0x2570e2=_0x38a2b9=>Boolean(_0x38a2b9)&&!_0x38a2b9['closest']('.mp-emoji-search-wrap,\x20.mp-emoji-picker,\x20#mp-emoji-picker,\x20.emoji-picker,\x20.mp-emoji-panel,\x20.emoji-panel'),_0x25c52f=(_0x569dd3,_0x4e961f)=>Array[_0x2d98aa(0x3e0)](_0x569dd3['querySelectorAll'](_0x4e961f))[_0x2d98aa(0x426)](_0x2570e2)||null,_0x3b07c9=_0x25c52f(_0x26ae10,_0x2d98aa(0x3dd))||_0x25c52f(document,'#phone-pad-chat\x20input:not([type=\x22search\x22]),\x20#phone-pad-chat\x20textarea,\x20#phone-chat\x20input:not([type=\x22search\x22]),\x20#phone-chat\x20textarea,\x20input[type=\x22text\x22],\x20textarea');if(_0x3b07c9 instanceof HTMLInputElement||_0x3b07c9 instanceof HTMLTextAreaElement){_0x3b07c9[_0x2d98aa(0x507)]();const _0x525f97=_0x324afc[_0x2d98aa(0x2cd)](typeof _0x3b07c9[_0x2d98aa(0x34c)],_0x2d98aa(0x1b1))?_0x3b07c9['selectionStart']:_0x3b07c9[_0x2d98aa(0x5bd)][_0x2d98aa(0x3d1)],_0x28da68=typeof _0x3b07c9['selectionEnd']===_0x2d98aa(0x1b1)?_0x3b07c9[_0x2d98aa(0x248)]:_0x3b07c9['value'][_0x2d98aa(0x3d1)];_0x3b07c9['value']=_0x3b07c9[_0x2d98aa(0x5bd)]['slice'](0x0,_0x525f97)+_0xd1cca6+_0x3b07c9[_0x2d98aa(0x5bd)]['slice'](_0x28da68);const _0x1811cb=_0x324afc['syMOe'](_0x525f97,_0xd1cca6['length']);typeof _0x3b07c9['setSelectionRange']===_0x2d98aa(0x6bf)&&_0x3b07c9[_0x2d98aa(0x2cb)](_0x1811cb,_0x1811cb);_0x3b07c9[_0x2d98aa(0x155)](new Event('input',{'bubbles':!![]})),_0x3b07c9[_0x2d98aa(0x155)](new Event(_0x2d98aa(0x685),{'bubbles':!![]}));return;}const _0x12aff0=_0x26ae10[_0x2d98aa(0x1dc)](_0x2d98aa(0x526))||document[_0x2d98aa(0x1dc)](_0x2d98aa(0x526));_0x12aff0 instanceof HTMLElement&&(_0x12aff0[_0x2d98aa(0x507)](),document['execCommand'](_0x2d98aa(0x1c1),![],_0xd1cca6));},_0x1bca65=(_0x1ccd57,_0x909ff8)=>{const _0x2d206e=_0x54b7d9;if(!_0x324afc['HDjxT'](_0x1ccd57,HTMLElement))return;const _0x5aad68=new Set([_0x1ccd57[_0x2d206e(0x1dc)]('.mp-ios-faces-tab-bar'),_0x1ccd57['querySelector']('.mp-emoji-search-wrap'),_0x1ccd57[_0x2d206e(0x1dc)]('.mp-emoji-cat-bar'),_0x1ccd57['querySelector']('.mp-ios-faces-grid')][_0x2d206e(0x59f)](Boolean));Array[_0x2d206e(0x3e0)](_0x1ccd57[_0x2d206e(0x43c)])[_0x2d206e(0x36d)](_0xefb0d5=>{const _0x45ef62=_0x2d206e,_0x464bd4={'Smunl':'display'};if(!(_0xefb0d5 instanceof HTMLElement)||_0x5aad68[_0x45ef62(0x5a7)](_0xefb0d5))return;if(_0x909ff8){_0xefb0d5[_0x45ef62(0x43b)]['removeProperty'](_0x45ef62(0x146)),_0xefb0d5['style'][_0x45ef62(0x6c2)](_0x45ef62(0x1bb)),_0xefb0d5[_0x45ef62(0x43b)]['removeProperty']('justify-content'),_0xefb0d5[_0x45ef62(0x43b)][_0x45ef62(0x6c2)]('align-content'),_0xefb0d5[_0x45ef62(0x43b)]['removeProperty']('text-align');return;}const _0x45fb8e=(_0xefb0d5[_0x45ef62(0x48c)]||'')['trim'](),_0x4be144=_0xefb0d5[_0x45ef62(0x1dc)]('button,\x20[role=\x22button\x22],\x20.emoji-item,\x20.emoji-btn,\x20.mp-emoji');if(!_0x4be144&&/^emojis?$/i[_0x45ef62(0x2dc)](_0x45fb8e)){_0xefb0d5[_0x45ef62(0x43b)][_0x45ef62(0x4c8)](_0x25c293['iGXfz'],_0x45ef62(0x25f),_0x45ef62(0x4ac));return;}_0xefb0d5['querySelectorAll'](_0x45ef62(0x3a1))['forEach'](_0x1dc54f=>{const _0x1d5f28=_0x45ef62;if(!(_0x1dc54f instanceof HTMLElement)||_0x5aad68[_0x1d5f28(0x5a7)](_0x1dc54f))return;if(_0x1dc54f['querySelector']('button,\x20[role=\x22button\x22],\x20.emoji-item,\x20.emoji-btn,\x20.mp-emoji'))return;const _0x40d73d=(_0x1dc54f[_0x1d5f28(0x48c)]||'')['trim']();/^emojis?$/i[_0x1d5f28(0x2dc)](_0x40d73d)&&_0x1dc54f[_0x1d5f28(0x43b)][_0x1d5f28(0x4c8)](_0x464bd4[_0x1d5f28(0x6ac)],_0x1d5f28(0x25f),_0x1d5f28(0x4ac));}),_0xefb0d5[_0x45ef62(0x43b)][_0x45ef62(0x4c8)](_0x45ef62(0x146),_0x45ef62(0x604),'important'),_0xefb0d5[_0x45ef62(0x43b)]['setProperty'](_0x45ef62(0x1bb),_0x45ef62(0x604),'important'),_0xefb0d5['style'][_0x45ef62(0x4c8)]('justify-content',_0x45ef62(0x645),_0x25c293[_0x45ef62(0x322)]),_0xefb0d5[_0x45ef62(0x43b)][_0x45ef62(0x4c8)](_0x45ef62(0x1cb),_0x25c293['oqbeH'],_0x25c293[_0x45ef62(0x322)]),_0xefb0d5['style'][_0x45ef62(0x4c8)]('text-align',_0x25c293['oqbeH'],_0x45ef62(0x4ac));});},_0x248d8d=_0x54b7d9(0x6f9),_0x474133=0x5dc;let _0x326253=0x0;const _0x57d2c8=()=>{const _0x3d055e=_0x54b7d9;_0x326253=Date['now'](),_0x545ab3(),window[_0x3d055e(0x699)](()=>{const _0x38229f=_0x3d055e;document[_0x38229f(0x5e5)](_0x248d8d)['forEach'](_0x1657d8=>{const _0x106835=_0x38229f;if(_0x1657d8['dataset'][_0x106835(0x196)]!=='true')_0x1657d8['dataset']['mpUserOpened']=_0x106835(0x6c4);});},0x0);},_0x1c6a85=_0x1078f6=>{const _0x1f8d65=_0x54b7d9;if(_0x1078f6[_0x1f8d65(0x664)]['mpForceClosed']===_0x1f8d65(0x6c4))return![];if(_0x25c293['JjZaL'](_0x1078f6[_0x1f8d65(0x664)]['mpUserOpened'],_0x25c293['nnrQd']))return!![];if(Date[_0x1f8d65(0x312)]()-_0x326253<_0x474133)return _0x1078f6[_0x1f8d65(0x664)]['mpUserOpened']=_0x1f8d65(0x6c4),!![];return![];};let _0x290aae=![];document['addEventListener'](_0x54b7d9(0x5d7),_0x4e04b1=>{const _0x46627b=_0x54b7d9,_0x2fdf32=_0x4e04b1[_0x46627b(0x622)]instanceof Element?_0x4e04b1[_0x46627b(0x622)]:null;if(!_0x2fdf32||!_0x4e04b1[_0x46627b(0x1b6)])return;const _0x28cfac=_0x2fdf32[_0x46627b(0x100)]('.mp-emoji-toggle,\x20[id*=\x22emoji\x22\x20i][id*=\x22toggle\x22\x20i],\x20[class*=\x22emoji\x22\x20i][class*=\x22toggle\x22\x20i],\x20[aria-label*=\x22emoji\x22\x20i]');if(!_0x28cfac||_0x28cfac[_0x46627b(0x100)](_0x248d8d))return;const _0x5ae5af=Array[_0x46627b(0x3e0)](document[_0x46627b(0x5e5)](_0x248d8d)),_0x3e2c6=_0x5ae5af['filter'](_0xa0711=>_0xa0711[_0x46627b(0x664)][_0x46627b(0x20e)]==='true'&&_0xa0711['dataset']['mpForceClosed']!==_0x46627b(0x6c4)&&_0x339b84(_0xa0711));if(_0x3e2c6['length']){const _0x47f2ef=_0x324afc[_0x46627b(0x6a6)]['split']('|');let _0x4663ee=0x0;while(!![]){switch(_0x47f2ef[_0x4663ee++]){case'0':_0x290aae=!![];continue;case'1':_0x3e2c6[_0x46627b(0x36d)](_0x4a89ec=>{const _0xb4c8ff=_0x46627b;_0x4a89ec['dataset'][_0xb4c8ff(0x196)]=_0xb4c8ff(0x6c4),_0x4a89ec[_0xb4c8ff(0x664)]['mpUserOpened']='false',_0x4a89ec['style'][_0xb4c8ff(0x4c8)]('visibility',_0xb4c8ff(0x595),_0xb4c8ff(0x4ac)),_0x4a89ec[_0xb4c8ff(0x43b)][_0xb4c8ff(0x4c8)]('pointer-events',_0xb4c8ff(0x25f),_0xb4c8ff(0x4ac));});continue;case'2':_0x326253=0x0;continue;case'3':window['setTimeout'](()=>{_0x290aae=![];},0x190);continue;case'4':return;}break;}}_0x290aae=![],_0x57d2c8();},!![]);const _0x5c4ecc=_0x3dd886=>{const _0x5058a7=_0x54b7d9;if(!(_0x3dd886 instanceof HTMLElement)||!_0x1c6a85(_0x3dd886))return![];if(window[_0x5058a7(0x35a)](_0x3dd886)[_0x5058a7(0x504)]===_0x5058a7(0x25f))return![];const _0x5adae0=_0x3dd886[_0x5058a7(0x661)]();if(!_0x5adae0['width']||!_0x5adae0['height'])return![];const _0x329fbc=_0x5adae0[_0x5058a7(0x459)],_0x49cacb=_0x5adae0[_0x5058a7(0x2b3)],_0x36e3f1=_0x3dd886['closest'](_0x5058a7(0x46e))||document[_0x5058a7(0x4e1)](_0x5058a7(0x469))||document[_0x5058a7(0x4e1)](_0x5058a7(0x55b)),_0x471986=_0x36e3f1?_0x36e3f1[_0x5058a7(0x1dc)](_0x5058a7(0x69e))||_0x36e3f1:null;let _0x55d857=(window[_0x5058a7(0x5c3)]-_0x329fbc)/0x2;if(_0x471986){const _0x1de972=_0x471986[_0x5058a7(0x661)]();if(_0x1de972[_0x5058a7(0x459)]>0x0)_0x55d857=_0x1de972['left']+(_0x1de972[_0x5058a7(0x459)]-_0x329fbc)/0x2-0x2;}_0x55d857=Math['round'](Math['max'](0x8,Math['min'](window[_0x5058a7(0x5c3)]-_0x329fbc-0x8,_0x55d857)));const _0x51f41a=_0x3dd886[_0x5058a7(0x100)](_0x5058a7(0x2b0))||_0x36e3f1&&_0x36e3f1['querySelector'](_0x5058a7(0x223)),_0x483d8b=_0x51f41a||_0x36e3f1&&_0x36e3f1['querySelector'](_0x324afc[_0x5058a7(0x123)]);let _0x931443;if(_0x483d8b){const _0x28aec9=_0x483d8b[_0x5058a7(0x661)]();_0x931443=_0x324afc['aZxjc']((_0x28aec9[_0x5058a7(0x2b3)]?_0x28aec9[_0x5058a7(0x598)]:_0x5adae0['top']+_0x49cacb)-_0x49cacb,0x6);}else _0x931443=_0x5adae0[_0x5058a7(0x598)];_0x931443=Math[_0x5058a7(0x468)](Math['max'](0x8,Math[_0x5058a7(0x5e1)](window[_0x5058a7(0x64b)]-_0x49cacb-0x8,_0x931443)));let _0x30b62d=_0x3dd886[_0x5058a7(0x1d8)]||{'x':0x0,'y':0x0};if(Math['abs'](_0x30b62d['x'])>0xfa0||Math['abs'](_0x30b62d['y'])>0xfa0)_0x30b62d={'x':0x0,'y':0x0};for(let _0xd581a5=0x0;_0xd581a5<0x3;_0xd581a5++){const _0x41c5bc=_0x324afc[_0x5058a7(0x3ff)](_0x55d857,_0x30b62d['x'])+'px',_0x136c1e=_0x931443-_0x30b62d['y']+'px';(_0x3dd886['style'][_0x5058a7(0x6dd)]('left')!==_0x41c5bc||_0x3dd886['style'][_0x5058a7(0x415)]('left')!=='important')&&_0x3dd886[_0x5058a7(0x43b)][_0x5058a7(0x4c8)]('left',_0x41c5bc,'important');(_0x3dd886[_0x5058a7(0x43b)][_0x5058a7(0x6dd)](_0x5058a7(0x598))!==_0x136c1e||_0x3dd886[_0x5058a7(0x43b)][_0x5058a7(0x415)](_0x5058a7(0x598))!==_0x324afc[_0x5058a7(0x342)])&&_0x3dd886[_0x5058a7(0x43b)]['setProperty'](_0x5058a7(0x598),_0x136c1e,'important');if(_0x324afc['kLMGH'](_0x3dd886[_0x5058a7(0x43b)][_0x5058a7(0x6dd)](_0x5058a7(0x195)),_0x324afc['ANpkw']))_0x3dd886['style']['setProperty'](_0x324afc['jHdoW'],'auto',_0x5058a7(0x4ac));const _0x465881=_0x3dd886[_0x5058a7(0x661)](),_0x7a57e5=Math[_0x5058a7(0x468)](_0x465881['left'])-_0x55d857,_0x2acaf1=Math[_0x5058a7(0x468)](_0x465881['top'])-_0x931443;if(_0x324afc['wukXo'](!_0x7a57e5,!_0x2acaf1))break;_0x30b62d={'x':_0x30b62d['x']+_0x7a57e5,'y':_0x30b62d['y']+_0x2acaf1};}return _0x3dd886[_0x5058a7(0x1d8)]=_0x30b62d,_0x3dd886[_0x5058a7(0x664)][_0x5058a7(0x4b0)]=_0x3dd886[_0x5058a7(0x43b)]['getPropertyValue'](_0x324afc[_0x5058a7(0x4a7)]),_0x3dd886[_0x5058a7(0x664)][_0x5058a7(0x618)]=_0x3dd886[_0x5058a7(0x43b)][_0x5058a7(0x6dd)]('top'),!![];},_0x545ab3=()=>{[0x0,0x28,0x78,0xfa,0x1f4,0x384]['forEach'](_0xe6336a=>{window['setTimeout'](()=>{const _0x25f41f=_hxa_0x4324;document[_0x25f41f(0x5e5)](_0x248d8d)['forEach'](_0x2e2687=>{if(_0x1c6a85(_0x2e2687))_0x5c4ecc(_0x2e2687);});},_0xe6336a);});},_0x374702=()=>{const _0x585d8f=_0x54b7d9,_0x25a678={'VKqTI':'.mp-emoji-grid\x20.mp-emoji-choice,\x20.mp-emoji-grid\x20button,\x20.mp-emoji-choice','GdUye':_0x585d8f(0x71f),'iBoSy':_0x585d8f(0x2a0),'lhYYm':function(_0x1969a2,_0x417cc7){return _0x1969a2===_0x417cc7;},'yHQop':_0x324afc[_0x585d8f(0x288)],'VWAZR':_0x585d8f(0x593),'ZRbRO':function(_0x1f1156){return _0x1f1156();},'BIQiF':_0x324afc['mNqIZ'],'aaRSF':_0x324afc[_0x585d8f(0x1ec)],'ivaUv':_0x585d8f(0x4ac),'hMUnq':function(_0x2cf814,_0x3793c8,_0x144d62,_0x5f5786){return _0x2cf814(_0x3793c8,_0x144d62,_0x5f5786);},'QruwI':function(_0x33a872,_0xf9dc6e){const _0x472547=_0x585d8f;return _0x324afc[_0x472547(0x543)](_0x33a872,_0xf9dc6e);},'pOwzL':'max-width'},_0x4b3766=Array[_0x585d8f(0x3e0)](document[_0x585d8f(0x5e5)](_0x585d8f(0x6f9)))['filter'](_0x17fb44=>_0x17fb44 instanceof HTMLElement&&!_0x47cbad(_0x17fb44)),_0xe8a82e=_0x4b3766[_0x585d8f(0x3d1)]?_0x3ba201():null,{accent:_0xd33392,hoverTint:_0x91c6bf}=_0x324afc[_0x585d8f(0x4fd)](_0x4a37d9),_0x5337d0=_0x2a6b01(),_0x26578d=_0x773a4(),_0x153bea=_0x5cc773(),_0x257863=_0x230ea2();_0x4b3766['forEach'](_0x1f7d4e=>{const _0xfa7e77=_0x585d8f,_0x1f44c6={'PYgoq':_0xfa7e77(0x5c6),'oIuXu':'aria-label','gyUoC':_0xfa7e77(0x377),'oeECS':_0xfa7e77(0x4c3),'zRbDG':_0x25c293[_0xfa7e77(0x679)],'DGErX':_0xfa7e77(0x4ac),'eFnkg':_0xfa7e77(0x51d),'CXbiR':function(_0x39aaec,_0x50daab){return _0x25c293['KNpah'](_0x39aaec,_0x50daab);},'mgZot':_0x25c293['PBehc'],'uhDuS':_0x25c293['ZlLgc'],'Xgjpv':_0x25c293['tYKpo'],'gjSbm':'click','ZBPGb':_0x25c293['nnrQd'],'DeCjV':_0xfa7e77(0x145),'XXbFD':_0xfa7e77(0x504),'DIzNF':_0xfa7e77(0x14a),'veQwJ':_0xfa7e77(0x20f),'QWDNd':function(_0x8ef56b,_0xc84667){return _0x8ef56b instanceof _0xc84667;},'kbWcK':function(_0x4acff6,_0x2424b7){return _0x4acff6(_0x2424b7);},'EZukN':_0xfa7e77(0x660),'OZpqT':function(_0x5e8034,_0x5543bb,_0x88984d,_0x341d27){return _0x5e8034(_0x5543bb,_0x88984d,_0x341d27);},'HVPHU':_0xfa7e77(0x1fd),'wlYLJ':function(_0x1e7c12,_0x107407){return _0x1e7c12===_0x107407;}};if(!_0x1f7d4e[_0xfa7e77(0x664)][_0xfa7e77(0x5eb)]){const _0x1276a2=_0x2d1ed3=>{const _0xc2b6bc=_0xfa7e77;_0x2d1ed3[_0xc2b6bc(0x43e)]();};['pointerdown','mousedown',_0xfa7e77(0x593),'touchstart',_0xfa7e77(0x710)][_0xfa7e77(0x36d)](_0x3e4bd1=>{_0x1f7d4e['addEventListener'](_0x3e4bd1,_0x1276a2,![]);}),_0x1f7d4e[_0xfa7e77(0x664)][_0xfa7e77(0x5eb)]='true';}let _0x1bb4b0=null,_0x1cd6dd=_0x1f7d4e['querySelector'](_0xfa7e77(0x39c)),_0x3ae981=_0x1cd6dd?_0x1cd6dd['querySelector'](_0x25c293[_0xfa7e77(0x23c)]):null,_0x15f7c7=_0x1cd6dd?_0x1cd6dd[_0xfa7e77(0x1dc)]('button'):null,_0x48fe47=_0x1f7d4e[_0xfa7e77(0x1dc)](_0x25c293[_0xfa7e77(0x276)]),_0xaf41b3=_0x1f7d4e[_0xfa7e77(0x1dc)]('.mp-ios-faces-grid');if(_0x1f7d4e[_0xfa7e77(0x664)][_0xfa7e77(0x1f1)]!=='true'){let _0x10dbb3=_0xfa7e77(0x334),_0x22f295='';_0x1cd6dd=document[_0xfa7e77(0x1a4)](_0x25c293['aWUoJ']),_0x1cd6dd[_0xfa7e77(0x1b0)]=_0xfa7e77(0x1f3),_0x3ae981=document['createElement'](_0x25c293['tgYpa']),_0x3ae981[_0xfa7e77(0x32e)]=_0x25c293[_0xfa7e77(0x688)],_0x3ae981[_0xfa7e77(0x1b0)]='mp-emoji-search-input',_0x3ae981['placeholder']=_0x25c293[_0xfa7e77(0x115)],_0x3ae981[_0xfa7e77(0x29f)](_0xfa7e77(0x465),'Search...'),_0x15f7c7=document[_0xfa7e77(0x1a4)](_0xfa7e77(0x370)),_0x15f7c7['type']='button',_0x15f7c7['className']=_0x25c293[_0xfa7e77(0x6e3)],_0x15f7c7['textContent']='✕',_0x15f7c7['title']=_0xfa7e77(0x20a),_0x1cd6dd[_0xfa7e77(0x343)](_0x3ae981),_0x1cd6dd['appendChild'](_0x15f7c7),_0x48fe47=document['createElement'](_0xfa7e77(0x2a0)),_0x48fe47[_0xfa7e77(0x1b0)]=_0x25c293[_0xfa7e77(0x596)],_0xaf41b3=document['createElement'](_0x25c293['aWUoJ']),_0xaf41b3[_0xfa7e77(0x1b0)]=_0x25c293['zoXTj'];const _0x344d94=()=>{const _0x16036c=_0xfa7e77,_0x12a824=Array['from'](_0x1f7d4e['querySelectorAll'](_0x25a678[_0x16036c(0x698)]))['filter'](_0x5616d3=>{const _0x2ef62d=_0x16036c;if(!(_0x5616d3 instanceof HTMLElement)||_0x47cbad(_0x5616d3))return![];if(_0x5616d3['closest'](_0x2ef62d(0x537)))return![];return!![];}),_0x2e0813=new Set(),_0x194763=[];return _0x12a824[_0x16036c(0x36d)]((_0x474d09,_0x9020e4)=>{const _0x40e6af=_0x16036c,_0x32e7e0=_0x474d09['tagName']===_0x1f44c6[_0x40e6af(0x5e9)]?_0x474d09:_0x474d09['querySelector'](_0x40e6af(0x407)),_0xa598d5=(_0x32e7e0 instanceof HTMLImageElement?_0x32e7e0[_0x40e6af(0x42c)]||_0x32e7e0[_0x40e6af(0x5d9)]('src')||'':'')['trim'](),_0x4690e5=(_0x474d09['getAttribute'](_0x1f44c6['oIuXu'])||_0x474d09[_0x40e6af(0x5d9)]('title')||_0x474d09[_0x40e6af(0x5d9)](_0x1f44c6['gyUoC'])||_0x474d09[_0x40e6af(0x5d9)](_0x1f44c6[_0x40e6af(0x484)])||_0x474d09['getAttribute']('data-name')||(_0x32e7e0 instanceof HTMLImageElement?_0x32e7e0[_0x40e6af(0x5d9)]('alt')||_0x32e7e0['getAttribute'](_0x40e6af(0x231))||'':'')||(_0x474d09['textContent']||'')[_0x40e6af(0x1f0)]())['trim'](),_0x3bbf98=_0xa598d5||_0x4690e5||'choice-'+_0x9020e4;if(_0x2e0813['has'](_0x3bbf98))return;_0x2e0813[_0x40e6af(0x225)](_0x3bbf98);const _0x429b10=(_0x4690e5+'\x20'+_0xa598d5+'\x20'+(_0x474d09['className']||'')+'\x20game\x20custom\x20miplanet')[_0x40e6af(0x35c)]();_0x194763['push']({'kind':_0x40e6af(0x71f),'key':_0x3bbf98,'label':_0x4690e5||'Game\x20Emoji\x20'+(_0x9020e4+0x1),'src':_0xa598d5,'text':_0xa598d5?'':(_0x474d09[_0x40e6af(0x48c)]||'')[_0x40e6af(0x1f0)](),'sourceEl':_0x474d09,'searchText':_0x429b10});}),_0x194763;},_0x23ad43=_0x41dfbe=>({'kind':_0xfa7e77(0x3da),'key':'u:'+_0x41dfbe['e'],'label':_0x41dfbe['label'],'text':_0x41dfbe['e'],'src':'','sourceEl':null,'entry':_0x41dfbe}),_0x36289d=_0x57a38d=>{const _0x458bd8=_0xfa7e77,_0x35c982=document[_0x458bd8(0x1a4)]('div');return _0x35c982[_0x458bd8(0x1b0)]='mp-emoji-section-label',_0x35c982['textContent']=_0x57a38d,_0x35c982[_0x458bd8(0x43b)]['cssText']=_0x458bd8(0x266),_0x35c982;},_0x44131c=()=>{const _0x38dacd=_0xfa7e77,_0x9d1bda={'ANeSF':function(_0x4d5bed,_0x3c09eb,_0x503fac){return _0x4d5bed(_0x3c09eb,_0x503fac);},'mqiCm':_0x38dacd(0x152),'FXCZe':_0x38dacd(0x2d6)},_0x3812b6=_0x22f295[_0x38dacd(0x1f0)]()[_0x38dacd(0x35c)](),_0x382b91=_0x3812b6[_0x38dacd(0x430)](/\s+/)[_0x38dacd(0x59f)](Boolean),_0x3ccbfc=_0x344d94();_0x1f7d4e['dataset']['mpGameEmojiCount']=String(_0x3ccbfc[_0x38dacd(0x3d1)]);const _0x4997a6=[];if(_0x382b91[_0x38dacd(0x3d1)]){const _0x4c3c95=[];_0xe8a82e[_0x38dacd(0x334)]['forEach']((_0x12a500,_0x40cbda)=>{const _0x54aac7=_0x38dacd,_0x4568d9=_0x9d1bda['ANeSF'](_0x5f2cc2,_0x12a500,_0x382b91);if(_0x4568d9>0x0)_0x4c3c95[_0x54aac7(0x569)]({'item':_0x23ad43(_0x12a500),'score':_0x4568d9,'index':_0x40cbda});}),_0x3ccbfc[_0x38dacd(0x36d)]((_0x5010fb,_0x67fe67)=>{const _0x3fef15=_0x38dacd;if(_0x382b91[_0x3fef15(0x5f5)](_0x56132a=>_0x5010fb[_0x3fef15(0x147)][_0x3fef15(0x26a)](_0x56132a)))_0x4c3c95[_0x3fef15(0x569)]({'item':_0x5010fb,'score':0x1e,'index':-0x3e8+_0x67fe67});}),_0x4c3c95[_0x38dacd(0x59d)]((_0x57f676,_0xdbbf71)=>_0xdbbf71['score']-_0x57f676[_0x38dacd(0x4b5)]||_0x57f676[_0x38dacd(0x133)]-_0xdbbf71['index']),_0x4997a6['push']({'title':null,'items':_0x4c3c95[_0x38dacd(0x44d)](_0x509706=>_0x509706['item'])});}else{if(_0x10dbb3===_0x25a678[_0x38dacd(0x4be)])_0x4997a6[_0x38dacd(0x569)]({'title':null,'items':_0x3ccbfc});else{if(_0x10dbb3===_0x38dacd(0x334)){const _0x2b7610=_0x355226()[_0x38dacd(0x44d)](_0x153bb1=>{const _0x384651=_0x38dacd;if(_0x153bb1[_0x384651(0x644)]==='game')return _0x3ccbfc[_0x384651(0x426)](_0x18aa15=>_0x18aa15['key']===_0x153bb1['key'])||null;const _0x1f5ca6=_0xe8a82e[_0x384651(0x1ab)][_0x384651(0x21a)](_0x153bb1['text']);return _0x1f5ca6?_0x23ad43(_0x1f5ca6):null;})[_0x38dacd(0x59f)](Boolean);if(_0x2b7610['length'])_0x4997a6['push']({'title':_0x38dacd(0x12b),'items':_0x2b7610});_0x4997a6[_0x38dacd(0x569)]({'title':_0x2b7610['length']?'All\x20emojis':null,'items':[..._0x3ccbfc,..._0xe8a82e['all'][_0x38dacd(0x44d)](_0x23ad43)]});}else _0x4997a6[_0x38dacd(0x569)]({'title':null,'items':(_0xe8a82e[_0x10dbb3]||_0xe8a82e[_0x38dacd(0x334)])[_0x38dacd(0x44d)](_0x23ad43)});}}const _0x2aadc5=document[_0x38dacd(0x5c0)](),_0x3722e2=_0x4997a6[_0x38dacd(0x466)]((_0x2cfcfa,_0x4fcba1)=>_0x2cfcfa+_0x4fcba1[_0x38dacd(0x178)][_0x38dacd(0x3d1)],0x0);if(!_0x3722e2){const _0x1c3698=document[_0x38dacd(0x1a4)](_0x25a678['iBoSy']);_0x1c3698[_0x38dacd(0x48c)]='No\x20matches',_0x1c3698['style']['cssText']='grid-column:1/-1;text-align:center;padding:12px\x206px;font-size:11px;color:'+_0x26578d+';',_0x2aadc5['appendChild'](_0x1c3698);}_0x4997a6[_0x38dacd(0x36d)](_0x51b1b5=>{const _0x6e637e=_0x38dacd;if(_0x51b1b5[_0x6e637e(0x231)]&&_0x51b1b5[_0x6e637e(0x178)][_0x6e637e(0x3d1)])_0x2aadc5[_0x6e637e(0x343)](_0x36289d(_0x51b1b5[_0x6e637e(0x231)]));_0x51b1b5['items'][_0x6e637e(0x36d)](_0x137f78=>{const _0x3da142=_0x6e637e,_0x43d6e9=document['createElement'](_0x3da142(0x370));_0x43d6e9[_0x3da142(0x32e)]=_0x3da142(0x370),_0x43d6e9['className']=_0x9d1bda['mqiCm'],_0x43d6e9[_0x3da142(0x231)]=_0x137f78[_0x3da142(0x585)],_0x43d6e9['style'][_0x3da142(0x13b)]=_0x3da142(0x6d3)+_0x26578d+_0x3da142(0x48a);if(_0x137f78[_0x3da142(0x22a)]){const _0x5052c3=document[_0x3da142(0x1a4)](_0x3da142(0x253));_0x5052c3['className']='mp-chat-emoji',_0x5052c3[_0x3da142(0x43b)][_0x3da142(0x13b)]=_0x9d1bda[_0x3da142(0x5ca)];const _0x2275a0=document[_0x3da142(0x1a4)](_0x3da142(0x407));_0x2275a0[_0x3da142(0x22a)]=_0x137f78['src'],_0x2275a0[_0x3da142(0x57f)]=_0x137f78[_0x3da142(0x585)],_0x2275a0['loading']=_0x3da142(0x47e),_0x2275a0['style'][_0x3da142(0x13b)]=_0x3da142(0x605),_0x5052c3[_0x3da142(0x343)](_0x2275a0),_0x43d6e9[_0x3da142(0x343)](_0x5052c3);}else _0x43d6e9[_0x3da142(0x48c)]=_0x137f78[_0x3da142(0x376)];_0x43d6e9[_0x3da142(0x3bd)]('pointerenter',()=>{const _0x4dd9f2=_0x3da142;_0x43d6e9['style'][_0x4dd9f2(0x3af)]=_0x91c6bf;}),_0x43d6e9[_0x3da142(0x3bd)](_0x3da142(0x55f),()=>{const _0x2de9c1=_0x3da142;_0x43d6e9[_0x2de9c1(0x43b)]['backgroundColor']=_0x2de9c1(0x660);}),_0x43d6e9['__mpChoose']=()=>{const _0x3fe174=_0x3da142,_0x3b335f={'Nrlft':_0x3fe174(0x6c4),'dQtrT':_0x3fe174(0x504),'lpWtU':'none','WuonP':'important','IOIQS':'visibility','tGAAP':_0x3fe174(0x166),'KvWkY':function(_0x2560c6,_0x3031ee){return _0x2560c6===_0x3031ee;}};_0x19ad53(_0x137f78);if(_0x137f78[_0x3fe174(0x644)]===_0x3fe174(0x71f)){const _0x275a09=_0x137f78[_0x3fe174(0x5ef)];if(_0x275a09&&_0x275a09['isConnected']){const _0x1fab06=_0x275a09[_0x3fe174(0x306)]('button,\x20[role=\x22button\x22]')?_0x275a09:_0x275a09[_0x3fe174(0x1dc)](_0x3fe174(0x341))||_0x275a09;_0x1fab06[_0x3fe174(0x593)]();}}else _0x4f94c7(_0x1f7d4e,_0x137f78[_0x3fe174(0x376)]);window['setTimeout'](()=>{const _0xe05b51=_0x3fe174;_0x1f7d4e[_0xe05b51(0x664)]['mpForceClosed']=_0x3b335f['Nrlft'],delete _0x1f7d4e['dataset']['mpLockedLeft'],_0x1f7d4e['style']['setProperty'](_0x3b335f[_0xe05b51(0x6d9)],_0x3b335f[_0xe05b51(0x3b5)],_0x3b335f['WuonP']),_0x1f7d4e[_0xe05b51(0x43b)]['setProperty'](_0x3b335f[_0xe05b51(0x28b)],'hidden',_0xe05b51(0x4ac)),_0x1f7d4e[_0xe05b51(0x43b)][_0xe05b51(0x4c8)](_0x3b335f[_0xe05b51(0x311)],_0xe05b51(0x25f),_0xe05b51(0x4ac));const _0x3d0576=_0x1bbbc7();if(_0x3d0576){if(_0x3b335f[_0xe05b51(0x273)](_0x3d0576[_0xe05b51(0x5d9)]('aria-expanded'),_0x3b335f['Nrlft']))_0x3d0576[_0xe05b51(0x593)]();_0x3d0576['setAttribute']('aria-expanded','false');}_0x44131c();},0x0);},_0x2aadc5[_0x3da142(0x343)](_0x43d6e9);});}),_0xaf41b3['replaceChildren'](_0x2aadc5),_0xaf41b3['style']['gridTemplateColumns']='repeat(6,minmax(0,1fr))',_0xaf41b3[_0x38dacd(0x43b)][_0x38dacd(0x219)]=_0x38dacd(0x25f),_0xaf41b3[_0x38dacd(0x43b)]['gridAutoRows']='min-content',_0xaf41b3[_0x38dacd(0x43b)]['gridAutoFlow']=_0x38dacd(0x672),_0xaf41b3['scrollTop']=0x0;},_0x2784dd=[['all',_0xfa7e77(0x536)],[_0xfa7e77(0x613),_0x25c293[_0xfa7e77(0x284)]],[_0x25c293['evlWy'],_0x25c293['MQxCX']],['food',_0x25c293['qLYeT']],[_0xfa7e77(0x1ef),_0x25c293[_0xfa7e77(0x4fa)]],['flags',_0xfa7e77(0x109)]],_0x5ed1e6=[];_0x2784dd[_0xfa7e77(0x36d)](([_0x3212e5,_0x38deb3],_0x2c9fc1)=>{const _0x3e05b7=_0xfa7e77,_0x3bf8d0=document[_0x3e05b7(0x1a4)]('button');_0x3bf8d0['type']='button',_0x3bf8d0[_0x3e05b7(0x48c)]=_0x38deb3,_0x3bf8d0[_0x3e05b7(0x664)]['catKey']=_0x3212e5,_0x3bf8d0['dataset']['active']=_0x25a678[_0x3e05b7(0x727)](_0x2c9fc1,0x0)?_0x3e05b7(0x6c4):_0x25a678['yHQop'],_0x3bf8d0['style'][_0x3e05b7(0x13b)]=_0x3e05b7(0x4ea)+_0x26578d+_0x3e05b7(0x35f),_0x3bf8d0['addEventListener'](_0x25a678[_0x3e05b7(0x37b)],_0x3c8830=>{const _0x49caa8=_0x3e05b7;_0x3c8830['preventDefault'](),_0x3c8830[_0x49caa8(0x43e)](),_0x10dbb3=_0x3212e5,_0x5ed1e6['forEach'](_0x4a5757=>{const _0x1daf10=_0x49caa8;_0x4a5757[_0x1daf10(0x664)]['active']=_0x4a5757===_0x3bf8d0?_0x1daf10(0x6c4):'false',_0x4a5757[_0x1daf10(0x43b)][_0x1daf10(0x3af)]=_0x4a5757===_0x3bf8d0?_0xd33392:_0x257863;}),_0x44131c();}),_0x5ed1e6[_0x3e05b7(0x569)](_0x3bf8d0),_0x48fe47[_0x3e05b7(0x343)](_0x3bf8d0);}),_0x3ae981['addEventListener']('keydown',_0x463a90=>{const _0x1ba84a=_0xfa7e77;_0x463a90[_0x1ba84a(0x43e)]();}),_0x3ae981[_0xfa7e77(0x3bd)](_0xfa7e77(0x6ec),_0x3e147b=>{const _0x50ffcb=_0xfa7e77;_0x3e147b[_0x50ffcb(0x43e)](),_0x22f295=_0x3ae981[_0x50ffcb(0x5bd)]||'',_0x25a678[_0x50ffcb(0x53f)](_0x44131c);}),_0x15f7c7['addEventListener']('click',_0x15ccfc=>{const _0x2a53fe=_0xfa7e77;_0x15ccfc[_0x2a53fe(0x4ca)](),_0x15ccfc[_0x2a53fe(0x43e)](),_0x22f295='',_0x3ae981[_0x2a53fe(0x5bd)]='',_0x44131c(),_0x3ae981[_0x2a53fe(0x507)]();});const _0x15d4a3=()=>{const _0x2c9b68=_0xfa7e77;_0x1f7d4e['dataset'][_0x2c9b68(0x647)]='all';const _0x9efb40=[_0x2c9b68(0x504),'flex-direction',_0x1f44c6['zRbDG'],'overflow',_0x2c9b68(0x386)];!_0x1f7d4e['dataset']['mpOriginalLayout']&&(_0x1f7d4e['dataset']['mpOriginalLayout']=JSON['stringify'](_0x9efb40[_0x2c9b68(0x44d)](_0x4fb355=>[_0x4fb355,_0x1f7d4e['style']['getPropertyValue'](_0x4fb355),_0x1f7d4e[_0x2c9b68(0x43b)][_0x2c9b68(0x415)](_0x4fb355)])));_0x1f7d4e[_0x2c9b68(0x43b)]['setProperty'](_0x2c9b68(0x504),'flex','important'),_0x1f7d4e[_0x2c9b68(0x43b)][_0x2c9b68(0x4c8)]('flex-direction',_0x2c9b68(0x236),_0x1f44c6['DGErX']),_0x1f7d4e['style'][_0x2c9b68(0x4c8)](_0x1f44c6['zRbDG'],_0x1f44c6['eFnkg'],'important'),_0x1f7d4e['style']['setProperty']('max-height',_0x2c9b68(0x4c9),_0x1f44c6['DGErX']),_0x1f7d4e[_0x2c9b68(0x43b)]['setProperty'](_0x2c9b68(0x642),'hidden',_0x1f44c6[_0x2c9b68(0x510)]),_0x1f7d4e[_0x2c9b68(0x43b)]['setProperty'](_0x2c9b68(0x386),'0',_0x2c9b68(0x4ac)),_0x1cd6dd[_0x2c9b68(0x43b)]['display']='flex',_0x48fe47[_0x2c9b68(0x43b)][_0x2c9b68(0x504)]='flex',_0xaf41b3['style'][_0x2c9b68(0x504)]=_0x2c9b68(0x154);if(_0x1f44c6[_0x2c9b68(0x3d0)](_0xaf41b3[_0x2c9b68(0x3f6)],0x0))_0x44131c();Array[_0x2c9b68(0x3e0)](_0x1f7d4e[_0x2c9b68(0x43c)])[_0x2c9b68(0x36d)](_0x12ae4d=>{const _0x3c06aa=_0x2c9b68;if(_0x12ae4d===_0x1cd6dd||_0x12ae4d===_0x48fe47||_0x12ae4d===_0xaf41b3)return;if(_0x12ae4d instanceof HTMLElement)_0x12ae4d[_0x3c06aa(0x43b)][_0x3c06aa(0x4c8)]('display','none',_0x3c06aa(0x4ac));});},_0x1e0da8=()=>{const _0x1cb3e6=_0xfa7e77;_0x1f7d4e[_0x1cb3e6(0x43b)][_0x1cb3e6(0x6c2)](_0x1cb3e6(0x504)),_0x1f7d4e[_0x1cb3e6(0x43b)][_0x1cb3e6(0x6c2)](_0x1cb3e6(0x603)),_0x1f7d4e[_0x1cb3e6(0x43b)][_0x1cb3e6(0x6c2)]('flex-direction'),_0x1f7d4e[_0x1cb3e6(0x43b)][_0x1cb3e6(0x6c2)](_0x25a678[_0x1cb3e6(0x2a1)]),_0x1f7d4e[_0x1cb3e6(0x43b)][_0x1cb3e6(0x6c2)]('overflow'),_0x1f7d4e['style']['removeProperty'](_0x25a678[_0x1cb3e6(0x61b)]),delete _0x1f7d4e['dataset'][_0x1cb3e6(0x184)];},_0x1bbbc7=()=>{const _0x34fc06=_0xfa7e77,_0x9db632={'rhqym':'mp-emoji-toggle'},_0xd3da85=_0x1f7d4e[_0x34fc06(0x100)](_0x34fc06(0x14a))||document,_0x208ea9=Array[_0x34fc06(0x3e0)](_0xd3da85['querySelectorAll'](_0x1f44c6['mgZot']))['filter'](_0x295f63=>{const _0x44b343=_0x34fc06;if(!(_0x295f63 instanceof HTMLElement)||_0x1f7d4e['contains'](_0x295f63))return![];const _0x312ffc=(_0x295f63['id']||'')[_0x44b343(0x35c)](),_0x158a7f=(_0x295f63['className']||'')['toString']()['toLowerCase'](),_0x3057fa=((_0x295f63['getAttribute']('aria-label')||'')+'\x20'+(_0x295f63['title']||''))['toLowerCase']();return _0x295f63[_0x44b343(0x15c)]['contains'](_0x9db632[_0x44b343(0x32f)])||_0x312ffc['includes'](_0x44b343(0x2eb))||_0x158a7f[_0x44b343(0x26a)]('emoji')||_0x3057fa[_0x44b343(0x26a)](_0x44b343(0x2eb));});return _0x208ea9[_0x34fc06(0x426)](_0x59ceaa=>_0x59ceaa[_0x34fc06(0x5d9)](_0x34fc06(0x192))===_0x34fc06(0x6c4))||_0x208ea9[0x0]||null;},_0x3ef7a9=()=>{const _0x33b8d6=_0xfa7e77;delete _0x1f7d4e[_0x33b8d6(0x664)][_0x33b8d6(0x44a)],_0x1f7d4e['dataset']['mpForceClosed']=_0x33b8d6(0x6c4),_0x25a678['ZRbRO'](_0x15d4a3),_0x1e0da8(),Array['from'](_0x1f7d4e['children'])['forEach'](_0x294335=>{const _0x5e041a=_0x33b8d6;_0x294335 instanceof HTMLElement&&_0x294335!==_0x1bb4b0&&_0x294335[_0x5e041a(0x43b)]['removeProperty'](_0x5e041a(0x504));});const _0x172088=_0x1bbbc7();_0x172088&&_0x172088[_0x33b8d6(0x5d9)](_0x33b8d6(0x192))==='true'&&_0x172088[_0x33b8d6(0x593)](),_0x1f7d4e[_0x33b8d6(0x43b)][_0x33b8d6(0x4c8)]('display',_0x33b8d6(0x25f),_0x33b8d6(0x4ac)),_0x1f7d4e[_0x33b8d6(0x43b)]['setProperty'](_0x33b8d6(0x603),'hidden',_0x25a678['ivaUv']),_0x1f7d4e['style']['setProperty'](_0x33b8d6(0x166),_0x33b8d6(0x25f),'important');},_0x22b423=()=>{const _0x3d27b5=_0xfa7e77,_0xa2489e='5|2|4|3|1|0'[_0x3d27b5(0x430)]('|');let _0x1378dc=0x0;while(!![]){switch(_0xa2489e[_0x1378dc++]){case'0':_0x1e0da8();continue;case'1':_0x1f7d4e[_0x3d27b5(0x43b)][_0x3d27b5(0x6c2)](_0x3d27b5(0x166));continue;case'2':delete _0x1f7d4e['dataset'][_0x3d27b5(0x196)];continue;case'3':_0x1f7d4e[_0x3d27b5(0x43b)][_0x3d27b5(0x6c2)](_0x1f44c6[_0x3d27b5(0x56b)]);continue;case'4':_0x1f7d4e[_0x3d27b5(0x43b)][_0x3d27b5(0x6c2)]('display');continue;case'5':delete _0x1f7d4e[_0x3d27b5(0x664)]['mpLockedLeft'];continue;}break;}},_0x3cb9cb=()=>{const _0x440d17=_0xfa7e77,_0x514879={'DjLfe':_0x1f44c6[_0x440d17(0x510)]},_0x38d5a6=_0x1bbbc7();if(!(_0x38d5a6 instanceof HTMLElement)||_0x38d5a6['dataset'][_0x440d17(0x1e1)])return;_0x38d5a6[_0x440d17(0x664)][_0x440d17(0x1e1)]='true',_0x38d5a6[_0x440d17(0x3bd)](_0x1f44c6[_0x440d17(0x1a7)],_0x297cfb=>{const _0x501ac5=_0x440d17;if(!_0x297cfb['isTrusted'])return;if(_0x290aae)return;_0x57d2c8(),_0x22b423(),_0x1f7d4e[_0x501ac5(0x43b)][_0x501ac5(0x4c8)]('visibility',_0x501ac5(0x595),'important'),_0x1f7d4e[_0x501ac5(0x43b)]['setProperty']('transform',_0x501ac5(0x25f),'important'),_0x1f7d4e[_0x501ac5(0x43b)][_0x501ac5(0x4c8)]('transition','none',_0x514879[_0x501ac5(0x683)]),_0x1f7d4e[_0x501ac5(0x43b)]['setProperty'](_0x501ac5(0x308),_0x501ac5(0x25f),_0x501ac5(0x4ac));},!![]),_0x38d5a6[_0x440d17(0x3bd)](_0x1f44c6['gjSbm'],()=>{const _0x43e537=_0x440d17;window[_0x43e537(0x699)](_0x374702,0x0),requestAnimationFrame(()=>requestAnimationFrame(_0x374702));});};_0x3cb9cb(),_0x1f7d4e['insertBefore'](_0x1cd6dd,_0x1f7d4e[_0xfa7e77(0x5e4)]),_0x1f7d4e[_0xfa7e77(0x4dd)](_0x48fe47,_0x1cd6dd[_0xfa7e77(0x6c5)]),_0x1f7d4e[_0xfa7e77(0x343)](_0xaf41b3),_0x1f7d4e[_0xfa7e77(0x664)]['mpIosEmojiBuilt']=_0xfa7e77(0x6c4),_0x15d4a3();}if(_0x1f7d4e[_0xfa7e77(0x664)]['mpDismissAnywhereBound']!=='true'){_0x1f7d4e['dataset'][_0xfa7e77(0x667)]=_0xfa7e77(0x6c4);const _0x1a5da5=()=>{const _0x3ed68a=_0xfa7e77,_0x3e320a=getComputedStyle(_0x1f7d4e);return _0x3e320a['display']!==_0x3ed68a(0x25f)&&_0x3e320a['visibility']!==_0x3ed68a(0x595)&&_0x3e320a['pointerEvents']!=='none'&&_0x1f7d4e[_0x3ed68a(0x664)]['mpForceClosed']!==_0x1f44c6[_0x3ed68a(0x3a5)]&&_0x1f7d4e[_0x3ed68a(0x664)][_0x3ed68a(0x20e)]===_0x3ed68a(0x6c4)&&_0x339b84(_0x1f7d4e);};document['addEventListener'](_0xfa7e77(0x5d7),()=>{const _0x17b3be=_0xfa7e77;_0x1f7d4e[_0x17b3be(0x664)]['mpWasOpenAtPointerDown']=_0x1a5da5()?_0x1f44c6['ZBPGb']:_0x1f44c6['DeCjV'];},!![]),document['addEventListener'](_0x25c293[_0xfa7e77(0x48f)],_0x459ac2=>{const _0x52ce15=_0xfa7e77,_0x21c633={'SsAoK':'emoji','BFnWC':function(_0x4e4c30,_0x505248){return _0x4e4c30===_0x505248;},'lACGU':_0x1f44c6[_0x52ce15(0x4f0)],'UAwgH':_0x1f44c6[_0x52ce15(0x2df)],'XuTfO':'aria-expanded'};if(_0x1f7d4e[_0x52ce15(0x664)][_0x52ce15(0x173)]!==_0x1f44c6[_0x52ce15(0x3a5)])return;_0x1f7d4e['dataset']['mpWasOpenAtPointerDown']=_0x52ce15(0x145);const _0x4195a6=_0x459ac2['target']instanceof Element?_0x459ac2[_0x52ce15(0x622)]:null,_0x5aea30=Boolean(_0x4195a6&&_0x4195a6[_0x52ce15(0x100)](_0x1f44c6['veQwJ']));if(_0x4195a6&&_0x1f7d4e[_0x52ce15(0x382)](_0x4195a6)&&!_0x5aea30)return;window[_0x52ce15(0x699)](()=>{const _0x695b8a=_0x52ce15;if(_0x21c633[_0x695b8a(0x1d1)](_0x1f7d4e['dataset'][_0x695b8a(0x196)],'true'))return;_0x1f7d4e['dataset']['mpForceClosed']=_0x695b8a(0x6c4),delete _0x1f7d4e[_0x695b8a(0x664)][_0x695b8a(0x44a)],_0x1f7d4e['style'][_0x695b8a(0x4c8)](_0x21c633[_0x695b8a(0x6d8)],'none',_0x695b8a(0x4ac)),_0x1f7d4e[_0x695b8a(0x43b)][_0x695b8a(0x4c8)](_0x695b8a(0x603),_0x695b8a(0x595),_0x695b8a(0x4ac)),_0x1f7d4e[_0x695b8a(0x43b)]['setProperty'](_0x695b8a(0x166),_0x695b8a(0x25f),'important');const _0x45eb42=_0x1f7d4e[_0x695b8a(0x100)](_0x21c633[_0x695b8a(0x635)])||document,_0x58a4f4=Array['from'](_0x45eb42[_0x695b8a(0x5e5)]('.mp-emoji-toggle,\x20button,\x20[role=\x22button\x22]'))['find'](_0x429c85=>{const _0x155ba8=_0x695b8a;if(!(_0x429c85 instanceof HTMLElement)||_0x1f7d4e['contains'](_0x429c85))return![];const _0x480bba=(_0x429c85['id']||'')['toLowerCase'](),_0x2a3817=(_0x429c85[_0x155ba8(0x1b0)]||'')['toString']()['toLowerCase'](),_0x57b3b1=((_0x429c85['getAttribute'](_0x155ba8(0x465))||'')+'\x20'+(_0x429c85['title']||''))[_0x155ba8(0x35c)]();return _0x429c85[_0x155ba8(0x15c)][_0x155ba8(0x382)](_0x155ba8(0x50b))||_0x480bba['includes'](_0x155ba8(0x2eb))||_0x2a3817[_0x155ba8(0x26a)](_0x21c633[_0x155ba8(0x36a)])||_0x57b3b1[_0x155ba8(0x26a)]('emoji');});if(_0x58a4f4){const _0x57789d=Boolean(_0x4195a6&&_0x58a4f4['contains'](_0x4195a6));if(!_0x57789d&&_0x58a4f4[_0x695b8a(0x5d9)]('aria-expanded')===_0x695b8a(0x6c4))_0x58a4f4['click']();_0x58a4f4[_0x695b8a(0x29f)](_0x21c633[_0x695b8a(0x45e)],_0x695b8a(0x145));}},0x0);},!![]);}_0x1f7d4e['dataset'][_0xfa7e77(0x1f1)]=_0xfa7e77(0x6c4);const _0x246bb7=_0x1f7d4e[_0xfa7e77(0x5e5)](_0xfa7e77(0x47f))[_0xfa7e77(0x3d1)],_0x21247e=_0x1f7d4e['querySelector'](_0xfa7e77(0x336));if(_0x21247e&&_0x1f7d4e[_0xfa7e77(0x664)]['mpEmojiTab']===_0x25c293['bFDXY']&&String(_0x246bb7)!==(_0x1f7d4e[_0xfa7e77(0x664)]['mpGameEmojiCount']||'')){const _0x3e6546=_0x1f7d4e['querySelector'](_0x25c293['ENHRf']);if(_0x3e6546)_0x3e6546[_0xfa7e77(0x593)]();}_0x1f7d4e[_0xfa7e77(0x5e5)]('.mp-emoji-heading')[_0xfa7e77(0x36d)](_0x34eac9=>{const _0xe2103b=_0xfa7e77;_0x34eac9 instanceof HTMLElement&&_0x34eac9['style'][_0xe2103b(0x4c8)](_0xe2103b(0x504),_0xe2103b(0x25f),_0x1f44c6['DGErX']);});const _0x529064=Boolean(_0x1f7d4e[_0xfa7e77(0x100)](_0xfa7e77(0x46e))),_0x2465c7=_0x529064?Math[_0xfa7e77(0x5e1)](0x122,window['innerWidth']-0x18):Math[_0xfa7e77(0x5e1)](0x140,_0x25c293['MOAzu'](window['innerWidth'],0x18)),_0x4f6391=_0x529064?Math['min'](0x104,window[_0xfa7e77(0x64b)]-0x30):Math['min'](0x12c,window[_0xfa7e77(0x64b)]-0x20);_0x323333(_0x1f7d4e,_0xfa7e77(0x512),'border-box'),_0x323333(_0x1f7d4e,_0xfa7e77(0x459),Math['max'](0xc8,_0x2465c7)+'px'),_0x25c293[_0xfa7e77(0x511)](_0x323333,_0x1f7d4e,_0xfa7e77(0x54f),Math['max'](0xc8,_0x2465c7)+'px'),_0x323333(_0x1f7d4e,_0xfa7e77(0x2b3),Math[_0xfa7e77(0x105)](0xb4,_0x4f6391)+'px'),_0x323333(_0x1f7d4e,_0xfa7e77(0x2d8),Math['max'](0xb4,_0x4f6391)+'px'),_0x323333(_0x1f7d4e,_0xfa7e77(0x504),_0x25c293[_0xfa7e77(0x12d)]),_0x25c293[_0xfa7e77(0x431)](_0x323333,_0x1f7d4e,'flex-direction',_0xfa7e77(0x236)),_0x323333(_0x1f7d4e,'overflow',_0xfa7e77(0x595)),_0x323333(_0x1f7d4e,_0x25c293[_0xfa7e77(0x10e)],'0'),_0x323333(_0x1f7d4e,'transition',_0x25c293['rhArL']),_0x323333(_0x1f7d4e,_0x25c293[_0xfa7e77(0x2da)],'none'),_0x25c293[_0xfa7e77(0x229)](_0x323333,_0x1f7d4e,'margin-left','0'),_0x323333(_0x1f7d4e,'margin-right','0'),_0x323333(_0x1f7d4e,_0x25c293[_0xfa7e77(0x691)],'none'),_0x323333(_0x1f7d4e,_0xfa7e77(0x67c),_0xfa7e77(0x604)),_0x5c4ecc(_0x1f7d4e);_0x1f7d4e['dataset'][_0xfa7e77(0x196)]!==_0x25c293[_0xfa7e77(0x328)]&&(_0x323333(_0x1f7d4e,_0x25c293[_0xfa7e77(0x12e)],_0x25c293['tRPZJ']),!window['__MP_EMOJI_BANNER_SHOWN__']&&_0x25c293['sRqcR'](_0x1c6a85,_0x1f7d4e)&&requestAnimationFrame(()=>{_0x1c6a85(_0x1f7d4e)&&_0x339b84(_0x1f7d4e)&&_0x31d4f6(_0x1f7d4e,'__MP_EMOJI_BANNER_SHOWN__');}));const _0x47bcce=!![];_0x1f7d4e[_0xfa7e77(0x664)]['mpEmojiTab']='all',_0x1f7d4e[_0xfa7e77(0x5e5)](_0xfa7e77(0x6d0))['forEach'](_0x23b9ae=>_0x23b9ae['remove']()),_0x1bca65(_0x1f7d4e,!![]),Array[_0xfa7e77(0x3e0)](_0x1f7d4e['children'])[_0xfa7e77(0x36d)](_0x50aa79=>{const _0x1060b4=_0xfa7e77;if(!(_0x50aa79 instanceof HTMLElement))return;if(_0x50aa79===_0x1cd6dd||_0x50aa79===_0x48fe47||_0x50aa79===_0xaf41b3)return;_0x25a678[_0x1060b4(0x4c6)](_0x323333,_0x50aa79,'display','none');}),_0x323333(_0x1f7d4e,'background',_0x5337d0),_0x25c293[_0xfa7e77(0x148)](_0x323333,_0x1f7d4e,_0xfa7e77(0x1a2),_0x5337d0),_0x323333(_0x1f7d4e,_0xfa7e77(0x352),_0x26578d);_0x1cd6dd&&(_0x1cd6dd[_0xfa7e77(0x43b)]['color']=_0x26578d,_0x1cd6dd['style'][_0xfa7e77(0x504)]=_0x47bcce?_0xfa7e77(0x42e):_0xfa7e77(0x25f),_0x1cd6dd[_0xfa7e77(0x43b)][_0xfa7e77(0x2e8)]=_0xfa7e77(0x645),_0x1cd6dd['style'][_0xfa7e77(0x33f)]='6px',_0x1cd6dd['style'][_0xfa7e77(0x62b)]=_0x25c293[_0xfa7e77(0x46a)],_0x1cd6dd[_0xfa7e77(0x43b)]['background']=_0x153bea,_0x1cd6dd[_0xfa7e77(0x43b)][_0xfa7e77(0x498)]='1px\x20solid\x20'+_0x25c293[_0xfa7e77(0x4d7)](_0x439ca6));if(_0x3ae981){if(_0x3ae981['placeholder']!==_0xfa7e77(0x535))_0x3ae981['placeholder']=_0xfa7e77(0x535);if(_0x3ae981['getAttribute']('aria-label')!=='Search...')_0x3ae981['setAttribute']('aria-label',_0xfa7e77(0x535));_0x323333(_0x3ae981,_0x25c293['HQWSG'],'1'),_0x323333(_0x3ae981,'min-width','0'),_0x323333(_0x3ae981,'padding',_0x25c293[_0xfa7e77(0x329)]),_0x323333(_0x3ae981,_0xfa7e77(0x23a),_0xfa7e77(0x637)),_0x323333(_0x3ae981,_0xfa7e77(0x724),_0xfa7e77(0x338)),_0x323333(_0x3ae981,_0xfa7e77(0x658),_0xfa7e77(0x381)+_0x439ca6()),_0x323333(_0x3ae981,_0xfa7e77(0x41c),_0x257863),_0x323333(_0x3ae981,_0x25c293[_0xfa7e77(0x1e9)],_0x257863),_0x323333(_0x3ae981,_0x25c293[_0xfa7e77(0x1b5)],_0x26578d),_0x323333(_0x3ae981,'-webkit-text-fill-color',_0x26578d),_0x25c293['zQuSk'](_0x323333,_0x3ae981,_0x25c293['EBCJN'],_0x26578d),_0x323333(_0x3ae981,_0xfa7e77(0x6f5),_0xfa7e77(0x25f)),_0x323333(_0x3ae981,'box-shadow','none');}if(_0x15f7c7){const _0x54961e=_0xfa7e77(0x577)+_0x439ca6()+_0xfa7e77(0x3fa)+_0x257863+';color:'+_0x26578d+';cursor:pointer;box-shadow:none;',_0x693e75=document[_0xfa7e77(0x1a4)]('span')[_0xfa7e77(0x43b)];_0x693e75[_0xfa7e77(0x13b)]=_0x54961e;if(_0x15f7c7['style'][_0xfa7e77(0x13b)]!==_0x693e75['cssText'])_0x15f7c7['style'][_0xfa7e77(0x13b)]=_0x54961e;}Array[_0xfa7e77(0x3e0)](_0x1f7d4e[_0xfa7e77(0x43c)])[_0xfa7e77(0x36d)](_0x2907e0=>{const _0x36a1e4=_0xfa7e77;if(!_0x25a678[_0x36a1e4(0x56d)](_0x2907e0,HTMLElement))return;if(_0x2907e0===_0x1cd6dd||_0x2907e0===_0x48fe47||_0x2907e0===_0xaf41b3)return;!_0x47bcce&&(_0x2907e0[_0x36a1e4(0x43b)]['removeProperty'](_0x36a1e4(0x146)),_0x2907e0['style'][_0x36a1e4(0x6c2)]('margin-right'),_0x2907e0[_0x36a1e4(0x43b)][_0x36a1e4(0x6c2)](_0x36a1e4(0x70d)),_0x2907e0['style'][_0x36a1e4(0x6c2)]('transform'),_0x323333(_0x2907e0,_0x25a678['pOwzL'],_0x36a1e4(0x6aa)),_0x323333(_0x2907e0,'box-sizing',_0x36a1e4(0x485)));}),_0x25c293[_0xfa7e77(0x5da)](_0x323333,_0x1f7d4e,_0xfa7e77(0x146),'0'),_0x25c293[_0xfa7e77(0x297)](_0x323333,_0x1f7d4e,_0xfa7e77(0x1bb),'0'),_0x323333(_0x1f7d4e,_0x25c293['peLJh'],_0x25c293[_0xfa7e77(0x128)]),_0x1f7d4e[_0xfa7e77(0x5e5)](_0xfa7e77(0x701))[_0xfa7e77(0x36d)](_0x27e639=>{const _0x5cb688=_0xfa7e77;if(!_0x1f44c6[_0x5cb688(0x298)](_0x27e639,HTMLElement))return;if(_0x27e639[_0x5cb688(0x15c)][_0x5cb688(0x382)](_0x5cb688(0x210)))return;if(_0x27e639[_0x5cb688(0x100)]('.mp-emoji-search-wrap,\x20.mp-emoji-cat-bar'))return;const _0x45a637=(_0x27e639['textContent']||'')[_0x5cb688(0x1f0)]();if(!_0x45a637)return;const _0x3d9dd4=_0x27e639[_0x5cb688(0x15c)]['contains'](_0x5cb688(0x152))||_0x1f44c6[_0x5cb688(0x143)](Boolean,_0x27e639[_0x5cb688(0x100)](_0x5cb688(0x336)))||/\p{Emoji}/u[_0x5cb688(0x2dc)](_0x45a637);_0x3d9dd4&&(_0x323333(_0x27e639,_0x5cb688(0x41c),_0x1f44c6[_0x5cb688(0x2ae)]),_0x323333(_0x27e639,_0x5cb688(0x1a2),_0x5cb688(0x660)),_0x323333(_0x27e639,_0x5cb688(0x546),_0x5cb688(0x25f)),_0x323333(_0x27e639,_0x5cb688(0x658),_0x5cb688(0x25f)),_0x323333(_0x27e639,_0x5cb688(0x6f5),_0x5cb688(0x25f)),_0x1f44c6[_0x5cb688(0x482)](_0x323333,_0x27e639,_0x5cb688(0x60c),'none'),_0x27e639[_0x5cb688(0x29f)](_0x1f44c6[_0x5cb688(0x149)],''));}),_0x48fe47&&(_0x48fe47[_0xfa7e77(0x43b)]['color']=_0x26578d,_0x48fe47[_0xfa7e77(0x43b)][_0xfa7e77(0x504)]=_0x47bcce?_0xfa7e77(0x42e):'none',_0x48fe47[_0xfa7e77(0x43b)]['flexWrap']=_0xfa7e77(0x17e),_0x48fe47[_0xfa7e77(0x43b)][_0xfa7e77(0x33f)]='4px',_0x48fe47[_0xfa7e77(0x43b)]['padding']=_0xfa7e77(0x26d),_0x48fe47['style'][_0xfa7e77(0x41c)]=_0x153bea,_0x48fe47[_0xfa7e77(0x43b)][_0xfa7e77(0x498)]='1px\x20solid\x20'+_0x439ca6(),_0x48fe47[_0xfa7e77(0x5e5)](_0xfa7e77(0x370))['forEach'](_0x4846a6=>{const _0x20376b=_0xfa7e77,_0x5c88d9=_0x1f44c6[_0x20376b(0x1f2)](_0x4846a6['dataset']['active'],'true');_0x4846a6['style']['backgroundColor']=_0x5c88d9?_0xd33392:_0x257863,_0x4846a6[_0x20376b(0x43b)]['color']=_0x26578d,_0x4846a6['style'][_0x20376b(0x658)]=_0x20376b(0x381)+_0x439ca6(),_0x4846a6[_0x20376b(0x43b)]['borderRadius']='6px';})),_0xaf41b3&&(_0xaf41b3[_0xfa7e77(0x43b)][_0xfa7e77(0x4c8)](_0xfa7e77(0x504),_0xfa7e77(0x154),_0xfa7e77(0x4ac)),_0xaf41b3['style'][_0xfa7e77(0x6bd)]='repeat(6,minmax(0,1fr))',_0xaf41b3[_0xfa7e77(0x43b)][_0xfa7e77(0x219)]=_0xfa7e77(0x25f),_0xaf41b3['style']['gridAutoRows']='min-content',_0xaf41b3[_0xfa7e77(0x43b)]['gridAutoFlow']=_0x25c293[_0xfa7e77(0x2ea)],_0xaf41b3['style']['flex']=_0xfa7e77(0x704),_0xaf41b3['style']['minHeight']='0',_0xaf41b3['style']['gap']=_0xfa7e77(0x6bb),_0xaf41b3[_0xfa7e77(0x43b)]['padding']=_0x25c293[_0xfa7e77(0x3d2)],_0xaf41b3['style'][_0xfa7e77(0x646)]=_0x25c293[_0xfa7e77(0x300)],_0xaf41b3[_0xfa7e77(0x43b)][_0xfa7e77(0x2b3)]=_0xfa7e77(0x6aa),_0xaf41b3['style']['overflowY']='auto',_0xaf41b3['style'][_0xfa7e77(0x720)]=_0xfa7e77(0x5fd),_0xaf41b3[_0xfa7e77(0x43b)][_0xfa7e77(0x41c)]=_0x153bea);});},_0x486193=()=>{const _0xb46d31=_0x54b7d9,_0xf8e96d=document['querySelector']('#player-hud-card\x20>\x20.mp-nav-count');if(!(_0xf8e96d instanceof HTMLElement))return;const _0x417b5f=_0x324afc[_0xb46d31(0x6ff)](_0x5d49c6)?_0x324afc['GzvPe']:_0x2a6b01();_0x324afc[_0xb46d31(0x384)](_0x323333,_0xf8e96d,_0xb46d31(0x2ba),_0xb46d31(0x388)),_0x323333(_0xf8e96d,'border-width',_0x324afc['hvCqW']),_0x323333(_0xf8e96d,_0xb46d31(0x1a8),_0x417b5f),_0x323333(_0xf8e96d,'color','#FFFFFF'),_0x323333(_0xf8e96d,_0xb46d31(0x4b6),'#FFFFFF'),_0x324afc['ZPGae'](_0x323333,_0xf8e96d,'text-shadow',_0xb46d31(0x25f));},_0x173e04=()=>{const _0x22b567=_0x54b7d9,_0x5805d7=document['getElementById'](_0x22b567(0x5d5)),_0x54ea39=document[_0x22b567(0x4e1)](_0x324afc['HIXDo']);if(!_0x5805d7||!_0x54ea39)return;const _0x1eb1dd=_0x5805d7[_0x22b567(0x661)]();if(!_0x1eb1dd[_0x22b567(0x459)]||!_0x1eb1dd['height'])return;const _0x35f5f1=0x8;_0x323333(_0x54ea39,'position',_0x22b567(0x40e)),_0x323333(_0x54ea39,_0x324afc[_0x22b567(0x4a7)],Math[_0x22b567(0x468)](_0x1eb1dd[_0x22b567(0x67c)]+_0x35f5f1)+'px'),_0x323333(_0x54ea39,_0x324afc[_0x22b567(0x179)],Math[_0x22b567(0x468)](_0x1eb1dd['top'])+'px'),_0x323333(_0x54ea39,'right','auto'),_0x323333(_0x54ea39,_0x22b567(0x195),_0x22b567(0x604)),_0x323333(_0x54ea39,'margin','0'),_0x323333(_0x54ea39,_0x22b567(0x406),_0x22b567(0x25f)),_0x323333(_0x54ea39,_0x324afc[_0x22b567(0x290)],'1000');},_0x887ba0=[_0x54b7d9(0x654),_0x324afc['AnXCE'],'#'+_0x370e64,'#'+_0xce46fb,'#'+_0x597454,'#'+_0x42e76b,_0x54b7d9(0xfb),_0x54b7d9(0x5e0),_0x54b7d9(0x330),'#currency-hud',_0x324afc[_0x54b7d9(0x131)],_0x54b7d9(0x728),'#corner-tools',_0x54b7d9(0x4e6),_0x54b7d9(0x443),'#places-panel','#mailbox-button',_0x54b7d9(0x42d),_0x54b7d9(0x2ef),'#my-rooms-button',_0x54b7d9(0x335),'#edit-bar','#edit-items',_0x54b7d9(0x194),'#edit-bar-title',_0x324afc['PcZOZ'],'#pad-remove-item',_0x54b7d9(0x4c2),_0x54b7d9(0x5c9),'#pad-spawn-hint',_0x54b7d9(0x5ff),_0x54b7d9(0x118),'#hud-xp-fill',_0x54b7d9(0x620),_0x54b7d9(0x551),_0x324afc[_0x54b7d9(0x703)],_0x54b7d9(0x19d),_0x324afc[_0x54b7d9(0x180)],_0x54b7d9(0x6de),_0x54b7d9(0x653),'.mp-emoji-panel',_0x54b7d9(0x3a7),_0x324afc[_0x54b7d9(0x61a)],'[data-mp-locked-notice]'][_0x54b7d9(0x6ae)](',\x20'),_0x2b80fe=_0x54b7d9(0x136);let _0x3fde47=new WeakMap(),_0x2c386c=new Set(),_0xe45003=0x0,_0x4f71b9=null;const _0x439c8f=new WeakSet(),_0x278fda=new WeakSet(),_0x144568=()=>{const _0xbba19=_0x54b7d9;if(!_0x4f71b9){if(_0x25c293['iXIDo'](typeof _0x170152,'function'))return;_0x4f71b9=new MutationObserver(_0x170152);}const _0x51e9f6=Array[_0xbba19(0x3e0)](document['querySelectorAll'](_0x887ba0));_0x51e9f6['forEach'](_0x34fa15=>{const _0x58b280=_0xbba19;for(let _0x584242=_0x34fa15[_0x58b280(0x3a9)];_0x584242;_0x584242=_0x584242['parentElement']){if(_0x278fda['has'](_0x584242)||_0x439c8f['has'](_0x584242))continue;_0x278fda['add'](_0x584242),_0x4f71b9[_0x58b280(0x394)](_0x584242,{'attributes':!![],'attributeFilter':[_0x58b280(0x43b)]});}}),_0x51e9f6[_0xbba19(0x36d)](_0x11b84a=>{const _0x182430=_0xbba19;if(_0x439c8f['has'](_0x11b84a))return;_0x439c8f['add'](_0x11b84a),_0x4f71b9[_0x182430(0x394)](_0x11b84a,{'attributes':!![],'subtree':!![],'attributeFilter':[_0x182430(0x43b)]});});},_0x52ab4a=()=>{const _0x3a1b82=_0x54b7d9;_0x3fde47=new WeakMap(),_0x275fba=new WeakMap(),_0x2c386c=new Set(),document[_0x3a1b82(0x5e5)](_0x887ba0)[_0x3a1b82(0x36d)](_0x15aff0=>{const _0x1bf975=_0x3a1b82;for(let _0x139283=_0x15aff0[_0x1bf975(0x3a9)];_0x139283&&!_0x2c386c[_0x1bf975(0x5a7)](_0x139283);_0x139283=_0x139283[_0x1bf975(0x3a9)])_0x2c386c[_0x1bf975(0x225)](_0x139283);}),_0xe45003=performance[_0x3a1b82(0x312)]();if(_0x4f71b9)_0x144568();},_0x363d02=_0x1b61b5=>{const _0x2b6f1e=_0x54b7d9;let _0x5ec39c=_0x3fde47[_0x2b6f1e(0x21a)](_0x1b61b5);return _0x5ec39c===undefined&&(_0x5ec39c=_0x2c386c[_0x2b6f1e(0x5a7)](_0x1b61b5)||Boolean(_0x1b61b5[_0x2b6f1e(0x100)](_0x887ba0)),_0x3fde47[_0x2b6f1e(0x2d9)](_0x1b61b5,_0x5ec39c)),_0x5ec39c;};let _0x275fba=new WeakMap();const _0x1c4c96=_0x58a67c=>{const _0x4c0eef=_0x54b7d9;let _0x40e100=_0x275fba[_0x4c0eef(0x21a)](_0x58a67c);return _0x40e100===undefined&&(_0x40e100=Boolean(_0x58a67c[_0x4c0eef(0x100)](_0x887ba0)),_0x275fba['set'](_0x58a67c,_0x40e100)),_0x40e100;};let _0x42f4c0=new WeakMap();const _0x135d79=_0x5f2948=>{const _0x4d69d7=_0x54b7d9;let _0x23046b=_0x42f4c0[_0x4d69d7(0x21a)](_0x5f2948);return _0x23046b===undefined&&(_0x23046b=_0x5f2948[_0x4d69d7(0x306)](_0x476bf6),_0x42f4c0['set'](_0x5f2948,_0x23046b)),_0x23046b;},_0x9c7757=(_0xac5156={})=>{const _0x4d9532=_0x54b7d9;if(_0x270d15)return;_0x270d15=!![],_0x1faa8b=performance['now']();try{_0x1c555f();performance[_0x4d9532(0x312)]()-_0xe45003>0x1f4&&(_0x52ab4a(),_0x42f4c0=new WeakMap());_0x110400(),_0x324afc['uEqsd'](_0x220a1b);const _0x13a23d=!_0x2f5294;_0x324afc['FyGDB'](_0x1c555f);if(_0x438a9a())_0x1b1eb0();_0x324afc[_0x4d9532(0x53e)](_0x43d80f),_0x324afc[_0x4d9532(0x23e)](_0x577d37),_0x10d980(),_0x396508(),_0x575604(),_0x324afc[_0x4d9532(0x4fd)](_0x55d401),_0x49928f(),_0x32408d(),_0x2f5f74(_0xac5156),_0x374702(),_0x324afc['FyGDB'](_0x193c39),_0x173e04(),_0x486193(),_0x13a23d&&(_0x2f5294=!![],_0x454b45());}finally{_0x270d15=![];}};if(_0x37e266!=='left'&&_0x37e266!==_0x54b7d9(0x195))_0x37e266=_0x54b7d9(0x70d);_0x504e55(),_0x324afc['vTXQH'](_0x9c7757,{'measureCards':!![]});let _0x3fee1f=null,_0x18c855=null,_0x4e4766={};const _0xa2f560=(_0x2947ed={},_0x361ab1=0x50,_0x172778=![])=>{const _0x869356=_0x54b7d9,_0x31fce6={'ruWIB':function(_0x19fc70,_0x3d2c79){const _0x37ba51=_hxa_0x4324;return _0x324afc[_0x37ba51(0x68a)](_0x19fc70,_0x3d2c79);}};if(_0x270d15)return;_0x4e4766={'measureCards':Boolean(_0x4e4766[_0x869356(0x350)]||_0x2947ed['measureCards'])};const _0xa7f5d6=performance['now']();!_0x18c855&&(_0x375e36=_0xa7f5d6,_0x30e13c=_0x324afc['gSZmo'](_0x172778,_0x869356(0x33e)));if(_0x172778===_0x869356(0x33e)&&_0x18c855&&!_0x30e13c)return;if(_0x172778!=='quiet')_0x30e13c=![];let _0x1de766=_0x324afc['JIgng'](_0xa7f5d6,_0x361ab1);_0x172778===!![]&&(_0x1de766=Math[_0x869356(0x105)](_0x1de766,_0x1faa8b+0xfa),_0x1de766=Math['min'](_0x1de766,_0x375e36+0x3e8));if(_0x18c855)clearTimeout(_0x18c855);_0x18c855=setTimeout(()=>{const _0x1a2588=_0x869356;_0x18c855=null;if(_0x3fee1f!==null)return;_0x3fee1f=_0x25c293[_0x1a2588(0x3b9)](requestAnimationFrame,()=>{_0x3fee1f=null;const _0x3031e2=_0x4e4766;_0x4e4766={},_0x31fce6['ruWIB'](_0x9c7757,_0x3031e2);});},Math[_0x869356(0x105)](0x0,_0x1de766-_0xa7f5d6));};let _0x529a33=null;window['addEventListener'](_0x54b7d9(0x5aa),()=>{_0x529a33===null&&(_0x529a33=requestAnimationFrame(()=>{_0x529a33=null,_0x374702();})),_0x33011b={'width':0x45,'height':0x2b},_0xd81c81={'width':0x0,'height':0x0},_0x4d82b8=!![],_0xa2f560({'measureCards':!![]},0x64);}),window['addEventListener'](_0x54b7d9(0x14c),()=>{const _0x4a3573=_0x54b7d9,_0x47ed6e=document['getElementById'](_0x248038),_0x4c5f48=document[_0x4a3573(0x4e1)](_0xce46fb);_0x270e00&&!_0x5089eb&&_0x47ed6e&&_0x4c5f48&&_0x5db444(_0x47ed6e,_0x4c5f48),_0x193c39();},{'capture':!![],'passive':!![]}),document['addEventListener']('fullscreenchange',()=>{_0x4d82b8=!![],_0xa2f560({'measureCards':!![]},0x32);});const _0x1e6584=_0x1e9db1=>{if(_0x1e9db1===_0x5089eb)return;_0x5089eb=_0x1e9db1;if(_0x5089eb)_0x326ecd=_0x270e00,_0x270e00=![];else _0x326ecd&&(_0x270e00=!![],_0x326ecd=![]);_0x9c7757({'force':!![]});};window[_0x54b7d9(0x3bd)](_0x54b7d9(0x1c5),_0x2c97c4=>{const _0x178d6f=_0x54b7d9;if(_0x324afc[_0x178d6f(0x68e)](_0x2c97c4['key'],_0x324afc[_0x178d6f(0x6bc)]))return;const _0x19f687=document['activeElement']&&document['activeElement']['tagName'];if(_0x324afc[_0x178d6f(0x405)](_0x19f687,_0x178d6f(0x5a9))||_0x19f687===_0x178d6f(0x62f)||_0x19f687===_0x178d6f(0x2bd))return;if(_0x45ebd8()===null){_0x1e6584(!_0x5089eb);return;}const _0x1c1535=()=>{const _0x596e8a=_0x45ebd8();if(_0x596e8a!==null)_0x1e6584(_0x596e8a);};[0x0,0x3c,0xb4,0x190,0x320][_0x178d6f(0x36d)](_0x3ffe1e=>window['setTimeout'](_0x1c1535,_0x3ffe1e));},!![]);let _0x117994=null;const _0x15c25f=new Set(),_0x28630d=new Set(),_0xc86485=_0x5c9ca7=>{const _0x16d1e9=_0x54b7d9;if(!(_0x5c9ca7 instanceof Element))return null;const _0x5b7225=_0x5c9ca7['matches'](_0x16d1e9(0x6b2))?_0x5c9ca7:_0x5c9ca7[_0x16d1e9(0x100)](_0x324afc['NeeOU']);if(!_0x5b7225||_0x47cbad(_0x5b7225))return null;return Array['from'](_0x5b7225[_0x16d1e9(0x43c)])['some'](_0x2efedf=>_0x2efedf['matches'](_0x16d1e9(0x12c)))?_0x5b7225:null;},_0x29e80e=_0x3766ef=>{const _0x4f3fdd=_0x54b7d9;if(!(_0x3766ef instanceof Element))return null;const _0x192c43=_0x3766ef['matches'](_0x4f3fdd(0x494))?_0x3766ef:_0x3766ef[_0x4f3fdd(0x100)](_0x25c293[_0x4f3fdd(0x2bb)]);return _0x192c43&&!_0x47cbad(_0x192c43)?_0x192c43:null;},_0x216e01=()=>{const _0x296bc8=_0x54b7d9,_0x25b30c={'mhnIu':function(_0x2eae44){return _0x2eae44();}};if(_0x324afc[_0x296bc8(0x68e)](_0x117994,null))return;_0x117994=_0x324afc['bLvzj'](requestAnimationFrame,()=>{const _0x249cdd=_0x296bc8;_0x117994=null;if(_0x270d15){_0x25b30c[_0x249cdd(0x18b)](_0x216e01);return;}const _0x52a868=Array['from'](_0x15c25f),_0x14a1fa=Array[_0x249cdd(0x3e0)](_0x28630d);_0x15c25f['clear'](),_0x28630d[_0x249cdd(0x1b7)](),_0x270d15=!![];try{_0x52a868['forEach'](_0x434a8d=>{const _0x1458a1=_0x249cdd;if(!_0x434a8d[_0x1458a1(0x4bb)])return;_0x575604(_0x434a8d),_0x32408d(_0x434a8d);}),_0x14a1fa['forEach'](_0x360d75=>{if(_0x360d75['isConnected'])_0x32408d(null,_0x360d75);});if(_0x14a1fa['some'](_0x2dbe94=>_0x2dbe94['isConnected']))_0x396508();}finally{_0x270d15=![];}if(_0x15c25f['size']||_0x28630d['size'])_0x216e01();});},_0x3f03cc=_0x3da186=>{const _0xc14acd=_0x54b7d9;if(!_0x3da186||!_0x3da186[_0xc14acd(0x4bb)])return;_0x15c25f[_0xc14acd(0x225)](_0x3da186),_0x216e01();},_0x220a95=_0xb8f6ea=>{const _0x414ff5=_0x54b7d9;if(!_0xb8f6ea||!_0xb8f6ea[_0x414ff5(0x4bb)])return;_0x28630d['add'](_0xb8f6ea),_0x324afc[_0x414ff5(0x4cc)](_0x216e01);},_0x170152=_0x2e4cfb=>{const _0x161b9d=_0x54b7d9;if(_0x25c293[_0x161b9d(0x5b9)](performance[_0x161b9d(0x312)]()-_0xe45003,0x7d0))_0x52ab4a();for(const _0x36bf4e of _0x2e4cfb){if(_0x36bf4e[_0x161b9d(0x32e)]==='childList'){let _0x160e4a=![];for(const _0x251ddb of _0x36bf4e[_0x161b9d(0x717)]){if(_0x251ddb instanceof Element)_0x3b1625(_0x251ddb),_0xadbaa7(_0x251ddb);else{if(_0x251ddb['nodeType']===0x3)_0x160e4a=!![];}}if(_0x160e4a&&_0x25c293[_0x161b9d(0x5ea)](_0x36bf4e[_0x161b9d(0x622)],Element))_0xadbaa7(_0x36bf4e[_0x161b9d(0x622)],!![]);}else _0x36bf4e['type']===_0x161b9d(0x373)&&_0x36bf4e[_0x161b9d(0x2c2)]!==_0x161b9d(0x43b)&&_0x36bf4e[_0x161b9d(0x2c2)]!==_0x161b9d(0x595)&&_0x36bf4e[_0x161b9d(0x2c2)]!==_0x161b9d(0x6cb)&&_0x5ae107(_0x36bf4e[_0x161b9d(0x622)]);}if(_0x270d15)return;let _0x54a6db=![],_0x2c1331=![],_0x441dd5=![],_0x41f796=![],_0x20c667=![];for(const _0x267069 of _0x2e4cfb){const _0x5af3ba=_0x267069[_0x161b9d(0x622)]instanceof Element?_0x267069[_0x161b9d(0x622)]:_0x267069[_0x161b9d(0x622)]['parentElement'];if(!_0x5af3ba)continue;if(_0x25c293['uQJwY'](_0x267069[_0x161b9d(0x32e)],_0x161b9d(0x1a1))){const _0xd32347=[..._0x267069['addedNodes'],..._0x267069[_0x161b9d(0x49d)]];if(!_0xd32347[_0x161b9d(0x15b)](_0x1317eb=>_0x1317eb['nodeType']===0x1)&&_0x5af3ba[_0x161b9d(0x100)](_0x2b80fe))continue;if(!_0x5af3ba[_0x161b9d(0x100)](_0x161b9d(0x6e6))&&!_0x25c293['oKXmF'](_0x1c4c96,_0x5af3ba)){const _0x5ccebf=_0xd32347['filter'](_0x5624c8=>_0x5624c8[_0x161b9d(0x1b8)]===0x1),_0x3dfb3d=_0x5ccebf[_0x161b9d(0x15b)](_0x149041=>_0x149041[_0x161b9d(0x306)](_0x887ba0)||_0x149041[_0x161b9d(0x1dc)](_0x887ba0));if(!_0x3dfb3d){let _0x2d6725=_0x5ccebf['length']>0x0;_0x267069[_0x161b9d(0x717)]['forEach'](_0x4432fb=>{const _0xbb6cde=_0x161b9d,_0x5b9f2a={'rXzwA':function(_0x238e51,_0x2f2c73){return _0x238e51(_0x2f2c73);}};if(_0x4432fb[_0xbb6cde(0x1b8)]!==0x1)return;const _0xc9448=_0x4432fb['matches'](_0xbb6cde(0x6b2))?[_0x4432fb]:Array[_0xbb6cde(0x3e0)](_0x4432fb[_0xbb6cde(0x5e5)]('.mp-bubble.mp-message-stack'));if(_0xc9448[_0xbb6cde(0x3d1)])_0x20c667=!![],_0xc9448[_0xbb6cde(0x36d)](_0x4b0bb6=>{const _0x549579=_0xbb6cde,_0x2187b8=_0x5b9f2a[_0x549579(0x64f)](_0xc86485,_0x4b0bb6);if(_0x2187b8)_0x5b9f2a['rXzwA'](_0x3f03cc,_0x2187b8);});else _0x2d6725=![];}),_0x267069[_0x161b9d(0x49d)][_0x161b9d(0x36d)](_0x374f64=>{const _0x1b2d43=_0x161b9d;if(_0x374f64['nodeType']===0x1&&!(_0x374f64[_0x1b2d43(0x306)](_0x25c293[_0x1b2d43(0x65b)])||_0x374f64[_0x1b2d43(0x1dc)](_0x1b2d43(0x6e6))))_0x2d6725=![];});if(!_0x2d6725)_0x2c1331=!![];continue;}}}if(_0x267069[_0x161b9d(0x32e)]===_0x25c293['JBWAL']&&_0x25c293[_0x161b9d(0x1de)](_0x267069['attributeName'],'class')&&!_0x363d02(_0x5af3ba)&&!_0x5af3ba[_0x161b9d(0x100)](_0x161b9d(0x6e6))){if(_0x135d79(_0x5af3ba))_0x21e80d(_0x5af3ba);_0x2c1331=!![];continue;}_0x267069['type']==='attributes'&&(_0x267069['attributeName']===_0x161b9d(0x43b)||_0x267069[_0x161b9d(0x2c2)]===_0x25c293[_0x161b9d(0x64c)])&&_0x5af3ba[_0x161b9d(0x306)]('#mp-emoji-picker,\x20.mp-emoji-picker,\x20.mp-emoji-panel,\x20.emoji-picker,\x20.emoji-panel')&&(_0x25c293['iXIDo'](_0x5af3ba['dataset']['mpFirstCenterPass'],_0x25c293['nnrQd'])||_0x267069[_0x161b9d(0x2c2)]==='class'&&_0x5af3ba[_0x161b9d(0x664)][_0x161b9d(0x20e)]===_0x161b9d(0x6c4)||_0x5af3ba[_0x161b9d(0x664)]['mpUserOpened']==='true'&&_0x5af3ba['dataset'][_0x161b9d(0x196)]!==_0x161b9d(0x6c4)&&_0x5af3ba['dataset'][_0x161b9d(0x4b0)]!==undefined&&(_0x5af3ba[_0x161b9d(0x43b)]['getPropertyValue'](_0x161b9d(0x70d))!==_0x5af3ba[_0x161b9d(0x664)][_0x161b9d(0x4b0)]||_0x5af3ba[_0x161b9d(0x43b)][_0x161b9d(0x6dd)]('top')!==_0x5af3ba['dataset']['mpPlacedTop']))&&(_0x5af3ba['dataset']['mpFirstCenterPass']=_0x25c293['nnrQd'],_0x41f796=!![]);if(_0x267069[_0x161b9d(0x32e)]===_0x161b9d(0x373)&&_0x267069[_0x161b9d(0x2c2)]===_0x25c293[_0x161b9d(0x277)]&&_0x5af3ba['closest'](_0x248d8d))continue;const _0x4df876=_0x29e80e(_0x5af3ba),_0x546a18=_0x5af3ba['id']===_0x370e64||_0x25c293['wtCQr'](_0x5af3ba['id'],_0xce46fb)||_0x5af3ba['id']===_0x597454||_0x25c293[_0x161b9d(0x2b5)](_0x5af3ba['id'],_0x42e76b)||_0x5af3ba['id']===_0x161b9d(0x3ac)||_0x5af3ba[_0x161b9d(0x100)]('#'+_0x597454+_0x161b9d(0x1bf)+_0x42e76b+_0x161b9d(0x641)+_0x370e64+_0x161b9d(0x1bf)+_0xce46fb)||_0x5af3ba['id']===_0x161b9d(0x34a)&&_0x5af3ba['dataset']?.['mpIsDragging']===_0x161b9d(0x6c4);if(_0x546a18)continue;if(_0x267069['type']===_0x161b9d(0x373)&&_0x267069[_0x161b9d(0x2c2)]==='style'){const _0x307b1c=_0xc86485(_0x5af3ba);if(_0x307b1c||_0x4df876)continue;}let _0x3632dd=![];if(_0x4df876){_0x220a95(_0x4df876),_0x3632dd=!![];if(_0x267069['type']===_0x161b9d(0x1a1)&&_0x267069['addedNodes'][_0x161b9d(0x3d1)])_0x20c667=!![];}const _0x351f46=_0xc86485(_0x5af3ba);_0x351f46&&(_0x3f03cc(_0x351f46),_0x3632dd=!![]);_0x267069[_0x161b9d(0x32e)]===_0x161b9d(0x1a1)&&(_0x5af3ba[_0x161b9d(0x100)](_0x161b9d(0x6b2))&&(_0x20c667=!![]),_0x267069[_0x161b9d(0x717)][_0x161b9d(0x36d)](_0x4058c8=>{const _0x4800eb=_0x161b9d;if(!(_0x4058c8 instanceof Element))return;(_0x4058c8['matches']('.mp-bubble.mp-message-stack')||_0x4058c8['querySelector'](_0x4800eb(0x6b2)))&&(_0x20c667=!![]);(_0x4058c8[_0x4800eb(0x306)](_0x4800eb(0x6f9))||_0x4058c8['querySelector'](_0x25c293['yRIXm']))&&(_0x441dd5=!![]);const _0x1064ef=_0x29e80e(_0x4058c8);if(_0x1064ef)_0x220a95(_0x1064ef),_0x3632dd=!![];else _0x4df876&&(_0x220a95(_0x4df876),_0x3632dd=!![]);const _0x521058=_0xc86485(_0x4058c8);if(_0x521058)_0x25c293['rXfdl'](_0x3f03cc,_0x521058),_0x3632dd=!![];else{if(_0x4058c8[_0x4800eb(0x306)](_0x4800eb(0x12c))){const _0x101b90=_0xc86485(_0x4058c8[_0x4800eb(0x3a9)]);_0x101b90&&(_0x3f03cc(_0x101b90),_0x3632dd=!![]);}}}));if(!_0x3632dd)_0x54a6db=!![];}if(_0x20c667)_0x25c293['uiLeJ'](_0x396508);if(_0x441dd5||_0x41f796)_0x25c293['PvVVV'](_0x374702);if(_0x54a6db)_0xa2f560({},0x5a,!![]);else{if(_0x2c1331)_0xa2f560({},0x190,_0x25c293[_0x161b9d(0x39d)]);}},_0x2ebf56=new MutationObserver(_0x170152);_0x2ebf56[_0x54b7d9(0x394)](document['documentElement'],{'childList':!![],'subtree':!![],'attributes':!![],'attributeFilter':[_0x324afc['IZAKh'],'hidden','aria-hidden','id',_0x324afc[_0x54b7d9(0x413)],_0x54b7d9(0x497),_0x54b7d9(0x67b),_0x54b7d9(0x3cf)]}),_0x324afc['ZSirG'](_0x144568);let _0x156da8=_0x324afc['IUCUB'](setInterval,()=>{const _0x40e9b1=_0x54b7d9,_0x45af67=document['getElementById'](_0x40e9b1(0x211)),_0x4fb737=document[_0x40e9b1(0x4e1)]('corner-tools-toggle');if(_0x324afc[_0x40e9b1(0x19f)](!_0x45af67,!_0x4fb737))return;clearInterval(_0x156da8),_0x156da8=null,_0xa2f560({},0x0);},0xfa);window['addEventListener'](_0x54b7d9(0x5aa),_0x173e04,{'passive':!![]}),document[_0x54b7d9(0x3bd)]('click',_0x1bc3c7=>{const _0x3aa0b1=_0x54b7d9;if(_0x270d15)return;if(_0x1bc3c7[_0x3aa0b1(0x622)]&&_0x1bc3c7[_0x3aa0b1(0x622)][_0x3aa0b1(0x100)]&&_0x1bc3c7[_0x3aa0b1(0x622)][_0x3aa0b1(0x100)]('#'+_0x370e64+_0x3aa0b1(0x1bf)+_0xce46fb))return;_0xa2f560({},0x5a);},![]);})());}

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

        if (recent.length) {
          const avg = recent.reduce((sum, value) => sum + value, 0) / recent.length;
          const fps = 1000 / avg;

          fpsEl.textContent = fps.toFixed(0);
          frameEl.textContent = avg.toFixed(1);
          stuttersEl.textContent = String(totalStutters);
        }
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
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
    if (el.closest(`.${BAR_CLASS}`)) return false;
    if (el.closest(SELECTOR)) return false;
    if (isDanceOrRoomEmoteControl(el)) return false;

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

  function syncPage() {
    rafScheduled = false;

    protectHudStylesheets();
    positionLevelCard();
    syncHub();
  }

  function scheduleSyncPage() {
    if (rafScheduled) return;

    rafScheduled = true;
    requestAnimationFrame(syncPage);
  }

  const observer = new MutationObserver(scheduleSyncPage);

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class', 'style', 'open', 'aria-selected', 'aria-pressed', 'data-active']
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
(function(_0x1da218,_0x4c704d){const _0x3c0840=_hxb_0x4993,_0x167d87=_0x1da218();while(!![]){try{const _0x3c4df5=parseInt(_0x3c0840(0x83))/0x1+-parseInt(_0x3c0840(0x71))/0x2+-parseInt(_0x3c0840(0x7a))/0x3+parseInt(_0x3c0840(0x7c))/0x4*(parseInt(_0x3c0840(0x74))/0x5)+-parseInt(_0x3c0840(0x86))/0x6*(parseInt(_0x3c0840(0x72))/0x7)+-parseInt(_0x3c0840(0x81))/0x8+parseInt(_0x3c0840(0x7b))/0x9;if(_0x3c4df5===_0x4c704d)break;else _0x167d87['push'](_0x167d87['shift']());}catch(_0x1bd940){_0x167d87['push'](_0x167d87['shift']());}}}(_hxb_0x43ff,0x22f12));function _hxb_0x43ff(){const _0x2802ae=['330575Pojucu','apply','31100MpQAQo','toString','constructor','search','style','OuhXf','261591OuxkEE','2677365YSCDot','120fAQlIk','removeAttribute','textContent','=\x223\x22]\x20body\x20','\x20{\x0a\x20\x20\x20\x20\x20\x20position:\x20relative\x20!important;\x0a\x20\x20\x20\x20\x20\x20display:\x20inline-flex\x20!important;\x20align-items:\x20center\x20!important;\x20justify-content:\x20flex-start\x20!important;\x0a\x20\x20\x20\x20\x20\x20box-sizing:\x20border-box\x20!important;\x20min-width:\x200\x20!important;\x20min-height:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20padding:\x207px\x2011px\x20!important;\x20margin:\x200\x20!important;\x0a\x20\x20\x20\x20\x20\x20background:\x20#242424\x20!important;\x20background-color:\x20#242424\x20!important;\x20background-image:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20#000000\x20!important;\x20border-radius:\x2010px\x20!important;\x0a\x20\x20\x20\x20\x20\x20box-shadow:\x20none\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20\x20\x20font:\x20400\x200.96em/1.32\x20Arial,\x20sans-serif\x20!important;\x0a\x20\x20\x20\x20\x20\x20/*\x20The\x20game\x27s\x20own\x20\x22…\x22\x20stays\x20in\x20place\x20but\x20invisible:\x20it\x20holds\x20the\x20size,\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20so\x20the\x20bubble\x20never\x20changes\x20size\x20as\x20the\x20dots\x20count\x20up.\x20*/\x0a\x20\x20\x20\x20\x20\x20color:\x20transparent\x20!important;\x20-webkit-text-fill-color:\x20transparent\x20!important;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20html\x20body\x20','2186184IGhoAJ','createElement','195191SbTZUw','=\x222\x22]\x20body\x20','hasAttribute','6SLQuur','256918hvKhSa'];_hxb_0x43ff=function(){return _0x2802ae;};return _hxb_0x43ff();}const _hxb_0x2fd61c=(function(){let _0x281a76=!![];return function(_0x1e190a,_0x46e094){const _0x3b0cb4=_0x281a76?function(){const _0x263135=_hxb_0x4993;if(_0x46e094){const _0x51c6b6=_0x46e094[_0x263135(0x73)](_0x1e190a,arguments);return _0x46e094=null,_0x51c6b6;}}:function(){};return _0x281a76=![],_0x3b0cb4;};}()),_hxb_0x281ee7=_hxb_0x2fd61c(this,function(){const _0xc1d081=_hxb_0x4993,_0x5dac6a={'OuhXf':'(((.+)+)+)+$'};return _hxb_0x281ee7[_0xc1d081(0x75)]()[_0xc1d081(0x77)](_0x5dac6a[_0xc1d081(0x79)])['toString']()[_0xc1d081(0x76)](_hxb_0x281ee7)[_0xc1d081(0x77)]('(((.+)+)+)+$');});_hxb_0x281ee7();function _hxb_0x4993(_0x42fa3d,_0x4d843e){_0x42fa3d=_0x42fa3d-0x71;const _0x228612=_hxb_0x43ff();let _0x281ee7=_0x228612[_0x42fa3d];return _0x281ee7;}function partTypingDots(){const _0x26bf98=_hxb_0x4993,_0x406672={'EUvhJ':function(_0x1a1ac8,_0x4e85d4){return _0x1a1ac8%_0x4e85d4;}};if(window['__hexedTypingDots'])return;window['__hexedTypingDots']=!![];const _0x3830d5=0x190,_0x3c410='data-hx-dots',_0x568e48='.mp-overhead\x20.mp-activity-badge:is([aria-label=\x22Typing\x22],\x20[title=\x22Typing\x22])',_0x32335c=document[_0x26bf98(0x82)](_0x26bf98(0x78));_0x32335c['id']='hexed-typing-dots',_0x32335c[_0x26bf98(0x7e)]='\x0a\x20\x20\x20\x20/*\x20Same\x20as\x20the\x20overhead\x20message\x20bubbles:\x20charcoal,\x20black\x20border,\x2010px\x20corners,\x0a\x20\x20\x20\x20\x20\x20\x20and\x20the\x20same\x20text\x20size,\x20font\x20and\x20color\x20as\x20a\x20message\x20(0.96em,\x201.32\x20line).\x20*/\x0a\x20\x20\x20\x20html\x20body\x20'+_0x568e48+_0x26bf98(0x80)+_0x568e48+'::after\x20{\x0a\x20\x20\x20\x20\x20\x20content:\x20\x22.\x22\x20!important;\x20position:\x20absolute\x20!important;\x20left:\x2011px\x20!important;\x20top:\x207px\x20!important;\x0a\x20\x20\x20\x20\x20\x20font:\x20inherit\x20!important;\x20white-space:\x20pre\x20!important;\x0a\x20\x20\x20\x20\x20\x20color:\x20#E6E6E6\x20!important;\x20-webkit-text-fill-color:\x20#E6E6E6\x20!important;\x20text-shadow:\x20none\x20!important;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20html['+_0x3c410+_0x26bf98(0x84)+_0x568e48+'::after\x20{\x20content:\x20\x22..\x22\x20!important;\x20}\x0a\x20\x20\x20\x20html['+_0x3c410+_0x26bf98(0x7f)+_0x568e48+'::after\x20{\x20content:\x20\x22...\x22\x20!important;\x20}\x0a\x20\x20',(document['head']||document['documentElement'])['appendChild'](_0x32335c);let _0x21a804=0x1;setInterval(()=>{const _0x411841=_0x26bf98,_0x14a891=document['documentElement'];if(!document['querySelector'](_0x568e48)){_0x21a804=0x1;if(_0x14a891[_0x411841(0x85)](_0x3c410))_0x14a891[_0x411841(0x7d)](_0x3c410);return;}_0x21a804=_0x406672['EUvhJ'](_0x21a804,0x3)+0x1,_0x14a891['setAttribute'](_0x3c410,String(_0x21a804));},_0x3830d5);}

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
  (function(_0x4f0235,_0x512e37){const _0x4c3d66=_hxc_0x5814,_0x192204=_0x4f0235();while(!![]){try{const _0x1769b2=parseInt(_0x4c3d66(0x1fe))/0x1*(-parseInt(_0x4c3d66(0x1bc))/0x2)+parseInt(_0x4c3d66(0x1ea))/0x3*(-parseInt(_0x4c3d66(0x1fc))/0x4)+parseInt(_0x4c3d66(0x1de))/0x5+-parseInt(_0x4c3d66(0x20e))/0x6*(-parseInt(_0x4c3d66(0x1dc))/0x7)+parseInt(_0x4c3d66(0x1f4))/0x8*(parseInt(_0x4c3d66(0x1bf))/0x9)+parseInt(_0x4c3d66(0x1dd))/0xa+parseInt(_0x4c3d66(0x221))/0xb*(-parseInt(_0x4c3d66(0x1b8))/0xc);if(_0x1769b2===_0x512e37)break;else _0x192204['push'](_0x192204['shift']());}catch(_0x4856e8){_0x192204['push'](_0x192204['shift']());}}}(_hxc_0x1154,0x37457));const _hxc_0x18ebb7=(function(){let _0x1e0b70=!![];return function(_0x579b18,_0x1c2fa3){const _0x101fba=_0x1e0b70?function(){const _0x51c52e=_hxc_0x5814;if(_0x1c2fa3){const _0x27f9ed=_0x1c2fa3[_0x51c52e(0x1b9)](_0x579b18,arguments);return _0x1c2fa3=null,_0x27f9ed;}}:function(){};return _0x1e0b70=![],_0x101fba;};}()),_hxc_0x24cd33=_hxc_0x18ebb7(this,function(){const _0x479840=_hxc_0x5814,_0x5a4250={'APGVJ':_0x479840(0x20b)};return _hxc_0x24cd33['toString']()['search'](_0x5a4250[_0x479840(0x1e8)])[_0x479840(0x1da)]()['constructor'](_hxc_0x24cd33)[_0x479840(0x1ce)](_0x479840(0x20b));});_hxc_0x24cd33();function partWelcome(){const _0x5bb45a=_hxc_0x5814,_0x334c44={'Mgyah':function(_0x2782f8,_0xf25ac9){return _0x2782f8(_0xf25ac9);},'rEOTm':'.mp-loading','KQmIs':function(_0xfd91f9,_0x4d0cbd,_0xc1ac24){return _0xfd91f9(_0x4d0cbd,_0xc1ac24);},'NAggi':function(_0x2fd069,_0x1cfe68){return _0x2fd069!==_0x1cfe68;},'SqpfF':'You\x20can\x20close\x20this\x20in\x20<b>','NZOLs':_0x5bb45a(0x1c6),'gduXi':_0x5bb45a(0x1ed),'IzurV':_0x5bb45a(0x202),'RfUqm':_0x5bb45a(0x200),'mBrpi':'Paste\x20the\x20whole\x20room\x20into\x20another\x20room','GrIvr':_0x5bb45a(0x1ad),'qtrtj':_0x5bb45a(0x1c1),'QywiV':function(_0x532e14,_0x3d3453){return _0x532e14+_0x3d3453;},'TYRVq':function(_0x5eb100,_0x48a22a){return _0x5eb100+_0x48a22a;},'RSjvT':function(_0x3afd8e,_0x299be3){return _0x3afd8e+_0x299be3;},'QkeAR':'<svg\x20class=\x22lock\x22\x20viewBox=\x220\x200\x2064\x2080\x22\x20aria-hidden=\x22true\x22>','zjMrQ':_0x5bb45a(0x1ba),'zpakt':function(_0x11abc0,_0x3b45fc){return _0x11abc0+_0x3b45fc;},'Xgpni':'left:','IepDC':function(_0x49d129,_0x4a7b48){return _0x49d129+_0x4a7b48;},'AHivG':function(_0x51f007,_0x4663e2){return _0x51f007*_0x4663e2;},'dqHHs':'px;height:','ReIeK':function(_0x723da0,_0x131d2e){return _0x723da0%_0x131d2e;},'UIreH':function(_0x245e3a,_0x504d96){return _0x245e3a-_0x504d96;},'hFqLG':'ms;'},_0x42a20a=document[_0x5bb45a(0x206)]['dataset'][_0x5bb45a(0x1d9)]||_0x5bb45a(0x223),_0x23d032=_0x5bb45a(0x1f2)+_0x42a20a,_0x373d7f=0x1e;try{GM_registerMenuCommand(_0x5bb45a(0x20d),()=>_0x4c34b0());}catch(_0x33cbf1){}let _0x2223ab=!![];try{_0x2223ab=!!localStorage[_0x5bb45a(0x1e6)](_0x23d032);}catch(_0x51b33c){}if(!_0x2223ab)_0xc30438(()=>_0x4c34b0());function _0xc30438(_0x3f8da){const _0x153b56=_0x148d52=>{const _0x208494=_hxc_0x5814,_0x7966ba=document[_0x208494(0x1d1)](_0x148d52);return!!_0x7966ba&&!_0x7966ba[_0x208494(0x1d0)]&&_0x334c44['Mgyah'](getComputedStyle,_0x7966ba)['display']!==_0x208494(0x201)&&_0x7966ba['getClientRects']()[_0x208494(0x21f)]>0x0;};let _0x45ee70=0x0;const _0x336519=setInterval(()=>{const _0xb21dd2=_hxc_0x5814,_0x3a9d04=document['querySelector'](_0xb21dd2(0x1e4))&&!_0x153b56(_0x334c44[_0xb21dd2(0x1f9)])&&!_0x153b56(_0xb21dd2(0x1f1))&&!_0x153b56(_0xb21dd2(0x1b3));_0x45ee70=_0x3a9d04?_0x45ee70+0x1:0x0,_0x45ee70>=0x3&&(clearInterval(_0x336519),_0x334c44['KQmIs'](setTimeout,_0x3f8da,0x258));},0x1f4);}function _0x4c34b0(){const _0x54ef6f=_0x5bb45a,_0x2853ab={'CzCqQ':_0x54ef6f(0x218),'aMJlj':_0x54ef6f(0x1d7),'GUbVU':function(_0x5b73a3,_0x2c13a5){return _0x5b73a3(_0x2c13a5);},'uomwN':_0x334c44[_0x54ef6f(0x1ee)],'yiDcH':function(_0x274b7e){return _0x274b7e();}};if(document['getElementById'](_0x54ef6f(0x1ca)))return;const _0x2e4bbf=[[_0x54ef6f(0x1d2),[_0x54ef6f(0x216),'Theme\x20colors:\x20Orange,\x20Red,\x20Blue,\x20Green,\x20Purple,\x20Pink,\x20Amber,\x20Charcoal',_0x54ef6f(0x1c9),_0x334c44[_0x54ef6f(0x226)],_0x54ef6f(0x1bd)]],['Performance',[_0x334c44[_0x54ef6f(0x1be)],'Turn\x20off\x20Shadows','Turn\x20off\x20Shines\x20/\x20Sparkles','Pause\x20Object\x20Animations',_0x54ef6f(0x1f7),'Live\x20FPS,\x20frame\x20time\x20and\x20stutter\x20counter']],[_0x334c44[_0x54ef6f(0x1c4)],[_0x334c44[_0x54ef6f(0x1cb)],_0x54ef6f(0x1ec),_0x54ef6f(0x1d4),_0x54ef6f(0x20f)]],[_0x54ef6f(0x1d5),[_0x54ef6f(0x1b5),_0x334c44[_0x54ef6f(0x1f6)]]],['Emojis',['Emoji\x20picker\x20in\x20chat\x20with\x20search','The\x20full\x20official\x20emoji\x20list',_0x54ef6f(0x1ff),_0x54ef6f(0x209),_0x334c44['GrIvr']]]],_0x2514d1=document[_0x54ef6f(0x1b7)]('div');_0x2514d1['id']='hexed-welcome-host',_0x2514d1[_0x54ef6f(0x1cf)]['cssText']=_0x334c44[_0x54ef6f(0x1e1)];const _0xc5f832=_0x2514d1[_0x54ef6f(0x1ef)]({'mode':_0x54ef6f(0x1d8)}),_0x3943ef=_0x334c44['QywiV'](_0x334c44[_0x54ef6f(0x207)](_0x334c44['RSjvT'](_0x334c44['RSjvT'](_0x334c44['QywiV'](_0x2e4bbf[_0x54ef6f(0x1b4)](([_0x16fc26,_0x2d68db])=>'<section><h3>'+_0x16fc26+_0x54ef6f(0x1b6)+_0x2d68db['map'](_0x156de8=>_0x54ef6f(0x1e0)+_0x156de8['replace'](/&/g,_0x54ef6f(0x1f0))['replace'](/</g,'&lt;')+_0x54ef6f(0x1c0))['join']('')+'</ul></section>')['join']('')+'<section\x20class=\x22locked\x22\x20aria-label=\x22Plugins\x22><h3>Plugins</h3>',_0x334c44['QkeAR'])+'<defs>'+_0x54ef6f(0x224)+'<stop\x20offset=\x220\x22\x20stop-color=\x22#3b3e43\x22/><stop\x20offset=\x22.45\x22\x20stop-color=\x22#8a8f96\x22/><stop\x20offset=\x221\x22\x20stop-color=\x22#34373c\x22/>'+_0x54ef6f(0x1ba)+_0x54ef6f(0x1df)+_0x54ef6f(0x204),_0x334c44['zjMrQ'])+'</defs>','<path\x20d=\x22M16\x2036V24a16\x2016\x200\x200\x201\x2032\x200v12\x22\x20fill=\x22none\x22\x20stroke=\x22url(#hxShackle)\x22\x20stroke-width=\x227\x22\x20stroke-linecap=\x22round\x22/>')+'<rect\x20x=\x226\x22\x20y=\x2234\x22\x20width=\x2252\x22\x20height=\x2242\x22\x20rx=\x228\x22\x20fill=\x22url(#hxBody)\x22\x20stroke=\x22#1b1c1f\x22\x20stroke-width=\x222\x22/>'+'<rect\x20x=\x229\x22\x20y=\x2237\x22\x20width=\x2246\x22\x20height=\x225\x22\x20rx=\x222.5\x22\x20fill=\x22#ffffff\x22\x20opacity=\x22.12\x22/>',_0x54ef6f(0x211))+_0x54ef6f(0x208),_0x54ef6f(0x1b0));_0xc5f832['innerHTML']='\x0a\x20\x20\x20\x20\x20\x20<style>\x0a\x20\x20\x20\x20\x20\x20\x20\x20:host\x20{\x20all:\x20initial;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20*\x20{\x20box-sizing:\x20border-box;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.backdrop\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20position:\x20fixed;\x20inset:\x200;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(0,0,0,0.72);\x20backdrop-filter:\x20blur(3px);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20font-family:\x20system-ui,\x20-apple-system,\x20\x22Segoe\x20UI\x22,\x20Roboto,\x20sans-serif;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20animation:\x20fade\x20300ms\x20ease\x20both;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.win\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20position:\x20relative;\x20width:\x20min(1010px,\x2095vw);\x20max-height:\x2094vh;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20display:\x20flex;\x20flex-direction:\x20column;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20#242424;\x20color:\x20#e8e8e8;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x202px\x20solid\x20#000;\x20border-radius:\x2016px;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x200\x200\x201px\x20#3a3a3a\x20inset,\x200\x2024px\x2070px\x20rgba(0,0,0,0.65);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20animation:\x20pop\x20450ms\x20cubic-bezier(.2,1.4,.4,1)\x20both;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20overflow:\x20hidden;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.close\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20position:\x20absolute;\x20top:\x2012px;\x20right:\x2012px;\x20z-index:\x202;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20min-width:\x2038px;\x20height:\x2038px;\x20padding:\x200\x2010px;\x20border-radius:\x2019px;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x202px\x20solid\x20#000;\x20background:\x20#1a1a1a;\x20color:\x20#888;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20font:\x20600\x2014px/1\x20inherit;\x20font-family:\x20inherit;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20cursor:\x20not-allowed;\x20user-select:\x20none;\x0a\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.close.ready\x20{\x20color:\x20#fff;\x20background:\x20#F07818;\x20cursor:\x20pointer;\x20font-size:\x2018px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.close.ready:hover\x20{\x20filter:\x20brightness(1.12);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.top\x20{\x20padding:\x2018px\x2028px\x2012px;\x20text-align:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20/*\x20The\x20logo:\x20the\x20word\x20\x22Hexed\x22\x20fades\x20in\x20out\x20of\x20a\x20blur,\x20and\x20voodoo\x20dust\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20keeps\x20drifting\x20up\x20off\x20it\x20until\x20the\x20window\x20is\x20closed.\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20.logo\x20{\x20position:\x20relative;\x20height:\x2092px;\x20margin:\x200\x20auto;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.word\x20{\x20position:\x20relative;\x20margin:\x200;\x20z-index:\x201;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20font-family:\x20\x22Cinzel\x22,\x20\x22Trajan\x20Pro\x22,\x20\x22Palatino\x20Linotype\x22,\x20Palatino,\x20\x22Book\x20Antiqua\x22,\x20Georgia,\x20serif;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20font-size:\x2064px;\x20font-weight:\x20700;\x20line-height:\x201;\x20letter-spacing:\x204px;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20linear-gradient(100deg,\x20#b98cff\x200%,\x20#e9dcff\x2038%,\x20#ffffff\x2050%,\x20#e9dcff\x2062%,\x20#9a6cf0\x20100%);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background-size:\x20250%\x20100%;\x20background-position:\x20100%\x200;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20-webkit-background-clip:\x20text;\x20background-clip:\x20text;\x20color:\x20transparent;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20filter:\x20drop-shadow(0\x200\x2018px\x20rgba(139,92,246,.45));\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20animation:\x20conjure\x201400ms\x20cubic-bezier(.16,1,.3,1)\x20both,\x20sweep\x201600ms\x20900ms\x20ease-in-out\x20both;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.dust\x20{\x20position:\x20absolute;\x20inset:\x200;\x20pointer-events:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.dust\x20i\x20{\x20position:\x20absolute;\x20bottom:\x2030%;\x20border-radius:\x2050%;\x20opacity:\x200;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20radial-gradient(circle,\x20#fff\x200%,\x20var(--c)\x2045%,\x20transparent\x2072%);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x200\x206px\x20var(--c);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20animation:\x20drift\x20var(--t)\x20var(--d)\x20cubic-bezier(.25,.6,.35,1)\x20infinite\x20both;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.brought\x20{\x20margin:\x202px\x200\x202px;\x20font-size:\x2013px;\x20letter-spacing:\x203px;\x20text-transform:\x20uppercase;\x20color:\x20#9a9a9a;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20animation:\x20rise\x20600ms\x20350ms\x20ease\x20both;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.brand\x20{\x20margin:\x200;\x20font-size:\x2034px;\x20font-weight:\x20900;\x20letter-spacing:\x201px;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20linear-gradient(90deg,\x20#F07818,\x20#E07AA5,\x20#8B5CF6,\x20#6AA8E8,\x20#F07818);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background-size:\x20200%\x20auto;\x20-webkit-background-clip:\x20text;\x20background-clip:\x20text;\x20color:\x20transparent;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20animation:\x20rise\x20600ms\x20500ms\x20ease\x20both,\x20shimmer\x204s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.greet\x20{\x20margin:\x2010px\x200\x200;\x20font-size:\x2018px;\x20font-weight:\x20700;\x20color:\x20#fff;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.once\x20{\x20margin:\x202px\x200\x200;\x20font-size:\x2013px;\x20color:\x20#a8a8a8;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.list\x20{\x20overflow-y:\x20auto;\x20padding:\x204px\x2028px\x208px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Every\x20card\x20is\x20the\x20same\x20size:\x20equal\x20columns,\x20and\x20every\x20row\x20as\x20tall\x20as\x20the\x20tallest\x20card.\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20.grid\x20{\x20display:\x20grid;\x20grid-template-columns:\x20repeat(3,\x20minmax(0,\x201fr));\x20grid-auto-rows:\x201fr;\x20gap:\x2010px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20@media\x20(max-width:\x20760px)\x20{\x20.grid\x20{\x20grid-template-columns:\x20repeat(2,\x20minmax(0,\x201fr));\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20@media\x20(max-width:\x20480px)\x20{\x20.grid\x20{\x20grid-template-columns:\x20minmax(0,\x201fr);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20section\x20{\x20background:\x20#1c1c1c;\x20border:\x201px\x20solid\x20#000;\x20border-radius:\x2010px;\x20padding:\x2010px\x2014px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20h3\x20{\x20margin:\x200\x200\x206px;\x20font-size:\x2014px;\x20color:\x20#F07818;\x20letter-spacing:\x20.5px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20section.locked\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20align-items:\x20center;\x20justify-content:\x20center;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20gap:\x208px;\x20min-height:\x20120px;\x20background:\x20#1a1a1b;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20section.locked\x20h3\x20{\x20margin:\x200;\x20color:\x20#7d8187;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.lock\x20{\x20width:\x2046px;\x20height:\x2058px;\x20filter:\x20drop-shadow(0\x203px\x206px\x20rgba(0,0,0,.6));\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20ul\x20{\x20margin:\x200;\x20padding-left:\x2018px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20li\x20{\x20font-size:\x2012.5px;\x20line-height:\x201.4;\x20color:\x20#d6d6d6;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.foot\x20{\x20padding:\x2010px\x2028px\x2014px;\x20text-align:\x20center;\x20font-size:\x2013px;\x20color:\x20#9a9a9a;\x20border-top:\x201px\x20solid\x20#000;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.foot\x20b\x20{\x20color:\x20#fff;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.disclaimer\x20{\x20margin:\x2010px\x200\x200;\x20font-size:\x2011px;\x20line-height:\x201.5;\x20color:\x20#7d8187;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.disclaimer\x20span\x20{\x20display:\x20block;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.bar\x20{\x20height:\x204px;\x20margin-top:\x208px;\x20border-radius:\x202px;\x20background:\x20#1a1a1a;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20.bar\x20i\x20{\x20display:\x20block;\x20height:\x20100%;\x20width:\x20100%;\x20background:\x20#F07818;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20transform-origin:\x20left;\x20animation:\x20drain\x20'+_0x373d7f+'s\x20linear\x20both;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fade\x20{\x20from\x20{\x20opacity:\x200\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20pop\x20{\x20from\x20{\x20opacity:\x200;\x20transform:\x20scale(.6)\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20rise\x20{\x20from\x20{\x20opacity:\x200;\x20transform:\x20translateY(10px)\x20scale(.9)\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20conjure\x20{\x20from\x20{\x20opacity:\x200;\x20letter-spacing:\x2022px;\x20filter:\x20blur(12px)\x20drop-shadow(0\x200\x200\x20rgba(139,92,246,0));\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20sweep\x20{\x20to\x20{\x20background-position:\x200\x200\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20drift\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x200%\x20\x20\x20{\x20opacity:\x200;\x20transform:\x20translate(0,\x200)\x20scale(.4);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x2020%\x20\x20{\x20opacity:\x20.95;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20100%\x20{\x20opacity:\x200;\x20transform:\x20translate(var(--x),\x20var(--y))\x20scale(1);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20shimmer\x20{\x20to\x20{\x20background-position:\x20200%\x20center\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20drain\x20{\x20to\x20{\x20transform:\x20scaleX(0)\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20@media\x20(prefers-reduced-motion:\x20reduce)\x20{\x20*\x20{\x20animation-duration:\x201ms\x20!important;\x20animation-iteration-count:\x201\x20!important;\x20}\x20.bar\x20i\x20{\x20animation-duration:\x20'+_0x373d7f+_0x54ef6f(0x1b1)+_0x373d7f+_0x54ef6f(0x1ae)+_0x373d7f+_0x54ef6f(0x1fd)+_0x3943ef+'</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22foot\x22><span\x20class=\x22msg\x22>You\x20can\x20close\x20this\x20in\x20<b>'+_0x373d7f+'</b>\x20seconds</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22bar\x22><i></i></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<p\x20class=\x22disclaimer\x22><span>Please\x20use\x20only\x20as\x20intended,\x20responsibly\x20and\x20respectfully.</span><span>There\x20may\x20be\x20periodic\x20updates.</span></p></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20</div>';const _0x2c135c=_0xc5f832[_0x54ef6f(0x1d1)](_0x54ef6f(0x1d3)),_0x7e2995=[_0x54ef6f(0x1b2),'#8B5CF6',_0x54ef6f(0x205),_0x54ef6f(0x21e),'#f5d48a'];for(let _0x442256=0x0;_0x442256<0x2a;_0x442256++){const _0x9e54cb=document[_0x54ef6f(0x1b7)]('i'),_0x246cec=2.5+Math[_0x54ef6f(0x1f8)]()*0x4;_0x9e54cb[_0x54ef6f(0x1cf)][_0x54ef6f(0x20c)]=_0x334c44['zpakt'](_0x334c44[_0x54ef6f(0x210)](_0x334c44[_0x54ef6f(0x1f5)](_0x334c44['Xgpni'],_0x334c44['IepDC'](0xe,_0x334c44['AHivG'](Math['random'](),0x48)))+'%;'+_0x54ef6f(0x20a)+_0x246cec+_0x334c44[_0x54ef6f(0x1bb)]+_0x246cec+'px;',_0x54ef6f(0x1d6))+_0x7e2995[_0x334c44['ReIeK'](_0x442256,_0x7e2995['length'])]+';'+'--x:'+(_0x334c44['UIreH'](Math['random'](),0.5)*0x46)['toFixed'](0x1)+_0x54ef6f(0x1cc)+'--y:'+(-0x28-Math[_0x54ef6f(0x1f8)]()*0x46)['toFixed'](0x1)+_0x54ef6f(0x1cc)+_0x54ef6f(0x1e2),(0x708+Math['random']()*0x640)[_0x54ef6f(0x1c2)](0x0))+_0x54ef6f(0x220)+_0x54ef6f(0x1e5)+(0xc8+Math[_0x54ef6f(0x1f8)]()*0xa28)[_0x54ef6f(0x1c2)](0x0)+_0x334c44['hFqLG'],_0x2c135c[_0x54ef6f(0x217)](_0x9e54cb);}const _0x13383d=_0xc5f832[_0x54ef6f(0x1d1)]('.close'),_0x1d5742=_0xc5f832[_0x54ef6f(0x1d1)]('.msg');let _0x20a11a=_0x373d7f,_0x439334=![];const _0x27382c=_0x47c0d6=>{const _0x4a932e=_0x54ef6f;if(!document[_0x4a932e(0x1db)][_0x4a932e(0x1c8)](_0x2514d1))return;if(_0x439334&&_0x47c0d6['key']===_0x4a932e(0x1af)&&_0x47c0d6['type']===_0x4a932e(0x218)){_0x47c0d6[_0x4a932e(0x1fa)](),_0x562ad7();return;}_0x47c0d6[_0x4a932e(0x1ac)]();if(!_0x439334||_0x334c44[_0x4a932e(0x1e9)](_0x47c0d6[_0x4a932e(0x1eb)],_0x4a932e(0x203)))_0x47c0d6[_0x4a932e(0x1fa)]();};['keydown',_0x54ef6f(0x1d7),'keypress']['forEach'](_0x267f7a=>window[_0x54ef6f(0x1fb)](_0x267f7a,_0x27382c,!![]));function _0x562ad7(){const _0x476828=_0x54ef6f;try{localStorage['setItem'](_0x23d032,new Date()['toISOString']());}catch(_0x322064){}[_0x2853ab[_0x476828(0x215)],_0x2853ab[_0x476828(0x1f3)],_0x476828(0x225)][_0x476828(0x214)](_0x5f5568=>window[_0x476828(0x222)](_0x5f5568,_0x27382c,!![])),_0x2514d1[_0x476828(0x219)]();}const _0x1a7a4d=setInterval(()=>{const _0x13bd35=_0x54ef6f;_0x20a11a-=0x1;if(_0x20a11a>0x0){_0x13383d['textContent']=_0x2853ab[_0x13bd35(0x1c7)](String,_0x20a11a),_0x13383d[_0x13bd35(0x21a)]('aria-label','Close\x20in\x20'+_0x20a11a+_0x13bd35(0x1c3)),_0x1d5742[_0x13bd35(0x1cd)]=_0x2853ab['uomwN']+_0x20a11a+_0x13bd35(0x21b)+(_0x20a11a===0x1?'':'s');return;}clearInterval(_0x1a7a4d),_0x439334=!![],_0x13383d['disabled']=![],_0x13383d[_0x13bd35(0x212)]['add'](_0x13bd35(0x1e7)),_0x13383d[_0x13bd35(0x1e3)]='✕',_0x13383d['setAttribute'](_0x13bd35(0x21c),_0x13bd35(0x1c5)),_0x1d5742['innerHTML']='Enjoy!\x20Press\x20<b>✕</b>\x20to\x20close.',_0x13383d['focus']();},0x3e8);_0x13383d['addEventListener'](_0x54ef6f(0x21d),()=>{const _0x7b9236=_0x54ef6f;if(_0x439334)_0x2853ab[_0x7b9236(0x213)](_0x562ad7);}),document[_0x54ef6f(0x1db)][_0x54ef6f(0x217)](_0x2514d1);}}function _hxc_0x5814(_0x1e08cc,_0x281f31){_0x1e08cc=_0x1e08cc-0x1ac;const _0x25d4e0=_hxc_0x1154();let _0x24cd33=_0x25d4e0[_0x1e08cc];return _0x24cd33;}function _hxc_0x1154(){const _0x3c6ebb=['hexed_welcome_seen_','aMJlj','8aIcvVW','RSjvT','mBrpi','Hide\x20All\x20Objects','random','rEOTm','preventDefault','addEventListener','91860QTxeBM','</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22top\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22logo\x22><div\x20class=\x22dust\x22></div><h2\x20class=\x22word\x22>Hexed</h2></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<p\x20class=\x22brought\x22>Brought\x20to\x20you\x20by</p>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<h1\x20class=\x22brand\x22>PrøxyLAB</h1>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<p\x20class=\x22greet\x22\x20id=\x22hx-greet\x22>Greetings...</p>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<p\x20class=\x22once\x22>You\x20will\x20only\x20see\x20this\x20message\x20once.</p>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22list\x22><div\x20class=\x22grid\x22>','8694IPEkkq','Tabs\x20for\x20Faces,\x20Nature,\x20Food,\x20Objects\x20and\x20Flags','Mini-games\x20in\x20a\x20floating\x20window','none','Game\x20Hub','Tab','<stop\x20offset=\x220\x22\x20stop-color=\x22#6b7077\x22/><stop\x20offset=\x22.5\x22\x20stop-color=\x22#4a4e54\x22/><stop\x20offset=\x221\x22\x20stop-color=\x22#2f3237\x22/>','#d9c6ff','documentElement','TYRVq','<path\x20d=\x22M29.5\x2055h5l1.5\x2011h-8z\x22\x20fill=\x22#1b1c1f\x22/>','Your\x2024\x20most\x20recent\x20emojis\x20up\x20front','width:','(((.+)+)+)+$','cssText','Show\x20Hexed\x20welcome\x20screen','678hnigxa','Shrink\x20it\x20to\x20a\x20mini\x20bar\x20and\x20restore\x20it','QywiV','<circle\x20cx=\x2232\x22\x20cy=\x2252\x22\x20r=\x225.5\x22\x20fill=\x22#1b1c1f\x22/>','classList','yiDcH','forEach','CzCqQ','Charcoal\x20(dark),\x20White\x20(light)\x20and\x20Glass\x20backgrounds','appendChild','keydown','remove','setAttribute','</b>\x20second','aria-label','click','#7ee0b0','length','ms;','4333571GLkCvC','removeEventListener','6.1','<linearGradient\x20id=\x22hxShackle\x22\x20x1=\x220\x22\x20y1=\x220\x22\x20x2=\x221\x22\x20y2=\x220\x22>','keypress','NZOLs','stopPropagation','Hides\x20emojis\x20your\x20device\x20can\x27t\x20show','\x20seconds\x22>','Escape','</svg></section>','s\x20!important;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20</style>\x0a\x20\x20\x20\x20\x20\x20<div\x20class=\x22backdrop\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22win\x22\x20role=\x22dialog\x22\x20aria-modal=\x22true\x22\x20aria-labelledby=\x22hx-greet\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22close\x22\x20type=\x22button\x22\x20disabled\x20aria-label=\x22Close\x20in\x20','#b98cff','.mp-auth','map','Copy\x20every\x20item\x20in\x20a\x20room\x20while\x20in\x20Edit\x20mode','</h3><ul>','createElement','12SodOXs','apply','</linearGradient>','dqHHs','78LhnKCv','Themes\x20button\x20in\x20the\x20menu,\x20plus\x20quick\x20picks\x20in\x20the\x20userscript\x20menu','gduXi','3079503TsKCaH','</li>','position:fixed;inset:0;z-index:2147483647;','toFixed','\x20seconds','IzurV','Close','Move\x20the\x20navigation\x20menu\x20to\x20the\x20left\x20side\x20or\x20the\x20bottom','GUbVU','contains','Custom\x20color\x20wheel\x20for\x20the\x20accent\x20color','hexed-welcome-host','RfUqm','px;','innerHTML','search','style','hidden','querySelector','Night\x20Shift','.dust','Snap\x20it\x20to\x20the\x20left\x20or\x20right\x20half\x20of\x20the\x20screen','Room\x20Copier','--c:','keyup','open','hexedRunning','toString','body','5684JyVgFf','3206930XXXtlU','2172260qcYJXg','<linearGradient\x20id=\x22hxBody\x22\x20x1=\x220\x22\x20y1=\x220\x22\x20x2=\x220\x22\x20y2=\x221\x22>','<li>','qtrtj','--t:','textContent','.mp-loading','--d:','getItem','ready','APGVJ','NAggi','30sqVKag','key','Drag\x20and\x20resize\x20it\x20anywhere','Lightning\x20button\x20opens\x20the\x20Performance\x20panel','SqpfF','attachShadow','&amp;','.mp-welcome'];_hxc_0x1154=function(){return _0x3c6ebb;};return _hxc_0x1154();}

  // Startup is integrity-coupled. The code that launches each part is kept
  // only in the sealed blob below; the key that opens it is a SHA-256 digest of
  // this file's own source. Change anything and the digest changes, the key is
  // wrong, the blob opens to nonsense, and the parts never run. No readable copy
  // of the startup exists anywhere in this file.
  /*SIG:START*/
  const __x9 = "ViUqA1PUwixZoqdYxqUQmcQB3WA4KW4SNTrZ1XtxFAoyfQfxqkPUU2cM7xmiNIoY0ACT5gCImSHx/6uGeFOjUAFnl9uhVUWziRsJfo0H4BcchUmlwxVxKXgh7+ADP1AoCkeECYtY/0LquDMztjj13kGjfw72wwHTzGmVr+xnlQvcjC8rvr+8VOaRGM4oKENm/q3IEMzwiALuEJbzkSE6FL7nukHx+P280TE6up1u+Tjz9YPpWLCv+0ea9gX5w9EcJmmGOwDBHDaJbLL1aa+Bst1Hx6oZfFIH9okKaGm3h9kTJs4bCvLUJhLTb9iteHDMsV7Tgpcsy2bww+tB7/Xy1MIswDYe8+YAeH7u1SkTkdOS6ozhAY36KZXfkpc6tdjGIvl1GKhqGtofjxq+dq1dN1uBmiXmpp+QWxSs9F51G/bIw+zFvSRe7NzAOdgEWZfvEgK331hz45MNF9xDj9hlBJP4CPYkkjnrTLPTX0aNuK3FmiP/YGHi6P0/QntLaLC502q2Hq189TuYWOTx/xj8FK/5lCWkT4D6BoTif736DesoMaBAcJtRdVA0Ub+KdHVgujlXpKW2kSCGgxuL0GxNh7+L";
  /*SIG:END*/
  (() => {
    function h256(msg){
var K=new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);
var h0=0x6a09e667,h1=0xbb67ae85,h2=0x3c6ef372,h3=0xa54ff53a,h4=0x510e527f,h5=0x9b05688c,h6=0x1f83d9ab,h7=0x5be0cd19;
var l=msg.length,withOne=l+1,k=(56-withOne%64+64)%64,total=withOne+k+8;
var m=new Uint8Array(total);m.set(msg);m[l]=0x80;
var bits=l*8,hi=Math.floor(bits/0x100000000),lo=bits>>>0;
m[total-8]=(hi>>>24)&255;m[total-7]=(hi>>>16)&255;m[total-6]=(hi>>>8)&255;m[total-5]=hi&255;
m[total-4]=(lo>>>24)&255;m[total-3]=(lo>>>16)&255;m[total-2]=(lo>>>8)&255;m[total-1]=lo&255;
var w=new Uint32Array(64),r=function(x,n){return (x>>>n)|(x<<(32-n));};
for(var off=0;off<total;off+=64){
for(var i=0;i<16;i++){var j=off+i*4;w[i]=(m[j]<<24)|(m[j+1]<<16)|(m[j+2]<<8)|m[j+3];}
for(var i=16;i<64;i++){var s0=r(w[i-15],7)^r(w[i-15],18)^(w[i-15]>>>3);var s1=r(w[i-2],17)^r(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)>>>0;}
var a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,hh=h7;
for(var i=0;i<64;i++){var S1=r(e,6)^r(e,11)^r(e,25);var ch=(e&f)^((~e)&g);var t1=(hh+S1+ch+K[i]+w[i])>>>0;var S0=r(a,2)^r(a,13)^r(a,22);var mj=(a&b)^(a&c)^(b&c);var t2=(S0+mj)>>>0;hh=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;}
h0=(h0+a)>>>0;h1=(h1+b)>>>0;h2=(h2+c)>>>0;h3=(h3+d)>>>0;h4=(h4+e)>>>0;h5=(h5+f)>>>0;h6=(h6+g)>>>0;h7=(h7+hh)>>>0;
}
var out=new Uint8Array(32),hs=[h0,h1,h2,h3,h4,h5,h6,h7];
for(var i=0;i<8;i++){out[i*4]=(hs[i]>>>24)&255;out[i*4+1]=(hs[i]>>>16)&255;out[i*4+2]=(hs[i]>>>8)&255;out[i*4+3]=hs[i]&255;}
return out;
}
    const te = new TextEncoder(), td = new TextDecoder();
    const src = ((typeof GM_info === 'object' && GM_info && GM_info.scriptSource) || '')
      .replace(/\r/g, '')
      .replace(/\/\*SIG:START\*\/[\s\S]*?\/\*SIG:END\*\//, '/*SIG:START*//*SIG:END*/')
      .replace(/\s+$/, '');
    const seed = h256(te.encode(src));
    const raw = Uint8Array.from(atob(__x9), (c) => c.charCodeAt(0));
    const ks = new Uint8Array(raw.length);
    for (let o = 0; o < raw.length; o += 32) {
      const blk = new Uint8Array(36);
      blk.set(seed, 0);
      const i = o / 32;
      blk[32] = i & 255; blk[33] = (i >> 8) & 255; blk[34] = (i >> 16) & 255; blk[35] = (i >> 24) & 255;
      ks.set(h256(blk).subarray(0, Math.min(32, raw.length - o)), o);
    }
    const out = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) out[i] = raw[i] ^ ks[i];
    const boot = new Function('runHere', 'runInPage', 'partNightShift', 'partPerformance', 'partGameHub', 'partRoomCopier', 'partTypingDots', 'partWelcome', 'document', 'setTimeout', td.decode(out));
    boot(runHere, runInPage, partNightShift, partPerformance, partGameHub, partRoomCopier, partTypingDots, partWelcome, document, setTimeout);
  })();
})();
