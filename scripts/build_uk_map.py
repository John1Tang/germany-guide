#!/usr/bin/env python3
"""Build UK interactive SVG: 12 ITL1-style regions + city dots + Northern Isles inset."""
import json, math
from pathlib import Path

ROOT = Path('/workspace/germany-guide')
BUILD = ROOT / 'build-notes' / 'countries'

uk = json.load(open(BUILD/'uk_admin1.geojson'))
countries = json.load(open('/workspace/germany-guide-build/countries.geojson'))

REGIONS = {f['properties']['id']: (f['properties']['name'], f['properties']['nameEn']) for f in uk['features']}

# Cities: regional main cities + Glasgow & Liverpool extras
# (id, de, en, state, lon, lat)
CITIES = [
    ('newcastle','Newcastle','Newcastle upon Tyne','GB-NE',-1.6178,54.9783),
    ('manchester','Manchester','Manchester','GB-NW',-2.2426,53.4808),
    ('liverpool','Liverpool','Liverpool','GB-NW',-2.9916,53.4084),
    ('leeds','Leeds','Leeds','GB-YH',-1.5491,53.8008),
    ('nottingham','Nottingham','Nottingham','GB-EM',-1.1581,52.9548),
    ('birmingham','Birmingham','Birmingham','GB-WM',-1.8904,52.4862),
    ('cambridge','Cambridge','Cambridge','GB-EE',0.1218,52.2053),
    ('london','London','London','GB-LN',-0.1276,51.5074),
    ('brighton','Brighton','Brighton','GB-SE',-0.1372,50.8225),
    ('bristol','Bristol','Bristol','GB-SW',-2.5879,51.4545),
    ('edinburgh','Edinburgh','Edinburgh','GB-SCT',-3.1883,55.9533),
    ('glasgow','Glasgow','Glasgow','GB-SCT',-4.2518,55.8642),
    ('cardiff','Cardiff','Cardiff','GB-WLS',-3.1791,51.4816),
    ('belfast','Belfast','Belfast','GB-NIR',-5.9301,54.5973),
]

# Albers for Britain & Ireland
phi1, phi2 = math.radians(50), math.radians(58)
phi0, lam0 = math.radians(54), math.radians(-2)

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

def geom_path(geom, proj, collect_list=None):
    d=[]; xs=[]; ys=[]
    for poly in polys_of(geom):
        for ring in poly:
            pts=[]
            for lon,lat in ring:
                # Northern Isles (>58.5) drawn in inset only for main map skip
                x,y=proj(lon,lat)
                pts.append((x,y))
                if collect_list is not None: collect_list.append((x,y))
                xs.append(x); ys.append(y)
            if pts:
                d.append('M'+' L'.join(f'{x:.1f},{y:.1f}' for x,y in pts)+' Z')
    cen = (sum(xs)/len(xs), sum(ys)/len(ys)) if xs else (0,0)
    return ' '.join(d), cen

def split_scotland_geom(geom):
    """Return (main_geom_coords_filter, isles_coords) — isles lat>58.4"""
    main_polys=[]; isle_polys=[]
    for poly in polys_of(geom):
        # use centroid of outer ring
        ring=poly[0]
        clat=sum(p[1] for p in ring)/len(ring)
        if clat >= 58.4:
            isle_polys.append(poly)
        else:
            main_polys.append(poly)
    return main_polys, isle_polys

W,H = 820, 980
inset_w, inset_h = 200, 220

# Collect mainland points (exclude high isles for fit)
main_pts=[]
state_geoms_main={}
isles_polys=[]

for f in uk['features']:
    rid=f['properties']['id']
    if rid=='GB-SCT':
        main_p, isle_p = split_scotland_geom(f['geometry'])
        isles_polys=isle_p
        state_geoms_main[rid]={'type':'MultiPolygon','coordinates':main_p}
    else:
        state_geoms_main[rid]=f['geometry']

# First pass projection for fit
tmp=[]
for rid,geom in state_geoms_main.items():
    geom_path(geom, albers, tmp)
xs=[p[0] for p in tmp]; ys=[p[1] for p in tmp]
minx,maxx,miny,maxy=min(xs),max(xs),min(ys),max(ys)
dx=maxx-minx; dy=maxy-miny
# leave room top-right for Shetland inset
usable_w=W-inset_w-30
scale=min((usable_w-40)/dx, (H-40)/dy)*0.95
ox = 20 - minx*scale
oy = 20 - miny*scale + (H-40-dy*scale)/2

def proj_main(lon,lat):
    x,y=albers(lon,lat)
    return x*scale+ox, y*scale+oy

state_paths={}; state_centroids={}
for rid,geom in state_geoms_main.items():
    d,cen=geom_path(geom, proj_main)
    state_paths[rid]=d
    state_centroids[rid]=cen

# Northern Isles inset
ibox_x, ibox_y = W-inset_w-16, 16
if isles_polys:
    raw=[]
    for poly in isles_polys:
        for ring in poly:
            for lon,lat in ring:
                raw.append(albers(lon,lat))
    cx0,cx1=min(p[0] for p in raw), max(p[0] for p in raw)
    cy0,cy1=min(p[1] for p in raw), max(p[1] for p in raw)
    cdx=max(cx1-cx0,1e-6); cdy=max(cy1-cy0,1e-6)
    cscale=min((inset_w-36)/cdx, (inset_h-50)/cdy)*0.88
    cox=ibox_x+18 - cx0*cscale + ((inset_w-36)-cdx*cscale)/2
    coy=ibox_y+36 - cy0*cscale
    def proj_isles(lon,lat):
        x,y=albers(lon,lat)
        return x*cscale+cox, y*cscale+coy
    isle_d,_=geom_path({'type':'MultiPolygon','coordinates':isles_polys}, proj_isles)
else:
    isle_d=''

# Neighbours
NEIGH={'Ireland','France','Belgium','Netherlands','Denmark','Norway'}
neigh=[]
for f in countries['features']:
    name=f['properties'].get('ADMIN') or f['properties'].get('NAME')
    if name not in NEIGH: continue
    d,_=geom_path(f['geometry'], proj_main)
    # only keep if overlaps view roughly
    if d:
        neigh.append((name,d))

# Sea labels
sea_labels=[
    (180, 120, 'Atlantik · Atlantic'),
    (620, 200, 'Nordsee · North Sea'),
    (280, 820, 'Keltische See · Celtic Sea'),
    (70, 480, 'Irische See · Irish Sea'),
]

parts=[]
parts.append(f'<svg id="uk-map" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="group" aria-label="Interactive map of the United Kingdom with 12 regions and major cities">')
parts.append('<style>')
parts.append('#uk-map .uk-sea{fill:#dce8f2}')
parts.append('#uk-map .uk-neigh{fill:#e8ece8;stroke:#b8c0b8;stroke-width:0.8;pointer-events:none}')
parts.append('#uk-map .state{fill:#c5d4b8;stroke:#5a6b52;stroke-width:1.1;cursor:pointer;transition:fill .15s}')
parts.append('#uk-map .state:hover,#uk-map .state.is-hover{fill:#a8c48a}')
parts.append('#uk-map .state.is-active{fill:#7aa35c;stroke:#2f4028;stroke-width:1.6}')
parts.append('#uk-map .uk-label{font:600 11px system-ui,sans-serif;fill:#2a3328;pointer-events:none;text-anchor:middle}')
parts.append('#uk-map .city{fill:#c0392b;stroke:#fff;stroke-width:1.5;cursor:pointer}')
parts.append('#uk-map .city:hover,#uk-map .city.is-hover{fill:#e74c3c}')
parts.append('#uk-map .city.is-active{fill:#8e1b12;stroke-width:2}')
parts.append('#uk-map .city-label{font:600 10px system-ui,sans-serif;fill:#1a1a1a;pointer-events:none;text-anchor:start}')
parts.append('#uk-map .uk-sea-label{font:12px system-ui,sans-serif;fill:#5a7a90;pointer-events:none;text-anchor:middle}')
parts.append('#uk-map .uk-inset-box{fill:#f4f7f2;stroke:#8a9a80;stroke-width:1;stroke-dasharray:4 3}')
parts.append('#uk-map .uk-inset-title{font:600 10px system-ui,sans-serif;fill:#445040;text-anchor:middle}')
parts.append('</style>')
parts.append(f'<rect class="uk-sea" x="0" y="0" width="{W}" height="{H}"/>')

# neighbours under regions
parts.append('<g id="uk-neighbours" aria-hidden="true">')
for name,d in neigh:
    parts.append(f'<path class="uk-neigh" data-name="{name}" d="{d}"/>')
parts.append('</g>')

parts.append('<g id="states">')
# draw order: larger first roughly
order=['GB-SCT','GB-SW','GB-SE','GB-EE','GB-YH','GB-NW','GB-EM','GB-WM','GB-WLS','GB-NE','GB-NIR','GB-LN']
for rid in order:
    if rid not in state_paths: continue
    de,en=REGIONS[rid]
    parts.append(f'<path id="{rid}" class="state" data-state="{rid}" tabindex="0" role="button" aria-label="{de} · {en}" d="{state_paths[rid]}"/>')
parts.append('</g>')

# region labels at centroids (skip London - too small, city label enough)
parts.append('<g id="state-labels" aria-hidden="true">')
for rid,(de,en) in REGIONS.items():
    if rid=='GB-LN': continue
    cx,cy=state_centroids[rid]
    short=de.replace('england','').replace('England','').strip()
    if rid=='GB-YH': short='Yorkshire'
    if rid=='GB-SCT': short='Schottland'
    if rid=='GB-WLS': short='Wales'
    if rid=='GB-NIR': short='Nordirland'
    parts.append(f'<text class="uk-label" x="{cx:.1f}" y="{cy:.1f}">{short}</text>')
parts.append('</g>')

# Northern isles inset
if isle_d:
    parts.append(f'<rect class="uk-inset-box" x="{ibox_x}" y="{ibox_y}" width="{inset_w}" height="{inset_h}" rx="8"/>')
    parts.append(f'<text class="uk-inset-title" x="{ibox_x+inset_w/2}" y="{ibox_y+18}">Shetland / Orkney</text>')
    parts.append(f'<path id="GB-SCT-isles" class="state" data-state="GB-SCT" d="{isle_d}"/>')

# cities
parts.append('<g id="uk-cities">')
city_meta=[]
for cid,de,en,state,lon,lat in CITIES:
    x,y=proj_main(lon,lat)
    city_meta.append({'id':cid,'de':de,'en':en,'state':state,'x':round(x,1),'y':round(y,1),'lon':lon,'lat':lat})
    parts.append(f'<circle id="city-{cid}" class="city" data-city="{cid}" data-state="{state}" cx="{x:.1f}" cy="{y:.1f}" r="5.5" tabindex="0" role="button" aria-label="{de} · {en}"/>')
parts.append('</g>')

# city labels with small offsets to reduce overlap
offsets={
  'liverpool':(-70,4),'manchester':(8,4),'glasgow':(-55,4),'edinburgh':(8,-8),
  'newcastle':(8,4),'leeds':(8,4),'nottingham':(8,4),'birmingham':(8,4),
  'cambridge':(8,4),'london':(8,14),'brighton':(8,4),'bristol':(8,4),
  'cardiff':(8,4),'belfast':(8,4),
}
parts.append('<g id="city-labels" aria-hidden="true">')
for cid,de,en,state,lon,lat in CITIES:
    x,y=proj_main(lon,lat)
    dx,dy=offsets.get(cid,(8,4))
    parts.append(f'<text class="city-label" x="{x+dx:.1f}" y="{y+dy:.1f}">{de}</text>')
parts.append('</g>')

for x,y,lab in sea_labels:
    parts.append(f'<text class="uk-sea-label" x="{x}" y="{y}">{lab}</text>')

parts.append('</svg>')
svg='\n'.join(parts)
out=BUILD/'uk_map.svg'
out.write_text(svg)
print('wrote', out, 'bytes', out.stat().st_size)

meta={
  'regions':[{'id':rid,'name':de,'nameEn':en,'capital':None} for rid,(de,en) in REGIONS.items()],
  'cities':city_meta,
  'source':'Natural Earth 1:10m Admin-1 dissolved to 12 ITL1-style regions (9 English regions + Scotland + Wales + Northern Ireland). Public domain.',
  'viewBox':[0,0,W,H],
}
# fill capitals from REGIONS file
ukf=json.load(open(BUILD/'uk_admin1.geojson'))
caps={f['properties']['id']:f['properties']['capital'] for f in ukf['features']}
for r in meta['regions']:
    r['capital']=caps.get(r['id'])
(BUILD/'uk_meta.json').write_text(json.dumps(meta, ensure_ascii=False, indent=2))
print('cities', len(city_meta))
print('done')
