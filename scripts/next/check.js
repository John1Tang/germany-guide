#!/usr/bin/env node
'use strict';
// Independent checker for next/. Usage: node scripts/next/check.js <cc|all> [--dir <next folder>] [--strict]
// Expectations come from the data (through lib/data.js), js/app.js and today's map, never from build.js.
// The cities' own dialogues (<cc>-dialogues.json) are also read raw: checked themselves and against the loader.
// Exit 1 on any failure. --strict: links to other countries' homes and world.html must exist too.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const zlib = require('zlib');
const { spawnSync } = require('child_process');
const { majorRank } = require('./lib/labels');
const families = require('./lib/check-families');

const REPO = path.resolve(__dirname, '..', '..');
const HOME = path.join(REPO, 'next'); // where the pages live for resolving ../ links
const CONFIGS = path.resolve(process.env.GG_COUNTRIES_DIR || path.join(__dirname, 'countries'));
const COUNTRIES = ['de', 'cn', 'us', 'es', 'it', 'ru', 'uk', 'fr'];
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const FIELDS = {
  science: ['Wissenschaft / Mathematik', 'Science / mathematics'],
  art: ['Kunst', 'Art'],
  politics: ['Politik', 'Politics'],
  military: ['Militär', 'Military'],
};
const SCOPES = {
  city: ['Stadtwert', 'city figure'], state: ['Landeswert', 'state figure'], region: ['Regionswert', 'region figure'],
  national: ['Bundeswert', 'national figure'], overview: ['Überblick', 'overview'],
  province: ['Provinzwert', 'province figure'],
  'party-list vote share': ['Stimmenanteile der Parteilisten', 'party-list vote share'],
  'share of seats won (single-member districts; no party-list ballot)': ['Anteil gewonnener Sitze (Direktwahlkreise, keine Parteilisten)', 'share of seats won (single-member districts; no party-list ballot)'],
  'Kowloon Class A (<40 m²)': ['Kowloon, Klasse A (unter 40 m²)', 'Kowloon Class A (<40 m²)'],
  'Macao SAR residential': ['Wohnimmobilien in der Sonderverwaltungszone Macau', 'Macao SAR residential'],
  'Kiel-Meimersdorf': ['Kiel-Meimersdorf', 'Kiel-Meimersdorf'],
  Trentino: ['Trentino', 'Trentino'],
  france: ['Wert für ganz Frankreich', 'figure for all of France'],
  agglomeration: ['Wert für den ganzen Großraum', 'figure for the whole metropolitan area'],
};
// speakers today's SPEAKER_EN does not know; a first name stands for itself and gets no gloss
const MORE_SPEAKERS = {
  'Einheimische': 'local', 'Einheimischer': 'local', 'Kollege': 'colleague', 'Journalistin': 'journalist', 'Dozentin': 'lecturer',
  'Anna': 'Anna', 'Tom': 'Tom', 'Lena': 'Lena', 'Jonas': 'Jonas',
  // roles of the cities' own dialogues
  'Freundin': 'friend', 'Freund': 'friend', 'Nachbarin': 'neighbour', 'Nachbar': 'neighbour',
  'Eigentümerin': 'owner', 'Hausverwalter': 'property manager', 'Vermieter': 'landlord', 'Kollegin': 'colleague',
  'Mann': 'man', 'Frau': 'woman', 'Ehemann': 'husband', 'Ehefrau': 'wife',
  'Autor': 'author', 'Lektorin': 'editor', 'Kölnerin': 'person from Cologne', 'Kölner': 'person from Cologne',
  'Stadtführerin': 'city guide', 'Imbissgast': 'snack bar customer', 'Bekannte': 'acquaintance', 'Cousin': 'cousin',
  'Cousine': 'cousin', 'Maklerin': 'estate agent', 'Interessent': 'prospective tenant', 'Produzentin': 'producer',
  'Studentin': 'student', 'Mitbewohnerin': 'flatmate', 'Mitbewohner': 'flatmate', 'Tochter': 'daughter',
  'Anwohner': 'local resident', 'Absolvent': 'graduate', 'Beifahrerin': 'passenger', 'Fahrer': 'driver',
  'Reiseleiter': 'tour guide', 'Rückkehrer': 'returnee', 'Stadtplanerin': 'urban planner', 'Stammkundin': 'regular customer',
  'Stammkunde': 'regular customer', 'Sohn': 'son', 'Journalist': 'journalist', 'Architektin': 'architect',
  'Partnerin': 'partner', 'Partner': 'partner', 'Oma': 'grandma', 'Enkel': 'grandson',
  'Museumsführer': 'museum guide', 'Archäologe': 'archaeologist', 'Kursteilnehmer': 'course participant', 'Lehrerin': 'teacher',
  'Nichte': 'niece', 'Onkel': 'uncle', 'Austauschschüler': 'exchange student', 'Gastmutter': 'host mother',
  'Wasserbauer': 'hydraulic engineer', 'Ingenieurin': 'engineer', 'Praktikantin': 'intern', 'Verlobter': 'fiancé',
  'Verlobte': 'fiancée', 'Stadtführer': 'city guide', 'Zugereister': 'newcomer', 'Chef': 'boss',
  'Neue Kollegin': 'new colleague', 'Passagierin': 'passenger', 'Schiffsingenieur': 'ship’s engineer', 'Gastgeberin': 'host',
  'Ostfriese': 'East Frisian', 'Neuer Kollege': 'new colleague', 'Zugezogener': 'newcomer', 'Schwester': 'sister',
  'Bruder': 'brother', 'Historiker': 'historian', 'Zuschauer': 'spectator', 'Zuschauerin': 'spectator',
  'Juristin': 'lawyer', 'Anklägerin': 'prosecutor', 'Angeklagter': 'defendant',
  'Kunsthistoriker': 'art historian', 'Stammgast': 'regular guest', 'Wirtin': 'innkeeper',
  'Pilger': 'pilgrim', 'Pilgerin': 'pilgrim', 'Großmutter': 'grandmother',
  'Assistent': 'assistant', 'Chefin': 'boss', 'Steinmetzin': 'stonemason', 'Fotograf': 'photographer',
  'Statiker': 'structural engineer', 'Bauleiterin': 'site manager', 'Rezeptionistin': 'receptionist', 'Urlauberin': 'holidaymaker',
  'Hafenlogistiker': 'port logistics specialist', 'Meeresbiologin': 'marine biologist', 'Barista': 'barista', 'Mieter': 'tenant',
  'Vermieterin': 'landlady', 'Physikerin': 'physicist', 'Physiker': 'physicist', 'Händler': 'trader',
  'Urlauber': 'holidaymaker', 'Lektor': 'editor', 'Übersetzerin': 'translator', 'Freiwillige': 'volunteer',
  'Begleiter': 'companion', 'Guide': 'guide', 'Denkmalpflegerin': 'heritage conservator',
  'Dachdeckerin': 'roofer', 'Dolmetscherin': 'interpreter', 'Lotse': 'river pilot', 'Enkelin': 'granddaughter',
  'Bekannter': 'acquaintance', 'Student': 'student', 'Tante': 'aunt', 'Rentner': 'pensioner', 'Kumpel': 'mate',
};
// English that must not be left in German text: units as the data may spell them
const ENGLISH_UNIT = /\/mo\b|\/month\b|\bthsd\b/;

const argv = process.argv.slice(2);
const strict = argv.includes('--strict');
const dirAt = argv.indexOf('--dir');
const NEXT = path.resolve(dirAt >= 0 ? argv[dirAt + 1] || '' : HOME);
const target = argv.find((a, i) => !a.startsWith('--') && (dirAt < 0 || i !== dirAt + 1));
if (!target || (target !== 'all' && !COUNTRIES.includes(target))) {
  console.log(`usage: node scripts/next/check.js <${COUNTRIES.join('|')}|all> [--dir <next folder>] [--strict]`);
  process.exit(1);
}

const failures = [];
const warnings = new Map(); // message -> count, so one missing page does not print hundreds of lines
const fail = (where, msg) => failures.push(`${where}: ${msg}`);
const warn = (msg) => warnings.set(msg, (warnings.get(msg) || 0) + 1);

/* ---------- tiny HTML tree ---------- */
const VOID = new Set('area base br col embed hr img input link meta source track wbr'.split(' '));
const RAW = new Set(['script', 'style', 'textarea', 'title']);
const INLINE = new Set('a abbr b cite em i mark small span strong sub sup time u tspan'.split(' '));
const ENT = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', shy: '', ndash: '–', mdash: '—', euro: '€',
  auml: 'ä', ouml: 'ö', uuml: 'ü', Auml: 'Ä', Ouml: 'Ö', Uuml: 'Ü', szlig: 'ß', middot: '·', sup2: '²',
  rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', bdquo: '„', hellip: '…', larr: '←', rarr: '→', times: '×',
};
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);/gi, (all, e) => {
  if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1));
  return Object.prototype.hasOwnProperty.call(ENT, e) ? ENT[e] : all;
});
const norm = (s) => String(s == null ? '' : s).normalize('NFC').replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();

function parse(html, where) {
  const root = { tag: '#root', attrs: {}, kids: [], parent: null };
  let cur = root;
  let i = 0;
  const n = html.length;
  const text = (t, raw) => { if (t) cur.kids.push({ text: raw ? t : decode(t), parent: cur }); };
  const tagRe = /<(\/?)([a-zA-Z][^\s/>]*)/y;
  const attrRe = /[\s/]*([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/y;
  const endRe = /[\s/]*>/y;
  while (i < n) {
    if (html.startsWith('<!--', i)) {
      const e = html.indexOf('-->', i + 4);
      if (e < 0) { fail(where, 'unterminated comment'); break; }
      i = e + 3; continue;
    }
    if (html.startsWith('<!', i) || html.startsWith('<?', i)) { i = html.indexOf('>', i) + 1 || n; continue; }
    tagRe.lastIndex = i;
    const m = html[i] === '<' ? tagRe.exec(html) : null;
    if (!m) {
      let e = html.indexOf('<', i + 1);
      if (e < 0) e = n;
      text(html.slice(i, e)); i = e; continue;
    }
    const closing = m[1] === '/';
    const tag = m[2].toLowerCase();
    i = tagRe.lastIndex;
    const attrs = {};
    for (;;) {
      endRe.lastIndex = i;
      if (endRe.test(html)) break;
      attrRe.lastIndex = i;
      const a = attrRe.exec(html);
      if (!a) break;
      const name = a[1].toLowerCase();
      if (name in attrs) fail(where, `duplicate attribute ${name} on <${tag}>`);
      else attrs[name] = decode(a[2] ?? a[3] ?? a[4] ?? '');
      i = attrRe.lastIndex;
    }
    endRe.lastIndex = i;
    const end = endRe.exec(html);
    if (!end) { fail(where, `unterminated tag <${tag}`); break; }
    const selfClosed = end[0].includes('/');
    i = endRe.lastIndex;
    if (closing) {
      let node = cur;
      while (node !== root && node.tag !== tag) node = node.parent;
      if (node === root) { fail(where, `stray </${tag}>`); continue; }
      for (let x = cur; x !== node; x = x.parent) fail(where, `<${x.tag}> not closed before </${tag}>`);
      cur = node.parent; continue;
    }
    const el = { tag, attrs, kids: [], parent: cur };
    cur.kids.push(el);
    if (VOID.has(tag) || selfClosed) continue;
    cur = el;
    if (RAW.has(tag)) {
      const close = new RegExp(`</${tag}(?=[\\s/>])`, 'ig');
      close.lastIndex = i;
      const c = close.exec(html);
      const e = c ? c.index : n;
      text(html.slice(i, e), tag === 'script' || tag === 'style');
      i = e;
    }
  }
  for (let x = cur; x !== root; x = x.parent) fail(where, `<${x.tag}> never closed`);
  return root;
}

function walk(node, fn) {
  for (const k of node.kids || []) if (k.tag) { fn(k); walk(k, fn); }
}
const cls = (el) => (el.attrs.class || '').split(/\s+/).filter(Boolean);
// selector: tag, #id, .class, [attr], [attr=value] (compound only)
const compiled = new Map();
function compile(sel) {
  let parts = compiled.get(sel);
  if (!parts) {
    parts = [...sel.matchAll(/^([a-z0-9]+)|#([\w-]+)|\.([\w-]+)|\[([\w:-]+)(?:=([^\]]*))?\]/gi)];
    compiled.set(sel, parts);
  }
  return parts;
}
function matches(el, sel) {
  for (const m of compile(sel)) {
    if (m[1] && el.tag !== m[1].toLowerCase()) return false;
    if (m[2] && el.attrs.id !== m[2]) return false;
    if (m[3] && !cls(el).includes(m[3])) return false;
    if (m[4] && !(m[4] in el.attrs && (m[5] === undefined || el.attrs[m[4]] === m[5]))) return false;
  }
  return true;
}
const flat = new WeakMap();
function elements(node) {
  let list = flat.get(node);
  if (!list) { list = []; walk(node, (el) => list.push(el)); flat.set(node, list); }
  return list;
}
const all = (node, sel) => (node ? elements(node).filter((el) => matches(el, sel)) : []);
const one = (node, sel) => all(node, sel)[0];
const children = (node, sel) => (node ? node.kids.filter((k) => k.tag && matches(k, sel)) : []);

// Learner-visible text. Skips head/script/style and [hidden] subtrees (div.conv is hidden only until its level is picked).
const seen = new WeakMap();
function visible(node) {
  if (!node) return '';
  if (seen.has(node)) return seen.get(node);
  let out = '';
  (function go(x, top) {
    if (x.text !== undefined) { out += x.text; return; }
    if (['script', 'style', 'template', 'head', 'title'].includes(x.tag)) return;
    if (!top && 'hidden' in x.attrs && !matches(x, 'div.conv')) return;
    const block = !INLINE.has(x.tag);
    if (block) out += ' ';
    x.kids.forEach((k) => go(k, false));
    if (block) out += ' ';
  })(node, true);
  out = norm(out);
  seen.set(node, out);
  return out;
}

/* ---------- files and references ---------- */
const relName = (rel) => `next/${rel}`;
function readFile(rel) {
  try { return fs.readFileSync(path.join(NEXT, rel)); } catch (e) { fail(relName(rel), 'file is missing or unreadable'); return null; }
}
// Resolve a reference as if the folder under test were <repo>/next, so temp copies work.
function locate(ref, fromDir = '') {
  const clean = ref.split('#')[0].split('?')[0];
  let decoded = clean;
  try { decoded = decodeURIComponent(clean); } catch (e) { /* keep raw */ }
  const virtual = path.resolve(HOME, fromDir, decoded);
  const inside = path.relative(HOME, virtual);
  return inside.startsWith('..') || path.isAbsolute(inside) ? virtual : path.join(NEXT, inside);
}
// Case-exact existence: the site must also work on case-sensitive systems.
const listings = new Map();
const entries = (dir) => {
  if (!listings.has(dir)) listings.set(dir, new Set(fs.readdirSync(dir)));
  return listings.get(dir);
};
const existing = new Map();
function exists(file) {
  if (existing.has(file)) return existing.get(file);
  let ok = false;
  try {
    ok = fs.statSync(file).isFile();
    for (let p = file; ok && p !== path.dirname(p) && p !== REPO && p !== NEXT; p = path.dirname(p)) {
      ok = entries(path.dirname(p)).has(path.basename(p));
    }
  } catch (e) { ok = false; }
  existing.set(file, ok);
  return ok;
}
const srcsetUrls = (s) => String(s).split(',').map((p) => p.trim().split(/\s+/)[0]).filter(Boolean);
const isRemote = (u) => /^\s*(https?:)?\/\//i.test(u);
const attr = (el, name) => (el ? el.attrs[name] : undefined);

/* ---------- small assertions ---------- */
function has(where, el, str) {
  if (str === undefined || str === null || str === '') return;
  if (!visible(el).includes(norm(str))) fail(where, `missing text: "${norm(str).slice(0, 90)}"`);
}
function eq(where, el, str) {
  const got = el ? visible(el) : null;
  if (got !== norm(str)) fail(where, `want "${norm(str).slice(0, 80)}", got ${got === null ? 'no element' : `"${got.slice(0, 80)}"`}`);
}
const headingIs = (h, de) => { const t = visible(h); return t === norm(de) || t.startsWith(norm(de) + ' '); };

/* ---------- route: recomputed from today's map ---------- */
// the file the country's map is in: today's page, or the SVG file its config names
const mapSource = (config) => fs.readFileSync(path.join(REPO, config.svgFile || 'index.html'), 'utf8');
function mapPositions(config) {
  const svgId = config.svg;
  const html = mapSource(config);
  const at = html.indexOf(`id="${svgId}"`);
  if (at < 0) throw new Error(`${config.svgFile || 'index.html'} has no svg ${svgId}`);
  const svg = html.slice(html.lastIndexOf('<svg', at), html.indexOf('</svg>', at));
  const pos = new Map();
  for (const m of svg.matchAll(/<g\b[^>]*\bdata-city="([^"]+)"[^>]*>([\s\S]*?)<\/g>/g)) {
    const dot = /<circle\b[^>]*class="city-dot"[^>]*>/.exec(m[2]);
    const x = dot && /\bcx="([-\d.]+)"/.exec(dot[0]);
    const y = dot && /\bcy="([-\d.]+)"/.exec(dot[0]);
    if (x && y) pos.set(m[1], [+x[1], +y[1]]);
  }
  // today's UK map draws its dots without a group of their own
  if (!pos.size) for (const m of svg.matchAll(/<circle\b[^>]*\bdata-city="([^"]+)"[^>]*\bcx="([-\d.]+)" cy="([-\d.]+)"/g)) pos.set(m[1], [+m[2], +m[3]]);
  return pos;
}
function computeRoute(slugs, pos, start) {
  if (!slugs.includes(start)) throw new Error(`start city "${start}" is not a city`);
  for (const s of slugs) if (!pos.has(s)) throw new Error(`city "${s}" has no position on today's map`);
  const left = new Set(slugs);
  const route = [start];
  left.delete(start);
  while (left.size) {
    const [x, y] = pos.get(route[route.length - 1]);
    let best = null, bd = Infinity;
    for (const s of [...left].sort()) { // sorted, so an equal distance keeps the smaller slug
      const d = (pos.get(s)[0] - x) ** 2 + (pos.get(s)[1] - y) ** 2;
      if (d < bd - 1e-9) { best = s; bd = d; }
    }
    route.push(best);
    left.delete(best);
  }
  return route;
}

/* ---------- neighbour names: each must lie in its own country ---------- */
// Worked out the other way round from the build: the name's place on the map is turned back into
// longitude and latitude with the config's projection, then tested against the country's outline.
const NEIGHBOUR_ALIAS = { China: 'Volksrepublik China', USA: 'Vereinigte Staaten' };
const COAST_KM = 30; // the outlines of js/world-geojson.js are simplified
let worldOutlines;
function outlines() {
  if (!worldOutlines) {
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(REPO, 'js', 'world-geojson.js'), 'utf8'), { window });
    worldOutlines = new Map(window.GG_WORLD_GEOJSON.features.map((f) => [f.properties.nameDe,
      f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates]));
  }
  return worldOutlines;
}
function unproject(area, [x, y]) {
  const miss = (lon, lat) => { const q = area.project(lon, lat); return [q[0] - x, q[1] - y]; };
  const [w, e] = area.lon, [s, n] = area.lat;
  let best = [0, 0], least = Infinity;
  for (let i = 0; i <= 60; i++) {
    for (let j = 0; j <= 60; j++) {
      const lon = w - 15 + ((e - w + 30) * i) / 60, lat = Math.max(-85, Math.min(85, s - 10 + ((n - s + 20) * j) / 60));
      const d = Math.hypot(...miss(lon, lat));
      if (d < least) { least = d; best = [lon, lat]; }
    }
  }
  let [lon, lat] = best;
  for (let k = 0; k < 8; k++) {
    const h = 1e-4, f = miss(lon, lat), a = miss(lon + h, lat), b = miss(lon, lat + h);
    const j = [(a[0] - f[0]) / h, (b[0] - f[0]) / h, (a[1] - f[1]) / h, (b[1] - f[1]) / h];
    const det = j[0] * j[3] - j[1] * j[2];
    if (!det) break;
    lon -= (f[0] * j[3] - f[1] * j[1]) / det;
    lat -= (f[1] * j[0] - f[0] * j[2]) / det;
  }
  return Math.hypot(...miss(lon, lat)) < 1 ? [lon, lat] : null;
}
// 0 inside the country, else the distance to its outline in km
function kmOutside(polygons, [lon, lat]) {
  let nearest = Infinity;
  for (const turn of [-360, 0, 360]) {
    const x = lon + turn, scale = Math.cos((lat * Math.PI) / 180);
    for (const polygon of polygons) {
      let odd = false;
      for (const ring of polygon) {
        for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
          const [ax, ay] = ring[i], [bx, by] = ring[j];
          if ((ay > lat) !== (by > lat) && x < ((bx - ax) * (lat - ay)) / (by - ay) + ax) odd = !odd;
          nearest = Math.min(nearest, 111.2 * segmentDistance([x * scale, lat], [ax * scale, ay], [bx * scale, by]));
        }
      }
      if (odd) return 0;
    }
  }
  return nearest;
}
function checkNeighbourNames(C, n, svg) {
  const g = C.config.graticule;
  if (!g || !g.areas || !g.areas.length) return; // reported by checkGraticule
  const style = svg.attrs.style || '';
  const seen = new Set();
  for (const t of all(svg, 'text.neighbor-label')) {
    const name = visible(t);
    const sizes = ['s', 'm', 'l'].filter((s) => !cls(t).includes(`off-${s}`));
    if (!sizes.length) continue; // never shown
    for (const size of sizes) {
      if (seen.has(`${size} ${name}`)) fail(n, `neighbour name "${name}" twice on the map (size ${size})`);
      seen.add(`${size} ${name}`);
    }
    const polygons = outlines().get(NEIGHBOUR_ALIAS[name] || name);
    if (!polygons) { fail(n, `neighbour name "${name}": js/world-geojson.js has no country of that name`); continue; }
    const font = Number((new RegExp(`--f${sizes[sizes.length - 1]}:([\\d.]+)`).exec(style) || [0, 12])[1]);
    const width = name.length * font * 0.55;
    const anchor = t.attrs['text-anchor'];
    const x = Number(t.attrs.x) + (anchor === 'middle' ? 0 : anchor === 'end' ? -width / 2 : width / 2);
    const y = Number(t.attrs.y) - 0.32 * font; // the middle of the letters, not the baseline
    const at = unproject(g.areas[0], [x, y]);
    if (!at) { fail(n, `neighbour name "${name}" at ${x.toFixed(0)},${y.toFixed(0)}: no longitude and latitude there`); continue; }
    const km = kmOutside(polygons, at);
    if (km > COAST_KM) fail(n, `neighbour name "${name}" at ${x.toFixed(0)},${y.toFixed(0)} (${at[1].toFixed(1)}° lat ${at[0].toFixed(1)}° lon) is ${km.toFixed(0)} km outside that country`);
  }
}

/* ---------- region fills: unlike the sea, the neighbour land and the region next door ---------- */
function labOf(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c > 0.04045 ? ((c + 0.055) / 1.055) ** 2.4 : c / 12.92));
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047), y = f(0.2126 * r + 0.7152 * g + 0.0722 * b), z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
// colour difference (CIE94): 2 is just visible side by side
function difference(one_, two) {
  const [l1, a1, b1] = labOf(one_), [l2, a2, b2] = labOf(two);
  const c1 = Math.hypot(a1, b1), dc = c1 - Math.hypot(a2, b2);
  const dh2 = Math.max(0, (a1 - a2) ** 2 + (b1 - b2) ** 2 - dc ** 2);
  return Math.sqrt((l1 - l2) ** 2 + (dc / (1 + 0.045 * c1)) ** 2 + dh2 / (1 + 0.015 * c1) ** 2);
}
function checkFills(C, n, svg) {
  const css = fs.readFileSync(path.join(NEXT, 'site.css'), 'utf8');
  const palette = new Map([...css.matchAll(/\.state\[data-f="(\d)"\]\s*\{\s*fill:\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
  const fillOf = new Map();
  for (const p of all(svg, 'path.state')) {
    const fill = palette.get(p.attrs['data-f']);
    if (!fill) return fail(n, `map region ${p.attrs['data-state']} has no fill of site.css (data-f="${p.attrs['data-f']}")`);
    fillOf.set(p.attrs['data-state'], fill);
  }
  const html = mapSource(C.config);
  const at = html.indexOf(`id="${C.config.svg}"`);
  const today = html.slice(at, html.indexOf('</svg>', at));
  const around = [...today.matchAll(/<rect\b[^>]*fill="(#[0-9a-f]{6})"/gi)].map((m) => ['the sea', m[1], 10])
    .concat([['the neighbour land', (/<g class="neighbors"[\s\S]*?fill="(#[0-9a-f]{6})"/i.exec(today) || [0, '#ebe7df'])[1], 8]]);
  for (const fill of new Set(fillOf.values())) {
    for (const [what, colour, least] of around) {
      if (difference(fill, colour) < least) fail(n, `region fill ${fill} is hard to tell from ${what} ${colour} (difference ${difference(fill, colour).toFixed(1)}, want ${least})`);
    }
  }
  // neighbours: two regions whose borders in today's map share points
  const at_ = new Map();
  const seen = new Set();
  for (const tag of today.matchAll(/<path\b[^>]*class="state"[^>]*>/g)) {
    const id = /data-state="([^"]+)"/.exec(tag[0])[1];
    for (const point of / d="([^"]+)"/.exec(tag[0])[1].match(/-?[\d.]+[ ,]-?[\d.]+/g) || []) {
      const other = at_.get(point);
      if (other && other !== id && !seen.has(`${other} ${id}`)) {
        seen.add(`${other} ${id}`);
        const a = fillOf.get(other), b = fillOf.get(id);
        if (a && b && difference(a, b) < 8) fail(n, `neighbouring regions ${other} and ${id} have confusable fills ${a} and ${b}`);
      }
      at_.set(point, id);
    }
  }
}

/* ---------- city dots and their regions ---------- */
// For a map from a file (svgFile) the dots come from the same coordinates as the projection check's, which
// therefore cannot catch a city put in the wrong place: each dot must lie inside its own region's outline
// (holes count as outside), or within 3 units of it (coast towns).
const DOT_TOLERANCE = 3;
function checkDots(C) {
  const pos = mapPositions(C.config);
  const rings = new Map(); // region id -> rings of [x, y]
  for (const m of mapSource(C.config).matchAll(/<path\b[^>]*>/g)) {
    const id = (/\sdata-state="([^"]+)"/.exec(m[0]) || [])[1];
    const d = (/\sd="([^"]+)"/.exec(m[0]) || [])[1];
    if (!id || !d) continue;
    if (/[^MLZ\d\s.,-]/.test(d)) return fail(`${C.cc} map`, `outline of ${id} has other commands than M, L and Z`);
    if (!rings.has(id)) rings.set(id, []);
    for (const part of d.split('M').slice(1)) {
      const n = (part.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
      rings.get(id).push(Array.from({ length: n.length >> 1 }, (x, i) => [n[2 * i], n[2 * i + 1]]));
    }
  }
  for (const [slug, city] of Object.entries(C.DATA.cities)) {
    const p = pos.get(slug), outline = rings.get(city.state);
    if (!p) continue; // computeRoute() has said so
    if (!outline) { fail(`${C.cc} ${slug}`, `the map has no outline of its region ${city.state}`); continue; }
    const [x, y] = p;
    let inside = false, near = Infinity;
    for (const ring of outline) {
      ring.forEach(([x1, y1], i) => {
        const [x2, y2] = ring[(i + 1) % ring.length];
        if ((y1 > y) !== (y2 > y) && x < x1 + ((y - y1) / (y2 - y1)) * (x2 - x1)) inside = !inside;
        const dx = x2 - x1, dy = y2 - y1;
        const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy || 1)));
        near = Math.min(near, Math.hypot(x - x1 - t * dx, y - y1 - t * dy));
      });
    }
    if (!inside && near > DOT_TOLERANCE) fail(`${C.cc} ${slug}`, `dot is ${near.toFixed(1)} units outside its region ${city.state}`);
  }
}

/* ---------- empty photo slots ---------- */
// Not a failure, but it must be seen: a slot nobody filled passes every other check. A sourced country has
// no photo in the population and housing topics.
function reportEmptySlots(C) {
  const empty = new Map(); // place or person list -> slot names
  const slot = (place, name, img) => {
    if (img) return;
    if (!empty.has(place)) empty.set(place, []);
    empty.get(place).push(name);
  };
  const items = (place, p) => ['sights', 'food'].forEach((t) => array(p[t]).forEach((it, i) => slot(place, `${t}[${i}]`, it.img)));
  for (const [id, st] of Object.entries(C.DATA.states)) items(id, st);
  const topics = ['culture', 'politics', 'education'].concat(C.config.sourced ? [] : ['people', 'housing']);
  for (const [slug, city] of Object.entries(C.DATA.cities)) {
    items(slug, city);
    slot(slug, 'street', (city.streetView || {}).img);
    for (const t of topics) slot(slug, t, ((C.LIFE[slug] || {})[t] || {}).img);
    for (const sp of array((C.FAMOUS[slug] || {}).spans)) for (const p of array(sp.people)) slot(slug, `portrait ${p.name}`, p.img);
  }
  const slots = [...empty.values()].reduce((n, l) => n + l.length, 0);
  console.log(`${C.cc} empty photo slots: ${slots} in ${empty.size} places`);
  if (C.config.sourced) for (const [place, names] of empty) console.log(`  ${place}: ${names.join(', ')}`);
}

/* ---------- the map's credit line ---------- */
// The projection each scripts/build_*_map.py uses (Germany's is documented in docs/02-map.md).
const PROJECTION = { de: 'lambert', cn: 'albers', us: 'albers', es: 'albers', it: 'albers', ru: 'albers', uk: 'albers', fr: 'lambert' };
function checkMapCredit(C, n, doc) {
  const text = visible(one(one(doc, 'section.map-section'), 'p.map-credit'));
  const words = { lambert: [/Lambert/g, 'Lambert'], albers: [/Albers/g, 'Albers'] };
  for (const [name, [re, label]] of Object.entries(words)) {
    const want = name === PROJECTION[C.cc] ? 2 : 0; // German and English
    const got = (text.match(re) || []).length;
    if (got !== want) fail(n, `map credit names the ${label} projection ${got} times, want ${want} (the map is ${PROJECTION[C.cc]})`);
  }
  const html = mapSource(C.config);
  const today = html.slice(html.indexOf(`id="${C.config.svg}"`));
  const lakes = /<g class="lakes"[^>]*>\s*<path\b/.test(today.slice(0, today.indexOf('</svg>')));
  if (lakes !== /Seen\b|lakes\b/.test(text)) fail(n, lakes ? 'map credit does not name the lakes' : 'map credit names lakes, but the map draws none');
}

/* ---------- latitude / longitude ---------- */
const within = (b, [x, y], slack = 0) => x >= b[0] - slack && x <= b[2] + slack && y >= b[1] - slack && y <= b[3] + slack;
// dots inside an inset's box belong to that inset, all others to the main map (area 0)
const areaOf = (areas, point) => Math.max(0, areas.findIndex((a, j) => j > 0 && within(a.bbox, point)));
const degrees = (v) => Math.round(Math.abs(v) * 1e6) / 1e6;
function degreeName(kind, v) {
  if (kind === 'lat') return v === 0 ? '0°' : `${degrees(v)}° ${v > 0 ? 'N' : 'S'}`;
  const w = ((v + 180) % 360 + 360) % 360 - 180;
  return degrees(w) === 0 ? '0°' : degrees(w) === 180 ? '180°' : `${degrees(w)}° ${w > 0 ? 'O' : 'W'}`;
}
function segmentDistance([x, y], [ax, ay], [bx, by]) {
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(x - ax - t * dx, y - ay - t * dy);
}
// every meridian and parallel the config's steps allow, projected densely
function curves(area, graticule) {
  const out = [];
  const [w, e] = area.lon, [s, n] = area.lat;
  for (const [kind, lo, hi, from, to] of [['lon', w, e, s, n], ['lat', s, n, w, e]]) {
    const step = area[`${kind}Step`] || graticule[`${kind}Step`];
    for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) {
      const points = [];
      for (let i = 0; i <= 600; i++) {
        const t = from + ((to - from) * i) / 600;
        points.push(kind === 'lon' ? area.project(v, t) : area.project(t, v));
      }
      out.push({ kind, value: v, points });
    }
  }
  return out;
}
function distanceTo(curve, p) {
  let best = Infinity;
  for (let i = 1; i < curve.points.length; i++) best = Math.min(best, segmentDistance(p, curve.points[i - 1], curve.points[i]));
  return best;
}

// part of segment a-b strictly inside the box
function crosses([ax, ay], [bx, by], [x0, y0, x1, y1]) {
  let from = 0, to = 1;
  for (const [p, q] of [[ax - bx, ax - x0], [bx - ax, x1 - ax], [ay - by, ay - y0], [by - ay, y1 - ay]]) {
    if (p === 0) { if (q <= 0) return false; continue; }
    if (p < 0) from = Math.max(from, q / p); else to = Math.min(to, q / p);
  }
  return from < to;
}
// the inset frames as the map draws them (title band included), each 1 unit in, for rounding
const drawnFrames = (svg) => all(svg, 'rect').filter((r) => !cls(r).includes('sea')).map((r) => {
  const [x, y, w, h] = ['x', 'y', 'width', 'height'].map((a) => Number(r.attrs[a]));
  return [x + 1, y + 1, x + w - 1, y + h - 1];
});

// One clear failure while the config has no graticule, so it does not bury everything else.
function checkGraticule(C, n, doc, svg) {
  const g = C.config.graticule;
  const lonlat = C.config.cityLonLat;
  if (!g || !g.areas || !g.areas.length || !lonlat) {
    const what = !g || !g.areas || !g.areas.length ? 'graticule' : 'cityLonLat';
    return fail(`${C.cc} latitude/longitude`, `config has no ${what} yet (map lines and numbers unchecked)`);
  }
  const w = `${n} latitude/longitude`;
  const dots = mapPositions(C.config);

  /* the projection, proven with every city's real coordinates against its dot on today's map */
  const errors = g.areas.map(() => []);
  for (const slug of Object.keys(C.DATA.cities)) {
    const real = lonlat[slug];
    if (!Array.isArray(real) || real.length !== 2 || !real.every(Number.isFinite) || Math.abs(real[1]) > 90) { fail(w, `cityLonLat lacks [lon, lat] for ${slug}`); continue; }
    const dot = dots.get(slug);
    const i = areaOf(g.areas, dot);
    const q = g.areas[i].project(real[0], real[1]);
    errors[i].push([Math.hypot(q[0] - dot[0], q[1] - dot[1]), slug]);
  }
  errors.forEach((list, i) => {
    if (!list.length) return;
    list.sort((a, b) => a[0] - b[0]);
    const median = list[list.length >> 1][0];
    const [worst, slug] = list[list.length - 1];
    console.log(`${C.cc} projection area ${i}: ${list.length} cities, median error ${median.toFixed(2)}, worst ${worst.toFixed(2)} (${slug})`);
    if (!(median < 2)) fail(w, `area ${i}: median projection error ${median.toFixed(2)} svg units, limit 2`);
    for (const [e, s] of list) if (!(e < 6)) fail(w, `area ${i}: ${s} is ${e.toFixed(1)} svg units from its real place, limit 6`);
  });

  /* the drawn lines */
  const layer = one(svg, 'g.graticule');
  if (!layer) return fail(w, 'svg has no g.graticule');
  const order = elements(svg);
  const cityLayer = one(svg, 'g.cities');
  if (cityLayer && order.indexOf(layer) > order.indexOf(cityLayer)) fail(w, 'graticule is drawn above the city dots and names');
  const possible = g.areas.map((a) => curves(a, g));
  const frames = drawnFrames(svg);
  if (frames.length < g.areas.length - 1) fail(w, `${g.areas.length - 1} inset(s), but the map draws ${frames.length} frame(s)`);
  const drawn = g.areas.map(() => new Map()); // "kind value" -> curve
  for (const path of children(layer, 'path')) {
    const runs = String(path.attrs.d).split('M').filter(Boolean).map((r) => (r.match(/-?\d+(\.\d+)?|NaN/g) || []).map(Number));
    if (!runs.length || runs.some((r) => r.length < 4 || r.length % 2 || !r.every(Number.isFinite))) { fail(w, `broken line path "${String(path.attrs.d).slice(0, 60)}"`); continue; }
    const points = runs.flatMap((r) => r.filter((_, i) => !(i % 2)).map((x, i) => [x, r[2 * i + 1]]));
    // insets are tried first: the main map's lines stop at an inset's frame and never lie inside it
    let best = null;
    for (let i = g.areas.length - 1; i >= 0 && !(best && best.d <= 1); i--) {
      if (!points.every((p) => within(g.areas[i].bbox, p, 1))) continue;
      for (const curve of possible[i]) {
        const d = Math.max(...points.map((p) => distanceTo(curve, p)));
        if (!best || d < best.d) best = { d, i, curve };
      }
    }
    if (!best || best.d > 1) { fail(w, `a line near ${points[0]} is no meridian or parallel of the config (off by ${best ? best.d.toFixed(1) : '?'})`); continue; }
    drawn[best.i].set(`${best.curve.kind} ${best.curve.value}`, best.curve);
    if (best.i === 0) {
      for (const frame of frames) {
        const crossed = runs.some((r) => {
          for (let k = 2; k < r.length; k += 2) if (crosses([r[k - 2], r[k - 1]], [r[k], r[k + 1]], frame)) return true;
          return false;
        });
        if (crossed) fail(w, `main-map line ${degreeName(best.curve.kind, best.curve.value)} runs through the inset frame at ${frame[0] - 1},${frame[1] - 1}`);
      }
    }
  }
  const have = (i, kind) => [...drawn[i].values()].filter((c) => c.kind === kind);
  g.areas.forEach((a, i) => {
    for (const kind of ['lat', 'lon']) {
      if (have(i, kind).length < (i ? 1 : 3)) fail(w, `area ${i}: only ${have(i, kind).length} ${kind} line(s)`);
    }
  });

  /* the numbers: each set (one per screen size) on its own */
  const sets = all(layer, 'g.graticule-numbers');
  if (!sets.length) fail(w, 'no g.graticule-numbers');
  const labelled = new Set();
  for (const set of sets) {
    const which = `${w} ${cls(set).filter((c) => c !== 'graticule-numbers').join(' ')}`;
    const font = Number(set.attrs['font-size']);
    const seenLabels = new Set();
    const kinds = { lat: 0, lon: 0 };
    for (const t of all(set, 'text')) {
      const text = visible(t);
      const p = [Number(t.attrs.x), Number(t.attrs.y)];
      if (!/^(\d+(\.\d+)?° [NSOW]|0°|180°)$/.test(text)) { fail(which, `label "${text}" is not like 50° N, 10° O, 100° W`); continue; }
      const i = areaOf(g.areas, p);
      const named = [...drawn[i].values()].filter((c) => degreeName(c.kind, c.value) === text);
      if (!named.length) { fail(which, `label "${text}" at ${p} has no drawn line of that value`); continue; }
      const own = Math.min(...named.map((c) => distanceTo(c, p)));
      const kind = named[0].kind;
      const other = Math.min(Infinity, ...have(i, kind).filter((c) => !named.includes(c)).map((c) => distanceTo(c, p)));
      if (own > 3 * font || own > other + 0.5) fail(which, `label "${text}" at ${p} sits by another line (${own.toFixed(0)} from its own, ${other.toFixed(0)} from the next)`);
      const [x0, y0, x1, y1] = g.areas[i].bbox;
      const view = (svg.attrs.viewbox || '0 0 1e9 1e9').split(/\s+/).map(Number);
      const edge = Math.min(p[0] - Math.max(x0, view[0]), Math.min(x1, view[0] + view[2]) - p[0], p[1] - Math.max(y0, view[1]), Math.min(y1, view[1] + view[3]) - p[1]);
      if (edge < 0 || edge > 6 * font) fail(which, `label "${text}" at ${p} is not at the map edge (${edge.toFixed(0)} units in)`);
      const width = text.length * font * 0.55, anchor = t.attrs['text-anchor'];
      const left = p[0] - (anchor === 'middle' ? width / 2 : anchor === 'end' ? width : 0);
      const [bx0, by0, bx1, by1] = [left, p[1] - font * 0.75, left + width, p[1]];
      if (i === 0 && frames.some(([fx0, fy0, fx1, fy1]) => bx0 < fx1 && fx0 < bx1 && by0 < fy1 && fy0 < by1)) fail(which, `main-map label "${text}" at ${p} is inside an inset frame`);
      if (seenLabels.has(`${i} ${text}`)) fail(which, `label "${text}" twice`);
      seenLabels.add(`${i} ${text}`);
      if (i === 0) kinds[kind]++; // an inset's numbers do not help the main map
      labelled.add(i);
    }
    for (const kind of ['lat', 'lon']) if (kinds[kind] < Math.min(2, have(0, kind).length)) fail(which, `only ${kinds[kind]} ${kind} number(s) on the main map`);
  }
  g.areas.forEach((a, i) => { if (sets.length && !labelled.has(i)) fail(w, `area ${i} has no number at any screen size`); });

  const desc = visible(one(svg, 'desc'));
  for (const kind of ['lat', 'lon']) {
    const values = have(0, kind).map((c) => c.value);
    for (const x of values.length ? [Math.min(...values), Math.max(...values)] : []) {
      if (!desc.includes(degreeName(kind, x))) fail(w, `svg <desc> does not name the ${kind} range end ${degreeName(kind, x)}`);
    }
  }
  // a paragraph of the page, not the svg's own description
  if (!all(doc, 'p').some((p) => ['Breitengrad', 'latitude', 'Längengrad', 'longitude'].every((word) => visible(p).includes(word)))) fail(w, 'legend line "Breitengrad · latitude, Längengrad · longitude" missing');
}

/* ---------- corrections: proven again from the raw data ---------- */
function rawPack(config) {
  const out = {};
  const family = families.familyFile(config.cc);
  for (const k of ['data', 'life', 'famous', 'family']) {
    const file = config.files[k] || family[0];
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(REPO, file), 'utf8'), { window });
    out[k] = JSON.parse(JSON.stringify(window[config.globals[k] || family[1]]));
  }
  return out;
}
const at = (root, p) => p.reduce((n, k) => (n != null && Object.prototype.hasOwnProperty.call(n, k) ? n[k] : null), root);
function readList(name) {
  const file = path.join(CONFIGS, name);
  if (!fs.existsSync(file)) return [];
  try { return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\ufeff/, '')); } catch (e) { fail(name, 'not valid JSON'); return []; }
}
const isImage = (v) => typeof v === 'string' && /\.(jpe?g|png|webp)$/i.test(v);
const imagesIn = (v) => (isImage(v) ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(imagesIn) : []);
/* ---------- the cities' own dialogues ---------- */
const LINE_LIMITS = { A1: [6, 8], A2: [7, 10], B1: [8, 14], B2: [9, 16], C1: [8, 18], C2: [8, 18] }; // [lines, words per line]
const REPEAT_LIMIT = 5; // percent of an own-dialogue city's lines that other cities may also have
// the cities that must have their own dialogues
const OWN_CITIES = {
  de: [],
  cn: ['beijing', 'shanghai', 'xian', 'chengdu', 'guangzhou', 'hongkong'],
  us: ['new-york', 'washington-dc', 'chicago', 'los-angeles', 'boston', 'honolulu'],
  es: ['madrid', 'barcelona', 'sevilla', 'valencia', 'palma', 'santiago'],
  it: ['roma', 'milano', 'firenze', 'venezia', 'napoli', 'palermo'],
  ru: ['moscow', 'saint-petersburg', 'kazan', 'yekaterinburg', 'irkutsk', 'vladivostok'],
  uk: ['london', 'edinburgh', 'manchester', 'cardiff', 'belfast'],
  fr: ['paris', 'lyon', 'marseille', 'toulouse', 'nice', 'nantes', 'montpellier', 'strasbourg', 'bordeaux', 'lille', 'rennes', 'dijon',
    'orleans', 'rouen', 'ajaccio', 'basse-terre', 'fort-de-france', 'cayenne', 'saint-denis', 'mamoudzou'],
};
// the countries in which every region must have its own dialogues too
const OWN_ALL_STATES = ['fr'];
const object = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const array = (v) => (Array.isArray(v) ? v : []);
const words = (s) => String(s || '').split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
const dialogueFiles = new Map(); // cc -> parsed file, null if there is none, {} if unreadable
function dialogueFile(cc) {
  if (!dialogueFiles.has(cc)) {
    const file = path.join(CONFIGS, `${cc}-dialogues.json`);
    let json = null;
    if (fs.existsSync(file)) {
      try { json = object(JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\ufeff/, ''))); } catch (e) { json = {}; }
    }
    dialogueFiles.set(cc, json);
  }
  return dialogueFiles.get(cc);
}
// every city/level and region/level of a dialogue file; `group` is the DATA key
const ownDialogues = (cc) => [['cities', 'city'], ['states', 'state']].flatMap(([group, kind]) =>
  Object.entries(object((dialogueFile(cc) || {})[group]))
    .flatMap(([id, levels]) => Object.entries(object(levels)).map(([level, d]) => ({ cc, group, kind, id, level, d: object(d) }))));

// The files themselves, before the loader sees them.
function checkDialogueFile(cc, speakerEn) {
  const json = dialogueFile(cc);
  const name = `${cc}-dialogues.json`;
  if (!json) {
    if ((OWN_CITIES[cc] || []).length) fail(name, 'file is missing');
    return;
  }
  const own = { city: object(json.cities), state: object(json.states) };
  if (!Object.keys(own.city).length) return fail(name, 'not valid JSON with "cities"');
  let known = { city: {}, state: {} };
  try {
    const data = rawPack({ ...require(path.join(CONFIGS, `${cc}.js`)), cc }).data;
    known = { city: data.cities, state: data.states };
  } catch (e) { fail(name, `city list not readable: ${e.message}`); }
  const text = (where, o, key) => { if (typeof o[key] !== 'string' || !o[key].trim()) fail(where, `"${key}" is missing`); };
  const straight = (where, o, keys) => { for (const key of keys) if (/["']/.test(o[key] || '')) fail(where, `straight quote in "${key}"`); };
  // the loader's roles: js/app.js SPEAKER_EN plus lib/speakers.js, so MORE_SPEAKERS above cannot drift from it
  const loaderRoles = require('./lib/data.js').speakerTable();
  for (const city of OWN_CITIES[cc] || []) if (!Object.prototype.hasOwnProperty.call(own.city, city)) fail(`${name} ${city}`, 'main city is missing');
  if (OWN_ALL_STATES.includes(cc)) for (const id of Object.keys(known.state)) if (!Object.prototype.hasOwnProperty.call(own.state, id)) fail(`${name} ${id}`, 'region is missing');

  // lines of all other own dialogues, of every country
  const elsewhere = new Map();
  for (const x of COUNTRIES.flatMap(ownDialogues)) {
    for (const l of array(x.d.lines)) {
      const de = norm(object(l).de);
      if (!elsewhere.has(de)) elsewhere.set(de, new Set());
      elsewhere.get(de).add(`${x.cc} ${x.id} ${x.level}`);
    }
  }
  for (const kind of ['city', 'state']) {
    for (const [id, levels] of Object.entries(own[kind])) {
      if (!Object.prototype.hasOwnProperty.call(known[kind], id)) fail(`${name} ${id}`, `unknown ${kind}`);
      for (const lv of LEVELS) if (!object(levels)[lv]) fail(`${name} ${id} ${lv}`, 'level is missing');
      for (const lv of Object.keys(object(levels))) if (!LEVELS.includes(lv)) fail(`${name} ${id} ${lv}`, 'unknown level');
      for (const lv of LEVELS) if (!array(json.plan).some((p) => object(p)[kind] === id && object(p).level === lv)) fail(`${name} ${id} ${lv}`, 'no plan entry');
      if (!array(json.facts).some((f) => object(f)[kind] === id)) fail(`${name} ${id}`, `no fact for this ${kind}`);
    }
  }
  for (const { id, level, d } of ownDialogues(cc)) {
    if (!LINE_LIMITS[level]) continue;
    const w = `${name} ${id} ${level}`;
    const [count, longest] = LINE_LIMITS[level];
    text(w, d, 'title');
    text(w, d, 'titleEn');
    straight(w, d, ['title', 'titleEn']);
    const lines = array(d.lines);
    if (lines.length > count || lines.length < count - 1) fail(w, `${lines.length} lines, want ${count - 1} or ${count}`);
    const speakers = new Set(lines.map((l) => object(l).who)).size;
    if (speakers !== 2) fail(w, `${speakers} speakers, want exactly 2`);
    lines.forEach((raw, i) => {
      const l = object(raw), lw = `${w} line ${i + 1}`;
      for (const key of ['who', 'de', 'en']) text(lw, l, key);
      if (l.who && !Object.prototype.hasOwnProperty.call(speakerEn, l.who)) fail(lw, `unknown speaker role "${l.who}"`);
      if (l.who && !Object.prototype.hasOwnProperty.call(loaderRoles, l.who)) fail(lw, `speaker role "${l.who}" is missing from lib/speakers.js`);
      straight(lw, l, ['de', 'en']);
      const n = words(l.de);
      if (n > longest) fail(lw, `${n} words, limit ${longest}`);
      // as in the drafts' lint: greetings of one or two words may come again
      const others = [...(elsewhere.get(norm(l.de)) || [])].filter((o) => o !== `${cc} ${id} ${level}`);
      if (n > 2 && others.length) fail(lw, `the same line is in the own dialogue ${others[0]}: "${norm(l.de).slice(0, 60)}"`);
    });
    const vocab = array(d.vocab);
    if (vocab.length < 5 || vocab.length > 6) fail(w, `${vocab.length} vocab, want 5 or 6`);
    vocab.forEach((v, i) => {
      for (const key of ['de', 'en']) text(`${w} vocab ${i + 1}`, object(v), key);
      straight(`${w} vocab ${i + 1}`, object(v), ['de', 'en']);
    });
  }
  if (!array(json.facts).length) fail(name, '"facts" list is missing or empty');
  array(json.facts).forEach((raw, i) => {
    const f = object(raw), w = `${name} facts[${i}]`;
    if (typeof f.claim !== 'string' || !f.claim.trim()) fail(w, '"claim" is missing');
    if (!/^https:\/\/\S+$/.test(f.source || '')) fail(w, `source is not an https URL: ${JSON.stringify(f.source)}`);
    const kind = 'state' in f ? 'state' : 'city', id = f[kind];
    if (!Object.prototype.hasOwnProperty.call(own[kind], id) || !Object.prototype.hasOwnProperty.call(known[kind], id)) fail(w, `unknown ${kind} ${JSON.stringify(id)}`);
    else if (!LEVELS.includes(f.level) || !object(own[kind][id])[f.level]) fail(w, `unknown level ${JSON.stringify(f.level)} of ${id}`);
  });
}

// What the loader gave must be what the file says.
function checkDialoguesApplied(C) {
  for (const { cc, group, id, level, d } of ownDialogues(C.cc)) {
    const want = {
      title: d.title, titleEn: d.titleEn,
      lines: array(d.lines).map((l) => ({ who: l.who, de: l.de, en: l.en })),
      vocab: array(d.vocab).map((v) => ({ de: v.de, en: v.en })),
    };
    const got = at(C.DATA[group], [id, 'conversations', level]);
    if (JSON.stringify(got) !== JSON.stringify(want)) fail(`${cc}-dialogues.json ${id} ${level}`, 'dialogue is not applied by the loader');
  }
}

let everyCountry; // cc -> DATA with corrections and dialogues
function allData() {
  if (!everyCountry) {
    everyCountry = new Map();
    for (const cc of COUNTRIES) {
      try { everyCountry.set(cc, require('./lib/data.js').loadCountry(cc, { countriesDir: CONFIGS }).DATA); } catch (e) { fail(cc, `cannot load data to compare dialogues: ${e.message}`); }
    }
  }
  return everyCountry;
}

// An own title is used once in its country. The main cities' lines (the start city, the cities the map names
// first, the cities with own dialogues, the regions with own ones) are counted against the places of all countries.
function checkDialogueRepeats(C) {
  const own = new Set(ownDialogues(C.cc).map((x) => x.id)); // city slugs and region ids never collide
  const titles = new Map();
  for (const [kind, list] of [['city', C.DATA.cities], ['state', C.DATA.states]]) {
    for (const [id, place] of Object.entries(list)) {
      for (const [lv, c] of Object.entries(place.conversations || {})) {
        const t = norm(c.title);
        if (!titles.has(t)) titles.set(t, []);
        titles.get(t).push({ who: `${kind} ${id} ${lv}`, own: own.has(id) });
      }
    }
  }
  for (const [t, uses] of titles) {
    if (uses.length > 1 && uses.some((u) => u.own)) fail(`${C.cc} titles`, `"${t}" is used by ${uses.slice(0, 3).map((u) => u.who).join(' and ')}`);
  }

  const where = new Map(); // line -> the cities that have it
  const linesOf = (city) => Object.values(city.conversations || {}).flatMap((c) => c.lines.map((l) => norm(l.de)));
  for (const [cc, data] of allData()) {
    // the cities, and the regions that have dialogues of their own
    const regions = ownDialogues(cc).filter((x) => x.kind === 'state' && data.states[x.id]).map((x) => [x.id, data.states[x.id]]);
    for (const [id, city] of Object.entries(data.cities).concat([...new Map(regions)])) {
      for (const line of linesOf(city)) {
        if (!where.has(line)) where.set(line, new Set());
        where.get(line).add(`${cc}/${id}`);
      }
    }
  }
  const main = Object.keys(C.DATA.cities).filter((id) => own.has(id) || id === C.config.startCity || majorRank(C.cc, id) < Infinity)
    .concat(Object.keys(C.DATA.states).filter((id) => own.has(id)));
  let repeated = 0, total = 0;
  const each = [];
  for (const id of main) {
    const lines = linesOf(C.DATA.cities[id] || C.DATA.states[id]);
    const n = lines.filter((line) => [...(where.get(line) || [])].some((x) => x !== `${C.cc}/${id}`)).length;
    repeated += n;
    total += lines.length;
    if (!own.has(id)) continue;
    const share = (100 * n) / (lines.length || 1);
    each.push(`${id} ${n}/${lines.length}`);
    if (share > REPEAT_LIMIT) fail(`${C.cc} ${id}`, `${n} of ${lines.length} lines (${share.toFixed(1)} %) are also in other cities, limit ${REPEAT_LIMIT} %`);
  }
  console.log(`${C.cc} repeated lines: ${repeated}/${total} (${((100 * repeated) / (total || 1)).toFixed(1)} %) of ${main.length} main places' lines are also in other places; own dialogues: ${each.join(', ') || 'none'}`);
}

// The drops of a corrections file, worked out from the raw data: names are checked there, each item is found
// again in the replayed pack (by its index, or by name if a correction rewrote the whole list), paths are moved
// past the dropped items, and the items removed (highest index first).
function replayDrops(original, pack, drops, fixes) {
  const found = drops.flatMap((d) => {
    const name = (d.old || {}).name;
    if ((at(original[d.file], d.path) || {}).name !== name) fail(d.w, '"old.name" does not match the data');
    if (!d.reason) fail(d.w, '"reason" is missing');
    const listPath = d.path.slice(0, -1);
    const rewritten = fixes.some((c) => c.file === d.file && c.path.length <= listPath.length && c.path.every((k, i) => listPath[i] === k));
    const i = rewritten ? array(at(pack[d.file], listPath)).findIndex((x) => x.name === name) : d.path[d.path.length - 1];
    if (i < 0) { fail(d.w, `"${name}" is not in the rewritten list`); return []; }
    return [{ ...d, path: listPath.concat(i) }];
  });
  const last = (d) => d.path[d.path.length - 1];
  const inList = (d, file, p) => d.file === file && p.length >= d.path.length && d.path.slice(0, -1).every((k, i) => p[i] === k);
  return {
    moved(file, p) {
      if (found.some((d) => inList(d, file, p) && p[d.path.length - 1] === last(d))) return null;
      return p.map((k, i) => (typeof k === 'number' ? k - found.filter((d) => d.path.length === i + 1 && inList(d, file, p) && last(d) < k).length : k));
    },
    apply() {
      const lists = found.map((d) => [d, at(pack[d.file], d.path.slice(0, -1))]);
      return lists.sort((a, b) => last(b[0]) - last(a[0])).flatMap(([d, list]) => list.splice(last(d), 1));
    },
  };
}

// Corrections, then the photo overlay, replayed on the raw data and compared with what the loader gives.
function checkCorrections(C, loaded) {
  const fixes = readList(`${C.cc}-corrections.json`).map((c, i) => ({ ...c, w: `${C.cc}-corrections.json [${i}] ${c.path.join('.')}` }));
  const photos = readList(`${C.cc}-photos.json`).map((c, i) => ({ ...c, photo: true, w: `${C.cc}-photos.json [${i}] ${c.path.join('.')}` }));
  const drops = fixes.filter((c) => c.drop);
  const list = fixes.filter((c) => !c.drop).concat(photos);
  const pack = { data: loaded.DATA, life: loaded.LIFE, famous: loaded.FAMOUS, family: loaded.FAMILY };
  const current = JSON.stringify(pack);
  const own = ownDialogues(C.cc);
  const replaced = []; // long lines of the dialogues the own ones replace
  const removed = []; // what the drops took out
  if (list.length || drops.length || own.length) {
    const now = rawPack(loaded.config);
    const applied = []; // value entries to find in what the loader gave
    // an own dialogue replaces whatever a correction did to that conversation
    const overridden = (c) => c.file === 'data' && c.path[2] === 'conversations' && own.some((x) => x.group === c.path[0] && x.id === c.path[1] && x.level === c.path[3]);
    const key = (c) => `${c.file}\n${c.path.join('\n')}\n`;
    list.forEach((c, i) => {
      const before = at(now[c.file], c.path);
      if (c.photo ? before !== null && before !== c.old : JSON.stringify(before) !== JSON.stringify(c.old)) fail(c.w, `"old" does not match ${JSON.stringify(before)}`);
      let node = now[c.file];
      c.path.slice(0, -1).forEach((k) => { node = node[k]; });
      node[c.path[c.path.length - 1]] = c.new;
      const later = list.slice(i + 1).some((d) => key(d).startsWith(key(c)));
      if (!later && !overridden(c)) applied.push(c);
    });
    const dropped = replayDrops(rawPack(loaded.config), now, drops, list);
    removed.push(...dropped.apply());
    // after the drops, `now` is what the loader must have at every corrected path
    for (const c of applied) {
      const to = dropped.moved(c.file, c.path); // null: a drop took the item
      if (to && JSON.stringify(at(pack[c.file], to)) !== JSON.stringify(at(now[c.file], to))) fail(c.w, 'entry is not applied by the loader');
    }
    for (const d of drops) {
      const list_ = dropped.moved(d.file, d.path.slice(0, -1));
      if (JSON.stringify(at(pack[d.file], list_)) !== JSON.stringify(at(now[d.file], list_))) fail(d.w, 'drop is not applied by the loader');
      if (d.file === 'famous') {
        const f = object(pack.famous[d.path[0]]);
        for (const [field, n] of Object.entries(object(f.fieldCounts))) {
          if (array(f.spans).flatMap((s) => s.people).filter((p) => p.field === field).length !== n) fail(d.w, `fieldCounts.${field} is not recounted`);
        }
      }
    }
    for (const { group, id, level } of own) {
      for (const l of array(object(at(now.data, [group, id, 'conversations', level])).lines)) {
        if (l.de.length >= 30 && !current.includes(JSON.stringify(l.de).slice(1, -1))) replaced.push(norm(l.de));
      }
    }
  }
  // long replaced sentences and replaced or hidden photos must be gone from every page
  const gone = list.filter((c) => typeof c.old === 'string' && !current.includes(JSON.stringify(c.old).slice(1, -1)));
  // dropped items: their long texts and photos must be gone too, unless something else still has them
  const strings = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []);
  const lost = removed.flatMap(strings).filter((s) => !current.includes(JSON.stringify(s).slice(1, -1)));
  // a fix that norm() cannot see (a stray soft hyphen) leaves the "old" text readable
  C.gone = gone.filter((c) => !isImage(c.old) && c.old.length >= 30 && norm(c.old) !== norm(c.new)).map((c) => norm(c.old)).concat(replaced,
    lost.filter((s) => !isImage(s) && !/^https?:/.test(s) && s.length >= 30).map(norm));
  C.goneImages = new Map(gone.filter((c) => isImage(c.old)).map((c) => c.old).concat(lost.filter(isImage))
    .map((v) => [path.resolve(REPO, v), v]));
  C.replaced = new Set(photos.map((c) => path.resolve(REPO, String(c.new))));
  // photos the data takes from next/photos/<cc>/ itself, not through the overlay, are credited the same way
  const inData = [...new Set(imagesIn(pack))].filter((v) => v.startsWith(`next/photos/${C.cc}/`) && !photos.some((c) => c.new === v))
    .map((v) => ({ new: v, w: `${C.cc} data` }));
  if (photos.length || inData.length) checkCredits(C, photos.concat(inData));
}
// every photo of next/photos/<cc>/: the file, and author, licence (with its address unless public domain)
// and Commons page in both credit files
function checkCredits(C, photos) {
  const folder = `next/photos/${C.cc}/`;
  let credits = [];
  const creditsFile = locate(`photos/${C.cc}/credits.json`);
  try {
    const json = JSON.parse(fs.readFileSync(creditsFile, 'utf8').replace(/^\ufeff/, ''));
    credits = Array.isArray(json) ? json : Object.entries(json.photos || json.files || json).map(([file, v]) => ({ file, ...v }));
  } catch (e) { fail(`${folder}credits.json`, 'missing or not valid JSON'); }
  const mdName = `next/img/${C.cc}/ATTRIBUTION.md`;
  let md = [];
  try { md = fs.readFileSync(locate(`img/${C.cc}/ATTRIBUTION.md`), 'utf8').split('\n'); } catch (e) { fail(mdName, 'missing'); }
  const unescaped = (s) => { try { return decodeURIComponent(s); } catch (e) { return s; } };
  const pick = (o, ...names) => names.map((n) => o && o[n]).find((v) => typeof v === 'string' && v.trim());
  for (const c of photos) {
    if (!String(c.new).startsWith(folder)) { fail(c.w, `"new" must be a file in ${folder}`); continue; }
    if (!exists(locate(c.new.replace(/^next\//, '')))) { fail(c.w, `photo file does not exist: ${c.new}`); continue; }
    const base = path.posix.basename(c.new);
    const credit = credits.find((x) => path.posix.basename(String(x.file || '')) === base);
    if (!credit) { fail(c.w, `no credit for ${base} in credits.json`); continue; }
    const author = pick(credit, 'author', 'artist');
    const licence = pick(credit, 'licence', 'license');
    const page = [credit.page, credit.commonsPage, credit.commons_page, credit.commons, credit.source, credit.url]
      .find((v) => /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/i.test(unescaped(String(v || ''))));
    if (!author) fail(c.w, `credit for ${base} has no author`);
    if (!licence) fail(c.w, `credit for ${base} has no licence`);
    else if (!/^(public domain|pd\b|cc0|cc[ -]by([ -]sa)?\b(?![ -](nc|nd)))/i.test(licence.trim())) fail(c.w, `licence "${licence}" is not PD, CC0, CC BY or CC BY-SA`);
    const free = /^(public domain|pd\b|cc0)/i.test(String(licence || '').trim());
    const address = free ? '' : pick(credit, 'licenceUrl', 'licenseUrl');
    if (licence && !free && !/^https?:\/\/\S+$/.test(address || '')) fail(c.w, `credit for ${base} has no licence address`);
    if (!page) fail(c.w, `credit for ${base} has no Commons file page`);
    const line = md.find((l) => l.includes(c.new));
    if (!line) { fail(mdName, `no line for ${base}`); continue; }
    const text = unescaped(line).replace(/_/g, ' ');
    for (const [what, v] of [['author', author], ['licence', licence], ['licence address', address], ['Commons page', page]]) {
      if (v && !text.includes(unescaped(v).replace(/_/g, ' ').replace(/\|/g, '/').replace(/\[/g, '(').replace(/\]/g, ')').trim())) fail(mdName, `line for ${base} lacks the ${what}`);
    }
  }
}

// a page may show only the photos the data gives its own place, so a wrong one cannot stay behind
function checkOwnPhotos(C, page, parts) {
  const own = new Set();
  (function walkData(v) {
    if (isImage(v)) own.add(path.resolve(REPO, v));
    else if (v && typeof v === 'object') Object.values(v).forEach(walkData);
  })(parts);
  for (const img of all(page.doc, 'img')) {
    if (img.attrs.src && !own.has(meant(C, img.attrs.src))) fail(page.name, `photo the data does not give this place: ${img.attrs.src}`);
  }
}

/* ---------- generic page checks ---------- */
function checkGeneric(C, page) {
  const { name, doc } = page;
  const html = one(doc, 'html');
  if (!html || html.attrs.lang !== 'en') fail(name, '<html lang="en"> missing');
  const head = one(doc, 'head');
  if (!all(head, 'meta[charset]').some((m) => m.attrs.charset.toLowerCase() === 'utf-8')) fail(name, 'meta charset utf-8 missing');
  if (!one(head, 'meta[name=viewport]')) fail(name, 'meta viewport missing');
  if (!page.title) fail(name, 'title missing or empty');
  if (!all(head, 'link[rel=stylesheet]').some((l) => l.attrs.href === `${C.up}site.css`)) fail(name, `stylesheet link to ${C.up}site.css missing`);
  if (!all(doc, 'script').some((s) => s.attrs.src === `${C.up}site.js` && 'defer' in s.attrs)) fail(name, `<script src="${C.up}site.js" defer> missing`);

  const ids = new Map();
  for (const el of elements(doc)) if ('id' in el.attrs) ids.set(el.attrs.id, (ids.get(el.attrs.id) || 0) + 1);
  for (const [id, c] of ids) if (c > 1) fail(name, `id "${id}" used ${c} times`);
  page.ids = ids;

  const header = one(doc, 'header.site-header');
  if (!header) fail(name, 'header.site-header missing');
  else {
    if (!one(header, 'a.site-name[href=index.html]')) fail(name, 'header a.site-name[href=index.html] missing');
    const picker = one(header, 'div.level-picker[role=group][aria-label]');
    if (!picker) fail(name, 'div.level-picker[role=group][aria-label] missing');
    const btns = all(picker, 'button.level-btn[type=button]');
    if (btns.map((b) => b.attrs['data-level']).join() !== LEVELS.join()) fail(name, `level buttons are [${btns.map((b) => b.attrs['data-level'])}], want A1..C2`);
  }

  let emptyAlt = 0;
  for (const el of elements(doc)) {
    const toggle = cls(el).includes('level-btn') || ['english-toggle', 'done', 'field'].includes(el.attrs['data-action']);
    if (toggle && !['true', 'false'].includes(el.attrs['aria-pressed'])) fail(name, `toggle <${el.tag} ${el.attrs['data-level'] || el.attrs['data-field'] || el.attrs.id || ''}> lacks aria-pressed`);
    // In the static HTML only the other levels and the reveal buttons start hidden; anything else would hide content.
    if ('hidden' in el.attrs && !matches(el, 'div.conv') && !matches(el, 'button.reveal')) fail(name, `unexpected hidden <${el.tag}> ${norm(el.attrs.class || el.attrs.id || '')}`);
    if (el.tag === 'p' && el.attrs.id !== 'speech-status' && !visible({ tag: 'div', attrs: {}, kids: el.kids }) && !one(el, 'img')) fail(name, `empty paragraph <p class="${el.attrs.class || ''}">`);
    if (el.tag === 'img') {
      const src = el.attrs.src || '(no src)';
      if (!('alt' in el.attrs)) fail(name, `img without alt: ${src}`);
      else if (!norm(el.attrs.alt)) emptyAlt++;
      for (let p = el.parent; p; p = p.parent) if (p.tag === 'details') {
        if (el.attrs.loading !== 'lazy') fail(name, `img inside details without loading="lazy": ${src}`);
        break;
      }
      const key = path.relative(REPO, meant(C, src)).replace(/\\/g, '/');
      for (const ref of imageRefs(el)) {
        const old = C.goneImages.get(meant(C, ref));
        if (old) fail(name, `replaced or hidden photo still shown: ${old}`);
      }
      // resized copies that exist only for a replaced or hidden photo must be gone too
      for (const old of C.goneImages.values()) {
        const stale = (C.manifest[old] || []).filter((v) => !(C.manifest[key] || []).some((x) => x.src === v.src));
        if (stale.some((v) => srcsetUrls(el.attrs.srcset || '').includes(C.up + v.src))) fail(name, `copy of a replaced or hidden photo still shown: ${old}`);
      }
      if (C.replaced.has(meant(C, src)) && !all(doc, 'a').some((a) => meant(C, a.attrs.href || '') === path.join(HOME, 'img', C.cc, 'ATTRIBUTION.md'))) {
        warn(`${C.cc}: a page with a replacement photo has no link to next/img/${C.cc}/ATTRIBUTION.md, where it is credited`);
      }
      if (src !== '(no src)' && C.manifest[key]) {
        const set = srcsetUrls(el.attrs.srcset || '');
        for (const v of C.manifest[key]) if (!set.includes(C.up + v.src)) fail(name, `srcset of ${src} lacks manifest entry ${C.up + v.src}`);
      }
    }
    for (const [a, v] of Object.entries(el.attrs)) if (a !== 'd' && a !== 'points') badToken(C, name, v, `attribute ${a} of <${el.tag}>`);
  }
  for (const el of all(doc, '[lang=de]')) {
    const m = ENGLISH_UNIT.exec(visible(el));
    if (m) fail(name, `English "${m[0]}" in German text: "${visible(el).slice(0, 60)}"`);
    const p = /\d+\.\d+\s*%/.exec(visible(el));
    if (p) fail(name, `decimal point in German percentage "${p[0]}": "${visible(el).slice(0, 60)}"`);
  }
  for (const h of all(doc, 'h3')) for (const s of children(h, 'span[lang=de]')) {
    if (visible(s).includes(' · ')) fail(name, `both languages inside the German heading: "${visible(s).slice(0, 60)}"`);
  }
  // "Quelle · Source: name — <scope>": the scope is the second German span
  for (const p of all(doc, 'p.source')) {
    const [label, scope] = children(p, 'span[lang=de]');
    if (!label || visible(label) !== 'Quelle') continue;
    if (!scope || !Object.values(SCOPES).some(([de]) => de === visible(scope))) fail(name, `source scope without German wording: "${scope ? visible(scope).slice(0, 60) : ''}"`);
  }
  if (emptyAlt) warn(`${C.cc}: img with empty alt="" (fine only if decorative)`);
  const body = one(doc, 'body');
  badToken(C, name, visible(body), 'text');
  for (const el of elements(doc)) for (const k of el.kids) {
    if (k.text !== undefined && /^\s*null\s*$/.test(k.text) && el.tag !== 'script') fail(name, `text "null" in <${el.tag}>`);
  }
  const bodyText = visible(body);
  if (C.cc === 'fr' && bodyText.includes('Bundeswert')) fail(name, '"Bundeswert" on a French page: give the source the scope "france" or "city"');
  if (C.cc === 'fr' && /Kaltmiete/i.test(bodyText)) fail(name, '"Kaltmiete" on a French page: French rents are not German cold rents');
  for (const s of C.gone) if (bodyText.includes(s)) fail(name, `text replaced by a correction or an own dialogue is still there: "${s.slice(0, 70)}"`);
  checkRefs(C, page);
}
// A place page shows each photo (by content) once. One exception: the cropped head photo is shown
// again, large, in its own topic (`own`: the street view, or the state's head sight).
function checkRepeats(C, { name, doc }, own) {
  const head = one(doc, 'img.place-photo');
  const again = one(own, 'img');
  const shown = new Map(); // content -> the img that showed it
  for (const img of all(doc, 'img')) {
    const id = contentOf(meant(C, img.attrs.src || ''));
    const first = shown.get(id);
    if (!first) shown.set(id, img);
    else if (!(first === head && img === again)) fail(name, `same photo twice on the page: ${img.attrs.src}${first.attrs.src === img.attrs.src ? '' : ` has the bytes of ${first.attrs.src}`}`);
  }
}
function badToken(C, name, value, what) {
  for (const [re, label] of [[/\bundefined\b/, 'undefined'], [/\bNaN\b/, 'NaN'], [/\[object\b/, '[object']]) {
    const m = re.exec(value);
    if (!m) continue;
    const around = value.slice(Math.max(0, m.index - 25), m.index + 25);
    if (!C.dataText.includes(around)) fail(name, `"${label}" in ${what}: …${around}…`);
  }
}

function checkRefs(C, { name, doc, ids }) {
  for (const el of elements(doc)) {
    const refs = [];
    for (const a of ['href', 'xlink:href', 'src', 'poster', 'data', 'action']) {
      if (a in el.attrs && !(a === 'data' && el.tag !== 'object')) refs.push([a, el.attrs[a]]);
    }
    if ('srcset' in el.attrs) for (const u of srcsetUrls(el.attrs.srcset)) refs.push(['srcset', u]);
    const styles = [el.attrs.style || '', el.tag === 'style' ? el.kids.map((k) => k.text || '').join('') : ''].join(' ');
    if (styles.includes('url(') || styles.includes('@import')) checkCssRefs(name, styles, C.dir);
    for (const [a, ref] of refs) {
      const isLink = el.tag === 'a' || el.tag === 'area';
      if (isRemote(ref)) { if (!isLink) fail(name, `remote subresource on <${el.tag}>: ${ref}`); continue; }
      if (/^(mailto|tel|data):/i.test(ref)) continue;
      if (/^[a-z][a-z0-9+.-]+:/i.test(ref) || ref.startsWith('/') || ref.includes('\\')) { fail(name, `not a relative ${a}: ${ref}`); continue; }
      if (!ref) { fail(name, `empty ${a} on <${el.tag}>`); continue; }
      const hash = ref.includes('#') ? ref.slice(ref.indexOf('#') + 1) : null;
      if (ref.startsWith('#')) { if (!ids.has(hash)) fail(name, `${a}="${ref}" has no matching id`); continue; }
      const file = locate(ref, C.dir);
      if (isLink && file === path.join(REPO, 'index.html')) {
        if (C.config && C.config.noOldSite) fail(name, `link to today's site, which does not have this country: ${ref}`);
        let p = el.parent;
        while (p && !matches(p, 'footer.site-footer')) p = p.parent;
        if (!p) fail(name, `link to today's site outside the footer: ${ref}`);
        if (hash !== `country=${C.cc}`) fail(name, `link to today's site should be #country=${C.cc}: ${ref}`);
      }
      if (!exists(file) && !(C.noPhotos && isLink && file === path.join(NEXT, 'img', C.cc, 'ATTRIBUTION.md'))) {
        const other = isLink && C.foreign.has(ref.split('#')[0]);
        if (other && !strict) warn(`${C.cc}: link target not built yet: ${ref}`);
        else fail(name, `${a} target does not exist: ${ref}`);
      }
    }
  }
}
function checkCssRefs(where, css, fromDir) {
  const code = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const re = /url\(\s*(['"]?)(.*?)\1\s*\)|@import\s+(['"])(.*?)\3/g;
  let m;
  while ((m = re.exec(code))) {
    const ref = m[2] ?? m[4];
    if (isRemote(ref)) fail(where, `remote subresource in CSS: ${ref}`);
    else if (ref && !/^(data:|#)/.test(ref) && !exists(locate(ref, fromDir))) fail(where, `CSS url target does not exist: ${ref}`);
  }
}

function inOrder(name, doc, sels) {
  const order = elements(doc);
  let last = -1, lastSel = '';
  for (const s of sels) {
    const found = all(doc, s);
    if (found.length !== 1) { fail(name, `expected exactly one ${s}, found ${found.length}`); continue; }
    const i = order.indexOf(found[0]);
    if (i < last) fail(name, `section order: ${s} comes before ${lastSel}`);
    last = i; lastSel = s;
  }
}
// the file a page's reference means, as if the folder under test were <repo>/next
const meant = (C, ref) => path.resolve(HOME, C.dir, unescape(String(ref).split('#')[0].split('?')[0]));
const unescape = (s) => { try { return decodeURIComponent(s); } catch (e) { return s; } };
const imageRefs = (el) => (el.attrs.src ? [el.attrs.src] : []).concat(srcsetUrls(el.attrs.srcset || ''));
// what a photo is: the bytes of its file, so a copy under another name is the same photo
const contents = new Map();
function contentOf(file) {
  if (!contents.has(file)) {
    let id = file; // a missing file is only itself (checkRefs reports it)
    try { id = crypto.createHash('sha1').update(fs.readFileSync(file)).digest('hex'); } catch (e) { /* keep the path */ }
    contents.set(file, id);
  }
  return contents.get(file);
}
// a null photo means no <img> at all; otherwise the data's file must be in src or srcset.
// A place page shows each photo (by content) once: here unless an earlier element of the page already shows it.
// `again`: this is the head photo's own topic, which must show it even so.
function hasImg(C, where, el, img, again) {
  const imgs = all(el, 'img').concat(all(el, 'source'));
  if (!img) {
    if (imgs.length) fail(where, `shows a photo (${imgs[0].attrs.src}) although the data has none`);
    return;
  }
  const want = path.resolve(REPO, img);
  let root = el;
  while (root.parent) root = root.parent;
  if (!again && attr(one(root, 'body'), 'data-page') === 'place') {
    const order = elements(root);
    const id = contentOf(want);
    if (order.slice(0, order.indexOf(el)).some((x) => x.tag === 'img' && contentOf(meant(C, x.attrs.src || '')) === id)) {
      if (imgs.some((x) => x.attrs.src && contentOf(meant(C, x.attrs.src)) === id)) fail(where, `photo shown a second time: ${img}`);
      return;
    }
  }
  if (!imgs.some((x) => imageRefs(x).some((r) => meant(C, r) === want))) fail(where, `image not in src/srcset: ${img}`);
}
function hasLink(where, el, url) {
  if (url && !all(el, 'a').some((a) => a.attrs.href === url)) fail(where, `source link missing: ${url.slice(0, 100)}`);
}
function vocabList(where, items, vocab, extra) {
  if (items.length !== vocab.length) fail(where, `vocab has ${items.length} items, data has ${vocab.length}`);
  vocab.forEach((v, i) => {
    const d = one(items[i], 'span.de'), e = one(items[i], 'span.en');
    if (!d || !e || visible(d) !== norm(v.de) || visible(e) !== norm(v.en)) fail(where, `vocab pair ${i + 1} missing or out of order: ${v.de} = ${v.en}`);
  });
  for (const li of items) {
    if (!one(li, 'span.de[lang=de]')) fail(where, 'vocab item without span.de[lang=de]');
    if (extra) extra(li);
    else if ('hidden' in li.attrs) fail(where, 'topic vocab item is hidden');
  }
}

// config.sourced: a factual text shows the pages it rests on, in the data's order
function checkTextSources(C, where, el, list) {
  if (!C.config.sourced) return;
  const wanted = array(list).map(object);
  const https = (s) => /^https:\/\/\S+$/.test(s.url || '');
  if (!wanted.length || !wanted.every(https)) return fail(where, `no source, or one without an https address, in the data: [${wanted.filter((s) => !https(s)).map((s) => s.url).join(' ').slice(0, 120)}]`);
  // a region's head also holds its note with that note's own line
  const lines = all(el, 'p.text-source').filter((p) => p.parent === el || !matches(p.parent, 'div.state-note'));
  if (lines.length !== 1) return fail(where, `${lines.length} source lines (p.text-source), want 1`);
  const links = all(lines[0], 'a').map((a) => a.attrs.href);
  if (links.join(' ') !== wanted.map((s) => s.url).join(' ')) fail(where, `source links are [${links.join(' ').slice(0, 120)}], data gives [${wanted.map((s) => s.url).join(' ').slice(0, 120)}]`);
  for (const s of wanted) {
    if (!norm(s.name)) fail(where, `source without a name: ${s.url}`);
    has(where, lines[0], s.name);
    if (s.year) has(where, lines[0], `(${s.year})`);
  }
}

/* ---------- conversation ---------- */
function checkConversations(C, n, doc, place) {
  const sec = one(doc, 'section#conversation');
  if (!sec) return fail(n, 'section#conversation missing');
  if (!one(one(sec, 'div.conv-tools'), 'button#english-toggle[data-action=english-toggle][aria-pressed=false]')) fail(n, 'div.conv-tools english toggle (aria-pressed=false) missing');
  if (!one(sec, 'p#speech-status[role=status]')) fail(n, 'p#speech-status[role=status] missing');
  const convs = all(doc, 'div.conv');
  if (convs.map((c) => c.attrs['data-level']).join() !== LEVELS.join()) fail(n, `div.conv levels are [${convs.map((c) => c.attrs['data-level'])}]`);
  const source = place.conversations || { A1: place.conversation };
  for (const lv of LEVELS) {
    const w = `${n} conv ${lv}`;
    const box = one(sec, `div.conv[data-level=${lv}]`);
    if (!box) { fail(w, 'block missing'); continue; }
    if (lv === 'A1' && 'hidden' in box.attrs) fail(w, 'A1 must not be hidden');
    if (lv !== 'A1' && !('hidden' in box.attrs)) fail(w, 'must have hidden');
    const c = source[lv] || source.A1;
    eq(`${w} title`, one(box, 'h2.conv-title[lang=de]'), c.title);
    eq(`${w} titleEn`, one(box, 'p.conv-title-en'), c.titleEn);
    for (const a of ['play-all', 'stop']) if (!one(box, `button[data-action=${a}]`)) fail(w, `button ${a} missing`);
    const lines = children(one(box, 'ol.dialogue'), 'li.line');
    if (lines.length !== c.lines.length) fail(w, `${lines.length} lines, data has ${c.lines.length}`);
    c.lines.forEach((l, i) => {
      const li = lines[i], lw = `${w} line ${i + 1}`;
      if (!li) return fail(lw, `missing: ${l.de}`);
      const who = visible(one(li, 'span.speaker'));
      if (!Object.prototype.hasOwnProperty.call(C.speakerEn, l.who)) fail(lw, `speaker "${l.who}" has no English gloss`);
      else {
        const gloss = C.speakerEn[l.who];
        const want = gloss === l.who ? norm(l.who) : `${norm(l.who)} · ${gloss}`;
        if (who !== want) fail(lw, `speaker should read "${want}", page says "${who}"`);
      }
      eq(`${lw} de`, one(li, 'p.de[lang=de]'), l.de);
      eq(`${lw} en`, one(li, 'p.en'), l.en);
      if (!one(li, 'button[data-action=play-line]')) fail(lw, 'play-line button missing');
      if (!one(li, 'button.reveal[data-action=reveal][hidden]')) fail(lw, 'hidden reveal button missing');
    });
    if (!one(box, 'h3.vocab-title')) fail(w, 'h3.vocab-title missing');
    vocabList(w, children(one(box, 'ul.vocab'), 'li.vocab-item'), c.vocab || [], (li) => {
      if (!one(li, 'button[data-action=play-word]')) fail(w, 'play-word button missing');
      if (!one(li, 'button.reveal[data-action=reveal][hidden]')) fail(w, 'vocab hidden reveal button missing');
    });
  }
}

/* ---------- topics ---------- */
function speakIn(where, el, lang, str) {
  if (!str) return;
  if (!all(el, `p.speak-text[lang=${lang}]`).some((p) => visible(p) === norm(str))) fail(where, `missing p.speak-text[lang=${lang}]: "${norm(str).slice(0, 80)}"`);
}
// A bar row: label (German, then English), exact figure, width to match.
function chartRow(where, rows, used, de, en, value, shown, max) {
  const hit = rows.find((r) => !used.has(r) && headingIs(one(r, 'span.bar-label'), de) && visible(one(r, 'span.bar-value')) === norm(shown));
  if (!hit) return fail(where, `chart row missing or wrong number: ${de} = ${shown}`);
  used.add(hit);
  if (en && en !== de && !visible(one(hit, 'span.bar-label')).slice(norm(de).length).includes(norm(en))) fail(where, `chart row "${de}" lacks English "${en}"`);
  const fill = one(one(hit, 'div.bar'), 'span[style]');
  // nothing is painted for 0: no fill at all, or width 0% written as site.css's min-width rule expects it
  if (value === 0) {
    if (fill && !/^width:0%(;|$)/.test(fill.attrs.style)) fail(where, `chart row "${de}" paints a bar for 0 (${fill.attrs.style})`);
    return;
  }
  const m = fill && /width\s*:\s*([\d.]+)%/.exec(fill.attrs.style);
  if (!m) return fail(where, `chart row "${de}" has no bar width`);
  const pct = (100 * value) / max;
  // today's site rounds and draws at least 2 %
  if (Math.abs(+m[1] - pct) > 1 && Math.abs(+m[1] - Math.max(2, Math.round(pct))) > 1) fail(where, `chart row "${de}" width ${m[1]}% does not match value ${value} of max ${max}`);
}
// German figures: a dot between thousands, a comma before decimals
function german(v) {
  let [int, dec] = String(v).split('.');
  const groups = [];
  for (; int.length > 3; int = int.slice(0, -3)) groups.unshift(int.slice(-3));
  return [int, ...groups].join('.') + (dec ? `,${dec}` : '');
}
// charts: [[ [de, en, value], ... ], unit]; the topic must hold exactly these rows, so no figure is invented
function charts(where, topic, list) {
  const rows = all(topic, 'div.bar-row');
  const used = new Set();
  let n = 0;
  for (const [items, unit] of list) {
    const max = Math.max(...items.map((r) => r[2]), 0) || 1;
    for (const [de, en, v] of items) { n++; chartRow(where, rows, used, de, en, v, `${german(v)}${unit}`, max); }
  }
  if (rows.length !== n) fail(where, `${rows.length} chart rows, data gives ${n}`);
}
function sources(where, topic, list) {
  const ps = all(topic, 'p.source');
  for (const src of list) {
    if (!src) continue;
    const name = src.name || '';
    const p = ps.find((x) => visible(x).includes(norm(name)) && (!src.url || all(x, 'a').some((a) => a.attrs.href === src.url)) &&
      (!src.noteDe || visible(x).includes(norm(src.noteDe))) && (!src.noteEn || visible(x).includes(norm(src.noteEn))));
    if (src.scope && !SCOPES[src.scope]) { fail(where, `source "${name.slice(0, 60)}": unknown scope "${src.scope}" has no German wording`); continue; }
    const scope = SCOPES[src.scope || 'national'];
    if (!p) { fail(where, `p.source "${name.slice(0, 60)}" with its link and notes "${String(src.noteEn || '').slice(0, 40)}" missing`); continue; }
    scope.forEach((t) => has(`${where} source scope`, p, t));
    has(`${where} source year`, p, src.year ? `(${src.year})` : '');
  }
}
const textOr = (v, d) => (v === undefined || v === null || v === '' ? d : v);

function checkItems(C, n, doc, place, again) {
  for (const t of ['sights', 'food']) {
    const sec = one(doc, `details#topic-${t}`);
    const list = place[t] || [];
    const items = all(sec, 'article.item');
    if (items.length !== list.length) fail(`${n} #topic-${t}`, `${items.length} items, data has ${list.length}`);
    list.forEach((it, i) => {
      const w = `${n} #topic-${t} ${it.name}`;
      const a = items[i];
      if (!a || !headingIs(one(a, 'h3'), it.name)) return fail(w, `article.item ${i + 1} with this h3 missing`);
      has(w, a, it.en);
      speakIn(w, a, 'de', it.noteDe);
      speakIn(w, a, 'en', it.note);
      checkTextSources(C, w, a, it.sources);
      hasImg(C, w, a, it.img, it === again);
    });
  }
}
function checkDetails(n, doc, want) {
  const details = all(doc, 'details');
  const ids = details.map((d) => d.attrs.id);
  if (ids.join() !== want.map((t) => 'topic-' + t).join()) fail(n, `details ids/order are [${ids}], want ${want}`);
  for (const d of details) {
    if ('open' in d.attrs) fail(n, `details ${d.attrs.id} is open`);
    if (!cls(d).includes('topic')) fail(n, `details ${d.attrs.id} lacks class topic`);
    const s = children(d, 'summary')[0];
    if (!s || !visible(one(s, 'span[lang=de]')) || !visible(one(s, 'span.en-label'))) fail(n, `${d.attrs.id}: summary needs span[lang=de] + span.en-label`);
    if (!d.parent || !matches(d.parent, 'section.topics')) fail(n, `${d.attrs.id} is not a child of section.topics`);
  }
  for (const sp of all(doc, 'div.speakable')) {
    const t = one(sp, 'p.speak-text');
    if (!t || !['de', 'en'].includes(t.attrs.lang)) fail(n, 'div.speakable without p.speak-text[lang=de|en]');
    if (!one(sp, 'button[data-action=play-text]')) fail(n, `div.speakable without play button: ${visible(t).slice(0, 50)}`);
  }
}

// Every mode of js/app.js renderCityLife, decided from the data alone.
function checkCityTopics(C, n, doc, city, life, famous) {
  const T = (t) => one(doc, `details#topic-${t}`);
  const W = (t) => `${n} #topic-${t}`;
  const speak = (t, lang, str) => speakIn(W(t), T(t), lang, str);
  const both = (t, de, en) => { speak(t, 'de', de); speak(t, 'en', en); };
  const strs = (t, ...list) => list.forEach((s) => has(W(t), T(t), s));
  const tvocab = (t, vocab) => vocabList(W(t), all(T(t), 'ul.topic-vocab').flatMap((u) => children(u, 'li.vocab-item')), vocab || []);

  // config.sourced: no figure may fall back to the wording written for German states
  const needs = (t, o, keys) => {
    if (C.config.sourced) for (const k of keys) if (o[k] === undefined || o[k] === null || o[k] === '') fail(W(t), `"${k}" is missing`);
  };
  const po = life.politics || {}, pp = life.people || {}, ho = life.housing || {};
  needs('politics', po, ['electionLabelDe', 'electionLabelEn', 'electionSrcName', 'electionSrcUrl', 'chartNoteDe', 'chartNoteEn',
    'srcNoteDe', 'srcNoteEn', 'electionScope']);
  if (C.config.sourced && !array(po.results).length) fail(W('politics'), '"results" is missing');
  if (pp.localPct != null) needs('people', pp, ['localLabelDe', 'localLabelEn', 'foreignLabelDe', 'foreignLabelEn']);
  if (ho.rentColdPerSqm != null) needs('housing', ho, ['rentLabelDe', 'rentLabelEn']);
  if (ho.buyAptPerSqm || ho.buyPerSqm) needs('housing', ho, ['buyLabelDe', 'buyLabelEn']);

  const sv = city.streetView || {};
  strs('street', sv.title, sv.titleEn);
  both('street', sv.briefingDe, sv.briefing);
  checkTextSources(C, W('street'), T('street'), sv.sources);
  hasImg(C, W('street'), T('street'), sv.img, true);

  const c = life.culture || {};
  both('culture', c.leadDe, c.leadEn);
  both('culture', c.mainstreamDe, c.mainstreamEn);
  both('culture', c.subDe, c.subEn);
  checkTextSources(C, W('culture'), T('culture'), c.sources);
  hasImg(C, W('culture'), T('culture'), c.img);
  tvocab('culture', c.vocab);

  /* politics */
  const p = life.politics || {};
  both('politics', p.rulesDe, p.rulesEn);
  both('politics', p.leaningDe, p.leaningEn);
  checkTextSources(C, W('politics'), T('politics'), p.sources);
  strs('politics', p.electionLabelDe, p.electionLabelEn);
  hasImg(C, W('politics'), T('politics'), p.img);
  if (p.mode === 'diagram' && p.structure && p.structure.length) {
    strs('politics', 'Sachliche Verwaltungsstruktur — keine erfundenen Wahlergebnisse.', 'Factual administrative structure — no invented election results.');
    for (const s of p.structure) strs('politics', s.de, s.en);
    charts(W('politics'), T('politics'), []);
    sources(W('politics'), T('politics'), [{ name: p.srcName || p.electionSrcName, year: p.electionYear, url: p.srcUrl || p.electionSrcUrl, scope: 'overview',
      noteDe: 'Lernmodul-Übersicht, keine Stimmenanteile.', noteEn: 'Learning-module overview, not vote shares.' }]);
  } else {
    strs('politics', textOr(p.chartNoteDe, 'Landeswahl (nicht Kommunalwahl) — Stimmenanteile der stärksten Parteien.'),
      textOr(p.chartNoteEn, 'State election (not municipal) — vote shares of the strongest parties.'));
    charts(W('politics'), T('politics'), [[(p.results || []).map((r) => [r.de, r.en, r.pct]), ' %']]);
    sources(W('politics'), T('politics'), [{ name: p.electionSrcName, year: p.electionYear, url: p.electionSrcUrl, scope: p.electionScope || 'state',
      noteDe: textOr(p.srcNoteDe, 'Stand laut Liste der letzten Landtagswahlergebnisse (Wikipedia, amtliche Ergebnisse).'),
      noteEn: textOr(p.srcNoteEn, 'Per the list of latest state election results (Wikipedia, official results).') }]);
  }
  tvocab('politics', p.vocab);

  /* people */
  const pe = life.people || {};
  strs('people', textOr(pe.titleDe, 'Bevölkerung (Staatsangehörigkeit)'), textOr(pe.titleEn, 'Population by nationality'));
  both('people', pe.leadDe, pe.leadEn);
  checkTextSources(C, W('people'), T('people'), pe.sources);
  hasImg(C, W('people'), T('people'), pe.img);
  const groups = pe.groups || [];
  const groupRows = [groups.map((g) => [g.de, g.en, g.pct]), ' %'];
  if (pe.mode === 'unavailable') {
    strs('people', textOr(pe.noteDe, 'Keine belegte Prozentverteilung hinterlegt.'), textOr(pe.noteEn, 'No sourced percentage breakdown stored.'));
    charts(W('people'), T('people'), []);
  } else if (pe.mode === 'ethnicity' || pe.mode === 'race_ethnicity') {
    if (groups.length) {
      charts(W('people'), T('people'), [groupRows]);
      sources(W('people'), T('people'), [{ name: pe.srcName, year: pe.year, url: pe.srcUrl, scope: pe.scope, noteDe: pe.groupsNoteDe, noteEn: pe.groupsNoteEn }]);
    } else {
      charts(W('people'), T('people'), []);
      strs('people', textOr(pe.groupsNoteDe, 'Keine belegte Prozentverteilung hinterlegt.'), textOr(pe.groupsNoteEn, 'No sourced percentage breakdown stored.'));
    }
  } else {
    const es = pe.spanishPct != null, it = pe.italianPct != null;
    const local = [pe.germanPct, pe.spanishPct, pe.italianPct, pe.localPct].find((v) => v != null);
    const nationals = [[textOr(pe.localLabelDe, es ? 'Spanier' : it ? 'Italiener' : 'Deutsche'),
      textOr(pe.localLabelEn, es ? 'Spanish nationals' : it ? 'Italian nationals' : 'German nationals'), local],
    [textOr(pe.foreignLabelDe, 'Ausländer'), textOr(pe.foreignLabelEn, 'Foreign nationals'), pe.foreignPct]];
    charts(W('people'), T('people'), groups.length ? [[nationals, ' %'], groupRows] : [[nationals, ' %']]);
    sources(W('people'), T('people'), [{ name: pe.srcName, year: pe.year, url: pe.srcUrl, scope: pe.scope,
      noteDe: 'Kategorien wie in der amtlichen Statistik (keine „Rassen“-Gruppen).', noteEn: 'Categories as in official statistics (not “racial” groups).' }]);
    strs('people', pe.groupsNoteDe, pe.groupsNoteEn, groups.length ? pe.groupsSrc : '');
  }
  tvocab('people', pe.vocab);

  checkHousing(C, W('housing'), T('housing'), life.housing || {}, strs, both);
  tvocab('housing', (life.housing || {}).vocab);
  checkTextSources(C, W('housing'), T('housing'), (life.housing || {}).sources);

  const e = life.education || {};
  both('education', e.leadDe, e.leadEn);
  both('education', e.noteDe, e.noteEn);
  checkTextSources(C, W('education'), T('education'), e.sources);
  hasImg(C, W('education'), T('education'), e.img);
  const steps = children(one(T('education'), 'ol.edu-path'), 'li');
  if (steps.length !== (e.path || []).length) fail(W('education'), `ol.edu-path has ${steps.length} steps, data has ${(e.path || []).length}`);
  (e.path || []).forEach((s, i) => { has(`${W('education')} step ${i + 1}`, steps[i], s.de); has(`${W('education')} step ${i + 1}`, steps[i], s.en); });
  (e.unis || []).forEach((u) => strs('education', u.de, u.en));
  tvocab('education', e.vocab);

  if (famous) checkFamous(C, n, T('famous'), famous, strs, speak, tvocab);
}

// "Miete (<unit, German form>)" in German; where the data's unit differs, the English label keeps it
function unitHeading(where, sec, de, en, unit) {
  const [first, second] = String(unit).split(' · ');
  const german = first.replace(/\/mo\b/, '/Monat');
  const head = `${de} (${german})`;
  const english = german === unit ? en : `${en} (${second || first})`;
  if (!all(sec, 'h3').some((h) => visible(one(h, 'span[lang=de]')) === norm(head) && visible(one(h, 'span.en-label')) === norm(`· ${english}`))) {
    fail(where, `heading "${head} · ${english}" missing`);
  }
}
function checkHousing(C, w, sec, h, strs, both) {
  both('housing', h.leadDe, h.leadEn);
  hasImg(C, w, sec, h.img);
  const buyApt = h.buyAptPerSqm || h.buyPerSqm;
  const rentUnit = h.chartUnit != null ? h.chartUnit : ' €';
  const buyUnit = h.buyChartUnit != null ? h.buyChartUnit : ' €';
  const note = (de, en) => strs('housing', de, en);
  // today's site labels a buyPerSqm figure "existing apartment"; a label from the data is as good
  const aptLabel = () => {
    if (h.buyLabelDe && all(sec, 'div.bar-row').some((r) => headingIs(one(r, 'span.bar-label'), h.buyLabelDe))) return [h.buyLabelDe, h.buyLabelEn];
    return ['Eigentumswohnung Bestand', 'Existing apartment'];
  };
  if (h.rentMonthlyGbp != null) { // uk: pounds a month and average sale prices, never per m²
    unitHeading(w, sec, 'Miete', 'Rent', h.rentUnit);
    const buy = [[h.buyLabelDe, h.buyLabelEn, buyApt]];
    if (h.buyHousePerSqm) buy.push([h.buyHouseLabelDe, h.buyHouseLabelEn, h.buyHousePerSqm]);
    charts(w, sec, [[[[h.rentLabelDe, h.rentLabelEn, h.rentMonthlyGbp]], ' £'], [buy, ' £']]);
    sources(w, sec, [h.rentSrc, h.buySrc]);
    note('Kaufpreise (Durchschnitt in £)', 'Purchase prices (average, £)');
    if (all(sec, 'h3').concat(all(sec, 'span.bar-value')).some((el) => /m²/.test(visible(el)))) fail(w, 'a UK figure is shown per m²');
  } else if ((h.mode === 'note' || h.rentColdPerSqm == null) && !buyApt) {
    note(textOr(h.unavailableDe, 'Keine belegte Zahl aus unseren Quellen vorhanden.'), textOr(h.unavailableEn, 'No sourced figure is available in our sources here.'));
    charts(w, sec, []);
  } else if (h.rentColdPerSqm == null) {
    note(textOr(h.unavailableDe, 'Keine belegte Mietzahl aus unseren Quellen vorhanden.'), textOr(h.unavailableEn, 'No sourced rent figure is available in our sources here.'));
    unitHeading(w, sec, 'Kaufpreise', 'Purchase prices', textOr(h.buyUnit, '€/m²'));
    charts(w, sec, [[[[textOr(h.buyLabelDe, 'Kaufpreis Angebot'), textOr(h.buyLabelEn, 'Asking purchase price'), buyApt]], buyUnit]]);
    sources(w, sec, [h.buySrc]);
  } else {
    unitHeading(w, sec, 'Miete', 'Rent', textOr(h.rentUnit, '€/m²'));
    const rent = [[[textOr(h.rentLabelDe, 'Angebotsmiete'), textOr(h.rentLabelEn, 'Asking rent'), h.rentColdPerSqm]], rentUnit];
    if (buyApt) {
      const buy = [[...aptLabel(), buyApt]];
      if (h.buyHousePerSqm) buy.push(['Einfamilienhaus Bestand', 'Existing house', h.buyHousePerSqm]);
      unitHeading(w, sec, 'Kaufpreise', 'Purchase prices', textOr(h.buyUnit, '€/m²'));
      charts(w, sec, [rent, [buy, buyUnit]]);
      sources(w, sec, [h.rentSrc, h.buySrc]);
      if (!h.buyHousePerSqm && !h.noHouseNote) note('Ein Haus-Kaufpreis €/m² ist in dieser Quelle für die Stadt nicht ausgewiesen.', 'A house purchase price €/m² is not given for this city in this source.');
      if (h.noHouseNote && /Ein Haus-Kaufpreis|A house purchase price/.test(visible(sec))) fail(w, 'the data says noHouseNote, but the house-price sentence is shown');
    } else if (C.cc === 'de' && !h.skipNationalCompare) {
      charts(w, sec, [rent,
        [[['Stadt Angebotsmiete', 'City asking rent', h.rentColdPerSqm], ['Deutschland Angebotsmiete', 'Germany asking rent', h.nationalRentPerSqm || 0]], ' €'],
        [[['DE Wohnung Bestand', 'DE existing apartment', h.nationalBuyApt || 0], ['DE Haus Bestand', 'DE existing house', h.nationalBuyHouse || 0]], ' €']]);
      sources(w, sec, [h.rentSrc, h.nationalRentSrc, h.buySrc]);
      note('Für diese Stadt liegt hier kein verlässlicher Stadtwert für Kaufpreise vor. Die Grafik zeigt deshalb bundesweite Angebotspreise (nicht den Stadtwert).',
        'No reliable city purchase-price figure is available here. The chart therefore shows Germany-wide asking prices (not a city value).');
    } else {
      charts(w, sec, [rent]);
      sources(w, sec, [h.rentSrc]);
      // today's German sentence has a typo ("Stadtkzahl"), so only its start is fixed
      note('Kaufpreise für diese Stadt sind hier nicht als belegte', 'Purchase prices for this city are not shown as a sourced city figure here.');
    }
  }
}

// what each "link" of a famous person must read as, German and English
const PERSON_LINKS = new Map([
  ['born', 'geboren|born'], ['lived', 'gelebt|lived'], ['linked', 'mit Bezug zur Stadt|linked to the city'],
  ['travelled', 'bereiste die Stadt|travelled here'], ['exiled', 'hierher verbannt|exiled here'],
  ['founded', 'an der Gründung beteiligt|involved in its founding'], ['fought', 'hier gekämpft|fought here'],
  ['defended', 'verteidigte die Stadt|defended the city'], ['worked', 'hier gearbeitet|worked here'],
  ['studied', 'hier studiert|studied here'], ['ruled', 'hier regiert|ruled here'], ['honoured', 'hier geehrt|honoured here'],
]);
// periods must read from the newest to the oldest, both in the timeline and in its chart
function newestFirst(w, what, labels) {
  const years = labels.map((l) => /^(-?\d+)–/.exec(l)).filter(Boolean).map((m) => Number(m[1]));
  for (let i = 1; i < years.length; i++) {
    if (years[i] > years[i - 1]) return fail(w, `${what} are not newest first: ${years[i - 1]} comes before ${years[i]}`);
  }
}

// "years" against the biography, written apart from lib/birth.js. Unlabelled years on a "born" card start
// with a year the biography gives for a birth; "aktiv" never stands before the plain birth date's year.
function checkYears(where, person, meta) {
  const years = norm(person.years);
  const first = (years.match(/\d+/) || [])[0];
  if (!first || /^d/.test(years)) return;
  const bio = `${person.aboutDe || ''} ${person.aboutEn || ''}`;
  if (meta.startsWith(`aktiv: ${years} · active`)) {
    const date = new RegExp(`(\\*|\\b[Bb]orn) (am )?\\d{1,2}\\.? [A-Za-zä]+ ${first}(?!\\d)`);
    if (date.test(bio)) fail(where, `years "${years}" are labelled "aktiv", but the biography says born ${first}`);
  } else if (person.link === 'born') {
    const marks = [...bio.matchAll(/(?:\*|\b[Bb]orn\b|\bgeboren\b|\bgetauft\b|\bgeb\.)([^†;()]{0,60})|\(([^()]{0,40}?\d{3,4}\s*[–-])/g)]
      .flatMap((m) => (m[1] || m[2] || '').match(/\d+/g) || []).filter((y) => y.length > 2 || /[vn]\. Chr|\bAD\b|\bBC\b/.test(bio));
    if (marks.length && !marks.includes(first)) fail(where, `"geboren" with unlabelled years "${years}", but the biography gives ${marks.slice(0, 3).join(', ')} at the birth`);
  }
}
function checkFamous(C, n, t, F, strs, speak, tvocab) {
  const w = `${n} #topic-famous`;
  strs('famous', ...[F.cityDe, F.cityEn].filter(Boolean), String(F.startYear));
  speak('famous', 'de', F.leadDe); speak('famous', 'en', F.leadEn);
  tvocab('famous', F.vocab);
  const got = all(one(t, 'div.field-filter'), 'button[data-action=field]').map((b) => b.attrs['data-field']).join();
  const want = ['all'].concat(Object.keys(FIELDS).filter((k) => F.spans.some((sp) => sp.people.some((p) => p.field === k)))).join();
  if (got !== want) fail(w, `field filter buttons are [${got}], want [${want}]`);

  const range = (sp) => (sp.start === undefined ? sp.labelDe : `${sp.start}–${sp.end}`);
  const rows = all(t, 'div.bar-row');
  const used = new Set();
  const counts = F.fieldCounts || {};
  const max = Math.max(...Object.values(counts), 0) || 1;
  for (const [key, [de, en]] of Object.entries(FIELDS)) chartRow(w, rows, used, de, en, counts[key] || 0, String(counts[key] || 0), max);
  const occupied = F.spans.filter((sp) => sp.people.length);
  const spanMax = Math.max(...occupied.map((sp) => sp.people.length), 0) || 1;
  for (const sp of occupied) chartRow(w, rows, used, range(sp), '', sp.people.length, String(sp.people.length), spanMax);
  if (rows.length !== used.size) fail(w, `${rows.length} chart rows, data gives ${4 + occupied.length}`);

  const sections = all(t, 'section.span');
  const articles = all(t, 'article.person');
  const total = F.spans.reduce((s, sp) => s + sp.people.length, 0);
  if (articles.length !== total) fail(w, `${articles.length} article.person, data has ${total}`);
  for (const sp of occupied) {
    const sec = sections.find((s) => headingIs(children(s, 'h3')[0], range(sp)));
    if (!sec) { fail(w, `section.span with h3 ${range(sp)} missing`); continue; }
    has(`${w} ${range(sp)} note`, sec, sp.noteDe);
    has(`${w} ${range(sp)} note`, sec, sp.noteEn);
    for (const person of sp.people) {
      const pw = `${w} ${person.name} (${range(sp)})`;
      const a = all(sec, 'article.person').find((x) => all(x, 'h3').concat(all(x, 'h4')).some((h) => visible(h) === norm(person.name)));
      if (!a) { fail(pw, 'article.person not in this span'); continue; }
      if (!(a.attrs['data-fields'] || '').split(/\s+/).includes(person.field)) fail(pw, `data-fields lacks ${person.field}`);
      [person.years, ...(FIELDS[person.field] || [person.field])].forEach((s) => has(pw, a, s));
      const link = PERSON_LINKS.get(person.link);
      if (!link) fail(pw, `unknown link "${person.link}"`);
      else {
        const [de, en] = link.split('|');
        const meta = visible(one(a, 'p.meta')).replace(/ · /g, ' ');
        if (!meta.endsWith(` ${de} ${en}`)) fail(pw, `link "${person.link}" should read "${de} · ${en}", page says "${meta}"`);
      }
      checkYears(pw, person, visible(one(a, 'p.meta')));
      speakIn(pw, a, 'de', person.aboutDe);
      speakIn(pw, a, 'en', person.aboutEn);
      hasImg(C, pw, a, person.img);
      if (!one(a, 'img') && !one(a, '.placeholder')) fail(pw, 'no portrait and no placeholder');
      hasLink(pw, a, person.source);
      checkTextSources(C, pw, a, person.sources);
      if (C.config.sourced && person.source !== object(array(person.sources)[0]).url) fail(pw, '"source" is not the first of its "sources"');
    }
  }
  // Empty periods: today's site merges neighbours into one range; a list of the single periods shows the same figures.
  const heads = sections.map((s) => visible(children(s, 'h3')[0]));
  const text = visible(t);
  newestFirst(w, 'timeline periods', heads);
  newestFirst(w, 'chart periods', rows.map((r) => visible(one(r, 'span.bar-label'))));
  let run = [];
  const flush = () => {
    if (run.length && run.some((sp) => !heads.some((h) => h === range(sp) || h.startsWith(`${range(sp)} `)))) {
      const merged = `${Math.min(...run.map((s) => s.start))}–${Math.max(...run.map((s) => s.end))}`;
      if (!text.includes(merged)) fail(w, `empty period not shown: ${merged}`);
    }
    run = [];
  };
  for (const sp of F.spans) if (sp.people.length) flush(); else run.push(sp);
  flush();
}

// the page helpers lib/check-families.js works with
const FAMILY_HELPERS = { fail, all, one, visible, norm, speakIn, german, checkTextSources };

/* ---------- place pages ---------- */
const stateKey = (C, id) => (C.cc === 'de' ? '' : `${C.cc}/`) + `state-${id}`;
const cityKey = (C, slug) => (C.cc === 'de' ? '' : `${C.cc}/`) + slug;
const stateFile = (id) => `state-${id.toLowerCase()}.html`;

function checkDisputed(C, where, doc) {
  const text = visible(one(doc, 'body'));
  if (!/international umstritten/i.test(text)) fail(where, 'disputed-territory note (German "international umstritten") missing');
  if (!/internationally disputed/i.test(text)) fail(where, 'disputed-territory note (English "internationally disputed") missing');
}

function checkPlaceFrame(C, page, key, crumbs) {
  const { doc, name: n } = page;
  const body = one(doc, 'body');
  if (attr(body, 'data-page') !== 'place' || attr(body, 'data-place') !== key) fail(n, `body needs data-page="place" data-place="${key}"`);
  inOrder(n, doc, ['header.site-header', 'nav.breadcrumb', 'section.place-head', 'section#conversation', 'section.next-step', 'section.topics']);
  const items = children(one(one(doc, 'nav.breadcrumb[aria-label]'), 'ol'), 'li');
  if (items.length !== crumbs.length) fail(n, `breadcrumb has ${items.length} steps, want ${crumbs.length}`);
  crumbs.forEach(([href, de, en], i) => {
    const li = items[i];
    const got = attr(one(li, 'a'), 'href');
    if (got !== (href === null ? undefined : href)) fail(n, `breadcrumb step ${i + 1} links to ${got}, want ${href}`);
    has(`${n} breadcrumb step ${i + 1}`, li, de);
    has(`${n} breadcrumb step ${i + 1}`, li, en);
  });
}
function checkNext(C, page, href, de, en) {
  const next = one(page.doc, 'section.next-step');
  if (!one(next, 'button#done-btn[data-action=done][aria-pressed=false]')) fail(page.name, 'next-step done button (aria-pressed=false) missing');
  const a = all(next, 'a.next-link');
  if (a.length !== 1) return fail(page.name, `next-step needs one a.next-link, found ${a.length}`);
  if (a[0].attrs.href !== href) fail(page.name, `next link goes to ${a[0].attrs.href}, route says ${href}`);
  if (cls(a[0]).includes('old-version')) fail(page.name, 'next link still marked old-version');
  has(`${page.name} next link`, a[0], de);
  has(`${page.name} next link`, a[0], en);
}
function checkHead(C, page, place, img) {
  const n = page.name;
  const head = one(page.doc, 'section.place-head');
  if (!head) return;
  const h1 = one(head, 'h1');
  has(`${n} h1`, h1, place.name);
  has(`${n} h1`, h1, place.nameEn);
  const photo = one(head, 'img.place-photo');
  if (img && !photo) fail(n, 'img.place-photo missing');
  else if (!img && all(head, 'img').length) fail(n, 'place head shows a photo although the data has none');
  else if (img && meant(C, photo.attrs.src) !== path.resolve(REPO, img)) fail(n, `place photo is ${photo.attrs.src}, want ${img}`);
  eq(`${n} p.tagline`, one(head, 'p.tagline[lang=de]'), place.taglineDe);
  eq(`${n} p.tagline-en`, one(head, 'p.tagline-en'), place.tagline);
  checkTextSources(C, `${n} tagline`, head, place.taglineSources);
}
const worldCrumb = (C) => [`${C.up}world.html`, 'Welt', 'World'];

function checkCity(C, page, slug) {
  const { doc, name: n } = page;
  const city = C.DATA.cities[slug];
  const st = C.DATA.states[city.state];
  checkPlaceFrame(C, page, cityKey(C, slug), [worldCrumb(C), ['index.html', C.config.nameDe, C.config.nameEn],
    [stateFile(city.state), st.name, st.nameEn], [null, city.name, city.nameEn]]);
  checkHead(C, page, city, (city.streetView || {}).img);
  const main = one(doc, 'main');
  has(`${n} admin label`, main, st.adminLabelDe);
  has(`${n} admin label`, main, st.adminLabelEn);
  checkConversations(C, n, doc, city);
  const i = C.route.indexOf(slug);
  const to = C.route[i + 1];
  if (to) checkNext(C, page, `${to}.html`, C.DATA.cities[to].name, C.DATA.cities[to].nameEn);
  else checkNext(C, page, 'index.html'); // wording of the last step is free
  const life = C.LIFE[slug], famous = C.FAMOUS[slug];
  checkOwnPhotos(C, page, [city, life, famous]);
  checkRepeats(C, page, one(doc, 'details#topic-street'));
  const want = ['sights', 'food', 'street'].concat(life ? ['culture', 'politics', 'people', 'housing', 'education'] : [], ['family'], famous ? ['famous'] : []);
  checkDetails(n, doc, want);
  checkItems(C, n, doc, city);
  checkCityTopics(C, n, doc, city, life || {}, famous);
  families.checkCityFamilies(FAMILY_HELPERS, C, n, doc, slug, (t, vocab) => vocabList(`${n} #topic-${t}`,
    all(one(doc, `details#topic-${t}`), 'ul.topic-vocab').flatMap((u) => children(u, 'li.vocab-item')), vocab || []));
  // whole-page safety net: each string appears at least as often as the data holds it
  const need = new Map();
  const add = (s) => { s = norm(s); if (s) need.set(s, (need.get(s) || 0) + 1); };
  for (const c of Object.values(city.conversations || {})) {
    add(c.title); add(c.titleEn);
    c.lines.forEach((l) => { add(l.de); add(l.en); });
    (c.vocab || []).forEach((v) => add(v.de));
  }
  const text = visible(one(doc, 'body'));
  for (const [s, k] of need) {
    const got = text.split(s).length - 1;
    if (got < k) fail(n, `"${s.slice(0, 70)}" appears ${got}x, need ${k}x`);
  }
  if (C.disputed.has(city.state)) checkDisputed(C, n, doc);
}

function checkState(C, page, id) {
  const { doc, name: n } = page;
  const st = C.DATA.states[id];
  checkPlaceFrame(C, page, stateKey(C, id), [worldCrumb(C), ['index.html', C.config.nameDe, C.config.nameEn], [null, st.name, st.nameEn]]);
  checkHead(C, page, st, ((st.sights || []).find((s) => s.img) || {}).img);
  const main = one(doc, 'main');
  has(`${n} capital`, main, st.capital);
  has(`${n} capital label`, main, (C.config.mainCityStates || []).includes(id) ? 'Wichtige Stadt' : 'Hauptstadt');
  has(`${n} admin label`, main, st.adminLabelDe);
  has(`${n} admin label`, main, st.adminLabelEn);
  if ((C.config.cityStates || []).includes(id)) { has(n, main, 'Stadtstaat'); has(n, main, 'city-state'); }
  has(`${n} state note`, main, st.noteDe);
  has(`${n} state note`, main, st.noteEn);
  if (st.noteDe || st.noteEn) checkTextSources(C, `${n} state note`, one(main, 'div.state-note'), st.noteSources);
  checkConversations(C, n, doc, st);
  const cities = C.route.filter((s) => C.DATA.cities[s].state === id);
  if (cities.length) checkNext(C, page, `${cities[0]}.html`, C.DATA.cities[cities[0]].name, C.DATA.cities[cities[0]].nameEn);
  else checkNext(C, page, 'index.html', C.config.nameDe, C.config.nameEn);
  const linked = new Set(all(main, 'a').filter((a) => {
    for (let p = a; p; p = p.parent) if (matches(p, 'nav.breadcrumb') || matches(p, 'section.next-step')) return false;
    return true;
  }).map((a) => a.attrs.href));
  for (const s of cities) if (!linked.has(`${s}.html`)) fail(n, `no link to its city ${s}.html`);
  for (const s of C.route) if (!cities.includes(s) && linked.has(`${s}.html`)) fail(n, `links to ${s}.html, a city of another state`);
  checkDetails(n, doc, ['sights', 'food']);
  checkOwnPhotos(C, page, [st]);
  const sights = st.sights || [], headSight = sights.find((s) => s.img);
  checkRepeats(C, page, all(one(doc, 'details#topic-sights'), 'article.item')[sights.indexOf(headSight)]);
  checkItems(C, n, doc, st, headSight);
  if (C.disputed.has(id)) checkDisputed(C, n, doc);
}

/* ---------- home ---------- */
function checkHome(C, page) {
  const { doc, name: n } = page;
  const { DATA, route } = C;
  if (attr(one(doc, 'body'), 'data-page') !== 'home') fail(n, 'body needs data-page="home"');
  inOrder(n, doc, ['header.site-header', 'nav.breadcrumb', 'section#start-card', 'section.map-section', 'section.cities', 'section.family-names', 'nav.countries']);
  families.checkHomeFamilies(FAMILY_HELPERS, C, n, doc);
  const crumbs = children(one(one(doc, 'nav.breadcrumb[aria-label]'), 'ol'), 'li');
  if (crumbs.length !== 2 || attr(one(crumbs[0], 'a'), 'href') !== `${C.up}world.html` || attr(crumbs[1], 'aria-current') !== 'page') fail(n, `breadcrumb needs a link to ${C.up}world.html, then this country`);
  else {
    has(`${n} breadcrumb`, crumbs[0], 'Welt');
    has(`${n} breadcrumb`, crumbs[0], 'World');
    has(`${n} breadcrumb`, crumbs[1], C.config.nameDe);
  }
  const start = one(doc, 'section#start-card');
  const first = DATA.cities[route[0]];
  const a1 = (c) => (c.conversations ? c.conversations.A1 : c.conversation).lines[0];
  if (start) {
    eq(`${n} start hook`, one(start, 'p.hook[lang=de]'), a1(first).de);
    eq(`${n} start hook en`, one(start, 'p.hook-en'), a1(first).en);
    has(`${n} start status`, one(start, 'p.start-status'), first.name);
    if (!one(start, `a.start-link[href=${route[0]}.html]`)) fail(n, `#start-card link should go to ${route[0]}.html`);
    hasImg(C, `${n} start card`, start, (first.streetView || {}).img);
  }

  const sameSet = (what, got, want) => {
    if (got.length !== want.length) fail(n, `${what}: ${got.length}, data gives ${want.length}`);
    const g = new Set(got), w = new Set(want);
    for (const id of w) if (!g.has(id)) fail(n, `${what}: missing ${id}`);
    got.forEach((id, i) => {
      if (got.indexOf(id) !== i) fail(n, `${what}: duplicate ${id}`);
      else if (!w.has(id)) fail(n, `${what}: unexpected ${id}`);
    });
  };
  const svg = one(one(doc, 'section.map-section'), `svg#${C.config.svg}`);
  if (!svg) fail(n, `section.map-section svg#${C.config.svg} missing`);
  checkGraticule(C, n, doc, svg);
  if (svg) checkNeighbourNames(C, n, svg);
  checkMapCredit(C, n, doc);
  if (svg) checkFills(C, n, svg);
  const href = (a) => a.attrs.href ?? a.attrs['xlink:href'] ?? '';
  const links = all(svg, 'a');
  const stateLinks = links.filter((a) => /^state-[\w-]+\.html$/.test(href(a)));
  const cityLinks = links.filter((a) => !stateLinks.includes(a));
  sameSet('map state links', stateLinks.map(href), Object.keys(DATA.states).map(stateFile));
  sameSet('map city links', cityLinks.map(href), route.map((s) => `${s}.html`));
  for (const a of cityLinks) {
    const slug = href(a).replace(/\.html$/, '');
    if (DATA.cities[slug] && a.attrs['data-place'] !== cityKey(C, slug)) fail(n, `map link ${href(a)} needs data-place="${cityKey(C, slug)}"`);
  }
  for (const a of stateLinks) {
    const id = Object.keys(DATA.states).find((s) => stateFile(s) === href(a));
    if (!id) continue;
    if (!('data-place' in a.attrs)) warn(`${C.cc}: map state links carry no data-place, so a finished state is not marked`);
    else if (a.attrs['data-place'] !== stateKey(C, id)) fail(n, `map link ${href(a)} has data-place="${a.attrs['data-place']}", want ${stateKey(C, id)}`);
  }

  const cities = one(doc, 'section.cities');
  has(`${n} cities heading`, one(cities, 'h2'), String(route.length));
  const cards = children(one(cities, 'ul.city-grid'), 'li.city-card');
  if (all(doc, 'li.city-card').length !== cards.length) fail(n, 'city-card outside ul.city-grid');
  if (cards.length !== route.length) fail(n, `${cards.length} city cards, data has ${route.length}`);
  route.forEach((slug, i) => {
    const card = cards[i];
    const w = `${n} card ${i + 1} (${slug})`;
    if (!card || card.attrs['data-place'] !== cityKey(C, slug)) return fail(w, `card out of route order: found ${attr(card, 'data-place')}`);
    const city = DATA.cities[slug];
    const hook = a1(city);
    if (norm(card.attrs['data-hook-de']) !== norm(hook.de)) fail(w, `data-hook-de should be "${hook.de}"`);
    if (norm(card.attrs['data-hook-en']) !== norm(hook.en)) fail(w, `data-hook-en should be "${hook.en}"`);
    const a = children(card, 'a')[0];
    if (!a || href(a) !== `${slug}.html`) return fail(w, `card link should be ${slug}.html, is ${a && href(a)}`);
    hasImg(C, w, a, (city.streetView || {}).img);
    has(w, one(a, 'h3'), city.name);
    has(w, one(a, 'h3'), city.nameEn);
    eq(`${w} tagline`, one(a, 'p[lang=de]'), city.taglineDe);
    eq(`${w} tagline en`, one(a, 'p.en'), city.tagline);
  });

  const nav = one(doc, 'nav.countries');
  const navRefs = new Set(all(nav, 'a').map(href));
  for (const id of COUNTRIES) if (id !== C.cc && !navRefs.has(C.homeOf(id))) fail(n, `nav.countries lacks ${C.homeOf(id)}`);
  if (!navRefs.has(`${C.up}world.html`)) fail(n, `nav.countries lacks ${C.up}world.html`);
  const old = `${C.up}../index.html#country=${C.cc}`;
  const quiet = all(doc, 'a').filter((a) => href(a) === old);
  const links_ = C.config.noOldSite ? 0 : 1;
  if (quiet.length !== links_) fail(n, `footer needs ${links_ ? 'exactly one' : 'no'} link ${old}, found ${quiet.length}`);
  const text = visible(one(doc, 'main'));
  for (const marker of ['Neue Version', 'New version', 'aktuelle Version', 'current version']) {
    if (text.includes(marker)) fail(n, `"${marker}" marker still on the home page`);
  }
  if (C.disputed.size) checkDisputed(C, n, doc);
  checkOwnPhotos(C, page, Object.values(DATA.cities).map((c) => c.streetView));
}

/* ---------- one country ---------- */
const titles = new Map(); // title -> page
const places = new Map(); // data-place -> page
function loadPage(C, file) {
  const rel = C.dir ? `${C.dir}/${file}` : file;
  const buf = readFile(rel);
  if (!buf) return null;
  const html = buf.toString('utf8');
  const name = rel;
  if (html.includes('\ufffd')) fail(name, 'contains U+FFFD (broken encoding)');
  const doc = parse(html, name);
  const t = one(one(doc, 'head'), 'title');
  return { name, doc, buf, title: t ? norm(t.kids.map((k) => k.text || '').join('')) : '' };
}
const gz = (b) => (b ? zlib.gzipSync(b, { level: 9 }).length : 0);

function checkCountry(cc, shared, speakerEn) {
  const t0 = Date.now();
  checkDialogueFile(cc, speakerEn);
  let loaded;
  try {
    const configFile = path.join(CONFIGS, `${cc}.js`);
    if (!fs.existsSync(configFile)) return fail(cc, `missing config ${configFile}`);
    loaded = require('./lib/data.js').loadCountry(cc, { countriesDir: CONFIGS });
  } catch (e) { return fail(cc, `cannot load data: ${e.message}`); }
  const { config, DATA, LIFE, FAMOUS, FAMILY } = loaded;
  const up = cc === 'de' ? '' : '../';
  const C = {
    cc, config, DATA, LIFE, FAMOUS, FAMILY, up, speakerEn,
    dir: cc === 'de' ? '' : cc,
    homeOf: (id) => up + (id === 'de' ? 'index.html' : `${id}/index.html`),
    disputed: new Set(Object.keys(DATA.states).filter((id) => /umstritten/i.test(DATA.states[id].name))),
    dataText: JSON.stringify([DATA, LIFE, FAMOUS, FAMILY]),
    manifest: {},
    // a trial build (--dir) of a country whose data names no photo yet has no manifest and no credit list
    noPhotos: dirAt >= 0 && !imagesIn([DATA, LIFE, FAMOUS, FAMILY]).length,
  };
  C.foreign = new Set(COUNTRIES.filter((id) => id !== cc).map(C.homeOf).concat(`${up}world.html`));
  C.route = computeRoute(Object.keys(DATA.cities), mapPositions(config), config.startCity);
  checkCorrections(C, loaded);
  checkDialoguesApplied(C);
  checkDialogueRepeats(C);
  if (config.svgFile) checkDots(C);
  reportEmptySlots(C);
  const manifestRel = [`img/${cc}/manifest.json`].concat(cc === 'de' ? ['img/manifest.json'] : []).find((f) => fs.existsSync(path.join(NEXT, f)));
  if (!manifestRel) { if (!C.noPhotos) fail(cc, `photo manifest next/img/${cc}/manifest.json is missing`); }
  else {
    try { C.manifest = JSON.parse(fs.readFileSync(path.join(NEXT, manifestRel), 'utf8')); } catch (e) { fail(manifestRel, 'not valid JSON'); }
    for (const [key, list] of Object.entries(C.manifest)) {
      if (!exists(path.join(REPO, key))) fail(manifestRel, `key is not an image in the repo: ${key}`);
      for (const v of list) if (!exists(locate(v.src))) fail(manifestRel, `file missing: ${v.src}`);
    }
  }

  const expected = [['index.html', (p) => checkHome(C, p)]]
    .concat(C.route.map((s) => [`${s}.html`, (p) => checkCity(C, p, s)]))
    .concat(Object.keys(DATA.states).map((id) => [stateFile(id), (p) => checkState(C, p, id)]));
  const names = new Set(expected.map((e) => e[0]));
  if (names.size !== expected.length) fail(cc, 'two places share one file name');
  let heaviest = 0, heavyName = '', count = 0;
  for (const [file, check] of expected) {
    const page = loadPage(C, file);
    if (!page) continue;
    count++;
    try {
      checkGeneric(C, page);
      check(page);
    } catch (e) { fail(page.name, `checker could not finish: ${e.stack.split('\n').slice(0, 3).join(' ')}`); }
    if (page.title && titles.has(page.title)) fail(page.name, `same title as ${titles.get(page.title)}: "${page.title}"`);
    else titles.set(page.title, page.name);
    const key = attr(one(page.doc, 'body'), 'data-place');
    if (key && places.has(key)) fail(page.name, `data-place "${key}" also on ${places.get(key)}`);
    else if (key) places.set(key, page.name);
    const w = gz(page.buf) + shared;
    if (w > heaviest) { heaviest = w; heavyName = page.name; }
    if (w >= 150 * 1024) fail(page.name, `${(w / 1024).toFixed(1)} KB gzip with site.css + site.js, limit 150`);
  }
  let found = [];
  try { found = fs.readdirSync(path.join(NEXT, C.dir)); } catch (e) { fail(cc, `folder next/${C.dir} is missing`); }
  for (const f of found) if (/\.html$/i.test(f) && !names.has(f) && !(cc === 'de' && f === 'world.html')) fail(`next/${C.dir ? C.dir + '/' : ''}${f}`, 'page for no known place');
  console.log(`${cc}: ${count}/${expected.length} pages (${C.route.length} cities, ${Object.keys(DATA.states).length} states); heaviest ${heavyName} ${(heaviest / 1024).toFixed(1)} KB gzip with css+js; ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  console.log(`${cc} route: ${C.route.slice(0, 6).join(' > ')}${C.route.length > 6 ? ' > … > ' + C.route[C.route.length - 1] : ''}`);
}

/* ---------- repo-level checks ---------- */
function listFiles(dir) {
  let out = [];
  let found;
  try { found = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return out; }
  for (const e of found) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== '__pycache__') out = out.concat(listFiles(f)); }
    else out.push(f);
  }
  return out;
}
// The World page's figures (typed in world.html, listed in world.js) must be the data's.
const NUMBER_WORDS = { 6: ['sechs', 'six'], 7: ['sieben', 'seven'], 8: ['acht', 'eight'], 9: ['neun', 'nine'], 10: ['zehn', 'ten'], 11: ['elf', 'eleven'], 12: ['zwölf', 'twelve'] };
const COUNTRY_COUNT = new RegExp(`(?<![\\p{L}\\d])(\\d+|${Object.values(NUMBER_WORDS).flat().join('|')})\\s+(Länder|countries)`, 'giu');
function checkWorldCounts(doc) {
  const name = relName('world.html');
  const cities = new Map([...allData()].map(([cc, data]) => [cc, Object.keys(data.cities).length]));
  if (cities.size !== COUNTRIES.length) return; // allData() has said why
  const sum = [...cities.values()].reduce((a, b) => a + b, 0);
  const [de, en] = NUMBER_WORDS[COUNTRIES.length] || [];
  if (!de) return fail(name, `no number word for ${COUNTRIES.length} countries`);
  const code = String(readFile('world.js') || '');
  const countryCounts = (where, text) => [...text.matchAll(COUNTRY_COUNT)].map((m) => {
    const german = m[2].toLowerCase() === 'länder';
    if (![german ? de : en, String(COUNTRIES.length)].includes(m[1].toLowerCase())) fail(where, `"${m[0]}", but there are ${COUNTRIES.length} countries`);
    return german;
  });
  // "19 Städte", "19 cities" and the progress "0/19"
  const cityCounts = (where, text, want) => [...text.matchAll(/(\d+)\s+(?:Städten?|cities)(?!\p{L})|\d\/(\d+)/gu)].map((m) => {
    if (+(m[1] || m[2]) !== want) fail(where, `"${m[0]}" but the data has ${want} cities`);
    return m;
  });

  const meta = attr(one(doc, 'meta[name=description]'), 'content') || '';
  for (const [where, text, languages] of [[`${name} meta description`, meta, [false]],
    [`${name} p.w-lead`, visible(one(doc, 'p.w-lead')), [true, false]], [`${name} #w-invite`, visible(one(doc, '#w-invite')), [true, false]]]) {
    const found = countryCounts(where, text);
    for (const german of languages) if (!found.includes(german)) fail(where, `the number of countries is missing (${german ? `${de} Länder` : `${en} countries`})`);
    if (!where.endsWith('#w-invite') && !cityCounts(where, text, sum).length) fail(where, `the number of cities (${sum}) is missing`);
  }
  countryCounts(relName('world.js'), code);
  cityCounts(relName('world.js'), code, sum);

  for (const cc of COUNTRIES) {
    const n = cities.get(cc);
    const button = `button.w-country[data-cc=${cc}]`, card = `article.w-card[data-cc=${cc}]`;
    // element by element: the text of the whole button runs "0/19" into the next figure
    for (const [what, box, part] of [['progress', button, 'span.w-progress'], ['progress text', button, 'span.w-progress-sr'], ['card', card, 'p.w-meta']]) {
      const el = one(doc, box); // a missing one is reported above
      if (el && !cityCounts(`${name} ${what} ${cc}`, visible(one(el, part)), n).length) fail(`${name} ${what} ${cc}`, `its number of cities (${n}) is missing`);
    }
  }
  let list;
  try {
    list = vm.runInNewContext('(' + /var LIST = (\[[\s\S]*?\n {2}\]);/.exec(code)[1] + ')', { CENTRED: [] });
  } catch (e) { return fail(relName('world.js'), `LIST is not readable: ${e.message}`); }
  if (list.map((c) => c.cc).sort().join() !== COUNTRIES.slice().sort().join()) fail(relName('world.js'), `LIST has [${list.map((c) => c.cc)}], want every country`);
  for (const c of list) if (cities.has(c.cc) && c.total !== cities.get(c.cc)) fail(relName('world.js'), `LIST ${c.cc} total ${c.total}, the data has ${cities.get(c.cc)} cities`);
}

// The World page: not a place page, so it has its own checks. Its script and style are read in checkSources().
function checkWorld() {
  const name = relName('world.html');
  const buf = readFile('world.html');
  if (!buf) return;
  const doc = parse(buf.toString('utf8'), name);
  const head = one(doc, 'head');
  if (attr(one(doc, 'html'), 'lang') !== 'en') fail(name, '<html lang="en"> missing');
  if (!one(head, 'meta[charset]') || !one(head, 'meta[name=viewport]') || !one(head, 'title')) fail(name, 'meta charset, meta viewport or title missing');
  for (const href of ['site.css', 'world.css']) if (!one(head, `link[rel=stylesheet][href=${href}]`)) fail(name, `stylesheet link to ${href} missing`);
  const scripts = all(doc, 'script').filter((s) => s.attrs.src);
  const order = scripts.filter((s) => 'defer' in s.attrs).map((s) => s.attrs.src).join();
  if (order !== '../js/world-geojson.js,site.js,world.js') fail(name, `deferred scripts are [${order}], want the outlines, site.js, world.js`);
  if (all(doc, 'script[type=module]').length) fail(name, 'uses ES module scripts');
  const ids = new Set();
  for (const el of elements(doc)) if ('id' in el.attrs) { if (ids.has(el.attrs.id)) fail(name, `id "${el.attrs.id}" used twice`); ids.add(el.attrs.id); }
  const homes = COUNTRIES.map((id) => (id === 'de' ? 'index.html' : `${id}/index.html`));
  COUNTRIES.forEach((id, i) => {
    if (!one(doc, `button.w-country[data-cc=${id}]`)) fail(name, `no country button for ${id}`);
    if (attr(one(one(doc, `article.w-card[data-cc=${id}]`), 'a.w-open'), 'href') !== homes[i]) fail(name, `card ${id} needs a.w-open to ${homes[i]}`);
  });
  checkRefs({ cc: 'world', dir: '', foreign: new Set(homes) }, { name, doc, ids });
  checkWorldCounts(doc);
  let size = 0;
  for (const f of ['world.html', 'world.css', 'world.js', 'site.css', 'site.js']) size += gz(readFile(f));
  size += gz(fs.readFileSync(path.join(REPO, 'js', 'world-geojson.js')));
  console.log(`world: ${(size / 1024).toFixed(1)} KB gzip with css, js and outlines`);
  if (size >= 150 * 1024) fail(name, `${(size / 1024).toFixed(1)} KB gzip with css, js and outlines, limit 150`);
}
function checkSources() {
  checkWorld();
  for (const f of ['site.js', 'site.css', 'world.js', 'world.css']) {
    const s = readFile(f);
    if (!s) continue;
    const code = s.toString('utf8');
    for (const [re, label] of [[/\bfetch\s*\(/, 'fetch('], [/\bimport\s*\(/, 'import('], [/\bXMLHttpRequest\b/, 'XMLHttpRequest'], [/["'`]https?:\/\/(?!www\.w3\.org)/, 'an http(s) URL']]) {
      if (f.endsWith('.js') && re.test(code)) fail(`next/${f}`, `contains ${label}`);
    }
    if (f === 'site.css' && !/\.bar > span\[style\^="width:0%"\]\s*\{[^}]*min-width:\s*0\s*;?\s*\}/.test(code)) fail('next/site.css', 'a 0 bar keeps its minimum width (rule for .bar > span[style^="width:0%"] missing)');
    if (f.endsWith('.css')) checkCssRefs(`next/${f}`, code, '');
    else {
      if (/^\s*(import|export)\s/m.test(code)) fail(`next/${f}`, 'uses ES module syntax');
      const r = spawnSync(process.execPath, ['--check', path.join(NEXT, f)], { encoding: 'utf8' });
      if (r.status !== 0) fail(`next/${f}`, `syntax error: ${(r.stderr || '').split('\n').slice(0, 5).join(' ')}`);
    }
  }
  const self = path.resolve(__filename);
  const todos = [];
  for (const f of listFiles(NEXT).concat(listFiles(path.join(REPO, 'scripts', 'next')))) {
    if (!/\.(html|js|mjs|css|json|py|svg)$/i.test(f) || path.resolve(f) === self) continue;
    const c = fs.readFileSync(f, 'utf8').split('TODO(human)').length - 1;
    for (let i = 0; i < c; i++) todos.push(path.basename(f));
  }
  if (todos.length > 1) fail('next/ + scripts/next/', `want at most one TODO(human), found ${todos.length} [${todos.slice(0, 6)}]`);
}
function checkGit() {
  // the redesign's own folders are committed and worked on; every other tracked file is today's site
  const r = spawnSync('git', ['-C', REPO, 'diff', '--name-only', 'HEAD', '--', '.', ':(exclude)next', ':(exclude)scripts/next'], { encoding: 'utf8' });
  if (r.status !== 0) return fail('git', `git diff failed: ${r.error ? r.error.message : r.stderr}`);
  for (const f of r.stdout.split('\n').filter(Boolean)) fail('git', `tracked file changed: ${f}`);
  // today's site must not gain files either
  const u = spawnSync('git', ['-C', REPO, 'ls-files', '--others', '--exclude-standard', '--', 'index.html', 'js', 'css', 'images', 'docs'], { encoding: 'utf8' });
  if (u.status !== 0) return fail('git', `git ls-files failed: ${u.error ? u.error.message : u.stderr}`);
  for (const f of u.stdout.split('\n').filter(Boolean)) fail('git', `new untracked file: ${f}`);
}

/* ---------- run ---------- */
const list = target === 'all' ? COUNTRIES : [target];
const css = readFile('site.css'), js = readFile('site.js');
let speakerEn = {};
try {
  speakerEn = Object.assign({}, MORE_SPEAKERS, vm.runInNewContext('(' + /var SPEAKER_EN = (\{[\s\S]*?\});/.exec(fs.readFileSync(path.join(REPO, 'js', 'app.js'), 'utf8'))[1] + ')'));
} catch (e) { fail('js/app.js', 'SPEAKER_EN not readable'); }
for (const cc of list) {
  try { checkCountry(cc, gz(css) + gz(js), speakerEn); } catch (e) { fail(cc, `checker could not finish: ${e.stack.split('\n').slice(0, 3).join(' ')}`); }
}
try { checkSources(); checkGit(); } catch (e) { fail('sources', e.message); }

const warned = [...warnings].map(([w, n]) => (n > 1 ? `${w} (${n}x)` : w));
if (warned.length) console.log(`\n${warned.length} warning(s):\n` + warned.slice(0, 20).map((w) => '  ~ ' + w).join('\n'));
if (failures.length) {
  console.log(`\nFAIL: ${failures.length} failure(s) in ${NEXT}\n` + failures.slice(0, 40).map((f) => '  x ' + f).join('\n'));
  if (failures.length > 40) console.log(`  … and ${failures.length - 40} more`);
  process.exitCode = 1;
} else console.log(`\nOK: all checks passed for ${NEXT}`);
