'use strict';
// Places the city and region names on a country's home map at build time, once per screen size (the same three
// sizes as the graticule numbers), so no name covers another name, a dot, a region name, a number
// or an inset frame. A name with no free place is left off at that size; the dot stays a link and
// shows the name on hover / focus. Region names come after the city names: at today's place if it
// is free, else elsewhere inside their own region, else left off (the region stays a link).
//
// A neighbour's name keeps today's place only if that is inside the neighbour (lib/neighbors.js);
// otherwise, and for large neighbours without a name, a place is found after all other names.
//
//   plan(svg, viewBox, cities, regions, near) -> { taken: { s, m, l }, finish(svg, numberBoxes) -> { svg, shown } }
//   cities:  [{ slug, key, state, name, x, y, r }] in order of importance, the start city first.
//   regions: { stateId: [ring of [x, y]] } in svg units
const { esc } = require('./html');

// Advance widths in 1/100 em of the site's system font, measured in Chrome at weights 600 and 800.
const WIDTHS = require('./label-widths.json');
const textWidth = (text, size, weight) => {
  const table = WIDTHS[weight];
  return [...text].reduce((sum, c) => sum + (table[c] || 70), 0) / 100 * size * 1.05;
};

const PAD = 0.1;       // around a name, in em (half of its halo)
const START = 1.3;     // the start city's name, times the other names
const overlap = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
const contains = (a, b) => b[0] >= a[0] && b[1] >= a[1] && b[2] <= a[2] && b[3] <= a[3];
const distance = (box, x, y) => Math.hypot(Math.max(box[0] - x, 0, x - box[2]), Math.max(box[1] - y, 0, y - box[3]));
const attr = (s, n) => (new RegExp('\\s' + n + '="([^"]*)"').exec(s) || [])[1];
const num = v => Math.round(v * 10) / 10;

function textBox(x, y, anchor, width, size) {
  const x0 = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x;
  return [x0 - PAD * size, y - 0.9 * size, x0 + width + PAD * size, y + 0.27 * size];
}

const REGION = /<text\b[^>]*?class="(state-label|neighbor-label|sea-label|inset-label)"[^>]*>([\s\S]*?)<\/text>/g;

// The nearest free place anywhere around the dot, on a quarter-em grid: for the start city, whose
// name is always shown. Returns [x, baseline, 'middle', distance from the dot] or null.
function nearest(c, size, width, free) {
  let best = null, cost = Infinity;
  for (let row = -40; row <= 40; row++) {
    for (let col = -60; col <= 60; col++) {
      const x = c.x + col * size / 4, y = c.y + row * size / 4 + 0.32 * size;
      const box = textBox(x, y, 'middle', width, size);
      const d = distance(box, c.x, c.y);
      // a little further is better than nearer to another city's dot
      if (d < c.r + 1 || d >= cost || !free(box, false)) continue;
      const total = d + (free(box, true) ? 0 : size);
      if (total < cost) { cost = total; best = [x, y, 'middle', d]; }
    }
  }
  return best;
}

// A short line from the dot to a name that had to stand apart from it, as points along the way.
function leader(c, box) {
  const x = Math.min(Math.max(c.x, box[0]), box[2]), y = Math.min(Math.max(c.y, box[1]), box[3]);
  const length = Math.hypot(x - c.x, y - c.y), from = (c.r + 1) / length;
  return [[c.x + (x - c.x) * from, c.y + (y - c.y) * from], [x, y]];
}

// Positions around a dot, nearest first.
function* candidates(c, size, gaps) {
  for (const g of gaps) {
    const d = c.r + 1 + g * size, k = c.r * 0.7 + g * size, mid = c.y + 0.32 * size;
    const above = c.y - 0.3 * size, below = c.y + 0.92 * size;
    yield [c.x + d, mid, 'start'];
    yield [c.x - d, mid, 'end'];
    yield [c.x, c.y - d - 0.27 * size, 'middle'];
    yield [c.x, c.y + d + 0.9 * size, 'middle'];
    yield [c.x + k, above - k, 'start'];
    yield [c.x + k, below + k - 0.3 * size, 'start'];
    yield [c.x - k, above - k, 'end'];
    yield [c.x - k, below + k - 0.3 * size, 'end'];
    // half steps: mostly beside the dot, a little up or down
    yield [c.x + d, above, 'start'];
    yield [c.x + d, below - 0.3 * size, 'start'];
    yield [c.x - d, above, 'end'];
    yield [c.x - d, below - 0.3 * size, 'end'];
  }
}

// The biggest and best-known cities, whose names go on a crowded map first. A drawing order only;
// the data holds no population figures.
const MAJOR = {
  cn: "shanghai guangzhou shenzhen chongqing tianjin chengdu wuhan xian hangzhou nanjing hongkong shenyang harbin",
  us: "new-york los-angeles chicago phoenix boston denver atlanta austin columbus indianapolis nashville sacramento honolulu",
  es: "barcelona valencia sevilla zaragoza palma las-palmas",
  it: "milano napoli torino palermo genova bologna firenze venezia bari",
  ru: "saint-petersburg novosibirsk yekaterinburg kazan nizhny-novgorod chelyabinsk krasnoyarsk samara ufa rostov-on-don omsk krasnodar voronezh perm volgograd vladivostok",
  uk: "birmingham manchester glasgow liverpool leeds edinburgh bristol",
  fr: "marseille lyon toulouse nice nantes montpellier strasbourg bordeaux lille"
};
const majorRank = (cc, slug) => {
  const i = (MAJOR[cc] || "").split(" ").indexOf(slug);
  return i < 0 ? Infinity : i;
};

// Region shapes are drawn over the neighbours and seas, so a name that reaches under one is cut off.
const covered = (regions, box) => [0, 0.25, 0.5, 0.75, 1].some(t => [box[1] + (box[3] - box[1]) * 0.3, box[3] - (box[3] - box[1]) * 0.3]
  .some(y => Object.values(regions).some(rings => inside(rings, box[0] + (box[2] - box[0]) * t, y))));

function inside(rings, x, y) {
  let odd = false;
  for (const ring of rings) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [ax, ay] = ring[i], [bx, by] = ring[j];
      if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) odd = !odd;
    }
  }
  return odd;
}

// Grid places inside a region, nearest to today's one first.
function spots(rings, step, x0, y0) {
  const all = rings.flat();
  const [minX, maxX] = all.reduce(([a, b], p) => [Math.min(a, p[0]), Math.max(b, p[0])], [Infinity, -Infinity]);
  const [minY, maxY] = all.reduce(([a, b], p) => [Math.min(a, p[1]), Math.max(b, p[1])], [Infinity, -Infinity]);
  const list = [];
  for (let y = minY + step / 2; y < maxY; y += step) {
    for (let x = minX + step / 2; x < maxX; x += step) list.push([x, y, (x - x0) ** 2 + (y - y0) ** 2]);
  }
  return list.sort((a, b) => a[2] - b[2] || a[1] - b[1] || a[0] - b[0]);
}

// Today's map cuts some names short ("Kaliforn.", "Sankt Peters…"): these get the full name, which
// is then placed if it fits and left off otherwise. Short forms of several words stay.
function writeOut(svg, states) {
  return svg.replace(/(<text\b[^>]*?class="state-label"[^>]*>)([\s\S]*?)<\/text>/g, (all, open, inner) => {
    const short = inner.replace(/<\/tspan>\s*<tspan[^>]*>/g, ' ').replace(/<[^>]*>/g, '').trim();
    if (!/…$|^\S+\.$/.test(short)) return all;
    const name = states[attr(open, 'data-state')].name;
    const cut = name.length > 13 ? name.lastIndexOf(' ') : -1;
    const rows = cut < 0 ? [name] : [name.slice(0, cut), name.slice(cut + 1)];
    return open + rows.map((row, i) => '<tspan x="' + attr(open, 'x') + '" dy="' + (i ? 11 : 0) + '">' + esc(row) + '</tspan>').join('') + '</text>';
  });
}

// Small regions that get a second, finer search. A name may then hang over the sea or the
// neighbour land, but never over another region unless most of it is inside its own.
const SEARCH_HARDER = new Set(['IT-23', 'IT-42', 'IT-57', 'US-NC']);

// Where a region name goes: [x, first baseline, anchor, box], or null to leave it off.
function placeRegion(r, regions, size, free) {
  const rings = regions[r.id];
  const width = Math.max(...r.rows.map(t => textWidth(t, size, 600)));
  const extra = (r.rows.length - 1) * size * 1.15;
  const boxAt = (x, y, anchor) => {
    const box = textBox(x, y, anchor, width, size);
    box[3] += extra;
    return box;
  };
  const today = boxAt(r.x, r.y, r.anchor);
  if (free(today)) return [r.x, r.y, r.anchor, today];
  if (!rings) return null;
  // the middle of the name must be in the region; wholly inside is best, mostly inside will do
  let fair = null;
  const middle = (today[1] + today[3]) / 2 - r.y;
  for (const [x, y] of spots(rings, size / 2, (today[0] + today[2]) / 2, (today[1] + today[3]) / 2)) {
    const box = boxAt(x, y - middle, 'middle');
    if (!free(box) || !inside(rings, x, y)) continue;
    const corners = [box[0], x, box[2]].flatMap(cx => [[cx, box[1] + 0.2 * size], [cx, box[3] - 0.2 * size]]);
    const hits = corners.filter(p => inside(rings, p[0], p[1])).length;
    if (hits === corners.length) return [x, y - middle, 'middle', box];
    if (!fair && hits >= 4) fair = [x, y - middle, 'middle', box];
  }
  if (fair || !SEARCH_HARDER.has(r.id)) return fair;
  const others = Object.keys(regions).filter(id => id !== r.id).map(id => regions[id]);
  for (const [x, y] of spots(rings, size / 4, (today[0] + today[2]) / 2, (today[1] + today[3]) / 2)) {
    const box = boxAt(x, y - middle, 'middle');
    if (!free(box) || !inside(rings, x, y)) continue;
    const corners = [box[0], x, box[2]].flatMap(cx => [[cx, box[1] + 0.2 * size], [cx, box[3] - 0.2 * size]]);
    if (corners.filter(p => inside(rings, p[0], p[1])).length >= 4 ||
      !corners.some(p => others.some(o => inside(o, p[0], p[1])))) return [x, y - middle, 'middle', box];
  }
  return null;
}

// The inset frames drawn on a map.
const insetFrames = svg => [...svg.matchAll(/<rect\b[^>]*>/g)].filter(m => !/class="sea"/.test(m[0])).map(m => {
  const [x, y, w, h] = ['x', 'y', 'width', 'height'].map(n => Number(attr(m[0], n)));
  return [x, y, x + w, y + h];
});

// Adds an unplaced name element for every large neighbour that has none; finish() places it or drops it.
function addNeighbours(svg, viewBox, near) {
  if (!near) return svg;
  const have = [...svg.matchAll(REGION)].filter(m => m[1] === 'neighbor-label').map(m => m[2].trim());
  const font = 11.5 * viewBox[2] / (viewBox[2] > viewBox[3] * 1.05 ? 968 : 560);
  const added = near.large(name => textWidth(name, font, 600), font * 1.2).filter(name => !have.includes(name))
    .map(name => '<text class="neighbor-label" data-added="" x="0" y="0" text-anchor="middle">' + esc(name) + '</text>').join('');
  if (!added) return svg;
  const at = svg.indexOf('<g class="cities"');
  return svg.slice(0, at) + '<g class="neighbor-labels" aria-hidden="true">' + added + '</g>\n' + svg.slice(at);
}

function plan(svg, viewBox, cities, regions = {}, near = null) {
  const [vx, vy, vw, vh] = viewBox;
  const view = [vx + 1, vy + 1, vx + vw - 1, vy + vh - 1];
  const wide = vw > vh * 1.05;
  const sizes = [['s', 343], ['m', wide ? 568 : 560], ['l', wide ? 968 : 560]]
    .map(([id, px]) => ({ id, font: Math.round(Math.max(11.5 * vw / px, 11) * 10) / 10 }));
  const frames = insetFrames(svg);
  const dots = cities.map(c => [c.x - c.r - 1, c.y - c.r - 1, c.x + c.r + 1, c.y + c.r + 1]);
  // inside the map, and either wholly inside the dot's inset or clear of every inset
  const inPlace = (box, home) => contains(view, box) && frames.every(f => f === home ? contains(f, box) : !overlap(f, box));
  const region = [...svg.matchAll(REGION)].map(m => {
    const [all, kind, inner] = m;
    const open = all.slice(0, all.indexOf('>') + 1);
    const rows = [...inner.matchAll(/<tspan[^>]*>([^<]*)<\/tspan>/g)].map(x => x[1]);
    return { kind, open, rows: rows.length ? rows : [inner.trim()], x: Number(attr(open, 'x')), y: Number(attr(open, 'y')),
      anchor: attr(open, 'text-anchor'), id: attr(open, 'data-state'), added: / data-added=/.test(open), off: [], at: {} };
  });

  // A free place inside the neighbour's own country, if it has one.
  function moveNeighbour(r, size, taken, inPlace) {
    const width = textWidth(r.rows[0], size.font, 600);
    const boxAt = (x, y) => textBox(x, y + 0.32 * size.font, 'middle', width, size.font);
    // the same place as at the other wide size, if it still fits
    const last = r.at.m ? [r.at.m[0], r.at.m[1] - 0.32 * r.font] : null;
    const at = near.find(r.rows[0], boxAt, box => inPlace(box, null) && !taken.some(t => overlap(t, box)), last, !r.added);
    if (!at) return;
    r.font = size.font;
    r.at[size.id] = [at[0], at[1] + 0.32 * size.font, 'middle'];
    taken.push(boxAt(at[0], at[1]));
  }

  const state = {};
  for (const size of sizes) {
    const taken = dots.slice();
    const names = new Map();
    const nameBox = (c, x, y, anchor, f, weight) => textBox(x, y, anchor, textWidth(c.name, f, weight), f);

    const place = (c, i) => {
      const start = i === 0;
      const f = start ? size.font * START : size.font;
      const weight = start ? 800 : 600;
      const home = frames.find(fr => contains(fr, dots[i]));
      const free = (box, strict) => inPlace(box, home) && !taken.some(t => overlap(t, box)) &&
        (!strict || (() => {
          const own = distance(box, c.x, c.y);
          return cities.every((o, j) => j === i || distance(box, o.x, o.y) >= own);
        })());
      const take = (x, y, anchor) => {
        const box = nameBox(c, x, y, anchor, f, weight);
        taken.push(box);
        names.set(c.slug, [x, y, anchor]);
        return box;
      };
      for (const [x, y, anchor] of candidates(c, f, [0.15, 0.6])) {
        if (free(nameBox(c, x, y, anchor, f, weight), true)) { take(x, y, anchor); return; }
      }
      if (!start) return;
      const spot = nearest(c, f, textWidth(c.name, f, weight), free);
      if (!spot) throw new Error('No free place for the start city ' + c.slug + ' at size ' + size.id);
      const box = take(spot[0], spot[1], spot[2]);
      if (spot[3] < c.r + 0.8 * f) return;
      const [from, to] = leader(c, box);
      names.set('leader', [from, to]);
      for (let k = 0; k <= 12; k++) {   // nothing placed later may sit on the line
        const x = from[0] + (to[0] - from[0]) * k / 12, y = from[1] + (to[1] - from[1]) * k / 12;
        taken.push([x - 1, y - 1, x + 1, y + 1]);
      }
    };
    place(cities[0], 0);
    // an inset is small: its cities' names come before its numbers
    cities.forEach((c, i) => { if (i && frames.some(fr => contains(fr, dots[i]))) place(c, i); });

    // Names of seas, neighbours and insets keep today's places, or are left off.
    for (const r of region) {
      if (r.kind === 'state-label') continue;
      if (near && r.kind === 'neighbor-label') {
        // phones show no neighbour names; added names come after all others, in finish()
        if (size.id === 's' || r.added) continue;
        const own = textBox(r.x, r.y, r.anchor, textWidth(r.rows[0], size.font, 600), size.font);
        if (near.holds(r.rows[0], r.x, r.y - 0.32 * size.font) && inPlace(own, null) &&
          !taken.some(t => overlap(t, own)) && !covered(regions, own)) {
          r.at[size.id] = [r.x, r.y, r.anchor];
          taken.push(own);
        } else moveNeighbour(r, size, taken, inPlace);
        continue;
      }
      const small = size.id === 's';
      const width = Math.max(...r.rows.map(t => textWidth(t, size.font, 600) + t.length * size.font * (r.kind === 'sea-label' ? 0.04 : 0)));
      const box = textBox(r.x, r.y, r.anchor, width, size.font);
      box[3] += (r.rows.length - 1) * size.font * 1.15;
      const home = r.kind === 'inset-label' ? frames.find(fr => r.x >= fr[0] && r.x <= fr[2] && r.y >= fr[1] && r.y <= fr[3]) : null;
      // on phones only the sea names stay, as before
      if ((small && r.kind !== 'sea-label') || !inPlace(box, home) || taken.some(t => overlap(t, box)) ||
        ((r.kind === "neighbor-label" || r.kind === "sea-label") && covered(regions, box))) r.off.push(size.id);
      else taken.push(box);
    }
    state[size.id] = { taken, names, place, inPlace };
  }

  function finish(map, numbers) {
    const shown = {};
    for (const size of sizes) {
      const s = state[size.id];
      s.taken.push(...(numbers[size.id] || []));
      cities.forEach((c, i) => { if (i && !s.names.has(c.slug)) s.place(c, i); });
      shown[size.id] = s.names.size - (s.names.has('leader') ? 1 : 0);
      for (const r of region) {
        if (r.kind !== 'state-label' || size.id === 's') continue;   // phones show no region names
        const text = r.rows.join(' ').replace(/- /g, '-');
        // no "Melilla" twice side by side
        if (cities.some(c => c.state === r.id && c.name === text && s.names.has(c.slug))) continue;
        const home = frames.find(fr => r.x >= fr[0] && r.x <= fr[2] && r.y >= fr[1] && r.y <= fr[3]) || null;
        const at = placeRegion(r, regions, size.font, box => s.inPlace(box, home) && !s.taken.some(t => overlap(t, box)));
        if (!at) continue;
        r.at[size.id] = at;
        s.taken.push(at[3]);
      }
      if (!near || size.id === 's') continue;
      for (const r of region) if (r.kind === 'neighbor-label' && r.added) moveNeighbour(r, size, s.taken, s.inPlace);
    }

    // one copy of a region name per distinct place, hidden at the sizes that do not use it
    const regionText = (all, r) => {
      const copies = new Map();
      for (const size of sizes) {
        const at = r.at[size.id];
        if (!at) continue;
        const key = num(at[0]) + ' ' + num(at[1]) + ' ' + at[2];
        if (!copies.has(key)) copies.set(key, []);
        copies.get(key).push(size.id);
      }
      return [...copies].map(([key, used]) => {
        const [x, y, anchor] = key.split(' ');
        const off = sizes.filter(size => !used.includes(size.id)).map(size => ' off-' + size.id).join('');
        return all.replace(/ x="[^"]*"/g, ' x="' + x + '"').replace(/ y="[^"]*"/, ' y="' + y + '"')
          .replace(/ text-anchor="[^"]*"/, ' text-anchor="' + anchor + '"')
          .replace(' data-added=""', '').replace(/class="([^"]*)"/, 'class="$1' + off + '"').replace(/ dy="(?!0")[\d.]+"/g, ' dy="1.15em"');
      }).join('');
    };

    let n = 0;
    let out = map.replace(REGION, all => {
      const r = region[n++];
      if (r.kind === 'state-label' || (near && r.kind === 'neighbor-label')) return regionText(all, r);
      const extra = r.off.map(id => ' off-' + id).join('');
      return all.replace(/class="([^"]*)"/, 'class="$1' + extra + '"').replace(/ dy="(?!0")[\d.]+"/g, ' dy="1.15em"');
    });

    const tips = [], rules = [];
    cities.forEach((c, i) => {
      const spots = sizes.map(size => {
        const at = state[size.id].names.get(c.slug);
        return at ? '<text class="city-label n-' + size.id + '" x="' + num(at[0]) + '" y="' + num(at[1]) + '" text-anchor="' + at[2] + '">' + esc(c.name) + '</text>' : '';
      }).join('');
      const lines = i ? '' : sizes.map(size => {
        const line = state[size.id].names.get('leader');
        return line ? '<path class="leader n-' + size.id + '" d="M' + line.map(p => num(p[0]) + ' ' + num(p[1])).join(' ') + '"/>' : '';
      }).join('');
      const re = new RegExp('(data-city="' + c.slug + '"[^>]*>[\\s\\S]*?)(\\s*<text class="city-label"[^>]*>[^<]*</text>)?(\\s*</g>)');
      if (!re.test(out)) throw new Error('No map group for ' + c.slug);
      out = out.replace(re, (all, head, old, tail) => head + '\n' + lines + spots + tail);

      const hidden = sizes.filter(size => !state[size.id].names.has(c.slug));
      if (!hidden.length) return;
      // shown on hover / focus, above everything else
      const near = (c.x - vx) / vw;
      const anchor = near < 0.3 ? 'start' : near > 0.7 ? 'end' : 'middle';
      const below = c.y - vy < 3 * sizes[0].font;
      tips.push('<text class="city-tip t' + i + hidden.map(size => ' h-' + size.id).join('') + '" x="' + num(c.x) + '" y="' +
        num(below ? c.y + c.r : c.y - c.r) + '" dy="' + (below ? '1.2em' : '-.6em') + '" text-anchor="' + anchor + '">' + esc(c.name) + '</text>');
      const link = '[data-place="' + c.key + '"]';
      rules.push('.country-map:has(' + link + ':hover,' + link + ':focus-visible) .t' + i);
    });
    if (tips.length) {
      const layer = '<style>' + rules.join(',') + '{visibility:visible}</style>\n<g class="city-tips" aria-hidden="true">' + tips.join('') + '</g>\n';
      out = out.replace(/<\/svg>$/, () => layer + '</svg>');
    }

    const vars = sizes.map(size => '--f' + size.id + ':' + size.font).join(';');
    out = out.replace(/^<svg\b[^>]*>/, open => {
      const marked = open.replace('class="country-map', 'class="country-map is-placed');
      return / style="/.test(marked) ? marked.replace(' style="', ' style="' + vars + ';') : marked.replace(/^<svg/, '<svg style="' + vars + '"');
    });
    return { svg: out, shown };
  }

  return { taken: { s: state.s.taken, m: state.m.taken, l: state.l.taken }, finish };
}

module.exports = { writeOut, plan, majorRank, addNeighbours, insetFrames };
