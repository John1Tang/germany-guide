#!/usr/bin/env python3
"""Build Russia interactive SVG with Kaliningrad inset; unwrap Chukotka across antimeridian."""
import json, math
from pathlib import Path

ROOT = Path('/workspace/germany-guide')
BUILD = ROOT / 'build-notes' / 'countries'

ru = json.load(open(BUILD / 'ru_admin1.geojson'))
caps = json.load(open(BUILD / 'ru_capitals.json'))
countries = json.load(open('/workspace/germany-guide-build/countries.geojson'))

REGIONS = {f['properties']['id']: (f['properties']['name'], f['properties']['nameEn']) for f in ru['features']}
KALIN = 'RU-KGD'
MAINLAND = set(REGIONS) - {KALIN}

def polys_of(geom):
    if geom['type'] == 'Polygon':
        return [geom['coordinates']]
    if geom['type'] == 'MultiPolygon':
        return geom['coordinates']
    return []

def unwrap_lon(lon):
    """Shift western hemisphere leftovers of Chukotka so the Far East stays contiguous."""
    if lon < -20:
        return lon + 360.0
    return lon

# Albers for main Russia
phi1, phi2 = math.radians(50), math.radians(70)
phi0, lam0 = math.radians(62), math.radians(100)

def albers(lon, lat, lam0_=lam0, phi0_=phi0, phi1_=phi1, phi2_=phi2):
    n = 0.5 * (math.sin(phi1_) + math.sin(phi2_))
    Cc = math.cos(phi1_) ** 2 + 2 * n * math.sin(phi1_)
    lam = math.radians(lon)
    phi = math.radians(lat)
    rho = math.sqrt(max(0, Cc - 2 * n * math.sin(phi))) / n
    rho0 = math.sqrt(max(0, Cc - 2 * n * math.sin(phi0_))) / n
    theta = n * (lam - lam0_)
    x = rho * math.sin(theta)
    y = rho0 - rho * math.cos(theta)
    return x, -y

def geom_path(geom, proj, unwrap=False, collect=None):
    d = []
    xs, ys = [], []
    for poly in polys_of(geom):
        for ring in poly:
            pts = []
            for lon, lat in ring:
                if unwrap:
                    lon = unwrap_lon(lon)
                x, y = proj(lon, lat)
                pts.append((x, y))
                if collect is not None:
                    collect.append((x, y))
                xs.append(x)
                ys.append(y)
            if pts:
                d.append('M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts) + ' Z')
    cen = (sum(xs) / len(xs), sum(ys) / len(ys)) if xs else (0, 0)
    return ' '.join(d), cen

# First pass: project mainland to fit
raw_pts = []
for f in ru['features']:
    rid = f['properties']['id']
    if rid == KALIN:
        continue
    geom_path(f['geometry'], albers, unwrap=True, collect=raw_pts)

xs = [p[0] for p in raw_pts]
ys = [p[1] for p in raw_pts]
minx, maxx, miny, maxy = min(xs), max(xs), min(ys), max(ys)
dx, dy = maxx - minx, maxy - miny
W, H = 1100, 640
inset_w, inset_h = 170, 130
usable_w = W - 30
usable_h = H - 20
scale = min(usable_w / dx, usable_h / dy) * 0.96
ox = 20 - minx * scale + (usable_w - dx * scale) / 2
oy = 12 - miny * scale + (usable_h - dy * scale) / 2

def proj_main(lon, lat):
    x, y = albers(unwrap_lon(lon), lat)
    return x * scale + ox, y * scale + oy

state_paths = {}
state_centroids = {}
for f in ru['features']:
    rid = f['properties']['id']
    if rid == KALIN:
        continue
    d, cen = geom_path(f['geometry'], proj_main, unwrap=True)
    state_paths[rid] = d
    state_centroids[rid] = cen

# Kaliningrad inset (local Albers around 21E, 55N)
k_phi1, k_phi2 = math.radians(54.2), math.radians(55.2)
k_phi0, k_lam0 = math.radians(54.8), math.radians(21.0)

def albers_kal(lon, lat):
    return albers(lon, lat, lam0_=k_lam0, phi0_=k_phi0, phi1_=k_phi1, phi2_=k_phi2)

kal_f = next(f for f in ru['features'] if f['properties']['id'] == KALIN)
kal_raw = []
geom_path(kal_f['geometry'], albers_kal, unwrap=False, collect=kal_raw)
kx0, kx1 = min(p[0] for p in kal_raw), max(p[0] for p in kal_raw)
ky0, ky1 = min(p[1] for p in kal_raw), max(p[1] for p in kal_raw)
kdx, kdy = kx1 - kx0, ky1 - ky0
ibox_x, ibox_y = 18, H - inset_h - 14
kscale = min((inset_w - 36) / max(kdx, 1e-6), (inset_h - 40) / max(kdy, 1e-6)) * 0.88
kox = ibox_x + 18 - kx0 * kscale + ((inset_w - 36) - kdx * kscale) / 2
koy = ibox_y + 30 - ky0 * kscale

def proj_kal(lon, lat):
    x, y = albers_kal(lon, lat)
    return x * kscale + kox, y * kscale + koy

d, cen = geom_path(kal_f['geometry'], proj_kal, unwrap=False)
state_paths[KALIN] = d
state_centroids[KALIN] = cen

# Neighbours (rough)
NEIGH = {
    'Norway', 'Finland', 'Estonia', 'Latvia', 'Lithuania', 'Poland', 'Belarus',
    'Ukraine', 'Georgia', 'Azerbaijan', 'Kazakhstan', 'Mongolia', 'China',
    'North Korea', 'United States of America', 'Japan'
}
NEIGH_DE = {
    'Norway': 'Norwegen', 'Finland': 'Finnland', 'Estonia': 'Estland', 'Latvia': 'Lettland',
    'Lithuania': 'Litauen', 'Poland': 'Polen', 'Belarus': 'Belarus', 'Ukraine': 'Ukraine',
    'Georgia': 'Georgien', 'Azerbaijan': 'Aserbaidschan', 'Kazakhstan': 'Kasachstan',
    'Mongolia': 'Mongolei', 'China': 'China', 'North Korea': 'Nordkorea',
    'United States of America': 'USA (Alaska)', 'Japan': 'Japan'
}
neigh_paths = []
for f in countries['features']:
    name = f['properties'].get('ADMIN') or f['properties'].get('NAME')
    if name not in NEIGH:
        continue
    # project with unwrap for Alaska edge
    d, _ = geom_path(f['geometry'], proj_main, unwrap=True)
    if d:
        neigh_paths.append((name, d))

def esc(s):
    return (s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;'))

palette = [
    '#f6d6a8', '#cfe8c9', '#c9daf8', '#f2c9d8', '#e2d4f0', '#d7ebe3', '#fde2c8', '#d4e6f1',
    '#f5d0c5', '#e8e0c5', '#cde4d8', '#ead4e8', '#d9e8f5', '#f0d9c8', '#dce6c9', '#e8d5d5',
    '#c9e0e8', '#efe0c9', '#d5d9f0', '#e6dcc8'
]
colors = {rid: palette[i % len(palette)] for i, rid in enumerate(sorted(REGIONS))}

vb = f'0 0 {W} {H}'
svg = []
svg.append(
    f'<svg id="russia-map" xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="group" '
    f'aria-label="Interactive map of Russia with federal subjects and capital cities" font-family="inherit" hidden>'
)
svg.append(
    '  <defs><filter id="soft-shadow-ru" x="-10%" y="-10%" width="120%" height="120%">'
    '<feDropShadow dx="0" dy="1.2" stdDeviation="1.8" flood-color="#3b4a5a" flood-opacity="0.22"/>'
    '</filter></defs>'
)
svg.append(f'  <rect class="sea" x="-80" y="-80" width="{W + 160}" height="{H + 160}" fill="#d4e7f2"/>')
svg.append('  <g class="neighbors" aria-hidden="true">')
for name, d in neigh_paths:
    svg.append(f'    <path d="{d}" fill="#ebe7df" stroke="#cfc8ba" stroke-width="0.6"/>')
# a few neighbour labels placed roughly
labels = {
    'Norway': (180, 70), 'Finland': (250, 110), 'Kazakhstan': (420, 520),
    'Mongolia': (700, 480), 'China': (860, 430), 'Ukraine': (200, 430),
}
for name, (lx, ly) in labels.items():
    de = NEIGH_DE.get(name, name)
    svg.append(f'    <text class="neighbor-label" x="{lx}" y="{ly}" text-anchor="middle" font-size="11">{esc(de)}</text>')
svg.append('  </g>')

svg.append('  <g class="states" filter="url(#soft-shadow-ru)">')
for rid in sorted(state_paths):
    if rid == KALIN:
        continue
    de, en = REGIONS[rid]
    d = state_paths[rid]
    svg.append(
        f'    <path id="state-{rid}" class="state" data-state="{rid}" tabindex="0" role="button" '
        f'aria-label="{esc(de)} ({esc(en)})" d="{d}" fill="{colors[rid]}" stroke="#5a6a7a" stroke-width="0.7"/>'
    )
svg.append('  </g>')

# Kaliningrad inset
svg.append('  <g class="inset kaliningrad">')
svg.append(
    f'    <rect x="{ibox_x}" y="{ibox_y}" width="{inset_w}" height="{inset_h}" rx="8" '
    f'fill="#eef5fa" stroke="#9aa8b5" stroke-width="1.2"/>'
)
svg.append(
    f'    <text class="inset-label" x="{ibox_x + inset_w / 2}" y="{ibox_y + 16}" text-anchor="middle" font-size="11">'
    f'Kaliningrad · Kaliningrad</text>'
)
svg.append(
    f'    <path id="state-{KALIN}" class="state" data-state="{KALIN}" tabindex="0" role="button" '
    f'aria-label="{esc(REGIONS[KALIN][0])} ({esc(REGIONS[KALIN][1])})" d="{state_paths[KALIN]}" '
    f'fill="{colors[KALIN]}" stroke="#5a6a7a" stroke-width="1.0"/>'
)
svg.append('  </g>')

# state labels — only for larger / important ones to reduce clutter
LABEL_IDS = {
    'RU-MOS', 'RU-SPE', 'RU-KDA', 'RU-SVE', 'RU-NVS', 'RU-TA', 'RU-SA', 'RU-KYA',
    'RU-KHA', 'RU-PRI', 'RU-IRK', 'RU-ARK', 'RU-MUR', 'RU-KAM', 'RU-CHU', 'RU-YAN',
    'RU-KHM', 'RU-BA', 'RU-ROS', 'RU-VGG', 'RU-PER', 'RU-ZAB', 'RU-BU', 'RU-KR',
    'RU-KO', 'RU-DA', 'UA-43'
}
svg.append('  <g class="state-labels" aria-hidden="true">')
for rid in LABEL_IDS:
    if rid not in state_centroids or rid == KALIN:
        continue
    x, y = state_centroids[rid]
    de = REGIONS[rid][0]
    short = de.split('(')[0].strip()
    if len(short) > 14:
        short = short[:12] + '…'
    svg.append(
        f'    <text class="state-label" data-state="{rid}" x="{x:.1f}" y="{y:.1f}" '
        f'text-anchor="middle" font-size="9"><tspan x="{x:.1f}" dy="0">{esc(short)}</tspan></text>'
    )
svg.append('  </g>')

# cities
svg.append('  <g class="cities">')
for rid, c in caps.items():
    cid, de, en, lon, lat = c['id'], c['de'], c['en'], c['lon'], c['lat']
    if rid == KALIN:
        x, y = proj_kal(lon, lat)
    else:
        x, y = proj_main(lon, lat)
    label = de if de == en else f'{de} ({en})'
    # only label major cities on map to reduce overlap
    show_label = cid in {
        'moscow', 'saint-petersburg', 'novosibirsk', 'yekaterinburg', 'kazan', 'nizhny-novgorod',
        'krasnodar', 'vladivostok', 'kaliningrad', 'yakutsk', 'murmansk', 'irkutsk', 'krasnoyarsk',
        'rostov-on-don', 'samara', 'ufa', 'perm', 'volgograd', 'khabarovsk', 'anadyr', 'simferopol',
        'sevastopol', 'petropavlovsk-kamchatsky'
    }
    svg.append(
        f'    <g id="city-{cid}" class="city" data-city="{cid}" data-state="{rid}" tabindex="0" '
        f'role="button" aria-label="{esc(label)} – city">'
    )
    svg.append(f'      <title>{esc(label)}</title>')
    svg.append(f'      <circle class="city-hit" cx="{x:.1f}" cy="{y:.1f}" r="10" fill="transparent"/>')
    r = 3.6 if show_label else 2.8
    svg.append(f'      <circle class="city-dot" cx="{x:.1f}" cy="{y:.1f}" r="{r}"/>')
    if show_label:
        dx, dy, anchor = 7, -7, 'start'
        if cid in ('moscow', 'saint-petersburg'):
            dy = -10
        svg.append(
            f'      <text class="city-label" x="{x + dx:.1f}" y="{y + dy:.1f}" text-anchor="{anchor}" '
            f'font-size="10">{esc(de)}</text>'
        )
    svg.append('    </g>')
svg.append('  </g>')
svg.append('</svg>')

out = '\n'.join(svg)
(BUILD / 'russia_map.svg').write_text(out)
meta = {
    'regions': {k: {'nameDe': v[0], 'nameEn': v[1]} for k, v in REGIONS.items()},
    'cities': [
        {'id': c['id'], 'de': c['de'], 'en': c['en'], 'state': rid, 'lon': c['lon'], 'lat': c['lat']}
        for rid, c in caps.items()
    ],
    'viewBox': vb,
    'width': W,
    'height': H,
    'notes': {
        'antimeridian': 'Chukotka longitudes < -20° shifted +360° so the Far East is contiguous.',
        'kaliningrad': 'Inset bottom-left.',
        'disputed': 'Crimea (UA-43) and Sevastopol (UA-40) included as Natural Earth places them under adm0_a3=RUS; status internationally disputed; labels mark disputed.',
        'dropped': 'RU-X01~ nameless Natural Earth artifact dropped.',
    },
}
json.dump(meta, open(BUILD / 'russia_meta.json', 'w'), ensure_ascii=False, indent=2)
print('russia svg', len(out), 'regions', len(state_paths), 'cities', len(caps))
print('missing paths', [r for r in REGIONS if r not in state_paths])
