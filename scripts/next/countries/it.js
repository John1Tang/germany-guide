'use strict';
// Country config for next/it/. Read through lib/data.js; see lib/data.js and build.js.

// Map projection of today's svg#italy-map: the Albers formulas of scripts/build_italy_map.py
// (standard parallels 37° and 45° N, origin 42° N 12.5° E). Scale and offset are fitted to the
// 20 city dots against cityLonLat: median error 0.35 svg units, worst 1.28 (napoli), no nudged dots.
const rad = d => d * Math.PI / 180;
const n = (Math.sin(rad(37)) + Math.sin(rad(45))) / 2;
const C = Math.cos(rad(37)) ** 2 + 2 * n * Math.sin(rad(37));
const rho = lat => Math.sqrt(C - 2 * n * Math.sin(rad(lat))) / n;
function project(lon, lat) {
  const theta = n * rad(lon - 12.5), r = rho(lat);
  return [3943.205 * r * Math.sin(theta) + 365.505, 3943.205 * (r * Math.cos(theta) - rho(42)) + 400.607];
}

module.exports = {
  nameDe: 'Italien', nameEn: 'Italy',
  mapDe: 'Karte von Italien', mapEn: 'Map of Italy',
  region: { de: 'Region', en: 'region' },
  regions: { de: 'Regionen', en: 'regions' },
  files: { data: 'js/it-data.js', life: 'js/it-city-life.js', famous: 'js/it-famous-people.js' },
  globals: { data: 'GG_IT_DATA', life: 'GG_IT_CITY_LIFE', famous: 'GG_IT_FAMOUS_PEOPLE' },
  svg: 'italy-map',
  startCity: 'roma',
  tolerance: 0.6,
  graticule: {
    lonStep: 2, latStep: 2,
    areas: [{ bbox: [0, 0, 760, 900], lon: [4, 22], lat: [34, 48], project }]
  },
  // [lon, lat] from Wikidata coordinate location (P625), read 25 Dec 2026
  cityLonLat: {
    roma: [12.4828, 41.8931], milano: [9.19, 45.4669], napoli: [14.2486, 40.8358], torino: [7.6761, 45.0792],
    firenze: [11.2542, 43.7714], venezia: [12.3319, 45.4397], bologna: [11.3428, 44.4939], genova: [8.9339, 44.4072],
    palermo: [13.3613, 38.1157], bari: [16.8667, 41.1253], cagliari: [9.1095, 39.2149], trieste: [13.7703, 45.6503],
    trento: [11.1167, 46.0667], aosta: [7.3206, 45.7372], ancona: [13.5167, 43.6167], perugia: [12.3885, 43.1119],
    laquila: [13.392, 42.354], campobasso: [14.6684, 41.561], potenza: [15.8, 40.6333], catanzaro: [16.5875, 38.91]
  }
};
