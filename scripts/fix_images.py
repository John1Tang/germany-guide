#!/usr/bin/env python3
"""Replace mismatched Germany Guide images from curated Commons File: titles."""
from __future__ import annotations
import json, re, time, urllib.parse, urllib.request
from io import BytesIO
from pathlib import Path
from PIL import Image

ROOT = Path('/workspace/germany-guide')
IMG = ROOT / 'images'
UA = 'GermanyGuideBot/1.2 (educational offline Germany learning guide)'
API = 'https://commons.wikimedia.org/w/api.php'
MAX_W, JPEG_Q = 800, 80

# relpath -> list of candidate File: titles (first existing usable wins)
STREET_FILES = {
  'images/streets/berlin.jpg': [
    'File:4789 Unter den Linden Berlin July 2019.JPG',
    'File:Lascar Unter den Linden boulevard and the German Historical Museum (4472180404).jpg',
    'File:Berlin, Brandenburger Tor -- 2008 -- 0153.jpg',
    'File:Brandenburger Tor Blick nach Osten 2017.jpg',
  ],
  'images/streets/hamburg.jpg': [
    'File:Hamburg, Speicherstadt, Block P -- 2016 -- 3330-6.jpg',
    'File:Hamburg, Speicherstadt, Wasserschloss -- 2016 -- 3265-71.jpg',
    'File:Speicherstadt abends.jpg',
  ],
  'images/streets/munich.jpg': [
    'File:Neues Rathaus und Marienplatz München.jpg',
    'File:November 2007, Marienplatz 9.jpg',
    'File:München, Rathaus -- 2011 -- 1269.jpg',
    'File:Marienplatz mit Rathaus München (Panorama) mit Frauenkirche (2019).jpg',
  ],
  'images/streets/cologne.jpg': [
    'File:Cologne cathedral 2022.jpg',
    'File:Der Kölner Dom.jpg',
    'File:Kölner Dom Westfassade.jpg',
    'File:Cologne Cathedral and Domplatte.jpg',
  ],
  'images/streets/frankfurt.jpg': [
    'File:Frankfurt Römerberg Ostzeile 1.jpg',
    'File:Frankfurt am Main, Ostzeile am Samstagsberg -- 2015 -- 6679.jpg',
    'File:Frankfurt am Main, Römer -- 2015 -- 6695-9.jpg',
    'File:Frankfurt Schwarzer Stern.jpg',
  ],
  'images/streets/dresden.jpg': [
    'File:Dresden Germany Neumarkt-01.jpg',
    'File:Dresden-Neumarkt-pano.jpg',
    'File:Dresden, Frauenkirche -- 2023 -- 9400-2.jpg',
    'File:Frauenkirche-dresden.jpg',
  ],
  'images/streets/hanover.jpg': [
    'File:Hannover, das Opernhaus Hannover und Opernplatz Dm IMG 4595 2018-07-01 18.08.jpg',
    'File:2021-02-08 Georgstraße (Hannover).JPG',
    'File:2021-12-16 Georgstraße weihnachtlich.jpg',
  ],
  'images/streets/potsdam.jpg': [
    'File:Schloss Sanssouci mit den Terrassen-C105.jpg',
    'File:.00 3591 Schloss Sanssouci in Potsdam.jpg',
    'File:Schloß Sanssouci und Weinberg.jpg',
    'File:Schloss Sanssouci im Park Sanssouci, Potsdam.jpg',
  ],
  'images/streets/mainz.jpg': [
    'File:Mainz Dom BW 2012-08-18 16-18-12.JPG',
    'File:Mainzer Dom - Mainz Cathedral.jpg',
    'File:Mainzer Dom - Mainz Cathedral 2.jpg',
  ],
  'images/streets/kiel.jpg': [
    'File:Kiellinie, Kiel, Alemania, 2019-09-10, DD 12.jpg',
    'File:Kiellinie, Kiel, Alemania, 2019-08-30, DD 21.jpg',
    'File:Kiel-Düsternbrook - Kiellinie - 03, Kiel 2026.jpg',
  ],
  'images/streets/erfurt.jpg': [
    'File:Ladenzeile Krämerbrücke Erfurt.jpg',
    'File:Erfurt Krämerbrücke (3).JPG',
    'File:Erfurt - Krämerbrücke 2 - 8.jpg',
  ],
  'images/streets/schwerin.jpg': [
    'File:Schwerin Markt Rathaus 2007-11-04.jpg',
    'File:Marktplatz Schwerin (11853164835).jpg',
    'File:Schwerin - Marktplatz.jpg',
    'File:Schweriner Schloss 03 (MK).jpg',
  ],
}

# Updated streetView metadata keyed by city id (must match photo)
STREET_META = {
  'berlin': {
    'title': 'Unter den Linden',
    'titleEn': 'Under the Linden Trees',
    'briefing': 'A modern color view along Unter den Linden toward the Brandenburg Gate. Tree-lined pavements, wide roadway and the gate’s columns and Quadriga sit ahead; Pariser Platz opens just beyond the gate.',
    'briefingDe': 'Auf Unter den Linden sehen Sie die Allee und vorne das Brandenburger Tor.',
  },
  'hamburg': {
    'title': 'Speicherstadt',
    'titleEn': 'Warehouse District',
    'briefing': 'Red-brick warehouse façades line the canals of the Speicherstadt. Iron bridges cross the water between cobbled quays; the historic warehouse rows define Hamburg’s old free-port harbour feel.',
    'briefingDe': 'In der Speicherstadt stehen rote Speicherhäuser am Kanal mit Brücken und Kais.',
  },
  'munich': {
    'title': 'Marienplatz',
    'titleEn': 'Marienplatz',
    'briefing': 'Marienplatz opens in front of the ornate New Town Hall. Pedestrians fill the square; the Glockenspiel tower rises over the façade, and shopping streets branch off the plaza.',
    'briefingDe': 'Am Marienplatz stehen Sie vor dem Neuen Rathaus auf dem großen Platz.',
  },
  'cologne': {
    'title': 'Kölner Dom an der Domplatte',
    'titleEn': 'Cologne Cathedral at Domplatte',
    'briefing': 'From the Domplatte the twin Gothic spires of Cologne Cathedral rise clearly above the stone plaza. The dark façade fills the view; visitors gather on the square at the cathedral’s west front.',
    'briefingDe': 'Auf der Domplatte sehen Sie den Kölner Dom mit seinen zwei Türmen klar vor sich.',
  },
  'frankfurt': {
    'title': 'Römerberg',
    'titleEn': 'Römerberg Square',
    'briefing': 'Half-timbered houses of the Ostzeile face Römerberg around the old city-hall square. The open plaza and reconstructed façades give Frankfurt’s historic centre its stage-set look.',
    'briefingDe': 'Am Römerberg sehen Sie Fachwerkhäuser und den offenen Platz vor dem Römer.',
  },
  'dresden': {
    'title': 'Neumarkt vor der Frauenkirche',
    'titleEn': 'Neumarkt at the Frauenkirche',
    'briefing': 'At street level on Neumarkt the Frauenkirche rises over the rebuilt square. Baroque façades ring the plaza; people walk between the church and the surrounding townhouses.',
    'briefingDe': 'Auf dem Neumarkt steht die Frauenkirche über dem Platz mit den barocken Häusern.',
  },
  'hanover': {
    'title': 'Opernplatz',
    'titleEn': 'Opera Square',
    'briefing': 'Opernplatz sits in front of Hanover’s classical opera house. Wide pavements and city traffic meet at this downtown corner; Georgstraße shopping streets continue nearby.',
    'briefingDe': 'Am Opernplatz steht das Opernhaus; Straßen und Geschäfte sind nah.',
  },
  'potsdam': {
    'title': 'Terrassen vor Sanssouci',
    'titleEn': 'Terraces at Sanssouci',
    'briefing': 'From the vineyard terraces you look up at Sanssouci Palace’s yellow Rococo façade. Gravel paths and hedges step down the slope below the palace windows.',
    'briefingDe': 'Vor Schloss Sanssouci liegen die Terrassen und die gelbe Fassade ist klar zu sehen.',
  },
  'mainz': {
    'title': 'Markt am Dom',
    'titleEn': 'Market by the Cathedral',
    'briefing': 'Mainz Cathedral’s red sandstone towers rise over the market square. Historic façades frame the plaza; Dom and Markt sit at the heart of the old town.',
    'briefingDe': 'Am Markt vor dem Mainzer Dom sehen Sie die roten Türme über dem Platz.',
  },
  'kiel': {
    'title': 'Kiellinie',
    'titleEn': 'Kiellinie Promenade',
    'briefing': 'The Kiellinie promenade runs along the Kiel Fjord with a waterside path for walkers and cyclists. Boats and the opposite shore sit across the water; benches and railings line the route.',
    'briefingDe': 'An der Kiellinie gehen Sie an der Förde entlang auf der Promenade.',
  },
  'erfurt': {
    'title': 'Krämerbrücke',
    'titleEn': 'Merchants’ Bridge',
    'briefing': 'On the Krämerbrücke you walk a narrow street between half-timbered shop houses built on the bridge. Flower boxes and shop signs line both sides as if you were on a normal old-town lane.',
    'briefingDe': 'Auf der Krämerbrücke gehen Sie zwischen Fachwerkhäusern und kleinen Läden entlang.',
  },
  'schwerin': {
    'title': 'Marktplatz',
    'titleEn': 'Market Square',
    'briefing': 'Schwerin’s market square is framed by the historic town hall and colourful old-town façades. Cobblestones and café fronts give a street-level feel of the centre near the castle island.',
    'briefingDe': 'Am Marktplatz in Schwerin sehen Sie Rathaus und Altstadthäuser um den Platz.',
  },
  # Keep / lightly adjust others if photo stays
  'leipzig': {
    'title': 'Markt',
    'titleEn': 'Market Square',
    'briefing': 'Leipzig’s Markt is a wide cobbled square with the long Renaissance Old Town Hall arcade on one side and mixed historic and modern façades around it. Pedestrians cross the open plaza under evening or daytime lights.',
    'briefingDe': 'Am Markt in Leipzig sehen Sie den großen Platz und das Alte Rathaus.',
  },
  'stuttgart': {
    'title': 'Schlossplatz',
    'titleEn': 'Palace Square',
    'briefing': 'Schlossplatz is an open green square with walkways, lawns and the Jubilee Column. Classical façades and trees frame the plaza in Stuttgart’s centre.',
    'briefingDe': 'Am Schlossplatz liegen Rasenflächen, Wege und die Jubiläumssäule.',
  },
  'bremen': {
    'title': 'Marktplatz',
    'titleEn': 'Market Square',
    'briefing': 'Bremen’s Marktplatz shows the Weser Renaissance town hall arcade and the stone Roland statue, with the cathedral tower nearby. Cobblestones and pedestrians fill the historic square.',
    'briefingDe': 'Auf dem Bremer Marktplatz stehen Rathaus und Rolandstatue nah beieinander.',
  },
  'nuremberg': {
    'title': 'Hauptmarkt',
    'titleEn': 'Main Market',
    'briefing': 'Hauptmarkt spreads below the Gothic Frauenkirche façade, often with market stalls on the cobbles. The church’s stepped gable and porch dominate the square edge.',
    'briefingDe': 'Am Hauptmarkt sehen Sie die Frauenkirche und oft Markstände auf dem Platz.',
  },
  'duesseldorf': {
    'title': 'Rheinuferpromenade',
    'titleEn': 'Rhine Promenade',
    'briefing': 'A broad riverside walk runs along the Rhine with café awnings and the Pegeluhr clock. Across the water the Rheinkniebrücke and Rheinturm mark the skyline.',
    'briefingDe': 'An der Rheinuferpromenade gehen Sie am Rhein entlang mit Cafés und Blick auf Brücke und Rheinturm.',
  },
  'saarbruecken': {
    'title': 'Ludwigsplatz an der Ludwigskirche',
    'titleEn': 'Ludwigsplatz at Ludwigskirche',
    'briefing': 'Baroque Ludwigskirche sits at the centre of Ludwigsplatz, framed by pale classical façades. The open cobbled square gives a quiet street-level view of Saarbrücken’s planned Baroque quarter.',
    'briefingDe': 'An der Ludwigskirche steht die barocke Kirche auf dem Ludwigsplatz.',
  },
  'magdeburg': {
    'title': 'Domplatz',
    'titleEn': 'Cathedral Square',
    'briefing': 'Magdeburg Cathedral’s twin Gothic towers rise over the wide Domplatz. Light cobbles stretch across the square toward the dark stone nave and spires.',
    'briefingDe': 'Am Domplatz erhebt sich der Magdeburger Dom mit zwei gotischen Türmen.',
  },
}

FOOD_FILES = {
  'images/food/altbier.jpg': [
    'File:Altbier.jpg',
    'File:Düsseldorfer Altbier.jpg',
    'File:Altbier in Stange.jpg',
    'File:Alt bier.jpg',
  ],
  'images/food/beelitzer-spargel.jpg': [
    'File:Spargel mit Sauce Hollandaise und Kartoffeln.jpg',
    'File:Spargelgericht.jpg',
    'File:Weißer Spargel.jpg',
    'File:Spargel.jpg',
  ],
  'images/food/brezn.jpg': [
    'File:Brezel.jpg',
    'File:Laugenbrezel.jpg',
    'File:Brezn mit Salz.jpg',
    'File:Bavarian soft pretzel.jpg',
  ],
  'images/food/koelsche-kaviar.jpg': [
    'File:Blutwurst.jpg',
    'File:Blutwurst Scheiben.jpg',
    'File:Flönz.jpg',
    'File:Black pudding Germany.jpg',
  ],
  'images/food/luettje-lage.jpg': [
    'File:Lüttje Lage.jpg',
    'File:Luettje Lage.jpg',
    'File:Lüttje Lage Hannover.jpg',
    'File:Doppelkorn und Bier.jpg',
  ],
  'images/food/sanddorn.jpg': [
    'File:Sanddorn Beeren.jpg',
    'File:Hippophae rhamnoides fruits.jpg',
    'File:Sanddornfrüchte.jpg',
    'File:Sea buckthorn berries.jpg',
  ],
  'images/food/schweinshaxe.jpg': [
    'File:Schweinshaxe.jpg',
    'File:Schweinshaxn.jpg',
    'File:Haxe mit Knödel.jpg',
    'File:Bayerische Schweinshaxe.jpg',
  ],
  'images/food/senfrostbraten.jpg': [
    'File:Senfbraten.jpg',
    'File:Schweinebraten mit Senf.jpg',
    'File:Bratenscheiben.jpg',
    'File:Schweinebraten.jpg',
  ],
  'images/food/dibbelabbes.jpg': [
    'File:Dibbelabbes.jpg',
    'File:Dibbelabbes Saarland.jpg',
    'File:Schales 01 (sk).jpg',  # last resort related
  ],
  'images/food/heidschnuckenbraten.jpg': [
    'File:Lammbraten Fiedler Burkheim.JPG',
    'File:Lammkeule gebraten.jpg',
    'File:Gebratene Lammkeule.jpg',
  ],
  'images/food/kaesespaetzle.jpg': [
    'File:Käsespätzle.jpg',
    'File:Kaesespaetzle.jpg',
    'File:Kässpätzle.jpg',
    'File:Käsespätzle mit Röstzwiebeln.jpg',
  ],
  'images/food/spaetzle-and-kaesespaetzle.jpg': [
    'File:Käsespätzle.jpg',
    'File:Käsespätzle mit Röstzwiebeln.jpg',
    'File:Kässpätzle.jpg',
  ],
  'images/food/lyonnaiser.jpg': [
    'File:Lyoner Wurst.jpg',
    'File:Fleischwurst.jpg',
    'File:Lyoner.jpg',
    'File:Extrawurst.jpg',
  ],
}

SIGHT_FILES = {
  'images/sights/fernsehturm-berlin.jpg': [
    'File:Berliner Fernsehturm night.jpg',
    'File:Berliner Fernsehturm.jpg',
    'File:Fernsehturm Berlin.jpg',
    'File:Berlin TV Tower.jpg',
  ],
  'images/sights/fernsehturm.jpg': [  # used as generic / stuttgart may override
    'File:Fernsehturm Stuttgart.jpg',
    'File:Stuttgart TV Tower.jpg',
    'File:Fernsehturm Stuttgart bei Nacht.jpg',
  ],
  'images/sights/fuerstenzug.jpg': [
    'File:Fürstenzug Dresden.jpg',
    'File:Procession of Princes Dresden.jpg',
    'File:Dresden Fürstenzug.jpg',
    'File:Fuerstenzug.jpg',
  ],
  'images/sights/heidelberger-schloss.jpg': [
    'File:Heidelberger Schloss.jpg',
    'File:Heidelberg Castle.jpg',
    'File:Schloss Heidelberg.jpg',
    'File:Heidelberger Schloss vom Philosophenweg.jpg',
  ],
  'images/sights/mainzer-fastnacht.jpg': [
    'File:Mainzer Fastnacht.jpg',
    'File:Mainzer Rosenmontagszug.jpg',
    'File:Fastnacht Mainz.jpg',
    'File:Rosenmontag Mainz.jpg',
  ],
  'images/sights/museumsinsel.jpg': [
    'File:Museumsinsel Berlin.jpg',
    'File:Museum Island Berlin.jpg',
    'File:Berlin Museumsinsel.jpg',
    'File:Bode-Museum Berlin.jpg',
  ],
  'images/sights/reichstagsgebaeude.jpg': [
    'File:Reichstag building Berlin.jpg',
    'File:Reichstagsgebäude Berlin.jpg',
    'File:Berlin Reichstag.jpg',
    'File:Reichstag Berlin exterior.jpg',
  ],
  'images/sights/wartburg.jpg': [
    'File:Wartburg Eisenach.jpg',
    'File:Wartburg Castle.jpg',
    'File:Wartburg.jpg',
    'File:Wartburg von Norden.jpg',
  ],
  'images/sights/wilhelma.jpg': [
    'File:Wilhelma Stuttgart.jpg',
    'File:Wilhelma Eingang.jpg',
    'File:Wilhelma Maurischer Garten.jpg',
    'File:Wilhelma Zoo.jpg',
  ],
  'images/sights/zoo-leipzig.jpg': [
    'File:Zoo Leipzig.jpg',
    'File:Zoo Leipzig Eingang.jpg',
    'File:Leipzig Zoo.jpg',
    'File:Zoo Leipzig Gondwanaland.jpg',
  ],
  'images/sights/zitadelle-petersberg.jpg': [
    'File:Zitadelle Petersberg Erfurt.jpg',
    'File:Petersberg Erfurt.jpg',
    'File:Zitadelle Petersberg.jpg',
    'File:Erfurt Petersberg.jpg',
  ],
  'images/sights/voelklinger-huette.jpg': [
    'File:Völklinger Hütte.jpg',
    'File:Voelklingen Ironworks.jpg',
    'File:Völklinger Hütte Gesamtanlage.jpg',
    'File:Weltkulturerbe Völklinger Hütte.jpg',
  ],
  'images/sights/voelkerschlachtdenkmal.jpg': [
    'File:Völkerschlachtdenkmal Leipzig.jpg',
    'File:Monument to the Battle of the Nations.jpg',
    'File:Völkerschlachtdenkmal.jpg',
  ],
  'images/sights/park-sanssouci.jpg': [
    'File:Park Sanssouci.jpg',
    'File:Schloss Sanssouci mit den Terrassen-C105.jpg',
    'File:Sanssouci Park.jpg',
  ],
  'images/sights/roter-faden.jpg': [
    'File:Roter Faden Hannover.jpg',
    'File:Roter Faden Hanover.jpg',
    'File:Red Thread Hanover.jpg',
  ],
  'images/sights/holstentor.jpg': [
    'File:Holstentor Lübeck.jpg',
    'File:Holsten Gate.jpg',
    'File:Lübeck Holstentor.jpg',
  ],
  'images/sights/kaiserdom-st-bartholomaeus.jpg': [
    'File:Kaiserdom Frankfurt.jpg',
    'File:Frankfurter Dom.jpg',
    'File:Frankfurt Cathedral.jpg',
    'File:Dom Frankfurt am Main.jpg',
  ],
  'images/sights/thomaskirche.jpg': [
    'File:Thomaskirche Leipzig.jpg',
    'File:St. Thomas Church Leipzig.jpg',
    'File:Thomaskirche.jpg',
  ],
}


def api(params):
    req = urllib.request.Request(API + '?' + urllib.parse.urlencode(params), headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=45) as r:
        return json.loads(r.read().decode())


def get_bytes(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def fetch_title(title: str):
    data = api({
        'action': 'query', 'format': 'json', 'titles': title,
        'prop': 'imageinfo', 'iiprop': 'url|extmetadata|size|mime|user', 'iiurlwidth': MAX_W,
    })
    pages = (data.get('query') or {}).get('pages') or {}
    for page in pages.values():
        if 'missing' in page or 'invalid' in page:
            continue
        info = (page.get('imageinfo') or [None])[0]
        if not info:
            continue
        mime = (info.get('mime') or '').lower()
        if not mime.startswith('image/') or mime == 'image/svg+xml':
            continue
        return page.get('title'), info
    return None, None


def search_titles(query: str, limit=10):
    data = api({'action': 'query', 'format': 'json', 'list': 'search', 'srsearch': query,
                'srnamespace': 6, 'srlimit': limit})
    return [h['title'] for h in data.get('query', {}).get('search', [])]


def usable_image(info, raw: bytes) -> Image.Image | None:
    try:
        im = Image.open(BytesIO(raw)).convert('RGB')
    except Exception:
        return None
    w, h = im.size
    if w < 400 or h < 250:
        return None
    if h < 80:  # thin strip
        return None
    if w / h > 8:  # ultra-wide strip
        return None
    if h / w > 3 and w < 500:
        return None
    if w > MAX_W:
        im = im.resize((MAX_W, int(h * MAX_W / w)), Image.Resampling.LANCZOS)
    return im


def save_from_candidates(rel: str, titles: list[str], extra_queries: list[str] | None = None) -> dict | None:
    tried = list(titles)
    if extra_queries:
        for q in extra_queries:
            for t in search_titles(q):
                if t not in tried:
                    tried.append(t)
    for title in tried:
        t, info = fetch_title(title)
        if not info:
            continue
        url = info.get('thumburl') or info.get('url')
        if not url:
            continue
        try:
            raw = get_bytes(url)
        except Exception as e:
            print('  dl fail', title, e)
            continue
        im = usable_image(info, raw)
        if im is None:
            print('  skip size', title, info.get('width'), info.get('height'))
            continue
        dest = ROOT / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        im.save(dest, 'JPEG', quality=JPEG_Q, optimize=True)
        meta = info.get('extmetadata') or {}
        artist = re.sub(r'<[^>]+>', '', (meta.get('Artist') or {}).get('value') or info.get('user') or 'unknown')
        lic = (meta.get('LicenseShortName') or {}).get('value') or 'see source'
        src = info.get('descriptionurl') or ''
        print('OK', rel, '<-', t, im.size)
        return {'file': rel, 'commons_title': t, 'source_url': src, 'license': lic, 'author': artist}
    print('FAIL', rel)
    return None


def patch_street_meta(text: str) -> str:
    """Replace streetView blocks per city with updated meta + keep img path."""
    for cid, meta in STREET_META.items():
        # Find city block's streetView object
        pattern = re.compile(
            rf"(    {cid}:\s*\{{.*?streetView:\s*\{{)(.*?)(\n      \}},)",
            re.S,
        )
        m = pattern.search(text)
        if not m:
            print('no streetView block for', cid)
            continue
        body = (
            f"\n        img: 'images/streets/{cid}.jpg',\n"
            f"        title: '{js_esc(meta['title'])}',\n"
            f"        titleEn: '{js_esc(meta['titleEn'])}',\n"
            f"        briefing: '{js_esc(meta['briefing'])}',\n"
            f"        briefingDe: '{js_esc(meta['briefingDe'])}'"
        )
        text = text[:m.start(2)] + body + text[m.end(2):]
    return text


def js_esc(s: str) -> str:
    return s.replace('\\', '\\\\').replace("'", "\\'")


def update_attribution(attrs: list[dict]):
    path = IMG / 'ATTRIBUTION.md'
    text = path.read_text(encoding='utf-8') if path.exists() else (
        '# Image attribution\n\nAll photos are from [Wikimedia Commons](https://commons.wikimedia.org/).\n\n'
        '| File | Source | License | Author |\n| --- | --- | --- | --- |\n'
    )
    for a in attrs:
        author = a['author'].replace('|', '/').replace('\n', ' ')[:120]
        lic = a['license'].replace('|', '/')[:80]
        title = a['commons_title']
        row = f"| `{a['file']}` | [{title}]({a['source_url']}) | {lic} | {author} |"
        pat = re.compile(rf"^\| `{re.escape(a['file'])}` \|.*$", re.M)
        if pat.search(text):
            text = pat.sub(row, text)
        else:
            # insert before trailing notes if any
            text = text.rstrip() + '\n' + row + '\n'
    path.write_text(text, encoding='utf-8')


def main():
    attrs = []
    # Streets
    for rel, titles in STREET_FILES.items():
        a = save_from_candidates(rel, titles)
        if a:
            attrs.append(a)
        time.sleep(0.05)

    # Food
    food_extra = {
        'images/food/altbier.jpg': ['Altbier Stange Düsseldorf', 'Düsseldorfer Altbier Glas'],
        'images/food/beelitzer-spargel.jpg': ['weißer Spargel Hollandaise', 'Spargel mit Kartoffeln'],
        'images/food/brezn.jpg': ['Laugenbrezel', 'Brezel Salz'],
        'images/food/koelsche-kaviar.jpg': ['Blutwurst Scheiben', 'Flönz Köln'],
        'images/food/luettje-lage.jpg': ['Lüttje Lage Hannover', 'Lüttje Lage Gläser'],
        'images/food/sanddorn.jpg': ['Sanddornfrüchte', 'Hippophae rhamnoides'],
        'images/food/schweinshaxe.jpg': ['Schweinshaxe Knödel', 'Schweinshaxn'],
        'images/food/senfrostbraten.jpg': ['Senfbraten Teller', 'Schweinebraten Senfkruste'],
        'images/food/dibbelabbes.jpg': ['Dibbelabbes', 'Dibbelabbes Pfanne'],
        'images/food/kaesespaetzle.jpg': ['Käsespätzle Röstzwiebeln Teller', 'Kässpätzle'],
        'images/food/spaetzle-and-kaesespaetzle.jpg': ['Käsespätzle Röstzwiebeln', 'Käsespätzle'],
        'images/food/lyonnaiser.jpg': ['Lyoner Wurst Aufschnitt', 'Fleischwurst Scheiben'],
    }
    for rel, titles in FOOD_FILES.items():
        a = save_from_candidates(rel, titles, food_extra.get(rel))
        if a:
            attrs.append(a)
        time.sleep(0.05)

    # Sights
    sight_extra = {
        'images/sights/fernsehturm-berlin.jpg': ['Berliner Fernsehturm', 'Fernsehturm Berlin Alexanderplatz'],
        'images/sights/fernsehturm.jpg': ['Fernsehturm Stuttgart', 'Stuttgarter Fernsehturm'],
        'images/sights/fuerstenzug.jpg': ['Fürstenzug Dresden', 'Procession of Princes mural'],
        'images/sights/heidelberger-schloss.jpg': ['Heidelberger Schloss', 'Heidelberg Castle ruins'],
        'images/sights/mainzer-fastnacht.jpg': ['Mainzer Rosenmontagszug', 'Fastnacht Mainz Umzug'],
        'images/sights/museumsinsel.jpg': ['Museumsinsel Berlin Bode-Museum', 'Museum Island Berlin'],
        'images/sights/reichstagsgebaeude.jpg': ['Reichstagsgebäude Berlin Fassade', 'Reichstag building exterior'],
        'images/sights/wartburg.jpg': ['Wartburg Eisenach Ansicht', 'Wartburg Castle hillside'],
        'images/sights/wilhelma.jpg': ['Wilhelma Stuttgart Maurischer Bau', 'Wilhelma Eingang'],
        'images/sights/zoo-leipzig.jpg': ['Zoo Leipzig Eingang', 'Leipzig Zoo'],
        'images/sights/zitadelle-petersberg.jpg': ['Zitadelle Petersberg Erfurt', 'Petersberg Citadel Erfurt'],
        'images/sights/voelklinger-huette.jpg': ['Völklinger Hütte Gesamtanlage', 'Völklinger Hütte Hochofen'],
        'images/sights/voelkerschlachtdenkmal.jpg': ['Völkerschlachtdenkmal Leipzig', 'Völkerschlachtdenkmal nah'],
        'images/sights/park-sanssouci.jpg': ['Park Sanssouci Schloss', 'Sanssouci terraces'],
        'images/sights/roter-faden.jpg': ['Roter Faden Hannover Linie', 'Roter Faden Pflaster'],
        'images/sights/holstentor.jpg': ['Holstentor Lübeck frontal', 'Holstentor Nahaufnahme'],
        'images/sights/kaiserdom-st-bartholomaeus.jpg': ['Frankfurter Dom Kaiserdom', 'Dom Frankfurt Turm'],
        'images/sights/thomaskirche.jpg': ['Thomaskirche Leipzig Fassade', 'Thomaskirche Leipzig'],
    }
    for rel, titles in SIGHT_FILES.items():
        a = save_from_candidates(rel, titles, sight_extra.get(rel))
        if a:
            attrs.append(a)
        time.sleep(0.05)

    update_attribution(attrs)

    # Patch streetView text in data.js
    data_path = ROOT / 'js' / 'data.js'
    text = data_path.read_text(encoding='utf-8')
    text2 = patch_street_meta(text)
    data_path.write_text(text2, encoding='utf-8')
    print('patched streetView meta; attrs', len(attrs))

    # Ensure fernsehturm-stuttgart override exists if referenced
    # Check data references for fernsehturm paths
    for m in re.finditer(r"img: '(images/sights/fernsehturm[^']*)'", text2):
        p = ROOT / m.group(1)
        print('fernsehturm ref', m.group(1), 'exists', p.exists(), 'size', p.stat().st_size if p.exists() else 0)


if __name__ == '__main__':
    main()
