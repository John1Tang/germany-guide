'use strict';
// Country config for next/. Read through lib/data.js; see lib/data.js and build.js.

// Projections of today's Russia map (scripts/build_russia_map.py): Albers equal-area conic, one for
// the main map and one for the Kaliningrad inset. That script's source files are not in the repo, so
// scale and offset are fitted: the main map to its city dots, the inset to its city dot, Cape Taran
// and the west, east and north ends of the oblast.
const R = Math.PI / 180;
function albers(par1, par2, lat0, lon0, scale, tx, ty) {
  const n = (Math.sin(par1 * R) + Math.sin(par2 * R)) / 2;
  const c = Math.cos(par1 * R) ** 2 + 2 * n * Math.sin(par1 * R);
  const rho = lat => Math.sqrt(c - 2 * n * Math.sin(lat * R)) / n;
  return (lon, lat) => {
    // Chukotka crosses 180°: -170 and 190 are the same meridian, drawn on the right
    const east = lon < -20 ? lon + 360 : lon;
    const theta = n * (east - lon0) * R, r = rho(lat);
    return [tx + scale * r * Math.sin(theta), ty - scale * (rho(lat0) - r * Math.cos(theta))];
  };
}

module.exports = {
  nameDe: 'Russland', nameEn: 'Russia',
  mapDe: 'Karte von Russland', mapEn: 'Map of Russia',
  region: { de: 'Föderationssubjekt', en: 'federal subject' },
  regions: { de: 'Föderationssubjekte', en: 'federal subjects' },
  files: { data: 'js/ru-data.js', life: 'js/ru-city-life.js', famous: 'js/ru-famous-people.js' },
  globals: { data: 'RU_DATA', life: 'RU_CITY_LIFE', famous: 'RU_FAMOUS_PEOPLE' },   // no GG_ prefix
  svg: 'russia-map',
  startCity: 'moscow',
  tolerance: 0.6,
  graticule: {
    lonStep: 20, latStep: 5,
    areas: [
      // longitudes run past 180 (190 = 170° W)
      { bbox: [0, 0, 1100, 640], lon: [0, 210], lat: [35, 85], project: albers(50, 70, 62, 100, 800.9089, 609.859, 396.7573) },
      // Kaliningrad inset, below its title line; only 3° wide, so it needs its own steps
      { bbox: [18, 516, 188, 626], lon: [19, 24], lat: [54, 56], lonStep: 1, latStep: 0.5, project: albers(54.2, 55.2, 54.8, 21, 3580.1305, 94.1828, 556.6556) }
    ]
  },
  // [longitude, latitude] from the English Wikipedia page of each city, read 2026-12-25
  // (Magas: Russian Wikipedia; Kaliningrad: Königsberg Cathedral, in the city centre)
  cityLonLat: {
    'gorno-altaysk': [85.9667, 51.95],
    pskov: [28.3333, 57.8167],
    krasnodar: [38.9667, 45.0333],
    cherkessk: [42.05, 44.2167],
    nalchik: [43.6167, 43.4833],
    vladikavkaz: [44.6775, 43.04],
    magas: [44.8167, 43.1667],
    grozny: [45.6986, 43.3125],
    makhachkala: [47.505, 42.9825],
    murmansk: [33.075, 68.9706],
    petrozavodsk: [34.3333, 61.7833],
    gatchina: [30.1333, 59.5833],
    kaliningrad: [20.5117, 54.7064],
    smolensk: [32.0453, 54.7828],
    bryansk: [34.3667, 53.2425],
    kursk: [36.1833, 51.7167],
    belgorod: [36.6, 50.6],
    voronezh: [39.2106, 51.6717],
    'rostov-on-don': [39.71, 47.2225],
    'ulan-ude': [107.6, 51.8333],
    kyzyl: [94.45, 51.7167],
    chita: [113.4667, 52.05],
    blagoveshchensk: [127.5333, 50.25],
    birobidzhan: [132.9333, 48.8],
    khabarovsk: [135.0833, 48.4833],
    vladivostok: [131.8853, 43.115],
    tyumen: [65.5333, 57.15],
    kurgan: [65.35, 55.4667],
    omsk: [73.3667, 54.9833],
    novosibirsk: [82.95, 55.05],
    chelyabinsk: [61.3758, 55.1547],
    barnaul: [83.7764, 53.3486],
    orenburg: [55.1, 51.7833],
    saratov: [46.035, 51.53],
    astrakhan: [48.035, 46.35],
    volgograd: [44.5147, 48.7086],
    simferopol: [34.1, 44.95],
    magadan: [150.8, 59.5667],
    'yuzhno-sakhalinsk': [142.7333, 46.9667],
    sevastopol: [33.5225, 44.605],
    anadyr: [177.5167, 64.7333],
    salekhard: [66.6, 66.5333],
    'naryan-mar': [53.05, 67.6333],
    yakutsk: [129.73, 62.03],
    'saint-petersburg': [30.3086, 59.9375],
    arkhangelsk: [40.5375, 64.5431],
    krasnoyarsk: [92.8719, 56.0089],
    elista: [44.2667, 46.3167],
    'petropavlovsk-kamchatsky': [158.65, 53.0167],
    ufa: [55.9475, 54.7261],
    yekaterinburg: [60.6128, 56.8356],
    'khanty-mansiysk': [69, 61],
    lipetsk: [39.6, 52.6167],
    tambov: [41.4539, 52.7231],
    tomsk: [84.9667, 56.5],
    kazan: [49.1089, 55.7964],
    ulyanovsk: [48.3667, 54.3167],
    penza: [45, 53.2],
    kemerovo: [86.0667, 55.3667],
    oryol: [36.0694, 52.9686],
    irkutsk: [104.28, 52.2892],
    abakan: [91.4397, 53.7194],
    saransk: [45.1833, 54.1833],
    kaluga: [36.2833, 54.55],
    kostroma: [40.9269, 57.7681],
    yaroslavl: [39.8933, 57.6264],
    vladimir: [40.4058, 56.1286],
    ryazan: [39.7425, 54.63],
    ivanovo: [40.9819, 56.9967],
    'nizhny-novgorod': [44.0075, 56.3269],
    tula: [37.6167, 54.2],
    cheboksary: [47.2333, 56.15],
    vologda: [39.9, 59.2167],
    'veliky-novgorod': [31.2667, 58.55],
    tver: [35.9242, 56.8625],
    krasnogorsk: [37.3386, 55.8217],
    moscow: [37.6178, 55.7558],
    'yoshkar-ola': [47.8833, 56.65],
    kirov: [49.6833, 58.6],
    izhevsk: [53.1833, 56.8333],
    syktyvkar: [50.8167, 61.6667],
    perm: [56.3167, 58],
    samara: [50.1408, 53.2028],
    stavropol: [41.9833, 45.05],
    maykop: [40.0833, 44.6]
  }
};
