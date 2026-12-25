'use strict';
// Country config for next/. Read through lib/data.js; see lib/data.js and build.js.

// Projection of today's China map: Albers equal-area conic (scripts/build_china_map.py:
// standard parallels 25° and 47° N, origin 36° N, central meridian 105° E).
// Scale and offset are fitted to the 35 city dots in index.html (largest error 0.07 svg units).
const R = Math.PI / 180;
const N = (Math.sin(25 * R) + Math.sin(47 * R)) / 2;
const C = Math.cos(25 * R) ** 2 + 2 * N * Math.sin(25 * R);
const rho = lat => Math.sqrt(C - 2 * N * Math.sin(lat * R)) / N;
const SCALE = 1100.5932, TX = 486.4812, TY = 391.9932;

function project(lon, lat) {
  const theta = N * (lon - 105) * R, r = rho(lat);
  return [TX + SCALE * r * Math.sin(theta), TY - SCALE * (rho(36) - r * Math.cos(theta))];
}

module.exports = {
  nameDe: 'China', nameEn: 'China',
  mapDe: 'Karte von China', mapEn: 'Map of China',
  region: { de: 'Region', en: 'region' },
  regions: { de: 'Regionen', en: 'regions' },
  files: { data: 'js/china-data.js', life: 'js/china-city-life.js', famous: 'js/china-famous-people.js' },
  globals: { data: 'GG_CN_DATA', life: 'GG_CN_CITY_LIFE', famous: 'GG_CN_FAMOUS_PEOPLE' },
  svg: 'china-map',
  startCity: 'beijing',
  tolerance: 0.6,
  graticule: {
    lonStep: 10, latStep: 10,
    areas: [{ bbox: [-20, -10, 920, 786.824], lon: [60, 150], lat: [10, 60], project }]   // one frame, no insets
  },
  // Reference coordinates [lon, lat] from Wikidata (P625), read 25 Dec 2026; not from the map script.
  cityLonLat: {
    beijing: [116.4075, 39.904],
    tianjin: [117.2056, 39.1467],
    shijiazhuang: [114.51, 38.0425],
    taiyuan: [112.5425, 37.8733],
    hohhot: [111.6629, 40.8151],
    shenyang: [123.4281, 41.8025],
    changchun: [125.3228, 43.88],
    harbin: [126.6333, 45.75],
    shanghai: [121.4692, 31.2325],
    nanjing: [118.7789, 32.0608],
    hangzhou: [120.1675, 30.25],
    hefei: [117.2808, 31.8639],
    fuzhou: [119.2917, 26.0769],
    nanchang: [115.8872, 28.6842],
    jinan: [116.9833, 36.6667],
    zhengzhou: [113.6605, 34.7492],
    wuhan: [114.2975, 30.595],
    changsha: [112.9709, 28.1987],
    guangzhou: [113.26, 23.13],
    shenzhen: [114.0544, 22.5467],
    nanning: [108.315, 22.8192],
    haikou: [110.32, 20.02],
    chongqing: [106.5069, 29.55],
    chengdu: [104.0633, 30.66],
    guiyang: [106.7078, 26.5794],
    kunming: [102.7061, 25.0433],
    lhasa: [91.1175, 29.6539],
    xian: [108.9422, 34.2611],
    lanzhou: [103.8318, 36.0617],
    xining: [101.7787, 36.6239],
    yinchuan: [106.225, 38.485],
    urumqi: [87.6125, 43.8225],
    taipei: [121.5625, 25.0375],
    hongkong: [114.1586, 22.2783],
    macau: [113.5381, 22.19]
  }
};
