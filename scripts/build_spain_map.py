#!/usr/bin/env python3
"""Build Spain interactive SVG (17 ACs + Ceuta/Melilla) with Canary Islands inset."""
import json, math
from pathlib import Path

ROOT = Path('/workspace/germany-guide')
BUILD = ROOT / 'build-notes' / 'countries'

# Albers-ish for Iberia
phi1, phi2 = math.radians(36), math.radians(43.5)
phi0, lam0 = math.radians(40), math.radians(-3.5)
n_alb = 0.5 * (math.sin(phi1) + math.sin(phi2))
C = math.cos(phi1)**2 + 2*n_alb*math.sin(phi1)

def albers(lon, lat, lam0_=lam0, phi0_=phi0, phi1_=phi1, phi2_=phi2):
    n = 0.5 * (math.sin(phi1_) + math.sin(phi2_))
    Cc = math.cos(phi1_)**2 + 2*n*math.sin(phi1_)
    lam = math.radians(lon); phi = math.radians(lat)
    rho = math.sqrt(max(0, Cc - 2*n*math.sin(phi))) / n
    rho0 = math.sqrt(max(0, Cc - 2*n*math.sin(phi0_))) / n
    theta = n * (lam - lam0_)
    x = rho * math.sin(theta)
    y = rho0 - rho * math.cos(theta)
    return x, -y

def polys_of(geom):
    if geom['type'] == 'Polygon': return [geom['coordinates']]
    if geom['type'] == 'MultiPolygon': return geom['coordinates']
    return []

es = json.load(open(BUILD/'es_admin1.geojson'))
countries = json.load(open('/workspace/germany-guide-build/countries.geojson'))

REGIONS = {f['properties']['id']: (f['properties']['name'], f['properties']['nameEn']) for f in es['features']}

# Cities: one capital per region (lon, lat)
CITIES = [
    ('sevilla','Sevilla','Seville','ES-AN',-5.9845,37.3891),
    ('zaragoza','Zaragoza','Zaragoza','ES-AR',-0.8891,41.6488),
    ('oviedo','Oviedo','Oviedo','ES-AS',-5.8448,43.3614),
    ('palma','Palma','Palma','ES-IB',2.6502,39.5696),
    ('las-palmas','Las Palmas','Las Palmas de Gran Canaria','ES-CN',-15.4300,28.1235),
    ('santander','Santander','Santander','ES-CB',-3.8104,43.4623),
    ('toledo','Toledo','Toledo','ES-CM',-4.0273,39.8628),
    ('valladolid','Valladolid','Valladolid','ES-CL',-4.7245,41.6523),
    ('barcelona','Barcelona','Barcelona','ES-CT',2.1734,41.3851),
    ('merida','Mérida','Mérida','ES-EX',-6.3437,38.9160),
    ('santiago','Santiago','Santiago de Compostela','ES-GA',-8.5448,42.8782),
    ('madrid','Madrid','Madrid','ES-MD',-3.7038,40.4168),
    ('murcia','Murcia','Murcia','ES-MC',-1.1300,37.9922),
    ('pamplona','Pamplona','Pamplona','ES-NC',-1.6440,42.8125),
    ('vitoria','Vitoria-Gasteiz','Vitoria-Gasteiz','ES-PV',-2.6720,42.8467),
    ('logrono','Logroño','Logroño','ES-RI',-2.4456,42.4627),
    ('valencia','Valencia','Valencia','ES-VC',-0.3763,39.4699),
    ('ceuta','Ceuta','Ceuta','ES-CE',-5.3213,35.8894),
    ('melilla','Melilla','Melilla','ES-ML',-2.9381,35.2923),
]

# mainland vs canaries
MAINLAND = set(REGIONS) - {'ES-CN'}
CANARY = {'ES-CN'}

# Project mainland first to get fit
main_pts = []
state_paths = {}
state_centroids = {}

def ring_path(ring, proj):
    parts=[]
    for lon,lat in ring:
        x,y=proj(lon,lat)
        parts.append(f'{x:.1f},{y:.1f}')
        main_pts.append((x,y))
    return 'M'+' L'.join(parts)+' Z' if parts else ''

def geom_path(geom, proj, collect=True):
    d=[]
    xs=[]; ys=[]
    for poly in polys_of(geom):
        for i, ring in enumerate(poly):
            pts=[]
            for lon,lat in ring:
                x,y=proj(lon,lat)
                pts.append((x,y))
                if collect: main_pts.append((x,y))
                xs.append(x); ys.append(y)
            if pts:
                d.append('M'+' L'.join(f'{x:.1f},{y:.1f}' for x,y in pts)+' Z')
    return ' '.join(d), (sum(xs)/len(xs) if xs else 0, sum(ys)/len(ys) if ys else 0)

# mainland projection
for f in es['features']:
    rid=f['properties']['id']
    if rid in CANARY: continue
    d, cen = geom_path(f['geometry'], albers, collect=True)
    state_paths[rid]=d
    state_centroids[rid]=cen

# fit mainland
xs=[p[0] for p in main_pts]; ys=[p[1] for p in main_pts]
minx,maxx,miny,maxy=min(xs),max(xs),min(ys),max(ys)
pad=0.08
dx=maxx-minx; dy=maxy-miny
W,H=920,720
# scale so mainland fits leaving room for canary inset bottom-left
inset_h=150; inset_w=220
usable_h=H-inset_h-40
scale=min((W-40)/dx, usable_h/dy)*0.92
ox = 20 - minx*scale + (W-40-dx*scale)/2
oy = 20 - miny*scale

def proj_main(lon,lat):
    x,y=albers(lon,lat)
    return x*scale+ox, y*scale+oy

# reproject mainland with final proj
state_paths.clear(); state_centroids.clear(); main_pts.clear()
for f in es['features']:
    rid=f['properties']['id']
    if rid in CANARY: continue
    d, cen = geom_path(f['geometry'], proj_main, collect=True)
    state_paths[rid]=d
    state_centroids[rid]=cen

# Canary inset: project with local Albers then place in box
can_phi1,can_phi2=math.radians(27.5),math.radians(29)
can_phi0,can_lam0=math.radians(28.3),math.radians(-15.5)

def albers_can(lon,lat):
    return albers(lon,lat,lam0_=can_lam0,phi0_=can_phi0,phi1_=can_phi1,phi2_=can_phi2)

can_raw=[]
for f in es['features']:
    if f['properties']['id']!='ES-CN': continue
    for poly in polys_of(f['geometry']):
        for ring in poly:
            for lon,lat in ring:
                can_raw.append(albers_can(lon,lat))
cx0=min(p[0] for p in can_raw); cx1=max(p[0] for p in can_raw)
cy0=min(p[1] for p in can_raw); cy1=max(p[1] for p in can_raw)
cdx=cx1-cx0; cdy=cy1-cy0
ibox_x, ibox_y = 30, H-inset_h-10
cscale=min((inset_w-30)/cdx, (inset_h-40)/cdy)*0.9
cox = ibox_x+15 - cx0*cscale + ((inset_w-30)-cdx*cscale)/2
coy = ibox_y+28 - cy0*cscale

def proj_can(lon,lat):
    x,y=albers_can(lon,lat)
    return x*cscale+cox, y*cscale+coy

for f in es['features']:
    if f['properties']['id']!='ES-CN': continue
    d, cen = geom_path(f['geometry'], proj_can, collect=False)
    state_paths['ES-CN']=d
    state_centroids['ES-CN']=cen

# Neighbours (France, Portugal, Andorra, Morocco) - mainland only
NEIGH_NAMES={'France','Portugal','Andorra','Morocco'}
neigh_paths=[]
for f in countries['features']:
    name=f['properties'].get('ADMIN') or f['properties'].get('NAME')
    if name not in NEIGH_NAMES: continue
    d,_=geom_path(f['geometry'], proj_main, collect=False)
    # clip-ish: only keep if centroid roughly near Spain
    if d:
        neigh_paths.append((name,d))

def esc(s):
    return (s.replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('"','&quot;'))

# Colors
palette=['#f6d6a8','#cfe8c9','#c9daf8','#f2c9d8','#e2d4f0','#d7ebe3','#fde2c8','#d4e6f1','#f5d0c5','#e8e0c5','#cde4d8','#ead4e8','#d9e8f5','#f0d9c8','#dce6c9','#e8d5d5','#c9e0e8','#efe0c9','#d5d9f0']
colors={rid: palette[i%len(palette)] for i,rid in enumerate(sorted(REGIONS))}

vb=f'0 0 {W} {H}'
svg=[]
svg.append(f'<svg id="spain-map" xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="group" aria-label="Interactive map of Spain with 17 autonomous communities, Ceuta and Melilla" font-family="inherit" hidden>')
svg.append('  <defs><filter id="soft-shadow-es" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="1.5" stdDeviation="2.2" flood-color="#3b4a5a" flood-opacity="0.25"/></filter></defs>')
svg.append(f'  <rect class="sea" x="-50" y="-50" width="{W+100}" height="{H+100}" fill="#d4e7f2"/>')
svg.append('  <g class="neighbors" aria-hidden="true">')
for name,d in neigh_paths:
    svg.append(f'    <path d="{d}" fill="#ebe7df" stroke="#cfc8ba" stroke-width="0.8"/>')
# neighbour labels
labels={'France':(620,80),'Portugal':(120,380),'Morocco':(280,680),'Andorra':(580,200)}
for name,(lx,ly) in labels.items():
    de={'France':'Frankreich','Portugal':'Portugal','Morocco':'Marokko','Andorra':'Andorra'}[name]
    svg.append(f'    <text class="neighbor-label" x="{lx}" y="{ly}" text-anchor="middle">{esc(de)}</text>')
svg.append('  </g>')

svg.append('  <g class="states" filter="url(#soft-shadow-es)">')
for rid in sorted(state_paths):
    de,en=REGIONS[rid]
    d=state_paths[rid]
    svg.append(f'    <path id="state-{rid}" class="state" data-state="{rid}" tabindex="0" role="button" aria-label="{esc(de)} ({esc(en)})" d="{d}" fill="{colors[rid]}" stroke="#5a6a7a" stroke-width="1.1"/>')
svg.append('  </g>')

# Canary inset frame
svg.append(f'  <g class="inset canaries">')
svg.append(f'    <rect x="{ibox_x}" y="{ibox_y}" width="{inset_w}" height="{inset_h}" rx="8" fill="#eef5fa" stroke="#9aa8b5" stroke-width="1.2"/>')
svg.append(f'    <text class="inset-label" x="{ibox_x+inset_w/2}" y="{ibox_y+18}" text-anchor="middle">Kanaren · Canary Islands</text>')
# redraw canaries on top of inset bg (already in states) — duplicate for clarity inside frame
svg.append(f'    <path class="state" data-state="ES-CN" d="{state_paths["ES-CN"]}" fill="{colors["ES-CN"]}" stroke="#5a6a7a" stroke-width="1.1"/>')
svg.append('  </g>')

svg.append('  <g class="state-labels" aria-hidden="true">')
for rid, (x,y) in state_centroids.items():
    de=REGIONS[rid][0]
    short=de.replace('Valencianische Gemeinschaft','Valencia').replace('Kastilien und León','Kast. u. León').replace('Kastilien-La Mancha','Kast.-La Mancha')
    if rid=='ES-CN':
        continue  # label in inset title
    fs='10' if len(short)>12 else '11'
    svg.append(f'    <text class="state-label" data-state="{rid}" x="{x:.1f}" y="{y:.1f}" text-anchor="middle" font-size="{fs}"><tspan x="{x:.1f}" dy="0">{esc(short)}</tspan></text>')
svg.append('  </g>')

# city label offsets
city_labels={
 'madrid':(0,-12,'middle'),'barcelona':(10,-10,'start'),'sevilla':(0,16,'middle'),
 'valencia':(10,4,'start'),'zaragoza':(0,-12,'middle'),'malaga':(0,14,'middle'),
 'las-palmas':(0,14,'middle'),'palma':(8,4,'start'),'santiago':(-8,-10,'end'),
 'toledo':(8,12,'start'),'valladolid':(0,-12,'middle'),'bilbao':(0,-10,'middle'),
 'vitoria':(10,4,'start'),'pamplona':(8,-8,'start'),'logrono':(8,4,'start'),
 'oviedo':(0,-12,'middle'),'santander':(0,-12,'middle'),'murcia':(8,4,'start'),
 'merida':(0,14,'middle'),'ceuta':(10,4,'start'),'melilla':(10,4,'start'),
}

svg.append('  <g class="cities">')
for c in CITIES:
    cid,de,en,rid,lon,lat=c
    if rid=='ES-CN':
        x,y=proj_can(lon,lat)
    else:
        x,y=proj_main(lon,lat)
    dx,dy,anchor=city_labels.get(cid,(8,-8,'start'))
    label=de if de==en else f'{de} ({en})'
    svg.append(f'    <g id="city-{cid}" class="city" data-city="{cid}" data-state="{rid}" tabindex="0" role="button" aria-label="{esc(label)} – city">')
    svg.append(f'      <title>{esc(label)}</title>')
    svg.append(f'      <circle class="city-hit" cx="{x:.1f}" cy="{y:.1f}" r="11" fill="transparent"/>')
    svg.append(f'      <circle class="city-dot" cx="{x:.1f}" cy="{y:.1f}" r="4.0"/>')
    svg.append(f'      <text class="city-label" x="{x+dx:.1f}" y="{y+dy:.1f}" text-anchor="{anchor}">{esc(de)}</text>')
    svg.append('    </g>')
svg.append('  </g>')
svg.append('</svg>')

out='\n'.join(svg)
(BUILD/'spain_map.svg').write_text(out)
meta={
 'regions':{k:{'nameDe':v[0],'nameEn':v[1]} for k,v in REGIONS.items()},
 'cities':[{'id':c[0],'de':c[1],'en':c[2],'state':c[3],'lon':c[4],'lat':c[5]} for c in CITIES],
 'viewBox':vb,'width':W,'height':H
}
json.dump(meta, open(BUILD/'spain_meta.json','w'), ensure_ascii=False, indent=2)
print('spain svg', len(out), 'regions', len(state_paths), 'cities', len(CITIES))
missing=[r for r in REGIONS if r not in state_paths]
print('missing', missing)
