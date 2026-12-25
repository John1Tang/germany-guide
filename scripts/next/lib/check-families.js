'use strict';
// check.js's family-name checks. Kept apart from lib/families.js on purpose: the grouping, what counts as
// sourced and the list ids are worked out again here. h: check.js's page helpers.

// where the raw data is, for the replay of the corrections
const familyFile = (cc) => [`js/${cc === 'de' ? '' : `${cc === 'cn' ? 'china' : cc}-`}family-names.js`, `GG_${cc === 'de' ? '' : `${cc.toUpperCase()}_`}FAMILY_NAMES`];

// an address as visible text: a scheme, percent escapes, or host/path without a scheme
const RAW_URL = /https?:\/\/|%[0-9A-F]{2}|(?:[a-z\d-]+\.)+[a-z]{2,}\/[^\s)]/i;

function lists(C) {
  const found = new Map();
  for (const slug of C.route) {
    if (!C.FAMILY[slug]) continue;
    const popular = C.FAMILY[slug].popular || {};
    const key = JSON.stringify(popular);
    if (!found.has(key)) found.set(key, { popular, cities: [] });
    found.get(key).cities.push(slug);
  }
  const out = [...found.values()];
  for (const l of out) l.anchor = `topic-names${out.length > 1 ? `-${[...l.cities].sort()[0]}` : ''}`;
  return out;
}

function noRawUrl(h, where, el) {
  const m = el && RAW_URL.exec(h.visible(el));
  if (m) h.fail(where, `raw address as text: "${h.visible(el).slice(Math.max(0, m.index - 30), m.index + 60)}"`);
}
const linksOf = (h, el) => h.all(el, 'a').map((a) => a.attrs.href);

function checkCityFamilies(h, C, where, doc, slug, tvocab) {
  const w = `${where} #topic-family`;
  const topic = h.one(doc, 'details#topic-family');
  if (!topic) return h.fail(w, 'topic missing');
  noRawUrl(h, w, topic);
  const fam = C.FAMILY[slug];
  const has = (str) => { if (str && !h.visible(topic).includes(h.norm(str))) h.fail(w, `missing text: "${str.slice(0, 80)}"`); };
  const say = (el, de, en) => { h.speakIn(w, el, 'de', de); h.speakIn(w, el, 'en', en); };
  if (!fam) return has('Für diese Stadt ist noch kein Familiennamen-Abschnitt hinterlegt.');
  // a sourced country shows every family, each with all of its `sources`
  const all = !!C.config.sourced;
  const web = (u) => /^https?:\/\/\S+$/.test(u || '');
  const want = (fam.powerful || []).filter((p) => all || web(p.source) || (p.sources || []).some((s) => web(s.url)));
  // the leads are a per-country template and are not shown; without a family there is only one sentence
  for (const lead of [fam.leadDe, fam.leadEn]) if (lead && h.visible(topic).includes(h.norm(lead))) h.fail(w, `template lead is shown: "${lead.slice(0, 60)}"`);
  tvocab('family', want.length ? fam.vocab : []);
  const cards = h.all(topic, 'article.family');
  if (cards.length !== want.length) h.fail(w, `${cards.length} family cards, data has ${want.length} families with a source`);
  want.forEach((p, i) => {
    const card = cards[i];
    if (!card || h.visible(h.one(card, 'h3')) !== h.norm(p.name)) return h.fail(w, `card ${i + 1} should be "${p.name}"`);
    say(card, p.originDe, p.originEn);
    say(card, p.aboutDe, p.aboutEn);
    if (all) h.checkTextSources(C, `${w} ${p.name}`, card, p.sources);
    else if (!p.source && p.sources && p.sources.length) {
      const links = linksOf(h, h.one(card, 'p.text-source'));
      if (links.join(' ') !== p.sources.map((s) => s.url).join(' ')) h.fail(w, `${p.name}: source links are [${links.join(' ').slice(0, 120)}], want the family's sources`);
    } else if (linksOf(h, h.one(card, 'p.family-source'))[0] !== p.source) h.fail(w, `${p.name}: source link missing or not first: ${p.source.slice(0, 100)}`);
  });
  if (!want.length) say(topic, fam.powerfulUnavailableDe || 'Für diese Stadt haben wir noch keine Familie mit guter Quelle gefunden.',
    fam.powerfulUnavailableEn || 'We have not yet found a well-sourced family for this city.');
  else if (want.length < 5) say(topic, fam.powerfulNoteDe, fam.powerfulNoteEn);
  // nothing else: two texts per family's origin and description, plus the sentence or the data's note
  const texts = want.reduce((n, p) => n + [p.originDe, p.originEn, p.aboutDe, p.aboutEn].filter(Boolean).length, 0) +
    (!want.length ? 2 : want.length < 5 ? [fam.powerfulNoteDe, fam.powerfulNoteEn].filter(Boolean).length : 0);
  const shown = h.all(topic, 'p.speak-text').length;
  if (shown !== texts) h.fail(w, `${shown} texts, want ${texts}`);
  const list = lists(C).find((l) => l.cities.includes(slug));
  const href = linksOf(h, h.one(topic, 'p.family-link'));
  if (href.join() !== `index.html#${list.anchor}`) h.fail(w, `link to the common names is [${href}], want index.html#${list.anchor}`);
}

function checkHomeFamilies(h, C, where, doc) {
  const want = lists(C);
  if (!want.length) return;
  const section = h.one(doc, 'section.family-names');
  if (!section) return h.fail(where, 'section.family-names missing');
  noRawUrl(h, where, section);
  const found = h.all(doc, 'details').filter((d) => /^topic-names/.test(d.attrs.id || ''));
  if (found.length !== want.length) h.fail(where, `${found.length} common-name lists, data has ${want.length}`);
  for (const l of want) {
    const w = `${where} #${l.anchor}`;
    const box = h.one(section, `details#${l.anchor}`);
    if (!box) { h.fail(w, 'list missing'); continue; }
    const p = l.popular;
    const names = p.names || [];
    const say = (el, de, en) => { h.speakIn(w, el, 'de', de); h.speakIn(w, el, 'en', en); };
    say(box, p.scopeLabelDe, p.scopeLabelEn);
    const ol = h.one(box, 'ol.name-ranks');
    const items = ol ? h.all(ol, 'li') : [];
    if (items.length !== names.length) h.fail(w, `${items.length} names, data has ${names.length}`);
    names.forEach((n, i) => {
      const li = items[i];
      const title = li ? h.visible(h.one(li, 'h3')) : '';
      if (!title.startsWith(h.norm(`${n.rank != null ? `${n.rank}. ` : ''}${n.name}`))) return h.fail(w, `name ${i + 1} should be ${n.rank}. ${n.name}`);
      if (n.nameEn && n.nameEn !== n.name && !title.includes(n.nameEn)) h.fail(w, `${n.name} lacks "${n.nameEn}"`);
      say(li, n.originDe, n.originEn);
      say(li, n.noteDe, n.noteEn);
      h.checkTextSources(C, `${w} ${n.name}`, li, n.sources);
    });
    const counts = names.some((n) => n.count > 0) ? names.filter((n) => n.count != null).map((n) => h.german(n.count)) : [];
    const shown = h.all(box, 'div.bar-row').map((r) => h.visible(h.one(r, 'span.bar-value')));
    if (shown.join() !== counts.join()) h.fail(w, `chart values are [${shown}], data gives [${counts}]`);
    if (!names.length) {
      // a sourced country says why there is no list, and on which pages that rests
      if (C.config.sourced) {
        say(box, p.unavailableDe || 'Eine belegte Top-10-Rangliste für diesen Ort liegt hier nicht vor.',
          p.unavailableEn || 'A sourced top-10 ranking for this place is not available here.');
        h.checkTextSources(C, `${w} list`, box, p.sources);
      }
      continue;
    }
    const src = h.one(box, 'p.source');
    const text = h.visible(src);
    if (!linksOf(h, src).includes(p.srcUrl)) h.fail(w, `source link missing: ${p.srcUrl}`);
    for (const s of [p.srcName, p.year && `(${p.year})`, p.noteDe, p.noteEn]) if (s && !text.includes(h.norm(s))) h.fail(w, `source line lacks "${String(s).slice(0, 60)}"`);
    if (C.config.sourced) {
      // below the list's source line: the pages of popular.sources not linked there; the names' lines are theirs
      const rest = (p.sources || []).filter((s) => s.url !== p.srcUrl);
      const own = { ...box, kids: box.kids.filter((k) => k.tag !== 'ol') };
      if (rest.length) h.checkTextSources(C, `${w} list`, own, rest);
      else if (h.all(own, 'p.text-source').length) h.fail(w, 'a source line below the list, but no further source in the data');
    }
    if (want.length > 1) {
      const places = linksOf(h, h.one(box, 'p.family-places')).join();
      const cities = l.cities.map((c) => `${c}.html`).join();
      if (places !== cities) h.fail(w, `places are [${places}], want [${cities}]`);
    }
  }
}

module.exports = { familyFile, checkCityFamilies, checkHomeFamilies };
