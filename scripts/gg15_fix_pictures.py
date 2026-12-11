#!/usr/bin/env python3
"""GG-15: replace wrong ES/IT pictures, fix captions, sync city-life from streets."""
from __future__ import annotations
import json, re, shutil, time, urllib.parse, urllib.request
from io import BytesIO
from pathlib import Path
from PIL import Image

ROOT = Path('/workspace/germany-guide')
IMG = ROOT / 'images'
ATTR = IMG / 'ATTRIBUTION.md'
UA = 'GermanyGuideBot/1.6 (educational offline Germany learning guide)'
REPORT = ROOT / 'build-notes/gg15/picture-fix-report.json'

# Curated Commons replacements (must show the subject; street-level for streets)
REPLACEMENTS = {
  # streets
  'images/es/streets/ceuta.jpg': 'File:Paseo de las Palmeras, Ceuta (2).jpg',
  'images/es/streets/santander.jpg': 'File:Cantabria. Santander. Paseo de Pereda street. Spain (2745608657).jpg',
  'images/es/streets/vitoria.jpg': 'File:Vitoria - Plaza de la Virgen Blanca 01.jpg',
  'images/es/streets/barcelona.jpg': 'File:La Rambla Barcelona 2004.JPG',  # street-level Rambla (caption will match)
  'images/it/streets/venezia.jpg': 'File:Venice, Castello, Riva degli Schiavoni.jpg',
  'images/it/streets/palermo.jpg': 'File:Palermo, Sicilia, Italia 2024 - Quattro Canti.jpg',
  'images/it/streets/catanzaro.jpg': 'File:Catanzaro, corso Mazzini.jpg',
  'images/it/streets/laquila.jpg': "File:L'Aquila, portici di Corso Vittorio Emanuele 2007 by-RaBoe-1.jpg",
  # food (book scans / bear)
  'images/es/food/madrid-stew.jpg': 'File:Cocido madrileño.jpg',
  'images/es/food/cod-pil-pil.jpg': 'File:Bacalao-pil-pil-01-jlastras.jpg',
  'images/es/food/melilla-couscous-melilla.jpg': None,  # delete/blank bear; JS uses melilla-couscous.jpg
  'images/it/food/florentine-steak.jpg': 'File:Bistecca alla fiorentina.jpg',
  'images/it/food/panettone.jpg': 'File:Panettone - Nicolettone 2017 - IMG 7085 (31752542285).jpg',
  # sights
  'images/es/sights/prado-museum.jpg': 'File:Exterior of Prado Museum.JPG',
  'images/es/sights/silk-exchange.jpg': 'File:La Lonja de la Seda - Exterior - Ciutat Vella, Valencia, Spain.jpg',
  'images/es/sights/picos-de-europa.jpg': 'File:Macizo del Corniòn.jpg',
  'images/es/sights/wine-museums-of-briones.jpg': 'File:Bodega y museo Dinastía Vivanco.jpg',
  'images/es/sights/calle-laurel.jpg': 'File:Logroño - Calle del Laurel 02.jpg',
  # famous
  'images/es/famous/pedro-almodovar.jpg': 'File:Pedro Almodóvar-69720 (cropped).jpg',
  'images/es/famous/miguel-delibes.jpg': 'File:Miguel Delibes (1998) - 1 (cropped).tif',  # real photo
  'images/it/famous/francesco-mario-pagano.jpg': 'File:Anonimo - ritratto di Mario Pagano - litografia - ed. ca. 1880.jpg',
  # blank (no photograph of person / wrong media)
  'images/es/famous/ausias-march.jpg': None,
  'images/es/famous/gonzalo-de-berceo.jpg': None,
  'images/es/famous/francisco-salzillo.jpg': None,
}

# Cities whose city-life section images should mirror the (corrected) street photo
CITY_LIFE_SYNC = {
  'es': ['madrid', 'barcelona', 'ceuta', 'santander', 'vitoria'],
  'it': ['roma', 'milano', 'napoli', 'venezia', 'palermo', 'catanzaro', 'laquila'],
}
SECTIONS = ['culture', 'politics', 'people', 'housing', 'education']

# Caption fixes: match photo content (bilingual)
CAPTION_FIXES = {
  ('es', 'madrid'): {
    'title': 'Calle de Alcalá', 'titleEn': 'Calle de Alcalá',
    'briefing': 'Grand boulevard past the Metropolis Building toward Cibeles.',
    'briefingDe': 'Große Prachtstraße am Metropolis-Gebäude Richtung Cibeles.',
  },
  ('es', 'barcelona'): {
    # using La Rambla street-level photo
    'title': 'La Rambla', 'titleEn': 'La Rambla',
    'briefing': 'Busy tree-lined pedestrian avenue through central Barcelona.',
    'briefingDe': 'Belebte, baumbestandene Fußgängerstraße durch Barcelonas Zentrum.',
  },
  ('it', 'roma'): {
    'title': 'Via Nazionale', 'titleEn': 'Via Nazionale',
    'briefing': 'Broad 19th-century avenue between Piazza della Repubblica and Piazza Venezia.',
    'briefingDe': 'Breite Straße des 19. Jahrhunderts zwischen Piazza della Repubblica und Piazza Venezia.',
  },
  ('it', 'milano'): {
    'title': 'Via Dante', 'titleEn': 'Via Dante',
    'briefing': 'Pedestrian street looking toward Castello Sforzesco.',
    'briefingDe': 'Fußgängerstraße mit Blick zum Castello Sforzesco.',
  },
  ('it', 'palermo'): {
    'title': 'Quattro Canti', 'titleEn': 'Quattro Canti',
    'briefing': 'Baroque crossroads where Via Maqueda meets Corso Vittorio Emanuele.',
    'briefingDe': 'Barocker Kreuzungspunkt, wo Via Maqueda auf den Corso Vittorio Emanuele trifft.',
  },
  ('it', 'laquila'): {
    'title': 'Corso Vittorio Emanuele', 'titleEn': 'Corso Vittorio Emanuele',
    'briefing': 'Arcaded main street in L’Aquila’s historic centre.',
    'briefingDe': 'Arkadenumsäumte Hauptstraße im historischen Zentrum von L’Aquila.',
  },
}

FAMOUS_BLANK = [
  'images/es/famous/ausias-march.jpg',
  'images/es/famous/gonzalo-de-berceo.jpg',
  'images/es/famous/francisco-salzillo.jpg',
]

def api(params):
  url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({**params, 'format': 'json'})
  req = urllib.request.Request(url, headers={'User-Agent': UA})
  with urllib.request.urlopen(req, timeout=60) as r:
    return json.load(r)

def image_info(title):
  data = api({
    'action': 'query', 'titles': title, 'prop': 'imageinfo',
    'iiprop': 'url|extmetadata|size|mime', 'iiurlwidth': 1200,
  })
  page = next(iter(data['query']['pages'].values()))
  if 'missing' in page or 'imageinfo' not in page:
    return None
  ii = page['imageinfo'][0]
  mime = ii.get('mime', '')
  if not mime.startswith('image/'):
    return None
  meta = ii.get('extmetadata', {})
  def g(k):
    return re.sub(r'<[^>]+>', '', (meta.get(k) or {}).get('value', ''))
  return {
    'url': ii.get('thumburl') or ii['url'],
    'full': ii['url'],
    'license': g('LicenseShortName') or g('License') or 'see Commons',
    'artist': g('Artist')[:160],
    'page': 'https://commons.wikimedia.org/wiki/' + title.replace(' ', '_'),
    'title': title,
    'mime': mime,
  }

def download(title, dest: Path):
  info = image_info(title)
  if not info:
    raise RuntimeError(f'not found: {title}')
  url = info['url']
  # tiff may need full URL
  if info['mime'] in ('image/tiff', 'image/tif') or title.lower().endswith('.tif'):
    url = info['full']
  req = urllib.request.Request(url, headers={'User-Agent': UA})
  with urllib.request.urlopen(req, timeout=90) as r:
    data = r.read()
  dest.parent.mkdir(parents=True, exist_ok=True)
  im = Image.open(BytesIO(data)).convert('RGB')
  im.thumbnail((1200, 1200))
  dest.write_bytes(b'')  # ensure truncate
  im.save(dest, 'JPEG', quality=84, optimize=True)
  return info

def load_js(path: Path):
  t = path.read_text(encoding='utf-8')
  return json.loads(t[t.find('{'):].rstrip().rstrip(';'))

def write_js(path: Path, var: str, data):
  path.write_text(f'window.{var} = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')

def update_attr(rows):
  """rows: list of (rel, info|None). None means remove attribution / note blank."""
  text = ATTR.read_text(encoding='utf-8')
  lines = text.splitlines()
  # Remove existing rows for these paths
  paths = {rel for rel, _ in rows}
  new_lines = []
  for line in lines:
    skip = False
    for rel in paths:
      if f'`{rel}`' in line:
        skip = True
        break
    if not skip:
      new_lines.append(line)
  # Append new attribution rows
  add = []
  for rel, info in rows:
    if info is None:
      add.append(f'| `{rel}` | *(blank — no verified photograph)* | — | — |')
    else:
      add.append(f"| `{rel}` | [{info['title']}]({info['page']}) | {info['license']} | {info['artist']} |")
  # city-life same-as-street notes
  body = '\n'.join(new_lines).rstrip() + '\n'
  if add:
    body += '\n### GG-15 picture fixes (2026-12-10)\n\n| File | Source | License | Author |\n| --- | --- | --- | --- |\n'
    body += '\n'.join(add) + '\n'
  ATTR.write_text(body, encoding='utf-8')

def sync_city_life(country, city, street_rel, street_info):
  street = ROOT / street_rel
  attr_rows = []
  for sec in SECTIONS:
    dest = IMG / country / sec / f'{city}.jpg'
    shutil.copy2(street, dest)
    rel = f'images/{country}/{sec}/{city}.jpg'
    if street_info:
      attr_rows.append((rel, {
        **street_info,
        'title': f"same as street `{street_rel}` → {street_info['title']}",
        'page': street_info['page'],
      }))
  return attr_rows

def blank_famous_img(rel):
  path = ROOT / rel
  if path.exists():
    bak = path.with_suffix(path.suffix + '.bad.bak')
    if not bak.exists():
      shutil.copy2(path, bak)
    path.unlink()
  # null out in famous JS
  if rel.startswith('images/es/'):
    js_path = ROOT / 'js/es-famous-people.js'
    var = 'ES_FAMOUS_PEOPLE'
  else:
    js_path = ROOT / 'js/it-famous-people.js'
    var = 'IT_FAMOUS_PEOPLE'
  data = load_js(js_path)
  changed = 0
  for city, people in data.items():
    if not isinstance(people, list):
      # maybe nested
      continue
    for p in people:
      if isinstance(p, dict) and p.get('img') == rel:
        p['img'] = None
        changed += 1
  # handle nested city->list structure variations
  def walk(obj):
    nonlocal changed
    if isinstance(obj, dict):
      if obj.get('img') == rel:
        obj['img'] = None
        changed += 1
      for v in obj.values():
        walk(v)
    elif isinstance(obj, list):
      for v in obj:
        walk(v)
  walk(data)
  write_js(js_path, var, data)
  return changed

def fix_captions():
  for (country, city), cap in CAPTION_FIXES.items():
    js_path = ROOT / f'js/{country}-data.js'
    var = 'ES_DATA' if country == 'es' else 'IT_DATA'
    data = load_js(js_path)
    c = data['cities'][city]
    sv = c.setdefault('streetView', {})
    for k, v in cap.items():
      sv[k] = v
    write_js(js_path, var, data)
    print('caption', country, city, '→', cap['titleEn'])

def main():
  report = {'replaced': [], 'blanked': [], 'city_life_synced': [], 'errors': [], 'captions': list(CAPTION_FIXES.keys())}
  attr_rows = []

  # 1) Download / blank replacements
  for rel, title in REPLACEMENTS.items():
    dest = ROOT / rel
    try:
      if title is None:
        if dest.exists():
          bak = dest.with_suffix(dest.suffix + '.bad.bak')
          if not bak.exists():
            shutil.copy2(dest, bak)
          dest.unlink()
        report['blanked'].append({'path': rel, 'reason': 'no verified photo / wrong subject'})
        if 'famous' in rel:
          n = blank_famous_img(rel)
          report['blanked'][-1]['js_nulled'] = n
        attr_rows.append((rel, None))
        print('BLANK', rel)
        continue
      # backup old
      if dest.exists():
        bak = dest.with_suffix('.old.bak.jpg') if dest.suffix == '.jpg' else dest.with_suffix(dest.suffix + '.old.bak')
        # avoid clobbering prior .bak street backups
        if not bak.exists():
          shutil.copy2(dest, bak)
      info = download(title, dest)
      report['replaced'].append({'path': rel, 'new': title, 'page': info['page'], 'license': info['license']})
      attr_rows.append((rel, info))
      print('OK', rel, '←', title)
      time.sleep(0.35)
    except Exception as e:
      report['errors'].append({'path': rel, 'title': title, 'error': str(e)})
      print('ERR', rel, e)

  # 2) If Delibes photo succeeded, restore img pointer if was null
  delibes = 'images/es/famous/miguel-delibes.jpg'
  if (ROOT / delibes).exists():
    data = load_js(ROOT / 'js/es-famous-people.js')
    def walk_set(obj):
      if isinstance(obj, dict):
        name = (obj.get('name') or '')
        if 'Delibes' in name:
          obj['img'] = delibes
        for v in obj.values():
          walk_set(v)
      elif isinstance(obj, list):
        for v in obj:
          walk_set(v)
    walk_set(data)
    write_js(ROOT / 'js/es-famous-people.js', 'ES_FAMOUS_PEOPLE', data)
    print('restored Delibes img pointer')

  # 3) Sync city-life from streets (after street replacements)
  street_infos = {}
  for rel, info in attr_rows:
    if rel and '/streets/' in rel and info:
      street_infos[rel] = info
  # also load info for streets that were already good (madrid, roma, milano, napoli)
  for rel in [
    'images/es/streets/madrid.jpg',
    'images/it/streets/roma.jpg',
    'images/it/streets/milano.jpg',
    'images/it/streets/napoli.jpg',
  ]:
    if rel not in street_infos:
      # pull from ATTRIBUTION or re-query from street-replacements.json
      street_infos[rel] = {
        'title': f'File:(existing) {Path(rel).name}',
        'page': '',
        'license': 'see street attribution',
        'artist': 'same as street',
      }

  # Prefer real commons meta for already-replaced streets from street-replacements.json
  try:
    for item in json.loads((ROOT/'build-notes/gg15/street-replacements.json').read_text()):
      info = image_info(item['commons'])
      if info:
        street_infos[item['path']] = info
        time.sleep(0.2)
  except Exception as e:
    print('street-replacements meta', e)

  for country, cities in CITY_LIFE_SYNC.items():
    for city in cities:
      street_rel = f'images/{country}/streets/{city}.jpg'
      street_path = ROOT / street_rel
      if not street_path.exists():
        report['errors'].append({'path': street_rel, 'error': 'missing street for city-life sync'})
        continue
      info = street_infos.get(street_rel)
      rows = sync_city_life(country, city, street_rel, info)
      # store simplified attr
      for rel, inf in rows:
        if inf and inf.get('page'):
          attr_rows.append((rel, {
            'title': f"same as street `{street_rel}` ({inf['title']})",
            'page': inf['page'],
            'license': inf.get('license', ''),
            'artist': inf.get('artist', ''),
          }))
        else:
          attr_rows.append((rel, {
            'title': f'same as street `{street_rel}`',
            'page': '#',
            'license': 'see street',
            'artist': 'same as street',
          }))
      report['city_life_synced'].append(f'{country}/{city}')
      print('synced city-life', country, city)

  # 4) Captions
  fix_captions()

  # 5) Attribution
  update_attr(attr_rows)

  REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
  print('REPORT', REPORT)
  print('replaced', len(report['replaced']), 'blanked', len(report['blanked']), 'errors', len(report['errors']))

if __name__ == '__main__':
  main()
