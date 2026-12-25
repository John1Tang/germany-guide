'use strict';
// Country config for next/. Read through lib/data.js; see lib/data.js and build.js.

// Projections of today's Spain map (scripts/build_spain_map.py): Albers equal-area conic, one for
// the main map and one for the Canary Islands inset. Scale and offset are recomputed with that
// script's own rules from build-notes/countries/es_admin1.geojson.
const R = Math.PI / 180;
function albers(par1, par2, lat0, lon0, scale, tx, ty) {
  const n = (Math.sin(par1 * R) + Math.sin(par2 * R)) / 2;
  const c = Math.cos(par1 * R) ** 2 + 2 * n * Math.sin(par1 * R);
  const rho = lat => Math.sqrt(c - 2 * n * Math.sin(lat * R)) / n;
  return (lon, lat) => {
    const theta = n * (lon - lon0) * R, r = rho(lat);
    return [tx + scale * r * Math.sin(theta), ty - scale * (rho(lat0) - r * Math.cos(theta))];
  };
}

module.exports = {
  nameDe: 'Spanien', nameEn: 'Spain',
  mapDe: 'Karte von Spanien', mapEn: 'Map of Spain',
  region: { de: 'Autonome Gemeinschaft', en: 'autonomous community' },
  regions: { de: 'Regionen (17 Autonome Gemeinschaften, Ceuta und Melilla)', en: 'regions (17 autonomous communities, Ceuta and Melilla)' },
  files: { data: 'js/es-data.js', life: 'js/es-city-life.js', famous: 'js/es-famous-people.js' },
  globals: { data: 'GG_ES_DATA', life: 'GG_ES_CITY_LIFE', famous: 'GG_ES_FAMOUS_PEOPLE' },
  svg: 'spain-map',
  startCity: 'madrid',
  tolerance: 0.6,
  graticule: {
    lonStep: 2, latStep: 2,
    areas: [
      { bbox: [0, 0, 920, 720], lon: [-16, 12], lat: [30, 46], project: albers(36, 43.5, 40, -3.5, 3246.6683, 410.1616, 239.2231) },
      // Canary Islands inset; starts below its title line
      { bbox: [30, 584, 250, 710], lon: [-20, -11], lat: [25, 31], project: albers(27.5, 29, 28.3, -15.5, 2345.3505, 151.1042, 629.0886) }
    ]
  },
  // [longitude, latitude] from the English Wikipedia page of each city, read 2026-12-25
  cityLonLat: {
    sevilla: [-5.995, 37.3886],
    zaragoza: [-0.8833, 41.65],
    oviedo: [-5.845, 43.36],
    palma: [2.65, 39.5667],
    'las-palmas': [-15.4353, 28.1258],
    santander: [-3.805, 43.4628],
    toledo: [-4.0244, 39.8567],
    valladolid: [-4.7236, 41.6528],
    barcelona: [2.1769, 41.3828],
    merida: [-6.3333, 38.9],
    santiago: [-8.5444, 42.8778],
    madrid: [-3.7033, 40.4169],
    murcia: [-1.1303, 37.9833],
    pamplona: [-1.65, 42.8167],
    vitoria: [-2.6833, 42.85],
    logrono: [-2.4456, 42.465],
    valencia: [-0.3764, 39.47],
    ceuta: [-5.3156, 35.8883],
    melilla: [-2.9408, 35.2922]
  }
};
