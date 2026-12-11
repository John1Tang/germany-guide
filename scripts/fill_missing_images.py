# -*- coding: utf-8 -*-
from __future__ import annotations
import json, re, shutil, time, urllib.parse, urllib.request
from io import BytesIO
from pathlib import Path
from PIL import Image

ROOT = Path('/workspace/germany-guide')
IMG = ROOT / 'images'
UA = 'GermanyGuideBot/1.4 (educational offline Germany learning guide)'
API = 'https://commons.wikimedia.org/w/api.php'
MAX_W, JPEG_Q = 800, 80
LIFE = json.loads(re.search(r'window\.GG_CITY_LIFE = (\{.*\});\n\}\)\(\);', (ROOT/'js'/'city-life.js').read_text(), re.S).group(1))

# Fallbacks: reuse existing local assets that actually show the city
LOCAL_FALLBACK = {
  ('culture','berlin'): 'images/sights/east-side-gallery.jpg',
  ('culture','nuremberg'): 'images/sights/altstadt-nuremberg.jpg',
  ('people','berlin'): 'images/streets/berlin.jpg',
  ('people','hamburg'): 'images/streets/hamburg.jpg',
  ('housing','hamburg'): 'images/streets/hamburg.jpg',
  ('education','hamburg'): 'images/sights/elbphilharmonie.jpg' if (IMG/'sights'/'elbphilharmonie.jpg').exists() else 'images/streets/hamburg.jpg',
}

# Search queries for missing slots
QUERIES = {
  'politics': '{city} Rathaus',
  'people': '{city} Innenstadt Fußgänger',
  'housing': '{city} Wohnhäuser Straße',
  'education': '{city} Universität Gebäude',
  'culture': '{city} Kultur Festival',
}

CITY_NAMES = {
  'berlin':'Berlin','hamburg':'Hamburg','munich':'München','cologne':'Köln','frankfurt':'Frankfurt',
  'dresden':'Dresden','leipzig':'Leipzig','stuttgart':'Stuttgart','bremen':'Bremen','nuremberg':'Nürnberg',
  'duesseldorf':'Düsseldorf','hanover':'Hannover','potsdam':'Potsdam','mainz':'Mainz','saarbruecken':'Saarbrücken',
  'magdeburg':'Magdeburg','kiel':'Kiel','erfurt':'Erfurt','schwerin':'Schwerin',
}

EXTRA_TITLES = {
  ('culture','berlin'): ['File:East Side Gallery Berlin 09.2019.jpg','File:Berlin East Side Gallery.jpg','File:Berlin Berghain.jpg'],
  ('housing','munich'): ['File:München Maxvorstadt Wohnhaus.jpg','File:Wohnanlage München.jpg','File:Schwabing München Straße.jpg'],
  ('education','munich'): ['File:Ludwig Maximilians University Munich.jpg','File:LMU München Hauptgebäude.jpg','File:München Universität.jpg'],
  ('politics','cologne'): ['File:Historisches Rathaus (Köln) - Rathausturm.jpg','File:Kölner Rathaus Rathausturm.jpg','File:Rathaus Köln.jpg'],
  ('housing','cologne'): ['File:Köln Ehrenfeld Wohnhaus.jpg','File:Cologne houses.jpg','File:Belgische Viertel Köln.jpg'],
  ('education','cologne'): ['File:Universität zu Köln.jpg','File:Hauptgebäude Universität Köln.jpg'],
  ('politics','frankfurt'): ['File:Frankfurt am Main Römer.jpg','File:Römerberg Frankfurt.jpg'],
  ('people','frankfurt'): ['File:Frankfurt am Main Zeil.jpg','File:Zeil in Frankfurt.jpg'],
  ('housing','frankfurt'): ['File:Frankfurt Westend Wohnhaus.jpg','File:Frankfurt apartments.jpg'],
  ('education','frankfurt'): ['File:Campus Westend der Goethe-Universität.jpg','File:Goethe University Frankfurt.jpg'],
  ('housing','dresden'): ['File:Dresden Äußere Neustadt.jpg','File:Dresden Louisenstraße.jpg'],
  ('people','dresden'): ['File:Dresden Neumarkt Touristen.jpg','File:Dresden Altstadt.jpg'],
  ('education','leipzig'): ['File:Universität Leipzig Augusteum und Paulinum.jpg','File:Augusteum Leipzig.jpg'],
  ('housing','leipzig'): ['File:Leipzig Südvorstadt.jpg','File:Leipzig Wohnhäuser.jpg'],
  ('people','leipzig'): ['File:Leipzig Innenstadt Fußgängerzone.jpg','File:Leipzig Petersstraße.jpg'],
  ('housing','stuttgart'): ['File:Stuttgart Killesberg Wohnanlage.jpg','File:Stuttgart houses.jpg'],
  ('education','stuttgart'): ['File:Universität Stuttgart Stadtmitte.jpg','File:Stuttgart University.jpg'],
  ('housing','bremen'): ['File:Bremen Steintor.jpg','File:Bremen Häuser.jpg'],
  ('education','bremen'): ['File:Universität Bremen GW2.jpg','File:Campus Universität Bremen.jpg'],
  ('people','bremen'): ['File:Bremen Marktplatz Menschen.jpg','File:Bremen Schlachte.jpg'],
  ('culture','nuremberg'): ['File:Nürnberg Altstadt von der Burg.jpg','File:Nuernberg Kaiserburg.jpg','File:Nuremberg Christkindlesmarkt.jpg'],
  ('housing','nuremberg'): ['File:Nürnberg Gostenhof.jpg','File:Nuremberg houses.jpg'],
  ('education','nuremberg'): ['File:Technische Hochschule Nürnberg Georg Simon Ohm.jpg','File:Ohm Hochschule Nürnberg.jpg'],
  ('people','nuremberg'): ['File:Nürnberg Hauptmarkt.jpg','File:Nuernberg Innenstadt.jpg'],
  ('housing','duesseldorf'): ['File:Düsseldorf Oberkassel.jpg','File:Duesseldorf houses.jpg'],
  ('education','duesseldorf'): ['File:Heinrich Heine Universität Düsseldorf.jpg','File:HHU Campus.jpg'],
  ('people','duesseldorf'): ['File:Düsseldorf Rheinpromenade.jpg','File:Duesseldorf Altstadt crowd.jpg'],
  ('housing','hanover'): ['File:Hannover List Wohnhaus.jpg','File:Hannover houses.jpg'],
  ('people','hanover'): ['File:Hannover Kröpcke.jpg','File:Hannover Innenstadt.jpg'],
  ('politics','potsdam'): ['File:Potsdamer Stadthaus.jpg','File:Rathaus Potsdam.jpg','File:Alter Markt Potsdam.jpg'],
  ('housing','potsdam'): ['File:Potsdam Holländisches Viertel.jpg','File:Potsdam houses.jpg'],
  ('education','potsdam'): ['File:Universität Potsdam Campus Neues Palais.jpg','File:Neues Palais Universität Potsdam.jpg'],
  ('people','potsdam'): ['File:Potsdam Brandenburger Straße.jpg','File:Potsdam Fußgängerzone.jpg'],
  ('housing','mainz'): ['File:Mainz Neustadt Wohnhaus.jpg','File:Mainz houses.jpg'],
  ('education','mainz'): ['File:Campus Universität Mainz.jpg','File:Johannes Gutenberg-Universität Mainz.jpg'],
  ('politics','saarbruecken'): ['File:Rathaus St. Johann Saarbrücken.jpg','File:Saarbrücken Rathaus St. Johann.jpg'],
  ('housing','saarbruecken'): ['File:Saarbrücken Malstatt.jpg','File:Saarbruecken houses.jpg'],
  ('people','saarbruecken'): ['File:Saarbrücken St. Johanner Markt.jpg','File:Saarbruecken centre.jpg'],
  ('housing','magdeburg'): ['File:Magdeburg Hasselbachplatz.jpg','File:Magdeburg houses.jpg'],
  ('education','magdeburg'): ['File:Campus Universitätsplatz Magdeburg.jpg','File:OvGU Magdeburg.jpg'],
  ('politics','kiel'): ['File:Kiel Rathaus und Opernhaus.jpg','File:Rathaus Kiel Turm.jpg'],
  ('housing','kiel'): ['File:Kiel Gaarden.jpg','File:Kiel houses.jpg'],
  ('education','kiel'): ['File:Christian-Albrechts-Universität zu Kiel.jpg','File:CAU Kiel Campus.jpg'],
  ('people','kiel'): ['File:Kiel Holstenstraße.jpg','File:Kiel city centre.jpg'],
  ('housing','erfurt'): ['File:Erfurt Andreasstraße.jpg','File:Erfurt houses.jpg'],
  ('education','erfurt'): ['File:Universität Erfurt Campus.jpg','File:Uni Erfurt.jpg'],
  ('housing','schwerin'): ['File:Schwerin Schelfstadt.jpg','File:Schwerin houses.jpg'],
  ('education','schwerin'): ['File:Schwerin Schloss Gartenseite.jpg','File:Schweriner Schloss Park.jpg'],
  ('people','hamburg'): ['File:Hamburg Jungfernstieg.jpg','File:Jungfernstieg.jpg'],
  ('housing','berlin'): None,  # already have
  ('education','hamburg'): ['File:Universität Hamburg Hauptgebäude.jpg','File:Hauptgebäude der Universität Hamburg.jpg'],
  ('housing','hamburg'): ['File:Hamburg Eppendorf Wohnhaus.jpg','File:Hamburg Stadthaus.jpg','File:Speicherstadt Hamburg.jpg'],
}

def api(params):
  q = urllib.parse.urlencode({**params, 'format': 'json'})
  req = urllib.request.Request(API + '?' + q, headers={'User-Agent': UA})
  with urllib.request.urlopen(req, timeout=45) as r:
    return json.loads(r.read())

def resolve_file(title):
  if not title.startswith('File:'): title = 'File:' + title
  data = api({'action':'query','titles':title,'prop':'imageinfo','iiprop':'url|extmetadata|size|mime','iiurlwidth':MAX_W})
  for p in data.get('query',{}).get('pages',{}).values():
    if 'missing' in p or 'imageinfo' not in p: return None
    ii = p['imageinfo'][0]
    meta = ii.get('extmetadata', {})
    def mget(k): return (meta.get(k) or {}).get('value') or ''
    return {'title': p['title'], 'url': ii.get('thumburl') or ii.get('url'),
            'license': re.sub('<[^>]+>','', mget('LicenseShortName')) or 'see Commons',
            'artist': re.sub('<[^>]+>','', mget('Artist')) or 'see Commons',
            'mime': ii.get('mime') or ''}
  return None

def search(q, limit=8):
  data = api({'action':'query','list':'search','srsearch':q,'srnamespace':6,'srlimit':limit})
  return ['File:'+x['title'].replace('File:','') if not x['title'].startswith('File:') else x['title'] for x in data['query']['search']]

def download_to(path, url):
  req = urllib.request.Request(url, headers={'User-Agent': UA})
  raw = urllib.request.urlopen(req, timeout=60).read()
  im = Image.open(BytesIO(raw))
  if im.mode != 'RGB': im = im.convert('RGB')
  w,h = im.size
  if w > MAX_W: im = im.resize((MAX_W, int(h*MAX_W/w)), Image.LANCZOS)
  path.parent.mkdir(parents=True, exist_ok=True)
  im.save(path, 'JPEG', quality=JPEG_Q, optimize=True)

def copy_local(src_rel, dest):
  src = ROOT / src_rel
  if not src.exists(): return False
  dest.parent.mkdir(parents=True, exist_ok=True)
  shutil.copy2(src, dest)
  return True

attr = []
changed = False
SECTION_KEY = {'culture':'culture','politics':'politics','people':'people','housing':'housing','education':'education'}

for cid, data in LIFE.items():
  for sec in SECTION_KEY:
    path = IMG / sec / f'{cid}.jpg'
    if path.exists() and path.stat().st_size > 2000:
      data[sec]['img'] = f'images/{sec}/{cid}.jpg'
      continue
    # try extras then search then local
    candidates = list(EXTRA_TITLES.get((sec, cid)) or [])
    city = CITY_NAMES[cid]
    try:
      candidates += search(QUERIES[sec].format(city=city))[:5]
    except Exception as e:
      print('search fail', cid, sec, e)
    got = False
    for title in candidates:
      try:
        info = resolve_file(title)
        if not info or not info['url']: continue
        if 'svg' in (info['mime'] or ''): continue
        download_to(path, info['url'])
        data[sec]['img'] = f'images/{sec}/{cid}.jpg'
        attr.append((f'images/{sec}/{cid}.jpg', info['title'], info['license'], info['artist']))
        print('OK', sec, cid, '<-', info['title'])
        got = True; changed = True
        time.sleep(0.3)
        break
      except Exception as e:
        print('fail', title, e)
    if not got:
      # local street/sight fallbacks
      for guess in [
        f'images/streets/{cid}.jpg',
        f'images/sights/{cid}.jpg',
      ]:
        # find any sight containing city name
        pass
      street = IMG / 'streets' / f'{cid}.jpg'
      if street.exists():
        shutil.copy2(street, path)
        data[sec]['img'] = f'images/{sec}/{cid}.jpg'
        print('COPY street', sec, cid)
        got = True; changed = True
      else:
        # search sights folder for files with city-ish names - skip
        data[sec]['img'] = None
        print('STILL MISS', sec, cid)

js = (ROOT/'js'/'city-life.js').read_text(encoding='utf-8')
# rewrite payload
new = (
  '/* Germany Guide – city life sections (culture, politics, people, housing, education).\n'
  '   Generated offline data with sourced figures; do not invent rates. */\n'
  '(function () {\n'
  "  'use strict';\n"
  '  window.GG_CITY_LIFE = '
  + json.dumps(LIFE, ensure_ascii=False, indent=2)
  + ';\n'
  '})();\n'
)
(ROOT/'js'/'city-life.js').write_text(new, encoding='utf-8')
if attr:
  ATTR = IMG/'ATTRIBUTION.md'
  existing = ATTR.read_text(encoding='utf-8')
  lines = ['\n### Fill-in downloads\n\n| File | Source | License | Author |\n| --- | --- | --- | --- |\n']
  for rel, title, lic, artist in attr:
    file_url = 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(title.replace(' ', '_'))
    lines.append(f'| `{rel}` | [{title}]({file_url}) | {lic} | {artist} |\n')
  ATTR.write_text(existing.rstrip()+'\n'+''.join(lines), encoding='utf-8')
print('done changed', changed, 'attr', len(attr))
# count missing
miss=0
for cid,data in LIFE.items():
  for sec in SECTION_KEY:
    if not data[sec].get('img'): miss+=1
print('missing imgs', miss)
