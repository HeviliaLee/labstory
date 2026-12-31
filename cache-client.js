/* Classic script. The game starts independently of offline preparation. */
(() => {
  'use strict';
  const root = new URL('./', document.currentScript.src);
  const script = new URL('worker.js', root).href;
  let service;
  try { service = navigator.serviceWorker; } catch { /* Sandboxed or disabled. */ }
  const observed = new WeakSet();
  let options = {}, registration, candidate, available, applying = false;
  let session = 0, sequence = 0;

  function show(state, message, info = {}) {
    if (options.onStatus) options.onStatus({
      state, message, build: info.build || options.build, check: info.check || '',
      loaded: info.loaded || 0, total: info.total || 0
    });
  }

  function ask(worker, command, progress) {
    return new Promise((resolve, reject) => {
      const pair = new MessageChannel();
      let timer;
      function finish(result) {
        clearTimeout(timer);
        pair.port1.close();
        if (result) resolve(result);
        else reject(new Error('Offline worker unavailable'));
      }
      function watch() {
        clearTimeout(timer);
        timer = setTimeout(() => finish(), 90000);
      }
      pair.port1.onmessage = ({ data }) => {
        if (data.state !== 'downloading') return finish(data);
        watch();
        if (progress) progress(data);
      };
      pair.port1.onmessageerror = () => finish();
      watch();
      try {
        worker.postMessage({ app: 'labstory-offline-v1', command }, [pair.port2]);
      } catch { finish(); }
    });
  }

  async function failure() {
    const id = ++sequence;
    available = null;
    let previous;
    try {
      if (registration && registration.active && registration.active.state === 'activated') {
        previous = await ask(registration.active, 'status');
      }
    } catch { /* No verified fallback. */ }
    if (id !== sequence || applying) return;
    if (previous && previous.state === 'verified') {
      show('error', '更新未完成，原版仍可离线玩。联网后可重试。', previous);
    } else {
      show('error', '离线下载未完成，仍可联网玩。请检查网络和可用空间后重试。');
    }
  }

  function observe(worker) {
    if (observed.has(worker)) return;
    observed.add(worker);
    worker.addEventListener('statechange', () => {
      if (worker !== candidate || applying) return;
      if (worker.state === 'redundant') failure();
      else inspect();
    });
  }

  async function inspect(retry = false, check = '') {
    if (applying) return;
    const id = ++sequence;
    available = null;
    const worker = registration.installing || registration.waiting || registration.active;
    if (!worker) return failure();
    candidate = worker;
    observe(worker);
    try {
      const progress = data => {
        if (id !== sequence || applying) return;
        const percent = Math.floor(100 * data.loaded / Math.max(1, data.total));
        const text = data.build && data.build !== options.build ?
          '正在下载新版 v' + data.build.split('-')[0] : '正在准备离线资源';
        show('downloading', text + ' · ' + percent + '%', data);
      };
      // Asking for a repair always announces a download. Check the
      // receipt first so an intact copy never flashes "下载 0%".
      let result = await ask(worker, 'status', progress);
      if (retry && result.state !== 'verified' && id === sequence && !applying) {
        result = await ask(worker, 'retry', progress);
      }
      if (id !== sequence || applying) return;
      // The installation promise may resolve just before the state transition.
      if (worker.state === 'installing' || worker.state === 'activating' ||
          (worker.state === 'installed' && !registration.active)) return;
      if (result.state !== 'verified' || worker.state === 'redundant') return failure();
      if (worker.state === 'installed' || result.build !== options.build) {
        available = { worker, result };
        show('update', worker.state === 'installed' ? '新版已下载。请先保存进度，再更新游戏。' :
          '离线版本与当前游戏不同。请先保存进度，再切换版本。', result);
      } else if (check === 'network') {
        show('ready', '没连上更新服务，当前版本仍可离线玩。换个网络再试试。', { ...result, check });
      } else if (check === 'current') {
        show('ready', '已是最新版 v' + result.build.split('-')[0] + '。游戏文件已保存在本机。', { ...result, check });
      } else {
        show('ready', '游戏文件已存在本机。可以关掉网络，下次从同一入口打开。', result);
      }
    } catch {
      if (id === sequence && !applying) return failure();
    }
  }

  // An installed app may open repeatedly on the way to work, with no signal.
  // Check automatically at most once every 6 hours. A manual check always wins.
  function checkDue(registered = false) {
    if (navigator.onLine === false && !registered) return false;
    try {
      const key = 'labstory:last-update:' + root.pathname;
      const now = Date.now();
      const when = Number(window.localStorage.getItem(key));
      if (!registered && when > 0 && now >= when && now - when < 21600000) return false;
      window.localStorage.setItem(key, String(now));
    } catch { /* No localStorage: service workers can still work. */ }
    return true;
  }

  async function connect(retry) {
    if (applying) return;
    const id = ++session;
    ++sequence;
    available = null;
    if (!service || !window.isSecureContext || !/^https?:$/.test(root.protocol) ||
        typeof MessageChannel === 'undefined') {
      show('unsupported', '当前环境不支持离线保存，仍可直接玩。');
      return;
    }
    show('checking', retry ? '正在检查更新…' : '正在检查离线资源…');
    try {
      let reg = await service.getRegistration(root.href);
      if (id !== session) return;
      if (reg && reg.scope === root.href && (reg.installing || reg.waiting || reg.active)) {
        if ([reg.installing, reg.waiting, reg.active].some(w => w && w.scriptURL !== script)) {
          show('unsupported', '此地址已有其他离线应用，仍可联网玩。');
          return;
        }
      } else {
        reg = await service.register(script, { scope: root.href, updateViaCache: 'none' });
        checkDue(true);
      }
      if (id !== session) return;
      if (registration !== reg) {
        registration = reg;
        reg.addEventListener('updatefound', () => {
          if (registration === reg) inspect();
        });
      }
      let checked = '';
      if (retry && reg.active && !reg.installing && !reg.waiting) {
        let timer;
        try {
          const timeout = new Promise((_, reject) => {
            timer = setTimeout(() => reject(new Error('Check timed out')), 20000);
          });
          await Promise.race([reg.update(), timeout]);
          checked = navigator.onLine === false ? 'network' : 'current';
        } catch {
          // Local integrity is independent of whether the server replied.
          checked = 'network';
        } finally {
          clearTimeout(timer);
        }
      }
      if (id !== session) return;
      const check = inspect(retry, checked);
      // A network error must not mask a verified copy when launching offline.
      if (!retry && reg.active && !reg.installing && !reg.waiting && checkDue()) {
        reg.update().catch(() => {});
      }
      await check;
    } catch {
      if (id === session) await failure();
    }
  }

  function activated(worker) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => done(false), 15000);
      function done(ok) {
        clearTimeout(timer);
        worker.removeEventListener('statechange', check);
        if (ok) resolve();
        else reject(new Error('Activation failed'));
      }
      function check() {
        if (worker.state === 'activated') done(true);
        if (worker.state === 'redundant') done(false);
      }
      worker.addEventListener('statechange', check);
      check();
    });
  }

  async function applyUpdate() {
    if (!available || applying || !window.confirm(
      '更新会重新打开游戏，未保存的进度会丢失。已保存进度，确定现在更新吗？'
    )) return;
    const { worker, result } = available;
    applying = true;
    ++sequence;
    try {
      const answer = await ask(worker, 'activate');
      if (answer.state === 'busy') {
        applying = false;
        show('update', '请先保存并关闭其他游戏窗口，再更新。', result);
        return;
      }
      if (answer.state !== 'accepted') throw new Error('Update unavailable');
      await activated(worker);
      window.location.reload();
    } catch {
      applying = false;
      await failure();
    }
  }

  window.LabOffline = Object.freeze({
    start(config) { options = config; return connect(false); },
    retry() { return connect(true); },
    applyUpdate
  });
})();
