#!/usr/bin/env python3
import json, time, urllib.parse, urllib.request, re
from pathlib import Path
ROOT = Path('/workspace/germany-guide')
FAMOUS = ROOT / 'images' / 'uk' / 'famous'
FOOD = ROOT / 'images' / 'uk' / 'food'
STREETS = ROOT / 'images' / 'uk' / 'streets'
FAMOUS.mkdir(parents=True, exist_ok=True)
API = 'https://commons.wikimedia.org/w/api.php'
ATTR = []

PORTRAITS = {
  'alan-turing': ['Alan Turing (1951).jpg', 'Alan Turing (1951) (crop).jpg'],
  'emmeline-pankhurst': ['Emmeline Pankhurst, seated (1913).jpg', 'Emmeline Pankhurst.jpg'],
  'l-s-lowry': ['L.S. Lowry.jpg', 'LS Lowry.jpg', 'Lowry.jpg'],
  'isaac-newton': ['GodfreyKneller-IsaacNewton-1689.jpg', 'Portrait of Sir Isaac Newton, 1689 (cropped).jpg', 'Isaac Newton by Godfrey Kneller.jpg'],
  'charles-darwin': ['Charles Darwin seated crop.jpg', 'Charles Darwin by Julia Margaret Cameron 2.jpg', 'Charles Darwin.jpg'],
  'ada-lovelace': ['Ada Lovelace portrait.jpg', 'Ada Byron daguerreotype by Antoine Claudet 1843 or 1850 - cropped.png', 'Ada Lovelace.jpg'],
  'mary-seacole': ['Mary Seacole by Albert Charles Challen, 1869 - cropped.png', 'Mary Seacole.jpg'],
  'virginia-woolf': ['Virginia Woolf 1927.jpg', 'Virginia Woolf.jpg'],
  'winston-churchill': ['Sir Winston Churchill - 19086236948.jpg', 'Winston Churchill 1941.jpg', 'Churchill portrait NYP 45063.jpg'],
  'john-lennon': ['JohnLennonpeace.jpg', 'John Lennon 1969 (cropped).jpg'],
  'william-gladstone': ['Gladstone.jpg', 'William Ewart Gladstone.jpg'],
  'h-h-asquith': ['H. H. Asquith.jpg', 'HH Asquith.jpg', 'Herbert Henry Asquith.jpg'],
  'barbara-hepworth': ['Barbara Hepworth (cropped).jpg', 'Barbara Hepworth.jpg'],
  'george-green': ['George Green mathematician.jpg'],
  'd-h-lawrence': ['D. H. Lawrence passport photograph.jpg', 'DH Lawrence.jpg', 'D. H. Lawrence.jpg'],
  'matthew-boulton': ['Matthew Boulton by Carl Frederik von Breda.jpg', 'Matthew Boulton.jpg'],
  'joseph-priestley': ['Joseph Priestley by Ellen Sharples.png', 'Joseph Priestley.jpg'],
  'stephen-hawking': ['Stephen Hawking.StarChild.jpg', 'Hawking at Incubation Party (cropped).jpg'],
  'francis-crick': ['Francis Crick.png', 'Francis Crick 1955.jpg'],
  'martha-gunn': ['Martha Gunn.jpg', 'Martha Gunn Brighton dipper.jpg'],
  'sir-anthony-berry': [],
  'paul-dirac': ['Dirac 4.jpg', 'Paul Dirac, 1933.jpg', 'Paul Dirac.jpg'],
  'cary-grant': ['Cary Grant.jpg', 'Cary Grant 1947.jpg'],
  'walter-scott': ['Sir Henry Raeburn - Portrait of Sir Walter Scott.jpg', 'Walter Scott.jpg'],
  'james-clerk-maxwell': ['James Clerk Maxwell.png', 'James Clerk Maxwell.jpg'],
  'alexander-graham-bell': ['Alexander Graham Bell.jpg', 'Alexander-graham-bell-1876.jpg'],
  'james-watt': ['James Watt by Carl Frederik von Breda.jpg', 'James Watt.jpg'],
  'charles-rennie-mackintosh': ['Charles Rennie Mackintosh.jpg', 'CRM Mackintosh.jpg'],
  'aneurin-bevan': ['Aneurin Bevan.jpg', 'Nye Bevan.jpg'],
  'roald-dahl': ['Roald Dahl (1982).jpg', 'Roald Dahl.jpg'],
  'c-s-lewis': ['CS Lewis pipe.jpg', 'C.S. Lewis.jpg', 'CS Lewis.jpg'],
  'van-morrison': [],
  'george-stephenson': ['George Stephenson.png', 'George Stephenson portrait.jpg', 'George Stephenson.jpg'],
  'cardinal-basil-hume': ['Basil Hume.jpg', 'Cardinal Basil Hume.jpg'],
}

FOODS = {
  'stottie-cake': ['Stottie cake.jpg', 'Stottie.jpg'],
  'pan-haggerty': ['Pan haggerty.jpg', 'Panackelty.jpg'],
  'singing-hinnies': ['Singing hinnies.jpg', 'Singin hinnies.jpg'],
  'parkin': ['Parkin cake.jpg', 'Parkin.jpg', 'Yorkshire parkin.jpg'],
  'wensleydale-cheese': ['Wensleydale cheese.jpg', 'Wensleydale.jpg'],
  'melton-mowbray-pork-pie': ['Melton Mowbray pork pie.jpg', 'Pork pie.jpg'],
  'stilton-cheese': ['Blue Stilton.jpg', 'Stilton cheese.jpg', 'Stilton.jpg'],
  'bakewell-pudding': ['Bakewell pudding.jpg', 'Bakewell Pudding.jpg'],
  'pork-scratchings': ['Pork scratchings.jpg', 'Pork rinds.jpg'],
  'faggots-and-peas': ['Faggots and peas.jpg', 'Faggots (food).jpg'],
  'cromer-crab': ['Cromer crab.jpg', 'Brown crab.jpg'],
  'colchester-oysters': ['Colchester oysters.jpg', 'Oysters.jpg'],
  'saffron-cake': ['Saffron cake.jpg', 'Saffron bun.jpg'],
  'whitstable-oysters': ['Whitstable oysters.jpg', 'Oysters on ice.jpg'],
  'gypsy-tart': ['Gypsy tart.jpg'],
  'sussex-pond-pudding': ['Sussex pond pudding.jpg'],
  'yellowman': ['Yellowman candy.jpg', 'Honeycomb toffee.jpg'],
}

STREET_FIX = {
  'london': ['Regent Street, London - geograph.org.uk - 1105837.jpg', 'Oxford Street London.jpg', 'The Strand, London - geograph.org.uk - 1569275.jpg', 'Fleet Street, London - geograph.org.uk - 254.jpg'],
  'birmingham': ['New Street, Birmingham looking west - geograph.org.uk - 2966714.jpg', 'Corporation Street Birmingham.jpg', 'Victoria Square Birmingham street.jpg'],
  'cardiff': ['St Mary Street Cardiff geograph.jpg', 'Queen Street Cardiff pedestrians.jpg', 'Castle Street Cardiff.jpg'],
}

def api(params):
    params = dict(params); params['format'] = 'json'
    req = urllib.request.Request(API + '?' + urllib.parse.urlencode(params), headers={'User-Agent': 'GermanyGuideBot/1.0 (educational)'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())

def search(q, limit=8):
    data = api({'action':'query','list':'search','srsearch':q,'srnamespace':6,'srlimit':limit})
    return [x['title'].replace('File:','') for x in data.get('query',{}).get('search',[])]

def download(title, dest):
    data = api({'action':'query','titles':'File:'+title,'prop':'imageinfo','iiprop':'url|extmetadata|mime|size','iiurlwidth':1200})
    for pid, page in data.get('query',{}).get('pages',{}).items():
        if str(pid) == '-1' or 'imageinfo' not in page:
            return False, 'missing'
        info = page['imageinfo'][0]
        mime = (info.get('mime') or '')
        if 'image/' not in mime:
            return False, 'not-image'
        url = info.get('thumburl') or info.get('url')
        meta = info.get('extmetadata', {})
        license_ = (meta.get('LicenseShortName') or {}).get('value','')
        # skip clearly non-free markers if present
        if 'Fair use' in license_ or 'non-free' in license_.lower():
            return False, 'nonfree:'+license_
        artist = re.sub('<[^<]+?>', '', (meta.get('Artist') or {}).get('value',''))
        req = urllib.request.Request(url, headers={'User-Agent': 'GermanyGuideBot/1.0 (educational)'})
        with urllib.request.urlopen(req, timeout=90) as r:
            dest.write_bytes(r.read())
        ATTR.append({'file': str(dest.relative_to(ROOT)), 'commons': title, 'license': license_, 'artist': artist[:200]})
        return True, license_
    return False, 'empty'

def try_list(dest, titles, searches=None):
    if dest.exists() and dest.stat().st_size > 3000:
        return True, 'exists'
    for t in titles:
        try:
            ok, msg = download(t, dest)
            print(('OK' if ok else 'FAIL'), dest.name, t, msg)
            if ok: return True, msg
        except Exception as e:
            print('ERR', dest.name, t, e)
        time.sleep(0.25)
    for q in (searches or []):
        for t in search(q):
            low = t.lower()
            if any(b in low for b in ['statue', 'stamp', 'grave', 'tomb', 'memorial plaque', 'envelope', 'book cover', 'sculpture of']):
                continue
            try:
                ok, msg = download(t, dest)
                print(('OK' if ok else 'FAIL'), 'search', dest.name, t, msg)
                if ok: return True, msg
            except Exception as e:
                print('ERR', e)
            time.sleep(0.2)
    return False, 'none'

print('=== PORTRAITS ===')
portrait_ok = {}; portrait_fail = []
for slug, titles in PORTRAITS.items():
    dest = FAMOUS / (slug + '.jpg')
    if not titles:
        portrait_fail.append(slug); print('SKIP no candidates', slug); continue
    qname = slug.replace('-', ' ')
    ok, msg = try_list(dest, titles, searches=[qname + ' portrait', qname + ' photograph'])
    if ok: portrait_ok[slug] = str(dest.relative_to(ROOT))
    else:
        portrait_fail.append(slug)
        dest.unlink(missing_ok=True)

print('=== FOOD ===')
food_ok = {}; food_fail = []
for slug, titles in FOODS.items():
    dest = FOOD / (slug + '.jpg')
    ok, msg = try_list(dest, titles, searches=[slug.replace('-', ' '), slug.replace('-', ' ') + ' food'])
    if ok: food_ok[slug] = str(dest.relative_to(ROOT))
    else:
        food_fail.append(slug)
        dest.unlink(missing_ok=True)

print('=== STREETS ===')
for city, titles in STREET_FIX.items():
    dest = STREETS / (city + '.jpg')
    # force replace
    bak = STREETS / (city + '.prev.jpg')
    if dest.exists(): dest.replace(bak)
    ok, msg = try_list(dest, titles, searches=[city + ' street geograph', city + ' high street geograph', city + ' city centre street'])
    if not ok and bak.exists():
        bak.replace(dest); print('restore', city)
    elif bak.exists():
        bak.unlink()
    print('street', city, ok, msg)

Path('/workspace/uk-build/media_report.json').write_text(json.dumps({
  'portraits_ok': portrait_ok, 'portraits_fail': portrait_fail,
  'food_ok': food_ok, 'food_fail': food_fail, 'attr': ATTR
}, ensure_ascii=False, indent=2))
print('portraits', len(portrait_ok), 'fail', portrait_fail)
print('food', len(food_ok), 'fail', food_fail)
