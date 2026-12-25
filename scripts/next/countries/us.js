'use strict';
// Country config for next/. Read through lib/data.js; see lib/data.js and build.js.

// Projections of today's USA map (scripts/build_us_map.py): Albers equal-area conic, one for the
// lower 48 states and one each for the Alaska and Hawaii insets. Scale and offset are fitted to
// index.html: 52 city dots (largest error 0.07 svg units); for the insets the city dot plus capes
// of the drawn outline (other capes land within 0.2 units).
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
  nameDe: 'USA', nameEn: 'United States', nameEnIn: 'the United States',
  mapDe: 'Karte der USA', mapEn: 'Map of the United States',
  region: { de: 'Bundesstaat', en: 'state' },
  regions: { de: 'Gebiete (50 Bundesstaaten und Washington, D.C.)', en: 'areas (50 states and Washington, D.C.)' },
  files: { data: 'js/us-data.js', life: 'js/us-city-life.js', famous: 'js/us-famous-people.js' },
  globals: { data: 'GG_US_DATA', life: 'GG_US_CITY_LIFE', famous: 'GG_US_FAMOUS_PEOPLE' },
  svg: 'usa-map',
  startCity: 'washington-dc',
  tolerance: 0.6,
  graticule: {
    lonStep: 10, latStep: 10,
    areas: [
      { bbox: [-10, -10, 990, 834.565], lon: [-140, -50], lat: [10, 60], project: albers(29.5, 45.5, 37.5, -96, 1280.4816, 500.0715, 347.8326) },
      // Alaska and Hawaii insets; they start below their title lines
      { bbox: [12, 670, 308, 806], lon: [-180, -120], lat: [50, 75], lonStep: 20, project: albers(55, 65, 62, -154, 409.8851, 167.3991, 733.4783) },
      { bbox: [312, 694, 488, 792], lon: [-165, -150], lat: [15, 25], lonStep: 2, latStep: 2, project: albers(18.5, 21.5, 20.5, -157, 1545.3976, 412.8448, 736.9266) }
    ]
  },
  // [longitude, latitude] from the English Wikipedia article of each city, read 25 Dec 2026.
  // Raleigh: the State Capitol, since the city article gives a point far from the centre.
  cityLonLat: {
    montgomery: [-86.3, 32.3675],
    juneau: [-134.4161, 58.3],
    phoenix: [-112.0739, 33.4483],
    'little-rock': [-92.2881, 34.7444],
    sacramento: [-121.4939, 38.5811],
    denver: [-104.99, 39.74],
    hartford: [-72.6742, 41.7625],
    dover: [-75.5244, 39.1581],
    'washington-dc': [-77.0164, 38.9047],
    tallahassee: [-84.2819, 30.4419],
    atlanta: [-84.39, 33.7489],
    honolulu: [-157.85, 21.3],
    boise: [-116.2017, 43.6158],
    'springfield-il': [-89.645, 39.7975],
    indianapolis: [-86.1581, 39.7686],
    topeka: [-95.6956, 39.0347],
    frankfort: [-84.8667, 38.2],
    'baton-rouge': [-91.1786, 30.4475],
    'augusta-me': [-69.7794, 44.3106],
    annapolis: [-76.5011, 38.9731],
    boston: [-71.0578, 42.3603],
    lansing: [-84.56, 42.7142],
    'saint-paul': [-93.1039, 44.9478],
    jackson: [-90.1847, 32.2989],
    'jefferson-city': [-92.1758, 38.5678],
    helena: [-112.0264, 46.5964],
    lincoln: [-96.6747, 40.8103],
    'carson-city': [-119.7669, 39.1644],
    concord: [-71.5381, 43.2067],
    trenton: [-74.7658, 40.2203],
    'santa-fe': [-105.9386, 35.6875],
    albany: [-73.7572, 42.6525],
    bismarck: [-100.7686, 46.8146],
    columbus: [-83.0006, 39.9622],
    'oklahoma-city': [-97.5214, 35.4686],
    salem: [-123.0389, 44.94],
    harrisburg: [-76.8756, 40.2697],
    providence: [-71.4222, 41.8236],
    'columbia-sc': [-81.0347, 34.0006],
    pierre: [-100.3206, 44.3747],
    nashville: [-86.7744, 36.1622],
    austin: [-97.7431, 30.2672],
    'salt-lake-city': [-111.8911, 40.7608],
    montpelier: [-72.5647, 44.2597],
    richmond: [-77.4367, 37.5408],
    olympia: [-122.9008, 47.0378],
    'charleston-wv': [-81.6326, 38.3498],
    madison: [-89.3842, 43.0747],
    cheyenne: [-104.7897, 41.1211],
    'new-york': [-74.0061, 40.7128],
    'los-angeles': [-118.25, 34.05],
    'des-moines': [-93.6208, 41.5908],
    raleigh: [-78.6391, 35.7804],
    chicago: [-87.6278, 41.8819]
  }
};
