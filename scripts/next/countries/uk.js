'use strict';
// Country config for next/uk/. Read through lib/data.js; see lib/data.js and build.js.

// Projections of today's UK map (scripts/build_uk_map.py): Albers equal-area conic (standard
// parallels 50° and 58° N, origin 54° N 2° W) for the main map and, with its own scale, for the
// Shetland / Orkney inset. Scale and offsets are recomputed with that script's own rules from
// build-notes/countries/uk_admin1.geojson; the inset's 1,107 drawn vertices lie within 0.07 units.
const R = Math.PI / 180;
const n = (Math.sin(50 * R) + Math.sin(58 * R)) / 2;
const C = Math.cos(50 * R) ** 2 + 2 * n * Math.sin(50 * R);
const rho = lat => Math.sqrt(C - 2 * n * Math.sin(lat * R)) / n;
const albers = (scale, tx, ty) => (lon, lat) => {
  const theta = n * (lon + 2) * R, r = rho(lat);
  return [tx + scale * r * Math.sin(theta), ty - scale * (rho(54) - r * Math.cos(theta))];
};
const main = albers(3511.909, 402.0878, 510.7632);

/* ---------- today's map in the other maps' markup ---------- */
// Today's map is mostly sea, with the country small in it. Here the view is cut to the UK and its
// neighbours, and the inset moves from the old top-right corner into the new one.
const VIEW = '75 150 575 680';
const INSET = [-160, 144]; // shift of the inset from where today's map draws it
const shift = d => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (m, x, y) => (Number(x) + INSET[0]).toFixed(1) + ',' + (Number(y) + INSET[1]).toFixed(1));
// The UK map in index.html is built differently from the other five: its own <style>, bare city
// circles, region names without ids, a second path for Scotland's isles and no neighbour names.
// build.js reads it through this.

// [German name on the map, longitude, latitude]; Greater London is too small for a name
const REGION_NAMES = {
  'GB-SCT': ['Schottland', -4.2, 56.9], 'GB-NIR': ['Nordirland', -6.75, 54.7], 'GB-WLS': ['Wales', -3.75, 52.35],
  'GB-NE': ['Nordostengland', -1.9, 55.1], 'GB-NW': ['Nordwestengland', -2.7, 54.3], 'GB-YH': ['Yorkshire', -1.1, 54.05],
  'GB-EM': ['East Midlands', -0.75, 53.05], 'GB-WM': ['West Midlands', -1.95, 52.25], 'GB-EE': ['Ostengland', 0.55, 52.55],
  'GB-SE': ['Südostengland', -0.75, 51.2], 'GB-SW': ['Südwestengland', -3.6, 50.9]
};
// today's map puts "Irische See" west of Northern Ireland and "Nordsee" inside the inset's frame
const SEAS = [
  [['Atlantik'], -8.6, 57.4], [['Nordsee'], 2.2, 55.8], [['Irische', 'See'], -4.75, 53.85],
  [['Keltische See'], -7.6, 50.4], [['Ärmelkanal'], -1.9, 50.15]
];
const NEIGHBOURS = [['Irland', -8.1, 53.2], ['Frankreich', 0.6, 49.1], ['Belgien', 4.3, 50.8], ['Niederlande', 5.4, 52.3]];

const attr = (tag, name) => (new RegExp('\\s' + name + '="([^"]*)"').exec(tag) || [])[1];
const at = (lon, lat) => main(lon, lat).map(v => v.toFixed(1));

function prepareSvg(svg) {
  const all = re => [...svg.matchAll(re)].map(m => m[0]);
  const open = /^<svg\b[^>]*>/.exec(svg)[0].replace(/ viewBox="[^"]*"/, ' viewBox="' + VIEW + '"');
  const land = all(/<path class="uk-neigh"[^>]*>/g)
    .map(tag => '<path d="' + attr(tag, 'd') + '" fill="#ebe7df" stroke="#cfc8ba" stroke-width="0.8"/>');
  const neighbourNames = NEIGHBOURS.map(([name, lon, lat]) => {
    const [x, y] = at(lon, lat);
    return '<text class="neighbor-label" x="' + x + '" y="' + y + '" text-anchor="middle">' + name + '</text>';
  });
  const seas = SEAS.map(([rows, lon, lat]) => {
    const [x, y] = at(lon, lat);
    return '<text class="sea-label" x="' + x + '" y="' + y + '" text-anchor="middle">' +
      (rows.length > 1 ? rows.map((row, i) => '<tspan x="' + x + '" dy="' + (i ? 14 : 0) + '">' + row + '</tspan>').join('') : rows[0]) + '</text>';
  });

  const box = /<rect class="uk-inset-box"[^>]*>/.exec(svg)[0];
  const title = /<text class="uk-inset-title"[^>]*>[^<]*<\/text>/.exec(svg)[0];
  const frame = '<rect x="' + (Number(attr(box, 'x')) + INSET[0]) + '" y="' + (Number(attr(box, 'y')) + INSET[1]) + '" width="' + attr(box, 'width') + '" height="' + attr(box, 'height') +
    '" rx="8" fill="#eef4f8" stroke="#8a9aaa" stroke-width="1" stroke-dasharray="4 3"/>\n' +
    title.replace(/ x="([^"]*)" y="([^"]*)"/, (m, x, y) => ' x="' + (Number(x) + INSET[0]) + '" y="' + (Number(y) + INSET[1]) + '"').replace('class="uk-inset-title"', 'class="inset-label" text-anchor="middle"').replace('Shetland / Orkney', 'Shetland · Orkney');

  // Scotland is one region: the isles' outline joins the mainland's path
  const paths = all(/<path id="state-[^"]*" class="state"[^>]*>/g);
  const isles = paths.find(tag => /id="state-GB-SCT-isles"/.test(tag));
  if (!isles) throw new Error('uk map: no path for the Northern Isles');
  const regions = paths.filter(tag => tag !== isles).map(tag =>
    attr(tag, 'data-state') === 'GB-SCT' ? tag.replace(/(\sd="[^"]*)"/, (m, d) => d + ' ' + shift(attr(isles, 'd')) + '"') : tag);

  const names = Object.entries(REGION_NAMES).map(([id, [name, lon, lat]]) => {
    const [x, y] = at(lon, lat);
    return '<text class="state-label" data-state="' + id + '" x="' + x + '" y="' + y + '" text-anchor="middle"><tspan x="' + x + '" dy="0">' + name + '</tspan></text>';
  });

  const labels = all(/<text class="city-label"[^>]*>[^<]*<\/text>/g);
  const cities = all(/<circle id="city-[^"]*" class="city"[^>]*>/g).map((tag, i) => {
    const point = 'cx="' + attr(tag, 'cx') + '" cy="' + attr(tag, 'cy') + '"';
    const full = attr(tag, 'aria-label');
    return '<g id="city-' + attr(tag, 'data-city') + '" class="city" data-city="' + attr(tag, 'data-city') + '" data-state="' + attr(tag, 'data-state') + '">\n' +
      '<title>' + full + '</title>\n<circle class="city-hit" ' + point + ' r="11" fill="transparent"/>\n' +
      '<circle class="city-dot" ' + point + ' r="4.0"/>\n' + labels[i] + '\n</g>';
  });
  if (labels.length !== cities.length) throw new Error('uk map: ' + labels.length + ' city names for ' + cities.length + ' dots');

  return [open, '<rect class="sea" x="0" y="0" width="820" height="980" fill="#d4e7f2"/>',
    '<g class="neighbors" aria-hidden="true">', ...land, ...neighbourNames, '</g>', ...seas, frame,
    '<g class="states">', ...regions, '</g>', '<g class="state-labels" aria-hidden="true">', ...names, '</g>',
    '<g class="cities">', ...cities, '</g>', '</svg>'].join('\n');
}

module.exports = {
  nameDe: 'Vereinigtes Königreich', nameEn: 'United Kingdom', nameEnIn: 'the United Kingdom',
  siteName: 'UK Guide',
  mapDe: 'Karte des Vereinigten Königreichs', mapEn: 'Map of the United Kingdom',
  region: { de: 'Region', en: 'region' },
  regions: { de: 'Regionen und Landesteile', en: 'regions and nations' },
  files: { data: 'js/uk-data.js', life: 'js/uk-city-life.js', famous: 'js/uk-famous-people.js' },
  globals: { data: 'GG_UK_DATA', life: 'GG_UK_CITY_LIFE', famous: 'GG_UK_FAMOUS_PEOPLE' },
  svg: 'uk-map',
  mainCityStates: ['GB-NE', 'GB-NW', 'GB-YH', 'GB-EM', 'GB-WM', 'GB-EE', 'GB-SE', 'GB-SW'],
  prepareSvg,
  startCity: 'london',
  tolerance: 0.6,
  graticule: {
    lonStep: 2, latStep: 2,
    areas: [
      { bbox: [0, 0, 820, 980], lon: [-16, 12], lat: [45, 63], project: main },
      // Shetland / Orkney inset (where prepareSvg moves it), below its title line; less than 3° wide, so it has its own steps
      { bbox: [446, 184, 642, 378], lon: [-5, 1], lat: [58, 62], lonStep: 1, latStep: 1, project: albers(4058.5260, 708.5087 - 160, 537.3768 + 144) }
    ]
  },
  // [lon, lat] from Wikidata coordinate location (P625), read 25 Dec 2026
  cityLonLat: {
    london: [-0.1275, 51.5072], birmingham: [-1.9025, 52.48], manchester: [-2.2453, 53.4794], liverpool: [-2.9917, 53.4072],
    leeds: [-1.5436, 53.7975], newcastle: [-1.6133, 54.9778], nottingham: [-1.15, 52.9533], cambridge: [0.1225, 52.2081],
    brighton: [-0.1375, 50.8208], bristol: [-2.5975, 51.4536], edinburgh: [-3.1892, 55.9533], glasgow: [-4.25, 55.8611],
    cardiff: [-3.1792, 51.4817], belfast: [-5.93, 54.5967]
  }
};
