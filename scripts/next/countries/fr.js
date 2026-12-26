'use strict';
// Country config for next/fr/. Read through lib/data.js; see lib/data.js and build.js.
// France is not in today's site: its data and its map live in scripts/next/data/fr/.

// Projections of the map (scripts/next/build-map-fr.py writes these numbers): Lambert conformal
// conic on a sphere, one for the main map and one for each of the five overseas insets.
const R = Math.PI / 180;
function lambert(par1, par2, lat0, lon0, scale, tx, ty) {
  const t = lat => Math.tan(Math.PI / 4 + lat * R / 2);
  const n = Math.log(Math.cos(par1 * R) / Math.cos(par2 * R)) / Math.log(t(par2) / t(par1));
  const F = Math.cos(par1 * R) * t(par1) ** n / n;
  const rho = lat => F / t(lat) ** n;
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
      { bbox: [290, 0, 1065, 720], lon: [-7.03, 13.19], lat: [39.88, 52.78], project: lambert(44, 49, 46.5, 3, 3939.2118, 674.0142, 357.5064) },
      { bbox: [7, 36, 283, 141], lon: [-62.6, -60.41], lat: [15.69, 16.64], lonStep: 2, latStep: 2, project: lambert(15.9, 16.4, 16.2, -61.4, 8431.1297, 159.2893, 84.0725) },
      { bbox: [7, 178, 283, 283], lon: [-62.43, -59.72], lat: [14.18, 15.37], lonStep: 2, latStep: 5, project: lambert(14.45, 14.85, 14.65, -61.0, 6763.4001, 153.7114, 245.4847) },
      { bbox: [7, 320, 283, 425], lon: [-59.39, -46.88], lat: [1.31, 6.9], lonStep: 5, latStep: 5, project: lambert(3.0, 5.0, 4.0, -53.0, 1424.0287, 148.3203, 375.3324) },
      { bbox: [7, 462, 283, 567], lon: [54.34, 56.74], lat: [-21.53, -20.52], lonStep: 5, latStep: 1, project: lambert(-21.3, -20.95, -21.1, 55.5, 7950.904, 139.8428, 524.6823) },
      { bbox: [7, 604, 283, 709], lon: [44.57, 45.77], lat: [-13.1, -12.58], lonStep: 5, latStep: 1, project: lambert(-12.95, -12.7, -12.82, 45.15, 15132.9726, 140.7084, 651.3087) }
    ]
  },
  // [longitude, latitude]: Wikidata P625 of each commune, read 2026-12-25
  cityLonLat: {
    'paris': [2.352222, 48.856667],
    'marseille': [5.376389, 43.296667],
    'lyon': [4.835, 45.7675],
    'toulouse': [1.443333, 43.604444],
    'nice': [7.268333, 43.701944],
    'nantes': [-1.553889, 47.217222],
    'montpellier': [3.877231, 43.610919],
    'strasbourg': [7.752222, 48.573333],
    'bordeaux': [-0.579444, 44.837778],
    'lille': [3.0575, 50.631944],
    'rennes': [-1.680833, 48.114167],
    'rouen': [1.1025, 49.443056],
    'dijon': [5.041944, 47.323056],
    'orleans': [1.904167, 47.902222],
    'ajaccio': [8.736389, 41.925556],
    'basse-terre': [-61.732778, 15.996944],
    'fort-de-france': [-61.066667, 14.6],
    'cayenne': [-52.335, 4.938611],
    'saint-denis': [55.448056, -20.878889],
    'mamoudzou': [45.231667, -12.781389]
  },
};
