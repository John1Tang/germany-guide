'use strict';
// Where each neighbouring country lies on a map: its outline from js/world-geojson.js, projected with
// the config's main graticule area, on a grid together with the drawn neighbour land, the country's
// own regions and the inset frames. lib/labels.js asks it where a neighbour's name may stand.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const WORLD = (() => {
  const window = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', '..', '..', 'js', 'world-geojson.js'), 'utf8'), { window });
  return JSON.parse(JSON.stringify(window.GG_WORLD_GEOJSON.features));
})();

// names on the maps that differ from the geojson's nameDe
const ALIAS = { 'Volksrepublik China': 'China', 'Vereinigte Staaten': 'USA' };
// never added by the build: disputed or partly recognised areas, and Antarctica
const NEVER = ['Republik China', 'Palästina', 'Westsahara', 'Kosovo', 'Türkische Republik Nordzypern', 'Somaliland', 'Falklandinseln', 'Antarktika'];

const CELL = 2; // svg units

// Marks every grid cell whose centre is inside the rings (even-odd).
function fill(grid, box, rings, value) {
  const { x0, y0, cols, rows } = box;
  for (let row = 0; row < rows; row++) {
    const y = y0 + (row + 0.5) * CELL, cuts = [];
    for (const ring of rings) {
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [ax, ay] = ring[i], [bx, by] = ring[j];
        if ((ay > y) !== (by > y)) cuts.push((bx - ax) * (y - ay) / (by - ay) + ax);
      }
    }
    cuts.sort((a, b) => a - b);
    for (let k = 0; k + 1 < cuts.length; k += 2) {
      const from = Math.max(0, Math.ceil((cuts[k] - x0) / CELL - 0.5)), to = Math.min(cols - 1, Math.floor((cuts[k + 1] - x0) / CELL - 0.5));
      for (let col = from; col <= to; col++) grid[row * cols + col] = value;
    }
  }
}

// The projected rings of one country that lie in the map's lon / lat window.
function outline(feature, area) {
  const polys = feature.geometry.type === 'Polygon' ? [feature.geometry.coordinates] : feature.geometry.coordinates;
  const [w, e] = area.lon, [s, n] = area.lat;
  const out = [];
  for (const poly of polys) {
    for (const ring of poly) {
      const lons = ring.map(p => p[0]), lats = ring.map(p => p[1]);
      const near = [-360, 0, 360].some(t => Math.max(...lons) + t >= w - 20 && Math.min(...lons) + t <= e + 20);
      if (!near || Math.max(...lats) < s - 20 || Math.min(...lats) > n + 15) continue;
      const points = [];
      for (let i = 1; i < ring.length; i++) {
        const [a, b] = [ring[i - 1], ring[i]];
        const steps = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * 2));
        for (let k = 0; k < steps; k++) points.push(area.project(a[0] + (b[0] - a[0]) * k / steps, a[1] + (b[1] - a[1]) * k / steps));
      }
      // a ring torn apart where the projection wraps round the globe is left out
      const torn = points.some((p, i) => i && Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) > 300);
      if (!torn) out.push(points);
    }
  }
  return out;
}

/* land: the rings of each drawn neighbour shape; regions: the rings of each own region; frames: inset boxes. */
function neighbours(config, viewBox, land, regions, frames) {
  const area = config.graticule.areas[0];
  const [vx, vy, vw, vh] = viewBox;
  const box = { x0: vx, y0: vy, cols: Math.floor(vw / CELL), rows: Math.floor(vh / CELL) };
  const size = box.cols * box.rows;

  const owner = new Int16Array(size); // 0 sea or unknown, i + 1 the country i
  const countries = [];
  for (const f of WORLD) {
    const de = f.properties.nameDe;
    if (de === 'Antarktika') continue;
    const rings = outline(f, area);
    if (!rings.length) continue;
    countries.push({ name: ALIAS[de] || de, de, rings });
    fill(owner, box, rings, countries.length);
  }
  const drawn = new Uint8Array(size), blocked = new Uint8Array(size);
  for (const rings of land) fill(drawn, box, rings, 1);
  for (const rings of regions) fill(blocked, box, rings, 1);
  for (const [a, b, c, d] of frames) fill(blocked, box, [[[a, b], [c, b], [c, d], [a, d]]], 1);

  const cell = (x, y) => {
    const col = Math.floor((x - vx) / CELL), row = Math.floor((y - vy) / CELL);
    return col >= 0 && row >= 0 && col < box.cols && row < box.rows ? row * box.cols + col : -1;
  };
  const byName = new Map(countries.map((c, i) => [c.name, i + 1]));
  const seen = id => k => owner[k] === id && drawn[k] && !blocked[k];

  // The country's visible cells, the furthest from its borders first.
  const cache = new Map();
  function inner(id) {
    if (cache.has(id)) return cache.get(id);
    const is = seen(id), depth = new Int32Array(size), { cols, rows } = box;
    const at = (col, row) => col < 0 || row < 0 || col >= cols || row >= rows ? 0 : depth[row * cols + col];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if (is(row * cols + col)) depth[row * cols + col] = 1 + Math.min(at(col - 1, row), at(col, row - 1), at(col - 1, row - 1), at(col + 1, row - 1));
      }
    }
    const cells = [];
    for (let row = rows - 1; row >= 0; row--) {
      for (let col = cols - 1; col >= 0; col--) {
        const k = row * cols + col;
        if (!depth[k]) continue;
        depth[k] = Math.min(depth[k], 1 + Math.min(at(col + 1, row), at(col, row + 1), at(col + 1, row + 1), at(col - 1, row + 1)));
        cells.push([vx + (col + 0.5) * CELL, vy + (row + 0.5) * CELL, depth[k]]);
      }
    }
    cells.sort((a, b) => b[2] - a[2] || a[1] - b[1] || a[0] - b[0]);
    cache.set(id, cells);
    return cells;
  }

  // Of 5 x 3 points over a text box: how many lie on the country, on another one, or under a region or frame.
  function cover(id, [x0, y0, x1, y1]) {
    let on = 0, other = 0, under = 0;
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 3; j++) {
        const k = cell(x0 + (x1 - x0) * i / 4, y0 + (y1 - y0) * (0.2 + 0.3 * j));
        if (k < 0 || blocked[k]) under++;
        else if (owner[k] === id) on++;
        else if (owner[k]) other++;
      }
    }
    return { on, other, under };
  }

  return {
    home: ALIAS[config.nameDe] || config.nameDe,
    // is (x, y) on the country, on drawn land and clear of regions and frames?
    holds(name, x, y) {
      const id = byName.get(name), k = cell(x, y);
      return !!id && k >= 0 && seen(id)(k);
    },
    // The best free place for a name: (x, y) of its text's middle, or null. `boxAt(x, y)` is the box
    // the name would take there, `free(box)` whether nothing else is in it. A `small` country of
    // today's map may have a name that reaches over its border.
    find(name, boxAt, free, first, small) {
      const id = byName.get(name);
      if (!id) return null;
      const fits = (x, y, least) => {
        const b = boxAt(x, y);
        if (!free(b)) return false;
        const c = cover(id, b);
        return !c.under && c.on >= least && (least < 12 || !c.other);
      };
      if (first && this.holds(name, first[0], first[1]) && fits(first[0], first[1], 12)) return first;
      const cells = inner(id);
      for (const least of small ? [15, 12, 5] : [15, 12]) {
        for (const [x, y] of cells) if (fits(x, y, least)) return [x, y];
      }
      return null;
    },
    // Countries large enough on this map for a name of their own, the largest first.
    large(width, height) {
      return countries.map((c, i) => [c, inner(i + 1).length * CELL * CELL])
        .filter(([c, visible]) => !NEVER.includes(c.de) && c.name !== this.home && visible >= 6 * width(c.name) * height)
        .sort((a, b) => b[1] - a[1] || (a[0].name < b[0].name ? -1 : 1)).map(([c]) => c.name);
    }
  };
}

module.exports = { neighbours };
