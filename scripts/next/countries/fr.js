'use strict';
// Country config for next/fr/. Read through lib/data.js; see lib/data.js and build.js.
// France is not in today's site: its data and its map live in scripts/next/data/fr/.

// Lambert conformal conic: for Europe the parameters of the official Lambert-93 (standard parallels
// 44° and 49° N, origin 46.5° N 3° E), one local cone for each overseas inset. Scale and offset, and
// the inset frames below, are the numbers the map script writes with scripts/next/data/fr/map.svg.
const R = Math.PI / 180;
function lambert(par1, par2, lat0, lon0, scale, tx, ty) {
  const t = lat => Math.tan(Math.PI / 4 + lat * R / 2);
  const n = Math.log(Math.cos(par1 * R) / Math.cos(par2 * R)) / Math.log(t(par2) / t(par1));
  const f = Math.cos(par1 * R) * t(par1) ** n / n;
  const rho = lat => f / t(lat) ** n;
  return (lon, lat) => {
    const theta = n * (lon - lon0) * R, r = rho(lat);
    return [tx + scale * r * Math.sin(theta), ty - scale * (rho(lat0) - r * Math.cos(theta))];
  };
}

module.exports = {
  nameDe: 'Frankreich', nameEn: 'France',
  siteName: 'France Guide',
  mapDe: 'Karte von Frankreich', mapEn: 'Map of France',
  region: { de: 'Region', en: 'region' },
  regions: { de: 'Regionen (13 in Europa, 5 in Übersee)', en: 'regions (13 in Europe, 5 overseas)' },
  files: { data: 'scripts/next/data/fr/data.js', life: 'scripts/next/data/fr/city-life.js',
    famous: 'scripts/next/data/fr/famous-people.js', family: 'scripts/next/data/fr/family-names.js' },
  globals: { data: 'GG_FR_DATA', life: 'GG_FR_CITY_LIFE', famous: 'GG_FR_FAMOUS_PEOPLE', family: 'GG_FR_FAMILY_NAMES' },
  svg: 'france-map',
  svgFile: 'scripts/next/data/fr/map.svg',
  projection: 'lambert',
  legendBoxHtml: '<p class="legend-title"><span lang="de">Nachbarn und Meere</span> · Neighbouring countries and seas</p>' +
    '<p class="legend-body">Spanien · Spain · Italien · Italy · Schweiz · Switzerland · Deutschland · Germany · Luxemburg · Luxembourg · ' +
    'Belgien · Belgium · Vereinigtes Königreich · United Kingdom · Andorra · Andorra · Monaco · Monaco · Brasilien · Brazil · Suriname · Suriname · ' +
    'Atlantik · Atlantic Ocean · Golf von Biskaya · Bay of Biscay · Ärmelkanal · English Channel · Nordsee · North Sea · Mittelmeer · Mediterranean Sea</p>',
  startCity: 'paris',
  tolerance: 0.6,
  noOldSite: true, // no "previous version": today's site has no France
  sourced: true, // every factual text shows its sources, and check.js demands them
  graticule: {
    lonStep: 2, latStep: 2,
    areas: [
      { bbox: [0, 0, 1000, 800], lon: [-12, 16], lat: [38, 54], project: lambert(44, 49, 46.5, 3, 4000, 600, 400) },
      // insets, below their title lines: Guadeloupe, Martinique, French Guiana, Réunion, Mayotte
      { bbox: [10, 30, 160, 160], lon: [-64, -59], lat: [14, 18], lonStep: 0.5, latStep: 0.5, project: lambert(15.7, 16.7, 16.2, -61.55, 4500, 85, 95) },
      { bbox: [10, 188, 160, 318], lon: [-63, -59], lat: [13, 16.5], lonStep: 0.5, latStep: 0.5, project: lambert(14.3, 15, 14.65, -61, 8000, 85, 253) },
      { bbox: [10, 346, 160, 476], lon: [-57, -49], lat: [0, 8], lonStep: 2, latStep: 2, project: lambert(3, 5, 4, -53, 1500, 85, 411) },
      { bbox: [10, 504, 160, 634], lon: [53, 58], lat: [-23, -19], lonStep: 0.5, latStep: 0.5, project: lambert(-21.4, -20.9, -21.1, 55.5, 7000, 85, 569) },
      { bbox: [10, 662, 160, 792], lon: [43, 47], lat: [-14.5, -11], lonStep: 0.25, latStep: 0.25, project: lambert(-13, -12.6, -12.83, 45.17, 12000, 85, 727) }
    ]
  },
  // [lon, lat] from Wikidata coordinate location (P625), read 25 Dec 2026
  cityLonLat: {
    paris: [2.3522, 48.8567], lyon: [4.835, 45.7675], marseille: [5.3764, 43.2967], toulouse: [1.4433, 43.6044],
    nice: [7.2683, 43.7019], nantes: [-1.5539, 47.2172], montpellier: [3.8772, 43.6109], strasbourg: [7.7522, 48.5733],
    bordeaux: [-0.5794, 44.8378], lille: [3.0575, 50.6319], rennes: [-1.6808, 48.1142], dijon: [5.0419, 47.3231],
    orleans: [1.9042, 47.9022], rouen: [1.1025, 49.4431], ajaccio: [8.7364, 41.9256], 'basse-terre': [-61.7328, 15.9969],
    'fort-de-france': [-61.0667, 14.6], cayenne: [-52.335, 4.9386], 'saint-denis': [55.448, -20.8789], mamoudzou: [45.2317, -12.7814]
  }
};
