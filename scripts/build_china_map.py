#!/usr/bin/env python3
"""Build China interactive SVG map (provinces + Taiwan/HK/Macau) and inject into index later."""
import json, math
from pathlib import Path

ROOT = Path('/workspace/germany-guide')
BUILD = ROOT / 'build-notes' / 'countries'

# Albers equal-area for China
phi1, phi2 = math.radians(25), math.radians(47)
phi0, lam0 = math.radians(36), math.radians(105)
n_alb = 0.5 * (math.sin(phi1) + math.sin(phi2))
C = math.cos(phi1)**2 + 2*n_alb*math.sin(phi1)
def albers(lon, lat):
    lam = math.radians(lon); phi = math.radians(lat)
    rho = math.sqrt(C - 2*n_alb*math.sin(phi)) / n_alb
    rho0 = math.sqrt(C - 2*n_alb*math.sin(phi0)) / n_alb
    theta = n_alb * (lam - lam0)
    x = rho * math.sin(theta)
    y = rho0 - rho * math.cos(theta)
    return x, -y

def polys_of(geom):
    if geom['type'] == 'Polygon': return [geom['coordinates']]
    if geom['type'] == 'MultiPolygon': return geom['coordinates']
    return []

cn = json.load(open(BUILD/'cn_admin1.geojson'))
special = json.load(open(BUILD/'neighbors_and_special.geojson'))

# Region metadata: id, de, en, postal
REGIONS = {
    'CN-BJ': ('Peking', 'Beijing', 'BJ'),
    'CN-TJ': ('Tianjin', 'Tianjin', 'TJ'),
    'CN-HE': ('Hebei', 'Hebei', 'HB'),
    'CN-SX': ('Shanxi', 'Shanxi', 'SX'),
    'CN-NM': ('Innere Mongolei', 'Inner Mongolia', 'NM'),
    'CN-LN': ('Liaoning', 'Liaoning', 'LN'),
    'CN-JL': ('Jilin', 'Jilin', 'JL'),
    'CN-HL': ('Heilongjiang', 'Heilongjiang', 'HL'),
    'CN-SH': ('Shanghai', 'Shanghai', 'SH'),
    'CN-JS': ('Jiangsu', 'Jiangsu', 'JS'),
    'CN-ZJ': ('Zhejiang', 'Zhejiang', 'ZJ'),
    'CN-AH': ('Anhui', 'Anhui', 'AH'),
    'CN-FJ': ('Fujian', 'Fujian', 'FJ'),
    'CN-JX': ('Jiangxi', 'Jiangxi', 'JX'),
    'CN-SD': ('Shandong', 'Shandong', 'SD'),
    'CN-HA': ('Henan', 'Henan', 'HE'),
    'CN-HB': ('Hubei', 'Hubei', 'HU'),
    'CN-HN': ('Hunan', 'Hunan', 'HN'),
    'CN-GD': ('Guangdong', 'Guangdong', 'GD'),
    'CN-GX': ('Guangxi', 'Guangxi', 'GX'),
    'CN-HI': ('Hainan', 'Hainan', 'HA'),
    'CN-CQ': ('Chongqing', 'Chongqing', 'CQ'),
    'CN-SC': ('Sichuan', 'Sichuan', 'SC'),
    'CN-GZ': ('Guizhou', 'Guizhou', 'GZ'),
    'CN-YN': ('Yunnan', 'Yunnan', 'YN'),
    'CN-XZ': ('Tibet', 'Tibet', 'XZ'),
    'CN-SN': ('Shaanxi', 'Shaanxi', 'SA'),
    'CN-GS': ('Gansu', 'Gansu', 'GS'),
    'CN-QH': ('Qinghai', 'Qinghai', 'QH'),
    'CN-NX': ('Ningxia', 'Ningxia', 'NX'),
    'CN-XJ': ('Xinjiang', 'Xinjiang', 'XJ'),
    'CN-TW': ('Taiwan', 'Taiwan', None),
    'CN-HK': ('Hongkong', 'Hong Kong', None),
    'CN-MO': ('Macau', 'Macau', None),
}
# map Natural Earth postal -> our id
POSTAL_TO_ID = {v[2]: k for k,v in REGIONS.items() if v[2]}
# Natural Earth uses HA for Hainan, HE for Henan, HU for Hubei, SA for Shaanxi, HB for Hebei
NE_POSTAL_FIX = {
    'BJ':'CN-BJ','TJ':'CN-TJ','HB':'CN-HE','SX':'CN-SX','NM':'CN-NM','LN':'CN-LN','JL':'CN-JL','HL':'CN-HL',
    'SH':'CN-SH','JS':'CN-JS','ZJ':'CN-ZJ','AH':'CN-AH','FJ':'CN-FJ','JX':'CN-JX','SD':'CN-SD',
    'HE':'CN-HA','HU':'CN-HB','HN':'CN-HN','GD':'CN-GD','GX':'CN-GX','HA':'CN-HI','CQ':'CN-CQ',
    'SC':'CN-SC','GZ':'CN-GZ','YN':'CN-YN','XZ':'CN-XZ','SA':'CN-SN','GS':'CN-GS','QH':'CN-QH',
    'NX':'CN-NX','XJ':'CN-XJ',
}

CITIES = [
    # id, de, en, region, lon, lat
    ('beijing','Peking','Beijing','CN-BJ',116.4074,39.9042),
    ('tianjin','Tianjin','Tianjin','CN-TJ',117.2008,39.0842),
    ('shijiazhuang','Shijiazhuang','Shijiazhuang','CN-HE',114.5149,38.0428),
    ('taiyuan','Taiyuan','Taiyuan','CN-SX',112.5489,37.8706),
    ('hohhot','Hohhot','Hohhot','CN-NM',111.6708,40.8183),
    ('shenyang','Shenyang','Shenyang','CN-LN',123.4315,41.8057),
    ('changchun','Changchun','Changchun','CN-JL',125.3235,43.8171),
    ('harbin','Harbin','Harbin','CN-HL',126.5350,45.8021),
    ('shanghai','Shanghai','Shanghai','CN-SH',121.4737,31.2304),
    ('nanjing','Nanjing','Nanjing','CN-JS',118.7969,32.0603),
    ('hangzhou','Hangzhou','Hangzhou','CN-ZJ',120.1551,30.2741),
    ('hefei','Hefei','Hefei','CN-AH',117.2272,31.8206),
    ('fuzhou','Fuzhou','Fuzhou','CN-FJ',119.2965,26.0745),
    ('nanchang','Nanchang','Nanchang','CN-JX',115.8581,28.6820),
    ('jinan','Jinan','Jinan','CN-SD',117.1205,36.6512),
    ('zhengzhou','Zhengzhou','Zhengzhou','CN-HA',113.6254,34.7466),
    ('wuhan','Wuhan','Wuhan','CN-HB',114.3055,30.5928),
    ('changsha','Changsha','Changsha','CN-HN',112.9388,28.2282),
    ('guangzhou','Guangzhou','Guangzhou','CN-GD',113.2644,23.1291),
    ('shenzhen','Shenzhen','Shenzhen','CN-GD',114.0579,22.5431),
    ('nanning','Nanning','Nanning','CN-GX',108.3669,22.8170),
    ('haikou','Haikou','Haikou','CN-HI',110.3312,20.0311),
    ('chongqing','Chongqing','Chongqing','CN-CQ',106.5516,29.5630),
    ('chengdu','Chengdu','Chengdu','CN-SC',104.0665,30.5728),
    ('guiyang','Guiyang','Guiyang','CN-GZ',106.6302,26.6470),
    ('kunming','Kunming','Kunming','CN-YN',102.8329,24.8801),
    ('lhasa','Lhasa','Lhasa','CN-XZ',91.1409,29.6456),
    ('xian','Xi’an','Xi’an','CN-SN',108.9398,34.3416),
    ('lanzhou','Lanzhou','Lanzhou','CN-GS',103.8343,36.0611),
    ('xining','Xining','Xining','CN-QH',101.7782,36.6171),
    ('yinchuan','Yinchuan','Yinchuan','CN-NX',106.2309,38.4872),
    ('urumqi','Ürümqi','Ürümqi','CN-XJ',87.6168,43.8256),
    ('taipei','Taipeh','Taipei','CN-TW',121.5654,25.0330),
    ('hongkong','Hongkong','Hong Kong','CN-HK',114.1694,22.3193),
    ('macau','Macau','Macau','CN-MO',113.5439,22.1987),
]

PALETTE = ['#f8e3b0','#cfe3c0','#f6cfc2','#cddff1','#e4d6f0']

def esc(s):
    return (s or '').replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('"','&quot;')

# Collect region geometries
region_geoms = {}
for f in cn['features']:
    postal = f['properties'].get('postal')
    rid = NE_POSTAL_FIX.get(postal)
    if not rid: continue
    region_geoms[rid] = f['geometry']

for f in special['features']:
    iso = f['properties'].get('ADM0_A3')
    if iso == 'TWN': region_geoms['CN-TW'] = f['geometry']
    elif iso == 'HKG': region_geoms['CN-HK'] = f['geometry']
    elif iso == 'MAC': region_geoms['CN-MO'] = f['geometry']

# Bounds from mainland + TW/HK/MO (clip extreme western Xinjiang ok)
xs=[]; ys=[]
for geom in region_geoms.values():
    for p in polys_of(geom):
        for r in p:
            for lon,lat in r:
                if lon < 70 or lon > 135 or lat < 15 or lat > 55: continue
                x,y = albers(lon,lat); xs.append(x); ys.append(y)
minx,maxx,miny,maxy = min(xs),max(xs),min(ys),max(ys)
W = 900.0
pad = 0.04*(maxx-minx)
vb_minx, vb_maxx = minx-pad, maxx+pad
vb_miny, vb_maxy = miny-pad, maxy+pad
scale = W / (vb_maxx - vb_minx)
H = (vb_maxy - vb_miny) * scale

def proj(lon, lat):
    x,y = albers(lon,lat)
    return (x-vb_minx)*scale, (y-vb_miny)*scale

def ring_path(ring, prec=1):
    pts=[proj(lon,lat) for lon,lat in ring]
    out=[]; last=None
    for x,y in pts:
        s=(round(x,prec), round(y,prec))
        if s!=last: out.append(s); last=s
    if len(out)<3: return ''
    return 'M'+' L'.join(f'{x:g} {y:g}' for x,y in out)+' Z'

def geom_path(geom):
    parts=[]
    for p in polys_of(geom):
        for r in p:
            d=ring_path(r)
            if d: parts.append(d)
    return ' '.join(parts)

def ring_area_centroid(ring):
    pts=[proj(lon,lat) for lon,lat in ring]
    a=0; cx=0; cy=0
    for i in range(len(pts)-1):
        x0,y0=pts[i]; x1,y1=pts[i+1]
        cross=x0*y1-x1*y0
        a+=cross; cx+=(x0+x1)*cross; cy+=(y0+y1)*cross
    a/=2
    if abs(a)<1e-9: return 0, pts[0]
    return abs(a), (cx/(6*a), cy/(6*a))

state_paths={}; state_centroids={}
for rid, geom in region_geoms.items():
    state_paths[rid]=geom_path(geom)
    best=(0,None)
    for p in polys_of(geom):
        a,c=ring_area_centroid(p[0])
        if a>best[0]: best=(a,c)
    state_centroids[rid]=best[1]

# Neighbors (not China/TW/HK/MO)
neighbor_iso = {'MNG':'Mongolei','RUS':'Russland','IND':'Indien','VNM':'Vietnam','LAO':'Laos','MMR':'Myanmar','PRK':'Nordkorea','KOR':'Südkorea','NPL':'Nepal','BTN':'Bhutan','KAZ':'Kasachstan','KGZ':'Kirgisistan','TJK':'Tadschikistan','PAK':'Pakistan','JPN':'Japan'}
neighbor_paths={}
for f in special['features']:
    iso=f['properties'].get('ADM0_A3')
    if iso in neighbor_iso:
        neighbor_paths[neighbor_iso[iso]] = geom_path(f['geometry'])

# color by adjacency-ish hash
colors={rid: i%5 for i,rid in enumerate(sorted(REGIONS.keys()))}

# city label offsets
def default_offset(i):
    return (9, 4, 'start')

city_labels = {
    'beijing': (-12,-10,'end'), 'tianjin': (12,14,'start'), 'shanghai': (10,4,'start'),
    'hongkong': (10,4,'start'), 'macau': (-8,12,'end'), 'taipei': (10,4,'start'),
    'shenzhen': (10,12,'start'), 'guangzhou': (-8,-6,'end'), 'urumqi': (9,4,'start'),
    'lhasa': (9,4,'start'), 'harbin': (9,4,'start'),
}

VBX, VBY, VBW, VBH = -20.0, -10.0, W+40, H+30
vb = f'{VBX:g} {VBY:g} {VBW:g} {VBH:g}'

svg=[]
svg.append(f'<svg id="china-map" xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="group" aria-label="Interactive map of China with provinces, municipalities, autonomous regions, Taiwan, Hong Kong and Macau" font-family="inherit" hidden>')
svg.append('  <defs>')
svg.append('    <filter id="soft-shadow-cn" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="1.5" stdDeviation="2.2" flood-color="#3b4a5a" flood-opacity="0.25"/></filter>')
svg.append('  </defs>')
svg.append(f'  <rect class="sea" x="{VBX-400:g}" y="{VBY-400:g}" width="{VBW+800:.0f}" height="{VBH+800:.0f}" fill="#d4e7f2"/>')
svg.append('  <g class="neighbors" aria-hidden="true">')
for _nn,d in neighbor_paths.items():
    svg.append(f'    <path d="{d}" fill="#ebe7df" stroke="#cfc8ba" stroke-width="0.6"/>')
svg.append('  </g>')

# draw large regions first
order = sorted(state_paths.keys(), key=lambda r: -len(state_paths[r]))
svg.append('  <g class="states" filter="url(#soft-shadow-cn)">')
for rid in order:
    de,en,_=REGIONS[rid]
    fill=PALETTE[colors[rid]]
    label = de if de==en else f'{de} ({en})'
    svg.append(f'    <path id="state-{rid}" class="state" data-state="{rid}" data-color="{colors[rid]}" d="{state_paths[rid]}" fill="{fill}" fill-rule="evenodd" tabindex="0" role="button" aria-label="{esc(label)} – region"><title>{esc(label)}</title></path>')
svg.append('  </g>')

# state labels for larger regions only
svg.append('  <g class="state-labels" aria-hidden="true">')
label_ids = ['CN-XJ','CN-NM','CN-XZ','CN-QH','CN-SC','CN-HL','CN-YN','CN-GS','CN-GD','CN-SD','CN-HE','CN-HA','CN-HB','CN-HN','CN-JX','CN-FJ','CN-ZJ','CN-JS','CN-AH','CN-GX','CN-GZ','CN-SN','CN-SX','CN-LN','CN-JL','CN-TW']
for rid in label_ids:
    if rid not in state_centroids or not state_centroids[rid]: continue
    x,y = state_centroids[rid]
    de = REGIONS[rid][0]
    # shorten long names
    short = de.replace('Innere Mongolei','Inn. Mongolei')
    svg.append(f'    <text class="state-label" data-state="{rid}" x="{x:.1f}" y="{y:.1f}" text-anchor="middle"><tspan x="{x:.1f}" dy="0">{esc(short)}</tspan></text>')
svg.append('  </g>')

svg.append('  <g class="cities">')
for c in CITIES:
    cid,de,en,rid,lon,lat = c
    x,y = proj(lon,lat)
    dx,dy,anchor = city_labels.get(cid, default_offset(0))
    label = de if de==en else f'{de} ({en})'
    svg.append(f'    <g id="city-{cid}" class="city" data-city="{cid}" data-state="{rid}" tabindex="0" role="button" aria-label="{esc(label)} – city">')
    svg.append(f'      <title>{esc(label)}</title>')
    svg.append(f'      <circle class="city-hit" cx="{x:.1f}" cy="{y:.1f}" r="11" fill="transparent"/>')
    svg.append(f'      <circle class="city-dot" cx="{x:.1f}" cy="{y:.1f}" r="4.2"/>')
    svg.append(f'      <text class="city-label" x="{x+dx:.1f}" y="{y+dy:.1f}" text-anchor="{anchor}">{esc(de)}</text>')
    svg.append('    </g>')
svg.append('  </g>')
svg.append('</svg>')

out = '\n'.join(svg)
(BUILD/'china_map.svg').write_text(out)
meta = {
    'regions': {k: {'nameDe': v[0], 'nameEn': v[1]} for k,v in REGIONS.items()},
    'cities': [{'id':c[0],'de':c[1],'en':c[2],'state':c[3],'lon':c[4],'lat':c[5]} for c in CITIES],
    'viewBox': vb, 'width': W, 'height': H
}
json.dump(meta, open(BUILD/'china_meta.json','w'), ensure_ascii=False, indent=2)
print('china svg', len(out), 'regions', len(state_paths), 'cities', len(CITIES))
missing = [r for r in REGIONS if r not in state_paths]
print('missing geoms', missing)
