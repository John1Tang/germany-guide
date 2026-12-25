#!/usr/bin/env node
// Fills for the narrow holes between neighbouring countries on the World page's globe.
//
// The country outlines in js/world-geojson.js were simplified one by one, so neighbours leave small holes
// between them that look like lakes. This finds every patch of water that is completely enclosed by land,
// keeps the small narrow ones that lie between two or more countries, and writes their outlines into next/world.js between two marker comments.
// The page draws them in land colour under the exact country fills. No line or country is changed.
//
//   node scripts/next/build-world.js [--list file]     exit 1 if real water would be filled
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..', '..');
const PAGE = path.join(ROOT, 'next', 'world.js');
const BEGIN = '  // BEGIN GENERATED gap fill (scripts/next/build-world.js)\n';
const END = '  // END GENERATED gap fill\n';

const STEP = 0.05;                 // raster cell in degrees
const W = Math.round(360 / STEP), H = Math.round(180 / STEP);
const KM = STEP * 111.32;          // cell height in km
const MAX_AREA = 100000;           // km2. The widest holes add up to 45,000 (49th parallel), the Caspian is 373,000.
const MAX_WIDTH = 90;              // km, widest inscribed circle
const GROW = 2;                    // cells an outline reaches under the countries around it
const SIMPLIFY = 0.6;              // cells an outline may stray from the raster

// A named exception: this hole passes every limit below but lies in the real lake, so it stays water.
const KEEP = ['Lake Malawi'];

// Real water that must never be filled.
const WATER = {
  Caspian: [51, 42], 'Lake Victoria': [33, -1], 'Lake Tanganyika': [29.5, -6], 'Lake Malawi': [34.5, -12], 'Lake Albert': [30.9, 1.7],
  'Lake Chad': [14.1, 13.2], 'Lake Superior': [-87.5, 47.7], 'Lake Michigan': [-87, 44], 'Lake Huron': [-82.4, 44.8],
  'Lake Erie': [-81.2, 42.2], 'Lake Ontario': [-77.8, 43.7], 'Lake Titicaca': [-69.4, -15.8], 'Aral Sea': [59.5, 45],
  'Lake Baikal': [108, 53.5], 'Lake Balkhash': [75, 46], 'Lake Ladoga': [31.5, 60.8], 'Black Sea': [34, 43],
  'Persian Gulf': [51.5, 26.8], 'Red Sea': [38, 20], 'Gulf of Riga': [23.5, 57.8], 'Sea of Azov': [37, 46], Gibraltar: [-5.6, 35.95], Bonifacio: [9.2, 41.3]
};

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js', 'world-geojson.js'), 'utf8'), sandbox);
const features = sandbox.window.GG_WORLD_GEOJSON.features;
const rings = [];                  // the outer rings, as the page fills them
features.forEach((f) => f.geometry.coordinates.forEach((poly) => rings.push({ id: f.properties.id, pts: poly[0] })));

const colOf = (lon) => Math.floor((lon + 180) / STEP);
const rowOf = (lat) => Math.floor((lat + 90) / STEP);
const lonOf = (x) => -180 + (x + 0.5) * STEP;
const latOf = (y) => -90 + (y + 0.5) * STEP;
const wrapX = (x) => ((x % W) + W) % W;

// Calls put(x, y) for every cell whose centre is inside the ring (even-odd). x may run past the edges.
function raster(pts, put) {
  let lo = 90, hi = -90;
  pts.forEach((p) => { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); });
  for (let y = Math.max(0, rowOf(lo)); y <= Math.min(H - 1, rowOf(hi)); y++) {
    const lat = latOf(y), cuts = [];
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const a = pts[i], b = pts[j];
      if ((a[1] > lat) !== (b[1] > lat)) cuts.push((b[0] - a[0]) * (lat - a[1]) / (b[1] - a[1]) + a[0]);
    }
    cuts.sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i += 2) {
      for (let x = Math.ceil((cuts[i] + 180) / STEP - 0.5); lonOf(x) < cuts[i + 1]; x++) put(x, y);
    }
  }
}

const land = new Uint8Array(W * H);
rings.forEach((r) => raster(r.pts, (x, y) => { land[y * W + wrapX(x)] = 1; }));

// Patches of water, eight ways connected (so water touching only at a corner still counts as open).
const label = new Int32Array(W * H), stack = new Int32Array(W * H);
const patches = [];
for (let start = 0; start < W * H; start++) {
  if (land[start] || label[start]) continue;
  const id = patches.length + 1, cells = [];
  let top = 0, count = 0;
  stack[top++] = start; label[start] = id;
  while (top) {
    const at = stack[--top], x = at % W, y = (at - x) / W;
    count++;
    if (cells.length < 40000) cells.push(at); // larger than this is far past every limit
    for (let dy = -1; dy <= 1; dy++) {
      if (y + dy < 0 || y + dy >= H) continue;
      for (let dx = -1; dx <= 1; dx++) {
        const next = (y + dy) * W + wrapX(x + dx);
        if (!land[next] && !label[next]) { label[next] = id; stack[top++] = next; }
      }
    }
  }
  patches.push({ id, cells, count });
}
const ocean = patches.reduce((a, b) => (b.count > a.count ? b : a));

function km(x1, y1, x2, y2) {
  let dx = Math.abs(x1 - x2);
  if (dx > W / 2) dx = W - dx;
  return Math.hypot(dx * KM * Math.cos(latOf((y1 + y2) / 2) * Math.PI / 180), (y1 - y2) * KM);
}

function measure(p) {
  let area = 0, sx = 0, sy = 0;
  const x0 = p.cells[0] % W, edge = new Set(), xy = [];
  p.cells.forEach((at) => {
    const y = Math.floor(at / W);
    let x = at % W;
    if (x - x0 > W / 2) x -= W; else if (x0 - x > W / 2) x += W; // keep a patch on the 180 line in one piece
    xy.push([x, y]);
    area += KM * KM * Math.cos(latOf(y) * Math.PI / 180);
    sx += lonOf(x); sy += latOf(y);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const next = (y + dy) * W + wrapX(x + dx);
      if (land[next]) edge.add(next);
    }
  });
  const shore = [...edge].map((at) => [at % W, Math.floor(at / W)]);
  let width = 0;
  xy.forEach(([x, y]) => {
    let d = Infinity;
    for (let i = 0; i < shore.length && d > width / 2; i++) d = Math.min(d, km(x, y, shore[i][0], shore[i][1]));
    if (d * 2 > width) width = d * 2;
  });
  const lon = ((sx / xy.length + 540) % 360) - 180;
  return Object.assign(p, { area, width, lon, lat: sy / xy.length, xy, shore });
}

// Which countries border a patch: the outlines that pass within a cell and a half of its shore.
const lines = new Map();
rings.forEach((r) => {
  for (let i = 0; i + 1 < r.pts.length; i++) {
    const a = r.pts[i], b = r.pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (STEP / 2)));
    for (let k = 0; k <= n; k++) {
      const key = rowOf(a[1] + (b[1] - a[1]) * k / n) * W + wrapX(colOf(a[0] + (b[0] - a[0]) * k / n));
      if (!lines.has(key)) lines.set(key, new Set());
      lines.get(key).add(r.id);
    }
  }
});
function neighbours(p) {
  const found = new Set();
  p.shore.forEach(([x, y]) => {
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) (lines.get((y + dy) * W + wrapX(x + dx)) || []).forEach((id) => found.add(id));
  });
  return [...found].sort();
}

const enclosed = patches.filter((p) => p !== ocean).map((p) => {
  if (p.count > p.cells.length) return Object.assign(p, { area: Infinity, width: Infinity, lon: lonOf(p.cells[0] % W), lat: latOf(Math.floor(p.cells[0] / W)), ids: [], filled: false });
  measure(p);
  p.ids = neighbours(p);
  const named = KEEP.some((n) => label[rowOf(WATER[n][1]) * W + wrapX(colOf(WATER[n][0]))] === p.id);
  p.filled = !named && p.area <= MAX_AREA && p.width <= MAX_WIDTH && p.ids.length > 1; // water inside one country is a lake
  return p;
}).sort((a, b) => b.area - a.area || a.lat - b.lat);

// The outline of a set of cells: the longest loop along the cell sides, as corner points.
function outline(set) {
  const next = new Map(), K = 100000, key = (x, y) => (y * K) + x + K / 2;
  const add = (x1, y1, x2, y2) => { const k = key(x1, y1); if (!next.has(k)) next.set(k, []); next.get(k).push([x2, y2, x1, y1]); };
  set.forEach((k) => {
    const x = (((k % K) + K) % K) - K / 2, y = Math.round((k - x - K / 2) / K); // anticlockwise sides without a neighbour
    if (!set.has(key(x, y - 1))) add(x, y, x + 1, y);
    if (!set.has(key(x + 1, y))) add(x + 1, y, x + 1, y + 1);
    if (!set.has(key(x, y + 1))) add(x + 1, y + 1, x, y + 1);
    if (!set.has(key(x - 1, y))) add(x, y + 1, x, y);
  });
  let best = [], bestArea = 0;
  for (const list of next.values()) {
    while (list.length) {
      let side = list.pop();
      const loop = [[side[2], side[3]]], first = key(side[2], side[3]);
      while (key(side[0], side[1]) !== first) {
        loop.push([side[0], side[1]]);
        const out = next.get(key(side[0], side[1])), dx = side[0] - side[2], dy = side[1] - side[3];
        // where two cells touch at a corner, turn left: the loop stays around one of them
        out.sort((a, b) => (dx * (a[1] - a[3]) - dy * (a[0] - a[2])) - (dx * (b[1] - b[3]) - dy * (b[0] - b[2])));
        side = out.pop();
      }
      const area = loop.reduce((s, p, i) => { const q = loop[(i + 1) % loop.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
      if (area > bestArea) { bestArea = area; best = loop; }
    }
  }
  return best;
}

function simplify(pts, eps) {
  function part(a, b, out) {
    let far = 0, at = -1;
    const p = pts[a], q = pts[b % pts.length], vx = q[0] - p[0], vy = q[1] - p[1];
    for (let i = a + 1; i < b; i++) {
      const r = pts[i % pts.length], t = Math.max(0, Math.min(1, ((r[0] - p[0]) * vx + (r[1] - p[1]) * vy) / (vx * vx + vy * vy || 1)));
      const d = Math.hypot(r[0] - p[0] - vx * t, r[1] - p[1] - vy * t);
      if (d > far) { far = d; at = i; }
    }
    if (far > eps) { part(a, at, out); part(at, b, out); } else out.push(p);
  }
  let half = 0, most = -1;
  pts.forEach((p, i) => { const d = Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]); if (d > most) { most = d; half = i; } });
  const out = [];
  part(0, half, out);
  part(half, pts.length, out);
  return out;
}

const fills = [];
const problems = [];
const safe = new Uint8Array(W * H); // land, and water that is being filled
enclosed.forEach((p) => { if (p.filled) p.cells.forEach((at) => { safe[at] = 1; }); });
for (let i = 0; i < W * H; i++) if (land[i]) safe[i] = 1;

// Is there water that stays water (the sea, a lake) right next to this cell?
const filledIds = new Set(enclosed.filter((p) => p.filled).map((p) => p.id));
function beside(x, y) {
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const other = label[(y + dy) * W + wrapX(x + dx)];
    if (other && !filledIds.has(other)) return true;
  }
  return false;
}

enclosed.filter((p) => p.filled).forEach((p) => {
  const K = 100000, key = (x, y) => (y * K) + x + K / 2;
  const set = new Set(p.xy.map(([x, y]) => key(x, y)));
  let rim = p.xy;
  for (let g = 0; g < GROW; g++) { // grow under the land around, never into other water
    const more = [];
    rim.forEach(([x, y]) => {
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const k = key(x + dx, y + dy);
        if (!set.has(k) && land[(y + dy) * W + wrapX(x + dx)] && !beside(x + dx, y + dy)) { set.add(k); more.push([x + dx, y + dy]); }
      }
    });
    rim = more;
  }
  const loop = outline(set);
  let shape, stray = 1;
  for (const eps of [SIMPLIFY, SIMPLIFY / 2, 0]) {
    shape = simplify(loop, eps).map(([x, y]) => [Math.round((-180 + x * STEP) * 100), Math.round((-90 + y * STEP) * 100)]);
    stray = 0;
    raster(shape.map((q) => [q[0] / 100, q[1] / 100]), (x, y) => { if (!safe[y * W + wrapX(x)]) stray++; });
    if (!stray) break;
  }
  if (stray) problems.push(`outline at ${p.lon.toFixed(2)} ${p.lat.toFixed(2)} covers ${stray} cells of other water`);
  fills.push(shape);
});

// Real water: the point must be water (or plainly not filled), and no outline may cover it.
const inside = (pts, lon, lat) => {
  let odd = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const a = pts[i], b = pts[j];
    if ((a[1] > lat) !== (b[1] > lat) && lon < (b[0] - a[0]) * (lat - a[1]) / (b[1] - a[1]) + a[0]) odd = !odd;
  }
  return odd;
};
const water = Object.keys(WATER).map((name) => {
  const [lon, lat] = WATER[name], at = rowOf(lat) * W + wrapX(colOf(lon));
  const filled = !land[at] && fills.some((s) => inside(s, lon * 100, lat * 100));
  if (filled) problems.push(`${name} would be filled`);
  const patch = land[at] ? null : patches[label[at] - 1];
  return `${name}: ${land[at] ? 'land in this data (not cut out)' : patch === ocean ? 'open sea, not filled' : (filled ? 'FILLED' : 'enclosed, not filled')}`;
});

// No country's own area is ever part of a patch of water.
rings.forEach((r) => raster(r.pts, (x, y) => { if (label[y * W + wrapX(x)]) problems.push(`${r.id} is counted as water`); }));
for (const [name, lon, lat] of [['Lesotho', 28.2, -29.5]]) if (!land[rowOf(lat) * W + wrapX(colOf(lon))]) problems.push(`${name} is not land`);

const list = [
  `enclosed patches: ${enclosed.length}, filled: ${fills.length}, outline points: ${fills.reduce((s, f) => s + f.length, 0)}`,
  `filled when area <= ${MAX_AREA} km2 and width <= ${MAX_WIDTH} km and two or more countries touch it`,
  `countries: ${features.length}; San Marino in data: ${features.some((f) => f.properties.id === 'SMR')}; Vatican in data: ${features.some((f) => f.properties.id === 'VAT')}`,
  '', 'area_km2  width_km  lon  lat  filled  countries',
  ...enclosed.map((p) => `${Math.round(p.area)}  ${Math.round(p.width)}  ${p.lon.toFixed(2)}  ${p.lat.toFixed(2)}  ${p.filled ? 'yes' : 'no'}  ${p.ids.join(' ')}`),
  '', 'real water:', ...water
].join('\n') + '\n';
const to = process.argv.indexOf('--list');
if (to > 0) fs.writeFileSync(process.argv[to + 1], list);
else process.stdout.write(list);

if (problems.length) {
  console.error('FAILED\n' + [...new Set(problems)].join('\n'));
  process.exit(1);
}
const source = fs.readFileSync(PAGE, 'utf8');
const from = source.indexOf(BEGIN), till = source.indexOf(END);
if (from < 0 || till < from) { console.error('markers not found in next/world.js'); process.exit(1); }
const block = '  // Outlines as longitude, latitude pairs in hundredths of a degree.\n  var FILLS = [\n' +
  fills.map((f) => '    [' + f.map((p) => p[0] + ',' + p[1]).join(',') + ']').join(',\n') + '\n  ];\n';
fs.writeFileSync(PAGE, source.slice(0, from + BEGIN.length) + block + source.slice(till));
console.log(`wrote ${fills.length} outlines to next/world.js`);
