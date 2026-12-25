'use strict';
// Which of the map fills (next/site.css, .state[data-f]) each region gets, so that neighbouring
// regions never share one. Today's own fills are partly the colour of the sea, and repeat next door.
const COLOURS = 5;
const NEAR = 10; // tenths of an svg unit: borders that close belong to neighbours

/* rings: { regionId: [ring of [x, y]] } in svg units. Returns { regionId: 0 … COLOURS - 1 }. */
function colourRegions(rings) {
  const ids = Object.keys(rings).sort();
  const next = new Map(ids.map(id => [id, new Set()]));
  const cells = new Map();
  for (const id of ids) {
    for (const ring of rings[id]) {
      for (const [px, py] of ring) {
        const x = Math.round(px * 10), y = Math.round(py * 10), cx = Math.floor(x / NEAR), cy = Math.floor(y / NEAR);
        for (let i = cx - 1; i <= cx + 1; i++) {
          for (let j = cy - 1; j <= cy + 1; j++) {
            for (const [other, ox, oy] of cells.get(i + ' ' + j) || []) {
              if (other !== id && (ox - x) ** 2 + (oy - y) ** 2 <= NEAR * NEAR) { next.get(id).add(other); next.get(other).add(id); }
            }
          }
        }
        const key = cx + ' ' + cy;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push([id, x, y]);
      }
    }
  }
  // the most constrained region first (DSATUR); of the free colours the least used one
  const colour = {}, used = new Array(COLOURS).fill(0);
  const taken = id => new Set([...next.get(id)].map(o => colour[o]).filter(c => c !== undefined));
  for (let n = 0; n < ids.length; n++) {
    const id = ids.filter(i => colour[i] === undefined)
      .sort((a, b) => taken(b).size - taken(a).size || next.get(b).size - next.get(a).size || (a < b ? -1 : 1))[0];
    const free = used.map((count, c) => c).filter(c => !taken(id).has(c)).sort((a, b) => used[a] - used[b] || a - b);
    if (!free.length) throw new Error('Not enough map colours for the neighbours of ' + id);
    colour[id] = free[0];
    used[free[0]]++;
  }
  return colour;
}

module.exports = { colourRegions };
