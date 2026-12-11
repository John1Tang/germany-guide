#!/usr/bin/env python3
"""Force-replace mismatched / duplicate city-life section photos from curated Commons titles."""
from __future__ import annotations
import json, re, time, urllib.parse, urllib.request
from io import BytesIO
from pathlib import Path
from PIL import Image

ROOT = Path('/workspace/germany-guide')
IMG = ROOT / 'images'
ATTR = IMG / 'ATTRIBUTION.md'
UA = 'GermanyGuideBot/1.5 (educational offline Germany learning guide)'
API = 'https://commons.wikimedia.org/w/api.php'
MAX_W, JPEG_Q = 800, 80

# relpath -> ordered candidate File titles (first existing wins). Force overwrite.
REPLACEMENTS = {
  # Explicitly wrong / unhelpful
  'images/education/schwerin.jpg': [
    'File:Schwerin-Hochschule-BA.jpg',
    'File:Katholische Niels-Stensen-Schule Schwerin.jpg',
    'File:Am Treppenberg 44, Schwerin - Schule (2025-04-20).jpg',
    'File:Obotritenring 50, Schwerin - Berufliche Schule (2024-10-20).jpg',
  ],
  'images/housing/erfurt.jpg': [
    'File:Hochhäuser Rieth Erfurt.JPG',
    'File:Rieth Erfurt.JPG',
    'File:Brühler Straße 27 Erfurt 20250427 0001.jpg',
    'File:Erfurt, Wohn- und Geschäftshaus Anger 39.jpg',
  ],
  'images/people/magdeburg.jpg': [
    'File:Ulrichplatz Magdeburg.jpg',
    'File:Magdeburg asv2022-08 img18 Alter Markt tram.jpg',
    'File:Magdeburg Breiter Weg Hundertwasserhaus.jpg',
    'File:Alter Markt 24 in Magdeburg.jpeg',
  ],
  'images/education/erfurt.jpg': [
    'File:Verwaltungsgebäude der Universität Erfurt.jpg',
    'File:Campus der Universität Erfurt.jpg',
    'File:Haupteingang zur Universität Erfurt.jpg',
    'File:Eingangsbereich der Universität Erfurt.jpg',
    'File:FH Erfurt.JPG',
  ],
  'images/people/stuttgart.jpg': [
    'File:Königstraße Stuttgart 2022-09-23 03.jpg',
    'File:Königstraße Stuttgart 2022-09-23 01.jpg',
    'File:Königstraße bei Domkirche St. Eberhard in Stuttgart, 2020-05-18.jpg',
    'File:Schloßplatz, Stuttgart (5262286043).jpg',
  ],
  'images/housing/schwerin.jpg': [
    'File:Alexandrinenstraße 5, Schwerin - Wohnhaus - WLM2024 (2024-09-01).jpg',
    'File:Wohnhaus - Alexandrinenstraße 7 (Schwerin).jpg',
    'File:Alexandrinenstraße 32 in Schwerin (cropped).jpg',
    'File:Eckhaus Denkmal in Schwerin Alexandrinenstr. 14.jpg',
  ],
  # Duplicates to break (section-specific new photos)
  'images/culture/hanover.jpg': [
    'File:Maschsee, Hannover.jpg',
    'File:Hannover, de Maschsee vanaf de Karl Thiele Weg IMG 4534 2018-07-01 14.20.jpg',
    'File:AOper1.jpg',
  ],
  'images/politics/hanover.jpg': [
    'File:Neues Rathaus Hannover 2013.jpg',
    'File:20230321 Neues Rathaus Hannover 01.jpg',
    'File:Hannover Neues Rathaus (2026) 05.jpg',
    'File:Rathaus Hannover 2013.JPG',
  ],
  'images/culture/kiel.jpg': [
    'File:Kieler Woche 2023 - Fördebühne.jpg',
    'File:Kiel Week 2023-06-24 (12).jpg',
    'File:Kieler Woche.JPG',
  ],
  'images/people/kiel.jpg': [
    'File:Fußgängerzone Kiel 0020.JPG',
    'File:Holstenstraße Kiel (25702494870).jpg',
    'File:Kiel IMG 3754 holstenstrasse.JPG',
  ],
  'images/culture/erfurt.jpg': [
    'File:DomStufen-Festspiele 2024 Anatevka Erfurt 2024-08-18.jpeg',
    'File:Erfurt Dom und Severi.jpg',
    'File:Erfurt Domberg.jpg',
  ],
  'images/people/bremen.jpg': [
    'File:Schlachte in Bremen, 2010 (01).jpg',
    'File:Bremen schlachte 36 20141011 bg 1.jpg',
    'File:Schlachte, Bremen, 2006-(01).jpg',
  ],
  'images/education/bremen.jpg': [
    'File:Campus der Universität Bremen, von oben, 2007.JPG',
    'File:MARUM Gebäude.jpg',
    'File:TAB–Technische Akademie Bremen (01).jpg',
  ],
  'images/people/saarbruecken.jpg': [
    'File:20110302St Johanner Markt 8 Saarbruecken1.jpg',
    'File:Sankt-Johanner-Markt, Karstadt.JPG',
    'File:20110302St Johanner Markt06.jpg',
  ],
  'images/people/leipzig.jpg': [
    'File:Leipzig Augustusplatz.jpg',
    'File:12-06-30-leipzig-by-ralfr-73.jpg',
    'File:Leipzig Augustusplatz Riesenrad.jpg',
  ],
  'images/people/berlin.jpg': [
    'File:Berlin Berolina Haus, Alexanderplatz (49608779246).jpg',
    'File:At Berlin 2024 051.jpg',
    'File:Berlin Alexanderplatz 2015.jpg',
  ],
  'images/people/schwerin.jpg': [
    'File:Schwerin, der Marienplatz und die Schweriner Höfe.jpg',
    'File:Schwerin Marienplatz 2014-08-15.JPG',
    'File:Schwerin Marienplatz Sparkasse 2012-09-30 037.JPG',
  ],
  'images/housing/frankfurt.jpg': [
    'File:Frankfurt Mailänder Straße 10-18.20130512.jpg',
    'File:Frankfurt Taunusturm.Wohnen.20130603.jpg',
    'File:180103 Grand Tower, Frankfurt am Main 05.jpg',
    'File:Frankfurt Im Mainfeld 16.20130511.jpg',
  ],
  'images/people/hanover.jpg': [
    'File:2022-10-28 Bahnhofstraße Hannover, Leute vor einer musikalischen Darbietung.jpg',
    'File:2024-06-21 Fete de la Musique Hannover.jpg',
    'File:2021-02-08 Kroepcke (Hannover) 02.JPG',
  ],
  # Also refresh politics/education Schwerin politics away from Niklot if still palace-only
  'images/politics/schwerin.jpg': [
    'File:Schwerin, Staatskanzlei-9775.jpg',
    'File:Schwerin, Staatskanzlei-9381.jpg',
    'File:Schwerin-0286.jpg',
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

def main():
  attr_rows = []
  for rel, candidates in REPLACEMENTS.items():
    dest = ROOT / rel
    print('===', rel)
    ok = False
    for title in candidates:
      try:
        info = resolve_file(title)
        if not info or not info['url']:
          print(' missing', title)
          continue
        if 'svg' in (info['mime'] or '') or info['url'].lower().endswith('.svg'):
          continue
        # force overwrite
        if dest.exists():
          dest.unlink()
        download_to(dest, info['url'])
        attr_rows.append((rel, info['title'], info['license'], info['artist']))
        print(' OK', info['title'], dest.stat().st_size)
        ok = True
        time.sleep(0.4)
        break
      except Exception as e:
        print(' fail', title, e)
        time.sleep(0.2)
    if not ok:
      print(' MISS', rel)
  if attr_rows:
    block = ['\n## GG-12 quality fix photos (Dec 2026)\n\n',
             '| File | Source | License | Author |\n| --- | --- | --- | --- |\n']
    for rel, title, lic, artist in attr_rows:
      file_url = 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(title.replace(' ', '_'))
      block.append(f'| `{rel}` | [{title}]({file_url}) | {lic} | {artist} |\n')
    existing = ATTR.read_text(encoding='utf-8') if ATTR.exists() else '# Image attribution\n\n'
    ATTR.write_text(existing.rstrip() + '\n' + ''.join(block), encoding='utf-8')
    print('attribution rows', len(attr_rows))

if __name__ == '__main__':
  main()
