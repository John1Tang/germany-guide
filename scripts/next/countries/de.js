'use strict';
// Country config for next/. Read through lib/data.js; see lib/data.js and build.js.

// The map's projection: Lambert conformal conic on a sphere, standard parallels 48°40' and
// 53°40' N, central meridian 10°30' E. Scale and offset were fitted to the city dots.
const rad = Math.PI / 180;
const tan = lat => Math.tan(Math.PI / 4 + lat * rad / 2);
const p1 = 48 + 40 / 60, p2 = 53 + 40 / 60;
const n = Math.log(Math.cos(p1 * rad) / Math.cos(p2 * rad)) / Math.log(tan(p2) / tan(p1));
const F = Math.cos(p1 * rad) * Math.pow(tan(p1), n) / n;
function project(lon, lat) {
  const rho = F / Math.pow(tan(lat), n), angle = n * (lon - 10.5) * rad;
  return [5967.39 * rho * Math.sin(angle) + 324.53, 5967.39 * rho * Math.cos(angle) - 4373.12];
}

module.exports = {
  nameDe: 'Deutschland', nameEn: 'Germany',          // breadcrumb, nav, titles
  mapDe: 'Karte von Deutschland', mapEn: 'Map of Germany',   // map's accessible name
  region: { de: 'Bundesland', en: 'federal state' },  // default label of one state page
  regions: { de: 'Bundesländer', en: 'federal states' },
  files: { data: 'js/data.js', life: 'js/city-life.js', famous: 'js/famous-people.js' },
  globals: { data: 'GG_DATA', life: 'GG_CITY_LIFE', famous: 'GG_FAMOUS_PEOPLE' },
  svg: 'germany-map',          // id of the <svg> in today's index.html
  startCity: 'munich',         // first city of the route
  tolerance: 0.6,              // map simplification, in SVG units
  cityStates: ['DE-BE', 'DE-HH', 'DE-HB'],           // shown as "Stadtstaat · city-state"

  // Latitude / longitude lines. areas[0] is the main map (bbox = the viewBox), further
  // entries are insets, each with its own frame and projection.
  graticule: {
    lonStep: 2, latStep: 2,
    areas: [{ bbox: [-44, -4, 678, 854], lon: [0, 22], lat: [44, 58], project }]
  },

  // [longitude, latitude] of every city, to check the graticule against the dots.
  // Source: coordinates of the English Wikipedia articles, read 25 Dec 2026 from
  // https://en.wikipedia.org/w/api.php?action=query&prop=coordinates&titles=Berlin|Hamburg|...
  cityLonLat: {
    berlin: [13.405, 52.52], hamburg: [10, 53.55], munich: [11.575, 48.1375], cologne: [6.9528, 50.9364],
    frankfurt: [8.6822, 50.1106], dresden: [13.74, 51.05], leipzig: [12.375, 51.34], stuttgart: [9.18, 48.7775],
    bremen: [8.8072, 53.0758], nuremberg: [11.0775, 49.4539], duesseldorf: [6.7767, 51.2256], hanover: [9.7167, 52.3667],
    potsdam: [13.0592, 52.4006], mainz: [8.2736, 49.9994], saarbruecken: [7, 49.2333], magdeburg: [11.6392, 52.1317],
    kiel: [10.1394, 54.3233], erfurt: [11.0289, 50.9781], schwerin: [11.4167, 53.6333]
  }
};
