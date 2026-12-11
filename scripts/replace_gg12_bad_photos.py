#!/usr/bin/env python3
"""Replace mismatched GG-12 section photos with color, present-day Commons images."""
from __future__ import annotations
import hashlib, json, re, time, urllib.parse, urllib.request
from io import BytesIO
from pathlib import Path
from PIL import Image

ROOT = Path('/workspace/germany-guide')
IMG = ROOT / 'images'
ATTR = IMG / 'ATTRIBUTION.md'
UA = 'GermanyGuideBot/1.6 (educational offline Germany learning guide)'
API = 'https://commons.wikimedia.org/w/api.php'
MAX_W, JPEG_Q = 800, 82

REPLACEMENTS = {
  # Confirmed bad
  'images/housing/kiel.jpg': [
    'File:Kiel Wikingerufer Wohnanlage (2019).jpg',
    'File:Wohnanlage Holtenauer Straße Kiel.jpg',
    'File:Kiel Gaarden Wohnblocks.jpg',
    'File:Mettenhofer Hochhäuser Kiel.jpg',
    'File:Kiel Wohnanlage Steenbek-Projensdorf.jpg',
  ],
  'images/housing/magdeburg.jpg': [
    'File:Magdeburg Hasselbachplatz Wohnbebauung.jpg',
    'File:Magdeburg Wohngebiet Neustädter See.jpg',
    'File:Magdeburg asv2022-08 img27 Wohngebiet.jpg',
    'File:Wohngebäude am Universitätsplatz Magdeburg.jpg',
    'File:Magdeburg, Wohnbauten an der Ernst-Reuter-Allee.jpg',
    'File:Plattenbau Magdeburg Neustädter Feld.jpg',
    'File:Magdeburg Neustädter See Hochhäuser.jpg',
  ],
  'images/housing/dresden.jpg': [
    'File:Dresden Neustadt Wohnanlage.jpg',
    'File:Äußere Neustadt Dresden Wohnstraße.jpg',
    'File:Dresden Johannstadt Wohnbauten.jpg',
    'File:Wohnanlage Dresden-Prohlis.jpg',
    'File:Dresden Gorbitz Wohngebiet.jpg',
    'File:Dresden Südvorstadt Wohnbauten Alaunstraße.jpg',
  ],
  'images/housing/hamburg.jpg': [
    'File:Hamburg Ottensen Wohnstraße.jpg',
    'File:Hamburg Eimsbüttel Wohnbebauung.jpg',
    'File:HafenCity Hamburg Wohngebäude.jpg',
    'File:Wohnanlage Hamburg Winterhude.jpg',
    'File:Hamburg St. Pauli Wohnbauten.jpg',
    'File:Speicherstadt und HafenCity Hamburg Wohnen.jpg',
  ],
  'images/people/frankfurt.jpg': [
    'File:Frankfurt Zeil Fußgängerzone.jpg',
    'File:Zeil Frankfurt am Main crowded.jpg',
    'File:Frankfurt Hauptwache Menschen.jpg',
    'File:Frankfurt am Main Römerberg Menschen.jpg',
    'File:Frankfurt Konstablerwache.jpg',
  ],
  'images/people/bremen.jpg': [
    'File:Bremen Obernstraße Fußgängerzone.jpg',
    'File:Bremen Marktplatz Menschen.jpg',
    'File:Bremer Marktplatz 2019.jpg',
    'File:Bremen Sögestraße.jpg',
    'File:Bremen Domshof.jpg',
  ],
  'images/culture/potsdam.jpg': [
    'File:Potsdam Festival Musik.jpg',
    'File:Potsdamer Schlössernacht.jpg',
    'File:Holländisches Viertel Potsdam Straßenfest.jpg',
    'File:Filmpark Babelsberg Eingang.jpg',
    'File:Potsdam Brandenburger Straße Abend.jpg',
    'File:Potsdam Kulturhaus.jpg',
  ],
  'images/culture/hamburg.jpg': [
    'File:Elbphilharmonie Hamburg 2017.jpg',
    'File:Elbphilharmonie Hamburg fertiggestellt.jpg',
    'File:Hamburg Reeperbahn Nacht.jpg',
    'File:Hamburger Dom Volksfest.jpg',
    'File:Elbphilharmonie Plaza Hamburg.jpg',
  ],
  'images/education/leipzig.jpg': [
    'File:Universität Leipzig Augustusplatz.jpg',
    'File:Universität Leipzig Campus.jpg',
    'File:Neues Augusteum Leipzig.jpg',
    'File:Universität Leipzig Hörsaalgebäude.jpg',
    'File:HTWK Leipzig.jpg',
  ],
}

# Extra search queries if candidates fail
SEARCH = {
  'images/housing/kiel.jpg': 'Kiel Wohnanlage OR Wohnhaus OR Wohngebiet',
  'images/housing/magdeburg.jpg': 'Magdeburg Wohngebäude OR Wohnanlage OR Plattenbau',
  'images/housing/dresden.jpg': 'Dresden Wohnanlage OR Wohnhäuser OR Wohngebiet -Fotothek',
  'images/housing/hamburg.jpg': 'Hamburg Wohnanlage OR Wohnhäuser Ottensen OR Eimsbüttel',
  'images/people/frankfurt.jpg': 'Frankfurt Zeil Fußgänger OR Menschen OR crowded',
  'images/people/bremen.jpg': 'Bremen Fußgängerzone OR Marktplatz Menschen OR Obernstraße',
  'images/culture/potsdam.jpg': 'Potsdam Festival OR Konzert OR Straßenfest OR Kultur',
  'images/culture/hamburg.jpg': 'Elbphilharmonie Hamburg -Bau -Baustelle -Kran OR Reeperbahn OR Hamburger Dom',
  'images/education/leipzig.jpg': 'Universität Leipzig Gebäude OR Campus OR Augusteum',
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
    'iiprop': 'url|extmetadata|size|mime|sha1', 'iiurlwidth': MAX_W,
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
      'sha1': ii.get('sha1') or '',
    }
  return None

def search_files(query, limit=12):
  data = api({
    'action': 'query', 'list': 'search', 'srsearch': query + ' filetype:bitmap',
    'srnamespace': 6, 'srlimit': limit,
  })
  return ['File:' + s['title'].removeprefix('File:') for s in data.get('query', {}).get('search', [])]

def download_to(path: Path, url: str):
  req = urllib.request.Request(url, headers={'User-Agent': UA})
  raw = urllib.request.urlopen(req, timeout=60).read()
  im = Image.open(BytesIO(raw))
  # reject grayscale-ish / tiny
  rgb = im.convert('RGB')
  sample = list(rgb.getdata())[:: max(1, len(list(rgb.getdata())) // 3000)][:3000]
  # reopen properly
  im = Image.open(BytesIO(raw)).convert('RGB')
  pixels = list(im.getdata())
  step = max(1, len(pixels) // 3000)
  sample = pixels[::step][:3000]
  diffs = sum(abs(r-g)+abs(g-b)+abs(r-b) for r,g,b in sample) / len(sample)
  if diffs < 12:
    raise ValueError(f'image looks grayscale (diff={diffs:.1f})')
  w, h = im.size
  if w > MAX_W:
    im = im.resize((MAX_W, int(h * MAX_W / w)), Image.LANCZOS)
  path.parent.mkdir(parents=True, exist_ok=True)
  im.save(path, 'JPEG', quality=JPEG_Q, optimize=True)
  return path.stat().st_size, hashlib.sha256(path.read_bytes()).hexdigest()

def existing_hashes():
  h = set()
  for p in IMG.rglob('*.jpg'):
    h.add(hashlib.sha256(p.read_bytes()).hexdigest())
  return h

def main():
  used = existing_hashes()
  attr_rows = []
  for rel, candidates in REPLACEMENTS.items():
    dest = ROOT / rel
    print('===', rel)
    titles = list(candidates)
    # append search results
    try:
      titles += search_files(SEARCH.get(rel, ''), 15)
    except Exception as e:
      print(' search fail', e)
    # dedupe titles
    seen = set(); ordered = []
    for t in titles:
      if t not in seen:
        seen.add(t); ordered.append(t)
    ok = False
    for title in ordered:
      try:
        info = resolve_file(title)
        if not info or not info['url']:
          print(' missing', title)
          continue
        if 'svg' in (info['mime'] or '') or info['url'].lower().endswith('.svg'):
          continue
        # skip obvious historical keywords
        low = title.lower()
        if any(x in low for x in ['fotothek', 'zeichnung', 'gemälde', 'painting', '189', '1900', '1910', '1920', '1930', '1940', '1950', '1960', 'baukran', 'baustelle']):
          print(' skip historical-ish', title)
          continue
        tmp = dest.with_suffix('.tmp.jpg')
        if tmp.exists(): tmp.unlink()
        size, sha = download_to(tmp, info['url'])
        if sha in used:
          print(' dup hash', title)
          tmp.unlink()
          continue
        if dest.exists(): dest.unlink()
        tmp.rename(dest)
        used.add(sha)
        attr_rows.append((rel, info['title'], info['license'], info['artist']))
        print(' OK', info['title'], size)
        ok = True
        time.sleep(0.35)
        break
      except Exception as e:
        print(' fail', title, e)
        time.sleep(0.15)
    if not ok:
      print(' MISS', rel)

  # rewrite attribution: drop stale rows for replaced files, append new
  if attr_rows:
    lines = ATTR.read_text(encoding='utf-8').splitlines(True) if ATTR.exists() else ['# Image attribution\n\n']
    replaced = {r for r,_,_,_ in attr_rows}
    kept = []
    i = 0
    while i < len(lines):
      line = lines[i]
      drop = False
      for rel in replaced:
        if f'`{rel}`' in line:
          drop = True
          break
      if not drop:
        kept.append(line)
      i += 1
    block = ['\n## GG-12 leftover photo fix (9 Dec 2026)\n\n',
             '| File | Source | License | Author |\n| --- | --- | --- | --- |\n']
    for rel, title, lic, artist in attr_rows:
      file_url = 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(title.replace(' ', '_'))
      artist = artist.replace('|', '\\|').replace('\n', ' ')
      block.append(f'| `{rel}` | [{title}]({file_url}) | {lic} | {artist} |\n')
    ATTR.write_text(''.join(kept).rstrip() + '\n' + ''.join(block), encoding='utf-8')
    print('attribution updated', len(attr_rows))

if __name__ == '__main__':
  main()
