'use strict';
// The sections of a place page. Every branch and caveat of js/app.js's renderers is here.
const { esc, bi, speak, pair, h3, note } = require('./html');
const { birthYears } = require('./birth');

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const reveal = '<button class="reveal" type="button" data-action="reveal" aria-expanded="false" aria-label="Englisch zeigen · Reveal English" hidden>EN</button>';
const stopBtn = '<button type="button" data-action="stop">■ ' + bi('Stopp', 'Stop') + '</button>';

/* ---------- conversation ---------- */
function conversation(place, speakerEn) {
  const all = place.conversations || { A1: place.conversation };
  const blocks = LEVELS.map(lv => {
    const c = all[lv] || all.A1;
    const lines = c.lines.map((l, i) => {
      if (!Object.prototype.hasOwnProperty.call(speakerEn, l.who)) throw new Error('No English gloss for speaker "' + l.who + '" (lib/speakers.js)');
      const gloss = speakerEn[l.who];
      return '<li class="line"><span class="speaker"><span lang="de">' + esc(l.who) + '</span>' +
        (gloss !== l.who ? ' <span class="en-label" lang="en">· ' + esc(gloss) + '</span>' : '') + '</span>' +
        '<p class="de" lang="de">' + esc(l.de) + '</p><p class="en" lang="en">' + esc(l.en) + '</p>' +
        '<button type="button" data-action="play-line" aria-label="Zeile ' + (i + 1) + ' abspielen · Play line ' + (i + 1) + '">▶</button>' + reveal + '</li>';
    }).join('\n');
    const vocab = c.vocab.map(v => '<li class="vocab-item"><span class="de" lang="de">' + esc(v.de) + '</span><span class="en" lang="en">' + esc(v.en) + '</span>' +
      '<button type="button" data-action="play-word" aria-label="Wort abspielen · Play word: ' + esc(v.de) + '">▶</button>' + reveal + '</li>').join('\n');
    return '<div class="conv" data-level="' + lv + '"' + (lv === 'A1' ? '' : ' hidden') + '>' +
      '<h2 class="conv-title" lang="de">' + esc(c.title) + '</h2><p class="conv-title-en" lang="en">' + esc(c.titleEn) + '</p>\n' +
      '<button type="button" data-action="play-all">▶ ' + bi('Dialog abspielen', 'Play dialogue') + '</button>' + stopBtn + '\n' +
      '<ol class="dialogue">\n' + lines + '\n</ol>\n' +
      '<h3 class="vocab-title">' + bi('Wortschatz', 'Vocabulary') + '</h3>\n<ul class="vocab">\n' + vocab + '\n</ul></div>';
  }).join('\n');
  return '<section id="conversation" aria-label="Gespräch · Conversation">\n' +
    '<div class="conv-tools"><button id="english-toggle" type="button" data-action="english-toggle" aria-pressed="false">Englisch zeigen · Show English</button></div>\n' +
    blocks + '\n<p id="speech-status" role="status"></p>\n</section>';
}

/* ---------- shared parts ---------- */
// The pages a text rests on (its data's `sources`), shown under it. Not p.source, which names a figure's
// source and scope.
function textSources(list) {
  if (!list || !list.length) return '';
  return '<p class="text-source"><span lang="de">Quellen</span> · Sources: ' + list.map(s =>
    '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a>' + (s.year ? ' (' + esc(s.year) + ')' : '')).join(' · ') + '</p>';
}
function item(img, it, again) {
  return '<article class="item">' + (it.img ? img(it.img, it.name + (it.en && it.en !== it.name ? ' (' + it.en + ')' : ''), again ? { cls: 'topic-photo', sizes: '(min-width: 800px) 720px, 92vw', again } : { sizes: '(min-width: 700px) 340px, 92vw' }) : '') +
    '<h3>' + bi(it.name, it.en) + '</h3>' + pair(it.noteDe, it.note) + textSources(it.sources) + '</article>';
}
function topicVocab(list) {
  if (!list || !list.length) return '';
  return '<h3 class="vocab-title">' + bi('Wortschatz', 'Vocabulary') + '</h3><ul class="vocab topic-vocab">' +
    list.map(v => '<li class="vocab-item"><span class="de" lang="de">' + esc(v.de) + '</span> <span class="en" lang="en">' + esc(v.en) + '</span></li>').join('') + '</ul>';
}
const SCOPES = { city: ['Stadtwert', 'city figure'], state: ['Landeswert', 'state figure'], region: ['Regionswert', 'region figure'], national: ['Bundeswert', 'national figure'], overview: ['Überblick', 'overview'],
  province: ['Provinzwert', 'province figure'],
  'party-list vote share': ['Stimmenanteile der Parteilisten', 'party-list vote share'],
  'share of seats won (single-member districts; no party-list ballot)': ['Anteil gewonnener Sitze (Direktwahlkreise, keine Parteilisten)', 'share of seats won (single-member districts; no party-list ballot)'],
  'Kowloon Class A (<40 m²)': ['Kowloon, Klasse A (unter 40 m²)', 'Kowloon Class A (<40 m²)'],
  'Macao SAR residential': ['Wohnimmobilien in der Sonderverwaltungszone Macau', 'Macao SAR residential'],
  'Kiel-Meimersdorf': ['Kiel-Meimersdorf', 'Kiel-Meimersdorf'],
  Trentino: ['Trentino', 'Trentino'],
  france: ['Wert für ganz Frankreich', 'figure for all of France'],
  agglomeration: ['Wert für den ganzen Großraum', 'figure for the whole metropolitan area']
};
function source(s) {
  if (!s) return '';
  if (s.scope && !Object.prototype.hasOwnProperty.call(SCOPES, s.scope)) throw new Error('Source "' + s.name + '": unknown scope "' + s.scope + '"');
  const sc = SCOPES[s.scope || 'national'];
  const name = s.url ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a>' : esc(s.name);
  return '<p class="source"><span lang="de">Quelle</span> · Source: ' + name + (s.year ? ' (' + esc(s.year) + ')' : '') + ' — ' + bi(sc[0], sc[1]) +
    (s.noteDe ? '<br><span lang="de">' + esc(s.noteDe) + '</span>' : '') +
    (s.noteEn ? '<br><span lang="en">' + esc(s.noteEn) + '</span>' : '') + '</p>';
}
// German figures: 8.266 and 1.234,5
const germanNumber = v => { const [int, dec] = String(v).split('.'); return int.replace(/\B(?=(\d{3})+$)/g, '.') + (dec ? ',' + dec : ''); };
function chart(items, unit) {
  const max = Math.max(...items.map(i => i.value || 0), 0) || 1;
  return '<div class="chart">' + items.map(i => '<div class="bar-row"><span class="bar-label">' + bi(i.de, i.en) + '</span>' +
    '<div class="bar" aria-hidden="true"><span style="width:' + (i.value ? Math.max(2, Math.round(100 * i.value / max)) : 0) + '%' +
    (i.color ? ';background:' + esc(i.color) : '') + '"></span></div><span class="bar-value">' + esc(germanNumber(i.value)) + esc(unit) + '</span></div>').join('') + '</div>';
}
const lifePhoto = (img, src, d, e) => src ? img(src, d + (e && e !== d ? ' (' + e + ')' : ''), { cls: 'topic-photo', sizes: '(min-width: 800px) 720px, 92vw' }) : '';
const groupItems = groups => groups.map(g => ({ de: g.de, en: g.en, value: g.pct, color: '#7c3aed' }));

/* ---------- city life ---------- */
// A heading with a unit. The data's unit may be English ("/mo") or hold both languages ("A · B"):
// German text gets the German form, and the English label then names the English one.
function unitHeading(de, en, unit) {
  const [first, second] = String(unit).split(' · ');
  const german = first.replace(/\/mo\b/, '/Monat');
  return h3(de + ' (' + german + ')', german === unit ? en : en + ' (' + (second || first) + ')');
}
function culture(c, img) {
  return lifePhoto(img, c.img, 'Kultur', 'Culture') + pair(c.leadDe, c.leadEn) +
    h3('Mainstream', 'Mainstream') + pair(c.mainstreamDe, c.mainstreamEn) +
    h3('Subkultur', 'Subculture') + pair(c.subDe, c.subEn) + textSources(c.sources) + topicVocab(c.vocab);
}

function politics(p, img) {
  const head = lifePhoto(img, p.img, 'Rathaus / Politik', 'City hall / politics') + pair(p.rulesDe, p.rulesEn) + pair(p.leaningDe, p.leaningEn) + textSources(p.sources) +
    (p.electionLabelDe || p.electionLabelEn ? h3(p.electionLabelDe || p.electionLabelEn, p.electionLabelEn) : '');
  if (p.mode === 'diagram' && p.structure && p.structure.length) {
    return head + note('Sachliche Verwaltungsstruktur — keine erfundenen Wahlergebnisse.', 'Factual administrative structure — no invented election results.') +
      '<ol class="edu-path structure">' + p.structure.map(s => '<li>' + bi(s.de, s.en) + '</li>').join('') + '</ol>' +
      source({ name: p.srcName || p.electionSrcName, year: p.electionYear, url: p.srcUrl || p.electionSrcUrl, scope: 'overview',
        noteDe: 'Lernmodul-Übersicht, keine Stimmenanteile.', noteEn: 'Learning-module overview, not vote shares.' }) +
      topicVocab(p.vocab);
  }
  return head +
    note(p.chartNoteDe || 'Landeswahl (nicht Kommunalwahl) — Stimmenanteile der stärksten Parteien.', p.chartNoteEn || 'State election (not municipal) — vote shares of the strongest parties.') +
    chart((p.results || []).map(r => ({ de: r.de, en: r.en, value: r.pct, color: r.color })), ' %') +
    source({ name: p.electionSrcName, year: p.electionYear, url: p.electionSrcUrl, scope: p.electionScope || 'state',
      noteDe: p.srcNoteDe || 'Stand laut Liste der letzten Landtagswahlergebnisse (Wikipedia, amtliche Ergebnisse).',
      noteEn: p.srcNoteEn || 'Per the list of latest state election results (Wikipedia, official results).' }) +
    topicVocab(p.vocab);
}

const NO_SHARES = ['Keine belegte Prozentverteilung hinterlegt.', 'No sourced percentage breakdown stored.'];
function people(p, img) {
  const titleDe = p.titleDe || 'Bevölkerung (Staatsangehörigkeit)', titleEn = p.titleEn || 'Population by nationality';
  const head = lifePhoto(img, p.img, 'Stadtbild', 'City scene') + pair(p.leadDe, p.leadEn) + textSources(p.sources) + h3(titleDe, titleEn);
  const groups = p.groups && p.groups.length ? p.groups : null;
  if (p.mode === 'unavailable') return head + note(p.noteDe || NO_SHARES[0], p.noteEn || NO_SHARES[1]) + topicVocab(p.vocab);
  if (p.mode === 'ethnicity' || p.mode === 'race_ethnicity') {
    return head + (groups
      ? chart(groupItems(groups), ' %') + source({ name: p.srcName, year: p.year, url: p.srcUrl, scope: p.scope, noteDe: p.groupsNoteDe, noteEn: p.groupsNoteEn })
      : note(p.groupsNoteDe || NO_SHARES[0], p.groupsNoteEn || NO_SHARES[1])) + topicVocab(p.vocab);
  }
  const nationals = p.germanPct != null ? [p.germanPct, 'Deutsche', 'German nationals']
    : p.spanishPct != null ? [p.spanishPct, 'Spanier', 'Spanish nationals']
      : p.italianPct != null ? [p.italianPct, 'Italiener', 'Italian nationals'] : [p.localPct, 'Deutsche', 'German nationals'];
  const bars = [{ de: p.localLabelDe || nationals[1], en: p.localLabelEn || nationals[2], value: nationals[0], color: '#1e40af' },
    // uk counts people born abroad, not foreign nationals, and says so
    { de: p.foreignLabelDe || 'Ausländer', en: p.foreignLabelEn || 'Foreign nationals', value: p.foreignPct, color: '#d9a521' }];
  return head + chart(bars, ' %') +
    source({ name: p.srcName, year: p.year, url: p.srcUrl, scope: p.scope,
      noteDe: 'Kategorien wie in der amtlichen Statistik (keine „Rassen“-Gruppen).', noteEn: 'Categories as in official statistics (not “racial” groups).' }) +
    (groups ? h3('Häufige Staatsangehörigkeiten', 'Common nationalities') + chart(groupItems(groups), ' %') : '') +
    pair(p.groupsNoteDe, p.groupsNoteEn) + (groups && p.groupsSrc ? '<p class="source">' + esc(p.groupsSrc) + '</p>' : '') + topicVocab(p.vocab);
}

// isGermany: a German city without its own purchase price shows the Germany-wide figures.
function housing(h, img, isGermany) {
  const head = lifePhoto(img, h.img, 'Wohnen', 'Housing') + pair(h.leadDe, h.leadEn) + textSources(h.sources);
  const buyApt = h.buyAptPerSqm || h.buyPerSqm;
  const unit = h.chartUnit != null ? h.chartUnit : ' €';
  const buyUnit = h.buyChartUnit != null ? h.buyChartUnit : ' €';
  const buyHeading = unitHeading('Kaufpreise', 'Purchase prices', h.buyUnit || '€/m²');
  const unavailable = (de, en) => note(h.unavailableDe || de, h.unavailableEn || en);
  // uk: rent per month and average sale prices in pounds, never per m² (the *PerSqm keys hold whole prices)
  if (h.rentMonthlyGbp != null) {
    const prices = [{ de: h.buyLabelDe, en: h.buyLabelEn, value: buyApt, color: '#1e40af' }];
    if (h.buyHousePerSqm) prices.push({ de: h.buyHouseLabelDe, en: h.buyHouseLabelEn, value: h.buyHousePerSqm, color: '#46962b' });
    return head + unitHeading('Miete', 'Rent', h.rentUnit) +
      chart([{ de: h.rentLabelDe, en: h.rentLabelEn, value: h.rentMonthlyGbp, color: '#b3261e' }], ' £') + source(h.rentSrc) +
      h3('Kaufpreise (Durchschnitt in £)', 'Purchase prices (average, £)') + chart(prices, ' £') + source(h.buySrc) + topicVocab(h.vocab);
  }
  if ((h.mode === 'note' || h.rentColdPerSqm == null) && !buyApt) {
    return head + unavailable('Keine belegte Zahl aus unseren Quellen vorhanden.', 'No sourced figure is available in our sources here.') + topicVocab(h.vocab);
  }
  if (h.rentColdPerSqm == null) {
    return head + unavailable('Keine belegte Mietzahl aus unseren Quellen vorhanden.', 'No sourced rent figure is available in our sources here.') +
      buyHeading + chart([{ de: h.buyLabelDe || 'Kaufpreis Angebot', en: h.buyLabelEn || 'Asking purchase price', value: buyApt, color: '#1e40af' }], buyUnit) +
      source(h.buySrc) + topicVocab(h.vocab);
  }
  let html = head + unitHeading('Miete', 'Rent', h.rentUnit || '€/m²') +
    chart([{ de: h.rentLabelDe || 'Angebotsmiete', en: h.rentLabelEn || 'Asking rent', value: h.rentColdPerSqm, color: '#b3261e' }], unit) + source(h.rentSrc);
  if (buyApt) {
    // A single figure keeps the data's own label (e.g. asking price); with a house price both are existing homes.
    const bars = [h.buyHousePerSqm
      ? { de: 'Eigentumswohnung Bestand', en: 'Existing apartment', value: buyApt, color: '#1e40af' }
      : { de: h.buyLabelDe || 'Eigentumswohnung Bestand', en: h.buyLabelEn || 'Existing apartment', value: buyApt, color: '#1e40af' }];
    if (h.buyHousePerSqm) bars.push({ de: 'Einfamilienhaus Bestand', en: 'Existing house', value: h.buyHousePerSqm, color: '#46962b' });
    html += buyHeading + chart(bars, buyUnit) + source(h.buySrc) +
      (h.buyHousePerSqm || h.noHouseNote ? '' : note('Ein Haus-Kaufpreis €/m² ist in dieser Quelle für die Stadt nicht ausgewiesen.', 'A house purchase price €/m² is not given for this city in this source.'));
  } else if (isGermany && !h.skipNationalCompare) {
    html += h3('Miete im Vergleich (€/m²)', 'Rent comparison') +
      chart([{ de: 'Stadt Angebotsmiete', en: 'City asking rent', value: h.rentColdPerSqm, color: '#b3261e' },
        { de: 'Deutschland Angebotsmiete', en: 'Germany asking rent', value: h.nationalRentPerSqm || 0, color: '#6b7280' }], ' €') + source(h.nationalRentSrc) +
      h3('Kaufpreise bundesweit (€/m²)', 'Purchase prices (Germany-wide)') +
      note('Für diese Stadt liegt hier kein verlässlicher Stadtwert für Kaufpreise vor. Die Grafik zeigt deshalb bundesweite Angebotspreise (nicht den Stadtwert).', 'No reliable city purchase-price figure is available here. The chart therefore shows Germany-wide asking prices (not a city value).') +
      chart([{ de: 'DE Wohnung Bestand', en: 'DE existing apartment', value: h.nationalBuyApt || 0, color: '#1e40af' },
        { de: 'DE Haus Bestand', en: 'DE existing house', value: h.nationalBuyHouse || 0, color: '#46962b' }], ' €') + source(h.buySrc);
  } else {
    html += note('Kaufpreise für diese Stadt sind hier nicht als belegte Stadtzahl ausgewiesen.', 'Purchase prices for this city are not shown as a sourced city figure here.');
  }
  return html + topicVocab(h.vocab);
}

function education(e, img) {
  return lifePhoto(img, e.img, 'Bildung', 'Education') + pair(e.leadDe, e.leadEn) +
    h3('Bildungsweg', 'Education path') + '<ol class="edu-path">' + (e.path || []).map(s => '<li>' + bi(s.de, s.en) + '</li>').join('') + '</ol>' +
    pair(e.noteDe, e.noteEn) + textSources(e.sources) +
    h3('Hochschulen vor Ort', 'Local universities') + '<ul class="uni-list">' + (e.unis || []).map(u => '<li>' + bi(u.de, u.en) + '</li>').join('') + '</ul>' +
    topicVocab(e.vocab);
}

/* ---------- famous people ---------- */
const FIELDS = {
  science: ['Wissenschaft / Mathematik', 'Science / mathematics', '#1d4ed8'],
  art: ['Kunst', 'Art', '#b3261e'],
  politics: ['Politik', 'Politics', '#047857'],
  military: ['Militär', 'Military', '#92400e']
};
const birthYear = p => parseInt((String(p.years || '').match(/-?\d+/) || [0])[0], 10);
// Some cities have one unnamed period: a label instead of years.
const spanHeading = s => s.start === undefined ? bi(s.labelDe, s.labelEn) : esc(s.start) + '–' + esc(s.end);
// The data's "years" are life dates, or else the years of activity in the city. The latter get a label: the
// first year is not the birth year of the biography. A death year ("died 1613") or a biography without a
// birth year stays as it is.
function yearsLabel(p) {
  const years = '<strong>' + esc(p.years) + '</strong>';
  const first = Number((String(p.years).match(/\d+/) || [])[0]), born = birthYears(p);
  if (/^d/.test(p.years) || !born.length || born.includes(first)) return years;
  return '<span lang="de">aktiv: </span>' + years + ' <span class="en-label" lang="en">· active</span>';
}
// What a person had to do with the city, as data's "link" says it; "born" and "lived" come from today's site.
const LINKS = {
  born: ['geboren', 'born'],
  lived: ['gelebt', 'lived'],
  linked: ['mit Bezug zur Stadt', 'linked to the city'],
  travelled: ['bereiste die Stadt', 'travelled here'],
  exiled: ['hierher verbannt', 'exiled here'],
  founded: ['an der Gründung beteiligt', 'involved in its founding'],
  fought: ['hier gekämpft', 'fought here'],
  defended: ['verteidigte die Stadt', 'defended the city'],
  worked: ['hier gearbeitet', 'worked here'],
  studied: ['hier studiert', 'studied here'],
  ruled: ['hier regiert', 'ruled here'],
  honoured: ['hier geehrt', 'honoured here']
};
function link(p) {
  if (!Object.prototype.hasOwnProperty.call(LINKS, p.link)) throw new Error('Famous person "' + p.name + '": unknown link "' + p.link + '"');
  return bi(...LINKS[p.link]);
}
function famous(f, img) {
  // newest first, whichever way round the data is stored; a period without years goes last
  const first = s => s.start === undefined ? -Infinity : Number(s.start);
  const spans = f.spans.slice().sort((a, b) => first(a) === first(b) ? 0 : first(b) - first(a));
  const counts = f.fieldCounts || {};
  // a filter button only for fields that have people; the "By field" chart keeps its 0 rows
  const used = new Set(f.spans.flatMap(s => s.people.map(p => p.field)));
  const filter = [['all', 'Alle', 'All']].concat(Object.keys(FIELDS).filter(k => used.has(k)).map(k => [k, FIELDS[k][0], FIELDS[k][1]]))
    .map(x => '<button type="button" data-action="field" data-field="' + x[0] + '" aria-pressed="' + (x[0] === 'all') + '">' + bi(x[1], x[2]) + '</button>').join('');
  const person = p => {
    const fl = FIELDS[p.field] || [p.field, p.field];
    return '<article class="person" data-fields="' + esc(p.field) + '">' +
      (p.img ? img(p.img, p.name, { sizes: '120px', optional: '<span class="placeholder" aria-hidden="true">' + esc(p.name.slice(0, 1)) + '</span>' })
        : '<span class="placeholder" aria-hidden="true">' + esc(p.name.slice(0, 1)) + '</span>') +
      '<h4 lang="de">' + esc(p.name) + '</h4>' +
      '<p class="meta">' + yearsLabel(p) + ' · ' + bi(fl[0], fl[1]) + ' · ' + link(p) + '</p>' +
      pair(p.aboutDe, p.aboutEn) +
      (p.sources && p.sources.length ? textSources(p.sources)
        : p.source ? '<p class="source"><a href="' + esc(p.source) + '" target="_blank" rel="noopener" aria-label="Quelle · Source: ' + esc(p.name) + '">Quelle · Source</a></p>' : '') +
      '</article>';
  };
  // Neighbouring empty periods without their own note are shown as one, with today's wording.
  const groups = [];
  for (const s of spans) {
    const silent = !s.people.length && !s.noteDe && !s.noteEn;
    const last = groups[groups.length - 1];
    if (silent && last && last.silent) {
      last.start = Math.min(last.start, s.start);
      last.end = Math.max(last.end, s.end);
    } else groups.push({ start: s.start, end: s.end, labelDe: s.labelDe, labelEn: s.labelEn, people: s.people, silent,
      noteDe: silent ? 'Für diese Zeiträume sind keine dokumentierten berühmten Persönlichkeiten mit einem belegten Bezug zu dieser Stadt aufgeführt.' : s.noteDe,
      noteEn: silent ? 'No documented famous people with a verified link to this city are listed for these periods.' : s.noteEn });
  }
  const sections = groups.map(s => '<section class="span"><h3>' + spanHeading(s) + '</h3>' +
    (s.noteDe ? '<p class="span-note" lang="de">' + esc(s.noteDe) + '</p>' : '') +
    (s.noteEn ? '<p class="span-note" lang="en">' + esc(s.noteEn) + '</p>' : '') +
    s.people.slice().sort((a, b) => birthYear(b) - birthYear(a)).map(person).join('\n') + '</section>').join('\n');
  return '<p>' + bi('Zeitstrahl ab', 'timeline from') + ' <strong>' + esc(f.startYear) + '</strong> · ' + bi('neueste zuerst', 'newest first') + '</p>' +
    pair(f.leadDe, f.leadEn) + topicVocab(f.vocab) +
    h3('Nach Gebiet', 'By field') +
    chart(Object.keys(FIELDS).map(k => ({ de: FIELDS[k][0], en: FIELDS[k][1], value: counts[k] || 0, color: FIELDS[k][2] })), '') +
    h3('Personen je besetztem Zeitraum (alle Gebiete)', 'People per occupied span, all fields') +
    chart(spans.filter(s => s.people.length).map(s => s.start === undefined
      ? { de: s.labelDe, en: s.labelEn, value: s.people.length }
      : { de: s.start + '–' + s.end, en: '', value: s.people.length }), '') +
    '<div class="field-filter" role="group" aria-label="Gebiet filtern · Filter by field">' + filter + '</div>\n' + sections;
}

module.exports = { LEVELS, chart, source, textSources, topicVocab, conversation, item, culture, politics, people, housing, education, famous };
