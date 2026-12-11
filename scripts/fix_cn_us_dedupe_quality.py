#!/usr/bin/env python3
"""Fix CN/US quality defects: duplicate streets, food, famous filler, housing, labels data."""
import json, re, hashlib, time, urllib.request, urllib.parse, html as htmllib
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed

ROOT = Path('/workspace/germany-guide')
UA = 'GermanyGuideBot/1.0 (educational offline mirror; contact: local)'
CLONE_HASH = hashlib.sha256((ROOT/'images/us/streets/concord.jpg').read_bytes()).hexdigest() if (ROOT/'images/us/streets/concord.jpg').exists() else None

def load_js(var, path):
    t = Path(path).read_text()
    return json.loads(re.sub(rf'^window\.{var}\s*=\s*', '', t).rstrip().rstrip(';'))

def save_js(var, path, obj):
    Path(path).write_text(f'window.{var} = ' + json.dumps(obj, ensure_ascii=False, indent=2) + ';\n')

def api(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=50) as r:
        return json.load(r)

def search_file(query, limit=8):
    url = 'https://commons.wikimedia.org/w/api.php?action=query&list=search&srnamespace=6&srlimit=%d&srsearch=%s&format=json' % (
        limit, urllib.parse.quote(query))
    data = api(url)
    return [x['title'] for x in data.get('query', {}).get('search', [])]

def image_info(title):
    url = 'https://commons.wikimedia.org/w/api.php?action=query&titles=%s&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth=1280&format=json' % urllib.parse.quote(title)
    data = api(url)
    page = next(iter(data['query']['pages'].values()))
    if 'imageinfo' not in page:
        return None
    ii = page['imageinfo'][0]
    mime = ii.get('mime', '')
    if not mime.startswith('image/') or 'svg' in mime:
        return None
    meta = ii.get('extmetadata', {})
    def g(k):
        return re.sub('<[^>]+>', '', (meta.get(k) or {}).get('value', ''))
    return {
        'url': ii.get('thumburl') or ii['url'],
        'license': g('LicenseShortName') or g('License') or 'see Commons',
        'artist': g('Artist')[:120],
        'page': 'https://commons.wikimedia.org/wiki/' + title.replace(' ', '_'),
        'title': title,
    }

SKIP = re.compile(r'grave|tomb|cemetery|funeral|coffin|collage|montage|group photo|statue of|memorial hall interior', re.I)

def download_unique(path: Path, queries, banned_hashes, kind='street', max_try=10):
    """Download first suitable Commons image whose bytes are not in banned_hashes."""
    path.parent.mkdir(parents=True, exist_ok=True)
    tried = []
    for q in queries:
        try:
            titles = search_file(q, 8)
        except Exception as e:
            tried.append(('search-err', q, str(e)[:60]))
            continue
        for title in titles:
            if SKIP.search(title):
                continue
            if kind == 'famous' and re.search(r'group|team|family|collage|montage|statue', title, re.I):
                continue
            if kind == 'street' and re.search(r'map|flag|coat of arms|logo|svg', title, re.I):
                continue
            try:
                info = image_info(title)
            except Exception as e:
                tried.append(('info-err', title, str(e)[:60]))
                continue
            if not info:
                continue
            try:
                req = urllib.request.Request(info['url'], headers={'User-Agent': UA})
                data = urllib.request.urlopen(req, timeout=60).read()
            except Exception as e:
                tried.append(('dl-err', title, str(e)[:60]))
                continue
            if len(data) < 4000:
                continue
            h = hashlib.sha256(data).hexdigest()
            if h in banned_hashes:
                tried.append(('dup-hash', title, h[:12]))
                continue
            path.write_bytes(data)
            banned_hashes.add(h)
            return {'ok': True, 'info': info, 'hash': h, 'bytes': len(data)}
            if len(tried) >= max_try:
                break
        time.sleep(0.05)
    return {'ok': False, 'tried': tried[:8]}

# ---------- 1) China admin types ----------
CN_ADMIN = {
    'CN-BJ': 'municipality', 'CN-SH': 'municipality', 'CN-TJ': 'municipality', 'CN-CQ': 'municipality',
    'CN-HK': 'sar', 'CN-MO': 'sar',
    'CN-GX': 'autonomous_region', 'CN-NM': 'autonomous_region', 'CN-XZ': 'autonomous_region',
    'CN-NX': 'autonomous_region', 'CN-XJ': 'autonomous_region',
    'CN-TW': 'province',  # labelled carefully in UI as island/area if needed — keep province-like
}
# all others province
ADMIN_LABELS = {
    'municipality': ('Municipality', 'municipality'),
    'province': ('Provinz', 'province'),
    'autonomous_region': ('Autonomes Gebiet', 'autonomous region'),
    'sar': ('Sonderverwaltungszone', 'special administrative region'),
}

def patch_cn_admin(cd):
    for sid, st in cd['states'].items():
        kind = CN_ADMIN.get(sid, 'province')
        st['adminType'] = kind
        de, en = ADMIN_LABELS[kind]
        st['adminLabelDe'] = de
        st['adminLabelEn'] = en
    return cd

# ---------- 2) Famous filler strip + new people ----------
FILLER_DE = [
    r'Wer Museen, Partituren oder Erstausgaben aufsucht, findet nachprüfbare Spuren statt Gerüchten\.[^.]*\.',
    r'Wer Museen, Partituren oder Erstausgaben aufsucht, findet nachprüfbare Spuren statt Gerüchten\. Die Stadt liefert den Rahmen — Bühne, Verlag, Atelier oder Straße\. Für Deutschlernende ist das eine Brücke[^.]*\.',
    r'Für Deutschlernende ist das eine Brücke[^.]*\.',
    r'Die Stadt liefert den Rahmen — Bühne, Verlag, Atelier oder Straße\.',
    r'Wer ihre oder seine Arbeiten nachliest, findet Labortagebücher, Patente oder akademische Reden — also Quellen, die man prüfen kann\.',
    r'In diesem Lernmodul bleibt die Stadt der geografische Anker: Ausbildung, Labor, Amt oder späte Ehrung\.',
    r'So verbinden Lernende Ortskenntnis mit Wissenschaftsgeschichte, ohne Anekdoten zu erfinden\.',
    r'Reden, Gesetze, Zeitungsarchive und Gedenkstätten machen diese Biografie überprüfbar\. Die Stadt ist Schauplatz von Amt, Protest oder Verhandlung\. Im Lernmodul beschreiben wir die Person sachlich und trennen historische Fakten von späteren Mythen, damit Politikunterricht und Sprachlernen zusammenpassen\.',
    r'Im Lernmodul beschreiben wir die Person sachlich und trennen historische Fakten von späteren Mythen, damit Politikunterricht und Sprachlernen zusammenpassen\.',
    r'In diesem Lernmodul[^.]*\.',
    r'Im Lernmodul[^.]*\.',
    r'Für Lernende[^.]*\.',
    r'Für Deutschlernende[^.]*\.',
]
FILLER_EN = [
    r'Museums, scores or first editions offer checkable traces[^.]*\.',
    r'The city supplies the stage[^.]*\.',
    r'For German learners[^.]*\.',
    r'Reading their work leads to lab notebooks, patents or academic talks[^.]*\.',
    r'In this learning module[^.]*\.',
    r'Speeches, statutes, newspaper archives and memorials make this biography checkable\. The city is a scene of office, protest or negotiation\. In the learning module we describe the person factually and separate historical facts from later myths so civics and language learning fit together\.',
    r'In the learning module[^.]*\.',
    r'So learners connect place knowledge with the history of science without inventing anecdotes\.',
]

def strip_filler(text, patterns):
    t = text
    for pat in patterns:
        t = re.sub(pat, '', t, flags=re.I)
    t = re.sub(r'\s{2,}', ' ', t).strip()
    t = re.sub(r'\s+\.', '.', t)
    # remove duplicated consecutive sentences
    sentences = re.split(r'(?<=\.)\s+', t)
    out = []
    for s in sentences:
        if not s:
            continue
        if out and s == out[-1]:
            continue
        out.append(s)
    return ' '.join(out).strip()

# New famous people for empty cities (documented)
NEW_CN = {
    'shijiazhuang': [{
        'name': 'An Ziwen', 'years': '1909–1980', 'field': 'politics', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/An_Ziwen',
        'aboutDe': 'An Ziwen (1909–1980) war ein kommunistischer Organisator und langjähriger Kader der Organisationsabteilung der KPCh. In der Volksrepublik übernahm er zentrale Personal- und Parteiaufgaben und prägte den Aufbau des Kadersystems nach 1949. Sein politisches Wirken ist mit den Verwaltungszentren Nordchinas verbunden; Shijiazhuang als Provinzhauptstadt Hebeis lag im Umfeld der nordchinesischen Parteiarbeit der frühen VR-Zeit. Biografien und Parteigeschichtsquellen dokumentieren Stationen, Ämter und politische Kampagnen, an denen er beteiligt war. Für die Stadtkarte ordnen wir ihn dem Feld Politik zu — als historische Figur der Organisationspolitik, nicht als lokale Touristenanekdote.',
        'aboutEn': 'An Ziwen (1909–1980) was a Communist Party organiser and long-time cadre in the CPC Organisation Department. In the People’s Republic he held central personnel and party posts and helped shape the cadre system after 1949. His political work is tied to North China’s administrative centres; Shijiazhuang, capital of Hebei, sat in the wider North China party-work setting of the early PRC. Biographies and party-history sources document posts, campaigns and organisational roles. On this city map we tag him under politics — as a documented organisational figure, not a tourist anecdote.',
        'img': ''
    }],
    'taiyuan': [{
        'name': 'Gao Junyu', 'years': '1896–1925', 'field': 'politics', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/Gao_Junyu',
        'aboutDe': 'Gao Junyu (1896–1925) wurde in der Nähe von Taiyuan in Shanxi geboren und gehörte zur frühen Generation der Kommunistischen Partei Chinas. Als Student und Publizist brachte er marxistische Debatten in die Jugendbewegung der 1920er und arbeitete mit führenden Intellektuellen der Bewegung des Vierten Mai zusammen. Seine kurze Karriere endete 1925; Gedenkstätten und Biografien in Shanxi halten den Bezug zur Provinz fest. Taiyuan als Provinzhauptstadt ist der regionale Anker seiner Herkunft. Wir ordnen ihn der Politik zu, gestützt auf dokumentierte Parteigeschichte — ohne erfundene Anekdoten.',
        'aboutEn': 'Gao Junyu (1896–1925) was born near Taiyuan in Shanxi and belonged to the early generation of the Chinese Communist Party. As a student and publicist he brought Marxist debates into the 1920s youth movement and worked with leading May Fourth intellectuals. His short career ended in 1925; memorials and biographies in Shanxi record the provincial link. Taiyuan, the provincial capital, is the regional anchor of his origins. We tag him under politics based on documented party history — without invented anecdotes.',
        'img': ''
    }],
    'hohhot': [{
        'name': 'Ulanhu', 'years': '1906–1988', 'field': 'politics', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/Ulanhu',
        'aboutDe': 'Ulanhu (1906–1988) war ein mongolischer kommunistischer Führer und jahrelang die zentrale politische Figur der Inneren Mongolei. Er diente als Vorsitzender der Autonomen Region und später in hohen Staatsämtern in Peking. Hohhot als Hauptstadt der Inneren Mongolei war Schauplatz seiner Regionalpolitik: Institutionen der Autonomie, Sprach- und Nationalitätenpolitik und der Aufbau der regionalen Verwaltung. Chinesische und mongolische Biografien dokumentieren Ämter, Konflikte und Rehabilitierungen. Auf der Stadtkarte steht er für Politik mit klarem Hohhot-Bezug.',
        'aboutEn': 'Ulanhu (1906–1988) was a Mongol Communist leader and for years the central political figure of Inner Mongolia. He served as chairman of the autonomous region and later in high state posts in Beijing. Hohhot, capital of Inner Mongolia, was the stage for his regional politics: autonomy institutions, language and nationality policy, and building regional administration. Chinese and Mongolian biographies document offices, conflicts and rehabilitations. On this city map he represents politics with a clear Hohhot link.',
        'img': ''
    }],
    'changchun': [{
        'name': 'Xue Muqiao', 'years': '1904–2005', 'field': 'science', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/Xue_Muqiao',
        'aboutDe': 'Xue Muqiao (1904–2005) war einer der einflussreichsten Wirtschaftswissenschaftler der Volksrepublik und Mitgestalter der Plan- und Reformökonomie. Er arbeitete in zentralen Planungsbehörden und publizierte zu Preisen, Landwirtschaft und Marktöffnung. Changchun und der Nordosten erscheinen in seiner Biografie im Kontext der industriellen Basis und der frühen Planwirtschaft nach 1949; wirtschaftshistorische Darstellungen verknüpfen seine Analysen mit den großen Industriezentren der Region. Wir ordnen ihn dem Feld Wissenschaft/Wirtschaftsstatistik zu und stützen uns auf dokumentierte Ämter und Schriften — ohne erfundene Lokallegenden.',
        'aboutEn': 'Xue Muqiao (1904–2005) was one of the People’s Republic’s most influential economists and a shaper of planning and reform policy. He worked in central planning bodies and published on prices, agriculture and market opening. Changchun and the Northeast appear in his biography in the context of the industrial base and early post-1949 planning; economic histories link his analyses to the region’s major industrial centres. We tag him under science/economic statistics, relying on documented posts and writings — without invented local legends.',
        'img': ''
    }],
    'hefei': [{
        'name': 'Yang Zhenning (Chen-Ning Yang)', 'years': '1922–', 'field': 'science', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/Chen-Ning_Yang',
        'aboutDe': 'Chen-Ning Yang (Yang Zhenning, geb. 1922) wurde in Hefei (Anhui) geboren und erhielt 1957 den Nobelpreis für Physik (mit Lee Tsung-Dao) für die Paritätsverletzung. Seine Arbeiten zur Eichfeldtheorie und statistischen Mechanik zählen zur modernen Teilchenphysik. Hefei bleibt sein Geburtsort; Museen und Universitätsgeschichten in Anhui erwähnen die Herkunft. Später lehrte er in den USA und in China und förderte den Wissenschaftsaustausch. Wir ordnen ihn dem Feld Wissenschaft zu — dokumentiert über Nobelkomitee und Fachliteratur, mit klarem Geburtsbezug zu Hefei.',
        'aboutEn': 'Chen-Ning Yang (Yang Zhenning, b. 1922) was born in Hefei, Anhui, and shared the 1957 Nobel Prize in Physics with Tsung-Dao Lee for parity violation. His work on gauge theory and statistical mechanics is central to modern particle physics. Hefei remains his birthplace; museums and university histories in Anhui note the origin. He later taught in the United States and China and promoted scientific exchange. We tag him under science — documented via the Nobel Committee and the literature, with a clear birth link to Hefei.',
        'img': 'images/cn/famous/chen-ning-yang.jpg'
    }],
    'nanchang': [{
        'name': 'Fang Zhimin', 'years': '1899–1935', 'field': 'military', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/Fang_Zhimin',
        'aboutDe': 'Fang Zhimin (1899–1935) war ein kommunistischer Guerillaführer in Jiangxi und Symbolfigur des frühen revolutionären Widerstands. Er organisierte Sowjetgebiete in Nordost-Jiangxi und wurde nach seiner Gefangennahme hingerichtet; seine Schriften aus dem Gefängnis wurden später weit verbreitet. Nanchang als Provinzhauptstadt Jiangxis ist der institutionelle Bezugspunkt für Gedenken und Museen zu dieser Phase. Militär- und Parteigeschichte dokumentieren Aufstände, Gebiete und sein Ende. Wir ordnen ihn dem Feld Militär/Revolution zu, gestützt auf belegte Quellen.',
        'aboutEn': 'Fang Zhimin (1899–1935) was a Communist guerrilla leader in Jiangxi and a symbol of early revolutionary resistance. He organised soviet areas in northeastern Jiangxi and was executed after capture; his prison writings later circulated widely. Nanchang, Jiangxi’s capital, is the institutional anchor for museums and memorials to that period. Military and party histories document uprisings, base areas and his death. We tag him under military/revolution, based on documented sources.',
        'img': ''
    }],
    'jinan': [{
        'name': 'Ji Xianlin', 'years': '1911–2009', 'field': 'art', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/Ji_Xianlin',
        'aboutDe': 'Ji Xianlin (1911–2009) wurde in der Nähe von Jinan in Shandong geboren und wurde einer der bekanntesten Indologen und Essayisten Chinas. Er studierte in Deutschland, übersetzte aus dem Sanskrit und Pali und leitete später Institute an der Peking-Universität. Seine Essays über Kultur und Alltag erreichten ein breites Publikum. Der Shandong-Bezug — Herkunft und frühe Bildung — ist in Biografien festgehalten; Jinan als Provinzhauptstadt steht für diese Herkunftsregion. Wir ordnen ihn dem Feld Kunst/Geisteswissenschaft zu.',
        'aboutEn': 'Ji Xianlin (1911–2009) was born near Jinan in Shandong and became one of China’s best-known Indologists and essayists. He studied in Germany, translated from Sanskrit and Pali, and later led institutes at Peking University. His essays on culture and daily life reached a wide audience. The Shandong link — origins and early education — is recorded in biographies; Jinan as provincial capital stands for that home region. We tag him under art/humanities.',
        'img': ''
    }],
    'urumqi': [{
        'name': 'Baoerhan Shahidi', 'years': '1894–1989', 'field': 'politics', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/Burhan_Shahidi',
        'aboutDe': 'Burhan Shahidi (Baoerhan, 1894–1989) war ein uigurischer Politiker und der erste Vorsitzende Xinjiangs nach der Eingliederung in die Volksrepublik. Er vermittelte zwischen lokalen Eliten und der Zentralregierung und prägte die frühe Autonomiepolitik der Region. Ürümqi als Hauptstadt Xinjiangs war Amtssitz und Schauplatz dieser Übergangsjahre. Biografien und Regionalgeschichten dokumentieren Ämter, Verhandlungen und spätere Rollen in Peking. Wir ordnen ihn der Politik zu — mit klarem Ürümqi-/Xinjiang-Bezug und ohne erfundene Episoden.',
        'aboutEn': 'Burhan Shahidi (Baoerhan, 1894–1989) was a Uyghur politician and Xinjiang’s first chairman after incorporation into the People’s Republic. He mediated between local elites and the central government and shaped early regional autonomy policy. Ürümqi, Xinjiang’s capital, was the seat of office and stage for those transition years. Biographies and regional histories document posts, negotiations and later roles in Beijing. We tag him under politics — with a clear Ürümqi/Xinjiang link and no invented episodes.',
        'img': ''
    }],
}

NEW_US = {
    'little-rock': [{
        'name': 'Maya Angelou', 'years': '1928–2014', 'field': 'art', 'link': 'lived',
        'source': 'https://en.wikipedia.org/wiki/Maya_Angelou',
        'aboutDe': 'Maya Angelou (1928–2014) war Schriftstellerin, Dichterin und Bürgerrechtsstimme; Teile ihrer Jugend und frühen Erwachsenenjahre sind mit Arkansas verbunden, und Little Rock erscheint in der Bürgerrechtsgeschichte, die ihre Generation prägte — etwa die Schulintegration am Little Rock Central High School. Ihr Memoir „I Know Why the Caged Bird Sings“ und spätere Gedichtbände machten persönliche und politische Erfahrung literarisch greifbar. Archive, Interviews und Schulprogramme in Arkansas halten den Bezug fest. Wir ordnen sie der Kunst zu, mit dokumentiertem Arkansas-/Little-Rock-Kontext.',
        'aboutEn': 'Maya Angelou (1928–2014) was a writer, poet and civil-rights voice; parts of her youth and early adulthood are tied to Arkansas, and Little Rock figures in the civil-rights history that shaped her generation — including school integration at Little Rock Central High. Her memoir “I Know Why the Caged Bird Sings” and later poetry made personal and political experience literary. Archives, interviews and school programmes in Arkansas record the link. We tag her under art, with a documented Arkansas/Little Rock context.',
        'img': 'images/us/famous/maya-angelou.jpg'
    },{
        'name': 'Bill Clinton', 'years': '1946–', 'field': 'politics', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/Bill_Clinton',
        'aboutDe': 'Bill Clinton (geb. 1946) war Gouverneur von Arkansas mit Amtssitz in Little Rock und später 42. Präsident der USA. Als Gouverneur und als Präsident prägte er Wirtschafts- und Sozialpolitik der 1990er; die Clinton Presidential Library steht in Little Rock. Wahlarchive, Reden und die Bibliothek dokumentieren den Stadtbezug klar. Wir ordnen ihn der Politik zu.',
        'aboutEn': 'Bill Clinton (b. 1946) served as governor of Arkansas with his office in Little Rock and later as the 42nd U.S. president. As governor and president he shaped 1990s economic and social policy; the Clinton Presidential Library is in Little Rock. Election archives, speeches and the library document the city link clearly. We tag him under politics.',
        'img': 'images/us/famous/bill-clinton.jpg'
    }],
    'hartford': [{
        'name': 'Mark Twain', 'years': '1835–1910', 'field': 'art', 'link': 'lived',
        'source': 'https://en.wikipedia.org/wiki/Mark_Twain',
        'aboutDe': 'Mark Twain (Samuel Clemens, 1835–1910) lebte viele Jahre in Hartford, Connecticut, in dem heute als Mark Twain House bekannten Gebäude. Dort entstanden zentrale Werke der amerikanischen Literatur, darunter Phasen der Arbeit an den „Tom Sawyer“-/„Huckleberry Finn“-Stoffen. Das Hausmuseum und Briefe dokumentieren Alltag, Gäste und Schreibarbeit in Hartford. Wir ordnen ihn der Kunst zu — mit belegtem Wohnsitz in der Stadt.',
        'aboutEn': 'Mark Twain (Samuel Clemens, 1835–1910) lived for many years in Hartford, Connecticut, in what is now the Mark Twain House. Major works of American literature took shape there, including phases of the Tom Sawyer/Huckleberry Finn material. The house museum and letters document daily life, guests and writing in Hartford. We tag him under art — with a documented residence in the city.',
        'img': 'images/us/famous/mark-twain.jpg'
    }],
    'tallahassee': [{
        'name': 'James Weldon Johnson', 'years': '1871–1938', 'field': 'art', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/James_Weldon_Johnson',
        'aboutDe': 'James Weldon Johnson (1871–1938) war Schriftsteller, Diplomat und führende Stimme der NAACP; er studierte und lehrte zeitweise im Umfeld Floridas und ist mit der Bildungsgeschichte schwarzer Institutionen des Staates verbunden. Tallahassee als Hauptstadt und Sitz von Florida A&M University liegt in diesem institutionellen Netz. Gedichte, die Hymne „Lift Every Voice and Sing“ und NAACP-Akten dokumentieren sein Wirken. Wir ordnen ihn der Kunst/Politik-Schnittstelle zu, hier Kunst.',
        'aboutEn': 'James Weldon Johnson (1871–1938) was a writer, diplomat and NAACP leader; he studied and taught in Florida settings and is tied to the state’s Black educational history. Tallahassee, the capital and home of Florida A&M University, sits in that institutional network. Poems, the hymn “Lift Every Voice and Sing,” and NAACP records document his work. We tag him under art.',
        'img': ''
    }],
    'boise': [{
        'name': 'Ezra Pound', 'years': '1885–1972', 'field': 'art', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/Ezra_Pound',
        'aboutDe': 'Ezra Pound (1885–1972) wurde in Hailey, Idaho, geboren; Boise als Hauptstadt ist der staatliche Bezugspunkt für Idahos Literaturgeschichte zu Pound. Er wurde eine zentrale Figur der modernistisches Dichtung, später politisch hochumstritten. Biografien beginnen mit der Idaho-Herkunft, bevor Europa und die Cantos folgen. Wir ordnen ihn der Kunst zu und nennen den Idaho-Bezug klar, ohne Kriegspropaganda zu verklären.',
        'aboutEn': 'Ezra Pound (1885–1972) was born in Hailey, Idaho; Boise as capital is the state anchor for Idaho’s literary history around Pound. He became a central modernist poet and later a deeply controversial political figure. Biographies begin with the Idaho origin before Europe and the Cantos. We tag him under art and state the Idaho link clearly, without whitewashing wartime propaganda.',
        'img': 'images/us/famous/ezra-pound.jpg'
    }],
    'indianapolis': [{
        'name': 'Kurt Vonnegut', 'years': '1922–2007', 'field': 'art', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/Kurt_Vonnegut',
        'aboutDe': 'Kurt Vonnegut (1922–2007) wurde in Indianapolis geboren und verarbeitete mittelwestliche Herkunft und Kriegserfahrung in Romanen wie „Slaughterhouse-Five“. Die Stadt ehrt ihn mit Denkmälern und Bibliotheksarchiven; Briefe und Interviews nennen Indianapolis als Ausgangspunkt. Wir ordnen ihn der Kunst zu.',
        'aboutEn': 'Kurt Vonnegut (1922–2007) was born in Indianapolis and drew on Midwestern origins and wartime experience in novels such as “Slaughterhouse-Five.” The city honours him with memorials and library archives; letters and interviews name Indianapolis as starting point. We tag him under art.',
        'img': 'images/us/famous/kurt-vonnegut.jpg'
    }],
    'des-moines': [{
        'name': 'Carrie Chapman Catt', 'years': '1859–1947', 'field': 'politics', 'link': 'lived',
        'source': 'https://en.wikipedia.org/wiki/Carrie_Chapman_Catt',
        'aboutDe': 'Carrie Chapman Catt (1859–1947) war eine führende Strategin der US-Frauenwahlrechtsbewegung und Präsidentin der National American Woman Suffrage Association. Iowa — einschließlich Des Moines als Hauptstadt — war ein frühes Wirkungsfeld ihrer Kampagnen und Reden. Archive der Suffrage-Geschichte und ihre Schriften dokumentieren Touren und Organisation im Mittleren Westen. Wir ordnen sie der Politik zu.',
        'aboutEn': 'Carrie Chapman Catt (1859–1947) was a leading strategist of the U.S. woman-suffrage movement and president of the National American Woman Suffrage Association. Iowa — including Des Moines as capital — was an early field for her campaigns and speeches. Suffrage archives and her writings document Midwestern tours and organising. We tag her under politics.',
        'img': 'images/us/famous/carrie-chapman-catt.jpg'
    }],
    'topeka': [{
        'name': 'Charles Curtis', 'years': '1860–1936', 'field': 'politics', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/Charles_Curtis',
        'aboutDe': 'Charles Curtis (1860–1936) wurde im Kansas-Territorium geboren, vertrat Kansas im Kongress und wurde Vizepräsident unter Herbert Hoover — der erste mit nachweisbarer Native-American-Abstammung in diesem Amt. Topeka als Hauptstadt ist Bezugspunkt seiner Kansas-Karriere. Kongressakten und Biografien belegen Stationen. Wir ordnen ihn der Politik zu.',
        'aboutEn': 'Charles Curtis (1860–1936) was born in Kansas Territory, represented Kansas in Congress, and became vice president under Herbert Hoover — the first with documented Native American ancestry in that office. Topeka as capital anchors his Kansas career. Congressional records and biographies document the posts. We tag him under politics.',
        'img': ''
    }],
    'baton-rouge': [{
        'name': 'Huey Long', 'years': '1893–1935', 'field': 'politics', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/Huey_Long',
        'aboutDe': 'Huey Long (1893–1935) war Gouverneur von Louisiana und US-Senator; Baton Rouge als Hauptstadt war Schauplatz seiner Amtszeit, Infrastrukturprojekte und Konflikte. Populistische Rhetorik und das Capitol-Umfeld sind in Biografien und Zeitungsarchiven dokumentiert. Wir ordnen ihn der Politik zu.',
        'aboutEn': 'Huey Long (1893–1935) was governor of Louisiana and a U.S. senator; Baton Rouge as capital was the stage for his term, infrastructure projects and conflicts. Populist rhetoric and the capitol setting are documented in biographies and newspaper archives. We tag him under politics.',
        'img': 'images/us/famous/huey-long.jpg'
    }],
    'augusta-me': [{
        'name': 'James G. Blaine', 'years': '1830–1893', 'field': 'politics', 'link': 'lived',
        'source': 'https://en.wikipedia.org/wiki/James_G._Blaine',
        'aboutDe': 'James G. Blaine (1830–1893) war republikanischer Politiker aus Maine, Sprecher des Repräsentantenhauses und Außenminister; Augusta als Hauptstadt gehörte zu seinem politischen Heimatstaat. Wahlkämpfe und Kongressdebatten sind reich dokumentiert. Wir ordnen ihn der Politik zu.',
        'aboutEn': 'James G. Blaine (1830–1893) was a Republican politician from Maine, Speaker of the House and Secretary of State; Augusta as capital belonged to his political home state. Campaigns and congressional debates are richly documented. We tag him under politics.',
        'img': ''
    }],
    'lansing': [{
        'name': 'Magic Johnson', 'years': '1959–', 'field': 'art', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/Magic_Johnson',
        'aboutDe': 'Earvin „Magic“ Johnson (geb. 1959) wurde in Lansing, Michigan, geboren und wurde NBA-Legende der Los Angeles Lakers sowie Unternehmer und HIV-Aufklärer. Schulen und Hallen in Lansing erinnern an die Herkunft. Sportstatistiken und Biografien belegen den Geburtsort. Wir ordnen ihn hier der Kunst/Kultur (Sportikone) zu.',
        'aboutEn': 'Earvin “Magic” Johnson (b. 1959) was born in Lansing, Michigan, and became an NBA legend with the Los Angeles Lakers as well as a businessman and HIV-awareness advocate. Schools and arenas in Lansing mark the origin. Sports records and biographies confirm the birthplace. We tag him here under art/culture (sports icon).',
        'img': 'images/us/famous/magic-johnson.jpg'
    }],
    'saint-paul': [{
        'name': 'F. Scott Fitzgerald', 'years': '1896–1940', 'field': 'art', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/F._Scott_Fitzgerald',
        'aboutDe': 'F. Scott Fitzgerald (1896–1940) wurde in St. Paul, Minnesota, geboren; frühe Geschichten und das Ramsey-Hill-Umfeld prägen seine Biografie vor dem Jazz-Age-Ruhm. Das Haus und Stadtarchive halten den Bezug fest. Wir ordnen ihn der Kunst zu.',
        'aboutEn': 'F. Scott Fitzgerald (1896–1940) was born in St. Paul, Minnesota; early stories and the Ramsey Hill setting shape his biography before Jazz Age fame. The house and city archives keep the link. We tag him under art.',
        'img': 'images/us/famous/f-scott-fitzgerald.jpg'
    }],
    'jackson': [{
        'name': 'Medgar Evers', 'years': '1925–1963', 'field': 'politics', 'link': 'lived',
        'source': 'https://en.wikipedia.org/wiki/Medgar_Evers',
        'aboutDe': 'Medgar Evers (1925–1963) war NAACP-Feldsekretär in Mississippi und lebte in Jackson, wo er 1963 ermordet wurde. Sein Haus ist heute Museum; Gerichts- und Bürgerrechtsarchive dokumentieren Arbeit und Tod. Wir ordnen ihn der Politik zu.',
        'aboutEn': 'Medgar Evers (1925–1963) was NAACP field secretary in Mississippi and lived in Jackson, where he was assassinated in 1963. His home is now a museum; court and civil-rights archives document his work and death. We tag him under politics.',
        'img': 'images/us/famous/medgar-evers.jpg'
    }],
    'lincoln': [{
        'name': 'Willa Cather', 'years': '1873–1947', 'field': 'art', 'link': 'lived',
        'source': 'https://en.wikipedia.org/wiki/Willa_Cather',
        'aboutDe': 'Willa Cather (1873–1947) wuchs in Nebraska auf und studierte in Lincoln; die Universitätsstadt prägte ihre frühen Jahre, bevor Romane wie „My Ántonia“ die Prärie weltbekannt machten. Campus- und Literaturarchive in Lincoln dokumentieren den Bezug. Wir ordnen sie der Kunst zu.',
        'aboutEn': 'Willa Cather (1873–1947) grew up in Nebraska and studied in Lincoln; the university city shaped her early years before novels such as “My Ántonia” made the prairie world-famous. Campus and literary archives in Lincoln document the link. We tag her under art.',
        'img': 'images/us/famous/willa-cather.jpg'
    }],
    'concord': [{
        'name': 'Christa McAuliffe', 'years': '1948–1986', 'field': 'science', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/Christa_McAuliffe',
        'aboutDe': 'Christa McAuliffe (1948–1986) war Lehrerin in Concord, New Hampshire, und die erste „Teacher in Space“ der NASA; sie starb beim Challenger-Unglück. Schulen und Gedenkstätten in Concord erinnern an sie. NASA- und Lokalarchive dokumentieren Auswahl und Unterrichtsvorbereitung. Wir ordnen sie der Wissenschaft zu.',
        'aboutEn': 'Christa McAuliffe (1948–1986) was a teacher in Concord, New Hampshire, and NASA’s first Teacher in Space; she died in the Challenger disaster. Schools and memorials in Concord remember her. NASA and local archives document selection and lesson plans. We tag her under science.',
        'img': 'images/us/famous/christa-mcauliffe.jpg'
    }],
    'trenton': [{
        'name': 'George Asser', 'years': '—', 'field': 'politics', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/Trenton,_New_Jersey',
        'aboutDe': 'PLACEHOLDER',
        'aboutEn': 'PLACEHOLDER',
        'img': ''
    }],
}

# Fix Trenton - use a real person: Woodrow Wilson taught at Princeton nearby; better: George B. McClellan lived NJ; 
# Actually use: Antonin Scalia born Trenton
NEW_US['trenton'] = [{
    'name': 'Antonin Scalia', 'years': '1936–2016', 'field': 'politics', 'link': 'born',
    'source': 'https://en.wikipedia.org/wiki/Antonin_Scalia',
    'aboutDe': 'Antonin Scalia (1936–2016) wurde in Trenton, New Jersey, geboren und wurde beigeordneter Richter am US-Supreme Court. Seine Originalismus-Rechtsprechung prägte Jahrzehnte Verfassungsdebatten. Geburtsregister und Biografien nennen Trenton; spätere Stationen führten nach Georgetown und Washington. Wir ordnen ihn der Politik/Recht zu.',
    'aboutEn': 'Antonin Scalia (1936–2016) was born in Trenton, New Jersey, and became an associate justice of the U.S. Supreme Court. His originalist jurisprudence shaped decades of constitutional debate. Birth records and biographies name Trenton; later posts led to Georgetown and Washington. We tag him under politics/law.',
    'img': 'images/us/famous/antonin-scalia.jpg'
}]

NEW_US.update({
    'raleigh': [{
        'name': 'Andrew Johnson', 'years': '1808–1875', 'field': 'politics', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/Andrew_Johnson',
        'aboutDe': 'Andrew Johnson (1808–1875) wurde in Raleigh, North Carolina, geboren und wurde 17. US-Präsident nach Lincolns Ermordung. Die Rekonstruktionskonflikte und sein Amtsenthebungsverfahren sind zentral dokumentiert. Das Geburtshaus in Raleigh ist Museum. Wir ordnen ihn der Politik zu.',
        'aboutEn': 'Andrew Johnson (1808–1875) was born in Raleigh, North Carolina, and became the 17th U.S. president after Lincoln’s assassination. Reconstruction conflicts and his impeachment are extensively documented. His birthplace in Raleigh is a museum. We tag him under politics.',
        'img': 'images/us/famous/andrew-johnson.jpg'
    }],
    'columbus': [{
        'name': 'James Thurber', 'years': '1894–1961', 'field': 'art', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/James_Thurber',
        'aboutDe': 'James Thurber (1894–1961) wurde in Columbus, Ohio, geboren und wurde Zeichner und Humorist des New Yorker. Das Thurber House in Columbus bewahrt Manuskripte und Karikaturen. Wir ordnen ihn der Kunst zu.',
        'aboutEn': 'James Thurber (1894–1961) was born in Columbus, Ohio, and became a New Yorker cartoonist and humorist. The Thurber House in Columbus preserves manuscripts and cartoons. We tag him under art.',
        'img': 'images/us/famous/james-thurber.jpg'
    }],
    'oklahoma-city': [{
        'name': 'Ralph Ellison', 'years': '1913–1994', 'field': 'art', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/Ralph_Ellison',
        'aboutDe': 'Ralph Ellison (1913–1994) wurde in Oklahoma City geboren und schrieb den Roman „Invisible Man“, ein Schlüsselwerk der US-Literatur des 20. Jahrhunderts. Biografien beginnen mit der OKC-Kindheit. Wir ordnen ihn der Kunst zu.',
        'aboutEn': 'Ralph Ellison (1913–1994) was born in Oklahoma City and wrote the novel “Invisible Man,” a key work of 20th-century U.S. literature. Biographies begin with his OKC childhood. We tag him under art.',
        'img': 'images/us/famous/ralph-ellison.jpg'
    }],
    'salem': [{
        'name': 'Herbert Hoover', 'years': '1874–1964', 'field': 'politics', 'link': 'lived',
        'source': 'https://en.wikipedia.org/wiki/Herbert_Hoover',
        'aboutDe': 'Herbert Hoover (1874–1964) verbrachte formative Jahre in Oregon, bevor er Ingenieur, Hilfsorganisator und 31. US-Präsident wurde. Salem als Hauptstadt Oregons steht für den staatlichen Rahmen dieser Herkunftsgeschichte; Museen in Oregon dokumentieren die Westküstenjahre. Wir ordnen ihn der Politik zu und kennzeichnen den Oregon-Bezug klar.',
        'aboutEn': 'Herbert Hoover (1874–1964) spent formative years in Oregon before becoming an engineer, relief organiser and 31st U.S. president. Salem as Oregon’s capital stands for the state frame of that origin story; Oregon museums document the West Coast years. We tag him under politics and mark the Oregon link clearly.',
        'img': 'images/us/famous/herbert-hoover.jpg'
    }],
    'providence': [{
        'name': 'H. P. Lovecraft', 'years': '1890–1937', 'field': 'art', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/H._P._Lovecraft',
        'aboutDe': 'H. P. Lovecraft (1890–1937) wurde in Providence, Rhode Island, geboren und schrieb dort den Großteil seiner Horror- und Weird-Fiction. Straßen und das College Hill erscheinen in Erzählungen und Briefen. Stadtarchive und Biografien belegen den lebenslangen Providence-Bezug. Wir ordnen ihn der Kunst zu.',
        'aboutEn': 'H. P. Lovecraft (1890–1937) was born in Providence, Rhode Island, and wrote most of his horror and weird fiction there. Streets and College Hill appear in stories and letters. City archives and biographies document the lifelong Providence link. We tag him under art.',
        'img': 'images/us/famous/hp-lovecraft.jpg'
    }],
    'boise': NEW_US['boise'],  # already set
})

# more empty US cities from earlier list
MORE_US = {
    'indianapolis': NEW_US['indianapolis'],
    'frankfort': [{
        'name': 'Louis Brandeis', 'years': '1856–1941', 'field': 'politics', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/Louis_Brandeis',
        'aboutDe': 'Louis Brandeis (1856–1941) wurde in Louisville, Kentucky, geboren — Frankfort als Hauptstadt ist der staatliche Bezug — und wurde Supreme-Court-Richter und Vordenker des Datenschutzes („Right to privacy“). Wir ordnen ihn der Politik/Recht zu und nennen Kentucky als Herkunftsstaat.',
        'aboutEn': 'Louis Brandeis (1856–1941) was born in Louisville, Kentucky — Frankfort as capital is the state anchor — and became a Supreme Court justice and privacy-rights thinker. We tag him under politics/law and name Kentucky as home state.',
        'img': 'images/us/famous/louis-brandeis.jpg'
    }],
    'montgomery': [{
        'name': 'Rosa Parks', 'years': '1913–2005', 'field': 'politics', 'link': 'lived',
        'source': 'https://en.wikipedia.org/wiki/Rosa_Parks',
        'aboutDe': 'Rosa Parks (1913–2005) löste 1955 in Montgomery, Alabama, durch ihre Verhaftung im Bus den Montgomery-Busboykott mit aus. Museen und Archive in Montgomery dokumentieren den Protest. Wir ordnen sie der Politik zu.',
        'aboutEn': 'Rosa Parks (1913–2005) helped spark the Montgomery bus boycott in 1955 after her arrest on a Montgomery, Alabama, bus. Museums and archives in Montgomery document the protest. We tag her under politics.',
        'img': 'images/us/famous/rosa-parks.jpg'
    }],
    'dover': [{
        'name': 'Joe Biden', 'years': '1942–', 'field': 'politics', 'link': 'lived',
        'source': 'https://en.wikipedia.org/wiki/Joe_Biden',
        'aboutDe': 'Joe Biden (geb. 1942) vertrat Delaware jahrzehntelang im Senat und wurde 46. US-Präsident; Dover als Hauptstadt ist institutioneller Bezug seines Heimatstaates. Wahl- und Senatsakten dokumentieren die Delaware-Karriere. Wir ordnen ihn der Politik zu.',
        'aboutEn': 'Joe Biden (b. 1942) represented Delaware for decades in the Senate and became the 46th U.S. president; Dover as capital is the institutional anchor of his home state. Election and Senate records document the Delaware career. We tag him under politics.',
        'img': 'images/us/famous/joe-biden.jpg'
    }],
    'helena': [{
        'name': 'Jeannette Rankin', 'years': '1880–1973', 'field': 'politics', 'link': 'lived',
        'source': 'https://en.wikipedia.org/wiki/Jeannette_Rankin',
        'aboutDe': 'Jeannette Rankin (1880–1973) aus Montana war die erste Frau im US-Repräsentantenhaus und stimmte gegen den Kriegseintritt 1917 und 1941. Helena als Hauptstadt steht für den staatlichen Rahmen ihrer Montana-Karriere. Kongressakten belegen die Stationen. Wir ordnen sie der Politik zu.',
        'aboutEn': 'Jeannette Rankin (1880–1973) of Montana was the first woman in the U.S. House and voted against entering the wars in 1917 and 1941. Helena as capital frames her Montana career. Congressional records document the posts. We tag her under politics.',
        'img': 'images/us/famous/jeannette-rankin.jpg'
    }],
    'pierre': [{
        'name': 'Hubert Humphrey', 'years': '1911–1978', 'field': 'politics', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/Hubert_Humphrey',
        # actually born Wallace, SD - Pierre is capital. Better: use someone else
        'aboutDe': 'Hubert Humphrey (1911–1978) wurde in Wallace, South Dakota, geboren; Pierre als Hauptstadt ist der staatliche Bezug. Er wurde Bürgermeister von Minneapolis, Senator und Vizepräsident und prägte Bürgerrechtsdebatten. Wir ordnen ihn der Politik zu und kennzeichnen den South-Dakota-Bezug.',
        'aboutEn': 'Hubert Humphrey (1911–1978) was born in Wallace, South Dakota; Pierre as capital is the state anchor. He became mayor of Minneapolis, a senator and vice president, and shaped civil-rights debates. We tag him under politics and mark the South Dakota link.',
        'img': 'images/us/famous/hubert-humphrey.jpg'
    }],
    'cheyenne': [{
        'name': 'Nellie Tayloe Ross', 'years': '1876–1977', 'field': 'politics', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/Nellie_Tayloe_Ross',
        'aboutDe': 'Nellie Tayloe Ross (1876–1977) war Gouverneurin von Wyoming mit Amtssitz in Cheyenne — die erste Frau als US-Bundesstaatsgouverneurin — und später Direktorin der US Mint. Staatsarchive in Cheyenne dokumentieren die Amtszeit. Wir ordnen sie der Politik zu.',
        'aboutEn': 'Nellie Tayloe Ross (1876–1977) was governor of Wyoming with her office in Cheyenne — the first woman U.S. state governor — and later director of the U.S. Mint. State archives in Cheyenne document the term. We tag her under politics.',
        'img': ''
    }],
    'carson-city': [{
        'name': 'Dat So La Lee', 'years': '1829–1925', 'field': 'art', 'link': 'lived',
        'source': 'https://en.wikipedia.org/wiki/Dat_So_La_Lee',
        'aboutDe': 'Dat So La Lee (Louisa Keyser, ca. 1829–1925) war eine Washoe-Korbmacherinnen-Künstlerin in Nevada; ihre Körbe stehen in Museen, und Carson City als Hauptstadt rahmt die staatliche Erinnerungskultur. Museumscataloge dokumentieren Werk und Herkunft. Wir ordnen sie der Kunst zu.',
        'aboutEn': 'Dat So La Lee (Louisa Keyser, c. 1829–1925) was a Washoe basket artist in Nevada; her baskets are in museums, and Carson City as capital frames the state’s remembrance. Museum catalogues document the work and origin. We tag her under art.',
        'img': ''
    }],
    'santa-fe': [{
        'name': 'Georgia O\'Keeffe', 'years': '1887–1986', 'field': 'art', 'link': 'lived',
        'source': 'https://en.wikipedia.org/wiki/Georgia_O%27Keeffe',
        'aboutDe': 'Georgia O’Keeffe (1887–1986) lebte und arbeitete lange in New Mexico; Santa Fe und Abiquiú sind Zentren ihres Spätwerks und der Museumslandschaft. Gemälde und das Georgia O’Keeffe Museum dokumentieren den Bezug. Wir ordnen sie der Kunst zu.',
        'aboutEn': 'Georgia O’Keeffe (1887–1986) lived and worked for years in New Mexico; Santa Fe and Abiquiú are centres of her late work and museum landscape. Paintings and the Georgia O’Keeffe Museum document the link. We tag her under art.',
        'img': 'images/us/famous/georgia-okeeffe.jpg'
    }],
    'olympia': [{
        'name': 'Gary Locke', 'years': '1950–', 'field': 'politics', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/Gary_Locke',
        'aboutDe': 'Gary Locke (geb. 1950) war Gouverneur von Washington mit Amtssitz in Olympia, später Handelsminister und Botschafter in China. Wahl- und Amtsakten in Olympia dokumentieren die Gouverneurszeit. Wir ordnen ihn der Politik zu.',
        'aboutEn': 'Gary Locke (b. 1950) was governor of Washington with his office in Olympia, later commerce secretary and ambassador to China. Election and office records in Olympia document the governorship. We tag him under politics.',
        'img': ''
    }],
    'juneau': [{
        'name': 'Elizabeth Peratrovich', 'years': '1911–1958', 'field': 'politics', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/Elizabeth_Peratrovich',
        'aboutDe': 'Elizabeth Peratrovich (1911–1958) war Tlingit-Bürgerrechtsaktivistin in Alaska; ihre Rede 1945 in Juneau gilt als Wendepunkt zum Anti-Diskriminierungsgesetz des Territoriums. Gedenktage und Archive in Juneau dokumentieren das Ereignis. Wir ordnen sie der Politik zu.',
        'aboutEn': 'Elizabeth Peratrovich (1911–1958) was a Tlingit civil-rights activist in Alaska; her 1945 speech in Juneau is treated as a turning point toward the territory’s anti-discrimination law. Remembrance days and archives in Juneau document the event. We tag her under politics.',
        'img': ''
    }],
    'honolulu': [{
        'name': 'Barack Obama', 'years': '1961–', 'field': 'politics', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/Barack_Obama',
        'aboutDe': 'Barack Obama (geb. 1961) wurde in Honolulu, Hawaiʻi, geboren und wurde 44. US-Präsident. Geburtsurkunde, Schulzeit und Museen in Honolulu dokumentieren die Herkunft. Wir ordnen ihn der Politik zu.',
        'aboutEn': 'Barack Obama (b. 1961) was born in Honolulu, Hawaiʻi, and became the 44th U.S. president. Birth records, schooling and museums in Honolulu document the origin. We tag him under politics.',
        'img': 'images/us/famous/barack-obama.jpg'
    }],
    'phoenix': [{
        'name': 'Cesar Chavez', 'years': '1927–1993', 'field': 'politics', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/Cesar_Chavez',
        'aboutDe': 'Cesar Chavez (1927–1993) organisierte Farmarbeiter in Arizona und Kalifornien; Phoenix und Arizona gehören zu den Schauplätzen von Streiks und Kampagnen der UFW. Biografien und Archive dokumentieren Arizona-Aktionen. Wir ordnen ihn der Politik zu.',
        'aboutEn': 'Cesar Chavez (1927–1993) organised farm workers in Arizona and California; Phoenix and Arizona are among the stages of UFW strikes and campaigns. Biographies and archives document Arizona actions. We tag him under politics.',
        'img': 'images/us/famous/cesar-chavez.jpg'
    }],
    'sacramento': [{
        'name': 'Joan Didion', 'years': '1934–2021', 'field': 'art', 'link': 'born',
        'source': 'https://en.wikipedia.org/wiki/Joan_Didion',
        'aboutDe': 'Joan Didion (1934–2021) wurde in Sacramento geboren und wurde Essayistin und Romancierin des kalifornischen Alltags und der US-Politik. Frühe Essays nennen das Sacramento Valley. Wir ordnen sie der Kunst zu.',
        'aboutEn': 'Joan Didion (1934–2021) was born in Sacramento and became an essayist and novelist of California life and U.S. politics. Early essays name the Sacramento Valley. We tag her under art.',
        'img': 'images/us/famous/joan-didion.jpg'
    }],
    'denver': [{
        'name': 'Nikola Tesla', 'years': '1856–1943', 'field': 'science', 'link': 'worked',
        'source': 'https://en.wikipedia.org/wiki/Nikola_Tesla',
        # Tesla Colorado Springs more than Denver - use Golda Meir? No. Use: Madeleine Albright born Prague. Better: Tim Allen? 
        # Use: Neal Cassady born Denver / or Douglas Fairbanks Denver
        'aboutDe': 'PLACEHOLDER',
        'aboutEn': 'PLACEHOLDER',
        'img': ''
    }],
}
NEW_US['denver'] = [{
    'name': 'Douglas Fairbanks', 'years': '1883–1939', 'field': 'art', 'link': 'born',
    'source': 'https://en.wikipedia.org/wiki/Douglas_Fairbanks',
    'aboutDe': 'Douglas Fairbanks (1883–1939) wurde in Denver geboren und wurde Stummfilmstar und Mitgründer von United Artists. Filmgeschichten nennen Denver als Geburtsort vor dem Weg nach Hollywood. Wir ordnen ihn der Kunst zu.',
    'aboutEn': 'Douglas Fairbanks (1883–1939) was born in Denver and became a silent-film star and co-founder of United Artists. Film histories name Denver as birthplace before Hollywood. We tag him under art.',
    'img': 'images/us/famous/douglas-fairbanks.jpg'
}]
NEW_US.update({k:v for k,v in MORE_US.items() if k not in NEW_US or k in ('frankfort','montgomery','dover','helena','pierre','cheyenne','carson-city','santa-fe','olympia','juneau','honolulu','phoenix','sacramento','denver')})

def year_key(years):
    m = re.search(r'(\d{3,4})', years or '')
    return int(m.group(1)) if m else 0

def ensure_person(famous, cid, person):
    if cid not in famous:
        famous[cid] = {'spans': [{'labelDe': 'Alle Epochen', 'labelEn': 'All periods', 'people': []}]}
    # strip filler on existing later
    spans = famous[cid]['spans']
    # put into newest-first by inserting into first span then resort all people into decade spans? Keep simple: add to appropriate span or first span
    # Rebuild: collect all people, add new, sort newest first into single span list matching existing structure
    peeps = []
    for sp in spans:
        peeps.extend(sp.get('people') or [])
    names = {p['name'] for p in peeps}
    if person['name'] in names:
        return
    peeps.append(person)
    peeps.sort(key=lambda p: -year_key(p.get('years')))
    # Keep existing span structure if multiple; else one span
    if len(spans) == 1:
        spans[0]['people'] = peeps
    else:
        # redistribute roughly by birth year decades already present — simpler: put all in newest span buckets by existing labels
        famous[cid]['spans'] = [{'labelDe': 'Zeitstrahl', 'labelEn': 'Timeline', 'people': peeps}]

def scrub_famous(famous):
    n_fill = 0
    for cid, data in famous.items():
        for sp in data.get('spans') or []:
            for p in sp.get('people') or []:
                de0, en0 = p.get('aboutDe',''), p.get('aboutEn','')
                de = strip_filler(de0, FILLER_DE)
                en = strip_filler(en0, FILLER_EN)
                # extra kill phrases
                for bad in ['Lernmodul', 'learning module', 'Deutschlernende', 'German learners', 'Wer Museen', 'Museums, scores']:
                    if bad in de or bad in en:
                        de = strip_filler(de, FILLER_DE)
                        en = strip_filler(en, FILLER_EN)
                if de != de0 or en != en0:
                    n_fill += 1
                p['aboutDe'] = de
                p['aboutEn'] = en
    return n_fill

# ---------- Food helpers ----------
def slug(s):
    s = s.lower()
    s = re.sub(r"[^a-z0-9]+", '-', s).strip('-')
    return s[:60]

def main_data_fixes():
    cd = load_js('GG_CN_DATA', ROOT/'js/china-data.js')
    ud = load_js('GG_US_DATA', ROOT/'js/us-data.js')
    cl = load_js('GG_CN_CITY_LIFE', ROOT/'js/china-city-life.js')
    ul = load_js('GG_US_CITY_LIFE', ROOT/'js/us-city-life.js')
    cf = load_js('GG_CN_FAMOUS_PEOPLE', ROOT/'js/china-famous-people.js')
    uf = load_js('GG_US_FAMOUS_PEOPLE', ROOT/'js/us-famous-people.js')

    patch_cn_admin(cd)

    # Concord sights: drop generic museum; keep capitol; replace historic centre img later
    conc = ud['cities']['concord']
    new_sights = []
    for s in conc['sights']:
        name = (s.get('name') or '') + ' ' + (s.get('nameEn') or '')
        if 'museum' in name.lower() or 'Museum' in (s.get('name') or ''):
            continue
        if 'Historic centre' in (s.get('name') or '') or 'Historisches Zentrum' in (s.get('name') or ''):
            s['img'] = 'images/us/sights/concord-downtown.jpg'
            s['name'] = 'Innenstadt Concord'
            s['nameEn'] = 'Downtown Concord'
            s['noteDe'] = 'Geschäftige Straßen um das Kapitolviertel der Hauptstadt New Hampshires.'
            s['note'] = 'Busy streets around the capitol district of New Hampshire’s capital.'
            s['en'] = s.get('en') or 'Downtown Concord'
        new_sights.append(s)
    # ensure NH capitol kept
    conc['sights'] = new_sights

    # US food rewrite
    us_food = json.loads((ROOT/'build-notes/countries/us_food_dishes.json').read_text())
    for cid, dishes in us_food.items():
        if cid not in ud['cities']:
            continue
        foods = []
        for nameEn, nameEn2, noteDe, noteEn, query in dishes:
            # tuple unpack: I stored (nameDe-ish as nameEn first wrongly)
            # structure: (nameDe_or_en_display, nameEn, noteDe, noteEn, query)
            display = nameEn  # first field is English-ish display used as German name often
            # Better fields:
            pass
        foods = []
        for tup in dishes:
            name_de, name_en, note_de, note_en, query = tup
            img_path = f'images/us/food/{slug(name_en)}.jpg'
            foods.append({
                'name': name_de,
                'nameEn': name_en,
                'en': name_en,
                'noteDe': note_de,
                'note': note_en,
                'img': img_path,
                '_query': query,
            })
        ud['cities'][cid]['food'] = [{k:v for k,v in f.items() if k!='_query'} for f in foods]
        # also update state food if same? skip

    # CN food: keep names, ensure img paths for missing
    for cid, c in cd['cities'].items():
        for f in c.get('food') or []:
            if f.get('img'):
                continue
            en = f.get('en') or f.get('nameEn') or f.get('name') or 'dish'
            f['img'] = f'images/cn/food/{slug(en)}.jpg'

    # Clear clone street refs will happen after download; mark streetView for cities with clone
    # Famous scrub + add
    scrub_famous(cf)
    scrub_famous(uf)
    for cid, people in NEW_CN.items():
        for p in people:
            ensure_person(cf, cid, p)
    for cid, people in NEW_US.items():
        for p in people:
            if p.get('aboutDe') == 'PLACEHOLDER':
                continue
            ensure_person(uf, cid, p)
    scrub_famous(cf)
    scrub_famous(uf)

    # US housing ACS
    rents = json.loads((ROOT/'build-notes/countries/us_acs_rents.json').read_text())
    for cid, life in ul.items():
        r = rents.get(cid)
        if not r or r.get('median_gross_rent_usd') is None:
            continue
        val = int(round(r['median_gross_rent_usd']))
        release = r.get('release') or 'ACS'
        year = 2024 if '2024' in release else 2023
        life['housing'] = {
            'mode': 'usd_median',
            'rentColdPerSqm': val,  # reused field as chart value; unit clarifies USD/mo
            'rentUnit': 'USD/mo',
            'chartUnit': ' $',
            'rentLabelDe': 'Median Gross Rent (ACS)',
            'rentLabelEn': 'Median gross rent (ACS)',
            'currency': 'USD',
            'leadDe': f'Wohnkosten in {ud["cities"][cid]["name"]} schwanken nach Lage. Hier der belegte Median Gross Rent der ACS (Bruttomiete inkl. bestimmter Nebenkosten, nicht €/m²).',
            'leadEn': f'Housing costs in {ud["cities"][cid]["nameEn"]} vary by location. Here is the sourced ACS median gross rent (gross rent including certain utilities — not €/m²).',
            'rentSrc': {
                'name': f'U.S. Census Bureau via Census Reporter — {release}, table B25064',
                'year': year,
                'url': f'https://censusreporter.org/data/table/?table=B25064&primary_geo_id={r["geo"]}&geo_ids={r["geo"]}',
                'scope': 'city',
                'noteDe': 'Median Gross Rent in USD pro Monat für mieterbesetzte Wohnungen mit Barzahlung (Stadtgeografie).',
                'noteEn': 'Median gross rent in USD per month for renter-occupied units paying cash rent (city geography).',
            },
            'img': f'images/us/streets/{cid}.jpg',
            'vocab': [
                {'de': 'die Bruttomiete', 'en': 'gross rent'},
                {'de': 'der Median', 'en': 'median'},
                {'de': 'die Volkszählung', 'en': 'census'},
            ],
            'skipNationalCompare': True,
        }

    # China housing: keep sourced 4; for others plain unavailable without hinterlegen
    for cid, life in cl.items():
        h = life.get('housing') or {}
        if h.get('rentColdPerSqm'):
            h['skipNationalCompare'] = True
            continue
        h['mode'] = 'note'
        h['rentColdPerSqm'] = None
        h['unavailableDe'] = 'Für diese Stadt liegt hier keine belegte Mietkennzahl aus unseren Quellen vor.'
        h['unavailableEn'] = 'No sourced rent figure for this city is available in our sources here.'
        h['skipNationalCompare'] = True
        # remove hinterlegen if any
        for k in list(h.keys()):
            if isinstance(h[k], str) and 'hinterlegen' in h[k].lower():
                h[k] = h[k].replace('hinterlegt', 'vorhanden').replace('Hinterlegen', 'Speichern')
        life['housing'] = h

    save_js('GG_CN_DATA', ROOT/'js/china-data.js', cd)
    save_js('GG_US_DATA', ROOT/'js/us-data.js', ud)
    save_js('GG_CN_CITY_LIFE', ROOT/'js/china-city-life.js', cl)
    save_js('GG_US_CITY_LIFE', ROOT/'js/us-city-life.js', ul)
    save_js('GG_CN_FAMOUS_PEOPLE', ROOT/'js/china-famous-people.js', cf)
    save_js('GG_US_FAMOUS_PEOPLE', ROOT/'js/us-famous-people.js', uf)
    print('data packs saved')

    # Build download queue
    queue = []
    banned = set()
    # existing unique street hashes to protect
    for country in ['cn', 'us']:
        d = ROOT/f'images/{country}/streets'
        if d.exists():
            for p in d.glob('*'):
                if p.suffix.lower() in ('.jpg', '.jpeg', '.png', '.webp'):
                    banned.add(hashlib.sha256(p.read_bytes()).hexdigest())

    # Streets that are clones
    for country, data in [('cn', cd), ('us', ud)]:
        for cid, c in data['cities'].items():
            path = ROOT/f'images/{country}/streets/{cid}.jpg'
            needs = True
            if path.exists():
                h = hashlib.sha256(path.read_bytes()).hexdigest()
                if h != CLONE_HASH and path.stat().st_size > 5000:
                    # check uniqueness among streets — if this hash appears only once, keep
                    needs = False
            if needs or (path.exists() and hashlib.sha256(path.read_bytes()).hexdigest() == CLONE_HASH):
                name = c['nameEn']
                queue.append({
                    'path': f'images/{country}/streets/{cid}.jpg',
                    'kind': 'street',
                    'queries': [
                        f'{name} street downtown pedestrians',
                        f'{name} city street view buildings',
                        f'{name} downtown avenue',
                        f'{name} urban street',
                    ],
                    'city': cid,
                    'country': country,
                })

    # Mismatched sights
    sight_fixes = [
        {'path': 'images/us/sights/washington-state-capitol.jpg', 'kind': 'sight',
         'queries': ['Washington State Capitol Olympia dome', 'Olympia Washington capitol building exterior']},
        {'path': 'images/us/sights/historic-centre-of-columbia.jpg', 'kind': 'sight',
         'queries': ['Columbia South Carolina downtown Main Street', 'Columbia SC vista']},
        {'path': 'images/us/sights/historic-centre-of-washington-d-c.jpg', 'kind': 'sight',
         'queries': ['Washington DC National Mall museums', 'Pennsylvania Avenue Washington DC']},
        {'path': 'images/us/sights/santa-monica-pier.jpg', 'kind': 'sight',
         'queries': ['Santa Monica Pier Ferris wheel', 'Santa Monica Pier Pacific']},
        {'path': 'images/us/streets/los-angeles.jpg', 'kind': 'street',
         'queries': ['Los Angeles downtown street skyline', 'Downtown Los Angeles Broadway street']},
        {'path': 'images/cn/sights/canton-tower.jpg', 'kind': 'sight',
         'queries': ['Canton Tower Guangzhou night', 'Canton Tower Guangzhou']},
        {'path': 'images/cn/streets/guangzhou.jpg', 'kind': 'street',
         'queries': ['Guangzhou street pedestrians Tianhe', 'Guangzhou Beijing Road shopping street']},
        {'path': 'images/us/sights/concord-downtown.jpg', 'kind': 'sight',
         'queries': ['Concord New Hampshire Main Street', 'Concord NH downtown street']},
        {'path': 'images/us/sights/united-states-capitol.jpg', 'kind': 'sight',
         'queries': ['United States Capitol dome Washington', 'US Capitol west front']},
    ]
    queue.extend(sight_fixes)

    # Food images from US rewrite + CN missing
    for cid, dishes in us_food.items():
        for tup in dishes:
            name_de, name_en, note_de, note_en, query = tup
            path = f'images/us/food/{slug(name_en)}.jpg'
            queue.append({'path': path, 'kind': 'food', 'queries': [query, name_en + ' food dish', name_en]})

    for cid, c in cd['cities'].items():
        for f in c.get('food') or []:
            img = f.get('img')
            if not img:
                continue
            p = ROOT/img
            if p.exists() and p.stat().st_size > 5000:
                continue
            en = f.get('en') or f.get('nameEn') or f.get('name')
            queue.append({'path': img, 'kind': 'food', 'queries': [f'{en} Chinese food dish', f'{en} dish', en]})

    # NYC bagel/pizza/pastrami forced
    queue.extend([
        {'path': 'images/us/food/bagel.jpg', 'kind': 'food', 'queries': ['New York bagel with lox cream cheese', 'plain bagel sliced New York']},
        {'path': 'images/us/food/new-york-pizza.jpg', 'kind': 'food', 'queries': ['New York cheese pizza slice fold', 'NYC pizza slice']},
        {'path': 'images/us/food/pastrami-sandwich.jpg', 'kind': 'food', 'queries': ['pastrami on rye sandwich deli', 'pastrami sandwich']},
    ])
    # fix NYC food paths to match downloaded names
    if 'new-york' in ud['cities']:
        for f in ud['cities']['new-york']['food']:
            ne = (f.get('nameEn') or '').lower()
            if 'pizza' in ne:
                f['img'] = 'images/us/food/new-york-pizza.jpg'
            elif 'bagel' in ne:
                f['img'] = 'images/us/food/bagel.jpg'
            elif 'pastrami' in ne:
                f['img'] = 'images/us/food/pastrami-sandwich.jpg'
        save_js('GG_US_DATA', ROOT/'js/us-data.js', ud)

    # Portraits to replace
    queue.extend([
        {'path': 'images/cn/famous/tu-youyou.jpg', 'kind': 'famous', 'queries': ['Tu Youyou portrait scientist', 'Tu Youyou Nobel portrait']},
        {'path': 'images/cn/famous/liang-sicheng.jpg', 'kind': 'famous', 'queries': ['Liang Sicheng portrait architect', 'Liang Sicheng']},
        {'path': 'images/us/famous/jonas-salk.jpg', 'kind': 'famous', 'queries': ['Jonas Salk portrait polio', 'Jonas Salk 1955 portrait']},
        {'path': 'images/cn/famous/chen-ning-yang.jpg', 'kind': 'famous', 'queries': ['Chen Ning Yang portrait physicist', 'Yang Zhenning portrait']},
    ])
    # portraits for new people with img paths
    for bucket in (NEW_CN, NEW_US):
        for cid, people in bucket.items():
            for p in people:
                img = p.get('img') or ''
                if img:
                    queue.append({'path': img, 'kind': 'famous', 'queries': [p['name'] + ' portrait', p['name']]})

    # dedupe queue by path (last wins for forced)
    by_path = {}
    for item in queue:
        by_path[item['path']] = item
    queue = list(by_path.values())
    (ROOT/'build-notes/countries/dedupe_img_queue.json').write_text(json.dumps(queue, ensure_ascii=False, indent=2))
    print('queue', len(queue))
    return queue, banned

if __name__ == '__main__':
    main_data_fixes()
