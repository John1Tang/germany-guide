'use strict';
// Shrinks the maps: Douglas-Peucker on the chains that regions share, so neighbours keep
// identical borders (no gaps), drops shapes wholly outside the viewBox, and writes the
// paths with relative commands. Coordinates are handled as integers in tenths of a unit.

function parseRings(d) {
  const rings = [];
  let ring = null;
  let x = null;
  for (const token of d.match(/[A-Za-z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) || []) {
    if (/^[A-Za-z]$/.test(token)) {
      if (token === 'M') { ring = []; rings.push(ring); }
      else if (token !== 'L' && token !== 'Z') throw new Error('Unsupported path command ' + token);
      continue;
    }
    if (x === null) { x = Math.round(Number(token) * 10); continue; }
    const point = [x, Math.round(Number(token) * 10)];
    x = null;
    const last = ring[ring.length - 1];
    if (!last || last[0] !== point[0] || last[1] !== point[1]) ring.push(point);
  }
  for (const r of rings) {
    if (r.length > 1 && r[0][0] === r[r.length - 1][0] && r[0][1] === r[r.length - 1][1]) r.pop();
  }
  return rings.filter(r => r.length);
}

const key = p => p[0] + ' ' + p[1];
const compare = (a, b) => a[0] - b[0] || a[1] - b[1];

function box(ring) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of ring) {
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }
  return [x0, y0, x1, y1];
}
const size = ring => { const b = box(ring); return Math.max(b[2] - b[0], b[3] - b[1]); };
function area(ring) {
  let sum = 0;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    sum += a[0] * b[1] - b[0] * a[1];
  }
  return Math.abs(sum) / 2;
}

function douglasPeucker(points, tolerance) {
  const keep = new Array(points.length).fill(false);
  keep[0] = keep[points.length - 1] = true;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [from, to] = stack.pop();
    const [ax, ay] = points[from], [bx, by] = points[to];
    const dx = bx - ax, dy = by - ay, length = dx * dx + dy * dy;
    let worst = 0, at = -1;
    for (let i = from + 1; i < to; i++) {
      const [px, py] = points[i];
      let t = length ? ((px - ax) * dx + (py - ay) * dy) / length : 0;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const distance = (px - ax - t * dx) ** 2 + (py - ay - t * dy) ** 2;
      if (distance > worst) { worst = distance; at = i; }
    }
    if (worst > tolerance * tolerance) { keep[at] = true; stack.push([from, at], [at, to]); }
  }
  return points.filter((p, i) => keep[i]);
}

// A point is a junction where the rings that use it do not agree on its neighbours.
function junctions(rings) {
  const seen = new Map();
  const found = new Set();
  for (const ring of rings) {
    const n = ring.points.length;
    for (let i = 0; i < n; i++) {
      const k = key(ring.points[i]);
      const around = [key(ring.points[(i + n - 1) % n]), key(ring.points[(i + 1) % n])].sort().join('|');
      if (!seen.has(k)) seen.set(k, around);
      else if (seen.get(k) !== around) found.add(k);
      if (ring.keep) found.add(k);
    }
  }
  return found;
}

function simplifyRing(points, fixed, toleranceFor) {
  const n = points.length;
  let anchors = [];
  for (let i = 0; i < n; i++) if (fixed.has(key(points[i]))) anchors.push(i);
  if (anchors.length < 2) {
    // A closed chain needs two anchors, chosen the same way by every ring that traces it.
    let first = anchors.length ? anchors[0] : 0;
    if (!anchors.length) for (let i = 1; i < n; i++) if (compare(points[i], points[first]) < 0) first = i;
    let far = first, best = -1;
    for (let i = 0; i < n; i++) {
      const d = (points[i][0] - points[first][0]) ** 2 + (points[i][1] - points[first][1]) ** 2;
      if (d > best || (d === best && compare(points[i], points[far]) < 0)) { best = d; far = i; }
    }
    anchors = [first, far].sort((a, b) => a - b);
  }
  const out = [];
  for (let a = 0; a < anchors.length; a++) {
    const from = anchors[a], to = anchors[(a + 1) % anchors.length];
    const chain = [points[from]];
    for (let i = from; i !== to || chain.length === 1;) {
      i = (i + 1) % n;
      chain.push(points[i]);
      if (i === to) break;
    }
    const last = chain.length - 1;
    const reversed = (compare(chain[0], chain[last]) || compare(chain[1], chain[last - 1])) > 0;
    if (reversed) chain.reverse();
    const simple = douglasPeucker(chain, toleranceFor(chain));
    if (reversed) simple.reverse();
    simple.pop();
    out.push(...simple);
  }
  return out;
}

function number(tenths) {
  return String(tenths / 10).replace(/^(-?)0\./, '$1.');
}
function writePath(rings) {
  return rings.map(ring => {
    let text = 'M' + number(ring[0][0]) + ' ' + number(ring[0][1]);
    let previous = ring[0];
    for (let i = 1; i < ring.length; i++) {
      const dx = number(ring[i][0] - previous[0]), dy = number(ring[i][1] - previous[1]);
      text += (i === 1 ? 'l' : dx[0] === '-' ? '' : ' ') + dx + (dy[0] === '-' ? '' : ' ') + dy;
      previous = ring[i];
    }
    return text + 'z';
  }).join('');
}

/* shapes: [{ d, region }] in document order; viewBox [x, y, w, h]; tolerance in SVG units.
   Returns one new `d` per shape, '' for a shape that lies wholly outside the viewBox. */
function simplifyShapes(shapes, viewBox, tolerance) {
  const tol = tolerance * 10;
  const margin = 20;
  const [vx, vy, vw, vh] = viewBox.map(v => v * 10);
  const visible = b => b[2] >= vx - margin && b[0] <= vx + vw + margin && b[3] >= vy - margin && b[1] <= vy + vh + margin;

  const all = shapes.map(shape => {
    let rings = parseRings(shape.d).map(points => ({ points, keep: false }));
    const onScreen = rings.filter(r => visible(box(r.points)));
    if (onScreen.length || !shape.region) rings = onScreen;
    return { region: shape.region, rings };
  });
  const users = new Map();
  for (const s of all) for (const r of s.rings) for (const p of r.points) users.set(key(p), (users.get(key(p)) || 0) + 1);
  for (const s of all) {
    const largest = s.rings.reduce((m, r) => Math.max(m, size(r.points)), 0);
    // Specks that touch nothing are left out; a small region keeps every point.
    s.rings = s.rings.filter(r => !(size(r.points) < 3 * tol && r.points.every(p => users.get(key(p)) === 1) &&
      (!s.region || size(r.points) < largest)));
    for (const r of s.rings) {
      const small = s.region && (largest < 25 * 10 || size(r.points) < 8 * 10);
      if (small || size(r.points) < 3 * tol) r.keep = true;
    }
  }

  const rings = all.flatMap(s => s.rings);
  const regionPoints = new Set(all.filter(s => s.region).flatMap(s => s.rings.flatMap(r => r.points.map(key))));
  // Borders that only neighbouring countries and lakes use may be coarser.
  const toleranceFor = chain => chain.slice(1, -1).some(p => regionPoints.has(key(p))) ? tol : tol * 2;

  // A ring that collapses or loses a quarter of its area keeps all its points, and all are redone.
  for (;;) {
    const fixed = junctions(rings);
    let again = false;
    for (const ring of rings) {
      ring.out = ring.keep ? ring.points : simplifyRing(ring.points, fixed, toleranceFor);
      if (!ring.keep && (ring.out.length < 3 || area(ring.out) < area(ring.points) * 0.75)) { ring.keep = true; again = true; }
    }
    if (!again) break;
  }
  return all.map(s => writePath(s.rings.map(r => r.out)));
}

module.exports = { simplifyShapes, parseRings };
