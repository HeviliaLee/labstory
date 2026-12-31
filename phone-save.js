/* Godot owns /userfs. This bridge only forwards lifecycle events and errors. */
(() => {
  'use strict';
  let handler = null;
  let warning = null;
  let retryTimer = 0;
  let attempts = 0;
  let lastBusy = 0;
  let claimResult = null;
  let releaseLock = null;
  let unguarded = false;
  let retired = false;
  let reloading = false;
  const text = {
    unavailable: '无法使用本机存储。本次进度无法保存，请先检查浏览器的网站数据设置。',
    write: '自动存档失败。请先保留此页面，尝试保存到其他手动槽位。',
    sync: '进度未能写入本机。先别关闭页面，请检查剩余空间，再手动保存。',
    single: '当前浏览器无法检查重复窗口。请只打开一份游戏，以免覆盖进度。'
  };
  function warn(kind) {
    if (retired || !text[kind]) return;
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', () => warn(kind), { once: true });
      return;
    }
    if (warning) {
      warning.firstChild.textContent = text[kind];
      return;
    }
    const box = document.createElement('div');
    box.setAttribute('role', 'alert');
    box.style.cssText = [
      'position:fixed', 'z-index:2147483646', 'left:50%', 'transform:translateX(-50%)',
      'top:max(8px,env(safe-area-inset-top))', 'width:min(420px,86vw)',
      'box-sizing:border-box', 'display:flex', 'align-items:center', 'gap:8px',
      'padding:8px 10px 8px 14px', 'border-radius:12px', 'border:1px solid #facd81',
      'background:#192b42', 'color:#fff1d3', 'font:600 14px/1.5 system-ui,sans-serif',
      'box-shadow:0 4px 16px #06132755', 'text-align:left', 'pointer-events:auto'
    ].join(';');
    const label = document.createElement('span');
    label.textContent = text[kind];
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = '知道了';
    close.style.cssText = 'flex:none;min-height:44px;padding:0 10px;border:0;border-radius:8px;color:#182e48;background:#facd81;font:inherit;touch-action:manipulation';
    close.addEventListener('click', () => {
      box.remove();
      warning = null;
    });
    box.append(label, close);
    document.body.appendChild(box);
    warning = box;
  }

  // Godot's IDBFS reconciles all files in /userfs, including removed files.
  // Obtain exclusivity before the engine mounts its in-memory snapshot.
  function tryLock() {
    return new Promise((resolve, reject) => {
      window.navigator.locks.request('labstory-userfs', { mode: 'exclusive', ifAvailable: true }, lock => {
        if (!lock || retired) {
          resolve(false);
          return;
        }
        return new Promise(release => {
          releaseLock = release;
          resolve(true);
        });
      }).catch(reject);
    });
  }
  function showConflict() {
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', showConflict, { once: true });
      return;
    }
    const panel = document.createElement('section');
    panel.setAttribute('role', 'alert');
    panel.style.cssText = 'position:fixed;inset:0;z-index:2147483646;display:grid;align-content:center;justify-items:center;gap:20px;padding:32px;background:#102a52;color:#f9f1dd;font:600 17px/1.65 system-ui,sans-serif;text-align:center';
    const message = document.createElement('div');
    message.style.maxWidth = '23em';
    message.textContent = '实验室物语已在另一个窗口运行。请先在那边保存进度并关闭窗口，再重新打开。';
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.textContent = '重新打开';
    retry.style.cssText = 'min-height:48px;padding:0 24px;border:0;border-radius:10px;color:#102a52;background:#facd81;font:inherit;touch-action:manipulation';
    retry.addEventListener('click', () => window.location.reload());
    panel.append(message, retry);
    document.body.appendChild(panel);
  }
  async function acquire() {
    try {
      if (window.navigator?.locks?.request) {
        if (await tryLock()) return !retired;
      } else {
        unguarded = true;
        return !retired;
      }
    } catch {
      // Some contexts expose navigator.locks but deny the request.
      unguarded = true;
      return !retired;
    }
    if (retired) return false;
    // A normal reload may briefly overlap the previous document's teardown.
    await new Promise(resolve => setTimeout(resolve, 220));
    if (retired) return false;
    try {
      if (await tryLock()) return !retired;
    } catch {
      // An active owner was already observed. Stay blocked on an error.
    }
    if (!retired) showConflict();
    return false;
  }
  function claim() {
    if (retired) return Promise.resolve(false);
    if (!claimResult) claimResult = acquire();
    return claimResult;
  }

  // The non-threaded Godot 4.8 export reports these only to onPrintError.
  // A busy sync can skip a newly requested flush, so retry outside the JS
  // callback stack. Limit retries if a storage transaction stays blocked.
  function engineError(...args) {
    const message = args.filter(arg => typeof arg === 'string').join(' ');
    if (message.includes('Failed to save IDB file system')) {
      warn('sync');
    } else if (handler && message.includes('Already syncing!') && !retryTimer) {
      const now = Date.now();
      if (now - lastBusy > 5000) attempts = 0;
      lastBusy = now;
      if (attempts >= 3) return;
      retryTimer = setTimeout(() => {
        retryTimer = 0;
        if (handler) handler('retry');
      }, [120, 400, 1000][attempts++]);
    }
  }

  function hide() { if (handler && !retired) handler('hide'); }
  function resume() { if (handler && !retired && !document.hidden) handler('resume'); }
  function visibility() { if (document.hidden) hide(); else resume(); }

  function retire() {
    if (retired) return;
    retired = true;
    if (handler) handler('retire');
    detach();
    if (releaseLock) releaseLock();
    releaseLock = null;
  }
  // Normal app switching retains the lock. A BFCache document is leaving the
  // page entirely: retire its stale in-memory file system before releasing it.
  window.addEventListener('pagehide', event => {
    hide();
    if (event.persisted) retire();
  }, true);
  window.addEventListener('pageshow', event => {
    if (retired || event.persisted) {
      retire();
      if (!reloading) {
        reloading = true;
        window.location.reload();
      }
    } else {
      resume();
    }
  }, true);
  function detach() {
    handler = null;
    clearTimeout(retryTimer);
    retryTimer = 0;
    attempts = 0;
    document.removeEventListener('visibilitychange', visibility);
    document.removeEventListener('freeze', hide);
    document.removeEventListener('resume', resume);
  }
  function attach(callback) {
    detach();
    if (retired) {
      callback('retire');
      return;
    }
    handler = callback;
    if (unguarded) warn('single');
    document.addEventListener('visibilitychange', visibility);
    document.addEventListener('freeze', hide);
    document.addEventListener('resume', resume);
  }
  window.LabStorySave = Object.freeze({ claim, attach, detach, warn, engineError });
})();
