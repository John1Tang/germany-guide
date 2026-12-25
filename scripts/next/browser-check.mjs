#!/usr/bin/env node
// Real headless Chrome over file://, network off. Usage:
//   node scripts/next/browser-check.mjs <cc|world> [--port N] [--pages a,b|all] [--dir <next folder>] [--keep-shots]
// `world` runs only the World page test; `de` runs it too.
// Default sample: home, 3 cities (first, longest name, last on the route), 2 states. Exit 1 on any failure.
// The work folder in the temp folder is removed at the end; screenshots stay after a failure or with --keep-shots.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { cpSync, copyFileSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, renameSync, rmdirSync, statSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const SCRIPTS = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(SCRIPTS, '..', '..');
const argv = process.argv.slice(2);
const opt = (name) => { const i = argv.indexOf(name); return i >= 0 ? argv.splice(i, 2)[1] : undefined; };
const keepShots = argv.includes('--keep-shots');
if (keepShots) argv.splice(argv.indexOf('--keep-shots'), 1);
const port = Number(opt('--port') || 0); // 0: Chrome picks a free one, so parallel runs never collide
const pagesArg = opt('--pages');
const NEXT = resolve(opt('--dir') || join(REPO, 'next'));
const cc = argv[0];
// The countries: code, German name, English name, number of cities. Written out here, not read from the
// pages, so that a country or a number missing there fails.
const COUNTRIES = [['de', 'Deutschland', 'Germany', 19], ['cn', 'China', 'China', 35], ['us', 'USA', 'USA', 54], ['es', 'Spanien', 'Spain', 19],
  ['it', 'Italien', 'Italy', 20], ['ru', 'Russland', 'Russia', 85], ['uk', 'Vereinigtes Königreich', 'United Kingdom', 14], ['fr', 'Frankreich', 'France', 20]];
const IDS = COUNTRIES.map((c) => c[0]);
const HOMES = IDS.map((id) => (id === 'de' ? 'index.html' : `${id}/index.html`));
const WORDS = { 7: ['sieben', 'seven'], 8: ['acht', 'eight'], 9: ['neun', 'nine'], 10: ['zehn', 'ten'], 11: ['elf', 'eleven'], 12: ['zwölf', 'twelve'] }[COUNTRIES.length];
if (![...IDS, 'world'].includes(cc)) {
  console.log(`usage: node scripts/next/browser-check.mjs <${IDS.join('|')}|world> [--port N] [--pages a,b|all] [--dir <next folder>] [--keep-shots]`);
  process.exit(1);
}
const sub = cc === 'de' ? '' : `${cc}/`;
const CHROME = process.env.CHROME_PATH || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium',
].find((p) => existsSync(p));
if (!CHROME) { console.log('Chrome not found; set CHROME_PATH'); process.exit(1); }

const t0 = Date.now();
const WORK = mkdtempSync(join(tmpdir(), `gg-check-${cc}-`));
const SHOTS = join(WORK, 'shots');
mkdirSync(SHOTS);
console.log(`screenshots: ${SHOTS}`);
const links = []; // junctions into the repo, removed by name before the temp folder is deleted
let chrome = null;
let dead = null; // why Chrome is not running any more
const link = (from, to) => { symlinkSync(from, to, 'junction'); links.push(to); };

// A copy of the site under a temp root, with photos linked in. Only the named pages are copied.
function copySite(name, pages, siteJs) {
  const root = join(WORK, name);
  mkdirSync(join(root, 'next', sub), { recursive: true });
  link(join(REPO, 'images'), join(root, 'images'));
  for (const d of ['img', 'photos']) if (existsSync(join(NEXT, d))) link(join(NEXT, d), join(root, 'next', d));
  copyFileSync(join(NEXT, 'site.css'), join(root, 'next', 'site.css'));
  if (siteJs) writeFileSync(join(root, 'next', 'site.js'), siteJs); else copyFileSync(join(NEXT, 'site.js'), join(root, 'next', 'site.js'));
  for (const p of pages) cpSync(join(NEXT, sub, p), join(root, 'next', sub, p));
  return join(root, 'next');
}

const fails = [];
let passes = 0;
const ok = (name, cond, info = '') => { if (cond) passes++; else { fails.push(name); console.log(`FAIL ${name} ${info}`); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(fn, what, ms = 15000) {
  const end = Date.now() + ms;
  for (;;) {
    try { const v = await fn(); if (v) return v; } catch (e) { if (Date.now() > end) throw e; }
    if (Date.now() > end) throw new Error(`timed out waiting for ${what}`);
    await sleep(20);
  }
}

/* ---------- at most 3 runs at once on this computer ---------- */
const SLOTS = 3;
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
const holder = (dir) => { try { return Number(readFileSync(join(dir, 'pid'), 'utf8')); } catch { return 0; } };
// held by a dead process, or left without a process id for over a minute
function stale(dir) {
  const pid = holder(dir);
  if (pid) return !alive(pid);
  try { return Date.now() - statSync(dir).mtimeMs > 60000; } catch { return false; }
}
let slot;
function takeSlot() {
  for (let i = 0; i < SLOTS; i++) {
    const dir = join(tmpdir(), `gg-browser-check-lock-${i}`);
    if (stale(dir)) {
      const aside = `${dir}-old-${process.pid}`;
      try {
        renameSync(dir, aside); // only one run wins the rename
        if (stale(aside)) rmSync(aside, { recursive: true, force: true });
        else renameSync(aside, dir); // someone took it in between: give it back
      } catch { /* another run was faster */ }
    }
    try { mkdirSync(dir); writeFileSync(join(dir, 'pid'), String(process.pid)); return dir; } catch { /* taken */ }
  }
  return null;
}
const freeSlot = () => { if (slot && holder(slot) === process.pid) rmSync(slot, { recursive: true, force: true }); slot = null; };
process.on('exit', freeSlot);

/* ---------- the work folder ---------- */
// WORK holds junctions into the repo, so it is never deleted recursively: the links go first, by name,
// then the known sub-folders, then WORK itself with a plain rmdir, which fails on anything unexpected.
function removeWork(work, links, keepShots) {
  // only what lstat calls a link (junction or symlink) is unlinked; only ENOENT counts as gone, as a dead link is still one
  for (const l of links) { try { if (lstatSync(l).isSymbolicLink()) unlinkSync(l); } catch { /* left in place rather than followed */ } }
  const gone = (l) => { try { lstatSync(l); return false; } catch (e) { return e.code === 'ENOENT'; } };
  if (!links.every(gone)) { console.log(`a link into the project could not be removed, so nothing was deleted in: ${work}`); return; }
  const until = Date.now() + 3000; // Chrome's child processes may hold the profile a moment longer
  for (const name of ['site', 'modes', 'profile', ...(keepShots ? [] : ['shots'])]) {
    const dir = join(work, name);
    for (;;) {
      try { rmSync(dir, { recursive: true, force: true }); } catch { /* a file is still held */ }
      if (!existsSync(dir) || Date.now() > until) break;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100); // an exit handler cannot await
    }
  }
  const shots = join(work, 'shots');
  try { rmdirSync(shots); } catch { /* gone already, or it has screenshots */ }
  const kept = keepShots && existsSync(shots);
  if (!kept) { try { rmdirSync(work); } catch { /* reported below */ } }
  const left = existsSync(work) ? readdirSync(work).filter((n) => !(kept && n === 'shots')) : [];
  if (left.length || (!kept && existsSync(work))) console.log(`could not remove ${left.join(', ') || 'the folder'} from: ${work}`);
  if (kept) console.log(`screenshots kept: ${shots}`);
}
let removed = false;
function cleanUp(failed) {
  if (removed) return;
  removed = true;
  try { removeWork(WORK, links, keepShots || failed); } catch (e) { console.log(`could not clean up ${WORK}: ${e.message}`); }
}
// covers the watchdog, Ctrl+C, an uncaught error and the early exits; a process killed from outside
// (taskkill /F, process.kill) runs none of it and leaves the folder, links included
process.on('exit', (code) => { if (chrome && !dead) chrome.kill(); cleanUp(code !== 0); });
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(sig, () => process.exit(1)); // runs the line above
{
  const asked = Date.now();
  for (let told = false; !(slot = takeSlot()); told = true) {
    if (!told) console.log(`waiting: ${SLOTS} browser checks are already running`);
    if (Date.now() - asked > 900000) { console.log('FAIL no free slot after 15 minutes'); process.exit(1); }
    await new Promise((r) => setTimeout(r, 1000));
  }
  if (Date.now() - asked > 1000) console.log(`got a slot after ${((Date.now() - asked) / 1000).toFixed(0)} s`);
}

/* ---------- Chrome ---------- */
const profile = join(WORK, 'profile');
// a fixed port that already answers belongs to another browser, which must not be driven
const answers = (p) => fetch(`http://127.0.0.1:${p}/json/version`, { signal: AbortSignal.timeout(2000) }).then((r) => r.ok, () => false);
if (port && await answers(port)) { console.log(`FAIL port ${port} is already in use; leave --port out to get a free one`); process.exit(1); }
// no file-access flags: the pages must work as a double-clicked file does
const launched = Date.now();
chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run',
  '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows',
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
chrome.on('error', (e) => { dead = e.message; });
chrome.on('exit', (code, signal) => { dead = `exit code ${code ?? signal}`; });

function connect(url) {
  return new Promise((done, bad) => {
    const ws = new WebSocket(url);
    const waiting = new Map();
    let id = 0;
    const tab = { ws, errors: [], remote: [], broken: [] };
    ws.onopen = () => done(tab);
    ws.onerror = () => bad(new Error('websocket failed'));
    ws.onmessage = (m) => {
      const d = JSON.parse(m.data);
      if (d.id) { waiting.get(d.id)?.(d); waiting.delete(d.id); return; }
      if (d.method === 'Runtime.exceptionThrown') tab.errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
      if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') tab.errors.push(d.params.args.map((a) => a.description || a.value).join(' '));
      if (d.method === 'Network.requestWillBeSent') {
        const u = d.params.request.url;
        if (!/^(file|data|about|blob):/.test(u)) tab.remote.push(u);
        tab.urls.set(d.params.requestId, u);
      }
      if (d.method === 'Network.loadingFailed' && !d.params.canceled) tab.broken.push(`${d.params.errorText} ${tab.urls.get(d.params.requestId) || ''}`);
    };
    tab.urls = new Map();
    tab.cdp = (method, params = {}) => new Promise((res, rej) => {
      const n = ++id;
      const timer = setTimeout(() => { waiting.delete(n); rej(new Error(`${method} did not answer`)); }, 30000);
      waiting.set(n, (d) => { clearTimeout(timer); if (d.error) rej(new Error(`${method}: ${d.error.message}`)); else res(d.result); });
      ws.send(JSON.stringify({ id: n, method, params }));
    });
    tab.ev = async (e) => {
      const r = await tab.cdp('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true, userGesture: true });
      if (r.exceptionDetails) throw new Error(`${e.slice(0, 80)} => ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
      return r.result.value;
    };
    tab.size = (w, h, mobile = false) => tab.cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
    // ready when the new document (without the stale mark) has finished loading
    tab.arrive = (part) => until(() => tab.ev(`!window.__stale&&document.readyState==='complete'&&location.href.includes(${JSON.stringify(part)})`), part);
    tab.go = async (file) => {
      await tab.ev('window.__stale=1');
      const r = await tab.cdp('Page.navigate', { url: pathToFileURL(file).href });
      if (r.errorText) throw new Error(`${r.errorText}: ${file}`);
      await tab.arrive(pathToFileURL(file).href.split('/').pop());
    };
    tab.shot = async (name, full) => {
      const r = await tab.cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: !!full });
      writeFileSync(join(SHOTS, `${name}.png`), Buffer.from(r.data, 'base64'));
    };
  });
}

let host, browser; // debugger address, and the browser-wide connection
async function newTab() {
  // each tab in its own window: a tab hidden behind another may never finish decoding a photo
  const { targetId } = await browser.cdp('Target.createTarget', { url: 'about:blank', newWindow: true });
  const tab = await connect(`ws://${host}/devtools/page/${targetId}`);
  for (const d of ['Page', 'Runtime', 'Network']) await tab.cdp(`${d}.enable`);
  await tab.cdp('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
  return tab;
}

/* ---------- checks ---------- */
const MEASURE = `(()=>{const d=document.documentElement;const t=document.querySelector('.conv:not([hidden]) .conv-title');
  return {sw:d.scrollWidth,
  conv:t?t.getBoundingClientRect().top+scrollY:null,
  small:[...document.querySelectorAll('button,summary,.start-link,.next-link')].filter(b=>b.getClientRects().length&&b.checkVisibility()&&(b.offsetHeight<44||b.offsetWidth<44))
    .map(b=>(b.id||b.className||b.tagName)+':'+b.offsetWidth+'x'+b.offsetHeight).slice(0,5)}})()`;
// open everything, load every photo, report those that do not decode
const IMAGES = `(async()=>{document.querySelectorAll('details').forEach(d=>d.open=true);const list=[...document.images];
  await Promise.all(list.map(i=>{i.loading='eager';return Promise.race([i.decode().catch(()=>{}),new Promise(r=>setTimeout(r,8000))])}));
  return {n:list.length,bad:list.filter(i=>!i.complete||!i.naturalWidth).map(i=>i.getAttribute('src')).slice(0,4)}})()`;

// Latitude / longitude numbers on the home map, as the learner sees them.
const GRATICULE = `(()=>{const svg=document.querySelector('.map-section svg');const all=svg?[...svg.querySelectorAll('.graticule-numbers text')]:[];
  if(!all.length)return null;
  const show=e=>e.getClientRects().length>0&&e.checkVisibility({checkVisibilityCSS:true,checkOpacity:true});
  // the glyph box is taller than the digits, so it is trimmed before testing for overlap
  const box=e=>{const r=e.getBoundingClientRect(),h=r.height;return {t:e.textContent,x0:r.left,y0:r.top+h*.15,x1:r.right,y1:r.bottom-h*.15}};
  const hit=(a,b)=>Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0)>1&&Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0)>1;
  const shown=all.filter(show);
  const nums=shown.map(box);
  // every name on the map: cities, regions, neighbours, seas, insets
  const texts=[...svg.querySelectorAll('text.city-label, text.state-label, text.neighbor-label, text.sea-label, text.inset-label')].filter(show);
  const names=texts.map(box);
  const px=e=>parseFloat(getComputedStyle(e).fontSize)*e.getScreenCTM().a;
  const size=shown.map(px);
  // numbers inside an inset's frame do not count for the main map
  const frames=[...svg.querySelectorAll('rect:not(.sea)')].map(r=>r.getBoundingClientRect());
  const main=shown.filter(e=>{const r=e.getBoundingClientRect(),x=(r.left+r.right)/2,y=(r.top+r.bottom)/2;return !frames.some(f=>x>f.left&&x<f.right&&y>f.top&&y<f.bottom)});
  const lat=main.filter(e=>/[NS]$/.test(e.textContent)).length,lon=main.filter(e=>/[OW]$/.test(e.textContent)).length;
  const pile=[];names.forEach((a,i)=>names.slice(i+1).forEach(b=>hit(a,b)&&pile.push(a.t+' / '+b.t)));
  const map=svg.getBoundingClientRect();
  const clash=[];nums.forEach((a,i)=>{nums.slice(i+1).forEach(b=>hit(a,b)&&clash.push(a.t+' / '+b.t));names.forEach(b=>hit(a,b)&&clash.push(a.t+' / '+b.t))});
  return {n:nums.length,lat,lon,pile:pile.slice(0,5),piles:pile.length,names:names.length,nameMin:texts.length?Math.min(...texts.map(px)):0,min:size.length?Math.min(...size):0,clash:clash.slice(0,5),clashes:clash.length,
    out:nums.filter(a=>a.x0<map.left-1||a.x1>map.right+1).map(a=>a.t).slice(0,3),
    sets:new Set(shown.map(e=>e.closest('.graticule-numbers'))).size}})()`;

async function layout(tab, file, dir, shots) {
  const name = file.replace(/\.html$/, '');
  tab.errors.length = tab.remote.length = tab.broken.length = 0;
  const before = fails.length;
  try {
    for (const [label, w, h, limit] of [['desktop', 1024, 768, 1], ['phone', 375, 812, 2]]) {
      await tab.size(w, h, label === 'phone');
      if (label === 'desktop') await tab.go(join(dir, sub, file));
      else await tab.ev(`document.querySelectorAll('details').forEach(d=>d.open=false);scrollTo(0,0)`);
      const closed = await tab.ev(MEASURE);
      if (shots) await tab.shot(`${name}-${label}`);
      const img = await tab.ev(IMAGES);
      const open = await tab.ev(MEASURE);
      ok(`${name} ${label}: no sideways scroll`, Math.max(closed.sw, open.sw) <= w, `${Math.max(closed.sw, open.sw)}/${w}`);
      const zero = await tab.ev(`[...document.querySelectorAll('.bar-row')].filter(r=>parseFloat(r.querySelector('.bar-value').textContent.replace(/\\./g,'').replace(',','.'))===0&&[...r.querySelectorAll('.bar>span')].some(s=>s.getBoundingClientRect().width>0)).map(r=>r.querySelector('.bar-label').textContent).slice(0,3)`);
      ok(`${name} ${label}: no bar for 0`, zero.length === 0, zero.join('; '));
      ok(`${name} ${label}: images decode`, img.bad.length === 0, `${img.n} images ${img.bad.join(' ')}`);
      ok(`${name} ${label}: 44px targets`, open.small.length === 0, open.small.join(' '));
      if (name === 'index') {
        const g = await tab.ev(GRATICULE);
        if (!g) { if (label === 'desktop') ok(`${name}: map has latitude/longitude numbers`, false, 'no .graticule-numbers on the map'); }
        else {
          ok(`${name} ${label}: one set of map numbers shown`, g.sets === 1 && g.n >= 4, `${g.sets} sets, ${g.n} numbers`);
          ok(`${name} ${label}: two latitude and two longitude numbers`, g.lat >= 2 && g.lon >= 2, `${g.lat} latitude, ${g.lon} longitude`);
          ok(`${name} ${label}: map names at least 11 px`, g.nameMin >= 10.9, `${g.nameMin.toFixed(1)} px`);
          ok(`${name} ${label}: map names clear of each other`, g.piles === 0, `${g.piles}: ${g.pile.join('; ')}`);
          ok(`${name} ${label}: map numbers at least 11 px`, g.min >= 10.9, `${g.min.toFixed(1)} px`);
          ok(`${name} ${label}: map numbers clear of each other and of names`, g.clashes === 0, `${g.clashes}: ${g.clash.join('; ')}`);
          ok(`${name} ${label}: map numbers inside the map`, g.out.length === 0, g.out.join(' '));
        }
      }
      if (name !== 'index') ok(`${name} ${label}: conversation starts within ${limit} screen(s)`, closed.conv !== null && closed.conv < h * limit, `${(closed.conv / h).toFixed(2)} screens`);
      if (shots && name === 'index') await tab.shot(`${name}-${label}-full`, true);
    }
  } catch (e) { ok(`${name}: page test completed`, false, e.message); }
  ok(`${name}: no page errors`, tab.errors.length === 0, tab.errors.slice(0, 2).join(' | '));
  ok(`${name}: no remote requests`, tab.remote.length === 0, tab.remote.slice(0, 2).join(' '));
  ok(`${name}: no failed files`, tab.broken.length === 0, tab.broken.slice(0, 2).join(' '));
  if (fails.length > before && !shots) await tab.shot(`${name}-failed`).catch(() => {});
}

const VISIBLE_LEVELS = `[...document.querySelectorAll('.conv:not([hidden])')].map(c=>c.dataset.level).join()`;
const click = (sel) => `document.querySelector(${JSON.stringify(sel)}).click()`;

// The folder whose pages are opened: --dir itself, or a copy when photos are not beside it.
let SITE = NEXT;

// The learner's flow on the real files: levels, English toggle, done, Back, start card.
async function flow(tab, cityFile, stateFile) {
  await tab.size(1024, 768);
  tab.errors.length = 0;
  const home = join(SITE, sub, 'index.html');
  await tab.go(home);
  await tab.ev('localStorage.clear()');
  await tab.go(home);
  const cards = await tab.ev(`[...document.querySelectorAll('.city-card')].map(c=>[c.dataset.place,c.querySelector('a').getAttribute('href')])`);
  const startHref = () => tab.ev(`document.querySelector('.start-link').getAttribute('href')`);
  ok('start card opens the first city', await startHref() === cards[0][1], `${await startHref()} vs ${cards[0][1]}`);
  await tab.ev(click('.start-link'));
  await tab.arrive(cards[0][1].split('#')[0].split('/').pop());
  const titleCity = await tab.ev('document.title');
  await tab.ev(click('.level-btn[data-level="B1"]'));
  ok('level switches', await tab.ev(VISIBLE_LEVELS) === 'B1');
  ok('level is saved', await tab.ev(`localStorage.getItem('gg-conversation-level')==='B1'`));
  await tab.ev(`document.activeElement.blur();document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))`);
  ok('arrow keys ignored outside the level picker', await tab.ev(VISIBLE_LEVELS) === 'B1');
  await tab.ev(click('.level-btn[data-level="A1"]'));
  await tab.ev(`(()=>{const b=document.querySelector('.level-btn[data-level="B2"]');b.focus();b.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))})()`);
  ok('arrow keys step from the focused level button', await tab.ev(VISIBLE_LEVELS) === 'C1' && await tab.ev(`document.activeElement.dataset.level==='C1'`), await tab.ev(VISIBLE_LEVELS));
  await tab.ev(click('.level-btn[data-level="B1"]'));
  const english = `(()=>{const c=document.querySelector('.conv:not([hidden])');const all=[...c.querySelectorAll('.en')];
    return {mode:c.dataset.english,n:all.length,shown:all.filter(e=>e.checkVisibility()).length,title:c.querySelector('.conv-title-en').checkVisibility()}})()`;
  const was = await tab.ev(english);
  for (const turn of [1, 2]) {
    await tab.ev(click('#english-toggle'));
    const now = await tab.ev(english);
    const show = (was.mode === 'show') === (turn === 2);
    if (turn === 1) ok(`English toggle press 1 ${show ? 'shows' : 'hides'} English`, now.n > 0 && now.shown === (show ? now.n : 0) && now.title === show, JSON.stringify(now));
    // whatever the level's own mode is (show, tap or hide), the second press returns to it
    else ok('English toggle press 2 returns to the level\'s own mode', JSON.stringify(now) === JSON.stringify(was), `${JSON.stringify(now)} vs ${JSON.stringify(was)}`);
  }
  await tab.ev(click('#done-btn'));
  ok('done button pressed', await tab.ev(`document.querySelector('#done-btn').getAttribute('aria-pressed')==='true'`));
  await tab.ev('window.__stale=1;history.back()');
  // Back may restore the old document from the cache, with the mark still on it
  await until(() => tab.ev(`document.readyState==='complete'&&document.body.dataset.page==='home'`), 'home after Back');
  if (cards.length > 1) {
    await until(async () => await startHref() === cards[1][1], 'start card to move', 3000).catch(() => {});
    ok('start card moves to the next city', await startHref() === cards[1][1], `${await startHref()} vs ${cards[1][1]}`);
  }
  ok('home marks the finished city', await tab.ev(`!!document.querySelector('.city-card[data-place="${cards[0][0]}"].is-done')&&!!document.querySelector('svg [data-place="${cards[0][0]}"].is-done')`));
  ok('home shows the saved level', await tab.ev(`document.querySelector('.level-btn[aria-pressed=true]').dataset.level==='B1'`));
  ok('home and city titles differ', await tab.ev('document.title') !== titleCity);

  await tab.go(join(SITE, sub, cityFile));
  await tab.ev(`document.querySelectorAll('details.topic').forEach(d=>d.open=true)`);
  const play = `document.querySelector('details.topic [data-action=play-text]')`;
  if (await tab.ev(`!!${play}&&'speechSynthesis' in window`)) {
    const label = await tab.ev(`${play}.textContent`);
    await tab.ev(`${play}.click()`);
    const during = await tab.ev(`${play}.textContent+'|'+!!document.querySelector('.is-speaking')`);
    await tab.ev(`${play}.click()`);
    ok('topic play button stops its own audio', during === '■|true' && await tab.ev(`${play}.textContent===${JSON.stringify(label)}&&!document.querySelector('.is-speaking')`), during);
  }
  const field = await tab.ev(`document.querySelector('[data-action=field]:not([data-field=all])')?.dataset.field||''`);
  if (field) {
    await tab.ev(click(`[data-field="${field}"]`));
    ok('famous filter', await tab.ev(`(()=>{const v=[...document.querySelectorAll('.person')].filter(p=>p.checkVisibility());return v.length>0&&v.every(p=>p.dataset.fields.split(' ').includes('${field}'))})()`), field);
  }
  if (stateFile) {
    await tab.go(join(SITE, sub, stateFile));
    await tab.ev(click('.level-btn[data-level="C1"]'));
    ok('level switches on a state page', await tab.ev(VISIBLE_LEVELS) === 'C1');
    await tab.ev(click('#done-btn'));
    ok('state page saved as done', await tab.ev(`JSON.parse(localStorage.getItem('gg-done-places')).includes(document.body.dataset.place)`));
  }
  ok('flow: no page errors', tab.errors.length === 0, tab.errors.slice(0, 2).join(' | '));

  const block = await tab.cdp('Page.addScriptToEvaluateOnNewDocument', { source: `Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})` });
  tab.errors.length = 0;
  await tab.go(join(SITE, sub, cityFile));
  await tab.ev(`${click('.level-btn[data-level="C1"]')};${click('#done-btn')}`);
  ok('works with saving blocked', tab.errors.length === 0 && await tab.ev(VISIBLE_LEVELS) === 'C1', tab.errors.slice(0, 2).join(' | '));
  await tab.cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier: block.identifier });
}

// Family names: open the city's section, follow its link, land on the opened list of common names.
// One city per list the country has, preferably one that shows family cards.
async function families(tab) {
  const { DATA, FAMILY } = require('./lib/data.js').loadCountry(cc);
  const lists = new Map();
  for (const id of Object.keys(DATA.cities).filter((c) => FAMILY[c])) {
    const key = JSON.stringify(FAMILY[id].popular);
    const has = FAMILY[id].powerful.some((p) => p.source);
    if (!lists.has(key) || (has && !lists.get(key).has)) lists.set(key, { id, has });
  }
  if (!lists.size) return;
  tab.errors.length = 0;
  for (const [w, h] of [[1024, 768], [375, 812]]) {
    await tab.size(w, h, w < 600);
    for (const { id, has } of lists.values()) {
      const file = join(SITE, sub, id + '.html');
      if (!existsSync(file)) continue;
      const at = `family ${id} ${w}px`;
      await tab.go(file);
      await tab.ev(click('#topic-family > summary'));
      const city = await tab.ev(`(()=>{const t=document.querySelector('#topic-family');const a=t.querySelector('.family-link a');
        return {open:t.open,cards:[...t.querySelectorAll('article.family')].filter(e=>e.checkVisibility()).length,link:!!a&&a.checkVisibility()&&a.offsetHeight>=44,sw:document.documentElement.scrollWidth}})()`);
      ok(`${at}: section opens with its cards and link`, city.open && (!has || city.cards > 0) && city.link && city.sw <= w, JSON.stringify(city));
      await tab.ev(click('#topic-family .family-link a'));
      await tab.arrive('index.html#topic-names');
      const list = () => tab.ev(`(()=>{const d=document.getElementById(location.hash.slice(1));const n=d?d.querySelector('${FAMILY[id].popular.names.length ? '.name-ranks li' : '.speak-text'}'):null;const r=d&&d.getBoundingClientRect();
        return {open:!!d&&d.open,name:!!n&&n.checkVisibility(),top:r?Math.round(r.top):null,sw:document.documentElement.scrollWidth}})()`);
      await until(async () => (await list()).open, 'the list to open', 3000).catch(() => {});
      const home = await list();
      ok(`${at}: the link lands on the opened list`, home.open && home.name && home.top !== null && home.top < h && home.sw <= w, JSON.stringify(home));
    }
  }
  ok('family: no page errors', tab.errors.length === 0, tab.errors.slice(0, 2).join(' | '));
}

// The tap and hide modes, which the user's englishSupport() may or may not use yet: forced in a temp copy.
async function modes(tab, cityFile) {
  const src = readFileSync(join(NEXT, 'site.js'), 'utf8');
  const forced = src.replace(/function englishSupport\(level\) \{[\s\S]*?\r?\n  \}/,
    "function englishSupport(level) { return level === 'A1' || level === 'A2' ? 'show' : level === 'C1' || level === 'C2' ? 'hide' : 'tap'; }");
  if (forced === src) return ok('englishSupport() found in site.js', false);
  const dir = copySite('modes', [cityFile], forced);
  tab.errors.length = 0;
  await tab.size(1024, 768);
  await tab.go(join(dir, sub, cityFile));
  const level = (l) => tab.ev(click(`.level-btn[data-level="${l}"]`));
  const toggle = () => tab.ev(click('#english-toggle'));
  const count = () => tab.ev(`(()=>{const c=document.querySelector('.conv:not([hidden])');const n=s=>[...c.querySelectorAll(s)].filter(e=>e.checkVisibility()).length;
    return [n('.en'),n('.reveal'),n('.conv-title-en')]})()`);
  const gloss = () => tab.ev(`(()=>{const v=[...document.querySelectorAll('.conv:not([hidden]) .speaker .en-label')].filter(e=>e.checkVisibility());return [v.length,v.every(e=>e.closest('li').classList.contains('is-revealed'))]})()`);
  await level('A1');
  const a = await count();
  ok('A1 shows English, no EN buttons', a[0] > 0 && a[1] === 0, a.join());
  await level('B1');
  const b = await count();
  ok('tap mode hides English and shows EN buttons', b[0] === 0 && b[1] > 0 && b[2] === 0, b.join());
  await tab.ev(click('.conv:not([hidden]) .reveal'));
  const r = await count();
  ok('EN reveals exactly one line', r[0] === 1, r.join());
  const g = await gloss();
  ok('tap mode: speaker gloss only on the revealed line', g[0] <= 1 && g[1], g.join());
  await tab.shot('mode-tap');
  await toggle();
  const on = await count();
  ok('Show English shows everything', on[0] > 0 && on[1] === 0 && on[2] === 1, on.join());
  await toggle();
  const off = await count();
  ok('turning it off returns to tap', off.join() === b.join(), off.join());
  await level('C1');
  ok('hide mode hides English and glosses', (await count()).join() === '0,0,0' && (await gloss())[0] === 0, (await count()).join());
  await toggle();
  ok('hide mode: Show English works', (await count())[0] > 0);
  await toggle();
  ok('hide mode hides again', (await count()).join() === '0,0,0');
  ok('modes: no page errors', tab.errors.length === 0, tab.errors.slice(0, 2).join(' | '));
}

// The World page from file://: it loads, every country opens a card that leads to its pages, a right
// answer in the game counts, and the English is there on a phone too.
async function world(tab) {
  COUNTRIES.forEach(([id, , , n], i) => {
    const file = join(NEXT, HOMES[i]);
    const cards = existsSync(file) ? (readFileSync(file, 'utf8').match(/<li class="city-card[ "]/g) || []).length : 0;
    ok(`world: ${id} home has ${n} city cards`, cards === n, `${cards} in ${HOMES[i]}`);
  });
  let dir = NEXT;
  if (!existsSync(join(NEXT, '..', 'js', 'world-geojson.js'))) { // a copy of next/ elsewhere
    dir = join(WORK, 'site', 'world');
    mkdirSync(dir, { recursive: true });
    mkdirSync(join(WORK, 'site', 'js'), { recursive: true });
    copyFileSync(join(REPO, 'js', 'world-geojson.js'), join(WORK, 'site', 'js', 'world-geojson.js'));
    for (const f of ['world.html', 'world.css', 'world.js', 'site.css', 'site.js']) copyFileSync(join(NEXT, f), join(dir, f));
  }
  // speech that never ends and never reports an error: cancel() alone would leave the play button stuck
  const stub = await tab.cdp('Page.addScriptToEvaluateOnNewDocument', { source: `if(window.speechSynthesis){speechSynthesis.speak=()=>{};speechSynthesis.cancel=()=>{}}` });
  const button = (id) => `.w-country[data-cc="${id}"]`;
  for (const [w, h] of [[1024, 768], [390, 664], [360, 640], [320, 640]]) { // phones: the height left with the browser's bars
    const at = `world ${w}px`;
    tab.errors.length = tab.remote.length = tab.broken.length = 0;
    await tab.size(w, h, w < 600);
    await tab.go(join(dir, 'world.html'));
    await tab.ev('localStorage.clear()');
    await tab.go(join(dir, 'world.html')); // the counts are drawn at load
    await until(() => tab.ev('!!window.GG_WORLD'), 'the World script');
    const m = await tab.ev(`(()=>{const shown=e=>e.getClientRects().length>0&&e.checkVisibility();
      const inside=(e,p)=>{const a=e.getBoundingClientRect(),b=p.getBoundingClientRect();return a.left>=b.left-1&&a.right<=b.right+1};
      const btns=[...document.querySelectorAll('.w-country')];const globe=document.querySelector('.w-globe');const g=globe.getBoundingClientRect();
      return {sw:document.documentElement.scrollWidth,n:btns.filter(shown).length,
        low:Math.max(...btns.map(b=>b.getBoundingClientRect().bottom)),
        out:btns.filter(b=>{const r=b.getBoundingClientRect();return r.left<0||r.right>innerWidth||[...b.children].some(c=>shown(c)&&!c.classList.contains('w-sr')&&!inside(c,b))}).map(b=>b.dataset.cc),
        globe:shown(globe)&&g.left>=0&&g.right<=innerWidth&&g.bottom<=innerHeight,
        english:[...document.querySelectorAll('.w-lead .en-label, .w-cname-en')].filter(shown).length,
        names:btns.map(b=>[b.dataset.cc,b.querySelector('.w-cname').textContent,(b.querySelector('.w-cname-en')||b.querySelector('.w-cname')).textContent,
          b.querySelector('.w-progress').textContent,b.querySelector('.w-progress-sr').textContent]),
        metas:[...document.querySelectorAll('.w-card')].map(c=>[c.dataset.cc,c.querySelector('.w-meta').textContent]),
        texts:[document.querySelector('meta[name=description]').content,...['.w-lead [lang=de]','.w-lead .en-label','#w-invite p [lang=de]','#w-invite p [lang=en]']
          .map(s=>document.querySelector(s).textContent)],
        small:btns.filter(b=>b.offsetHeight<44||b.offsetWidth<44).length}})()`);
    await tab.shot(`world-${w}`);
    ok(`${at}: no sideways scroll`, m.sw <= w, `${m.sw}/${w}`);
    const fit = { n: m.n, low: m.low, out: m.out, small: m.small, sw: m.sw };
    ok(`${at}: ${COUNTRIES.length} country buttons, on the first screen and nothing spilling out`, m.n === COUNTRIES.length && m.low <= h && !m.out.length && !m.small, JSON.stringify(fit));
    ok(`${at}: globe on the first screen`, m.globe, JSON.stringify(fit));
    const english = 1 + COUNTRIES.filter((c) => c[1] !== c[2]).length;
    ok(`${at}: English lead and country names shown`, m.english === english, `${m.english} of ${english}`);
    // every number the page gives, against the list above
    const sum = COUNTRIES.reduce((a, c) => a + c[3], 0);
    const texts = [`Learn German through places: spin the globe and pick one of ${WORDS[1]} countries with ${sum} cities.`,
      `${sum} Städte in ${WORDS[0]} Ländern – auf Deutsch.`, `${sum} cities in ${WORDS[1]} countries, in German.`,
      `Wo liegt Spanien? Finden Sie ${WORDS[0]} Länder auf dem Globus.`, `Where is Spain? Find ${WORDS[1]} countries on the globe.`];
    ok(`${at}: the texts count ${COUNTRIES.length} countries and ${sum} cities`, m.texts.join('|') === texts.join('|'), JSON.stringify(m.texts));
    const names = COUNTRIES.map(([id, de, en, n]) => [id, de, en, `0/${n}`, `0 von ${n} Städten fertig · 0 of ${n} cities done`]);
    ok(`${at}: every button has its names and city count`, JSON.stringify(m.names) === JSON.stringify(names), JSON.stringify(m.names.map((x) => `${x[0]} ${x[3]}`)));
    const metas = COUNTRIES.map((c) => [c[0], `${c[3]} Städte · 0 fertig${c[3]} cities · 0 done`]);
    ok(`${at}: every card has its city count`, JSON.stringify(m.metas) === JSON.stringify(metas), JSON.stringify(m.metas));
    for (const id of IDS) {
      await tab.ev(click(button(id)));
      const card = await tab.ev(`[...document.querySelectorAll('.w-card')].filter(c=>c.checkVisibility()).map(c=>[c.dataset.cc,c.querySelector('.w-open').getAttribute('href')])`);
      const page = id === 'de' ? 'index.html' : `${id}/index.html`;
      ok(`${at}: ${id} opens its card, linked to an existing page`, card.length === 1 && card[0][0] === id && card[0][1] === page && existsSync(join(NEXT, page)), JSON.stringify(card));
    }
    const play = `document.querySelector('.w-card[data-cc="ru"] [data-action=play-text]')`;
    const idle = await tab.ev(`${play}.outerHTML`);
    await tab.ev(`${play}.click()`);
    const during = await tab.ev(`${play}.textContent`);
    await tab.ev(click(button('de')));
    ok(`${at}: choosing another country resets the play button`, during === '■' && await tab.ev(`${play}.outerHTML===${JSON.stringify(idle)}&&!document.querySelector('.is-speaking')`), during);
    await tab.ev(click('[data-w=play]'));
    const target = await tab.ev('GG_WORLD.state().game.target');
    await tab.ev(click(`[data-answer="${target}"]`));
    ok(`${at}: the game accepts the right answer`, await tab.ev(`GG_WORLD.state().game.score===1&&!!document.querySelector('.w-feedback.is-right')`), target);
    await tab.shot(`world-${w}-game`);
    // then the rest of the game: every country is asked once, and the end counts them all
    const asked = [];
    const dots = await tab.ev(`document.querySelectorAll('.w-dots i').length`);
    let counter = '';
    for (let target = await tab.ev('GG_WORLD.state().game.target'); ;) {
      asked.push(target);
      counter = await tab.ev(`document.querySelector('.w-count').textContent`);
      if (asked.length > 1) await tab.ev(click(`[data-answer="${target}"]`));
      await tab.ev(click('[data-w=next]'));
      if (asked.length >= COUNTRIES.length || await tab.ev(`!document.querySelector('[data-w=again]').hidden`)) break;
      target = await tab.ev('GG_WORLD.state().game.target');
      if (!target) break; // fewer countries in the game than in the list: the check below says so
    }
    const end = await tab.ev(`document.querySelector('.w-feedback').textContent`);
    ok(`${at}: the whole game asks every country once and counts them all`, dots === IDS.length && counter === `${IDS.length} / ${IDS.length}` && [...asked].sort().join() === [...IDS].sort().join() && end.includes(`${IDS.length} of ${IDS.length}`) && end.includes('Perfekt!'), JSON.stringify({ dots, counter, asked, end }));
    ok(`${at}: no page errors, remote requests or failed files`, !tab.errors.length && !tab.remote.length && !tab.broken.length, [...tab.errors, ...tab.remote, ...tab.broken].slice(0, 2).join(' | '));
  }
  await tab.cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier: stub.identifier });
}

/* ---------- which pages ---------- */
function choose() {
  const folder = join(NEXT, sub);
  const have = readdirSync(folder).filter((f) => f.endsWith('.html') && f !== 'world.html');
  if (pagesArg === 'all') return { pages: have, sample: false };
  if (pagesArg) return { pages: pagesArg.split(',').map((p) => (p.endsWith('.html') ? p : `${p}.html`)), sample: true };
  const { DATA } = require('./lib/data.js').loadCountry(cc);
  const home = readFileSync(join(folder, 'index.html'), 'utf8');
  // route order as the home cards give it (check.js proves that order)
  const route = [...home.matchAll(/<li class="city-card[ "][^>]*data-place="(?:[a-z]{2}\/)?([^"]+)"/g)].map((m) => m[1]);
  const longest = (map, ids) => [...ids].sort((a, b) => map[b].name.length - map[a].name.length || a.localeCompare(b))[0];
  const cities = [route[0], longest(DATA.cities, route.slice(1, -1)), route[route.length - 1]];
  const first = DATA.cities[route[0]].state;
  const states = [first, longest(DATA.states, Object.keys(DATA.states).filter((s) => s !== first))];
  const want = ['index.html', ...cities.map((c) => `${c}.html`), ...states.map((s) => `state-${s.toLowerCase()}.html`)];
  return { pages: [...new Set(want)], sample: true };
}

let watchdog;
try {
  watchdog = setTimeout(() => { console.log('FAIL gave up after 9 minutes'); chrome.kill(); process.exit(1); }, 540000);
  const portFile = join(profile, 'DevToolsActivePort');
  // Chrome writes DevToolsActivePort only when it picks the port itself; with --port, ask the port.
  const found = port ? async () => (await answers(port)) && port
    : () => existsSync(portFile) && Number(readFileSync(portFile, 'utf8').split('\n')[0]);
  const actual = await until(async () => dead || await found(), 'Chrome to start', 60000);
  if (dead) throw new Error(`Chrome stopped at start-up: ${dead}`);
  host = `127.0.0.1:${actual}`;
  browser = await connect((await until(async () => (await fetch(`http://${host}/json/version`)).json(), 'the debugger', 60000)).webSocketDebuggerUrl);
  console.log(`Chrome started in ${((Date.now() - launched) / 1000).toFixed(1)} s`);
  if (cc !== 'world') {
    const { pages, sample } = choose();
    const missing = pages.filter((p) => !existsSync(join(NEXT, sub, p)));
    ok(`pages exist`, missing.length === 0, missing.join(' '));
    const todo = pages.filter((p) => !missing.includes(p));
    const all = todo.length;
    if (!existsSync(join(NEXT, '..', 'images'))) SITE = copySite('site', todo);
    const tabs = [];
    for (let i = 0; i < Math.min(4, all); i++) tabs.push(await newTab());
    let done = 0;
    const queue = [...todo];
    await Promise.all(tabs.map(async (tab) => {
      for (let file = queue.shift(); file; file = queue.shift()) {
        await layout(tab, file, SITE, sample);
        if (++done % 10 === 0 || done === all) console.log(`  ${done}/${all} pages, ${fails.length} failures, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
      }
    }));
    const pageFails = fails.length;
    const cityFile = todo.find((p) => p !== 'index.html' && !p.startsWith('state-'));
    const stateFile = todo.find((p) => p.startsWith('state-'));
    const tab = tabs[0] || await newTab();
    if (cityFile && existsSync(join(NEXT, sub, 'index.html'))) {
      for (const [name, run] of [['flow', () => flow(tab, cityFile, stateFile)], ['modes', () => modes(tab, cityFile)], ['family', () => families(tab)]]) {
        try { await run(); } catch (e) { ok(`${name}: test completed`, false, e.message); }
      }
    } else console.log('flow and mode tests skipped: they need index.html and one city page');
    console.log(`page checks: ${pageFails} failures; flow and modes: ${fails.length - pageFails}`);
  }
  // a trial build of one country has no other homes, so there is no World page to test there
  const whole = ['world.html', ...HOMES].every((f) => existsSync(join(NEXT, f)));
  if (cc === 'de' && !whole) console.log(`World test skipped: not all ${COUNTRIES.length} countries are built here`);
  if (cc === 'world' || (cc === 'de' && whole)) {
    try { await world(await newTab()); } catch (e) { ok('world: test completed', false, e.message); }
  }
} catch (e) { ok('test run completed', false, e.stack || e.message); }
finally {
  clearTimeout(watchdog);
  if (!dead) {
    const gone = new Promise((r) => chrome.once('exit', r));
    chrome.kill();
    await Promise.race([gone, sleep(5000)]);
  }
  cleanUp(fails.length > 0);
}
console.log(`${cc}: ${passes} passed, ${fails.length} failed in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
process.exit(fails.length ? 1 : 0);
