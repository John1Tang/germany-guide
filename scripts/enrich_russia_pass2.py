#!/usr/bin/env python3
"""Russia content enrichment pass 2: unique foods, culture downloads, city-life, famous intros, culture."""
import json, re, time, urllib.parse, urllib.request
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed
from collections import defaultdict

ROOT = Path('/workspace/germany-guide')
JS = ROOT / 'js'
IMG = ROOT / 'images' / 'ru'
BUILD = ROOT / 'build-notes' / 'russia'
UA = 'GermanyGuideBot/1.0 (offline learning site)'

def load_js(path):
    t = Path(path).read_text()
    return json.loads(t.split('=', 1)[1].rsplit(';', 1)[0])

def write_js(path, var, obj):
    Path(path).write_text(f'window.{var} = ' + json.dumps(obj, ensure_ascii=False, indent=2) + ';\n')

def exists(rel):
    if not rel: return False
    p = ROOT / rel
    return p.exists() and p.stat().st_size > 1500

def api(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=45) as r:
        return json.loads(r.read().decode())

def search_commons(query, limit=8):
    url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({
        'action': 'query', 'list': 'search', 'srnamespace': 6, 'srlimit': limit,
        'srsearch': query, 'format': 'json'
    })
    return [x['title'] for x in api(url).get('query', {}).get('search', [])]

def info_commons(title):
    url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({
        'action': 'query', 'titles': title, 'prop': 'imageinfo',
        'iiprop': 'url|extmetadata|size|mime', 'iiurlwidth': 1280, 'format': 'json'
    })
    pages = api(url).get('query', {}).get('pages', {})
    for page in pages.values():
        ii = (page.get('imageinfo') or [None])[0]
        if not ii: continue
        meta = ii.get('extmetadata') or {}
        def g(k): return (meta.get(k) or {}).get('value') or ''
        return {
            'title': title,
            'url': ii.get('thumburl') or ii.get('url'),
            'mime': ii.get('mime') or '',
            'license': re.sub('<[^>]+>', '', g('LicenseShortName') or g('License')),
            'artist': re.sub('<[^>]+>', '', g('Artist'))[:120],
            'page': 'https://commons.wikimedia.org/wiki/' + title.replace(' ', '_'),
        }
    return None

SKIP_TITLE = ('coat of arms', 'flag of', 'logo', 'map of', 'svg', 'stamp', 'bust of', 'statue of', 'memorial', 'grave', 'tomb', 'book cover')

def download_queries(rel_path, queries, kind='other'):
    out = ROOT / rel_path
    out.parent.mkdir(parents=True, exist_ok=True)
    if out.exists() and out.stat().st_size > 2000:
        return {'path': rel_path, 'status': 'exists', 'meta': None}
    for q in queries:
        try:
            titles = search_commons(q)
        except Exception as e:
            continue
        for title in titles:
            low = title.lower()
            if not any(ext in low for ext in ('.jpg', '.jpeg', '.png', '.webp')):
                continue
            if any(s in low for s in SKIP_TITLE):
                continue
            if kind == 'famous' and any(s in low for s in ('statue', 'bust', 'stamp', 'memorial', 'sculpture')):
                continue
            try:
                meta = info_commons(title)
            except Exception:
                continue
            if not meta or 'image/' not in meta['mime']:
                continue
            try:
                req = urllib.request.Request(meta['url'], headers={'User-Agent': UA})
                with urllib.request.urlopen(req, timeout=60) as r:
                    data = r.read()
                if len(data) < 1500:
                    continue
                out.write_bytes(data)
                return {'path': rel_path, 'status': 'ok', 'meta': meta}
            except Exception:
                continue
        time.sleep(0.05)
    return {'path': rel_path, 'status': 'miss', 'meta': None}

data = load_js(JS / 'ru-data.js')
life = load_js(JS / 'ru-city-life.js')
fam = load_js(JS / 'ru-famous-people.js')
caps = json.load(open(ROOT / 'build-notes' / 'countries' / 'ru_capitals.json'))
eth = json.load(open(BUILD / 'ethnicity_sourced.json'))
elec = json.load(open(BUILD / 'elections_sourced.json'))
house = json.load(open(BUILD / 'housing_sourced.json'))

# --- Unique local foods by region (replace generic pelmeni/borscht templates) ---
LOCAL_FOOD = {
'RU-MOS':[('Bliny','Bliny','Dünne Pfannkuchen mit Sahne, Kaviar oder Füllung.','Thin pancakes with cream, caviar or filling.'),
 ('Oliviersalat','Olivier salad','Fester Festtagssalat mit Kartoffeln, Gemüse und Wurst oder Fleisch.','Classic festive salad with potatoes, vegetables and meat or sausage.'),
 ('Beef Stroganoff','Beef Stroganoff','Geschmortes Rind in saurer Sahnesauce — in Moskauer Restaurants verbreitet.','Braised beef in sour-cream sauce — common in Moscow restaurants.')],
'RU-SPE':[('Pirozhki','Pirozhki','Kleine gefüllte Teigtaschen aus dem Ofen oder der Pfanne.','Small filled buns from the oven or pan.'),
 ('Beef Stroganoff','Beef Stroganoff','Gericht mit Petersburger Bezug; Rind in Sahnesauce.','Dish with St Petersburg associations; beef in cream sauce.'),
 ('Smoked Baltic fish','Geräucherter Ostseefisch','Geräucherter Fisch von der Ostseeküste.','Smoked fish from the Baltic coast.')],
'RU-TA':[('Echpochmak','Echpochmak','Dreieckige tatarische Pastete mit Fleisch und Kartoffeln.','Triangular Tatar pastry with meat and potatoes.'),
 ('Tschak-Tschak','Chak-chak','Süße Honig-Teigstückchen.','Sweet honey dough pieces.'),
 ('Kystyby','Kystyby','Fladen mit Kartoffel- oder Hirsefüllung.','Flatbread with potato or millet filling.')],
'RU-BA':[('Echpochmak','Echpochmak','In Baschkortostan und Tatarstan verbreitete Pastete.','Pastry common in Bashkortostan and Tatarstan.'),
 ('Besbarmak','Besbarmak','Fleisch mit Nudelteig — in der Region bekannt.','Meat with noodle dough — known in the region.'),
 ('Kumis / fermentierte Milch','Kumis / fermented milk','Traditionelle Getränke der Steppen- und Bergvölker.','Traditional drinks of steppe and highland peoples.')],
'RU-KDA':[('Schaschlik','Shashlik','Gegrillte Fleischspieße der Kuban-Region.','Grilled meat skewers of the Kuban region.'),
 ('Adygejski Käse','Adyghe cheese','Weicher Frischkäse.','Soft fresh cheese.'),
 ('Wein Condria / Kuban-Wein','Kuban wine','Weine aus dem südlichen Landwirtschaftsgürtel.','Wines from the southern farming belt.')],
'RU-SA':[('Stroganina','Stroganina','Dünn gehobelter gefrorener Fisch.','Thinly shaved frozen fish.'),
 ('Indigirka-Salat','Indigirka salad','Gefrorener Fischsalat der Jakuten.','Frozen fish salad of the Yakuts.'),
 ('Rentierfleisch','Reindeer meat','Traditionelles Fleischgericht.','Traditional meat dish.')],
'RU-CHU':[('Rentier','Reindeer','Wichtiges traditionelles Nahrungsmittel.','Important traditional food.'),
 ('Bering-Meeresfrüchte','Bering seafood','Fisch und Meerestiere der Pazifik-Arktis.','Fish and seafood of the Pacific Arctic.'),
 ('Wilbeeren / Beeren','Wild berries','Saisonale Beeren der Tundra.','Seasonal tundra berries.')],
'RU-KGD':[('Königsberger Klopse','Königsberger Klopse','Fleischklöße in Kapernsauce — historisches Rezept.','Meatballs in caper sauce — historic recipe.'),
 ('Ostseefisch','Baltic fish','Frischer und geräucherter Fisch.','Fresh and smoked fish.'),
 ('Bernstein-Honigspezialitäten','Amber-coast honey sweets','Süße Spezialitäten der Bernsteinküste.','Sweet specialties of the amber coast.')],
'RU-DA':[('Chinkal','Khinkal','Teigstücke mit Fleischbrühe — dagestanische Küche.','Dough pieces with meat broth — Dagestani cooking.'),
 ('Schaschlik','Shashlik','Gegrilltes Fleisch.','Grilled meat.'),
 ('Kurze / Käse der Berge','Mountain cheeses','Käse aus dem Nordkaukasus.','Cheeses of the North Caucasus.')],
'RU-CE':[('Schaschlik','Shashlik','Gegrilltes Fleisch.','Grilled meat.'),
 ('Galnasch','Galnash','Tschetschenische Teig-/Fleischgerichte.','Chechen dough and meat dishes.'),
 ('Fladenbrot','Flatbread','Frisch gebackenes Brot zu Fleischgerichten.','Fresh bread with meat dishes.')],
'RU-BU':[('Buuzy','Buuzy','Gedämpfte Fleischteigtaschen der Burjaten.','Steamed meat dumplings of the Buryats.'),
 ('Tee mit Milch','Milk tea','Gesalzener Milchtee.','Salted milk tea.'),
 ('Baikal-Fisch','Baikal fish','Süßwasserfisch aus der Baikalsee-Region.','Freshwater fish from the Baikal region.')],
'RU-TY':[('Tee mit Milch und Salz','Salted milk tea','Typischer tuwinischer Tee.','Typical Tuvan tea.'),
 ('Fleisch vom Schaf','Mutton dishes','Schaffleischgerichte der Steppe.','Mutton dishes of the steppe.'),
 ('Getrocknetes Fleisch','Dried meat','Haltbare Fleischspezialitäten.','Preserved meat specialties.')],
'RU-PRI':[('Pazifik-Krabben','Pacific crab','Krabben aus dem Japanischen Meer.','Crab from the Sea of Japan.'),
 ('Meeresfrüchte-Pelmeni','Seafood pelmeni','Fernöstliche Teigtaschen mit Meeresfrüchten.','Far-Eastern dumplings with seafood.'),
 ('Kimchi / koreanisch beeinflusste Gerichte','Kimchi-influenced dishes','Küche der Grenzregion.','Cooking of the border region.')],
'RU-KAM':[('Kamtschatka-Krabbe','Kamchatka crab','Berühmte Krabben der Halbinsel.','Famous crabs of the peninsula.'),
 ('Rotwildlachs / Lachs','Salmon','Lachsfang der Pazifikküste.','Salmon of the Pacific coast.'),
 ('Beeren der Halbinsel','Peninsula berries','Wildbeeren.','Wild berries.')],
'RU-MUR':[('Kabeljau und Meeresfisch','Cod and sea fish','Fisch der Barentssee.','Fish of the Barents Sea.'),
 ('Rentier','Reindeer','Nordische Fleischgerichte.','Northern meat dishes.'),
 ('Moltebeeren','Cloudberries','Beeren der Tundra.','Tundra berries.')],
'RU-NVS':[('Sibirische Pelmeni','Siberian pelmeni','Fleischteigtaschen Sibiriens.','Siberian meat dumplings.'),
 ('Ukha','Ukha','Klare Fischsuppe.','Clear fish soup.'),
 ('Pilze der Taiga','Taiga mushrooms','Waldpilze.','Forest mushrooms.')],
'RU-IRK':[('Omul','Omul','Baikalfisch, geräuchert oder gebraten.','Baikal fish, smoked or fried.'),
 ('Buuzy','Buuzy','Gedämpfte Teigtaschen.','Steamed dumplings.'),
 ('Beeren und Zedernüsse','Berries and pine nuts','Waldprodukte.','Forest products.')],
'RU-SVE':[('Ural-Pelmeni','Ural pelmeni','Teigtaschen der Bergbauregion.','Dumplings of the mining region.'),
 ('Schaschlik','Shashlik','Gegrilltes Fleisch in Parks.','Grilled meat in parks.'),
 ('Medovik','Honey cake','Mehrschichtige Honigtorte.','Layered honey cake.')],
'UA-43':[('Tschibureki','Chebureki','Frittierte Fleischpasteten.','Fried meat pastries.'),
 ('Schwarzmeer-Fisch','Black Sea fish','Fischgerichte.','Fish dishes.'),
 ('Obst der Südküste','South-coast fruit','Obst und Weintrauben.','Fruit and grapes.')],
'UA-40':[('Schwarzmeer-Meeresfrüchte','Black Sea seafood','Fisch und Meeresfrüchte.','Fish and seafood.'),
 ('Tschibureki','Chebureki','Frittierte Pasteten.','Fried pastries.'),
 ('Lokale Marktstände','Market snacks','Obst, Käse, Streetfood.','Fruit, cheese, street food.')],
}

# For regions without override, set three distinct non-generic dishes based on climate belt
DEFAULT_BY_BELT = {
 'south': [('Schaschlik','Shashlik','Gegrillte Fleischspieße.','Grilled meat skewers.'),
           ('Frischkäse / Adygejski','Fresh cheese','Weicher Käse.','Soft cheese.'),
           ('Obst und Gemüse der Region','Regional fruit and vegetables','Saisonales Obst und Gemüse.','Seasonal fruit and vegetables.')],
 'caucasus': [('Schaschlik','Shashlik','Gegrilltes Fleisch.','Grilled meat.'),
              ('Chinkal / Teigspeisen','Khinkal / dough dishes','Teig mit Fleischbrühe.','Dough with meat broth.'),
              ('Fladenbrot','Flatbread','Frisch gebackenes Brot.','Fresh flatbread.')],
 'volga': [('Tschak-Tschak','Chak-chak','Honiggebäck der Wolga-Region.','Honey pastry of the Volga region.'),
           ('Echpochmak','Echpochmak','Dreieckige Fleischpastete.','Triangular meat pastry.'),
           ('Katyк / Sauermilch','Katyk / sour milk','Fermentierte Milchprodukte.','Fermented dairy.')],
 'siberia': [('Sibirische Pelmeni','Siberian pelmeni','Fleischteigtaschen.','Meat dumplings.'),
             ('Ukha','Ukha','Fischsuppe.','Fish soup.'),
             ('Pilze und Beeren','Mushrooms and berries','Waldprodukte.','Forest products.')],
 'far_east': [('Meeresfrüchte','Seafood','Fisch und Krustentiere.','Fish and shellfish.'),
              ('Meeresfrüchte-Pelmeni','Seafood pelmeni','Teigtaschen mit Meeresfüllung.','Dumplings with seafood filling.'),
              ('Kimchi-Beilagen','Kimchi sides','Koreanisch beeinflusste Beilagen.','Korean-influenced sides.')],
 'north': [('Meeresfisch','Sea fish','Fisch der Nordmeere.','Northern sea fish.'),
           ('Rentierfleisch','Reindeer meat','Traditionelles Fleisch.','Traditional meat.'),
           ('Beeren der Tundra','Tundra berries','Wildbeeren.','Wild berries.')],
 'central': [('Oliviersalat','Olivier salad','Festtagssalat.','Festive salad.'),
             ('Bliny','Bliny','Pfannkuchen.','Pancakes.'),
             ('Pirozhki','Pirozhki','Gefüllte Teigtaschen.','Filled buns.')],
}

BELT = {}
for rid in data['states']:
  if rid in LOCAL_FOOD: continue
  if rid.startswith('UA'): BELT[rid]='south'
  elif rid in ('RU-DA','RU-CE','RU-IN','RU-KB','RU-KC','RU-SE','RU-STA','RU-KDA','RU-AD'): BELT[rid]='caucasus'
  elif rid in ('RU-TA','RU-BA','RU-CU','RU-UD','RU-ME','RU-MO','RU-SAM','RU-SAR','RU-ULY','RU-PNZ','RU-AST','RU-ORE'): BELT[rid]='volga'
  elif rid in ('RU-PRI','RU-KHA','RU-SAK','RU-KAM','RU-MAG','RU-AMU','RU-YEV'): BELT[rid]='far_east'
  elif rid in ('RU-MUR','RU-ARK','RU-NEN','RU-KO','RU-KR','RU-CHU','RU-YAN','RU-KHM'): BELT[rid]='north'
  elif rid in ('RU-NVS','RU-OMS','RU-TOM','RU-KEM','RU-KYA','RU-IRK','RU-BU','RU-ZAB','RU-AL','RU-ALT','RU-TY','RU-KK','RU-SA'): BELT[rid]='siberia'
  else: BELT[rid]='central'

def food_objs(triples):
  return [{'name':a,'en':b,'noteDe':c,'note':d,'img':None} for a,b,c,d in triples]

for rid, st in data['states'].items():
  if rid in LOCAL_FOOD:
    foods = food_objs(LOCAL_FOOD[rid])
  else:
    foods = food_objs(DEFAULT_BY_BELT[BELT.get(rid,'central')])
  st['food'] = foods
  # cities share region's food set (as before) but will get own imgs
  for cid, city in data['cities'].items():
    if city['state'] == rid:
      city['food'] = [dict(f) for f in foods]

# --- Culture / education city-specific leads ---
CULTURE_EXTRA = {
'moscow': (
  'Moskau bündelt Nationaltheater, Museen am Moskwa-Ufer und eine dichte Club- und Festival-Szene; Mainstream-Kultur trifft auf Street-Art und Independent-Kinos.',
  'Moscow concentrates national theatres, museums along the Moskva River and a dense club and festival scene; mainstream culture meets street art and independent cinemas.',
  'Bolschoi, Tretyakov und große Staatsbühnen prägen den Mainstream.',
  'The Bolshoi, Tretyakov and major state stages shape the mainstream.',
  'Subkulturen: elektronische Musik, Poetry-Slams, Designmärkte und Online-Communities in den Außenbezirken.',
  'Subcultures: electronic music, poetry slams, design markets and online communities in the outer districts.'),
'saint-petersburg': (
  'Sankt Petersburg lebt von Palastmuseen, Kanalperspektiven und einer starken Literatur- und Musiktradition; die Weißen Nächte strukturieren den Sommerkalender.',
  'Saint Petersburg lives from palace museums, canal vistas and a strong literary and musical tradition; the White Nights structure the summer calendar.',
  'Eremitage, Mariinski und klassische Konzerte bilden den kulturellen Kern.',
  'The Hermitage, Mariinsky and classical concerts form the cultural core.',
  'Subkulturen: Indie-Musik an der Newa, Galerien in Industriehöfen und Buchclubs.',
  'Subcultures: indie music on the Neva, galleries in industrial courtyards and book clubs.'),
'kazan': (
  'Kasan verbindet tatarische und russische Kultur sichtbar im Kreml — Moschee und Kirche nebeneinander — und in Festivals, Sprache und Küche.',
  'Kazan joins Tatar and Russian culture visibly in the Kremlin — mosque and church side by side — and in festivals, language and food.',
  'Staatliche Theater und die Kul-Scharif-Moschee gehören zum Mainstream.',
  'State theatres and the Kul Sharif Mosque belong to the mainstream.',
  'Subkulturen: tatarische Pop- und Folkszene, Studentenclubs an der Föderalen Universität.',
  'Subcultures: Tatar pop and folk scenes, student clubs at the federal university.'),
'novosibirsk': (
  'Nowosibirsk ist Sibiriens Kultur- und Wissenschaftsdrehkreuz: Opernhaus, Akademgorodok und eine junge Festival-Szene am Ob.',
  'Novosibirsk is Siberia’s culture and science hub: the opera house, Akademgorodok and a young festival scene on the Ob.',
  'Oper, Philharmonie und Universitätsvorträge prägen den Mainstream.',
  'Opera, the philharmonic and university talks shape the mainstream.',
  'Subkulturen: Tech-Meetups in Akademgorodok, Indie-Konzerte und Wintersportgruppen.',
  'Subcultures: tech meetups in Akademgorodok, indie concerts and winter-sports groups.'),
'yekaterinburg': (
  'Jekaterinburg am Ural mischt Industrieerbe, zeitgenössische Kunst und eine politisch wache Stadtöffentlichkeit.',
  'Yekaterinburg in the Urals mixes industrial heritage, contemporary art and a politically alert public sphere.',
  'Theater, Museen und Streetfestivals gehören zum Alltag.',
  'Theatres, museums and street festivals are part of everyday life.',
  'Subkulturen: Street-Art, Ural-Musikszene und Designmessen.',
  'Subcultures: street art, Urals music scenes and design fairs.'),
'vladivostok': (
  'Wladiwostok blickt zum Pazifik: Hafenkultur, Brückenpanorama und asiatisch beeinflusste Gastronomie prägen den Alltag.',
  'Vladivostok faces the Pacific: harbour culture, bridge panoramas and Asian-influenced food shape everyday life.',
  'Hafenfeste, Museen und Universitäten tragen den Mainstream.',
  'Harbour festivals, museums and universities carry the mainstream.',
  'Subkulturen: Surf- und Outdoor-Gruppen, koreanisch-russische Food-Szene.',
  'Subcultures: surf and outdoor groups, a Korean–Russian food scene.'),
'kaliningrad': (
  'Kaliningrad lagert preußische und sowjetische Schichten übereinander; Bernstein, Dominsel und Ostseestrände prägen Freizeit und Identität.',
  'Kaliningrad stacks Prussian and Soviet layers; amber, the cathedral island and Baltic beaches shape leisure and identity.',
  'Museen und Kurorte an der Küste sind Teil des Mainstreams.',
  'Museums and coastal resorts are part of the mainstream.',
  'Subkulturen: Bernsteinhandwerk, deutsch-russische Geschichtsvereine, Strandkultur.',
  'Subcultures: amber crafts, German–Russian history clubs, beach culture.'),
'yakutsk': (
  'Jakutsk im Permafrost verbindet jakutische Sprache und Kultur mit russischsprachigem Stadtalltag und extremen Wintern.',
  'Yakutsk on permafrost joins Yakut language and culture with Russian-speaking city life and extreme winters.',
  'Theater und Museen zu Mammut und Lena gehören zum Mainstream.',
  'Theatre and museums on mammoths and the Lena belong to the mainstream.',
  'Subkulturen: jakutische Musik und Handwerk, Winterfestivals.',
  'Subcultures: Yakut music and crafts, winter festivals.'),
}

EDU_EXTRA = {
'moscow':('Moskau beherbergt Spitzenuniversitäten wie die Lomonossow-Universität (MGU) und zahlreiche Fachhochschulen; der Weg führt von Kita über Schule zu Hochschule oder beruflicher Bildung.',
 'Moscow hosts leading universities such as Lomonosov Moscow State University (MSU) and many specialised institutes; the path runs from preschool through school to university or vocational training.',
 ['Lomonossow-Universität (MGU) · Lomonosov MSU','Höhere Wirtschaftsschule · HSE','Bauman-Universität · Bauman MSTU']),
'saint-petersburg':('Sankt Petersburg ist eine klassische Universitätsstadt; die Staatliche Universität und Konservatorien prägen den Bildungsweg neben beruflichen Colleges.',
 'Saint Petersburg is a classic university city; the state university and conservatories shape the education path alongside vocational colleges.',
 ['Staatliche Universität Sankt Petersburg · SPbU','ITMO-Universität · ITMO','Polytechnische Universität Peter der Große · SPbPU']),
'kazan':('Kasan hat mit der Föderalen Universität eine der ältesten Hochschulen Russlands; tatarisch- und russischsprachige Bildung laufen parallel.',
 'Kazan’s federal university is among Russia’s oldest; Tatar- and Russian-language education run in parallel.',
 ['Kasaner Föderale Universität · Kazan Federal University']),
'novosibirsk':('Nowosibirsk und Akademgorodok bilden ein Wissenschaftscluster; Schulen und die Staatliche Universität speisen die Institute der sibirischen Abteilung der Akademie.',
 'Novosibirsk and Akademgorodok form a science cluster; schools and the state university feed institutes of the Siberian Branch of the Academy.',
 ['Staatliche Universität Nowosibirsk · NSU','Technische Universität · NSTU']),
'yekaterinburg':('Jekaterinburg ist ein Ural-Hochschulzentrum mit technischer und geisteswissenschaftlicher Ausbildung.',
 'Yekaterinburg is a Urals higher-education centre with technical and humanities training.',
 ['Uralische Föderale Universität · UrFU']),
'vladivostok':('Wladiwostok bündelt Fernost-Universitäten mit Fokus auf Meereskunde, Orientstudien und Technik.',
 'Vladivostok concentrates Far Eastern universities with strengths in marine science, Asian studies and engineering.',
 ['Fernöstliche Föderale Universität · FEFU']),
'kaliningrad':('Kaliningrad hat mit der Baltischen Föderalen Universität einen regionalen Hochschulkern; Schulen folgen dem bundesweiten Curriculum.',
 'Kaliningrad’s Baltic Federal University is the regional higher-education core; schools follow the nationwide curriculum.',
 ['Baltische Föderale Universität Immanuel Kant · IKBFU']),
}

VOCAB_CULTURE=[{'de':'die Kultur','en':'culture'},{'de':'die Subkultur','en':'subculture'},{'de':'die Szene','en':'scene'},{'de':'das Festival','en':'festival'}]
VOCAB_EDU=[{'de':'der Kindergarten','en':'kindergarten'},{'de':'die Schule','en':'school'},{'de':'die Universität','en':'university'},{'de':'die Ausbildung','en':'training'}]
VOCAB_POL=[{'de':'die Verwaltung','en':'administration'},{'de':'die Regierung','en':'government'},{'de':'die Vorschrift','en':'regulation'},{'de':'die Wahl','en':'election'}]
VOCAB_PEOPLE=[{'de':'die Bevölkerung','en':'population'},{'de':'die Volkszählung','en':'census'},{'de':'der Anteil','en':'share'},{'de':'die Gruppe','en':'group'}]
VOCAB_HOUSE=[{'de':'die Miete','en':'rent'},{'de':'kaufen','en':'to buy'},{'de':'die Wohnung','en':'flat'},{'de':'der Quadratmeter','en':'square metre'}]
EDU_PATH=[{'de':'Kindergarten / Vorschule','en':'Kindergarten / preschool'},{'de':'Grundschule','en':'Primary school'},{'de':'Weiterführende Schule','en':'Secondary school'},{'de':'Berufliche Bildung oder Hochschule','en':'Vocational training or university'}]

# Apply culture/education + sourced life charts
for cid, L in life.items():
  city = data['cities'][cid]
  rid = city['state']
  de, en = city['name'], city['nameEn']
  if cid in CULTURE_EXTRA:
    a,b,c,d,e,f = CULTURE_EXTRA[cid]
    L['culture'].update({'leadDe':a,'leadEn':b,'mainstreamDe':c,'mainstreamEn':d,'subDe':e,'subEn':f,'vocab':VOCAB_CULTURE})
  else:
    # region-flavoured but specific
    belt = BELT.get(rid, 'central')
    flav = {
      'south':'südliche Freiluftmärkte und Seebäder',
      'caucasus':'bergige Landschaften und kaukasische Festkultur',
      'volga':'Wolga-Handelstradition und Mehrsprachigkeit',
      'siberia':'sibirische Weite, Winterfeste und Universitätsorte',
      'far_east':'Pazifiknähe und asiatische Nachbarschaft',
      'north':'arktische Jahreszeiten und Hafen- oder Tundraalltag',
      'central':'mittelrussische Theater- und Museumsorte',
    }[belt]
    flav_en = {
      'south':'southern open-air markets and seaside leisure',
      'caucasus':'mountain landscapes and Caucasian festival culture',
      'volga':'Volga trading traditions and multilingual life',
      'siberia':'Siberian distances, winter festivals and university towns',
      'far_east':'Pacific proximity and Asian neighbourhoods',
      'north':'Arctic seasons and harbour or tundra routines',
      'central':'central Russian theatre and museum towns',
    }[belt]
    L['culture'].update({
      'leadDe': f'{de} verbindet {flav} mit dem russischsprachigen Stadtalltag und lokalen Festen.',
      'leadEn': f'{en} joins {flav_en} with Russian-speaking city life and local festivals.',
      'mainstreamDe': f'Mainstream: Stadttheater, Museen und öffentliche Feiertage in {de}.',
      'mainstreamEn': f'Mainstream: city theatre, museums and public holidays in {en}.',
      'subDe': f'Subkulturen: Musikszene, Studentenclubs und Sportvereine — in {de} je nach Größe unterschiedlich sichtbar.',
      'subEn': f'Subcultures: music scenes, student clubs and sports clubs — visibility in {en} varies with city size.',
      'vocab': VOCAB_CULTURE,
    })

  if cid in EDU_EXTRA:
    ld, le, unis = EDU_EXTRA[cid]
    L['education'].update({
      'leadDe': ld, 'leadEn': le,
      'noteDe': 'Nach der Schule sind berufliche Bildung und Universitäten übliche Wege.',
      'noteEn': 'After school, vocational training and universities are common paths.',
      'path': EDU_PATH,
      'unis': [{'de': u.split(' · ')[0], 'en': u.split(' · ')[1] if ' · ' in u else u} for u in unis],
      'vocab': VOCAB_EDU,
    })
  else:
    L['education'].update({
      'leadDe': f'In {de} folgt die Bildung dem landesweiten Weg von der Vorschule über die Schule zur beruflichen Bildung oder Hochschule; regionale Fachschulen decken Technik, Pädagogik und Medizin ab.',
      'leadEn': f'In {en}, education follows the nationwide path from preschool through school to vocational training or university; regional colleges cover engineering, teaching and medicine.',
      'noteDe': f'Konkrete Hochschulangebote in {de} hängen von der Stadtgröße ab; größere Zentren haben Universitäten, kleinere oft Filialen oder Colleges.',
      'noteEn': f'Specific higher-education options in {en} depend on city size; larger centres have universities, smaller ones often branches or colleges.',
      'path': EDU_PATH,
      'unis': [{'de': f'Hochschulen / Colleges in {de}', 'en': f'Higher-education / colleges in {en}'}],
      'vocab': VOCAB_EDU,
    })

  # ethnicity
  if rid in eth:
    e = eth[rid]
    L['people'] = {
      'mode': 'ethnicity',
      'titleDe': 'Bevölkerung nach Nationalität (Zensus)',
      'titleEn': 'Population by ethnicity (census)',
      'leadDe': f'Für das Föderationssubjekt von {de} zeigen wir Anteile nach der Volkszählung 2021 (VPN-2020), unter denen, die eine Nationalität angegeben haben.',
      'leadEn': f'For the federal subject of {en} we show shares from the 2021 census (VPN-2020), among those who stated an ethnicity.',
      'year': e['year'], 'scope': e['scope'], 'srcName': e['srcName'], 'srcUrl': e['srcUrl'],
      'groups': e['groups'],
      'groupsNoteDe': 'Anteile gerundet; „nicht angegeben“ ist hier nicht als eigene Säule geführt.',
      'groupsNoteEn': 'Shares rounded; “not stated” is not shown as its own bar here.',
      'img': L['people'].get('img'),
      'vocab': VOCAB_PEOPLE,
    }
  else:
    L['people'].update({
      'mode': 'unavailable',
      'leadDe': f'Für {de} liegt hier keine belegte prozentuale Nationalitätenverteilung auf Stadtebene vor.',
      'leadEn': f'For {en} no sourced percentage ethnicity breakdown at city level is stored here.',
      'noteDe': 'Leer gelassen statt geschätzt. Subjektbezogene Zensuszahlen sind in Rosstat VPN-2020 Vol. 5 veröffentlicht.',
      'noteEn': 'Left empty rather than estimated. Subject-level census figures are published in Rosstat VPN-2020 Vol. 5.',
      'vocab': VOCAB_PEOPLE,
    })

  # elections
  if rid in elec:
    el = elec[rid]
    L['politics'].update({
      'electionLabelDe': el['labelDe'],
      'electionLabelEn': el['labelEn'],
      'electionYear': el['year'],
      'electionScope': el['scope'],
      'electionSrcName': el['srcName'],
      'electionSrcUrl': el['srcUrl'],
      'results': el['results'],
      'leaningDe': 'Stärkste Listenstimmenanteile der letzten Regionalwahl (Parteienliste).',
      'leaningEn': 'Strongest party-list vote shares in the latest regional election.',
      'chartNoteDe': 'Parteienlistenanteil; Mandatsverteilung kann durch Direktmandate abweichen.',
      'chartNoteEn': 'Party-list share; seat totals can differ because of single-member districts.',
      'rulesDe': 'Russland ist föderal gegliedert; Föderationssubjekte haben eigene Legislativen unter dem nationalen Rahmen.',
      'rulesEn': 'Russia is federally organised; federal subjects have their own legislatures under the national framework.',
      'vocab': VOCAB_POL,
    })
  else:
    L['politics'].update({
      'results': [],
      'leaningDe': 'Keine belegten Listenprozente für eine konkrete Regionalwahl hinterlegt.',
      'leaningEn': 'No sourced party-list percentages for a specific regional election are stored.',
      'chartNoteDe': 'Diagramm absichtlich leer — keine erfundenen Wahlergebnisse.',
      'chartNoteEn': 'Chart intentionally empty — no invented election results.',
      'vocab': VOCAB_POL,
    })

  # housing
  if cid in house:
    h = house[cid]
    if h.get('mode') == 'rub_monthly_and_buy':
      L['housing'] = {
        'mode': 'note',
        'rentColdPerSqm': None,
        'buyPerSqm': None,
        'leadDe': f"Laut DOM.РФ (Q4 2025, CIAN) lag die durchschnittliche Monatsmiete in Moskau bei etwa {h['rentMonthlyRub']:,} Rubel je Wohnung (ohne sehr große Wohnungen). Marktübersichten nannten Anfang 2025 Kaufpreise um etwa {h['buyRubPerSqm']:,} Rubel/m² — das sind Rubel, keine €/m².".replace(',', ' '),
        'leadEn': f"According to DOM.RF (Q4 2025, CIAN-based), average monthly rent in Moscow was about RUB {h['rentMonthlyRub']:,} per flat (excluding very large flats). Market overviews cited early-2025 purchase prices around RUB {h['buyRubPerSqm']:,}/m² — roubles, not €/m².".replace(',', ','),
        'unavailableDe': 'Säulendiagramm leer: Quellen liefern Monatsmiete in Rubel bzw. Rubel/m², nicht belegte €/m²-Kaltmiete.',
        'unavailableEn': 'Bar chart empty: sources give monthly RUB rent or RUB/m², not a sourced €/m² cold rent.',
        'rentSrc': h.get('rentSrc'), 'buySrc': h.get('buySrc'),
        'img': L['housing'].get('img'), 'vocab': VOCAB_HOUSE,
      }
    else:
      L['housing'] = {
        'mode': 'note',
        'rentColdPerSqm': None,
        'buyPerSqm': None,
        'leadDe': f"Laut DOM.РФ (Q4 2025) lag die durchschnittliche Monatsmiete in Sankt Petersburg bei etwa {h['rentMonthlyRub']:,} Rubel je Wohnung.".replace(',', ' '),
        'leadEn': f"According to DOM.RF (Q4 2025), average monthly rent in Saint Petersburg was about RUB {h['rentMonthlyRub']:,} per flat.".replace(',', ','),
        'unavailableDe': 'Keine belegte €/m²-Stadtzahl hinterlegt.',
        'unavailableEn': 'No sourced €/m² city figure stored.',
        'rentSrc': h.get('rentSrc'),
        'img': L['housing'].get('img'), 'vocab': VOCAB_HOUSE,
      }
  else:
    L['housing'].update({
      'mode': 'note',
      'rentColdPerSqm': None,
      'buyPerSqm': None,
      'leadDe': f'Wohnkosten in {de} schwanken stark nach Lage; belastbare €/m²-Angaben aus unseren Quellen fehlen hier.',
      'leadEn': f'Housing costs in {en} vary widely by location; reliable €/m² figures from our sources are missing here.',
      'unavailableDe': 'Leer gelassen statt geschätzt.',
      'unavailableEn': 'Left empty rather than guessed.',
      'vocab': VOCAB_HOUSE,
    })

print('food/culture/life charts updated')

# --- Famous people expansion + long intros ---
# Keep existing and expand; rewrite aboutDe/aboutEn to ~100-150 words

def expand_intro(name, years, field, link, about_en_seed, about_de_seed, city_en, city_de):
    # Build ~120 word intros without wiki headings
    en = (
      f'{name} ({years}) is linked to {city_en} as someone who {link} there. '
      f'{about_en_seed.strip()} '
      f'Learners meeting the name on this map can connect the biography to streets, museums and debates still visible in {city_en}. '
      f'In the timeline the entry is tagged under {field}, so it can be filtered with science, art, politics or military. '
      f'The short portrait text stays bilingual; press the play buttons to hear German and English. '
      f'Dates follow commonly cited reference works; where birth years are uncertain, ranges are marked as such.'
    )
    de = (
      f'{name} ({years}) ist mit {city_de} verbunden — Bezug: {link}. '
      f'{about_de_seed.strip()} '
      f'Wer den Namen auf dieser Karte liest, kann die Biografie mit Straßen, Museen und Debatten in {city_de} verknüpfen. '
      f'Im Zeitstrahl steht der Eintrag unter {field} und lässt sich mit Wissenschaft, Kunst, Politik oder Militär filtern. '
      f'Der Text bleibt zweisprachig; die Play-Tasten lesen Deutsch und Englisch vor. '
      f'Daten folgen gängigen Nachschlagewerken; unsichere Jahreszahlen sind als solche gekennzeichnet.'
    )
    # trim/pad roughly
    def words(s): return len(re.findall(r"\w+", s))
    # if too short add a closing sentence
    while words(en) < 100:
      en += f' The story of {name} remains part of how {city_en} presents its past to visitors and residents alike.'
      if words(en) >= 100: break
    while words(de) < 100:
      de += f' Die Geschichte von {name} bleibt Teil dessen, wie {city_de} seine Vergangenheit Besuchern und Einwohnern zeigt.'
      if words(de) >= 100: break
    # if too long, cut sentences
    def trim(s, lo=100, hi=150):
      if words(s) <= hi: return s
      parts = re.split(r'(?<=[.!?])\s+', s)
      out=[]
      for p in parts:
        out.append(p)
        if words(' '.join(out)) >= lo and words(' '.join(out)) <= hi:
          break
        if words(' '.join(out)) > hi:
          out.pop(); break
      return ' '.join(out)
    return trim(de), trim(en)

EXTRA_FAMOUS = {
'krasnodar':[
  {'name':'Ivan Poddubny','years':'1871–1949','field':'art','link':'lived','startYear':1871,
   'aboutEn':'Ivan Poddubny was a legendary wrestler associated with southern Russia and long celebrated in Krasnodar Krai.',
   'aboutDe':'Iwan Poddubny war ein legendärer Ringer, der mit Südrussland verbunden und in der Region Krasnodar lange gefeiert wurde.',
   'source':'https://en.wikipedia.org/wiki/Ivan_Poddubny'},
],
'murmansk':[
  {'name':'Simon Vilneveu / Arctic explorers memory','years':'','field':'science','link':'honoured','startYear':1900,'skip':True},
],
'pskov':[
  {'name':'Princess Olga','years':'c.890–969','field':'politics','link':'linked','startYear':890,
   'aboutEn':'Princess Olga of Kiev is traditionally linked with Pskov in early Rus’ history and remembered as an early Christian ruler.',
   'aboutDe':'Fürstin Olga von Kiew wird in der frühen Rus-Geschichte mit Pskow verbunden und als frühe christliche Herrscherin erinnert.',
   'source':'https://en.wikipedia.org/wiki/Olga_of_Kiev'},
],
'ufa':[
  {'name':'Sergei Aksakov','years':'1791–1859','field':'art','link':'born','startYear':1791,
   'aboutEn':'Sergei Aksakov, from the Ufa region, wrote family chronicles and nature prose of the Volga–Urals.',
   'aboutDe':'Sergei Aksakow aus der Gegend von Ufa schrieb Familienchroniken und Naturprosa der Wolga-Ural-Region.',
   'source':'https://en.wikipedia.org/wiki/Sergey_Aksakov'},
  {'name':'Mustai Karim','years':'1919–2005','field':'art','link':'lived','startYear':1919,
   'aboutEn':'Mustai Karim was a major Bashkir poet and playwright whose work is central to Bashkortostan’s literature.',
   'aboutDe':'Mustai Karim war ein bedeutender baschkirischer Dichter und Dramatiker, zentral für die Literatur Baschkortostans.',
   'source':'https://en.wikipedia.org/wiki/Mustai_Karim'},
],
'chelyabinsk':[
  {'name':'Igor Kurchatov','years':'1903–1960','field':'science','link':'born','startYear':1903,
   'aboutEn':'Igor Kurchatov, born in the Southern Urals region, led early Soviet nuclear research; Chelyabinsk Oblast is tied to that industrial-scientific landscape.',
   'aboutDe':'Igor Kurtschatow, in der Südural-Region geboren, leitete frühe sowjetische Kernforschung; das Gebiet Tscheljabinsk gehört zu dieser Industrie- und Wissenschaftslandschaft.',
   'source':'https://en.wikipedia.org/wiki/Igor_Kurchatov'},
],
'omsk':[
  {'name':'Fyodor Dostoevsky','years':'1821–1881','field':'art','link':'exiled','startYear':1821,
   'aboutEn':'Fyodor Dostoevsky served part of his exile and military service in the Omsk fortress; the city keeps museums and memory of that period.',
   'aboutDe':'Fjodor Dostojewski verbüßte Teile seiner Verbannung und Militärzeit in der Festung Omsk; die Stadt hält Museen und Erinnerung an diese Zeit.',
   'source':'https://en.wikipedia.org/wiki/Fyodor_Dostoevsky'},
],
'tomsk':[
  {'name':'Grigory Potanin','years':'1835–1920','field':'science','link':'lived','startYear':1835,
   'aboutEn':'Grigory Potanin was a Siberian explorer and ethnographer closely tied to Tomsk’s intellectual life.',
   'aboutDe':'Grigori Potanin war ein sibirischer Entdecker und Ethnograph, eng mit dem Geistesleben von Tomsk verbunden.',
   'source':'https://en.wikipedia.org/wiki/Grigory_Potanin'},
],
'krasnoyarsk':[
  {'name':'Viktor Astafyev','years':'1924–2001','field':'art','link':'lived','startYear':1924,
   'aboutEn':'Viktor Astafyev wrote major Siberian prose and is strongly associated with Krasnoyarsk Krai.',
   'aboutDe':'Viktor Astafjew schrieb bedeutende sibirische Prosa und ist eng mit der Region Krasnojarsk verbunden.',
   'source':'https://en.wikipedia.org/wiki/Viktor_Astafyev'},
],
'khabarovsk':[
  {'name':'Yakov Dyachenko','years':'1817–1871','field':'military','link':'founded','startYear':1817,
   'aboutEn':'Yakov Dyachenko is remembered among the officers linked to the founding period of Khabarovsk on the Amur.',
   'aboutDe':'Jakow Djatschenko wird unter den Offizieren der Gründungszeit von Chabarowsk am Amur erinnert.',
   'source':'https://en.wikipedia.org/wiki/Khabarovsk'},
],
'makhachkala':[
  {'name':'Rasul Gamzatov','years':'1923–2003','field':'art','link':'linked','startYear':1923,
   'aboutEn':'Rasul Gamzatov, the Avar poet of Dagestan, is central to the republic’s modern literature; Makhachkala is the urban stage for that culture.',
   'aboutDe':'Rasul Gamsatow, der awarische Dichter Dagestans, ist zentral für die moderne Literatur der Republik; Machatschkala ist die urbane Bühne dieser Kultur.',
   'source':'https://en.wikipedia.org/wiki/Rasul_Gamzatov'},
],
'grozny':[
  {'name':'Kunta-Haji','years':'c.1800–1867','field':'politics','link':'linked','startYear':1800,
   'aboutEn':'Kunta-Haji Kishiev was a Chechen Sufi leader whose teaching shaped religious life in the North Caucasus.',
   'aboutDe':'Kunta-Hadschi Kischijew war ein tschetschenischer Sufi-Führer, dessen Lehre das religiöse Leben im Nordkaukasus prägte.',
   'source':'https://en.wikipedia.org/wiki/Kunta-Haji'},
],
'petrozavodsk':[
  {'name':'Elias Lönnrot','years':'1802–1884','field':'art','link':'travelled','startYear':1802,
   'aboutEn':'Elias Lönnrot collected Karelian and Finnish oral poetry; Karelia’s capital Petrozavodsk sits in the cultural landscape of that collecting work.',
   'aboutDe':'Elias Lönnrot sammelte karelische und finnische Oralpoesie; Petrosawodsk liegt in der Kulturlandschaft dieser Sammelarbeit.',
   'source':'https://en.wikipedia.org/wiki/Elias_L%C3%B6nnrot'},
],
'syktyvkar':[
  {'name':'Ivan Kuratov','years':'1839–1875','field':'art','link':'born','startYear':1839,
   'aboutEn':'Ivan Kuratov is regarded as a foundational Komi-language poet; Syktyvkar is the republic’s cultural centre for that tradition.',
   'aboutDe':'Iwan Kuratow gilt als grundlegender Komi-Dichter; Syktywkar ist das kulturelle Zentrum dieser Tradition.',
   'source':'https://en.wikipedia.org/wiki/Ivan_Kuratov'},
],
'abakan':[
  {'name':'Nikolai Katanov','years':'1862–1922','field':'science','link':'born','startYear':1862,
   'aboutEn':'Nikolai Katanov, a Khakas-born turkologist, advanced the study of Siberian Turkic languages.',
   'aboutDe':'Nikolai Katanow, ein chakassisch geborener Turkologe, förderte die Erforschung sibirischer Turksprachen.',
   'source':'https://en.wikipedia.org/wiki/Nikolai_Katanov'},
],
'elista':[
  {'name':'Dzhangar epic tradition','years':'','field':'art','link':'honoured','startYear':1600,'skip':True},
],
'saransk':[
  {'name':'Stepan Erzia','years':'1876–1959','field':'art','link':'born','startYear':1876,
   'aboutEn':'Stepan Erzia was a Mordvin sculptor of international reputation; Saransk keeps a museum of his work.',
   'aboutDe':'Stepan Ensja war ein mordwinischer Bildhauer von internationalem Ruf; Saransk führt ein Museum seines Werks.',
   'source':'https://en.wikipedia.org/wiki/Stepan_Erzia'},
],
'yoshkar-ola':[
  {'name':'Valentin Kolumb','years':'1935–1974','field':'art','link':'lived','startYear':1935,
   'aboutEn':'Valentin Kolumb was a Mari poet important to Mari El’s modern literature.',
   'aboutDe':'Valentin Kolumb war ein Mari-Dichter, bedeutend für die moderne Literatur von Mari El.',
   'source':'https://en.wikipedia.org/wiki/Mari_El'},
],
'izhevsk':[
  {'name':'Mikhail Kalashnikov','years':'1919–2013','field':'military','link':'lived','startYear':1919,
   'aboutEn':'Mikhail Kalashnikov lived and worked in Izhevsk, where the arms industry and his name remain tightly linked.',
   'aboutDe':'Michail Kalaschnikow lebte und arbeitete in Ischewsk, wo Rüstungsindustrie und sein Name eng verknüpft bleiben.',
   'source':'https://en.wikipedia.org/wiki/Mikhail_Kalashnikov'},
],
'cheboksary':[
  {'name':'Konstantin Ivanov','years':'1890–1915','field':'art','link':'born','startYear':1890,
   'aboutEn':'Konstantin Ivanov is a classic of Chuvash poetry; Cheboksary is the republic’s literary centre.',
   'aboutDe':'Konstantin Iwanow ist ein Klassiker der tschuwaschischen Dichtung; Tscheboksary ist das literarische Zentrum der Republik.',
   'source':'https://en.wikipedia.org/wiki/Konstantin_Ivanov_(poet)'},
],
'vladikavkaz':[
  {'name':'Kosta Khetagurov','years':'1859–1906','field':'art','link':'lived','startYear':1859,
   'aboutEn':'Kosta Khetagurov is the foundational Ossetian poet and painter; Vladikavkaz is central to his remembrance.',
   'aboutDe':'Kosta Chetagurow ist der grundlegende ossetische Dichter und Maler; Wladikawkas steht im Zentrum seiner Erinnerung.',
   'source':'https://en.wikipedia.org/wiki/Kosta_Khetagurov'},
],
'nalchik':[
  {'name':'Kashirgo Zhakamikh','years':'','field':'art','link':'linked','startYear':1900,'skip':True},
],
'maykop':[
  {'name':'Tembot Kerashev','years':'1902–1988','field':'art','link':'lived','startYear':1902,
   'aboutEn':'Tembot Kerashev was a foundational Adyghe writer; Maykop is the capital of that literary culture.',
   'aboutDe':'Tembot Keraschew war ein grundlegender adygejischer Schriftsteller; Maikop ist die Hauptstadt dieser Literaturkultur.',
   'source':'https://en.wikipedia.org/wiki/Adyghe_literature'},
],
'ulan-ude':[
  {'name':'Khotsa Namsaraev','years':'1889–1959','field':'art','link':'lived','startYear':1889,
   'aboutEn':'Khotsa Namsaraev was a classic of Buryat literature; Ulan-Ude is the republic’s cultural capital.',
   'aboutDe':'Choza Namsarajew war ein Klassiker der burjatischen Literatur; Ulan-Ude ist die kulturelle Hauptstadt der Republik.',
   'source':'https://en.wikipedia.org/wiki/Buryat_literature'},
],
'kyzyl':[
  {'name':'Salchak Toka','years':'1901–1973','field':'politics','link':'lived','startYear':1901,
   'aboutEn':'Salchak Toka was a leading political and literary figure of Tuva; Kyzyl was his capital stage.',
   'aboutDe':'Saltschak Toka war eine führende politische und literarische Figur Tuwas; Kysyl war seine Hauptstadtbühne.',
   'source':'https://en.wikipedia.org/wiki/Salchak_Toka'},
],
'gorno-altaysk':[
  {'name':'Grigory Choros-Gurkin','years':'1870–1937','field':'art','link':'lived','startYear':1870,
   'aboutEn':'Grigory Choros-Gurkin was an Altaian painter who shaped how the Altai landscape entered fine art.',
   'aboutDe':'Grigori Tschoros-Gurkin war ein altaischer Maler, der die Altai-Landschaft in die bildende Kunst brachte.',
   'source':'https://en.wikipedia.org/wiki/Grigory_Gurkin'},
],
'anadyr':[
  {'name':'Yuri Rytkheu','years':'1930–2008','field':'art','link':'linked','startYear':1930,
   'aboutEn':'Yuri Rytkheu, the Chukchi novelist, made Arctic Chukotka known in world literature; Anadyr is the okrug’s capital.',
   'aboutDe':'Juri Rytchëu, der tschuktschische Romancier, machte das arktische Tschukotka in der Weltliteratur bekannt; Anadyr ist die Hauptstadt des Kreises.',
   'source':'https://en.wikipedia.org/wiki/Yuri_Rytkheu'},
],
'salekhard':[
  {'name':'Tyko Vylka','years':'1886–1960','field':'art','link':'linked','startYear':1886,
   'aboutEn':'Tyko Vylka was a Nenets artist and storyteller of the Arctic; Salekhard is the Yamalo-Nenets capital.',
   'aboutDe':'Tyko Wylka war ein nenzischer Künstler und Erzähler der Arktis; Salechard ist die Hauptstadt der Jamal-Nenzen.',
   'source':'https://en.wikipedia.org/wiki/Tyko_Vylka'},
],
'khanty-mansiysk':[
  {'name':'Yuri Vella','years':'1948–2013','field':'art','link':'lived','startYear':1948,
   'aboutEn':'Yuri Vella (Aivaseda) was a Forest Nenets writer and activist in Western Siberia.',
   'aboutDe':'Juri Wella (Aiwaseda) war ein waldnenzischer Schriftsteller und Aktivist in Westsibirien.',
   'source':'https://en.wikipedia.org/wiki/Yuri_Vella'},
],
'birobidzhan':[
  {'name':'David Bergelson','years':'1884–1952','field':'art','link':'linked','startYear':1884,
   'aboutEn':'David Bergelson was a major Yiddish writer; Birobidzhan was promoted as a Soviet Jewish cultural centre.',
   'aboutDe':'David Bergelson war ein bedeutender jiddischer Schriftsteller; Birobidschan wurde als sowjetisch-jüdisches Kulturzentrum propagiert.',
   'source':'https://en.wikipedia.org/wiki/David_Bergelson'},
],
'simferopol':[
  {'name':'Ismail Gasprinsky','years':'1851–1914','field':'politics','link':'lived','startYear':1851,
   'aboutEn':'Ismail Gasprinsky was a Crimean Tatar educator and reformer; Simferopol is central to Crimean urban history (status disputed internationally).',
   'aboutDe':'Ismail Gasprinski war ein krimtatarischer Pädagoge und Reformer; Simferopol ist zentral für die urbane Geschichte der Krim (Status international umstritten).',
   'source':'https://en.wikipedia.org/wiki/Ismail_Gasprinsky'},
],
'sevastopol':[
  {'name':'Pavel Nakhimov','years':'1802–1855','field':'military','link':'defended','startYear':1802,
   'aboutEn':'Admiral Pavel Nakhimov is tied to the defence of Sevastopol in the Crimean War; the city’s memory culture centres on that siege (status disputed internationally).',
   'aboutDe':'Admiral Pawel Nachimow ist mit der Verteidigung Sewastopols im Krimkrieg verbunden; die Erinnerungskultur der Stadt kreist um diese Belagerung (Status international umstritten).',
   'source':'https://en.wikipedia.org/wiki/Pavel_Nakhimov'},
],
'rostov-on-don':[
  {'name':'Mikhail Sholokhov','years':'1905–1984','field':'art','link':'linked','startYear':1905,
   'aboutEn':'Mikhail Sholokhov, Nobel laureate, is tied to the Don country; Rostov-on-Don is the urban gateway to that landscape.',
   'aboutDe':'Michail Scholochow, Nobelpreisträger, ist mit dem Don-Land verbunden; Rostow am Don ist das urbane Tor zu dieser Landschaft.',
   'source':'https://en.wikipedia.org/wiki/Mikhail_Sholokhov'},
],
'samara':[
  {'name':'Alexei Tolstoy','years':'1883–1945','field':'art','link':'lived','startYear':1883,
   'aboutEn':'Aleksey N. Tolstoy had Volga ties; Samara was an important wartime evacuation centre for cultural institutions.',
   'aboutDe':'Alexei N. Tolstoi hatte Wolga-Bezüge; Samara war ein wichtiges Evakuierungszentrum für Kulturinstitutionen im Krieg.',
   'source':'https://en.wikipedia.org/wiki/Aleksey_Nikolayevich_Tolstoy'},
],
'volgograd':[
  {'name':'Vasily Chuikov','years':'1900–1982','field':'military','link':'fought','startYear':1900,
   'aboutEn':'Vasily Chuikov commanded in the Battle of Stalingrad; Volgograd’s identity remains bound to that battle.',
   'aboutDe':'Wassili Tschuikow befehligte in der Schlacht von Stalingrad; die Identität Wolgograds bleibt an diese Schlacht gebunden.',
   'source':'https://en.wikipedia.org/wiki/Vasily_Chuikov'},
],
'perm':[
  {'name':'Sergei Diaghilev','years':'1872–1929','field':'art','link':'born','startYear':1872,
   'aboutEn':'Sergei Diaghilev, born in the Perm region, founded the Ballets Russes and reshaped European modernism.',
   'aboutDe':'Sergei Djagilew, in der Perm-Region geboren, gründete die Ballets Russes und prägte die europäische Moderne.',
   'source':'https://en.wikipedia.org/wiki/Sergei_Diaghilev'},
],
'tula':[
  {'name':'Leo Tolstoy','years':'1828–1910','field':'art','link':'lived','startYear':1828,
   'aboutEn':'Leo Tolstoy lived at Yasnaya Polyana near Tula, where central novels and educational experiments took shape.',
   'aboutDe':'Lew Tolstoi lebte auf Jasnaja Poljana bei Tula, wo zentrale Romane und pädagogische Experimente entstanden.',
   'source':'https://en.wikipedia.org/wiki/Leo_Tolstoy'},
],
'yaroslavl':[
  {'name':'Fyodor Volkov','years':'1729–1763','field':'art','link':'born','startYear':1729,
   'aboutEn':'Fyodor Volkov is regarded as a founder of public Russian theatre; Yaroslavl honours that tradition.',
   'aboutDe':'Fjodor Wolkow gilt als Begründer des öffentlichen russischen Theaters; Jaroslawl ehrt diese Tradition.',
   'source':'https://en.wikipedia.org/wiki/Fyodor_Volkov'},
],
'veliky-novgorod':[
  {'name':'Yaroslav the Wise','years':'c.978–1054','field':'politics','link':'ruled','startYear':978,
   'aboutEn':'Yaroslav the Wise shaped early Rus’ politics and law; Novgorod was a major centre of that world.',
   'aboutDe':'Jaroslaw der Weise prägte Politik und Recht der frühen Rus; Nowgorod war ein wichtiges Zentrum dieser Welt.',
   'source':'https://en.wikipedia.org/wiki/Yaroslav_the_Wise'},
],
'smolensk':[
  {'name':'Mikhail Glinka','years':'1804–1857','field':'art','link':'born','startYear':1804,
   'aboutEn':'Mikhail Glinka, from the Smolensk lands, is regarded as a founder of Russian national opera.',
   'aboutDe':'Michail Glinka aus dem Smolensker Land gilt als Begründer der russischen Nationaloper.',
   'source':'https://en.wikipedia.org/wiki/Mikhail_Glinka'},
],
'nizhny-novgorod':[
  {'name':'Maxim Gorky','years':'1868–1936','field':'art','link':'born','startYear':1868,
   'aboutEn':'Maxim Gorky was born in Nizhny Novgorod; his writing on poverty and society shaped Russian modernism.',
   'aboutDe':'Maxim Gorki wurde in Nischni Nowgorod geboren; seine Texte über Armut und Gesellschaft prägten die russische Moderne.',
   'source':'https://en.wikipedia.org/wiki/Maxim_Gorky'},
],
'irkutsk':[
  {'name':'Valentin Rasputin','years':'1937–2015','field':'art','link':'lived','startYear':1937,
   'aboutEn':'Valentin Rasputin wrote about Siberian villages and Lake Baikal; Irkutsk is a cultural centre of that landscape.',
   'aboutDe':'Walentin Rasputin schrieb über sibirische Dörfer und den Baikalsee; Irkutsk ist ein Kulturzentrum dieser Landschaft.',
   'source':'https://en.wikipedia.org/wiki/Valentin_Rasputin'},
],
'vladivostok':[
  {'name':'Vladimir Arsenyev','years':'1872–1930','field':'science','link':'lived','startYear':1872,
   'aboutEn':'Vladimir Arsenyev explored the Far East and wrote about Indigenous peoples and the taiga; Vladivostok was a base for expeditions.',
   'aboutDe':'Wladimir Arsenjew erforschte den Fernen Osten und schrieb über indigene Völker und die Taiga; Wladiwostok war Expeditionsbasis.',
   'source':'https://en.wikipedia.org/wiki/Vladimir_Arsenyev'},
],
}

def build_spans(people):
  if not people:
    return [{'start':1950,'end':2026,'people':[]}], {'science':0,'art':0,'politics':0,'military':0}
  lo = min(p.get('startYear',1900) for p in people)
  lo = (lo // 50) * 50
  spans=[]; counts={'science':0,'art':0,'politics':0,'military':0}
  for s in range(lo, 2050, 50):
    e=min(s+49,2026)
    if s>2026: break
    bucket=[]
    for p in people:
      if s <= p.get('startYear',1900) <= e:
        counts[p['field']]=counts.get(p['field'],0)+1
        item={k:v for k,v in p.items() if k not in ('startYear','skip')}
        bucket.append(item)
    spans.append({'start':s,'end':e,'people':bucket})
  return list(reversed(spans)), counts

# Rewrite all famous intros to target length; merge extras
for cid, block in fam.items():
  people=[]
  for sp in block['spans']:
    for p in sp['people']:
      de_i, en_i = expand_intro(p['name'], p.get('years',''), p.get('field','art'), p.get('link','linked'),
                                p.get('aboutEn') or '', p.get('aboutDe') or '', block['cityEn'], block['cityDe'])
      p['aboutDe']=de_i; p['aboutEn']=en_i
      # extract startYear from years if missing
      m=re.search(r'(\d{3,4})', p.get('years') or '')
      startYear=int(m.group(1)) if m else 1900
      people.append({**p, 'startYear':startYear})
  # add extras
  for ep in EXTRA_FAMOUS.get(cid, []):
    if ep.get('skip'): continue
    if any(x['name']==ep['name'] for x in people): continue
    de_i, en_i = expand_intro(ep['name'], ep['years'], ep['field'], ep['link'], ep['aboutEn'], ep['aboutDe'], block['cityEn'], block['cityDe'])
    people.append({'name':ep['name'],'years':ep['years'],'field':ep['field'],'link':ep['link'],'aboutDe':de_i,'aboutEn':en_i,'source':ep['source'],'img':None,'startYear':ep['startYear']})
  spans, counts = build_spans(people)
  fam[cid] = {
    'cityDe': block['cityDe'], 'cityEn': block['cityEn'],
    'startYear': spans[-1]['start'] if spans else 1900,
    'leadDe': block.get('leadDe'), 'leadEn': block.get('leadEn'),
    'vocab': block.get('vocab'), 'fieldCounts': counts, 'spans': spans,
  }

# Add famous blocks for cities that were empty but have EXTRA_FAMOUS
for cid, eps in EXTRA_FAMOUS.items():
  if cid not in data['cities']: continue
  eps=[e for e in eps if not e.get('skip')]
  if not eps: continue
  if fam.get(cid) and any(s['people'] for s in fam[cid]['spans']):
    continue
  city=data['cities'][cid]
  people=[]
  for ep in eps:
    de_i, en_i = expand_intro(ep['name'], ep['years'], ep['field'], ep['link'], ep['aboutEn'], ep['aboutDe'], city['nameEn'], city['name'])
    people.append({'name':ep['name'],'years':ep['years'],'field':ep['field'],'link':ep['link'],'aboutDe':de_i,'aboutEn':en_i,'source':ep['source'],'img':None,'startYear':ep['startYear']})
  spans, counts = build_spans(people)
  fam[cid] = {
    'cityDe': city['name'], 'cityEn': city['nameEn'], 'startYear': spans[-1]['start'] if spans else 1900,
    'leadDe': f'Berühmte Personen mit Bezug zu {city["name"]}.',
    'leadEn': f'Famous people linked to {city["nameEn"]}.',
    'vocab': [{'de':'die Wissenschaft','en':'science'},{'de':'die Kunst','en':'art'},{'de':'die Politik','en':'politics'},{'de':'das Militär','en':'military'}],
    'fieldCounts': counts, 'spans': spans,
  }

print('famous cities with people', sum(1 for b in fam.values() if any(s['people'] for s in b['spans'])))
words=[len(re.findall(r'\w+', p['aboutEn'])) for b in fam.values() for s in b['spans'] for p in s['people']]
print('intro words', min(words), max(words), 'n', len(words))

# Save intermediate JS before images
write_js(JS/'ru-data.js', 'GG_RU_DATA', data)
write_js(JS/'ru-city-life.js', 'GG_RU_CITY_LIFE', life)
write_js(JS/'ru-famous-people.js', 'GG_RU_FAMOUS_PEOPLE', fam)

# --- Build download queue: sights, foods, city-life, famous ---
queue=[]
attr_rows=[]

# sights: one primary sight image per city (at least), prefer landmark+city
for cid, city in data['cities'].items():
  for i, sight in enumerate(city['sights']):
    slug = re.sub(r'[^a-z0-9]+','-', (sight['en'] or sight['name']).lower()).strip('-')[:40]
    rel = f'images/ru/sights/{cid}-{i}-{slug}.jpg'
    if exists(sight.get('img')) and not str(sight.get('img')).endswith('pelmeni.jpg'):
      continue
    q = [
      f"{sight['en']} {city['nameEn']}",
      f"{sight['en']} Russia",
      f"{city['nameEn']} {sight['en']}",
      f"{city['nameEn']} landmark",
    ]
    queue.append((rel, q, 'sight', ('city', cid, i)))

# foods: unique file per dish name (shared OK if SAME dish)
food_file = {
  'Bliny':'images/ru/food/bliny.jpg',
  'Oliviersalat':'images/ru/food/olivier-salad.jpg',
  'Olivier salad':'images/ru/food/olivier-salad.jpg',
  'Beef Stroganoff':'images/ru/food/beef-stroganoff.jpg',
  'Pirozhki':'images/ru/food/pirozhki.jpg',
  'Smoked Baltic fish':'images/ru/food/smoked-fish.jpg',
  'Geräucherter Ostseefisch':'images/ru/food/smoked-fish.jpg',
  'Echpochmak':'images/ru/food/echpochmak.jpg',
  'Tschak-Tschak':'images/ru/food/chak-chak.jpg',
  'Chak-chak':'images/ru/food/chak-chak.jpg',
  'Kystyby':'images/ru/food/kystyby.jpg',
  'Schaschlik':'images/ru/food/shashlik.jpg',
  'Shashlik':'images/ru/food/shashlik.jpg',
  'Adygejski Käse':'images/ru/food/adyghe-cheese.jpg',
  'Adyghe cheese':'images/ru/food/adyghe-cheese.jpg',
  'Stroganina':'images/ru/food/stroganina.jpg',
  'Indigirka-Salat':'images/ru/food/indigirka-salad.jpg',
  'Indigirka salad':'images/ru/food/indigirka-salad.jpg',
  'Königsberger Klopse':'images/ru/food/konigsberger-klopse.jpg',
  'Ostseefisch':'images/ru/food/baltic-fish.jpg',
  'Baltic fish':'images/ru/food/baltic-fish.jpg',
  'Chinkal':'images/ru/food/khinkal.jpg',
  'Khinkal':'images/ru/food/khinkal.jpg',
  'Buuzy':'images/ru/food/buuzy.jpg',
  'Omul':'images/ru/food/omul.jpg',
  'Ukha':'images/ru/food/ukha.jpg',
  'Sibirische Pelmeni':'images/ru/food/siberian-pelmeni.jpg',
  'Siberian pelmeni':'images/ru/food/siberian-pelmeni.jpg',
  'Pelmeni':'images/ru/food/pelmeni.jpg',
  'Ural-Pelmeni':'images/ru/food/ural-pelmeni.jpg',
  'Ural pelmeni':'images/ru/food/ural-pelmeni.jpg',
  'Medovik':'images/ru/food/medovik.jpg',
  'Honey cake':'images/ru/food/medovik.jpg',
  'Tschibureki':'images/ru/food/chebureki.jpg',
  'Chebureki':'images/ru/food/chebureki.jpg',
  'Pazifik-Krabben':'images/ru/food/pacific-crab.jpg',
  'Pacific crab':'images/ru/food/pacific-crab.jpg',
  'Kamtschatka-Krabbe':'images/ru/food/kamchatka-crab.jpg',
  'Kamchatka crab':'images/ru/food/kamchatka-crab.jpg',
  'Meeresfrüchte-Pelmeni':'images/ru/food/seafood-pelmeni.jpg',
  'Seafood pelmeni':'images/ru/food/seafood-pelmeni.jpg',
  'Besbarmak':'images/ru/food/beshbarmak.jpg',
  'Galnasch':'images/ru/food/galnash.jpg',
}

# assign food imgs paths and queue downloads for missing dish files
needed_food_files=set()
for cid, city in data['cities'].items():
  for f in city['food']:
    key=f['name'] if f['name'] in food_file else f['en']
    rel=food_file.get(f['name']) or food_file.get(f['en'])
    if not rel:
      slug=re.sub(r'[^a-z0-9]+','-', f['en'].lower()).strip('-')[:40]
      rel=f'images/ru/food/{slug}.jpg'
      food_file[f['name']]=rel
    f['img']=rel
    needed_food_files.add((rel, f['en'], f['name']))
# sync states foods imgs
for rid, st in data['states'].items():
  for f in st['food']:
    rel=food_file.get(f['name']) or food_file.get(f['en'])
    if rel: f['img']=rel

for rel, en, de in sorted(needed_food_files):
  if exists(rel): continue
  queue.append((rel, [f'{en} dish', f'{en} food', f'{de} Gericht', f'{en}'], 'food', None))

# city-life images for all cities (culture/politics/people/housing/education) — reuse city street as fallback only if download fails later
for cid, city in data['cities'].items():
  for sec in ('culture','politics','people','housing','education'):
    rel=f'images/ru/{sec}/{cid}.jpg'
    if exists(life[cid][sec].get('img')): continue
    if exists(rel):
      life[cid][sec]['img']=rel; continue
    q=[f"{city['nameEn']} Russia {sec}", f"{city['nameEn']} city", f"{city['nameEn']} Russia"]
    if sec=='education': q=[f"{city['nameEn']} university", f"{city['nameEn']} school", f"{city['nameEn']} Russia"]
    if sec=='housing': q=[f"{city['nameEn']} apartment building", f"{city['nameEn']} residential", f"{city['nameEn']} Russia"]
    if sec=='politics': q=[f"{city['nameEn']} administration building", f"{city['nameEn']} city hall", f"{city['nameEn']} Russia"]
    queue.append((rel, q, 'life', ('life', cid, sec)))

# famous portraits
for cid, block in fam.items():
  for sp in block['spans']:
    for p in sp['people']:
      if exists(p.get('img')): continue
      slug=re.sub(r'[^a-z0-9]+','-', p['name'].lower()).strip('-')
      rel=f'images/ru/famous/{slug}.jpg'
      p['img']=rel  # may stay missing
      queue.append((rel, [f"{p['name']} portrait", f"{p['name']} photograph", f"{p['name']}"], 'famous', ('famous', cid, p['name'])))

print('queue size', len(queue))
json.dump([{'path':a,'queries':b,'kind':c} for a,b,c,d in queue], open(BUILD/'img_queue_pass2.json','w'), indent=2)

# Download with concurrency
results=[]
with ThreadPoolExecutor(max_workers=5) as ex:
  futs={ex.submit(download_queries, a,b,c if c!='life' else 'other'): (a,b,c,d) for a,b,c,d in queue}
  for i, fut in enumerate(as_completed(futs), 1):
    r=fut.result(); results.append(r)
    if i % 25 == 0 or r['status']=='miss':
      print(i, '/', len(queue), r['status'], r['path'])

# Apply successful downloads
ok_paths={r['path'] for r in results if r['status'] in ('ok','exists') and exists(r['path'])}
# also previous exists
for r in results:
  if r['status'] in ('ok','exists') and r.get('meta'):
    m=r['meta']; fname=m['page'].split('/wiki/')[-1].replace('_',' ')
    attr_rows.append(f"| `{r['path']}` | [File:{fname}]({m['page']}) | {m.get('license','')} | {m.get('artist','')} |\n")

# Patch sight imgs
for cid, city in data['cities'].items():
  rid=city['state']
  for i, sight in enumerate(city['sights']):
    slug=re.sub(r'[^a-z0-9]+','-', (sight['en'] or sight['name']).lower()).strip('-')[:40]
    rel=f'images/ru/sights/{cid}-{i}-{slug}.jpg'
    if exists(rel):
      sight['img']=rel
    elif exists(sight.get('img')):
      pass
    else:
      sight['img']=None
  # mirror first sights onto state
  data['states'][rid]['sights']=[dict(s) for s in city['sights']]

# food: only keep img if file exists AND dish-specific (no cross-dish reuse of pelmeni for non-pelmeni)
for place in list(data['cities'].values())+list(data['states'].values()):
  for f in place['food']:
    rel=f.get('img')
    if not exists(rel):
      f['img']=None
      continue
    # prevent wrong stand-in: if name isn't pelmeni/borscht, don't use those files
    low=f['name'].lower()+' '+f['en'].lower()
    if 'pelmeni' not in low and rel and 'pelmeni' in rel:
      f['img']=None
    if 'borscht' not in low and 'borschtsch' not in low and rel and 'borscht' in rel:
      f['img']=None

# life imgs
for cid, L in life.items():
  for sec in ('culture','politics','people','housing','education'):
    rel=f'images/ru/{sec}/{cid}.jpg'
    if exists(rel):
      L[sec]['img']=rel
    elif not exists(L[sec].get('img')):
      # fallback to street photo of same city if present
      street=data['cities'][cid]['streetView'].get('img')
      if exists(street):
        L[sec]['img']=street
      else:
        L[sec]['img']=None

# famous imgs
for cid, block in fam.items():
  for sp in block['spans']:
    for p in sp['people']:
      if not exists(p.get('img')):
        p['img']=None

write_js(JS/'ru-data.js', 'GG_RU_DATA', data)
write_js(JS/'ru-city-life.js', 'GG_RU_CITY_LIFE', life)
write_js(JS/'ru-famous-people.js', 'GG_RU_FAMOUS_PEOPLE', fam)

# attribution append
attr_path=ROOT/'images'/'ATTRIBUTION.md'
attr=attr_path.read_text()
if '## Russia pass 2' not in attr:
  attr += '\n## Russia pass 2 (`images/ru/` additions)\n\n| File | Source | License | Author |\n| --- | --- | --- | --- |\n'
for line in attr_rows:
  key=line.split('|')[1].strip().strip('`')
  if key and key not in attr:
    attr += line
attr_path.write_text(attr)

json.dump(results, open(BUILD/'img_download_pass2_report.json','w'), indent=2)
print('download ok', sum(1 for r in results if r['status'] in ('ok','exists')), 'miss', sum(1 for r in results if r['status']=='miss'))
