# -*- coding: utf-8 -*-
"""Build js/city-life.js and download section images from Wikimedia Commons."""
from __future__ import annotations
import json, re, time, urllib.parse, urllib.request
from io import BytesIO
from pathlib import Path
from PIL import Image

ROOT = Path('/workspace/germany-guide')
IMG = ROOT / 'images'
OUT_JS = ROOT / 'js' / 'city-life.js'
ATTR = IMG / 'ATTRIBUTION.md'
UA = 'GermanyGuideBot/1.4 (educational offline Germany learning guide)'
API = 'https://commons.wikimedia.org/w/api.php'
MAX_W, JPEG_Q = 800, 80

from city_life_sources import (
  ELECTIONS, FOREIGN, IMMOWELT_RENT_2026_10, IMMOWELT_SRC,
  MARKTMIETE_RENT_2026, MARKTMIETE_SRC, IS24_BUY_Q4_2025, IS24_SRC, IS24_NAT,
  IMMOWELT_NAT_RENT, IMMOWELT_BUY_2026_01, IMMOWELT_BUY_SRC,
  POTSDAM_BUY, POTSDAM_BUY_SRC,
)
from city_life_content import CITIES

PARTY_COLORS = {
  'CDU': '#000000', 'CSU': '#000000', 'CDU/CSU': '#000000',
  'SPD': '#E3000F', 'Grüne': '#46962b', 'Greens': '#46962b',
  'AfD': '#009ee0', 'Linke': '#BE3075', 'Left': '#BE3075',
  'FDP': '#FFED00', 'FW': '#f7a800', 'Free Voters': '#f7a800',
  'BSW': '#7d294a', 'BIW': '#888888', 'SSW': '#003366', 'Volt': '#502379',
}

VOCAB = {
  'culture': [
    {'de': 'die Kultur', 'en': 'culture'},
    {'de': 'die Subkultur', 'en': 'subculture'},
    {'de': 'die Szene', 'en': 'scene'},
    {'de': 'das Festival', 'en': 'festival'},
  ],
  'politics': [
    {'de': 'die Partei', 'en': 'party'},
    {'de': 'die Wahl', 'en': 'election'},
    {'de': 'das Rathaus', 'en': 'city hall'},
    {'de': 'die Vorschrift', 'en': 'regulation'},
  ],
  'people': [
    {'de': 'die Staatsangehörigkeit', 'en': 'nationality'},
    {'de': 'der Ausländeranteil', 'en': 'share of foreign nationals'},
    {'de': 'die Bevölkerungsstatistik', 'en': 'population statistics'},
    {'de': 'der Migrationshintergrund', 'en': 'migration background'},
  ],
  'housing': [
    {'de': 'die Kaltmiete', 'en': 'cold rent (excl. utilities)'},
    {'de': 'die Warmmiete', 'en': 'warm rent (incl. utilities)'},
    {'de': 'der Kaufpreis', 'en': 'purchase price'},
    {'de': 'die Eigentumswohnung', 'en': 'owner-occupied flat'},
  ],
  'education': [
    {'de': 'die Kita', 'en': 'daycare / kindergarten'},
    {'de': 'die Grundschule', 'en': 'primary school'},
    {'de': 'das Gymnasium', 'en': 'academic secondary school'},
    {'de': 'die Universität', 'en': 'university'},
  ],
}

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
  path.parent.mkdir(parents=True, exist_ok=True)
  im.save(path, 'JPEG', quality=JPEG_Q, optimize=True)
  return path.stat().st_size

def pick_image(candidates, dest: Path, attr_rows: list):
  if dest.exists() and dest.stat().st_size > 2000:
    return str(dest.relative_to(ROOT)).replace('\\', '/')
  for title in candidates:
    try:
      info = resolve_file(title)
      if not info or not info['url']:
        continue
      if 'svg' in (info['mime'] or '') or info['url'].lower().endswith('.svg'):
        continue
      download_to(dest, info['url'])
      attr_rows.append((str(dest.relative_to(ROOT)).replace('\\', '/'), info['title'], info['license'], info['artist']))
      print('OK', dest.name, '<-', info['title'])
      time.sleep(0.35)
      return str(dest.relative_to(ROOT)).replace('\\', '/')
    except Exception as e:
      print('fail', title, e)
      time.sleep(0.2)
  print('MISS', dest)
  return None

def housing_for(cid):
  if cid in IMMOWELT_RENT_2026_10:
    rent = IMMOWELT_RENT_2026_10[cid]
    rent_src = IMMOWELT_SRC
  else:
    rent = MARKTMIETE_RENT_2026[cid]
    rent_src = MARKTMIETE_SRC

  buy = None
  buy_src = None
  if cid in IS24_BUY_Q4_2025:
    buy = IS24_BUY_Q4_2025[cid]
    buy_src = IS24_SRC
  elif cid in IMMOWELT_BUY_2026_01:
    buy = IMMOWELT_BUY_2026_01[cid]
    buy_src = IMMOWELT_BUY_SRC
  elif cid == 'potsdam':
    buy = POTSDAM_BUY
    buy_src = POTSDAM_BUY_SRC

  out = {
    'rentColdPerSqm': rent,
    'rentSrc': rent_src,
    'nationalRentPerSqm': IMMOWELT_NAT_RENT,
    'nationalRentSrc': {
      'name': 'immowelt Mietkompass (Deutschland)',
      'year': 2026,
      'url': IMMOWELT_SRC['url'],
      'noteDe': 'Bundesweite Angebots-Kaltmiete Bestand, Stand 01.10.2026.',
      'noteEn': 'Germany-wide asking cold rent for existing flats, as of 1 Oct 2026.',
      'scope': 'national',
    },
    'buyAptPerSqm': buy['apt'] if buy and buy.get('apt') else None,
    'buyHousePerSqm': buy['house'] if buy and buy.get('house') else None,
    'buySrc': buy_src if buy else {
      'name': 'ImmoScout24 WohnBarometer Q4 2025 (national reference)',
      'year': 2025,
      'url': IS24_SRC['url'],
      'noteDe': f'Für diese Stadt liegt in diesem Bericht kein Stadtwert für Kaufpreise vor. Zum Vergleich: bundesweit Bestand Wohnung {IS24_NAT["apt"]} €/m², Haus {IS24_NAT["house"]} €/m² (Q4 2025).',
      'noteEn': f'No city purchase-price figure is available from this report for this city. For comparison: Germany-wide existing flat {IS24_NAT["apt"]} €/m², house {IS24_NAT["house"]} €/m² (Q4 2025).',
      'scope': 'national',
    },
    'nationalBuyApt': IS24_NAT['apt'],
    'nationalBuyHouse': IS24_NAT['house'],
    'leadDe': f'Die Angebots-Kaltmiete liegt bei etwa {str(rent).replace(".", ",")} €/m².',
    'leadEn': f'Asking cold rent is about €{rent}/m².',
  }
  if buy and buy.get('apt') and buy.get('house'):
    out['leadDe'] += f' Eigentumswohnungen Bestand ca. {buy["apt"]:,} €/m²; Einfamilienhäuser ca. {buy["house"]:,} €/m².'.replace(',', '.')
    out['leadEn'] += f' Existing apartments about €{buy["apt"]:,}/m²; single-family houses about €{buy["house"]:,}/m².'
  elif buy and buy.get('apt'):
    out['leadDe'] += f' Eigentumswohnungen Bestand ca. {buy["apt"]:,} €/m² (Hauswert in dieser Quelle nicht ausgewiesen).'.replace(',', '.')
    out['leadEn'] += f' Existing apartments about €{buy["apt"]:,}/m² (no house figure in this source).'
  else:
    out['leadDe'] += f' Ein Stadtwert für Kaufpreise ist hier nicht belegt; die Grafik vergleicht die städtische Angebotsmiete mit dem bundesweiten Wert ({str(IMMOWELT_NAT_RENT).replace(".", ",")} €/m²).'
    out['leadEn'] += f' No city purchase-price figure is cited here; the chart compares the city asking rent with the Germany-wide figure (€{IMMOWELT_NAT_RENT}/m²).'
  return out

def people_for(cid):
  f = FOREIGN[cid]
  germans = round(100 - f['pct'], 1)
  lead_de = f.get('leadDe')
  lead_en = f.get('leadEn')
  if not lead_de:
    lead_de = (
      f'Laut Statistik liegt der Ausländeranteil bei etwa {str(f["pct"]).replace(".", ",")} % '
      f'({"Stadtwert" if f["scope"]=="city" else "Regionswert" if f["scope"]=="region" else "Landeswert"}, {f["year"]}). '
      f'Deutsche Staatsangehörige entsprechend ca. {str(germans).replace(".", ",")} %. '
      'Deutschland veröffentlicht keine „Rassen“-Statistik — üblich sind Staatsangehörigkeit und Migrationshintergrund.'
    )
  if not lead_en:
    lead_en = (
      f'Statistics put the share of foreign nationals at about {f["pct"]}% '
      f'({"city" if f["scope"]=="city" else "region" if f["scope"]=="region" else "state"} figure, {f["year"]}). '
      f'German nationals are about {germans}%. '
      'Germany does not publish “race” statistics — nationality and migration background are the usual categories.'
    )
  return {
    'foreignPct': f['pct'],
    'germanPct': germans,
    'year': f['year'],
    'scope': f['scope'],
    'srcName': f['src'],
    'srcUrl': f['url'],
    'groups': [
      {'de': a, 'en': b, 'pct': c} for a, b, c in (f['groups'] or [])
    ],
    'groupsNoteDe': f['groupsNoteDe'],
    'groupsNoteEn': f['groupsNoteEn'],
    'groupsSrc': f['groupsSrc'],
    'leadDe': lead_de,
    'leadEn': lead_en,
  }

def politics_for(cid, meta):
  st = meta['state']
  el = ELECTIONS[st]
  return {
    'electionLabelDe': el['labelDe'],
    'electionLabelEn': el['labelEn'],
    'electionYear': el['year'],
    'electionScope': 'state',
    'electionSrcName': 'Wikipedia / official state results (Liste der letzten Landtagswahlergebnisse)',
    'electionSrcUrl': 'https://de.wikipedia.org/wiki/Liste_der_letzten_Landtagswahlergebnisse_in_Deutschland',
    'results': [
      {'de': a, 'en': b, 'pct': c, 'color': PARTY_COLORS.get(a, '#666')}
      for a, b, c in el['results']
    ],
    'rulesDe': meta['politicsExtraDe'],
    'rulesEn': meta['politicsExtraEn'],
    'leaningDe': meta['leaningDe'],
    'leaningEn': meta['leaningEn'],
  }

def education_path(cid, meta):
  six = cid in ('berlin', 'potsdam')
  nbsp = '\u00a0'
  years = '6' if six else '4'
  steps = [
    {'de': 'Kita', 'en': 'Daycare'},
    {'de': f'Grundschule{nbsp}({years}{nbsp}J.)',
     'en': f'Primary{nbsp}({years}{nbsp}yrs)'},
    {'de': 'Weiterführend', 'en': 'Secondary'},
    {'de': 'Ausbildung/Studium', 'en': 'Training/uni'},
  ]
  edu = meta['edu']
  return {
    'leadDe': edu['leadDe'],
    'leadEn': edu['leadEn'],
    'noteDe': edu['noteDe'],
    'noteEn': edu['noteEn'],
    'unis': [{'de': a, 'en': b} for a, b in edu['unis']],
    'path': steps,
    'sixYearPrimary': six,
  }

def main():
  attr_rows = []
  payload = {}
  for cid, meta in CITIES.items():
    print('===', cid)
    cult = meta['culture']
    c_img = pick_image(cult['imgCandidates'], IMG / 'culture' / f'{cid}.jpg', attr_rows)
    p_img = pick_image(meta['politicsImg'], IMG / 'politics' / f'{cid}.jpg', attr_rows)
    pe_img = pick_image(meta.get('peopleImg', []), IMG / 'people' / f'{cid}.jpg', attr_rows)
    h_img = pick_image(meta['housingImg'], IMG / 'housing' / f'{cid}.jpg', attr_rows)
    e_img = pick_image(meta['edu']['imgCandidates'], IMG / 'education' / f'{cid}.jpg', attr_rows)

    payload[cid] = {
      'culture': {
        'leadDe': cult['leadDe'], 'leadEn': cult['leadEn'],
        'mainstreamDe': cult['mainstreamDe'], 'mainstreamEn': cult['mainstreamEn'],
        'subDe': cult['subDe'], 'subEn': cult['subEn'],
        'img': c_img,
        'vocab': VOCAB['culture'],
      },
      'politics': {
        **politics_for(cid, meta),
        'img': p_img,
        'vocab': VOCAB['politics'],
      },
      'people': {
        **people_for(cid),
        'img': pe_img,
        'vocab': VOCAB['people'],
      },
      'housing': {
        **housing_for(cid),
        'img': h_img,
        'vocab': VOCAB['housing'],
      },
      'education': {
        **education_path(cid, meta),
        'img': e_img,
        'vocab': VOCAB['education'],
      },
    }

  js = (
    '/* Germany Guide – city life sections (culture, politics, people, housing, education).\n'
    '   Generated offline data with sourced figures; do not invent rates. */\n'
    '(function () {\n'
    "  'use strict';\n"
    '  window.GG_CITY_LIFE = '
    + json.dumps(payload, ensure_ascii=False, indent=2)
    + ';\n'
    '})();\n'
  )
  OUT_JS.write_text(js, encoding='utf-8')
  print('wrote', OUT_JS, 'bytes', OUT_JS.stat().st_size)

  if attr_rows:
    existing = ATTR.read_text(encoding='utf-8') if ATTR.exists() else '# Image attribution\n\n'
    lines = ['\n## New section photos (culture / politics / people / housing / education)\n\n',
             '| File | Source | License | Author |\n| --- | --- | --- | --- |\n']
    for rel, title, lic, artist in attr_rows:
      file_url = 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(title.replace(' ', '_'))
      lines.append(f'| `{rel}` | [{title}]({file_url}) | {lic} | {artist} |\n')
    ATTR.write_text(existing.rstrip() + '\n' + ''.join(lines), encoding='utf-8')
    print('attribution rows', len(attr_rows))

if __name__ == '__main__':
  main()
