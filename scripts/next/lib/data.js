'use strict';
// Shared loader: build.js and check.js both read a country's data through loadCountry(),
// so the corrections in countries/<cc>-corrections.json apply to both.
//
//   loadCountry(cc, opts?) -> { config, DATA, LIFE, FAMOUS, FAMILY }   fresh copies on every call
// countries/<cc>-photos.json (replacement photos) is applied after the corrections.
// A correction with "drop": true removes an item; drops run after everything else (see applyCorrections).
// countries/<cc>-dialogues.json (a city's own dialogues, and in "states" a region's) comes last and replaces
// DATA.cities[id].conversations[level] and DATA.states[id].conversations[level].
//
//   speakerTable()           -> { role: English gloss }          every speaker a dialogue may use
//
//   listCountries(opts?)   -> ['cn', 'de', ...]                countries that have a config
//
// opts.countriesDir (or env GG_COUNTRIES_DIR) reads configs, corrections, photos and dialogues from another folder.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const SPEAKERS = require('./speakers');
const { familySource } = require('./families');

const ROOT = path.resolve(__dirname, '..', '..', '..');
const ORDER = ['de', 'cn', 'us', 'es', 'it', 'ru', 'uk', 'fr'];
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function countriesDir(opts) {
  return path.resolve((opts && opts.countriesDir) || process.env.GG_COUNTRIES_DIR || path.join(__dirname, '..', 'countries'));
}

function listCountries(opts) {
  const dir = countriesDir(opts);
  const found = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /^[a-z]{2}\.js$/.test(f)).map(f => f.slice(0, 2)) : [];
  const rank = cc => (ORDER.indexOf(cc) + 1) || ORDER.length + 1;
  return found.sort((a, b) => rank(a) - rank(b) || (a < b ? -1 : 1));
}

function loadConfig(cc, opts) {
  const file = path.join(countriesDir(opts), cc + '.js');
  if (!fs.existsSync(file)) throw new Error('No config for "' + cc + '": ' + file);
  delete require.cache[require.resolve(file)];
  const config = require(file);
  for (const key of ['nameDe', 'nameEn', 'files', 'globals', 'svg', 'startCity', 'region']) {
    if (!config[key]) throw new Error(file + ': missing "' + key + '"');
  }
  return Object.assign({}, config, { cc });
}

// Runs one data script in its own context and returns a plain copy of its global.
function loadGlobal(file, name) {
  const window = {};
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), { window }, { filename: file });
  if (!window[name]) throw new Error(file + ' does not define window.' + name);
  return JSON.parse(JSON.stringify(window[name]));
}

/* ---------- corrections ---------- */
// Keys that state facts: changing them needs a source even when no digit changes.
const FACT_KEYS = /^(capital|state|who|field|link|results|structure|unis|scope|electionScope|url|source|.*Url|.*Src|srcName|electionSrcName|currency|.*Unit)$/;
const digits = s => (String(s).match(/\d+/g) || []).join(' ');

// A language fix may have source: null. Everything else is a factual entry.
function isLanguageFix(entry) {
  return typeof entry.old === 'string' && typeof entry.new === 'string' &&
    digits(entry.old) === digits(entry.new) && !FACT_KEYS.test(String(entry.path[entry.path.length - 1]));
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

const entryLabel = (label, i, entry) => label + ' [' + i + ']' + (entry && Array.isArray(entry.path) ? ' ' + entry.path.join('.') : '');

/* ---------- drops ---------- */
// { "file", "path", "drop": true, "old": { "name" }, "reason" } removes a notable family, a famous person, a
// sight or a food. Paths and names are those of the original data.
const DROP_PATHS = {
  family: p => p.length === 3 && p[1] === 'powerful',
  famous: p => p.length === 5 && p[1] === 'spans' && Number.isInteger(p[2]) && p[3] === 'people',
  data: p => p.length === 4 && (p[0] === 'cities' || p[0] === 'states') && (p[2] === 'sights' || p[2] === 'food')
};
const step = (node, key) => (node && typeof node === 'object' && has(node, key) ? node[key] : undefined);

function findDrop(pack, entry, at) {
  const fail = why => { throw new Error(at + ': ' + why); };
  if (entry.drop !== true) fail('"drop" must be true');
  if (!has(pack, entry.file) || !has(DROP_PATHS, entry.file)) fail('only "data", "famous" and "family" entries can be dropped');
  const p = entry.path;
  if (!Array.isArray(p) || !Number.isInteger(p[p.length - 1]) || !DROP_PATHS[entry.file](p)) {
    fail('a drop needs the path of a family, a famous person, a sight or a food');
  }
  if (!entry.reason) fail('"reason" is required');
  if (has(entry, 'new')) fail('a drop has no "new"');
  if (entry.source != null && !/^https?:\/\/\S+$/.test(entry.source)) fail('"source" must be an http(s) URL or null');
  if (!entry.old || typeof entry.old.name !== 'string' || !entry.old.name) fail('"old.name" is required');
  const items = p.slice(0, -1).reduce(step, pack[entry.file]);
  const index = p[p.length - 1];
  const item = Array.isArray(items) && index >= 0 ? items[index] : undefined;
  if (!item) fail('unknown path');
  if (item.name !== entry.old.name) fail('"old.name" does not match the name in the data, ' + JSON.stringify(item.name));
  return { entry, at, items, item, index };
}

function removeDrops(pack, drops) {
  // highest index first, so that the other indices of the same list still hold
  for (const d of drops.slice().sort((a, b) => b.index - a.index)) {
    const items = d.entry.path.slice(0, -1).reduce(step, pack[d.entry.file]);
    const list = Array.isArray(items) ? items : [];
    // In the untouched list it is the same object, or a correction rewrote it in its place. A list that a
    // correction rewrote as a whole is searched by name.
    let at = list.indexOf(d.item);
    if (at < 0 && items === d.items) at = d.index;
    else if (at < 0) {
      const named = list.flatMap((x, i) => (x && x.name === d.entry.old.name ? [i] : []));
      if (named.length !== 1) throw new Error(d.at + ': a correction rewrote the list, which now has ' + named.length + ' items of this name');
      at = named[0];
    }
    list.splice(at, 1);
  }
  for (const city of new Set(drops.filter(d => d.entry.file === 'famous').map(d => d.entry.path[0]))) {
    const f = pack.famous[city];
    const people = f.spans.flatMap(s => s.people);
    f.fieldCounts = f.fieldCounts || {};
    for (const field of new Set(Object.keys(f.fieldCounts).concat(people.map(x => x.field)))) {
      f.fieldCounts[field] = people.filter(x => x.field === field).length;
    }
  }
}

// Applies the value corrections and returns a function that applies the drops. The caller runs it last,
// because other overlays (photos) also count in the original data's indices.
function applyCorrections(pack, list, label) {
  if (!Array.isArray(list)) throw new Error(label + ': expected a JSON list');
  const drops = [];
  list.forEach((entry, i) => {
    if (!entry || !has(entry, 'drop')) return;
    const d = findDrop(pack, entry, entryLabel(label, i, entry));
    if (drops.some(x => x.item === d.item)) throw new Error(d.at + ': dropped twice');
    drops.push(d);
  });
  list.forEach((entry, i) => {
    if (entry && has(entry, 'drop')) return;
    const at = entryLabel(label, i, entry);
    const fail = why => { throw new Error(at + ': ' + why); };
    if (!entry || !has(pack, entry.file)) fail('"file" must be data, life, famous or family');
    if (!Array.isArray(entry.path) || !entry.path.length) fail('"path" must be a non-empty list');
    if (!has(entry, 'old') || !has(entry, 'new')) fail('"old" and "new" are required (old: null if missing)');
    if (!entry.reason) fail('"reason" is required');
    if (entry.source != null && !/^https?:\/\/\S+$/.test(entry.source)) fail('"source" must be an http(s) URL or null');
    if (!entry.source && !isLanguageFix(entry)) fail('factual entry without a source');
    let node = pack[entry.file];
    entry.path.forEach((key, j) => {
      const last = j === entry.path.length - 1;
      if (!node || typeof node !== 'object') fail('unknown path');
      if (Array.isArray(node) ? !(Number.isInteger(key) && key >= 0 && key <= node.length) : typeof key !== 'string') fail('unknown path');
      if (/^(__proto__|constructor|prototype)$/.test(String(key))) fail('unknown path');
      if (!has(node, key) && !(last && entry.old === null)) fail('unknown path');
      if (!last) { node = node[key]; return; }
      const current = has(node, key) ? node[key] : null;
      if (!same(current, entry.old)) fail('"old" does not match the current value ' + JSON.stringify(current));
      node[key] = JSON.parse(JSON.stringify(entry.new));
    });
  });
  return () => removeDrops(pack, drops);
}

/* ---------- replacement photos ---------- */
const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));

// Entries of next/photos/<cc>/credits.json: a list, or an object keyed by file name.
function credited(cc, root) {
  const file = path.join(root, 'next', 'photos', cc, 'credits.json');
  if (!fs.existsSync(file)) return new Set();
  const json = readJson(file);
  const list = Array.isArray(json) ? json : json.photos || json.files || json;
  const names = Array.isArray(list) ? list.map(c => c && c.file) : Object.keys(list);
  return new Set(names.filter(Boolean).map(n => path.posix.basename(String(n).replace(/\\/g, '/'))));
}

function applyPhotos(pack, list, label, cc, root) {
  if (!Array.isArray(list)) throw new Error(label + ': expected a JSON list');
  const credits = credited(cc, root);
  const prefix = 'next/photos/' + cc + '/';
  list.forEach((entry, i) => {
    const at = label + ' [' + i + ']' + (entry && Array.isArray(entry.path) ? ' ' + entry.path.join('.') : '');
    const fail = why => { throw new Error(at + ': ' + why); };
    if (!entry || !has(pack, entry.file)) fail('"file" must be data, life, famous or family');
    if (!Array.isArray(entry.path) || !entry.path.length) fail('"path" must be a non-empty list');
    if (!has(entry, 'old') || (entry.old !== null && typeof entry.old !== 'string')) fail('"old" must be a path or null');
    const name = typeof entry.new === 'string' && entry.new.startsWith(prefix) ? entry.new.slice(prefix.length) : '';
    if (!name || /[\\/]|^\.\.?$/.test(name)) fail('"new" must be a file in ' + prefix);
    let node = pack[entry.file];
    entry.path.forEach((key, j) => {
      const last = j === entry.path.length - 1;
      if (!node || typeof node !== 'object') fail('unknown path');
      if (Array.isArray(node) ? !(Number.isInteger(key) && key >= 0 && key < node.length) : typeof key !== 'string') fail('unknown path');
      if (/^(__proto__|constructor|prototype)$/.test(String(key))) fail('unknown path');
      if (!last) {
        if (!has(node, key)) fail('unknown path');
        node = node[key];
        return;
      }
      const current = has(node, key) ? node[key] : null;
      if (current !== null && current !== entry.old) fail('current value is neither null nor "old": ' + JSON.stringify(current));
      if (!fs.existsSync(path.join(root, entry.new))) fail('no such file ' + entry.new);
      if (!credits.has(name)) fail('no credit for ' + name + ' in ' + prefix + 'credits.json');
      node[key] = entry.new;
    });
  });
}

/* ---------- own dialogues ---------- */
// today's SPEAKER_EN (js/app.js) plus the roles it does not know (lib/speakers.js)
function speakerTable() {
  const app = fs.readFileSync(path.join(ROOT, 'js', 'app.js'), 'utf8');
  return Object.assign({}, SPEAKERS, vm.runInNewContext('(' + /var SPEAKER_EN = (\{[\s\S]*?\});/.exec(app)[1] + ')'));
}

// Only title, titleEn, lines and vocab are taken over; "facts" and "plan" are not shown on pages.
function applyDialogues(data, json, label) {
  const speakers = speakerTable();
  const isObject = v => !!v && typeof v === 'object' && !Array.isArray(v);
  const fail = (at, why) => { throw new Error(label + (at ? ' ' + at : '') + ': ' + why); };
  const text = (o, key, at) => {
    if (!isObject(o) || typeof o[key] !== 'string' || !o[key].trim()) fail(at, 'missing "' + key + '"');
    return o[key];
  };
  const list = (o, key, at) => {
    if (!Array.isArray(o[key]) || !o[key].length) fail(at, 'missing "' + key + '"');
    return o[key];
  };
  if (!isObject(json) || !isObject(json.cities)) fail('', 'missing "cities"');
  if (has(json, 'states') && !isObject(json.states)) fail('states', 'expected regions');
  const places = [['cities', 'unknown city'], ['states', 'unknown state']]
    .flatMap(([kind, unknown]) => Object.entries(json[kind] || {}).map(([id, levels]) => ({ kind, unknown, id, levels })));
  for (const { kind, unknown, id, levels } of places) {
    const key = kind + '.' + id;
    if (!has(data[kind], id)) fail(key, unknown);
    if (!isObject(levels)) fail(key, 'expected levels A1 to C2');
    for (const level of LEVELS) if (!has(levels, level)) fail(key + '.' + level, 'level is missing');
    for (const [level, d] of Object.entries(levels)) {
      const at = key + '.' + level;
      if (!LEVELS.includes(level)) fail(at, 'unknown level');
      const own = { title: text(d, 'title', at), titleEn: text(d, 'titleEn', at) };
      own.lines = list(d, 'lines', at).map((l, i) => {
        const line = at + '.lines[' + i + ']';
        const who = text(l, 'who', line);
        if (!has(speakers, who)) fail(line, 'unknown speaker role "' + who + '" (lib/speakers.js)');
        return { who, de: text(l, 'de', line), en: text(l, 'en', line) };
      });
      own.vocab = list(d, 'vocab', at).map((v, i) => ({ de: text(v, 'de', at + '.vocab[' + i + ']'), en: text(v, 'en', at + '.vocab[' + i + ']') }));
      const place = data[kind][id];
      place.conversations = place.conversations || {};
      place.conversations[level] = own;
    }
  }
}

function loadCountry(cc, opts) {
  const config = loadConfig(cc, opts);
  const pack = {
    data: loadGlobal(config.files.data, config.globals.data),
    life: loadGlobal(config.files.life, config.globals.life),
    famous: loadGlobal(config.files.famous, config.globals.famous),
    family: loadGlobal(...familySource(cc, config))
  };
  const fixes = path.join(countriesDir(opts), cc + '-corrections.json');
  let drop = () => {};
  if (fs.existsSync(fixes)) {
    drop = applyCorrections(pack, JSON.parse(fs.readFileSync(fixes, 'utf8').replace(/^﻿/, '')), cc + '-corrections.json');
  }
  const photos = path.join(countriesDir(opts), cc + '-photos.json');
  if (fs.existsSync(photos)) applyPhotos(pack, readJson(photos), cc + '-photos.json', cc, ROOT);
  const dialogues = path.join(countriesDir(opts), cc + '-dialogues.json');
  if (fs.existsSync(dialogues)) applyDialogues(pack.data, readJson(dialogues), cc + '-dialogues.json');
  drop();
  return { config, DATA: pack.data, LIFE: pack.life, FAMOUS: pack.famous, FAMILY: pack.family };
}

module.exports = { loadCountry, listCountries, applyCorrections, applyPhotos, speakerTable, ROOT };
