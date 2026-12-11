#!/usr/bin/env python3
"""Build USA interactive SVG with AK/HI insets."""
import json, math
from pathlib import Path

ROOT = Path('/workspace/germany-guide')
BUILD = ROOT / 'build-notes' / 'countries'

# Albers USA CONUS
phi1, phi2 = math.radians(29.5), math.radians(45.5)
phi0, lam0 = math.radians(37.5), math.radians(-96)
n_alb = 0.5 * (math.sin(phi1) + math.sin(phi2))
C = math.cos(phi1)**2 + 2*n_alb*math.sin(phi1)

def albers_at(lon, lat, lam0_=lam0, phi0_=phi0, phi1_=phi1, phi2_=phi2):
    n = 0.5 * (math.sin(phi1_) + math.sin(phi2_))
    Cc = math.cos(phi1_)**2 + 2*n*math.sin(phi1_)
    lam = math.radians(lon); phi = math.radians(lat)
    rho = math.sqrt(Cc - 2*n*math.sin(phi)) / n
    rho0 = math.sqrt(Cc - 2*n*math.sin(phi0_)) / n
    theta = n * (lam - lam0_)
    x = rho * math.sin(theta)
    y = rho0 - rho * math.cos(theta)
    return x, -y

def polys_of(geom):
    if geom['type'] == 'Polygon': return [geom['coordinates']]
    if geom['type'] == 'MultiPolygon': return geom['coordinates']
    return []

us = json.load(open(BUILD/'us_admin1.geojson'))
special = json.load(open(BUILD/'neighbors_and_special.geojson'))

# name -> US-XX
NAME_TO_ID = {
 'Alabama':'US-AL','Alaska':'US-AK','Arizona':'US-AZ','Arkansas':'US-AR','California':'US-CA',
 'Colorado':'US-CO','Connecticut':'US-CT','Delaware':'US-DE','District of Columbia':'US-DC',
 'Florida':'US-FL','Georgia':'US-GA','Hawaii':'US-HI','Idaho':'US-ID','Illinois':'US-IL',
 'Indiana':'US-IN','Iowa':'US-IA','Kansas':'US-KS','Kentucky':'US-KY','Louisiana':'US-LA',
 'Maine':'US-ME','Maryland':'US-MD','Massachusetts':'US-MA','Michigan':'US-MI','Minnesota':'US-MN',
 'Mississippi':'US-MS','Missouri':'US-MO','Montana':'US-MT','Nebraska':'US-NE','Nevada':'US-NV',
 'New Hampshire':'US-NH','New Jersey':'US-NJ','New Mexico':'US-NM','New York':'US-NY',
 'North Carolina':'US-NC','North Dakota':'US-ND','Ohio':'US-OH','Oklahoma':'US-OK','Oregon':'US-OR',
 'Pennsylvania':'US-PA','Rhode Island':'US-RI','South Carolina':'US-SC','South Dakota':'US-SD',
 'Tennessee':'US-TN','Texas':'US-TX','Utah':'US-UT','Vermont':'US-VT','Virginia':'US-VA',
 'Washington':'US-WA','West Virginia':'US-WV','Wisconsin':'US-WI','Wyoming':'US-WY',
}
REGIONS = {
 'US-AL':('Alabama','Alabama'),'US-AK':('Alaska','Alaska'),'US-AZ':('Arizona','Arizona'),
 'US-AR':('Arkansas','Arkansas'),'US-CA':('Kalifornien','California'),'US-CO':('Colorado','Colorado'),
 'US-CT':('Connecticut','Connecticut'),'US-DE':('Delaware','Delaware'),
 'US-DC':('Washington, D.C.','Washington, D.C.'),
 'US-FL':('Florida','Florida'),'US-GA':('Georgia','Georgia'),'US-HI':('Hawaii','Hawaii'),
 'US-ID':('Idaho','Idaho'),'US-IL':('Illinois','Illinois'),'US-IN':('Indiana','Indiana'),
 'US-IA':('Iowa','Iowa'),'US-KS':('Kansas','Kansas'),'US-KY':('Kentucky','Kentucky'),
 'US-LA':('Louisiana','Louisiana'),'US-ME':('Maine','Maine'),'US-MD':('Maryland','Maryland'),
 'US-MA':('Massachusetts','Massachusetts'),'US-MI':('Michigan','Michigan'),
 'US-MN':('Minnesota','Minnesota'),'US-MS':('Mississippi','Mississippi'),
 'US-MO':('Missouri','Missouri'),'US-MT':('Montana','Montana'),'US-NE':('Nebraska','Nebraska'),
 'US-NV':('Nevada','Nevada'),'US-NH':('New Hampshire','New Hampshire'),
 'US-NJ':('New Jersey','New Jersey'),'US-NM':('New Mexico','New Mexico'),
 'US-NY':('New York','New York'),'US-NC':('North Carolina','North Carolina'),
 'US-ND':('North Dakota','North Dakota'),'US-OH':('Ohio','Ohio'),'US-OK':('Oklahoma','Oklahoma'),
 'US-OR':('Oregon','Oregon'),'US-PA':('Pennsylvania','Pennsylvania'),
 'US-RI':('Rhode Island','Rhode Island'),'US-SC':('South Carolina','South Carolina'),
 'US-SD':('South Dakota','South Dakota'),'US-TN':('Tennessee','Tennessee'),
 'US-TX':('Texas','Texas'),'US-UT':('Utah','Utah'),'US-VT':('Vermont','Vermont'),
 'US-VA':('Virginia','Virginia'),'US-WA':('Washington','Washington'),
 'US-WV':('West Virginia','West Virginia'),'US-WI':('Wisconsin','Wisconsin'),
 'US-WY':('Wyoming','Wyoming'),
}

# State capitals + DC + extras NYC/LA/Chicago
CITIES = [
 ('montgomery','Montgomery','Montgomery','US-AL',-86.3000,32.3792),
 ('juneau','Juneau','Juneau','US-AK',-134.4197,58.3019),
 ('phoenix','Phoenix','Phoenix','US-AZ',-112.0740,33.4484),
 ('little-rock','Little Rock','Little Rock','US-AR',-92.2896,34.7465),
 ('sacramento','Sacramento','Sacramento','US-CA',-121.4944,38.5816),
 ('denver','Denver','Denver','US-CO',-104.9903,39.7392),
 ('hartford','Hartford','Hartford','US-CT',-72.6851,41.7658),
 ('dover','Dover','Dover','US-DE',-75.5244,39.1582),
 ('washington-dc','Washington, D.C.','Washington, D.C.','US-DC',-77.0369,38.9072),
 ('tallahassee','Tallahassee','Tallahassee','US-FL',-84.2807,30.4383),
 ('atlanta','Atlanta','Atlanta','US-GA',-84.3880,33.7490),
 ('honolulu','Honolulu','Honolulu','US-HI',-157.8583,21.3069),
 ('boise','Boise','Boise','US-ID',-116.2023,43.6150),
 ('springfield-il','Springfield','Springfield','US-IL',-89.6501,39.7817),
 ('indianapolis','Indianapolis','Indianapolis','US-IN',-86.1581,39.7684),
 ('des-moines','Des Moines','Des Moines','US-IA',-93.6091,41.5868),
 ('topeka','Topeka','Topeka','US-KS',-95.6890,39.0473),
 ('frankfort','Frankfort','Frankfort','US-KY',-84.8733,38.2009),
 ('baton-rouge','Baton Rouge','Baton Rouge','US-LA',-91.1871,30.4515),
 ('augusta-me','Augusta','Augusta','US-ME',-69.7795,44.3106),
 ('annapolis','Annapolis','Annapolis','US-MD',-76.4922,38.9784),
 ('boston','Boston','Boston','US-MA',-71.0589,42.3601),
 ('lansing','Lansing','Lansing','US-MI',-84.5555,42.7325),
 ('saint-paul','Saint Paul','Saint Paul','US-MN',-93.0900,44.9537),
 ('jackson','Jackson','Jackson','US-MS',-90.1848,32.2988),
 ('jefferson-city','Jefferson City','Jefferson City','US-MO',-92.1735,38.5767),
 ('helena','Helena','Helena','US-MT',-112.0362,46.5891),
 ('lincoln','Lincoln','Lincoln','US-NE',-96.7026,40.8258),
 ('carson-city','Carson City','Carson City','US-NV',-119.7674,39.1638),
 ('concord','Concord','Concord','US-NH',-71.5376,43.2081),
 ('trenton','Trenton','Trenton','US-NJ',-74.7429,40.2206),
 ('santa-fe','Santa Fe','Santa Fe','US-NM',-105.9378,35.6870),
 ('albany','Albany','Albany','US-NY',-73.7562,42.6526),
 ('raleigh','Raleigh','Raleigh','US-NC',-78.6382,35.7796),
 ('bismarck','Bismarck','Bismarck','US-ND',-100.7837,46.8083),
 ('columbus','Columbus','Columbus','US-OH',-82.9988,39.9612),
 ('oklahoma-city','Oklahoma City','Oklahoma City','US-OK',-97.5164,35.4676),
 ('salem','Salem','Salem','US-OR',-123.0351,44.9429),
 ('harrisburg','Harrisburg','Harrisburg','US-PA',-76.8867,40.2732),
 ('providence','Providence','Providence','US-RI',-71.4128,41.8240),
 ('columbia-sc','Columbia','Columbia','US-SC',-81.0348,34.0007),
 ('pierre','Pierre','Pierre','US-SD',-100.3510,44.3683),
 ('nashville','Nashville','Nashville','US-TN',-86.7816,36.1627),
 ('austin','Austin','Austin','US-TX',-97.7431,30.2672),
 ('salt-lake-city','Salt Lake City','Salt Lake City','US-UT',-111.8910,40.7608),
 ('montpelier','Montpelier','Montpelier','US-VT',-72.5806,44.2601),
 ('richmond','Richmond','Richmond','US-VA',-77.4360,37.5407),
 ('olympia','Olympia','Olympia','US-WA',-122.9007,47.0379),
 ('charleston-wv','Charleston','Charleston','US-WV',-81.6326,38.3498),
 ('madison','Madison','Madison','US-WI',-89.4012,43.0731),
 ('cheyenne','Cheyenne','Cheyenne','US-WY',-104.8202,41.1400),
 # extras
 ('new-york','New York City','New York City','US-NY',-74.0060,40.7128),
 ('los-angeles','Los Angeles','Los Angeles','US-CA',-118.2437,34.0522),
 ('chicago','Chicago','Chicago','US-IL',-87.6298,41.8781),
]

PALETTE = ['#f8e3b0','#cfe3c0','#f6cfc2','#cddff1','#e4d6f0']

def esc(s):
    return (s or '').replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('"','&quot;')

geoms={}
for f in us['features']:
    name=f['properties'].get('name')
    rid=NAME_TO_ID.get(name)
    if rid: geoms[rid]=f['geometry']

# CONUS bounds (exclude AK, HI)
xs=[]; ys=[]
for rid,geom in geoms.items():
    if rid in ('US-AK','US-HI'): continue
    for p in polys_of(geom):
        for r in p:
            for lon,lat in r:
                if lon < -130 or lon > -65 or lat < 23 or lat > 50: continue
                x,y=albers_at(lon,lat); xs.append(x); ys.append(y)
minx,maxx,miny,maxy=min(xs),max(xs),min(ys),max(ys)
W=980.0
pad=0.03*(maxx-minx)
vb_minx,vb_maxx=minx-pad,maxx+pad
vb_miny,vb_maxy=miny-pad*1.2, maxy+pad
# leave bottom space for insets
scale = W/(vb_maxx-vb_minx)
H_conus = (vb_maxy-vb_miny)*scale
INSET_H = 160
H = H_conus + INSET_H + 20

def proj_conus(lon,lat):
    x,y=albers_at(lon,lat)
    return (x-vb_minx)*scale, (y-vb_miny)*scale

def ring_path_fn(proj_fn, ring, prec=1):
    pts=[proj_fn(lon,lat) for lon,lat in ring]
    out=[]; last=None
    for x,y in pts:
        s=(round(x,prec),round(y,prec))
        if s!=last: out.append(s); last=s
    if len(out)<3: return ''
    return 'M'+' L'.join(f'{x:g} {y:g}' for x,y in out)+' Z'

def geom_path_fn(proj_fn, geom):
    parts=[]
    for p in polys_of(geom):
        for r in p:
            d=ring_path_fn(proj_fn,r)
            if d: parts.append(d)
    return ' '.join(parts)

def centroid_fn(proj_fn, geom):
    best=(0,None)
    for p in polys_of(geom):
        pts=[proj_fn(lon,lat) for lon,lat in p[0]]
        a=0; cx=0; cy=0
        for i in range(len(pts)-1):
            x0,y0=pts[i]; x1,y1=pts[i+1]
            cross=x0*y1-x1*y0
            a+=cross; cx+=(x0+x1)*cross; cy+=(y0+y1)*cross
        a/=2
        if abs(a)<1e-9: continue
        c=(cx/(6*a), cy/(6*a))
        if abs(a)>best[0]: best=(abs(a),c)
    return best[1]

state_paths={}; state_centroids={}
for rid,geom in geoms.items():
    if rid in ('US-AK','US-HI'): continue
    state_paths[rid]=geom_path_fn(proj_conus, geom)
    state_centroids[rid]=centroid_fn(proj_conus, geom)

# Alaska inset: project separately, scale into box bottom-left
def make_inset(rid, lon0, lat0, p1, p2, box, clip=None):
    # box: (x0,y0,w,h) in svg coords
    x0,y0,bw,bh = box
    xs=[]; ys=[]
    geom=geoms[rid]
    def raw(lon,lat):
        return albers_at(lon,lat, lam0_=math.radians(lon0), phi0_=math.radians(lat0),
                         phi1_=math.radians(p1), phi2_=math.radians(p2))
    for p in polys_of(geom):
        for r in p:
            for lon,lat in r:
                if clip and not clip(lon,lat): continue
                x,y=raw(lon,lat); xs.append(x); ys.append(y)
    mn_x,mx_x,mn_y,mx_y=min(xs),max(xs),min(ys),max(ys)
    # fit
    sx = bw/(mx_x-mn_x); sy=bh/(mx_y-mn_y); s=min(sx,sy)*0.9
    cx=(mn_x+mx_x)/2; cy=(mn_y+mx_y)/2
    def proj(lon,lat):
        x,y=raw(lon,lat)
        return x0+bw/2+(x-cx)*s, y0+bh/2+(y-cy)*s
    path=geom_path_fn(proj, geom)
    cent=centroid_fn(proj, geom)
    return path, cent, proj

ak_path, ak_cent, ak_proj = make_inset('US-AK', -154, 62, 55, 65, (20, H_conus+15, 280, 140),
    clip=lambda lon,lat: lon<-129 and lat>50)
hi_path, hi_cent, hi_proj = make_inset('US-HI', -157, 20.5, 18.5, 21.5, (320, H_conus+40, 160, 100),
    clip=lambda lon,lat: -161<lon<-154 and 18<lat<23)

state_paths['US-AK']=ak_path; state_centroids['US-AK']=ak_cent
state_paths['US-HI']=hi_path; state_centroids['US-HI']=hi_cent

# neighbors
neighbor_paths={}
for f in special['features']:
    iso=f['properties'].get('ADM0_A3')
    if iso=='CAN': neighbor_paths['Kanada']=geom_path_fn(proj_conus, f['geometry'])
    elif iso=='MEX': neighbor_paths['Mexiko']=geom_path_fn(proj_conus, f['geometry'])

colors={rid:i%5 for i,rid in enumerate(sorted(REGIONS))}

VBX,VBY,VBW,VBH=-10.0,-10.0,W+20,H+20
vb=f'{VBX:g} {VBY:g} {VBW:g} {VBH:g}'

svg=[]
svg.append(f'<svg id="usa-map" xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="group" aria-label="Interactive map of the United States with 50 states, Washington D.C., and major cities" font-family="inherit" hidden>')
svg.append('  <defs>')
svg.append('    <filter id="soft-shadow-us" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="1.5" stdDeviation="2.2" flood-color="#3b4a5a" flood-opacity="0.25"/></filter>')
svg.append('  </defs>')
svg.append(f'  <rect class="sea" x="{VBX-400:g}" y="{VBY-400:g}" width="{VBW+800:.0f}" height="{VBH+800:.0f}" fill="#d4e7f2"/>')
svg.append('  <g class="neighbors" aria-hidden="true">')
for _nn,d in neighbor_paths.items():
    svg.append(f'    <path d="{d}" fill="#ebe7df" stroke="#cfc8ba" stroke-width="0.6"/>')
svg.append('  </g>')

# inset frames
svg.append(f'  <rect x="12" y="{H_conus+8:.1f}" width="296" height="154" rx="6" fill="none" stroke="#9aa7b5" stroke-width="1" stroke-dasharray="4 3"/>')
svg.append(f'  <text x="20" y="{H_conus+22:.1f}" class="inset-label">Alaska</text>')
svg.append(f'  <rect x="312" y="{H_conus+32:.1f}" width="176" height="116" rx="6" fill="none" stroke="#9aa7b5" stroke-width="1" stroke-dasharray="4 3"/>')
svg.append(f'  <text x="320" y="{H_conus+46:.1f}" class="inset-label">Hawaii</text>')

order=sorted(state_paths.keys(), key=lambda r: -len(state_paths[r]))
svg.append('  <g class="states" filter="url(#soft-shadow-us)">')
for rid in order:
    de,en=REGIONS[rid]
    fill=PALETTE[colors[rid]]
    label=de if de==en else f'{de} ({en})'
    svg.append(f'    <path id="state-{rid}" class="state" data-state="{rid}" data-color="{colors[rid]}" d="{state_paths[rid]}" fill="{fill}" fill-rule="evenodd" tabindex="0" role="button" aria-label="{esc(label)} – state"><title>{esc(label)}</title></path>')
svg.append('  </g>')

# labels for larger states
label_ids=['US-CA','US-TX','US-AK','US-MT','US-NM','US-AZ','US-NV','US-CO','US-WY','US-OR','US-WA','US-ID','US-UT','US-SD','US-ND','US-NE','US-KS','US-OK','US-MN','US-IA','US-MO','US-AR','US-LA','US-MS','US-AL','US-GA','US-FL','US-SC','US-NC','US-VA','US-WV','US-PA','US-NY','US-MI','US-WI','US-IL','US-IN','US-OH','US-KY','US-TN','US-HI']
svg.append('  <g class="state-labels" aria-hidden="true">')
for rid in label_ids:
    c=state_centroids.get(rid)
    if not c: continue
    x,y=c
    de=REGIONS[rid][0]
    short=de.replace('Kalifornien','Kaliforn.')
    svg.append(f'    <text class="state-label" data-state="{rid}" x="{x:.1f}" y="{y:.1f}" text-anchor="middle"><tspan x="{x:.1f}" dy="0">{esc(short)}</tspan></text>')
svg.append('  </g>')

def city_proj(cid, rid, lon, lat):
    if rid=='US-AK': return ak_proj(lon,lat)
    if rid=='US-HI': return hi_proj(lon,lat)
    return proj_conus(lon,lat)

city_labels={
 'new-york':(16,8,'start'),'los-angeles':(-8,12,'end'),'chicago':(9,-6,'start'),
 'washington-dc':(12,18,'start'),'boston':(14,-10,'start'),'sacramento':(-8,-6,'end'),
 'honolulu':(9,4,'start'),'juneau':(9,4,'start'),'albany':(-12,-10,'end'),
}

svg.append('  <g class="cities">')
for c in CITIES:
    cid,de,en,rid,lon,lat=c
    x,y=city_proj(cid,rid,lon,lat)
    dx,dy,anchor=city_labels.get(cid,(8,3,'start'))
    # hide most capital labels to reduce clutter; show major + capitals abbreviated via title only for small
    show_label = cid in ('new-york','los-angeles','chicago','washington-dc','boston','houston' ,'seattle','denver','atlanta','miami','dallas','phoenix','philadelphia','san-francisco','honolulu','juneau','austin','sacramento') or True
    # Actually show all but with smaller font via CSS; keep labels for all for learning
    label=de if de==en else f'{de} ({en})'
    svg.append(f'    <g id="city-{cid}" class="city" data-city="{cid}" data-state="{rid}" tabindex="0" role="button" aria-label="{esc(label)} – city">')
    svg.append(f'      <title>{esc(label)}</title>')
    svg.append(f'      <circle class="city-hit" cx="{x:.1f}" cy="{y:.1f}" r="10" fill="transparent"/>')
    svg.append(f'      <circle class="city-dot" cx="{x:.1f}" cy="{y:.1f}" r="3.6"/>')
    # only label major extras + a few; others rely on title/panel to avoid spaghetti
    if cid in ('new-york','los-angeles','chicago','washington-dc','boston','denver','atlanta','phoenix','austin','honolulu','juneau','sacramento') or rid in ('US-AK','US-HI','US-DC'):
        svg.append(f'      <text class="city-label" x="{x+dx:.1f}" y="{y+dy:.1f}" text-anchor="{anchor}">{esc(de)}</text>')
    svg.append('    </g>')
svg.append('  </g>')
svg.append('</svg>')

out='\n'.join(svg)
(BUILD/'usa_map.svg').write_text(out)
meta={'regions':{k:{'nameDe':v[0],'nameEn':v[1]} for k,v in REGIONS.items()},
      'cities':[{'id':c[0],'de':c[1],'en':c[2],'state':c[3],'lon':c[4],'lat':c[5]} for c in CITIES],
      'viewBox':vb,'width':W,'height':H}
json.dump(meta, open(BUILD/'usa_meta.json','w'), ensure_ascii=False, indent=2)
print('usa svg', len(out), 'regions', len(state_paths), 'cities', len(CITIES))
missing=[r for r in REGIONS if r not in state_paths]
print('missing', missing)
