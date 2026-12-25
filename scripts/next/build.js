'use strict';
// Builds the pages of next/ from a country's data and its map in today's index.html (or config.svgFile).
// Usage: node scripts/next/build.js <cc|all> [--out <dir>] [--countries <dir>]
//   de      -> <out>/index.html, <out>/<slug>.html, <out>/state-<id>.html
//   others  -> <out>/<cc>/...              <out> defaults to next/
// Photos come from next/img/<cc>/manifest.json (srcset) when it exists.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { loadCountry, listCountries, speakerTable, ROOT } = require('./lib/data');
const { esc, bi, altFor, pair, h3, imageSize } = require('./lib/html');
const { simplifyShapes, parseRings } = require('./lib/geo');
const { addGraticule, fit } = require('./lib/graticule');
const { writeOut, plan, majorRank, addNeighbours, insetFrames } = require('./lib/labels');
const { neighbours } = require('./lib/neighbors');
const { colourRegions } = require('./lib/colors');
const S = require('./lib/sections');
const F = require('./lib/families');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const NEXT = path.join(ROOT, 'next');
const COUNTRIES = [['de', 'Deutschland', 'Germany'], ['cn', 'China', 'China'], ['us', 'USA', 'USA'], ['es', 'Spanien', 'Spain'],
  ['it', 'Italien', 'Italy'], ['ru', 'Russland', 'Russia'],
  ['uk', 'Vereinigtes Königreich', 'United Kingdom'], ['fr', 'Frankreich', 'France']];
const LEVEL_NAMES = {
  A1: 'Anfänger · Beginner', A2: 'Grundlagen · Elementary', B1: 'Mittelstufe · Intermediate',
  B2: 'Gute Mittelstufe · Upper intermediate', C1: 'Fortgeschritten · Advanced', C2: 'Annähernd muttersprachlich · Proficient'
};
const DISPUTED = ['Krim und Sewastopol sind international umstritten und hier wie bei Natural Earth beschriftet.',
  'Crimea and Sevastopol are internationally disputed and labelled here as in Natural Earth.'];
const summaryLabel = (d, e) => '<span lang="de">' + esc(d) + '</span> <span class="en-label" lang="en">' + esc(e) + '</span>';
const nameHeading = (d, e) => '<span lang="de">' + esc(d) + '</span>' + (e && e !== d ? ' <span class="en-label" lang="en">' + esc(e) + '</span>' : '');
const dir = cc => cc === 'de' ? '' : cc + '/';
const stateFile = id => 'state-' + id.toLowerCase() + '.html';
const isDisputed = state => /umstritten/.test(state.name);

// Two files with the same bytes are the same photo, whatever their names. Each file is read once a run.
const hashes = new Map();
function contentId(file) {
  if (!hashes.has(file)) hashes.set(file, crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'));
  return hashes.get(file);
}

/* ---------- one country's context ---------- */
function context(cc, opts) {
  const { config, DATA, LIFE, FAMOUS, FAMILY } = loadCountry(cc, opts);
  const out = opts.out;
  const pageDir = path.join(out, dir(cc));
  const rel = target => path.relative(pageDir, target).split(path.sep).join('/') || '.';
  let manifestFile = path.join(NEXT, 'img', cc, 'manifest.json');
  if (cc === 'de' && !fs.existsSync(manifestFile)) manifestFile = path.join(NEXT, 'img', 'manifest.json');
  const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, 'utf8')) : {};
  const missing = new Set();

  // A place page shows each photo (by file content) once, at its first place in reading order, so img() must be
  // called in that order. One exception (o.again): the cropped head photo appears again, large, in its own topic.
  // The home page repeats the start card's photo (site.js copies it from the card).
  let shown = null;
  const newPage = once => { shown = once ? new Set() : null; };

  // img(src, alt, {cls, sizes, eager, optional, again}) - src is the path used in the data
  function img(src, alt, o) {
    o = o || {};
    if (!src) return o.optional || ''; // some places have no photo
    const file = path.join(ROOT, src);
    if (!fs.existsSync(file)) { missing.add(src); return o.optional || ''; }
    if (shown) {
      const id = contentId(file);
      if (shown.has(id) && !o.again) return o.optional || '';
      shown.add(id);
    }
    const variants = manifest[src];
    const size = imageSize(file);
    let attrs = ' src="' + esc(rel(file)) + '"';
    if (variants && variants.length) {
      attrs += ' srcset="' + esc(variants.map(v => rel(path.join(NEXT, v.src)) + ' ' + v.w + 'w').join(', ')) + '" sizes="' + esc(o.sizes || '100vw') + '"';
    }
    return '<img' + (o.cls ? ' class="' + o.cls + '"' : '') + attrs + ' alt="' + esc(alt) + '"' +
      (size ? ' width="' + size[0] + '" height="' + size[1] + '"' : '') +
      (o.eager ? '' : ' loading="lazy"') + ' decoding="async">';
  }

  const speakerEn = speakerTable();
  return {
    cc, config, DATA, LIFE, FAMOUS, FAMILY, out, pageDir, rel, img, newPage, missing, speakerEn,
    siteName: config.siteName || config.nameEn + ' Guide',
    key: id => cc === 'de' ? id : cc + '/' + id,
    stateKey: id => (cc === 'de' ? '' : cc + '/') + 'state-' + id
  };
}

/* ---------- page frame ---------- */
function page(ctx, title, desc, bodyAttrs, body) {
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<title>' + esc(title) + '</title>\n' +
    '<meta name="description" content="' + esc(desc) + '">\n' +
    '<script>document.documentElement.classList.add(\'js\')</script>\n' +
    '<link rel="stylesheet" href="' + ctx.rel(path.join(ctx.out, 'site.css')) + '">\n' +
    '<script src="' + ctx.rel(path.join(ctx.out, 'site.js')) + '" defer></script>\n' +
    '</head>\n<body ' + bodyAttrs + '>\n' + body + '\n</body>\n</html>\n';
}

function header(ctx) {
  return '<header class="site-header"><a class="site-name" href="index.html">' + esc(ctx.siteName) + '</a>\n' +
    '<div class="level-picker" role="group" aria-label="Sprachniveau · Language level">' +
    S.LEVELS.map(lv => '<button class="level-btn" type="button" data-level="' + lv + '" aria-pressed="' + (lv === 'A1') +
      '" title="' + esc(lv + ' · ' + LEVEL_NAMES[lv]) + '">' + lv + '</button>').join('') +
    '</div></header>';
}

function footer(ctx) {
  // the resized copies' list covers every photo of the country, replaced ones too
  let credits = 'next/img/' + ctx.cc + '/ATTRIBUTION.md';
  if (!fs.existsSync(path.join(ROOT, credits))) credits = ctx.config.attribution || 'images/' + ctx.cc + '/ATTRIBUTION.md';
  if (!fs.existsSync(path.join(ROOT, credits))) {
    // images/ATTRIBUTION.md credits today's site, which does not have a noOldSite country
    if (!ctx.config.noOldSite) credits = 'images/ATTRIBUTION.md';
    else if (ctx.out !== NEXT) credits = 'next/img/' + ctx.cc + '/ATTRIBUTION.md'; // trial build: where the list will be
    else throw new Error(ctx.cc + ': no photo credits: write next/img/' + ctx.cc + '/ATTRIBUTION.md (photos.py) before building next/');
  }
  return '<footer class="site-footer">' +
    '<p><span lang="de">Die Dialoge sind eigene Beispiele auf den Niveaus A1–C2.</span> <span lang="en">Dialogues are original examples at levels A1–C2.</span></p>' +
    '<p><span lang="de">Fotos: Wikimedia Commons</span> · <span lang="en">Photos: Wikimedia Commons</span> — <a href="' + ctx.rel(path.join(ROOT, credits)) + '">' + bi('Bildnachweise', 'Image credits') + '</a></p>' +
    (ctx.config.noOldSite ? '' : '<p><a class="old-version" href="' + ctx.rel(path.join(ROOT, 'index.html')) + '#country=' + ctx.cc + '">' + bi('Bisherige Version', 'Previous version') + '</a></p>') +
    '</footer>';
}

/* ---------- the map ---------- */
// values copied from existing markup are already HTML-escaped
const attr = (s, n) => (new RegExp('\\s' + n + '="([^"]*)"').exec(s) || [])[1];

// Where the country's map is: in today's page, or a standalone SVG file of the same markup.
const mapFile = config => config.svgFile || 'index.html';

function mapSvg(ctx) {
  const { cc, config, DATA } = ctx;
  const html = read(mapFile(config));
  const at = html.indexOf('id="' + config.svg + '"');
  if (at < 0) throw new Error('No map #' + config.svg + ' in ' + mapFile(config));
  let svg = html.slice(html.lastIndexOf('<svg', at), html.indexOf('</svg>', at) + 6);
  if (config.prepareSvg) svg = config.prepareSvg(svg); // a map with other markup (uk)
  const viewBox = attr(svg, 'viewBox').trim().split(/\s+/).map(Number);

  const shapes = [];
  svg.replace(/<path\b[^>]*>/g, tag => {
    shapes.push({ d: attr(tag, 'd'), region: / class="state"/.test(tag), id: attr(tag, 'data-state') });
    return tag;
  });
  // the drawn neighbour land, each shape with its rings in svg units
  const land = [...((/<g class="neighbors"[\s\S]*?<\/g>/.exec(svg) || [''])[0]).matchAll(/<path\b[^>]*>/g)]
    .map(m => parseRings(attr(m[0], 'd')).map(r => r.map(p => [p[0] / 10, p[1] / 10])));
  land.lakes = /<g class="lakes"[^>]*>\s*<path\b/.test(svg);
  const simple = simplifyShapes(shapes, viewBox, config.tolerance || 0.5);
  let n = 0;
  svg = svg.replace(/<path\b[^>]*>(?:\s*<title>[\s\S]*?<\/title>\s*<\/path>)?/g, m => {
    const d = simple[n++];
    return d ? m.replace(/(\sd=")[^"]*"/, (x, start) => start + d + '"') : '';
  });

  const rings = regionRings(shapes);
  const fills = colourRegions(rings);
  const clean = s => s.replace(/ (tabindex|role|aria-label|data-color)="[^"]*"/g, '');
  const cities = {};
  let states = 0;
  svg = svg.replace(/<path\b[^>]*? class="state"[^>]*?(?:\/>|>[\s\S]*?<\/path>)/g, m => {
    const open = m.slice(0, m.indexOf('>') + 1);
    const id = attr(open, 'data-state');
    const state = DATA.states[id];
    if (!state) throw new Error(cc + ' map: unknown state ' + id);
    states++;
    return '<a href="' + stateFile(id) + '" data-place="' + ctx.stateKey(id) + '" aria-label="' + esc(altFor(state.name, state.nameEn)) + '">' +
      clean(open).replace(' class="state"', ' class="state" data-f="' + fills[id] + '"') + m.slice(open.length) + '</a>';
  });
  svg = svg.replace(/<g\b[^>]*? class="city"[^>]*>[\s\S]*?<\/g>/g, m => {
    const open = m.slice(0, m.indexOf('>') + 1);
    const slug = attr(open, 'data-city');
    const city = DATA.cities[slug];
    if (!city) throw new Error(cc + ' map: unknown city ' + slug);
    const dot = /<circle class="city-dot"[^>]*>/.exec(m)[0];
    cities[slug] = [Number(attr(dot, 'cx')), Number(attr(dot, 'cy'))];
    return '<a' + (slug === config.startCity ? ' class="is-start"' : '') + ' href="' + slug + '.html" data-place="' + ctx.key(slug) +
      '" aria-label="' + esc(altFor(city.name, city.nameEn)) + '">' + clean(open) + m.slice(open.length) + '</a>';
  });
  const wanted = [Object.keys(DATA.states).length, Object.keys(DATA.cities).length];
  if (states !== wanted[0] || Object.keys(cities).length !== wanted[1]) {
    throw new Error(cc + ' map has ' + states + ' states and ' + Object.keys(cities).length + ' cities, data has ' + wanted.join(' and '));
  }
  if (/tabindex=|role="button"/.test(svg)) throw new Error('Old focus attributes left in SVG');

  // On crowded maps the start city is drawn last, so that no neighbour covers its name.
  const dense = wanted[1] > 25;
  if (dense) {
    const start = /<a class="is-start"[\s\S]*?<\/a>/.exec(svg)[0];
    const end = svg.lastIndexOf('</a>') + 4;
    svg = (svg.slice(0, end) + '\n' + start + svg.slice(end)).replace(start, '');
  }

  const label = esc(altFor(config.mapDe || 'Karte', config.mapEn || 'Map'));
  const wide = viewBox[2] > viewBox[3] * 1.05;
  svg = svg.replace(/^<svg\b[^>]*>/, open => open
    .replace(/ hidden(="[^"]*")?(?=[ >])/, '')
    .replace(/aria-label="[^"]*"/, 'aria-label="' + label + '"')
    .replace('<svg', '<svg class="country-map' + (wide ? ' is-wide' : '') + (dense ? ' is-dense' : '') + '"' +
      (viewBox[2] > 800 ? ' style="--u:' + Math.round(viewBox[2] / 7.22) / 100 + '"' : '')))
    .replace(/\n[ \t]+/g, '\n').replace(/\n{2,}/g, '\n');
  const credit = mapCredit(ctx, /<p class="map-credit" id="map-credit">([\s\S]*?)<\/p>/.exec(read('index.html'))[1].trim(), land.lakes);
  const near = config.graticule ? neighbours(config, viewBox, land, Object.values(rings), insetFrames(svg)) : null;
  svg = addNeighbours(writeOut(svg, DATA.states), viewBox, near);
  const names = plan(svg, viewBox, cityNames(ctx, svg, cities), rings, near);
  const graticule = addGraticule(svg, config.graticule, viewBox, names && names.taken);
  const done = names.finish(graticule.svg, graticule.boxes);
  const placed = done.svg;
  console.log(cc + ' map names shown of ' + Object.keys(cities).length + ': ' +
    Object.entries(done.shown).map(([size, n]) => size + ' ' + n).join(', '));
  if (config.graticule) {
    for (const f of fit(config.graticule, config.cityLonLat || {}, cities)) {
      console.log(cc + ' graticule area ' + f.area + ': ' + f.cities + ' cities, median ' + f.median.toFixed(2) +
        (f.worst ? ', worst ' + f.worst[0] + ' ' + f.worst[1].toFixed(2) : ''));
    }
  }
  return { svg: placed, legend: graticule.legend, credit, cities };
}

// Today's credit is written for Germany's map. Elsewhere the projection is another one, and only
// a map that draws lakes may name them (the scale of the other maps' neighbours is not recorded).
const PROJECTIONS = {
  lambert: ['Lambertsche Schnittkegelprojektion', 'Lambert conformal conic projection'],
  albers: ['Flächentreue Albers-Kegelprojektion', 'Albers equal-area conic projection']
};
function mapCredit(ctx, today, lakes) {
  const projection = PROJECTIONS[ctx.config.projection || (ctx.cc === 'de' ? 'lambert' : 'albers')];
  if (!projection) throw new Error(ctx.cc + ': projection must be "albers" or "lambert"');
  const swap = (text, from, to) => {
    if (!text.includes(from)) throw new Error('Map credit in index.html no longer says "' + from + '"');
    return text.replace(from, to);
  };
  let credit = swap(swap(today, PROJECTIONS.lambert[0], projection[0]), PROJECTIONS.lambert[1], projection[1]);
  if (!lakes) {
    credit = swap(credit, 'Nachbarn und Seen: Natural Earth 1:50m / 1:10m', 'Nachbarn: Natural Earth');
    credit = swap(credit, 'neighbours and lakes: Natural Earth 1:50m / 1:10m', 'neighbours: Natural Earth');
  }
  return credit;
}

// Today's outlines of each region, in svg units.
function regionRings(shapes) {
  const rings = {};
  for (const s of shapes) {
    if (s.region && s.d) rings[s.id] = (rings[s.id] || []).concat(parseRings(s.d).map(r => r.map(p => [p[0] / 10, p[1] / 10])));
  }
  return rings;
}

// The cities in order of importance for the map's names: the start city, the major cities, the larger dots,
// then those today's map names, then the earlier stops on the route.
function cityNames(ctx, svg, positions) {
  const order = route(positions, ctx.config.startCity);
  const list = order.map((slug, stop) => {
    const group = new RegExp('<g\\b[^>]*data-city="' + slug + '"[^>]*>[\\s\\S]*?</g>').exec(svg)[0];
    const label = /<text class="city-label"[^>]*>([^<]*)<\/text>/.exec(group);
    const r = Number(attr(/<circle class="city-dot"[^>]*>/.exec(group)[0], 'r'));
    const [x, y] = positions[slug];
    // the source's text is already HTML-escaped, the data's is not
    const name = label ? label[1].replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'") : ctx.DATA.cities[slug].name;
    return { slug, key: ctx.key(slug), state: ctx.DATA.cities[slug].state, name, x, y, r, stop, named: label ? 1 : 0 };
  });
  const rank = c => majorRank(ctx.cc, c.slug);
  return [list[0]].concat(list.slice(1).sort((a, b) => (rank(a) < rank(b) ? -1 : rank(a) > rank(b) ? 1 : 0) || b.r - a.r || b.named - a.named || a.stop - b.stop));
}

// Start at the config's city, then always the nearest city not yet visited (ties by slug).
function route(positions, start) {
  if (!positions[start]) throw new Error('startCity ' + start + ' is not on the map');
  const left = Object.keys(positions).filter(id => id !== start).sort();
  const order = [start];
  while (left.length) {
    const [x, y] = positions[order[order.length - 1]];
    let best = 0, distance = Infinity;
    left.forEach((id, i) => {
      const d = (positions[id][0] - x) ** 2 + (positions[id][1] - y) ** 2;
      if (d < distance) { distance = d; best = i; }
    });
    order.push(left.splice(best, 1)[0]);
  }
  return order;
}

// Today's legend box (neighbours, seas, kinds of units) lives in js/app.js; a country that site does
// not have brings its own in config.legendBoxHtml.
function legend(ctx) {
  if (ctx.config.mapLegend === false) return '';
  let box = ctx.config.legendBoxHtml;
  if (!box) {
    const block = new RegExp('\\n    ' + ctx.cc + ": \\{[\\s\\S]*?legendBoxHtml: ('(?:[^'\\\\]|\\\\.)*')").exec(read('js/app.js'));
    if (!block) return '';
    box = (0, eval)(block[1]);
  }
  return '<details class="map-legend"><summary>' + bi('Legende', 'Legend') + '</summary>' + box + '</details>';
}

/* ---------- home ---------- */
function homePage(ctx, map, order) {
  const { cc, config, DATA, img } = ctx;
  ctx.newPage(false);
  const start = DATA.cities[order[0]];
  const hook = c => (c.conversations || { A1: c.conversation }).A1.lines[0];
  const cards = order.map(id => {
    const c = DATA.cities[id];
    return '<li class="city-card' + (c.streetView.img ? '' : ' no-photo') + '" data-place="' + ctx.key(id) + '" data-hook-de="' + esc(hook(c).de) + '" data-hook-en="' + esc(hook(c).en) + '"><a href="' + id + '.html">' +
      img(c.streetView.img, '', { sizes: '(min-width: 900px) 300px, (min-width: 560px) 45vw, 92vw' }) +
      '<h3>' + bi(c.name, c.nameEn) + '</h3>' +
      '<p lang="de">' + esc(c.taglineDe) + '</p><p class="en" lang="en">' + esc(c.tagline) + '</p></a></li>';
  }).join('\n');
  const stateLinks = Object.keys(DATA.states).map(id => [id, DATA.states[id]])
    .sort((a, b) => a[1].name.localeCompare(b[1].name, 'de'))
    .map(([id, s]) => '<li data-place="' + ctx.stateKey(id) + '"><a href="' + stateFile(id) + '">' + bi(s.name, s.nameEn) + '</a></li>').join('');
  const countries = COUNTRIES.map(c => '<li><a href="' + ctx.rel(path.join(ctx.out, dir(c[0]), 'index.html')) + '"' +
    (c[0] === cc ? ' aria-current="page"' : '') + '>' + bi(c[1], c[2]) + '</a></li>').join('') +
    '<li><a href="' + ctx.rel(path.join(ctx.out, 'world.html')) + '">' + bi('Welt', 'World') + '</a></li>';
  const disputed = Object.values(DATA.states).some(isDisputed);
  const mapNote = (config.mapNote ? '<p class="map-note">' + bi(config.mapNote.de, config.mapNote.en) + '</p>\n' : '') +
    (disputed ? '<p class="map-note">' + bi(DISPUTED[0], DISPUTED[1]) + '</p>\n' : '');
  const cityCount = order.length;

  const body = header(ctx) + '\n<main>\n' + breadcrumb(ctx, null, config) +
    '<h1>' + bi('Deutsch lernen durch Orte', 'Learn German through places') + '</h1>\n' +
    '<section id="start-card" aria-label="' + esc(start.name + ' · ' + start.nameEn) + '">' +
    img(start.streetView.img, altFor(start.streetView.title, start.streetView.titleEn), { eager: true, sizes: '(min-width: 700px) 360px, 92vw' }) +
    '<p class="hook" lang="de">' + esc(hook(start).de) + '</p><p class="hook-en" lang="en">' + esc(hook(start).en) + '</p>' +
    '<p class="start-status">' + bi('Hier beginnen: ' + start.name, 'Start here: ' + start.nameEn) + '</p>' +
    '<a class="start-link" href="' + order[0] + '.html">' + bi('Start', 'Start') + '</a></section>\n' +
    '<section class="map-section" aria-labelledby="map-h"><h2 id="map-h">' + bi('Karte', 'Map') + '</h2>\n' + mapNote +
    map.svg + '\n' + map.legend + '<p class="source map-credit">' + map.credit + '</p>\n' +
    '<details class="state-list"><summary>' + bi(Object.keys(DATA.states).length + ' ' + (config.regions || config.region).de, (config.regions || config.region).en) + '</summary><ul>' + stateLinks + '</ul></details>' +
    legend(ctx) + '</section>\n' +
    '<section class="cities" aria-labelledby="cities-h"><h2 id="cities-h">' + bi(cityCount + ' Städte', cityCount + ' cities') + '</h2>\n<ul class="city-grid">\n' + cards + '\n</ul></section>\n' +
    F.commonSection(ctx.FAMILY, order, DATA.cities, ctx.config.sourced) +
    '<nav class="countries" aria-labelledby="countries-h"><h2 id="countries-h">' + bi('Länder', 'Countries') + '</h2><ul>' + countries + '</ul></nav>\n' +
    '</main>\n' + footer(ctx);
  return page(ctx, ctx.siteName + ' – Deutsch lernen durch Orte',
    'Learn German through places in ' + (config.nameEnIn || config.nameEn) + ': a map with city conversations at levels A1–C2.', 'data-page="home"', body);
}

/* ---------- places ---------- */
// trail null: the country's own home page, which is itself the second step
function breadcrumb(ctx, trail, current) {
  const links = [['world', ctx.rel(path.join(ctx.out, 'world.html')), 'Welt', 'World']]
    .concat(trail ? [['home', 'index.html', ctx.config.nameDe, ctx.config.nameEn]].concat(trail) : []);
  const [de, en] = trail ? [current.name, current.nameEn] : [current.nameDe, current.nameEn];
  return '<nav class="breadcrumb" aria-label="Brotkrumen · Breadcrumb"><ol>' +
    links.map(l => '<li><a href="' + l[1] + '">' + bi(l[2], l[3]) + '</a></li>').join('') +
    '<li aria-current="page">' + bi(de, en) + '</li></ol></nav>\n';
}
const topic = (id, d, e, html) => '<details class="topic" id="topic-' + id + '"><summary>' + summaryLabel(d, e) + '</summary>\n' + html + '\n</details>';
const items = (ctx, list, again) => list.map(it => S.item(ctx.img, it, it === again)).join('\n');

function nextStep(href, d, e) {
  return '<section class="next-step" aria-label="Weiter · Next step"><button id="done-btn" type="button" data-action="done" aria-pressed="false">' + bi('Fertig', 'Done') + '</button>' +
    '<a class="next-link" href="' + href + '">' + bi(d, e) + '</a></section>\n';
}
const nextCity = (ctx, id) => id
  ? nextStep(id + '.html', 'Weiter: ' + ctx.DATA.cities[id].name, 'Next: ' + ctx.DATA.cities[id].nameEn)
  : nextStep('index.html', 'Zurück zur Karte', 'Back to the map');

function regionLabel(ctx, state) {
  return state.adminLabelDe && state.adminLabelEn ? [state.adminLabelDe, state.adminLabelEn] : [ctx.config.region.de, ctx.config.region.en];
}

function cityPage(ctx, id, next, lists) {
  const { DATA, LIFE, FAMOUS, img, cc } = ctx;
  const c = DATA.cities[id];
  const sv = c.streetView;
  const state = DATA.states[c.state];
  const life = LIFE[id];
  ctx.newPage(true);
  // calls of img() in reading order: head, sights, food, street view, then the other topics
  const headPhoto = img(sv.img, altFor(sv.title, sv.titleEn), { cls: 'place-photo', eager: true, sizes: '(min-width: 600px) 240px, 92vw' });
  const sights = items(ctx, c.sights), food = items(ctx, c.food);
  const street = img(sv.img, altFor(sv.title, sv.titleEn), { cls: 'topic-photo', sizes: '(min-width: 800px) 720px, 92vw', again: true }) +
    h3(sv.title, sv.titleEn) + pair(sv.briefingDe, sv.briefing) + S.textSources(sv.sources);
  const topics = [
    topic('sights', 'Sehenswürdigkeiten', 'Sights', sights),
    topic('food', 'Essen', 'Food', food),
    topic('street', 'Straßenblick', 'Street view', street)
  ];
  if (life) {
    topics.push(
      topic('culture', 'Kultur & Subkultur', 'Culture', S.culture(life.culture || {}, img)),
      topic('politics', 'Politik & Regeln', 'Politics', S.politics(life.politics || {}, img)),
      topic('people', 'Bevölkerung', 'People', S.people(life.people || {}, img)),
      topic('housing', 'Wohnen: Miete & Kauf', 'Housing', S.housing(life.housing || {}, img, cc === 'de')),
      topic('education', 'Bildung: Kita bis Hochschule', 'Education', S.education(life.education || {}, img)));
  }
  const list = lists.find(l => l.cities.includes(id));
  topics.push(topic('family', 'Bekannte Familien', 'Notable families', F.cityTopic(ctx.FAMILY[id],
    list && { href: 'index.html#' + list.anchor, de: 'Häufige Familiennamen: ' + ctx.config.nameDe, en: 'Common family names: ' + ctx.config.nameEn }, ctx.config.sourced)));
  if (FAMOUS[id]) topics.push(topic('famous', 'Berühmte Menschen', 'Famous people', S.famous(FAMOUS[id], img)));

  const body = header(ctx) + '\n<main>\n' +
    breadcrumb(ctx, [['state', stateFile(c.state), state.name, state.nameEn]], c) +
    '<section class="place-head' + (sv.img ? '' : ' no-photo') + '"><h1>' + nameHeading(c.name, c.nameEn) + '</h1>' +
    headPhoto +
    '<p class="meta">' + bi(...regionLabel(ctx, state)) + ': <strong>' + esc(state.name) + '</strong></p>' +
    '<p class="tagline" lang="de">' + esc(c.taglineDe) + '</p><p class="tagline-en" lang="en">' + esc(c.tagline) + '</p>' + S.textSources(c.taglineSources) +
    (isDisputed(state) ? '<p class="note">' + bi(DISPUTED[0], DISPUTED[1]) + '</p>' : '') + '</section>\n' +
    S.conversation(c, ctx.speakerEn) + '\n' +
    nextCity(ctx, next) +
    '<section class="topics" aria-label="' + esc('Mehr über ' + c.name + ' · More about ' + c.nameEn) + '">\n' + topics.join('\n') + '\n</section>\n</main>\n' + footer(ctx);
  return page(ctx, c.name + ' · ' + c.nameEn + ' – Gespräche A1–C2 | ' + ctx.siteName, c.taglineDe + ' ' + c.tagline,
    'data-page="place" data-place="' + ctx.key(id) + '"', body);
}

function statePage(ctx, id, order) {
  const { DATA, img } = ctx;
  const s = DATA.states[id];
  ctx.newPage(true);
  const cities = order.filter(c => DATA.cities[c].state === id);
  const label = regionLabel(ctx, s);
  const sight = (s.sights || []).find(x => x.img && fs.existsSync(path.join(ROOT, x.img)));
  const cityState = (ctx.config.cityStates || []).includes(id);
  // a region without a capital of its own shows its main city (uk: the English regions)
  const capital = (ctx.config.mainCityStates || []).includes(id) ? ['Wichtige Stadt', 'Main city'] : ['Hauptstadt', 'Capital'];
  const links = cities.map(c => '<li><a href="' + c + '.html">' + bi(DATA.cities[c].name, DATA.cities[c].nameEn) + '</a></li>').join('');

  const body = header(ctx) + '\n<main>\n' + breadcrumb(ctx, [], s) +
    '<section class="place-head state-head' + (sight ? '' : ' no-photo') + '"><h1>' + nameHeading(s.name, s.nameEn) + '</h1>' +
    (sight ? img(sight.img, altFor(sight.name, sight.en), { cls: 'place-photo', eager: true, sizes: '(min-width: 600px) 240px, 92vw' }) : '') +
    '<p class="meta">' + bi(label[0], label[1]) + ' · ' + bi(...capital) + ': <strong>' + esc(s.capital) + '</strong>' +
    (cityState ? ' · ' + bi('Stadtstaat', 'city-state') : '') + '</p>' +
    '<p class="tagline" lang="de">' + esc(s.taglineDe) + '</p><p class="tagline-en" lang="en">' + esc(s.tagline) + '</p>' + S.textSources(s.taglineSources) +
    (s.noteDe || s.noteEn ? '<div class="state-note"><p class="note" lang="de">' + esc(s.noteDe) + '</p>' + (s.noteEn ? '<p class="note" lang="en">' + esc(s.noteEn) + '</p>' : '') + S.textSources(s.noteSources) + '</div>' : '') +
    (isDisputed(s) ? '<p class="note">' + bi(DISPUTED[0], DISPUTED[1]) + '</p>' : '') + '</section>\n' +
    S.conversation(s, ctx.speakerEn) + '\n' +
    (cities.length ? nextCity(ctx, cities[0]) : nextCity(ctx, null)) +
    (links ? '<nav class="state-cities" aria-labelledby="state-cities-h"><h2 id="state-cities-h">' + bi('Städte auf der Karte', 'Cities on the map') + '</h2><ul>' + links + '</ul></nav>\n' : '') +
    '<section class="topics" aria-label="' + esc('Mehr über ' + s.name + ' · More about ' + s.nameEn) + '">\n' + [
      topic('sights', 'Sehenswürdigkeiten', 'Sights', items(ctx, s.sights || [], sight)),
      topic('food', 'Essen', 'Food', items(ctx, s.food || []))
    ].join('\n') + '\n</section>\n</main>\n' + footer(ctx);
  return page(ctx, s.name + ' · ' + s.nameEn + ' – ' + label[0] + ' | ' + ctx.siteName, s.taglineDe + ' ' + s.tagline,
    'data-page="place" data-place="' + ctx.stateKey(id) + '"', body);
}

/* ---------- build ---------- */
function buildCountry(cc, opts) {
  const ctx = context(cc, opts);
  const map = mapSvg(ctx);
  const order = route(map.cities, ctx.config.startCity);
  const files = { 'index.html': homePage(ctx, map, order) };
  const lists = F.nameLists(ctx.FAMILY, order);
  order.forEach((id, i) => { files[id + '.html'] = cityPage(ctx, id, order[i + 1], lists); });
  for (const id of Object.keys(ctx.DATA.states)) files[stateFile(id)] = statePage(ctx, id, order);

  fs.mkdirSync(ctx.pageDir, { recursive: true });
  for (const [name, html] of Object.entries(files)) fs.writeFileSync(path.join(ctx.pageDir, name), html);
  console.log(cc + ': ' + Object.keys(files).length + ' pages in ' + ctx.pageDir +
    (ctx.missing.size ? '; missing images: ' + [...ctx.missing].join(', ') : ''));
  const hidden = F.hiddenCount(ctx.FAMILY);
  if (hidden) console.log(cc + ': ' + hidden + ' notable families without a source are not shown');
}

function main(argv) {
  const opts = { out: NEXT };
  const wanted = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--out') opts.out = path.resolve(argv[++i]);
    else if (argv[i] === '--countries') opts.countriesDir = argv[++i];
    else wanted.push(argv[i]);
  }
  if (wanted.length !== 1) throw new Error('Usage: node scripts/next/build.js <cc|all> [--out <dir>] [--countries <dir>]');
  const list = wanted[0] === 'all' ? listCountries(opts) : wanted;
  // A trial build elsewhere takes the styles, scripts and the World page along.
  if (path.resolve(opts.out) !== NEXT) {
    fs.mkdirSync(opts.out, { recursive: true });
    for (const f of ['site.css', 'site.js', 'world.html', 'world.css', 'world.js']) fs.copyFileSync(path.join(NEXT, f), path.join(opts.out, f));
  }
  for (const cc of list) buildCountry(cc, opts);
}

main(process.argv.slice(2));
