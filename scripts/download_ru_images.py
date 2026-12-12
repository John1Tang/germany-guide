#!/usr/bin/env python3
"""Download selected Russia images from Wikimedia Commons and patch JS packs + ATTRIBUTION."""
import json, re, time, urllib.parse, urllib.request
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed

ROOT = Path('/workspace/germany-guide')
IMG = ROOT / 'images' / 'ru'
ATTR = ROOT / 'images' / 'ATTRIBUTION.md'
UA = 'GermanyGuideBot/1.0 (offline learning site; contact: local)'

# path relative -> commons search queries (first good hit wins)
QUEUE = [
  # streets
  ('images/ru/streets/moscow.jpg', ['Tverskaya Street Moscow', 'Moscow Tverskaya']),
  ('images/ru/streets/saint-petersburg.jpg', ['Nevsky Prospect Saint Petersburg', 'Nevsky Avenue']),
  ('images/ru/streets/novosibirsk.jpg', ['Krasny Prospekt Novosibirsk', 'Novosibirsk street']),
  ('images/ru/streets/yekaterinburg.jpg', ['Lenina Avenue Yekaterinburg', 'Yekaterinburg street']),
  ('images/ru/streets/kazan.jpg', ['Bauman Street Kazan', 'Kazan Bauman']),
  ('images/ru/streets/vladivostok.jpg', ['Svetlanskaya Street Vladivostok', 'Vladivostok street']),
  ('images/ru/streets/kaliningrad.jpg', ['Kaliningrad Fish Village', 'Kaliningrad street']),
  ('images/ru/streets/nizhny-novgorod.jpg', ['Nizhny Novgorod street Bolshaya Pokrovskaya', 'Nizhny Novgorod street']),
  ('images/ru/streets/krasnodar.jpg', ['Krasnaya Street Krasnodar', 'Krasnodar street']),
  ('images/ru/streets/irkutsk.jpg', ['Irkutsk street', 'Irkutsk Karl Marx street']),
  ('images/ru/streets/volgograd.jpg', ['Volgograd street', 'Volgograd Alley of Heroes']),
  ('images/ru/streets/rostov-on-don.jpg', ['Rostov-on-Don street', 'Rostov-on-Don Pushkinskaya']),
  ('images/ru/streets/samara.jpg', ['Samara street', 'Samara Leningradskaya']),
  ('images/ru/streets/ufa.jpg', ['Ufa street', 'Ufa Lenina']),
  ('images/ru/streets/perm.jpg', ['Perm street', 'Perm Komsomolsky']),
  ('images/ru/streets/yakutsk.jpg', ['Yakutsk street', 'Yakutsk Lenin avenue']),
  ('images/ru/streets/murmansk.jpg', ['Murmansk street', 'Murmansk Lenin']),
  ('images/ru/streets/anadyr.jpg', ['Anadyr Chukotka', 'Anadyr town']),
  ('images/ru/streets/tula.jpg', ['Tula Russia street', 'Tula Lenina']),
  ('images/ru/streets/yaroslavl.jpg', ['Yaroslavl street', 'Yaroslavl Sovietskaya']),
  # sights
  ('images/ru/sights/kremlin-moscow.jpg', ['Moscow Kremlin towers', 'Moscow Kremlin Wall']),
  ('images/ru/sights/red-square.jpg', ['Red Square Moscow daytime', 'Red Square Saint Basil']),
  ('images/ru/sights/tretyakov.jpg', ['Tretyakov Gallery building', 'State Tretyakov Gallery']),
  ('images/ru/sights/hermitage.jpg', ['Winter Palace Hermitage', 'Hermitage Museum facade']),
  ('images/ru/sights/peter-paul-fortress.jpg', ['Peter and Paul Fortress', 'Petropavlovskaya krepost']),
  ('images/ru/sights/st-isaac.jpg', ['Saint Isaac Cathedral Saint Petersburg', 'Isaakievskiy sobor']),
  ('images/ru/sights/kazan-kremlin.jpg', ['Kazan Kremlin Kul Sharif', 'Kazan Kremlin']),
  ('images/ru/sights/novosibirsk-opera.jpg', ['Novosibirsk Opera Ballet Theatre', 'Novosibirsk opera house']),
  ('images/ru/sights/church-on-the-blood.jpg', ['Church on the Blood Yekaterinburg', 'Yekaterinburg Church on Blood']),
  ('images/ru/sights/russky-bridge.jpg', ['Russky Bridge Vladivostok', 'Russky Bridge']),
  ('images/ru/sights/kaliningrad-cathedral.jpg', ['Königsberg Cathedral', 'Kaliningrad Cathedral']),
  # food
  ('images/ru/food/bliny.jpg', ['Bliny pancakes', 'Blinis with caviar']),
  ('images/ru/food/borscht.jpg', ['Borscht bowl', 'Borshch sour cream']),
  ('images/ru/food/pelmeni.jpg', ['Pelmeni dish', 'Pelmeni with sour cream']),
  ('images/ru/food/shashlik.jpg', ['Shashlik grill', 'Shashlyk skewers']),
  ('images/ru/food/echpochmak.jpg', ['Echpochmak', 'Ochpochmak Tatar']),
  ('images/ru/food/chak-chak.jpg', ['Chak-chak', 'Çäkçäk']),
  ('images/ru/food/stroganina.jpg', ['Stroganina', 'Stroganina fish']),
  ('images/ru/food/pirozhki.jpg', ['Pirozhki', 'Piroshki baked']),
  # famous
  ('images/ru/famous/dmitri-mendeleev.jpg', ['Dmitri Mendeleev portrait', 'Mendeleev photograph']),
  ('images/ru/famous/andrei-sakharov.jpg', ['Andrei Sakharov portrait', 'Sakharov photograph']),
  ('images/ru/famous/sofya-kovalevskaya.jpg', ['Sofya Kovalevskaya portrait', 'Sofia Kovalevskaya']),
  ('images/ru/famous/leo-tolstoy.jpg', ['Leo Tolstoy portrait photograph', 'Tolstoy 1908']),
  ('images/ru/famous/alexander-pushkin.jpg', ['Alexander Pushkin portrait', 'Pushkin Orest Kiprensky']),
  ('images/ru/famous/wassily-kandinsky.jpg', ['Wassily Kandinsky photograph', 'Kandinsky portrait photo']),
  ('images/ru/famous/catherine-the-great.jpg', ['Catherine II of Russia portrait', 'Catherine the Great painting']),
  ('images/ru/famous/yuri-gagarin.jpg', ['Yuri Gagarin portrait', 'Gagarin photograph']),
  ('images/ru/famous/peter-the-great.jpg', ['Peter the Great portrait', 'Peter I of Russia painting']),
  ('images/ru/famous/fyodor-dostoevsky.jpg', ['Fyodor Dostoevsky portrait', 'Dostoevsky photograph']),
  ('images/ru/famous/ivan-pavlov.jpg', ['Ivan Pavlov portrait', 'Pavlov photograph']),
  ('images/ru/famous/anna-akhmatova.jpg', ['Anna Akhmatova portrait', 'Akhmatova photograph']),
  ('images/ru/famous/dmitri-shostakovich.jpg', ['Dmitri Shostakovich portrait', 'Shostakovich photograph']),
  ('images/ru/famous/mikhail-lomonosov.jpg', ['Mikhail Lomonosov portrait', 'Lomonosov painting']),
  ('images/ru/famous/immanuel-kant.jpg', ['Immanuel Kant portrait', 'Kant painting']),
  ('images/ru/famous/maxim-gorky.jpg', ['Maxim Gorky portrait', 'Gorky photograph']),
  ('images/ru/famous/boris-yeltsin.jpg', ['Boris Yeltsin portrait', 'Yeltsin photograph']),
  ('images/ru/famous/nikolai-lobachevsky.jpg', ['Nikolai Lobachevsky portrait', 'Lobachevsky']),
  ('images/ru/famous/gabdulla-tukay.jpg', ['Gabdulla Tukay portrait', 'Tukay']),
  ('images/ru/famous/pavel-bazhov.jpg', ['Pavel Bazhov portrait', 'Bazhov']),
  # city-life generic photos for major cities
  ('images/ru/culture/moscow.jpg', ['Moscow cityscape', 'Moscow skyline day']),
  ('images/ru/politics/moscow.jpg', ['Moscow City Duma', 'Russian government building Moscow']),
  ('images/ru/people/moscow.jpg', ['Moscow pedestrians', 'Moscow crowd street']),
  ('images/ru/housing/moscow.jpg', ['Moscow apartment buildings', 'Moscow residential']),
  ('images/ru/education/moscow.jpg', ['Moscow State University', 'MGU main building']),
  ('images/ru/culture/saint-petersburg.jpg', ['Saint Petersburg canals', 'Saint Petersburg cityscape']),
  ('images/ru/politics/saint-petersburg.jpg', ['Saint Petersburg Legislative Assembly', 'Mariinsky Palace Saint Petersburg']),
  ('images/ru/people/saint-petersburg.jpg', ['Nevsky Prospect people', 'Saint Petersburg pedestrians']),
  ('images/ru/housing/saint-petersburg.jpg', ['Saint Petersburg apartments', 'Petersburg residential']),
  ('images/ru/education/saint-petersburg.jpg', ['Saint Petersburg State University', 'Twelve Collegia']),
]

def api(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=40) as r:
        return json.loads(r.read().decode('utf-8'))

def search(query, limit=8):
    url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({
        'action': 'query', 'list': 'search', 'srnamespace': 6, 'srlimit': limit,
        'srsearch': query, 'format': 'json'
    })
    data = api(url)
    return [x['title'] for x in data.get('query', {}).get('search', [])]

def info(title):
    url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({
        'action': 'query', 'titles': title, 'prop': 'imageinfo',
        'iiprop': 'url|extmetadata|size|mime', 'iiurlwidth': 1280, 'format': 'json'
    })
    data = api(url)
    pages = data.get('query', {}).get('pages', {})
    for page in pages.values():
        ii = (page.get('imageinfo') or [None])[0]
        if not ii: continue
        meta = ii.get('extmetadata') or {}
        def g(k):
            return (meta.get(k) or {}).get('value') or ''
        return {
            'title': title,
            'url': ii.get('thumburl') or ii.get('url'),
            'mime': ii.get('mime'),
            'license': re.sub('<[^>]+>', '', g('LicenseShortName')) or re.sub('<[^>]+>', '', g('License')),
            'artist': re.sub('<[^>]+>', '', g('Artist'))[:120],
            'page': 'https://commons.wikimedia.org/wiki/' + title.replace(' ', '_'),
        }
    return None

SKIP = ('statue', 'bust', 'stamp', 'memorial', 'grave', 'tomb', 'book cover', 'cover of', 'sculpture of')

def pick(queries, kind):
    for q in queries:
        try:
            titles = search(q)
        except Exception as e:
            print('search fail', q, e)
            continue
        for title in titles:
            low = title.lower()
            if kind == 'famous' and any(s in low for s in SKIP):
                continue
            if not low.endswith(('.jpg', '.jpeg', '.png', '.tif', '.tiff', '.webp')):
                # search titles are File:Name
                if not any(ext in low for ext in ['.jpg', '.jpeg', '.png', '.webp']):
                    continue
            try:
                meta = info(title)
            except Exception:
                continue
            if not meta or not meta.get('url'):
                continue
            mime = (meta.get('mime') or '')
            if 'image/' not in mime:
                continue
            return meta
        time.sleep(0.15)
    return None

def download(item):
    path, queries = item
    out = ROOT / path
    out.parent.mkdir(parents=True, exist_ok=True)
    if out.exists() and out.stat().st_size > 2000:
        return {'path': path, 'status': 'exists', 'meta': None}
    kind = 'famous' if '/famous/' in path else 'other'
    meta = pick(queries, kind)
    if not meta:
        return {'path': path, 'status': 'miss', 'meta': None}
    req = urllib.request.Request(meta['url'], headers={'User-Agent': UA})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            data = r.read()
        # save as jpg/png based on mime
        out.write_bytes(data)
        return {'path': path, 'status': 'ok', 'meta': meta}
    except Exception as e:
        return {'path': path, 'status': 'fail:'+str(e), 'meta': meta}

results = []
with ThreadPoolExecutor(max_workers=4) as ex:
    futs = [ex.submit(download, q) for q in QUEUE]
    for i, fut in enumerate(as_completed(futs), 1):
        r = fut.result()
        results.append(r)
        print(f"{i}/{len(QUEUE)} {r['status']} {r['path']}")

# attribution rows
rows = []
for r in results:
    if r['status'] in ('ok', 'exists') and r.get('meta'):
        m = r['meta']
        rows.append((r['path'], m['page'].split('/wiki/')[-1].replace('_',' '), m.get('license',''), m.get('artist',''), m['page']))
    elif r['status'] == 'exists':
        # keep without new attribution if unknown
        pass

attr = ATTR.read_text() if ATTR.exists() else '# Image attribution\n\n'
# append RU section if needed
if '## Russia' not in attr:
    attr += '\n## Russia (`images/ru/`)\n\n| File | Source | License | Author |\n| --- | --- | --- | --- |\n'
for path, fname, lic, artist, page in rows:
    line = f"| `{path}` | [File:{fname}]({page}) | {lic} | {artist} |\n"
    if path not in attr:
        attr += line
ATTR.write_text(attr)

# Patch JS packs: set img paths where files exist
from pathlib import Path as P
import json as J

def load_js(path, assign):
    text = P(path).read_text()
    obj = J.loads(text.split('=',1)[1].rsplit(';',1)[0])
    return obj

def write_js(path, var, obj):
    P(path).write_text(f'window.{var} = ' + J.dumps(obj, ensure_ascii=False, indent=2) + ';\n')

data = load_js(ROOT/'js'/'ru-data.js', 'GG_RU_DATA')
life = load_js(ROOT/'js'/'ru-city-life.js', 'GG_RU_CITY_LIFE')
fam = load_js(ROOT/'js'/'ru-famous-people.js', 'GG_RU_FAMOUS_PEOPLE')

def exists(rel):
    return (ROOT/rel).exists() and (ROOT/rel).stat().st_size > 1500

# street views
for cid, city in data['cities'].items():
    rel = f'images/ru/streets/{cid}.jpg'
    if exists(rel):
        city['streetView']['img'] = rel

# map some sights/foods for major cities
SIGHT_MAP = {
  'moscow': [('Kreml','images/ru/sights/kremlin-moscow.jpg'),('Roter Platz','images/ru/sights/red-square.jpg'),('Tretjakow-Galerie','images/ru/sights/tretyakov.jpg')],
  'saint-petersburg': [('Eremitage','images/ru/sights/hermitage.jpg'),('Peter-und-Paul-Festung','images/ru/sights/peter-paul-fortress.jpg'),('Isaakskathedrale','images/ru/sights/st-isaac.jpg')],
  'kazan': [('Kasaner Kreml','images/ru/sights/kazan-kremlin.jpg')],
  'novosibirsk': [('Opernhaus Nowosibirsk','images/ru/sights/novosibirsk-opera.jpg')],
  'yekaterinburg': [('Kirche auf dem Blut','images/ru/sights/church-on-the-blood.jpg')],
  'vladivostok': [('Russki-Brücke','images/ru/sights/russky-bridge.jpg')],
  'kaliningrad': [('Königsberger Dom / Dominsel','images/ru/sights/kaliningrad-cathedral.jpg')],
}
FOOD_MAP = {
  'Bliny':'images/ru/food/bliny.jpg',
  'Borschtsch':'images/ru/food/borscht.jpg',
  'Pelmeni':'images/ru/food/pelmeni.jpg',
  'Pelmeni sibirisch':'images/ru/food/pelmeni.jpg',
  'Ural-Pelmeni':'images/ru/food/pelmeni.jpg',
  'Schaschlik':'images/ru/food/shashlik.jpg',
  'Echpochmak':'images/ru/food/echpochmak.jpg',
  'Tschak-Tschak':'images/ru/food/chak-chak.jpg',
  'Stroganina':'images/ru/food/stroganina.jpg',
  'Pirozhki':'images/ru/food/pirozhki.jpg',
}

for cid, pairs in SIGHT_MAP.items():
    if cid not in data['cities']: continue
    for sight in data['cities'][cid]['sights']:
        for name, rel in pairs:
            if sight['name']==name and exists(rel):
                sight['img']=rel
    # also states
    rid=data['cities'][cid]['state']
    for sight in data['states'][rid]['sights']:
        for name, rel in pairs:
            if sight['name']==name and exists(rel):
                sight['img']=rel

for place in list(data['cities'].values())+list(data['states'].values()):
    for food in place.get('food',[]):
        rel=FOOD_MAP.get(food['name'])
        if rel and exists(rel):
            food['img']=rel

# famous portraits
NAME_IMG={
 'Dmitri Mendeleev':'images/ru/famous/dmitri-mendeleev.jpg',
 'Andrei Sakharov':'images/ru/famous/andrei-sakharov.jpg',
 'Sofya Kovalevskaya':'images/ru/famous/sofya-kovalevskaya.jpg',
 'Leo Tolstoy':'images/ru/famous/leo-tolstoy.jpg',
 'Alexander Pushkin':'images/ru/famous/alexander-pushkin.jpg',
 'Wassily Kandinsky':'images/ru/famous/wassily-kandinsky.jpg',
 'Catherine the Great':'images/ru/famous/catherine-the-great.jpg',
 'Yuri Gagarin':'images/ru/famous/yuri-gagarin.jpg',
 'Peter the Great':'images/ru/famous/peter-the-great.jpg',
 'Fyodor Dostoevsky':'images/ru/famous/fyodor-dostoevsky.jpg',
 'Ivan Pavlov':'images/ru/famous/ivan-pavlov.jpg',
 'Anna Akhmatova':'images/ru/famous/anna-akhmatova.jpg',
 'Dmitri Shostakovich':'images/ru/famous/dmitri-shostakovich.jpg',
 'Mikhail Lomonosov':'images/ru/famous/mikhail-lomonosov.jpg',
 'Immanuel Kant':'images/ru/famous/immanuel-kant.jpg',
 'Maxim Gorky':'images/ru/famous/maxim-gorky.jpg',
 'Boris Yeltsin':'images/ru/famous/boris-yeltsin.jpg',
 'Nikolai Lobachevsky':'images/ru/famous/nikolai-lobachevsky.jpg',
 'Gabdulla Tukay':'images/ru/famous/gabdulla-tukay.jpg',
 'Pavel Bazhov':'images/ru/famous/pavel-bazhov.jpg',
}
for cid, block in fam.items():
    for span in block['spans']:
        for person in span['people']:
            rel=NAME_IMG.get(person['name'])
            if rel and exists(rel):
                person['img']=rel

# city life imgs for moscow / spb
for cid in ('moscow','saint-petersburg'):
    if cid not in life: continue
    for sec in ('culture','politics','people','housing','education'):
        rel=f'images/ru/{sec}/{cid}.jpg'
        if exists(rel):
            life[cid][sec]['img']=rel

write_js(ROOT/'js'/'ru-data.js','GG_RU_DATA', data)
write_js(ROOT/'js'/'ru-city-life.js','GG_RU_CITY_LIFE', life)
write_js(ROOT/'js'/'ru-famous-people.js','GG_RU_FAMOUS_PEOPLE', fam)

ok=sum(1 for r in results if r['status'] in ('ok','exists'))
miss=sum(1 for r in results if r['status']=='miss')
print('download ok/exists', ok, 'miss', miss, 'fail', len(results)-ok-miss)
J.dump(results, open(ROOT/'build-notes'/'russia'/'img_download_report.json','w'), indent=2)
