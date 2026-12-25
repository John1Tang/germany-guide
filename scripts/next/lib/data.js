'use strict';
// Shared loader: build.js and check.js both read a country's data through loadCountry(),
// so the corrections in countries/<cc>-corrections.json apply to both.
//
//   loadCountry(cc, opts?) -> { config, DATA, LIFE, FAMOUS }   fresh copies on every call
// countries/<cc>-photos.json (replacement photos) is applied after the corrections.
//
//   listCountries(opts?)   -> ['cn', 'de', ...]                countries that have a config
//
// opts.countriesDir (or env GG_COUNTRIES_DIR) reads configs and corrections from another folder.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..', '..');
const ORDER = ['de', 'cn', 'us', 'es', 'it', 'ru'];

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

function applyCorrections(pack, list, label) {
  if (!Array.isArray(list)) throw new Error(label + ': expected a JSON list');
  list.forEach((entry, i) => {
    const at = label + ' [' + i + ']' + (entry && Array.isArray(entry.path) ? ' ' + entry.path.join('.') : '');
    const fail = why => { throw new Error(at + ': ' + why); };
    if (!entry || !has(pack, entry.file)) fail('"file" must be data, life or famous');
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
    if (!entry || !has(pack, entry.file)) fail('"file" must be data, life or famous');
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

function loadCountry(cc, opts) {
  const config = loadConfig(cc, opts);
  const pack = {
    data: loadGlobal(config.files.data, config.globals.data),
    life: loadGlobal(config.files.life, config.globals.life),
    famous: loadGlobal(config.files.famous, config.globals.famous)
  };
  const fixes = path.join(countriesDir(opts), cc + '-corrections.json');
  if (fs.existsSync(fixes)) {
    applyCorrections(pack, JSON.parse(fs.readFileSync(fixes, 'utf8').replace(/^﻿/, '')), cc + '-corrections.json');
  }
  const photos = path.join(countriesDir(opts), cc + '-photos.json');
  if (fs.existsSync(photos)) applyPhotos(pack, readJson(photos), cc + '-photos.json', cc, ROOT);
  return { config, DATA: pack.data, LIFE: pack.life, FAMOUS: pack.famous };
}

module.exports = { loadCountry, listCountries, applyCorrections, applyPhotos, ROOT };
