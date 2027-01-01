/* The packer supplies the release ID and the hash of each decoded file. */
'use strict';
const BUILD = '1.8.5.1-754aec88c9';
const DIRECT = true;
const FILES = [{"url":"index.html","size":6255,"sha256":"6d1f268c9d55bfd1c745425de42c04b9adab3c1a154b5abccbf1e7e90eca8452","shell":"<!doctype html>\n<html lang=\"zh-CN\" data-view=\"loading\" data-portrait=\"false\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"robots\" content=\"noindex, nofollow, noarchive\">\n<meta http-equiv=\"Content-Security-Policy\" content=\"connect-src 'self' blob: data:; base-uri 'self'; object-src 'none'; form-action 'self'\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover\">\n<meta name=\"theme-color\" content=\"#112b50\">\n<meta name=\"color-scheme\" content=\"light\">\n<meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n<meta name=\"apple-mobile-web-app-title\" content=\"实验室物语\">\n<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black-translucent\">\n<meta name=\"mobile-web-app-capable\" content=\"yes\">\n<meta name=\"format-detection\" content=\"telephone=no,address=no,email=no\">\n<meta name=\"referrer\" content=\"no-referrer\">\n<link rel=\"icon\" href=\"icon-192.png\" sizes=\"192x192\">\n<link rel=\"apple-touch-icon\" href=\"icon-180.png\" sizes=\"180x180\">\n<link rel=\"manifest\" href=\"manifest.webmanifest\">\n<link rel=\"stylesheet\" href=\"shell.css\">\n<title>实验室物语 v1.8.5.1</title>\n</head>\n<body>\n<div id=\"safe\">\n  <main id=\"play\">\n    <div id=\"stage\">\n      <canvas id=\"game\" width=\"1280\" height=\"720\" tabindex=\"0\" aria-label=\"实验室物语，横屏游玩。单指点选或拖动，双指缩放。\"></canvas>\n    </div>\n    <aside id=\"rail\" aria-label=\"触控工具\">\n      <button data-cmd=\"zoom\" title=\"放大\" aria-label=\"放大\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 6h3V3h9v3h3v9h-3v3H6v-3H3zM15 15l6 6M7 10.5h7m-3.5-3.5v7\"/></svg></button>\n      <button data-cmd=\"fit\" title=\"还原全景\" aria-label=\"还原全景\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M8 9h8v6H8z\"/></svg></button>\n      <button id=\"full\" data-cmd=\"full\" title=\"切换全屏\" aria-label=\"切换全屏\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M4 4l6 6m10-6l-6 6m6 10l-6-6M4 20l6-6\"/></svg></button>\n      <button data-cmd=\"guide\" class=\"cloud\" title=\"离线与安装\" aria-label=\"离线与安装\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 17H2v-7h4V7h3V4h7v3h3v3h3v7h-3M12 10v11m-4-4l4 4 4-4\"/></svg><i class=\"lamp\"></i></button>\n    </aside>\n  </main>\n  <section id=\"tilt\" aria-label=\"竖屏提示\">\n    <header><img src=\"cat-4.png\" width=\"80\" height=\"60\" alt=\"纸箱里的海盗\"><div><h1>手机横过来，字会大很多。</h1><p>打不开横屏？先关掉屏幕方向锁。</p></div></header>\n    <div class=\"tools\"><button data-cmd=\"zoom\">放大</button><button data-cmd=\"fit\">还原</button><button data-cmd=\"guide\" class=\"gold\"><i class=\"lamp\"></i><span data-state>检查离线包</span></button></div>\n    <p class=\"install-note\" id=\"tilt-note\">在 Safari 里点分享，选“添加到主屏幕”。第一次从图标打开时保持联网。</p>\n  </section>\n</div>\n<section id=\"splash\" aria-label=\"准备实验室\">\n  <div class=\"slab\">\n    <div class=\"bluebar\"><span class=\"stripe\"></span>实验室物语 <span class=\"en\">v1.8.5.1　LAB STORY</span></div>\n    <div class=\"loading-body\">\n      <div class=\"pirate\" aria-label=\"海盗\"><img src=\"cat-1.png\" alt=\"\"><img src=\"cat-0.png\" alt=\"\"></div>\n      <div class=\"load-txt\">\n        <h1 id=\"caption\">开门啦，海盗。</h1>\n        <p id=\"message\" role=\"status\">正在准备实验室…</p>\n        <progress id=\"meter\" max=\"100\" value=\"4\" aria-label=\"准备进度\"></progress>\n        <div class=\"try\"><a id=\"rescue\" href=\"./\">一直没动？点这里重新打开</a><button id=\"retry\" hidden class=\"gold\">重新打开</button><button id=\"online\" hidden>先联网玩</button></div>\n      </div>\n    </div>\n    <footer><i class=\"lamp\"></i><span data-state>检查离线包</span><span id=\"load-note\">直连版 · 首次打开请保持联网</span></footer>\n  </div>\n  <noscript>请允许浏览器运行 JavaScript 后再打开。</noscript>\n</section>\n<div class=\"shade\" id=\"modal\" hidden>\n <section class=\"slab\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"sheet-name\">\n  <div class=\"bluebar\"><span class=\"stripe\"></span><span id=\"sheet-name\">手机上的实验室</span><button class=\"close\" data-cmd=\"close\" aria-label=\"返回游戏\">×</button></div>\n  <div class=\"sheet\" id=\"guide\">\n   <div class=\"status\"><i class=\"lamp\"></i><strong data-state>检查离线包</strong><button class=\"small\" id=\"again\" hidden>重试</button><button class=\"small gold\" id=\"update\" hidden>更新</button></div>\n   <p id=\"detail\" aria-live=\"polite\"></p>\n   <h2>放到主屏幕</h2>\n   <p id=\"install\">用 Safari 打开，点“分享” → “添加到主屏幕”，保留“作为网页 App 打开”。从主屏幕图标联网进一次，看到“可离线”就能断网玩。</p>\n   <h2>用手指玩</h2>\n   <p>点人、工位或按钮。拖动画面看别处，双指放大地图或文字。摆家具时拖到格子上，再点确定。见到海盗，顺着背轻轻摸。</p>\n   <h2>直连版存档</h2>\n   <p>进度保存在这台设备上。换手机前，点「存档 → 备份与换机」导出文件。请从同一个图标或浏览器继续玩。</p>\n   <div class=\"bottom\"><small id=\"version\"></small><a href=\"LICENSES.txt\" target=\"_blank\" rel=\"noopener\">开源许可</a><button class=\"gold\" data-cmd=\"close\">回到实验室</button></div>\n  </div>\n   <div class=\"sheet\" id=\"carry181\" hidden>\n    <p id=\"carry-tip\" aria-live=\"polite\"></p>\n    <input id=\"carry-file\" type=\"file\" accept=\".labstory,.sav,application/octet-stream,application/json\" aria-label=\"选择实验室存档\">\n    <div class=\"bottom\"><button data-cmd=\"close\">返回游戏</button><a id=\"carry-get\" download>保存到文件</a></div>\n   </div>\n   <form class=\"sheet\" id=\"sign\" hidden>\n    <label for=\"lab-name\">给实验室起个名字，最多 12 个字。</label>\n    <input autocomplete=\"off\" type=\"text\" enterkeyhint=\"done\" id=\"lab-name\" maxlength=\"12\" placeholder=\"青禾实验室\">\n    <div class=\"bottom\"><button type=\"button\" data-cmd=\"close\">取消</button><button type=\"submit\" class=\"gold\">挂好门牌</button></div>\n  </form>\n </section>\n</div>\n<script src=\"cache-client.js\"></script>\n<script src=\"phone-save.js\"></script>\n<script src=\"lab.js\"></script>\n<script src=\"mobile.js\"></script>\n</body>\n</html>\n"},{"url":"manifest.webmanifest","size":648,"sha256":"ca29c7e0cced38acf9224cc324bfd18a1871aad127613c8104a213ae93e77b2e"},{"url":"shell.css","size":7365,"sha256":"73542b286d969d7c707b04553efe25399898ef6ef477d912d95bf4e0a1ca45d4"},{"url":"phone-save.js","size":7234,"sha256":"2e1e2e6f64b2fe1f495ae2e20e430b0165d910f37052a55cc55ff777fd3f256e"},{"url":"cache-client.js","size":9060,"sha256":"f71b3e92c4cf47a89ee1023ca6fc6148ba603790944cdb0afdf42ae2fa8f0c89"},{"url":"icon-180.png","size":1017,"sha256":"20329a3e5de3afacb95812b85a411f2b96dcc61eaa4a9a55d918d2abf32773d3"},{"url":"icon-192.png","size":1053,"sha256":"5a9dbc2f7cdd949bc3827c0be7d7dfb10e20d8f1b4ba481cf17e88e9834b87a9"},{"url":"icon-512.png","size":2741,"sha256":"c105d0e255bae9ad8e093f81fed4697fd92a8d5456df31bd26d5353ea9e735bc"},{"url":"cat-0.png","size":1962,"sha256":"5dba9bf21eabac53deabbb7d0fb4c2272cb41e02aaecea9101dd7b6615d739d5"},{"url":"cat-1.png","size":1671,"sha256":"8e94c165a5cc8f253d6b3b76331ce596cc9943746cafc87116a00572bc7002fe"},{"url":"cat-4.png","size":1819,"sha256":"254c953b67f853d741d6a9534fd6063dfd278579ec0d040d9c8fe75586ca115d"},{"url":"lab.audio.worklet.js","size":7298,"sha256":"5b476a9c9ce642c0ee4256436d1bc31d9c38f868aca0f9a8e2a57c18d2dec2a3"},{"url":"lab.audio.position.worklet.js","size":2968,"sha256":"9563a71ccf01e408b2ca37f5a0c9945a49f03c24971c3c7b88bc0c8f047a74a9"},{"url":"inflater.js","size":32665,"sha256":"c3b34f2e9f5e74d4d7d64e01cac7a0c01954c6c406414d42185c7b53d6875ddf"},{"url":"LICENSES.txt","size":107263,"sha256":"613f65600b23f29cba01386f360f8184516702c35771664f66b5665e8881b1b9"},{"url":"lab.js","size":283153,"sha256":"46a2c42421dce706a2fb64803fba94c57c8f9050ac7c3b7ca7f35c335bf9bab9"},{"url":"core-0-422e69ff99.dat","size":3145728,"sha256":"422e69ff99894f7c9f359ea5c4e5d6a96e5c07bef337fcb2dd17df69e4887422"},{"url":"core-1-397364ac62.dat","size":3145728,"sha256":"397364ac62ca6f72629adc91b3d085d7545661811b34e49cca9b429a70765c3e"},{"url":"core-2-c1f8286238.dat","size":3145728,"sha256":"c1f8286238f7023d5f89a39512970af6a125a753f7dad94a5ad847d508ffca27"},{"url":"core-3-97f8cb13b9.dat","size":183023,"sha256":"97f8cb13b9092807d0fc0e9c7382cff78526b9b2cc45f5d1260254e45eca8344"},{"url":"data-0-8505f234ef.dat","size":3145728,"sha256":"8505f234ef3c02343d3ad8be9af265cfbf9e82a3158c748eb4e0928e17b3ca63"},{"url":"data-1-f66d2c3ebe.dat","size":3145728,"sha256":"f66d2c3ebece8956af62063d0fab1640cf7b3d352c5b6522bbb2868e91f34317"},{"url":"data-2-8634a33608.dat","size":3145728,"sha256":"8634a33608042bb008206ea2fbfa4b5e28901caec7480ca76f92424e5c14fbe3"},{"url":"data-3-26fc33cf6d.dat","size":3145728,"sha256":"26fc33cf6d09aa7f9b24c9f7e962098585967a2bcf4e7f66ac7c5b25e09e0887"},{"url":"data-4-b8f7f5843e.dat","size":3145728,"sha256":"b8f7f5843eb5a4d5d5ffebe9de7ceaac6e0486551ff61117d93ca352acd0eb52"},{"url":"data-5-bd9a963597.dat","size":3145728,"sha256":"bd9a96359742a4544600edf5072db1168e64d959fa3b5a18cbca0e6d882393b3"},{"url":"data-6-f0e17eb2c5.dat","size":3145728,"sha256":"f0e17eb2c58c75a23facc06c0e240438141c1aef18b2e61fa0fdda5b183e4e2f"},{"url":"data-7-d41b01c177.dat","size":3145728,"sha256":"d41b01c1777cc567424306347c9982ea6b457d711a4eb69ac1fa3c67b34a9e2e"},{"url":"data-8-f8059ec15b.dat","size":3145728,"sha256":"f8059ec15b424bed700df38b032de1630054a4a78c66092f9e41598b234763b1"},{"url":"data-9-4c1b51d5a4.dat","size":1774512,"sha256":"4c1b51d5a42cdcd1e9992fd8e84dcf03d1cc35cee8622fc95f700862c6a092ad"},{"url":"mobile.js","size":23371,"sha256":"51722ea0c45c1e10a076fd0bf294a274415b9e89013f644bb27034632f55a033"}];
const ROOT = new URL('./', self.location.href);
const ENTRY = new URL('index.html', ROOT).href;
const MARKER = new URL('worker.js?verified', ROOT).href;
const PREFIX = 'labstory:offline:v1:' + encodeURIComponent(ROOT.pathname) + ':';
const assets = new Map();
let total = 0;

if (self.registration.scope !== ROOT.href || !/^[\w.-]+$/.test(BUILD) || !Array.isArray(FILES)) {
  throw new Error('Invalid game scope or release');
}
for (const file of FILES) {
  const path = file.url;
  if (typeof path !== 'string' || !path || path.trim() !== path ||
      /[\\?#:\x00-\x1f]|%(?:2e|2f|5c|00)/i.test(path) ||
      path.split('/').some(part => !part || part === '.' || part === '..') ||
      !Number.isSafeInteger(file.size) || file.size < 0 || !/^[0-9a-f]{64}$/.test(file.sha256)) {
    throw new Error('Invalid game asset');
  }
  const url = new URL(path, ROOT).href;
  if (!url.startsWith(ROOT.href) || url === self.location.href || assets.has(url)) {
    throw new Error('Invalid game URL');
  }
  assets.set(url, file);
  total += file.size;
}
if (!assets.has(ENTRY) || !Number.isSafeInteger(total) || !total) throw new Error('Invalid game entry');

async function digest(bytes) {
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
}

// Include the inventory in the cache identity even if a release ID gets reused.
let namePromise;
function cacheName() {
  if (!namePromise) {
    namePromise = digest(new TextEncoder().encode(JSON.stringify(FILES)))
      .then(id => PREFIX + BUILD + ':' + id);
  }
  return namePromise;
}

function isPage(url) {
  const page = new URL(url);
  page.search = '';
  page.hash = '';
  return page.href === ROOT.href || page.href === ENTRY;
}

async function complete(cache) {
  const keys = new Set((await cache.keys()).map(request => request.url));
  if (!keys.has(MARKER)) return false;
  for (const url of assets.keys()) if (!keys.has(url)) return false;
  return true;
}

function expectedType(path, type) {
  const html = type === 'text/html' || type === 'application/xhtml+xml';
  if (/\.html?$/i.test(path)) return html;
  if (html) return false;
  if (/\.m?js$/i.test(path)) return /^(text|application)\/(x-)?(java|ecma)script$/.test(type);
  if (/\.css$/i.test(path)) return type === 'text/css';
  if (/\.png$/i.test(path)) return type === 'image/png';
  if (/\.wasm$/i.test(path)) return type === 'application/wasm' || type === 'application/octet-stream';
  if (/\.(webmanifest|json)$/i.test(path)) {
    return ['application/manifest+json', 'application/json', 'application/octet-stream'].includes(type);
  }
  return true;
}

async function download(url, file) {
  // The online entry may include per-visit additions from the hosting service.
  // Use only our original, integrity-checked application shell for offline use.
  if (url === ENTRY && typeof file.shell === 'string') {
    const bytes = new TextEncoder().encode(file.shell);
    if (bytes.byteLength !== file.size || await digest(bytes) !== file.sha256) {
      throw new Error('Offline shell verification failed');
    }
    return new Response(bytes, {headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer'
    }});
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 80000);
  try {
    try {
      return await checkedResponse(url, file, controller.signal);
    } catch (err) {
      // Some static origins canonicalize /index.html to /. Keep redirects
      // blocked and verify that the same-origin canonical page is byte-exact.
      if (url !== ENTRY || err?.name !== 'TypeError' || controller.signal.aborted) throw err;
      return await checkedResponse(ROOT.href, file, controller.signal);
    }
  } finally {
    clearTimeout(timer);
  }
}

async function checkedResponse(url, file, signal) {
  const response = await fetch(url, {
    cache: 'no-store', credentials: 'same-origin', redirect: 'error', referrerPolicy: 'no-referrer', signal
  });
  const type = (response.headers.get('Content-Type') || '').split(';')[0].trim().toLowerCase();
  if (response.status !== 200 || response.redirected || response.url !== url ||
      response.type !== 'basic' || !expectedType(file.url, type)) {
    throw new Error('Unexpected game response');
  }
  const bytes = await response.arrayBuffer();
  if (bytes.byteLength !== file.size || await digest(bytes) !== file.sha256) {
    throw new Error('Game file verification failed');
  }
  // Store only the shipped bytes and rendering/security headers, never session
  // metadata. The body is already decoded, so do not copy Content-Encoding.
  const headers = new Headers();
  for (const header of [
    'Content-Type', 'Content-Security-Policy', 'Cross-Origin-Embedder-Policy',
    'Cross-Origin-Opener-Policy', 'Cross-Origin-Resource-Policy', 'X-Content-Type-Options',
    'Referrer-Policy', 'Permissions-Policy'
  ]) {
    if (response.headers.has(header)) headers.set(header, response.headers.get(header));
  }
  headers.set('Content-Length', String(bytes.byteLength));
  return new Response(bytes, { headers });
}

let loaded = 0;
let usable;
let preparing = null;
const listeners = new Set();
function send(port, state) {
  try {
    port.postMessage({ state, build: BUILD, loaded: state === 'verified' ? total : loaded, total });
  } catch { listeners.delete(port); }
}

// A new version can reuse identical, content-addressed data chunks.
// Never borrow executable code or trust a stale receipt in place of a hash.
async function previousFiles(current) {
  try {
    const receipts = [];
    for (const name of (await caches.keys()).reverse()) {
      if (current === name || !name.startsWith(PREFIX)) continue;
      const old = await caches.open(name);
      const marker = await old.match(MARKER);
      if (marker && name.startsWith(PREFIX + await marker.text() + ':')) receipts.push(old);
    }
    return receipts;
  } catch { return []; }
}

async function reusableChunk(previous, url, file) {
  const part = /^(?:core|data)-\d+-([a-f0-9]{10})\.dat$/.exec(file.url);
  if (!part || !file.sha256.startsWith(part[1])) return null;
  for (const old of previous) {
    try {
      const response = await old.match(url);
      if (!response || !response.ok) continue;
      const bytes = await response.arrayBuffer();
      if (bytes.byteLength !== file.size || await digest(bytes) !== file.sha256) continue;
      return new Response(bytes, { headers: {
        'Content-Type':'application/octet-stream',
        'Content-Length':String(file.size),
        'X-Content-Type-Options':'nosniff'
      }});
    } catch { /* Keep the verified download path if the old file was evicted. */ }
  }
  return null;
}

async function downloadVerified(url, file) {
  if (!DIRECT) return download(url, file);
  // A brief interruption must not restart the whole first download.
  // Each attempt gets its own timeout and integrity check.
  for (let attempt=0;;attempt++) {
    try { return await download(url,file); }
    catch (error) {
      if (attempt>=2 || self.navigator.onLine===false) throw error;
      await new Promise(resolve=>setTimeout(resolve,600*(attempt+1)));
    }
  }
}

async function populate() {
  loaded = 0;
  const name = await cacheName();
  const cache = await caches.open(name);
  if (await complete(cache)) { usable = true; return; }
  usable = false;
  // The receipt is written last. A failed update never mutates the previous
  // release. A repair of an evicted asset can reuse certified siblings.
  const repair = !!(await cache.match(MARKER));
  const previous = await previousFiles(name);
  try {
    const pending = assets.entries();
    let failure = null;
    const run = async () => {
      try {
        while (!failure) {
          const next = pending.next();
          if (next.done) return;
          const [url,file] = next.value;
          if (!repair || !(await cache.match(url))) {
            const shared = await reusableChunk(previous, url, file);
            await cache.put(url, shared || await downloadVerified(url, file));
          }
          loaded += file.size;
          for (const port of listeners) send(port, 'downloading');
        }
      } catch (err) {
        failure = err || new Error('Asset download failed');
      }
    };
    // Await all in-flight writes before clearing a failed installation.
    await Promise.all(Array.from({length:DIRECT?3:1},run));
    if (failure) throw failure;
    await cache.put(MARKER, new Response(BUILD));
    if (!(await complete(cache))) throw new Error('Incomplete game cache');
    usable = true;
  } catch (error) {
    if (!repair) await caches.delete(name);
    throw error;
  }
}

function prepare() {
  if (!preparing) preparing = populate().finally(() => { preparing = null; });
  return preparing;
}

self.addEventListener('install', event => {
  // Let the browser roll back a failed installation. Never skip waiting here.
  event.waitUntil(prepare());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const name = await cacheName();
    if (!(await complete(await caches.open(name)))) return;
    await self.clients.claim();
    // Defer pruning until the browser has actually handed this version control.
    const keys = await caches.keys();
    if (self.registration.installing) return;
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== name)
      .map(key => caches.delete(key).catch(() => false)));
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('Range')) return;
  const url = req.mode === 'navigate' && isPage(req.url) ? ENTRY : req.url;
  if (!assets.has(url)) return;
  event.respondWith((async () => {
    try {
      const cache = await caches.open(await cacheName());
      // If the browser evicted a file, load a fresh online page and all its
      // dependencies together instead of stitching two releases together.
      if (usable === undefined || req.mode === 'navigate') usable = await complete(cache);
      if (usable) {
        const hit = await cache.match(url);
        if (hit) return hit;
        usable = false;
      }
    } catch { /* Storage can be disabled or evicted while the game is open. */ }
    // An authenticated server may now serve a sign-in screen. Never cache misses.
    return fetch(req);
  })());
});

async function respond(event, port, command) {
  try {
    if (command === 'activate') {
      if (!(await complete(await caches.open(await cacheName())))) return send(port, 'error');
      const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      if (windows.some(client => client.id !== event.source.id && isPage(client.url))) {
        return send(port, 'busy');
      }
      await self.skipWaiting();
      return send(port, 'accepted');
    }
    listeners.add(port);
    if (preparing || (command === 'retry' && !(await complete(await caches.open(await cacheName()))))) {
      const job = preparing || prepare();
      send(port, 'downloading');
      await job;
    }
    send(port, await complete(await caches.open(await cacheName())) ? 'verified' : 'error');
  } catch {
    send(port, 'error');
  } finally {
    listeners.delete(port);
    port.close();
  }
}

self.addEventListener('message', event => {
  const data = event.data;
  if (!data || data.app !== 'labstory-offline-v1' || !event.ports[0] ||
      !event.source || !isPage(event.source.url) ||
      !['status', 'retry', 'activate'].includes(data.command)) return;
  event.waitUntil(respond(event, event.ports[0], data.command));
});
