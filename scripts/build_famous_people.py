#!/usr/bin/env python3
"""Build js/famous-people.js and download portraits from Wikimedia Commons."""
from __future__ import annotations
import json, re, time, urllib.parse, urllib.request
from io import BytesIO
from pathlib import Path
from PIL import Image
import importlib.util

ROOT = Path('/workspace/germany-guide')
OUT_JS = ROOT / 'js' / 'famous-people.js'
IMG_ROOT = ROOT / 'images' / 'famous'
ATTR = ROOT / 'images' / 'ATTRIBUTION.md'

BAD_TITLE_HINTS = ('catalog', 'katalog', 'book', 'cover', 'wikireader', 'digest', 'black box', 'landscape', 'denkmal', 'statue', 'grab', 'coin', 'münze', 'seal', 'siegel', 'wappen', 'coat of arms', 'score', 'program', 'programme', 'flyer', 'graffiti', 'nazca monkey', 'manuscript', 'briefbuch')

def looks_bad_title(title: str) -> bool:
  low = (title or '').lower()
  return any(h in low for h in BAD_TITLE_HINTS)

UA = 'GermanyGuideBot/1.0 (educational offline learning site; contact: local-user)'
API = 'https://commons.wikimedia.org/w/api.php'
MAX_W = 480
JPEG_Q = 78
END_YEAR = 2026

spec = importlib.util.spec_from_file_location('seed', ROOT / 'scripts' / 'famous_people_seed.py')
seed = importlib.util.module_from_spec(spec)
spec.loader.exec_module(seed)

FIELD_META = {
  'science': {'de': 'Wissenschaft / Mathematik', 'en': 'Science / mathematics', 'color': '#1d4ed8'},
  'art': {'de': 'Kunst', 'en': 'Art', 'color': '#b3261e'},
  'politics': {'de': 'Politik', 'en': 'Politics', 'color': '#047857'},
  'military': {'de': 'Militär', 'en': 'Military', 'color': '#92400e'},
}

VOCAB = [
  {'de': 'die Persönlichkeit', 'en': 'the notable person'},
  {'de': 'geboren', 'en': 'born'},
  {'de': 'lebte', 'en': 'lived'},
  {'de': 'der Wissenschaftler / die Wissenschaftlerin', 'en': 'the scientist'},
  {'de': 'der Künstler / die Künstlerin', 'en': 'the artist'},
  {'de': 'der Politiker / die Politikerin', 'en': 'the politician'},
  {'de': 'der Militär / die Militärperson', 'en': 'the military figure'},
  {'de': 'der Zeitstrahl', 'en': 'the timeline'},
]

def api(params):
  q = urllib.parse.urlencode({**params, 'format': 'json'})
  req = urllib.request.Request(API + '?' + q, headers={'User-Agent': UA})
  with urllib.request.urlopen(req, timeout=45) as r:
    return json.loads(r.read())

def resolve_file(title: str):
  if not title.startswith('File:'):
    title = 'File:' + title
  data = api({
    'action': 'query', 'titles': title, 'prop': 'imageinfo',
    'iiprop': 'url|extmetadata|size|mime', 'iiurlwidth': MAX_W,
  })
  pages = data.get('query', {}).get('pages', {})
  for p in pages.values():
    if 'missing' in p or 'imageinfo' not in p:
      return None
    ii = p['imageinfo'][0]
    meta = ii.get('extmetadata', {})
    def mget(k):
      return (meta.get(k) or {}).get('value') or ''
    return {
      'title': p['title'],
      'url': ii.get('thumburl') or ii.get('url'),
      'license': re.sub('<[^>]+>', '', mget('LicenseShortName')) or 'see Commons',
      'artist': re.sub('<[^>]+>', '', mget('Artist')) or 'see Commons',
      'mime': ii.get('mime') or '',
    }
  return None

def search_portrait(name: str):
  for q in [f'{name} portrait', f'{name}', f'{name} Foto']:
    data = api({
      'action': 'query', 'list': 'search', 'srsearch': q,
      'srnamespace': 6, 'srlimit': 8,
    })
    for hit in data.get('query', {}).get('search', []):
      title = hit.get('title') or ''
      if not title.startswith('File:'):
        continue
      low = title.lower()
      if any(x in low for x in ['.svg', 'coat of arms', 'wappen', 'logo', 'map', 'karte', 'flag', 'catalog', 'katalog', 'book cover', 'bookcover', 'wikireader', 'digest', 'black box', 'landscape', 'landschaft', 'scorecard', 'postcard front', 'statue of', 'denkmal', 'grabstein', 'coin', 'münze', 'seal', 'siegel']):
        continue
      info = resolve_file(title)
      if info and info.get('url') and 'svg' not in (info.get('mime') or '') and not looks_bad_title(info.get('title') or title):
        return info
    time.sleep(0.2)
  return None

def download_to(path: Path, url: str):
  req = urllib.request.Request(url, headers={'User-Agent': UA})
  raw = urllib.request.urlopen(req, timeout=60).read()
  im = Image.open(BytesIO(raw))
  if im.mode not in ('RGB', 'L'):
    im = im.convert('RGB')
  elif im.mode == 'L':
    im = im.convert('RGB')
  w, h = im.size
  if w > MAX_W:
    im = im.resize((MAX_W, int(h * MAX_W / w)), Image.LANCZOS)
  # prefer portrait crop-ish: keep as is
  path.parent.mkdir(parents=True, exist_ok=True)
  im.save(path, 'JPEG', quality=JPEG_Q, optimize=True)
  return path.stat().st_size

def slugify(name: str) -> str:
  s = name.lower()
  repl = {'ä':'ae','ö':'oe','ü':'ue','ß':'ss','á':'a','é':'e','í':'i','ó':'o','ú':'u','č':'c','š':'s'}
  for a,b in repl.items():
    s = s.replace(a,b)
  s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
  return s[:60] or 'person'

def span_start(year: int) -> int:
  # align to half centuries: ..., 1150, 1200, 1250
  # for negative years (BC), still floor to 50
  return (year // 50) * 50

def build_spans(cid: str):
  start = seed.CITY_START[cid]
  first = span_start(start)
  spans = []
  y = first
  while y <= END_YEAR:
    end = min(y + 49, END_YEAR) if y + 49 >= END_YEAR and y + 50 > END_YEAR else y + 49
    if y == span_start(END_YEAR):
      end = END_YEAR
    spans.append({'start': y, 'end': end if end >= y else y + 49, 'people': []})
    y += 50
  # fix last span end
  if spans:
    spans[-1]['end'] = END_YEAR
  # place people
  for p in seed.PEOPLE[cid]:
    name, year, death, field, link, about_de, about_en, source, commons = p
    if year is None:
      continue
    ss = span_start(int(year))
    # if person before city start span, clamp into first span only if year >= start-50? Prefer keep historical if year >= first
    if ss < first:
      # still include if within 50y before start (founding figures)
      if int(year) >= start - 50:
        ss = first
      else:
        continue
    target = None
    for sp in spans:
      if sp['start'] == ss:
        target = sp
        break
    if not target:
      # after end?
      continue
    years_label = str(year) if death is None else f'{year}–{death}'
    target['people'].append({
      'name': name,
      'years': years_label,
      'year': int(year),
      'field': field,
      'link': link,
      'aboutDe': about_de,
      'aboutEn': about_en,
      'source': source,
      'commons': commons,
      'img': None,
    })
  # sort people in span
  for sp in spans:
    sp['people'].sort(key=lambda x: (x['year'], x['name']))
    n = len(sp['people'])
    if n == 0:
      sp['noteDe'] = 'Für diesen Zeitraum sind keine dokumentierten berühmten Persönlichkeiten mit einem belegten Bezug zu dieser Stadt aufgeführt.'
      sp['noteEn'] = 'No documented famous people with a verified link to this city are listed for this period.'
      sp['short'] = True
    elif n < 3:
      sp['noteDe'] = f'Weniger als drei dokumentierte berühmte Persönlichkeiten sind für diesen Abschnitt mit der Stadt verknüpft ({n} genannt).'
      sp['noteEn'] = f'Fewer than three documented famous people are tied to the city in this span ({n} listed).'
      sp['short'] = True
    else:
      sp['short'] = False
  return first, spans

def field_counts(spans):
  counts = {k: 0 for k in FIELD_META}
  for sp in spans:
    for p in sp['people']:
      if p['field'] in counts:
        counts[p['field']] += 1
  return counts

def lead_texts(cid, first, spans, counts):
  de_name, en_name = seed.CITY_NAME[cid]
  total = sum(len(sp['people']) for sp in spans)
  filled = sum(1 for sp in spans if len(sp['people']) >= 3)
  short = sum(1 for sp in spans if 0 < len(sp['people']) < 3)
  empty = sum(1 for sp in spans if len(sp['people']) == 0)
  lead_de = (
    f'{de_name}: Zeitstrahl berühmter Menschen von ca. {first} bis {END_YEAR}. '
    f'{total} dokumentierte Persönlichkeiten in diesem Lernmodul '
    f'(Wissenschaft/Mathematik, Kunst, Politik, Militär). '
    f'Viele frühe Abschnitte haben weniger als drei belegte Namen — das wird ehrlich markiert.'
  )
  lead_en = (
    f'{en_name}: a timeline of famous people from about {first} to {END_YEAR}. '
    f'{total} documented figures in this learning module '
    f'(science/math, art, politics, military). '
    f'Many early spans have fewer than three verified names — those gaps are marked honestly.'
  )
  return lead_de, lead_en, {
    'totalPeople': total,
    'spans': len(spans),
    'spansWith3': filled,
    'spansShort': short,
    'spansEmpty': empty,
  }

attr_rows = []

def ensure_portrait(cid: str, person: dict):
  slug = slugify(person['name'])
  dest = IMG_ROOT / cid / f'{slug}.jpg'
  rel = str(dest.relative_to(ROOT)).replace('\\', '/')
  force = person.pop('_force_img', False)
  if dest.exists() and dest.stat().st_size > 1500 and not force:
    person['img'] = rel
    return
  if force and dest.exists():
    dest.unlink()
  info = None
  if person.get('commons'):
    try:
      info = resolve_file(person['commons'])
      time.sleep(0.25)
      if info and looks_bad_title(info.get('title') or ''):
        print('bad commons title', person['name'], info.get('title'))
        info = None
    except Exception as e:
      print('commons fail', person['name'], e)
  if not info:
    # Blind Commons search often returns wrong faces/PDFs; prefer placeholder.
    info = None
  if not info or not info.get('url'):
    print('NO IMG', cid, person['name'])
    person['img'] = None
    return
  try:
    download_to(dest, info['url'])
    person['img'] = rel
    attr_rows.append((rel, info['title'], info['license'], info['artist']))
    print('OK', rel, '<-', info['title'])
  except Exception as e:
    print('DL fail', person['name'], e)
    person['img'] = None

def main():
  IMG_ROOT.mkdir(parents=True, exist_ok=True)
  data = {}
  stats = {}
  for cid in sorted(seed.PEOPLE.keys(), key=lambda c: list(seed.CITY_START).index(c) if c in seed.CITY_START else 99):
    # keep city order as CITY_START insertion order
    pass
  order = list(seed.CITY_START.keys())
  for cid in order:
    first, spans = build_spans(cid)
    # download images for people that have entries
    for sp in spans:
      for person in sp['people']:
        ensure_portrait(cid, person)
        # drop internal helpers
        person.pop('commons', None)
        person.pop('year', None)
    counts = field_counts(spans)
    lead_de, lead_en, st = lead_texts(cid, first, spans, counts)
    stats[cid] = st
    # compact span objects for JS
    js_spans = []
    for sp in spans:
      obj = {
        'start': sp['start'],
        'end': sp['end'],
        'people': sp['people'],
      }
      if sp.get('noteDe'):
        obj['noteDe'] = sp['noteDe']
        obj['noteEn'] = sp['noteEn']
      if sp.get('short'):
        obj['short'] = True
      js_spans.append(obj)
    de_name, en_name = seed.CITY_NAME[cid]
    data[cid] = {
      'cityDe': de_name,
      'cityEn': en_name,
      'startYear': first,
      'leadDe': lead_de,
      'leadEn': lead_en,
      'vocab': VOCAB,
      'fieldCounts': counts,
      'spans': js_spans,
      'stats': st,
    }
    print('CITY', cid, st)

  js = 'window.GG_FAMOUS_PEOPLE = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n'
  OUT_JS.write_text(js, encoding='utf-8')
  print('Wrote', OUT_JS, 'bytes', OUT_JS.stat().st_size)

  if attr_rows:
    block = ['\n### Famous people portraits\n', '| File | Source | License | Author |', '| --- | --- | --- | --- |']
    for rel, title, lic, artist in attr_rows:
      file_url = 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(title.replace(' ', '_'))
      artist_clean = re.sub(r'\s+', ' ', artist)[:120]
      block.append(f'| `{rel}` | [{title}]({file_url}) | {lic} | {artist_clean} |')
    with ATTR.open('a', encoding='utf-8') as f:
      f.write('\n'.join(block) + '\n')

  (ROOT / 'build-notes' / 'famous-people-stats.json').write_text(json.dumps(stats, indent=2), encoding='utf-8')

if __name__ == '__main__':
  main()
