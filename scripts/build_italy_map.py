#!/usr/bin/env python3
"""Build Italy interactive SVG (20 regions)."""
import json, math
from pathlib import Path

ROOT = Path('/workspace/germany-guide')
BUILD = ROOT / 'build-notes' / 'countries'

phi1, phi2 = math.radians(37), math.radians(45)
phi0, lam0 = math.radians(42), math.radians(12.5)
n_alb = 0.5 * (math.sin(phi1) + math.sin(phi2))
C = math.cos(phi1)**2 + 2*n_alb*math.sin(phi1)

def albers(lon, lat):
    n = n_alb; Cc = C
    lam = math.radians(lon); phi = math.radians(lat)
    rho = math.sqrt(max(0, Cc - 2*n*math.sin(phi))) / n
    rho0 = math.sqrt(max(0, Cc - 2*n*math.sin(phi0))) / n
    theta = n * (lam - lam0)
    x = rho * math.sin(theta)
    y = rho0 - rho * math.cos(theta)
    return x, -y

def polys_of(geom):
    if geom['type'] == 'Polygon': return [geom['coordinates']]
    if geom['type'] == 'MultiPolygon': return geom['coordinates']
    return []

it = json.load(open(BUILD/'it_admin1.geojson'))
countries = json.load(open('/workspace/germany-guide-build/countries.geojson'))
REGIONS = {f['properties']['id']: (f['properties']['name'], f['properties']['nameEn']) for f in it['features']}

CITIES = [
    ('roma','Rom','Rome','IT-62',12.4964,41.9028),
    ('milano','Mailand','Milan','IT-25',9.1900,45.4642),
    ('napoli','Neapel','Naples','IT-72',14.2681,40.8518),
    ('torino','Turin','Turin','IT-21',7.6869,45.0703),
    ('firenze','Florenz','Florence','IT-52',11.2558,43.7696),
    ('venezia','Venedig','Venice','IT-34',12.3155,45.4408),
    ('bologna','Bologna','Bologna','IT-45',11.3426,44.4949),
    ('genova','Genua','Genoa','IT-42',8.9463,44.4056),
    ('palermo','Palermo','Palermo','IT-82',13.3615,38.1157),
    ('bari','Bari','Bari','IT-75',16.8719,41.1171),
    ('cagliari','Cagliari','Cagliari','IT-88',9.1217,39.2238),
    ('trieste','Triest','Trieste','IT-36',13.7768,45.6495),
    ('trento','Trient','Trento','IT-32',11.1217,46.0748),
    ('aosta','Aosta','Aosta','IT-23',7.3206,45.7370),
    ('ancona','Ancona','Ancona','IT-57',13.5189,43.6158),
    ('perugia','Perugia','Perugia','IT-55',12.3888,43.1107),
    ('laquila',"L'Aquila","L'Aquila",'IT-65',13.3995,42.3498),
    ('campobasso','Campobasso','Campobasso','IT-67',14.6674,41.5610),
    ('potenza','Potenza','Potenza','IT-77',15.8056,40.6418),
    ('catanzaro','Catanzaro','Catanzaro','IT-78',16.5947,38.9098),
]

pts=[]
def geom_path(geom, proj):
    d=[]; xs=[]; ys=[]
    for poly in polys_of(geom):
        for ring in poly:
            ring_pts=[]
            for lon,lat in ring:
                x,y=proj(lon,lat)
                ring_pts.append((x,y)); pts.append((x,y)); xs.append(x); ys.append(y)
            if ring_pts:
                d.append('M'+' L'.join(f'{a:.1f},{b:.1f}' for a,b in ring_pts)+' Z')
    cen=(sum(xs)/len(xs), sum(ys)/len(ys)) if xs else (0,0)
    return ' '.join(d), cen

# first pass for bounds
raw_paths={}
for f in it['features']:
    rid=f['properties']['id']
    d,cen=geom_path(f['geometry'], albers)
    raw_paths[rid]=(d,cen)
xs=[p[0] for p in pts]; ys=[p[1] for p in pts]
minx,maxx,miny,maxy=min(xs),max(xs),min(ys),max(ys)
W,H=760,900
dx=maxx-minx; dy=maxy-miny
scale=min((W-50)/dx,(H-50)/dy)*0.94
ox=25-minx*scale+(W-50-dx*scale)/2
oy=25-miny*scale+(H-50-dy*scale)/2

def proj(lon,lat):
    x,y=albers(lon,lat)
    return x*scale+ox, y*scale+oy

pts.clear()
state_paths={}; state_centroids={}
for f in it['features']:
    rid=f['properties']['id']
    d,cen=geom_path(f['geometry'], proj)
    state_paths[rid]=d
    state_centroids[rid]=cen

NEIGH={'France','Switzerland','Austria','Slovenia','Croatia'}
neigh_paths=[]
for f in countries['features']:
    name=f['properties'].get('ADMIN') or f['properties'].get('NAME')
    if name not in NEIGH: continue
    d,_=geom_path(f['geometry'], proj)
    if d: neigh_paths.append((name,d))

def esc(s):
    return s.replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('"','&quot;')

palette=['#f6d6a8','#cfe8c9','#c9daf8','#f2c9d8','#e2d4f0','#d7ebe3','#fde2c8','#d4e6f1','#f5d0c5','#e8e0c5','#cde4d8','#ead4e8','#d9e8f5','#f0d9c8','#dce6c9','#e8d5d5','#c9e0e8','#efe0c9','#d5d9f0','#e6f0d4']
colors={rid: palette[i%len(palette)] for i,rid in enumerate(sorted(REGIONS))}

vb=f'0 0 {W} {H}'
svg=[]
svg.append(f'<svg id="italy-map" xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="group" aria-label="Interactive map of Italy with 20 regions and regional capitals" font-family="inherit" hidden>')
svg.append('  <defs><filter id="soft-shadow-it" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="1.5" stdDeviation="2.2" flood-color="#3b4a5a" flood-opacity="0.25"/></filter></defs>')
svg.append(f'  <rect class="sea" x="-80" y="-80" width="{W+160}" height="{H+160}" fill="#d4e7f2"/>')
svg.append('  <g class="neighbors" aria-hidden="true">')
for name,d in neigh_paths:
    svg.append(f'    <path d="{d}" fill="#ebe7df" stroke="#cfc8ba" stroke-width="0.8"/>')
nlabels={'France':(80,180,'Frankreich'),'Switzerland':(220,60,'Schweiz'),'Austria':(380,40,'Österreich'),'Slovenia':(480,110,'Slowenien')}
for name,(lx,ly,de) in nlabels.items():
    svg.append(f'    <text class="neighbor-label" x="{lx}" y="{ly}" text-anchor="middle">{esc(de)}</text>')
svg.append('  </g>')
svg.append('  <g class="states" filter="url(#soft-shadow-it)">')
for rid in sorted(state_paths):
    de,en=REGIONS[rid]
    svg.append(f'    <path id="state-{rid}" class="state" data-state="{rid}" tabindex="0" role="button" aria-label="{esc(de)} ({esc(en)})" d="{state_paths[rid]}" fill="{colors[rid]}" stroke="#5a6a7a" stroke-width="1.1"/>')
svg.append('  </g>')
svg.append('  <g class="state-labels" aria-hidden="true">')
for rid,(x,y) in state_centroids.items():
    de=REGIONS[rid][0]
    short=de.replace('Friaul-Julisch Venetien','Friaul').replace('Trentino-Südtirol','Trentino')
    fs='9' if len(short)>10 else '10'
    svg.append(f'    <text class="state-label" data-state="{rid}" x="{x:.1f}" y="{y:.1f}" text-anchor="middle" font-size="{fs}"><tspan x="{x:.1f}" dy="0">{esc(short)}</tspan></text>')
svg.append('  </g>')

city_labels={
 'roma':(10,4,'start'),'milano':(-8,-10,'end'),'napoli':(10,4,'start'),'torino':(-10,-8,'end'),
 'firenze':(10,-8,'start'),'venezia':(10,-8,'start'),'bologna':(10,4,'start'),'genova':(-10,4,'end'),
 'palermo':(10,4,'start'),'bari':(10,4,'start'),'cagliari':(10,4,'start'),'trieste':(10,-8,'start'),
 'trento':(10,-8,'start'),'aosta':(-10,-8,'end'),'ancona':(10,4,'start'),'perugia':(-10,4,'end'),
 'laquila':(-10,-8,'end'),'campobasso':(10,4,'start'),'potenza':(-10,4,'end'),'catanzaro':(10,4,'start'),
}
svg.append('  <g class="cities">')
for c in CITIES:
    cid,de,en,rid,lon,lat=c
    x,y=proj(lon,lat)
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
(BUILD/'italy_map.svg').write_text(out)
meta={'regions':{k:{'nameDe':v[0],'nameEn':v[1]} for k,v in REGIONS.items()},
      'cities':[{'id':c[0],'de':c[1],'en':c[2],'state':c[3],'lon':c[4],'lat':c[5]} for c in CITIES],
      'viewBox':vb,'width':W,'height':H}
json.dump(meta, open(BUILD/'italy_meta.json','w'), ensure_ascii=False, indent=2)
print('italy svg', len(out), 'regions', len(state_paths), 'cities', len(CITIES))
missing=[r for r in REGIONS if r not in state_paths]
print('missing', missing)
