import json, time, urllib.parse, urllib.request, re
from pathlib import Path
ROOT = Path('/workspace/germany-guide')
API = 'https://commons.wikimedia.org/w/api.php'
def api(params):
    params = dict(params); params['format'] = 'json'
    req = urllib.request.Request(API + '?' + urllib.parse.urlencode(params), headers={'User-Agent': 'GermanyGuideBot/1.0'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())
def download(title, dest):
    data = api({'action':'query','titles':'File:' + title, 'prop':'imageinfo','iiprop':'url|extmetadata','iiurlwidth':1600})
    for pid, page in data.get('query', {}).get('pages', {}).items():
        if str(pid) == '-1' or 'imageinfo' not in page:
            return None
        info = page['imageinfo'][0]
        url = info.get('thumburl') or info.get('url')
        meta = info.get('extmetadata', {})
        req = urllib.request.Request(url, headers={'User-Agent': 'GermanyGuideBot/1.0'})
        with urllib.request.urlopen(req, timeout=90) as r:
            dest.write_bytes(r.read())
        return {
            'file': str(dest.relative_to(ROOT)),
            'commons': title,
            'license': (meta.get('LicenseShortName') or {}).get('value', ''),
            'artist': re.sub('<[^<]+?>', '', (meta.get('Artist') or {}).get('value', '')),
        }
    return None
needed = {
  'images/uk/sights/british-museum.jpg': ['British Museum Great Court.jpg', 'British Museum.jpg', 'The British Museum.jpg'],
  'images/uk/sights/westminster-abbey.jpg': ['Westminster Abbey.jpg', 'Westminster Abbey - West Door.jpg', 'Westminster.Abbey.West.Facade.jpg'],
  'images/uk/food/cheddar-cheese.jpg': ['Cheddar Gorge cheese.jpg', 'Farmhouse Cheddar.jpg', 'Cheeses.jpg'],
}
for rel, titles in needed.items():
    dest = ROOT / rel
    dest.parent.mkdir(parents=True, exist_ok=True)
    got = None
    for t in titles:
        try:
            got = download(t, dest)
            print(rel, t, bool(got))
            if got: break
        except Exception as e:
            print(rel, t, e)
        time.sleep(0.25)
    if not got:
        q = Path(rel).stem.replace('-', ' ')
        data = api({'action':'query','list':'search','srsearch': q, 'srnamespace':6, 'srlimit':8})
        for x in data.get('query', {}).get('search', []):
            t = x['title'].replace('File:', '')
            try:
                got = download(t, dest)
                print('search', rel, t, bool(got))
                if got: break
            except Exception as e:
                print(e)
            time.sleep(0.2)
raw = (ROOT / 'js' / 'uk-data.js').read_text().split('=', 1)[1].strip()
if raw.endswith(';'): raw = raw[:-1]
D = json.loads(raw)
def slug(en):
    return re.sub(r'[^a-z0-9]+', '-', (en or '').lower()).strip('-')[:70]
for st in list(D['states'].values()) + list(D['cities'].values()):
    for it in st.get('sights', []) + st.get('food', []):
        s = slug(it.get('en'))
        for folder in ['sights', 'food']:
            p = ROOT / 'images' / 'uk' / folder / (s + '.jpg')
            if p.exists() and p.stat().st_size > 1000:
                it['img'] = 'images/uk/' + folder + '/' + s + '.jpg'
for cid, ct in D['cities'].items():
    p = ROOT / 'images' / 'uk' / 'streets' / (cid + '.jpg')
    if 'streetView' in ct:
        ct['streetView']['img'] = ('images/uk/streets/' + cid + '.jpg') if (p.exists() and p.stat().st_size > 1000) else None
(ROOT / 'js' / 'uk-data.js').write_text('window.GG_UK_DATA = ' + json.dumps(D, ensure_ascii=False, indent=2) + ';\n')
print('prefix', (ROOT / 'js' / 'uk-data.js').read_text()[:30])
print('bm', (ROOT / 'images/uk/sights/british-museum.jpg').exists(), (ROOT / 'images/uk/sights/british-museum.jpg').stat().st_size if (ROOT / 'images/uk/sights/british-museum.jpg').exists() else 0)
print('wa', (ROOT / 'images/uk/sights/westminster-abbey.jpg').exists())
print('ch', (ROOT / 'images/uk/food/cheddar-cheese.jpg').exists())
# ATTRIBUTION
attr_path = ROOT / 'images' / 'ATTRIBUTION.md'
text = attr_path.read_text() if attr_path.exists() else '# Image attribution\n'
if '## United Kingdom' not in text:
    rows = ['', '', '## United Kingdom (`images/uk/`)', '', 'Images from Wikimedia Commons unless noted. Downloaded for the offline learning site.', '', '| File | Notes |', '| --- | --- |']
    for p in sorted((ROOT / 'images' / 'uk').rglob('*')):
        if p.suffix.lower() not in {'.jpg', '.jpeg', '.png', '.gif'}: continue
        rows.append('| `' + str(p.relative_to(ROOT)) + '` | Wikimedia Commons (see file page / download logs in build-notes) |')
    attr_path.write_text(text.rstrip() + '\n' + '\n'.join(rows) + '\n')
    print('attr rows', len(rows))
else:
    print('attr exists')
