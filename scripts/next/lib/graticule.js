'use strict';
// Latitude / longitude lines with numbers on a country map. Optional: a config without
// `graticule` builds without them.
//
//   graticule: { lonStep, latStep, areas: [{ bbox: [x0, y0, x1, y1],   // svg units
//                                            lon: [min, max], lat: [min, max],
//                                            project: (lon, lat) => [x, y] }] }
//
// areas[0] is the main map, the rest are insets. Main lines and numbers stay out of each inset's whole
// drawn frame (title band included), which is larger than its bbox.
// lon / lat are the ranges to sample (wide enough to cover the bbox); longitudes may pass 180.
const { esc, bi } = require('./html');
const { insetFrames } = require('./labels');

const SAMPLES = 240;
const inside = (b, [x, y]) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3];

// Part of segment a-b inside the box, as [t0, t1], or null.
function clip(a, b, box) {
  let t0 = 0, t1 = 1;
  for (const [p, q] of [[a[0] - b[0], a[0] - box[0]], [b[0] - a[0], box[2] - a[0]], [a[1] - b[1], a[1] - box[1]], [b[1] - a[1], box[3] - a[1]]]) {
    if (p === 0) { if (q < 0) return null; continue; }
    const r = q / p;
    if (p < 0) t0 = Math.max(t0, r); else t1 = Math.min(t1, r);
  }
  return t0 < t1 ? [t0, t1] : null;
}
const at = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// Runs of a polyline that lie inside `box` and outside every hole.
function visibleRuns(points, box, holes) {
  const runs = [];
  let run = null;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i];
    const c = clip(a, b, box);
    let parts = c ? [c] : [];
    for (const hole of holes) {
      const h = clip(a, b, hole);
      if (!h) continue;
      parts = parts.flatMap(([s, e]) => [[s, Math.min(e, h[0])], [Math.max(s, h[1]), e]].filter(([u, v]) => v - u > 1e-9));
    }
    for (const [s, e] of parts) {
      const from = at(a, b, s), to = at(a, b, e);
      const last = run && run[run.length - 1];
      if (!last || Math.hypot(last[0] - from[0], last[1] - from[1]) > 1e-6) { run = [from]; runs.push(run); }
      run.push(to);
    }
  }
  return runs;
}

// Drops points that stay within `tolerance` of a straight line.
function thin(points, tolerance) {
  const keep = [0, points.length - 1];
  const walk = (from, to) => {
    const [ax, ay] = points[from], [bx, by] = points[to];
    const dx = bx - ax, dy = by - ay, length = Math.hypot(dx, dy) || 1;
    let worst = 0, index = -1;
    for (let i = from + 1; i < to; i++) {
      const d = Math.abs(dy * (points[i][0] - ax) - dx * (points[i][1] - ay)) / length;
      if (d > worst) { worst = d; index = i; }
    }
    if (worst > tolerance) { keep.push(index); walk(from, index); walk(index, to); }
  };
  walk(0, points.length - 1);
  return keep.sort((a, b) => a - b).map(i => points[i]);
}

const trim = n => Math.round(n * 1e6) / 1e6;
function latName(v) { return v === 0 ? '0°' : trim(Math.abs(v)) + '° ' + (v > 0 ? 'N' : 'S'); }
function lonName(v) {
  const w = trim(((v + 180) % 360 + 360) % 360 - 180);
  return w === 0 ? '0°' : Math.abs(w) === 180 ? '180°' : trim(Math.abs(w)) + '° ' + (w > 0 ? 'O' : 'W');
}

function lines(area, box, holes, graticule) {
  const out = [];
  const add = (kind, value, sample) => {
    const points = [];
    for (let i = 0; i <= SAMPLES; i++) points.push(sample(i / SAMPLES));
    const runs = visibleRuns(points, box, holes).map(r => thin(r, 0.3));
    if (runs.length) out.push({ kind, value, runs });
  };
  const [w, e] = area.lon, [s, n] = area.lat;
  const lonStep = area.lonStep || graticule.lonStep, latStep = area.latStep || graticule.latStep;
  for (let v = Math.ceil(w / lonStep) * lonStep; v <= e + 1e-9; v += lonStep) add('lon', v, t => area.project(v, s + (n - s) * t));
  for (let v = Math.ceil(s / latStep) * latStep; v <= n + 1e-9; v += latStep) add('lat', v, t => area.project(w + (e - w) * t, v));
  return out;
}

/* ---------- numbers ---------- */
const overlap = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
const textBox = (x, y, anchor, width, size) => {
  const x0 = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x;
  return [x0, y - size * 0.85, x0 + width, y + size * 0.25];
};
const attr = (s, n) => (new RegExp('\\s' + n + '="([^"]*)"').exec(s) || [])[1];

// Places each line's number just inside the edge it crosses; gives up rather than overlap.
// `known`: the boxes of what the map already shows at this screen size (lib/labels.js).
function numbers(size, areas, known, mainHoles) {
  const taken = (known || []).slice();
  const out = [];
  const boxes = [];
  const font = Math.round(size * 10) / 10;
  areas.forEach((area, index) => {
    const box = area.box;
    const holes = index ? [] : mainHoles;
    const pad = font * 0.3;
    for (const line of area.lines) {
      const text = line.kind === 'lat' ? latName(line.value) : lonName(line.value);
      const width = text.length * font * 0.58;
      const ends = line.runs.flatMap(r => [r[0], r[r.length - 1]]);
      const on = (axis, v) => ends.filter(p => Math.abs(p[axis] - v) < 0.5);
      const candidates = [];
      // shifts along the line's edge or a little inwards, for when the first spot is taken
      for (const step of [0, 1.3, 2.6, 4]) {
        const d = step * font;
        if (line.kind === 'lat') {
          for (const p of on(0, box[0])) candidates.push([box[0] + pad + d, p[1] - pad, 'start']);
          for (const p of on(0, box[2])) candidates.push([box[2] - pad - d, p[1] - pad, 'end']);
        } else {
          for (const p of on(1, box[3])) candidates.push([p[0], box[3] - pad - d, 'middle']);
          for (const p of on(1, box[1])) candidates.push([p[0], box[1] + font + d, 'middle']);
        }
      }
      for (const [x, y, anchor] of candidates) {
        const b = textBox(x, y, anchor, width, font);
        if (b[0] < box[0] || b[2] > box[2] || b[1] < box[1] || b[3] > box[3]) continue;
        if (holes.some(h => overlap(h, b)) || taken.some(t => overlap(t, b))) continue;
        taken.push(b);
        boxes.push([b[0], y - font * 0.9, b[2], y + font * 0.27]);
        out.push('<text x="' + Math.round(x) + '" y="' + Math.round(y) + '" text-anchor="' + anchor + '">' + text + '</text>');
        break;
      }
    }
  });
  return { font, labels: out, boxes };
}

/* Adds the graticule to a finished map svg. Returns { svg, legend, boxes: the numbers' boxes per screen size }. */
function addGraticule(svg, graticule, viewBox, known) {
  if (!graticule) return { svg, legend: '', boxes: { s: [], m: [], l: [] } };
  const taken = {};
  const [vx, vy, vw, vh] = viewBox;
  const view = [vx, vy, vx + vw, vy + vh];
  const boxes = graticule.areas.map(a => [Math.max(a.bbox[0], view[0]), Math.max(a.bbox[1], view[1]), Math.min(a.bbox[2], view[2]), Math.min(a.bbox[3], view[3])]);
  const mainHoles = boxes.slice(1).concat(insetFrames(svg));
  const areas = graticule.areas.map((a, i) => ({ box: boxes[i], lines: lines(a, boxes[i], i ? [] : mainHoles, graticule) }));

  const paths = areas.flatMap(a => a.lines).map(l => '<path d="' +
    l.runs.map(r => 'M' + r.map(p => Math.round(p[0] * 10) / 10 + ' ' + Math.round(p[1] * 10) / 10).join(' ')).join('') + '"/>').join('');

  // One set of numbers per screen size, so text never gets smaller than about 11 px.
  const wide = /class="[^"]*\bis-wide\b/.test(svg);
  const sets = [['s', 343], ['m', wide ? 568 : 560], ['l', wide ? 968 : 560]];
  const groups = sets.map(([name, px]) => {
    const { font, labels, boxes: own } = numbers(Math.max(11.5 * vw / px, 11), areas, known && known[name], mainHoles);
    taken[name] = own;
    return '<g class="graticule-numbers g-' + name + '" font-size="' + font + '">' + labels.join('') + '</g>';
  }).join('');

  const main = areas[0].lines;
  const range = (kind, name) => {
    const v = main.filter(l => l.kind === kind).map(l => l.value);
    return v.length ? [name(Math.min(...v)), name(Math.max(...v))] : ['', ''];
  };
  const lat = range('lat', latName), lon = range('lon', lonName);
  const desc = '<desc>' + esc('Gitternetz: Breitengrade ' + lat[0] + ' bis ' + lat[1] + ', Längengrade ' + lon[0] + ' bis ' + lon[1] +
    ' · Graticule: latitude ' + lat[0] + ' to ' + lat[1] + ', longitude ' + lon[0] + ' to ' + lon[1]) + '</desc>';
  const layer = '<g class="graticule" aria-hidden="true">' + paths + groups + '</g>\n';

  // above land, sea and lakes; below region names, city dots and city names
  let where = svg.indexOf('<g class="state-labels"');
  if (where < 0) where = svg.indexOf('<g class="cities"');
  if (where < 0) throw new Error('No place for the graticule in the map');
  const out = (svg.slice(0, where) + layer + svg.slice(where)).replace(/^<svg\b[^>]*>/, open => open + desc);
  return { svg: out, boxes: taken, legend: '<p class="source graticule-legend">' + bi('Breitengrad', 'latitude') + ', ' + bi('Längengrad', 'longitude') + '</p>\n' };
}

// Distance in svg units between each city's dot and its projected real coordinates.
function fit(graticule, cityLonLat, dots) {
  return graticule.areas.map((area, i) => {
    const errors = Object.keys(dots).filter(id => cityLonLat[id]).filter(id => {
      const inset = graticule.areas.findIndex((a, j) => j && inside(a.bbox, dots[id]));
      return i === (inset < 0 ? 0 : inset);
    }).map(id => {
      const p = area.project(...cityLonLat[id]);
      return [id, Math.hypot(p[0] - dots[id][0], p[1] - dots[id][1])];
    }).sort((a, b) => a[1] - b[1]);
    return { area: i, cities: errors.length, median: errors.length ? errors[errors.length >> 1][1] : 0, worst: errors[errors.length - 1] };
  });
}

module.exports = { addGraticule, fit, latName, lonName };
