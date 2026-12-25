'use strict';
// Family names: the city page's "Notable families" topic and the country home page's common-name lists.
// Every branch of js/app.js's renderFamilyNames() is here. Functions take the country's family data and
// cities, so they also work for a country that has no config yet (uk).
const { domainToUnicode } = require('url');
const { esc, bi, pair } = require('./html');
const { chart, source, topicVocab } = require('./sections');

// Where a country's family data is: a config may name it (files.family, globals.family), else by convention.
function familySource(cc, config) {
  return [(config && config.files && config.files.family) || 'js/' + (cc === 'de' ? '' : (cc === 'cn' ? 'china' : cc) + '-') + 'family-names.js',
    (config && config.globals && config.globals.family) || 'GG_' + (cc === 'de' ? '' : cc.toUpperCase() + '_') + 'FAMILY_NAMES'];
}

// A notable family is shown only with a source.
const sourced = p => /^https?:\/\/\S+$/.test(p.source || '');
const hiddenCount = family => Object.values(family).reduce((n, f) => n + (f.powerful || []).filter(p => !sourced(p)).length, 0);

/* ---------- source labels ---------- */
// an address inside a label, with or without "https://"
const ADDRESS = /(?:https?:\/\/|(?<![\p{L}\d.@/-])(?:[a-z\d-]+\.)+[a-z]{2,}\/)[^\s()<>;]*(?:\([^\s()<>]*\)[^\s()<>;]*)*/gu;
const BARE_ADDRESS = /^(https?:\/\/)?([\p{L}\d-]+\.)+\p{L}{2,}(\/\S*)?$/u;
const full = a => /^https?:\/\//.test(a) ? a : 'https://' + a;
const decode = s => { try { return decodeURIComponent(s); } catch (e) { return s; } };

// The page's or site's name: "Wikipedia (de): Haus Hohenzollern", else the host.
function pageName(url) {
  const u = new URL(url);
  const host = domainToUnicode(u.hostname).replace(/^www\./, '');
  const wiki = /^([a-z-]+)(?:\.m)?\.wikipedia\.org$/.exec(host);
  if (!wiki) return host;
  const title = decode((/^\/wiki\/(.+)/.exec(u.pathname) || [])[1] || '');
  // a title that does not decode (broken address) is left out
  return 'Wikipedia (' + wiki[1] + ')' + (title && !/%[\dA-F]{2}/i.test(title) ? ': ' + title.replace(/_/g, ' ') : '');
}

// { text, more }: the link text without any address in it, and the addresses the label held beside the source.
function readableSource(label, url) {
  const raw = String(label || '').trim();
  const other = a => decode(full(a)) !== decode(url);
  if (!raw || BARE_ADDRESS.test(raw)) return { text: pageName(url), more: raw.includes('/') && other(raw) ? [full(raw)] : [] };
  const more = (raw.match(ADDRESS) || []).map(x => x.replace(/[.,:]+$/, ''));
  const text = raw.replace(ADDRESS, '')
    .replace(/,\s*\)/g, ')').replace(/\(\s*[,;]?\s*\)/g, '')
    .replace(/\s+([;,)])/g, '$1').replace(/([;,])(\s*[;,])+/g, '$1').replace(/\s{2,}/g, ' ').replace(/^[\s;,]+|[\s;,:—-]+$/g, '');
  return { text: text || pageName(url), more: [...new Set(more.filter(other).map(full))] };
}

const external = (url, text) => '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(text) + '</a>';
function sourceLine(p) {
  const s = readableSource(p.sourceLabel, p.source);
  return '<p class="family-source"><span lang="de">Quelle</span> · Source: ' + external(p.source, s.text) +
    s.more.map(u => ' · ' + external(u, pageName(u))).join('') + '</p>';
}

// "爱新觉罗 · Aisin-Gioro": each part is marked with its language (Latin names like the other people's: de).
const marked = text => String(text).split(' · ').map(part => {
  const lang = /\p{Script=Han}/u.test(part) ? 'zh' : /\p{Script=Cyrillic}/u.test(part) ? 'ru' : 'de';
  return '<span lang="' + lang + '">' + esc(part) + '</span>';
}).join(' · ');

/* ---------- city page ---------- */
const NO_SECTION = ['Für diese Stadt ist noch kein Familiennamen-Abschnitt hinterlegt.', 'No family-name section is stored for this city yet.'];
const NO_FAMILIES = ['Keine ausreichend belegten einflussreichen oder vermögenden Familien mit klarem Stadtbezug sind hier hinterlegt.',
  'No sufficiently documented powerful or wealthy families with a clear city link are stored here.'];
function fewNote(n) {
  return n === 1
    ? ['Nur eine besonders gut belegte, namentlich genannte Familie ist hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.',
      'Only one especially well-documented, named family is stored here; remaining slots stay empty rather than padding with group labels.']
    : ['Nur ' + n + ' besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.',
      'Only ' + n + ' especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels.'];
}

// link: { href, de, en } of the country's list for this city
function cityTopic(fam, link) {
  if (!fam) return pair(...NO_SECTION);
  const shown = (fam.powerful || []).filter(sourced);
  const cards = shown.map(p => '<article class="family"><h3>' + marked(p.name) + '</h3>' +
    pair(p.originDe, p.originEn) + pair(p.aboutDe, p.aboutEn) + sourceLine(p) + '</article>').join('\n');
  let html = pair(fam.leadDe, fam.leadEn);
  if (!shown.length) html += pair(fam.powerfulUnavailableDe || NO_FAMILIES[0], fam.powerfulUnavailableEn || NO_FAMILIES[1]);
  else {
    html += cards;
    if (shown.length < 5) html += pair(fam.powerfulNoteDe || fewNote(shown.length)[0], fam.powerfulNoteEn || fewNote(shown.length)[1]);
  }
  return html + topicVocab(fam.vocab) +
    (link ? '<p class="family-link"><a href="' + esc(link.href) + '">' + bi(link.de, link.en) + '</a></p>' : '');
}

/* ---------- common names ---------- */
// Cities with the same list share it. order: city ids in route order. The longest-used list comes first.
function nameLists(family, order) {
  const lists = new Map();
  for (const id of order) {
    if (!family[id]) continue;
    const popular = family[id].popular || {};
    const key = JSON.stringify(popular);
    if (!lists.has(key)) lists.set(key, { popular, cities: [] });
    lists.get(key).cities.push(id);
  }
  const out = [...lists.values()].sort((a, b) => b.cities.length - a.cities.length);
  for (const l of out) l.anchor = 'topic-names' + (out.length > 1 ? '-' + [...l.cities].sort()[0] : '');
  return out;
}

const UNITS = { '': null, 'Tel.-Einträge': 'telephone entries', Personen: 'people', Familien: 'families' };
const NO_RANKING = ['Eine belegte Top-10-Rangliste für diesen Ort liegt hier nicht vor.', 'A sourced top-10 ranking for this place is not available here.'];
const rankName = (n, name) => (n.rank != null ? n.rank + '. ' : '') + name;

function nameList(popular) {
  const names = popular.names || [];
  if (!names.length) return pair(popular.unavailableDe || NO_RANKING[0], popular.unavailableEn || NO_RANKING[1]);
  let html = '';
  if (names.some(n => n.count > 0)) {
    const unit = String(popular.countUnit || '').trim();
    if (!Object.prototype.hasOwnProperty.call(UNITS, unit)) throw new Error('Family names: unknown count unit "' + unit + '" (lib/families.js UNITS)');
    if (unit) html += '<p class="chart-unit">' + bi('Anzahl: ' + unit, 'Count: ' + UNITS[unit]) + '</p>';
    html += chart(names.filter(n => n.count != null).map(n => ({ de: rankName(n, n.name), en: rankName(n, n.nameEn || n.name), value: n.count, color: '#0f766e' })), '');
  }
  html += '<ol class="name-ranks">' + names.map(n => '<li><h3>' + esc(rankName(n, '')) + marked(n.name) +
    (n.nameEn && n.nameEn !== n.name ? ' <span class="en-label" lang="en">(' + esc(n.nameEn) + ')</span>' : '') + '</h3>' +
    pair(n.originDe, n.originEn) + pair(n.noteDe, n.noteEn) + '</li>').join('\n') + '</ol>';
  return html + source({ name: popular.srcName, year: popular.year, url: popular.srcUrl, scope: popular.scope || 'national',
    noteDe: popular.noteDe, noteEn: popular.noteEn });
}

const SHOWN_PLACES = 3;
function listTitle(list, cities, several) {
  if (!several) return ['Die häufigsten Namen', 'The most common names'];
  const first = list.cities.slice(0, SHOWN_PLACES), rest = list.cities.length - first.length;
  return ['Liste für ' + first.map(id => cities[id].name).join(', ') + (rest ? ' und ' + rest + ' weitere' : ''),
    'List for ' + first.map(id => cities[id].nameEn).join(', ') + (rest ? ' and ' + rest + ' more' : '')];
}

// The home page's section; each list is a topic that site.js opens when the address names it.
function commonSection(family, order, cities) {
  const lists = nameLists(family, order);
  if (!lists.length) return '';
  const several = lists.length > 1;
  return '<section class="family-names" aria-labelledby="family-names-h"><h2 id="family-names-h">' + bi('Häufige Familiennamen', 'Common family names') + '</h2>\n' +
    lists.map(list => {
      const [de, en] = listTitle(list, cities, several);
      const p = list.popular;
      const places = several ? '<p class="family-places">' + bi('Gilt für', 'Applies to') + ': ' +
        list.cities.map(id => '<a href="' + id + '.html">' + bi(cities[id].name, cities[id].nameEn) + '</a>').join(' ') + '</p>' : '';
      return '<details class="topic" id="' + list.anchor + '"><summary><span lang="de">' + esc(de) + '</span> <span class="en-label" lang="en">' + esc(en) + '</span></summary>\n' +
        pair(p.scopeLabelDe, p.scopeLabelEn) + places + nameList(p) + '\n</details>';
    }).join('\n') + '\n</section>\n';
}

module.exports = { familySource, sourced, hiddenCount, readableSource, pageName, cityTopic, nameLists, commonSection };
