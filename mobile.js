(() => {
  'use strict';
  const {build, runtime, localOnly=false} = {"build":"1.8.5.1-754aec88c9","runtime":{"lab.wasm":{"gzip":true,"size":32012415,"parts":[{"url":"core-0-422e69ff99.dat","sha256":"422e69ff99894f7c9f359ea5c4e5d6a96e5c07bef337fcb2dd17df69e4887422","size":3145728},{"url":"core-1-397364ac62.dat","sha256":"397364ac62ca6f72629adc91b3d085d7545661811b34e49cca9b429a70765c3e","size":3145728},{"url":"core-2-c1f8286238.dat","sha256":"c1f8286238f7023d5f89a39512970af6a125a753f7dad94a5ad847d508ffca27","size":3145728},{"url":"core-3-97f8cb13b9.dat","sha256":"97f8cb13b9092807d0fc0e9c7382cff78526b9b2cc45f5d1260254e45eca8344","size":183023}]},"lab.pck":{"gzip":false,"size":30086064,"parts":[{"url":"data-0-8505f234ef.dat","sha256":"8505f234ef3c02343d3ad8be9af265cfbf9e82a3158c748eb4e0928e17b3ca63","size":3145728},{"url":"data-1-f66d2c3ebe.dat","sha256":"f66d2c3ebece8956af62063d0fab1640cf7b3d352c5b6522bbb2868e91f34317","size":3145728},{"url":"data-2-8634a33608.dat","sha256":"8634a33608042bb008206ea2fbfa4b5e28901caec7480ca76f92424e5c14fbe3","size":3145728},{"url":"data-3-26fc33cf6d.dat","sha256":"26fc33cf6d09aa7f9b24c9f7e962098585967a2bcf4e7f66ac7c5b25e09e0887","size":3145728},{"url":"data-4-b8f7f5843e.dat","sha256":"b8f7f5843eb5a4d5d5ffebe9de7ceaac6e0486551ff61117d93ca352acd0eb52","size":3145728},{"url":"data-5-bd9a963597.dat","sha256":"bd9a96359742a4544600edf5072db1168e64d959fa3b5a18cbca0e6d882393b3","size":3145728},{"url":"data-6-f0e17eb2c5.dat","sha256":"f0e17eb2c58c75a23facc06c0e240438141c1aef18b2e61fa0fdda5b183e4e2f","size":3145728},{"url":"data-7-d41b01c177.dat","sha256":"d41b01c1777cc567424306347c9982ea6b457d711a4eb69ac1fa3c67b34a9e2e","size":3145728},{"url":"data-8-f8059ec15b.dat","sha256":"f8059ec15b424bed700df38b032de1630054a4a78c66092f9e41598b234763b1","size":3145728},{"url":"data-9-4c1b51d5a4.dat","sha256":"4c1b51d5a42cdcd1e9992fd8e84dcf03d1cc35cee8622fc95f700862c6a092ad","size":1774512}]}},"localOnly":true};
  const $ = id => document.getElementById(id);
  const root = document.documentElement, game = $('game');
  let bridge, engine, bootTimer, started=false, mounted=false, dead=false, decoder;
  let maxProgress=4, warm=true, resumeTimer, deadline=0;
  function armStartup() {
    clearTimeout(bootTimer);
    if(mounted||dead||document.hidden)return;
    if(!started) {
      bootTimer=setTimeout(()=>{$('online').hidden=false;},7000);
      return;
    }
    if(deadline===0)return;
    bootTimer=setTimeout(()=>{
      if(!mounted && !document.hidden)fail('等得有点久。','检查网络和剩余空间，关闭其他游戏窗口后重试。');
    },deadline);
  }
  const standalone=navigator.standalone===true || matchMedia('(display-mode: standalone)').matches;
  const apple=/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  const isPhone=apple || navigator.maxTouchPoints>0 || /Android/.test(navigator.userAgent);
  const canFull=!!(document.fullscreenEnabled && root.requestFullscreen);
  $('version').textContent='触控版 '+build.split('-')[0];
  $('full').hidden=!canFull || standalone;
  if(standalone) {
    $('tilt-note').textContent='拖动看别处，双指放大文字。本地档保存在这个图标里。';
    $('install').textContent='已经从主屏幕打开。请在这里开始或继续游戏，浏览器标签里的进度可能和这里不同。';
  } else if(!apple) {
    const text=isPhone?'在浏览器菜单选“安装应用”或“添加到主屏幕”。从图标联网打开一次，等到显示“可离线”。':
      '手机用 Safari 或 Chrome 打开这个网址，在分享或菜单里选“添加到主屏幕”。从图标联网打开一次，等到显示“可离线”。';
    $('install').textContent=text;
    $('tilt-note').textContent=text;
  }
  function fit() {
    const w=$('safe').clientWidth, h=$('safe').clientHeight;
    if(!w || !h)return;
    const portrait=h>w*1.02;
    root.dataset.portrait=String(portrait);
    const rail=!portrait && w-h*16/9>=52 && h>=220;
    $('rail').hidden=!rail;
    // The backing store and Godot input coordinates stay 1280 by 720.
    const width=Math.floor(Math.min(w-(rail?54:0), h*16/9));
    $('stage').style.width=width+'px';
    $('stage').style.height=Math.floor(width*9/16)+'px';
    if(portrait) $('tilt').style.maxHeight=Math.max(0,h-Math.floor(width*9/16)-4)+'px';
    else $('tilt').style.maxHeight='';
    if(window.visualViewport){
      const vv=visualViewport;
      $('modal').style.height=vv.height+'px';
      $('modal').style.top=vv.offsetTop+'px';
    }
  }
  function adjust(){
    fit();clearTimeout(resumeTimer);
    resumeTimer=setTimeout(fit,210);
  }
  window.addEventListener('resize',adjust);
  window.addEventListener('orientationchange',()=>{bridge?.('hide');adjust();});
  window.visualViewport?.addEventListener('resize',adjust);
  window.visualViewport?.addEventListener('scroll',adjust);
  if(window.ResizeObserver)new ResizeObserver(fit).observe($('safe'));
  adjust();
  const stop = e => e.preventDefault();
  for(const name of ['contextmenu','gesturestart','gesturechange','gestureend','dragstart']) game.addEventListener(name,stop,{passive:false});
  // Emscripten 4.8 forwards both touchcancel and touchend as release.
  // Roll back the press before the engine sees it. Do not stop propagation.
  window.addEventListener('touchcancel',e=>{if(e.target===game)bridge?.('hide');},true);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden) {
      bridge?.('hide');
      clearTimeout(bootTimer);
    } else {
      adjust();
      armStartup();
    }
  },true);
  // WebKit can lose the first frame even after the title has attached.
  // Never auto-reload a run, a touched title or the device-pairing page.
  const bootRetryKey='lab-graphics:'+location.pathname+':'+build;
  let titleOnly=false, leftBoot=false;
  function finishBoot(){
    leftBoot=true;
    if(!dead)try{sessionStorage.removeItem(bootRetryKey);}catch{}
  }
  for(const name of ['pointerdown','touchstart','keydown']){
    window.addEventListener(name,()=>{if(mounted&&!leftBoot)finishBoot()},{capture:true,passive:true});
  }
  function retryGraphics(){
    if(!started || dead || leftBoot || ((mounted || bridge) && !titleOnly))return false;
    try{
      if(sessionStorage.getItem(bootRetryKey))return false;
      sessionStorage.setItem(bootRetryKey,'1');
      if(sessionStorage.getItem(bootRetryKey)!=='1')return false;
    }catch{return false;}
    dead=true;
    clearTimeout(bootTimer);
    $('safe').inert=true;
    $('splash').hidden=false;
    $('online').hidden=true;
    $('caption').textContent='画面没连上。';
    $('message').textContent='正在重新打开实验室…';
    setTimeout(()=>location.reload(),1800);
    return true;
  }
  game.addEventListener('webglcontextlost',event => {
    // The exported engine also registers a blocking English alert. Its
    // modal loop can keep our recovery UI and save flush from painting.
    event.preventDefault();
    event.stopImmediatePropagation();
    if(dead || retryGraphics())return;
    try{bridge?.('hide');window.dispatchEvent(new Event('pagehide'));}catch{}
    fail('画面中断了。','再打开一次，试试从最近的存档继续。');
  },true);
  function sheet(mode){
    if(!mounted) return;
    bridge?.('hide');
    $('modal').hidden=false;
    $('guide').hidden=mode!=='guide';
    $('sign').hidden=mode!=='name';
    $('carry181').hidden=mode!=='carry';
    $('sheet-name').textContent=mode==='name'?'实验室的门牌':'手机上的实验室';
    $('guide').scrollTop=0;
    $('safe').inert=true;
    if(mode==='guide') $('modal').querySelector('.close').focus({preventScroll:true});
    fit();
  }
  function closeSheet(){
    if($('modal').hidden)return;
    $('lab-name').blur();
    $('lab-name').readOnly=false;
    $('modal').hidden=true;
    $('safe').inert=false;
    game.focus({preventScroll:true});
    window.scrollTo(0,0);
    adjust();
  }
  document.addEventListener('keydown',e=>{
    if(!$('modal').hidden){
      e.stopPropagation();
      if(e.key==='Escape'){e.preventDefault();closeSheet();}
    }
  },true);
  document.addEventListener('keyup',e=>{if(!$('modal').hidden)e.stopPropagation();},true);
  let editing='name';
  function copySeed(value){
    const seed=String(value);
    if(!/^\d{1,9}$/.test(seed))return;
    editing='seed';
    sheet('name');
    const input=$('lab-name');
    input.readOnly=true;
    input.maxLength=9;
    input.value=seed;
    $('sheet-name').textContent='分享开局种子';
    document.querySelector('label[for="lab-name"]').textContent='同一版本可重现开局。只复制数字，不分享进度。';
    document.querySelector('#sign button[type=submit]').textContent='复制种子';
    input.focus({preventScroll:true});input.select();
  }
  $('sign').addEventListener('submit',event=>{
    event.preventDefault();
    const text=$('lab-name').value.normalize('NFC').trim();
    const command=editing;
    if(command==='seed'){
      const field=$('lab-name');
      field.focus({preventScroll:true});field.select();
      const done=()=>{if(editing==='seed' && !$('modal').hidden) document.querySelector('#sign button[type=submit]').textContent='已复制';};
      const help=()=>{if(editing==='seed')document.querySelector('label[for="lab-name"]').textContent='长按下方数字，选择「复制」。';};
      try{
        if(navigator.clipboard?.writeText){navigator.clipboard.writeText(text).then(done,help);}
        else if(document.execCommand('copy'))done();
        else help();
      }catch{help()}
      return;
    }
    closeSheet();bridge?.(command,text);
  });
  document.addEventListener('click',e=>{
    const command=e.target.closest('[data-cmd]')?.dataset.cmd;
    if(!command)return;
    if(command==='close') closeSheet();
    else if(command==='guide') sheet('guide');
    else if(command==='full'){
      const p=document.fullscreenElement?document.exitFullscreen():root.requestFullscreen();
      p?.then(adjust).catch(()=>{$('full').hidden=true;adjust();});
    }else if(bridge){bridge(command);game.focus({preventScroll:true});}
  });
  function renameLab(text,teacher=false){
    editing='name';
    sheet('name');
    const field=$('lab-name');
    $('sheet-name').textContent=teacher?'导师姓名':'实验室的门牌';
    field.maxLength=teacher?8:12;
    field.placeholder=teacher?'林知远':'青禾实验室';
    document.querySelector('label[for="lab-name"]').textContent=teacher?'导师姓名，最多 8 个字。':'给实验室起个名字，最多 12 个字。';
    document.querySelector('#sign button[type=submit]').textContent=teacher?'使用姓名':'挂好门牌';
    field.value=text;
    field.focus({preventScroll:true});field.select();
  }
  function editTitle(text,search=false){
    editing=search?'paper_search':'paper_title';
    sheet('name');
    const field=$('lab-name');
    $('sheet-name').textContent=search?'查找论文':'改个题目';
    field.maxLength=search?64:160;
    field.placeholder=search?'输入题名、期刊或作者':'输入新标题';
    document.querySelector('label[for="lab-name"]').textContent=search?'留空可查看全部。':'最多 160 字。只改这篇稿子，原来的课题名会保留。';
    document.querySelector('#sign button[type=submit]').textContent=search?'查找':'用这个标题';
    field.value=String(text||'').slice(0,field.maxLength);
    field.focus({preventScroll:true});field.select();
  }
  function meter(progress,msg) {
    if(dead||mounted)return;
    maxProgress=Math.max(maxProgress,Math.min(progress,100));
    $('meter').value=Math.round(maxProgress);
    if(msg)$('message').textContent=msg;
  }
  function fail(caption,detail) {
    if(dead)return;
    dead=true;
    clearTimeout(bootTimer);
    $('lab-name').blur();
    $('modal').hidden=true;
    $('safe').inert=true;
    $('caption').textContent=caption;
    $('message').textContent=detail;
    $('meter').hidden=true;
    $('load-note').textContent='';
    $('online').hidden=true;
    $('retry').hidden=false;
    $('splash').hidden=false;
    root.dataset.view='error';
  }
  $('retry').onclick=()=>location.reload();
  $('online').onclick=()=>{warm=false;run();};
  $('again').onclick=()=>window.LabOffline?.retry();
  $('update').onclick=()=>window.LabOffline?.applyUpdate();
  function updateStatus({state,message,loaded,total,check}){
    if(dead)return;
    root.dataset.cache=state;
    root.dataset.check=check||'';
    bridge?.("network",state);
    const percent=Math.floor(100*loaded/Math.max(1,total));
    const badge=({current:'已是最新版',network:'网络异常'})[check]||({checking:'检查离线包',ready:'可离线',error:'检查下载',unsupported:'需联网',update:'新版已就绪',downloading:'下载 '+percent+'%'})[state];
    document.querySelectorAll('[data-state]').forEach(n=>n.textContent=badge||message);
    $('detail').textContent=message;
    $('again').hidden=!['error','ready'].includes(state);
    $('again').textContent=check==='network'?'重新检查':state==='ready'?'检查更新':'重试';
    $('update').hidden=state!=='update';
    if(state==='downloading' && !started){
      meter(4+percent*.57, '装好离线包，下次就不用等了。');
    }
    if(['ready','update','error','unsupported'].includes(state) && !started){
      warm=state==='ready'||state==='update';
      run();
    }
  }
  async function loadDecoder(){
    if(!decoder) decoder=new Promise((resolve,reject)=>{
      const el=document.createElement('script');
      el.src='inflater.js';
      el.onload=()=>resolve(window.fflate);
      el.onerror=()=>reject(new Error('Offline decoder missing'));
      document.head.append(el);
    });
    return decoder;
  }
  async function load(file){
    const part=runtime[file];
    if(!part)throw new Error('Unsupported resource');
    const size=part.parts.reduce((n,p)=>n+p.size,0);
    const joined=new Uint8Array(size);
    let offset=0;
    for(const remote of part.parts){
      const response=await fetch(remote.url,{mode:'same-origin',credentials:'same-origin',redirect:'error'});
      if(!response.ok)throw new Error('Game resource unavailable');
      const bytes=new Uint8Array(await response.arrayBuffer());
      if(bytes.length!==remote.size) throw new Error('Game resource truncated');
      if(globalThis.crypto?.subtle) {
        const check=await crypto.subtle.digest('SHA-256',bytes);
        const sum=Array.from(new Uint8Array(check),b=>b.toString(16).padStart(2,'0')).join('');
        if(remote.sha256!==sum)throw new Error('Unexpected game resource');
      }
      joined.set(bytes,offset);offset+=bytes.length;
    }
    if(!part.gzip)return new Response(joined, {headers:{'Content-Type':'application/octet-stream'}});
    let data;
    if(typeof DecompressionStream==='function'){
      try{
        const stream=new Response(joined).body.pipeThrough(new DecompressionStream('gzip'));
        data=await new Response(stream).arrayBuffer();
      }catch{ /* Early WebKit versions need the bundled decoder. */ }
    }
    if(!data)data=(await loadDecoder()).gunzipSync(joined);
    if(data.byteLength!==part.size) throw new Error('Unexpected runtime size');
    return new Response(data,{headers:{'Content-Type':'application/wasm'}});
  }
  function attach(cb){
    if(dead)return;
    bridge=cb;
    deadline=0;
    queueMicrotask(()=>cb("network",root.dataset.cache||"checking"));
    clearTimeout(bootTimer);
    meter(100,'进来吧。');
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(dead)return;
      mounted=true;
      if(titleOnly)setTimeout(finishBoot,5500);
      else finishBoot();
      $('splash').hidden=true;
      $('safe').inert=false;
      fit();game.focus({preventScroll:true});
    }));
  }
  function view(page,active,paused,covered){
    if(dead)return;
    if(page==='title'&&!active&&!covered&&!leftBoot)titleOnly=true;
    else finishBoot();
    root.dataset.view=page;
    root.dataset.running=String(active && !paused && !covered && page==='floor');
  }
  function openCloud(href){
    if(localOnly) return;
    // Open only the public, fingerprint-only confirmation link. Never put
    // the device credential, player name or any part of a save in a URL.
    const url=new URL(href);
    if(url.origin!=='https://labstory-seasons-mobile.lxdwtxwd.chatgpt.site' ||
       url.pathname!=='/cloud/connect' || url.username || url.password ||
       !/^\?d=[a-f0-9]{64}&kind=web$/.test(url.search) || url.hash) return;
    let tab=null;
    try{tab=window.open('about:blank','_blank')}catch{}
    if(tab){tab.opener=null;tab.location.replace(url.href);}
    else window.location.assign(url.href);
  }
  let savedURL='',pendingRead=0;
  const choose=$('carry-file'),download=$('carry-get');
  function showFile(){
    sheet('carry');pendingRead++;
    choose.hidden=true;download.hidden=false;
    download.removeAttribute('target');download.removeAttribute('rel');
    download.removeAttribute('href');download.removeAttribute('download');
    download.textContent='保存到文件';
    if(savedURL){URL.revokeObjectURL(savedURL);savedURL='';}
  }
  function openPaper(doi){
    const id=String(doi).trim();
    if(!/^10\.\d{4,9}\/[!-~]{1,250}$/i.test(id))return;
    const url='https://doi.org/'+id.split('/').map(encodeURIComponent).join('/');
    showFile();
    $('sheet-name').textContent='前往论文原文';
    $('carry-tip').textContent='DOI '+id+'。将在新标签页打开出版方页面，需要联网。能否阅读全文取决于期刊。';
    download.href=url;download.target='_blank';download.rel='noopener noreferrer';
    download.textContent='打开原文';
  }
  function exportPicture(data,filename){
    if(typeof data!=='string'||data.length>24000000||!data.startsWith('iVBORw0KGgo'))return false;
    let bytes;
    try{bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));}catch{return false;}
    showFile();
    $('sheet-name').textContent='存一张纪念照';
    $('carry-tip').textContent='保存 PNG 图片。手机如果直接打开了图片，可以长按存入相册。';
    savedURL=URL.createObjectURL(new Blob([bytes],{type:'image/png'}));
    download.textContent='保存图片';
    download.href=savedURL;download.download=(String(filename||'实验室物语').replace(/\.png$/i,'').replace(/[\\/:*?"<>|\u0000-\u001f]/g,'_').slice(0,105)||'实验室物语')+'.png';
    return true;
  }
  function exportLab(text,filename){
    showFile();
    $('sheet-name').textContent='带走这份进度';
    $('carry-tip').textContent='点「保存到文件」下载。换设备时，在标题点「读取存档」，再选「备份与换机」。';
    savedURL=URL.createObjectURL(new Blob([text],{type:'application/octet-stream'}));
    download.href=savedURL;download.download=filename;
  }
  function importLab(){
    sheet('carry');pendingRead++;
    $('sheet-name').textContent='导入进度';
    $('carry-tip').textContent='选择自己导出的 .labstory 文件。先看预览，确认以后才写入手动档。';
    download.hidden=true;choose.hidden=false;choose.value='';
  }
  choose.addEventListener('change',async()=>{
    const sel=choose.files[0],token=++pendingRead;
    if(!sel)return;
    if(!sel.size||sel.size>32000000){$('carry-tip').textContent='文件为空或过大，请换一份。';return;}
    try{
      const text=await sel.text();
      if(token!==pendingRead||$('modal').hidden||$('carry181').hidden)return;
      closeSheet();bridge?.('import181',text);
    }catch{$('carry-tip').textContent='没有读到文件，原存档不受影响。';}
  });
  window.LabScreen=Object.freeze({load,attach,view,copySeed,renameLab,editTitle,exportPicture,openPaper,openCloud,importLab,exportLab,localOnly,openGuide:()=>sheet('guide'),
    audio:typeof window.AudioContext==='function' || typeof window.webkitAudioContext==='function'});
  async function run(){
    if(started||dead)return;
    started=true;
    clearTimeout(bootTimer);
    $('online').hidden=true;
    $('load-note').textContent=warm?'已核对游戏文件':'这次先联网玩';
    meter(warm?64:10, warm?'把实验室的灯打开…':'正在打开实验室…');
    try{
      if(!window.LabStorySave || !window.LabStorySave.claim)throw new Error('Save bridge unavailable');
      const acquired=await window.LabStorySave.claim();
      if(dead)return;
      if(!acquired){ $('splash').hidden=true;root.dataset.view='locked';return; }
      engine=new Engine({
        canvas:game,canvasResizePolicy:0,executable:'lab',focusCanvas:false,
        experimentalVK:false,ensureCrossOriginIsolationHeaders:false,
        fileSizes:Object.fromEntries(Object.entries(runtime).map(([file,v])=>[file,v.size])),
        onProgress:(v,t)=>meter((warm?65:12)+(t?v/t:0)*(warm?30:82), t && v>=t?'正在启动游戏引擎…':null),
        onPrintError:(...args)=>{
          window.LabStorySave?.engineError(...args);
          console.error(...args);
        },
        onExit:()=>{if(!dead)fail('实验室关灯了。','重新打开后，可从最近的存档继续。');}
      });
      deadline=120000;
      armStartup();
      await engine.startGame();
      meter(97,'海盗又把钥匙压住了…');
    } catch(error){
      console.error('Game could not start',error?.message||'unknown');
      fail('实验室没能打开。','请联网重试。用 Safari 或 Chrome 直接打开，确保浏览器允许网站存储。');
    }
  }
  $('safe').inert=true;
  $('rescue').hidden=true;
  if(!window.Engine || !window.WebAssembly){
    fail('还差几个文件。','请联网重新打开，或换用更新版本的 Safari / Chrome。');return;
  }
  // The shipped engine uses v128 locals. Probe the actual feature before
  // fetching either engine or content, even if the UA claims to be a Mac.
  let hasVector=false;
  try{
    const probe=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,23,1,21,0,253,12,...new Uint8Array(16),26,11]);
    hasVector=WebAssembly.validate(probe);
  }catch{}
  if(!hasVector){
    const safari=apple||/Safari\//.test(navigator.userAgent)&&!/Chrome\//.test(navigator.userAgent);
    fail('请先更新浏览器。',safari?'需要 Safari 16.4 或以上的 SIMD 支持。请更新系统，保留网站数据。':'需要 WebAssembly SIMD。请更新浏览器后重试，保留网站数据。');
    document.querySelectorAll('[data-state]').forEach(n=>n.textContent='浏览器不兼容');
    return;
  }
  window.addEventListener('unhandledrejection',event=>{
    if(!mounted && started && !dead && (event.reason?.name==='CompileError'||event.reason?.name==='LinkError')){
      fail('引擎没能启动。','请更新系统或浏览器并重新打开，不要清除网站数据。');
    }
  });
  if(Engine.getMissingFeatures({threads:false}).length) {
    fail('浏览器没能启动画面。','请用支持 WebGL 2 的 Safari 或 Chrome 打开，检查图形加速是否可用。');return;
  }
  // Prepare the verified copy first. The first visible page then reads the
  // same chunks from the worker instead of paying for a second download.
  armStartup();
  if(window.LabOffline) LabOffline.start({build,onStatus:updateStatus});
  else updateStatus({state:'unsupported',message:'离线功能未加载，暂时需要联网。'});
})();
