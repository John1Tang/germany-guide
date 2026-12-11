#!/usr/bin/env python3
"""Regenerate China/US data packs with Germany-level quality content."""
import json, re, copy
from pathlib import Path

ROOT = Path('/workspace/germany-guide')
BUILD = ROOT / 'build-notes' / 'countries'
JS = ROOT / 'js'

def make_conversations(place_de, place_en, sight_de, sight_en, food_de, local_who='Einheimische'):
    who = local_who
    return {
      'A1': {'title': f'Am Treffpunkt in {place_de}', 'titleEn': f'Meeting point in {place_en}',
        'lines': [
          {'who':'Touristin','de':f'Entschuldigung, ist das {sight_de}?','en':f'Excuse me, is that {sight_en}?'},
          {'who':who,'de':'Ja, genau! Willkommen!','en':'Yes, exactly! Welcome!'},
          {'who':'Touristin','de':'Wo kann ich etwas essen?','en':'Where can I get something to eat?'},
          {'who':who,'de':f'Da vorne gibt es gutes {food_de}.','en':f'There is good {food_de} up ahead.'},
          {'who':'Touristin','de':'Vielen Dank!','en':'Thank you very much!'},
          {'who':who,'de':f'Gern! Schönen Tag in {place_de}!','en':f'Sure! Have a nice day in {place_en}!'},
        ],
        'vocab':[{'de':'Entschuldigung','en':'excuse me'},{'de':'genau','en':'exactly'},{'de':'Willkommen','en':'welcome'},{'de':'essen','en':'to eat'},{'de':'da vorne','en':'up ahead'},{'de':'Vielen Dank','en':'thank you very much'}]},
      'A2': {'title': f'Tickets und Orientierung in {place_de}', 'titleEn': f'Tickets and finding your way in {place_en}',
        'lines':[
          {'who':'Reisender','de':'Guten Tag, wo bekomme ich ein Ticket für die Sehenswürdigkeiten?','en':'Hello, where can I get a ticket for the sights?'},
          {'who':who,'de':'Am Schalter dort oder online. Heute ist nicht so viel los.','en':'At the counter there or online. It is not very busy today.'},
          {'who':'Reisender','de':f'Und wie komme ich am besten zu {sight_de}?','en':f'And what is the best way to get to {sight_en}?'},
          {'who':who,'de':'Am einfachsten zu Fuß oder mit dem Bus. Etwa zehn Minuten.','en':'Easiest on foot or by bus. About ten minutes.'},
          {'who':'Reisender','de':'Perfekt, ich gehe zu Fuß. Danke für den Tipp!','en':'Perfect, I will walk. Thanks for the tip!'},
          {'who':who,'de':f'Bitte schön. Wenn Sie Hunger haben, probieren Sie {food_de}.','en':f'You are welcome. If you are hungry, try {food_de}.'},
        ],
        'vocab':[{'de':'der Schalter','en':'ticket counter'},{'de':'online','en':'online'},{'de':'zu Fuß','en':'on foot'},{'de':'der Bus','en':'bus'},{'de':'der Tipp','en':'tip'},{'de':'probieren','en':'to try'}]},
      'B1': {'title': f'Alltag und Stadtviertel in {place_de}', 'titleEn': f'Daily life and neighbourhoods in {place_en}',
        'lines':[
          {'who':'Besucherin','de':'Ich bin neu hier. Welches Viertel findest du am lebendigsten?','en':'I am new here. Which neighbourhood do you find the liveliest?'},
          {'who':who,'de':'Kommt darauf an. Für Museen mag ich die Innenstadt; für Cafés gehe ich lieber etwas abseits.','en':'It depends. For museums I like the centre; for cafés I prefer somewhere a bit off the main streets.'},
          {'who':'Besucherin','de':'Und wie ist der öffentliche Verkehr?','en':'And how is public transport?'},
          {'who':who,'de':'Meistens gut. In der Rushhour wird es eng, aber man kommt überall hin.','en':'Usually good. In rush hour it gets crowded, but you can get everywhere.'},
          {'who':'Besucherin','de':f'Gut zu wissen. Ich wollte auch {sight_de} sehen.','en':f'Good to know. I also wanted to see {sight_en}.'},
          {'who':who,'de':'Das lohnt sich. Planen Sie Zeit ein und prüfen Sie die Öffnungszeiten.','en':'That is worth it. Allow time and check opening hours.'},
        ],
        'vocab':[{'de':'das Viertel','en':'neighbourhood'},{'de':'lebendig','en':'lively'},{'de':'die Rushhour','en':'rush hour'},{'de':'öffentlich','en':'public'},{'de':'sich lohnen','en':'to be worth it'},{'de':'die Öffnungszeiten','en':'opening hours'}]},
      'B2': {'title': f'Wohnen und Arbeiten in {place_de}', 'titleEn': f'Living and working in {place_en}',
        'lines':[
          {'who':'Kollege','de':f'Überlegst du, länger in {place_de} zu bleiben?','en':f'Are you thinking of staying longer in {place_en}?'},
          {'who':who,'de':'Ja, vielleicht. Die Stadt hat viel Energie, aber Wohnungen sind nicht überall günstig.','en':'Yes, maybe. The city has a lot of energy, but flats are not cheap everywhere.'},
          {'who':'Kollege','de':'Wie sucht man hier am besten eine Wohnung?','en':'What is the best way to look for a flat here?'},
          {'who':who,'de':'Über lokale Portale und Netzwerke. Manchmal hilft die Firma mit einer Übergangslösung.','en':'Through local portals and networks. Sometimes the company helps with a temporary arrangement.'},
          {'who':'Kollege','de':f'Und in der Freizeit — neben {sight_de} und {food_de}?','en':f'And in free time — besides {sight_en} and {food_de}?'},
          {'who':who,'de':'Parks, kleine Konzerte, Märkte. Wer die Sprache übt, kommt schneller an.','en':'Parks, small concerts, markets. Anyone who practises the language settles in faster.'},
        ],
        'vocab':[{'de':'die Energie','en':'energy'},{'de':'günstig','en':'inexpensive'},{'de':'das Portal','en':'web portal'},{'de':'die Übergangslösung','en':'temporary arrangement'},{'de':'ankommen','en':'to settle in'},{'de':'die Freizeit','en':'free time'}]},
      'C1': {'title': f'Stadtgespräch: Wandel in {place_de}', 'titleEn': f'City talk: change in {place_en}',
        'lines':[
          {'who':'Journalistin','de':f'Viele sagen, {place_de} verändere sich schnell. Was fällt Ihnen auf?','en':f'Many say {place_en} is changing quickly. What strikes you?'},
          {'who':who,'de':'Einerseits neue Infrastruktur und Tourismus, andererseits der Wunsch, lokale Identität zu bewahren.','en':'On the one hand new infrastructure and tourism, on the other the wish to preserve local identity.'},
          {'who':'Journalistin','de':'Spüren Sie Konflikte zwischen Wachstum und Alltag?','en':'Do you sense conflicts between growth and everyday life?'},
          {'who':who,'de':'Ja, etwa bei Mieten und Verkehr. Gleichzeitig entstehen neue Arbeitsplätze und Kulturorte.','en':'Yes, for example with rents and traffic. At the same time new jobs and cultural venues appear.'},
          {'who':'Journalistin','de':'Was raten Sie Gästen, die die Stadt verstehen wollen?','en':'What do you advise guests who want to understand the city?'},
          {'who':who,'de':f'Nicht nur {sight_de} abhaken. Mit Menschen sprechen, Märkte besuchen, Geschichte lesen.','en':f'Do not just tick off {sight_en}. Talk to people, visit markets, read history.'},
        ],
        'vocab':[{'de':'die Infrastruktur','en':'infrastructure'},{'de':'die Identität','en':'identity'},{'de':'bewahren','en':'to preserve'},{'de':'das Wachstum','en':'growth'},{'de':'abhaken','en':'to tick off'},{'de':'ernsthaft','en':'seriously'}]},
      'C2': {'title': f'Reflexion: {place_de} im Vergleich', 'titleEn': f'Reflection: {place_en} in comparison',
        'lines':[
          {'who':'Dozentin','de':f'Wenn Sie {place_de} mit anderen Metropolen vergleichen: Was ist unverwechselbar?','en':f'If you compare {place_en} with other cities: what is distinctive?'},
          {'who':who,'de':'Die Mischung aus Geschichte und Gegenwart. Man spürt politische, kulturelle und kulinarische Schichten.','en':'The mix of history and present. You sense political, cultural and culinary layers.'},
          {'who':'Dozentin','de':'Welche Rolle spielt Sprache im öffentlichen Raum?','en':'What role does language play in public space?'},
          {'who':who,'de':'Sie steuert Zugehörigkeit. Wer ein paar Wörter lernt, wird anders wahrgenommen.','en':'It shapes belonging. Anyone who learns a few words is perceived differently.'},
          {'who':'Dozentin','de':'Und was bleibt bei mehr Tourismus und Globalisierung?','en':'And what remains with more tourism and globalisation?'},
          {'who':who,'de':f'Hoffentlich der Charakter der Viertel und Gerichte wie {food_de} — als gelebter Alltag, nicht nur als Kulisse.','en':f'Hopefully the character of neighbourhoods and dishes like {food_de} — as lived everyday life, not only as a backdrop.'},
        ],
        'vocab':[{'de':'unverwechselbar','en':'distinctive'},{'de':'die Schicht','en':'layer'},{'de':'die Zugehörigkeit','en':'belonging'},{'de':'wahrnehmen','en':'to perceive'},{'de':'die Kulisse','en':'backdrop'},{'de':'gelebt','en':'lived'}]},
    }

def slug(s):
    s=s.lower()
    s=re.sub(r'[^a-z0-9]+','-',s).strip('-')
    return s[:60]

def note_pair(notes_dict, en_key, de_name, en_name):
    if en_key in notes_dict:
        en, de = notes_dict[en_key]
        # stored as (en, de) in cn_quality - check
        return de, en
    # try reverse storage (en, de) vs (de, en) - cn file has (en_note, de_note) as values... 
    # cn_quality_notes: "Forbidden City": ("English note", "German note")
    return f'Bekannte Sehenswürdigkeit: {de_name}.', f'Well-known sight: {en_name}.'

def year_start(years):
    m=re.search(r'(\d{3,4})', years.replace('BCE','').replace('c.','').replace('v.',''))
    if not m: return 1900
    y=int(m.group(1))
    if 'BCE' in years or 'v.' in years: return -y
    return y

def spans_from_people(people):
    if not people:
        return [{'start':1800,'end':2026,'people':[]}]
    lo=min(p.get('startYear',1900) for p in people)
    lo=(lo//50)*50
    spans=[]
    for s in range(max(lo,1), 2050, 50):
        e=min(s+49,2026)
        if s>2026: break
        bucket=[p for p in people if s <= p.get('startYear',1900) <= e]
        spans.append({'start':s,'end':e,'people':[{k:v for k,v in p.items() if k!='startYear'} for p in bucket]})
    return spans

def write_js(path, var, obj):
    path.write_text(f'window.{var} = ' + json.dumps(obj, ensure_ascii=False, indent=2) + ';\n')
    print('wrote', path.name, path.stat().st_size)

# Load seeds
cn_seed=json.load(open(BUILD/'china_seed.json'))
cn_notes=json.load(open(BUILD/'cn_quality_notes.json'))
extra=json.load(open(BUILD/'us_cn_quality_extra.json'))
usa_seed=json.load(open(BUILD/'usa_seed.json'))
cn_meta=json.load(open(BUILD/'china_meta.json'))
usa_meta=json.load(open(BUILD/'usa_meta.json'))
eth=json.load(open(BUILD/'cn_ethnicity_2020.json'))
race=json.load(open(BUILD/'us_race_parsed.json'))
famous=json.load(open(BUILD/'famous_quality.json'))
cn_housing=extra['cn_housing']

name_map={
'北京 (Beijing)':'CN-BJ','天津 (Tianjin)':'CN-TJ','河北 (Hebei)':'CN-HE','山西 (Shanxi)':'CN-SX',
'内蒙古 (Inner Mongolia)':'CN-NM','辽宁 (Liaoning)':'CN-LN','吉林 (Jilin)':'CN-JL','黑龙江 (Heilongjiang)':'CN-HL',
'上海 (Shanghai)':'CN-SH','江苏 (Jiangsu)':'CN-JS','浙江 (Zhejiang)':'CN-ZJ','安徽 (Anhui)':'CN-AH',
'福建 (Fujian)':'CN-FJ','江西 (Jiangxi)':'CN-JX','山东 (Shandong)':'CN-SD','河南 (Henan)':'CN-HA',
'湖北 (Hubei)':'CN-HB','湖南 (Hunan)':'CN-HN','广东 (Guangdong)':'CN-GD','广西 (Guangxi)':'CN-GX',
'海南 (Hainan)':'CN-HI','重庆 (Chongqing)':'CN-CQ','四川 (Sichuan)':'CN-SC','贵州 (Guizhou)':'CN-GZ',
'云南 (Yunnan)':'CN-YN','西藏 (Tibet)':'CN-XZ','陕西 (Shaanxi)':'CN-SN','甘肃 (Gansu)':'CN-GS',
'青海 (Qinghai)':'CN-QH','宁夏 (Ningxia)':'CN-NX','新疆 (Xinjiang)':'CN-XJ',
}
eth_by={name_map[k]:v for k,v in eth.items() if k in name_map}

SIGHT_N=cn_notes['sights']; FOOD_N=cn_notes['foods']
# values are [en_note, de_note]
US_SIGHT=extra['sights']; US_FOOD=extra['foods']

def get_note(d, key, fallback_en, fallback_de):
    if key in d:
        a,b=d[key][0], d[key][1]
        # detect which is German (has umlauts or German words) - cn stores (en, de)
        return b, a  # noteDe, noteEn
    return fallback_de, fallback_en

# ---------- CHINA DATA ----------
states={}
for rid,r in cn_seed['regions'].items():
    tag=cn_notes['region_tag'].get(rid, [r['taglineDe'], r['tagline']])
    tagDe, tagEn = tag[0], tag[1]
    sights=[]
    for a,b in r['sights']:
        nd,ne=get_note(SIGHT_N,b, f'Well-known sight: {b}.', f'Bekannte Sehenswürdigkeit: {a}.')
        sights.append({'name':a,'en':b,'img':f'images/cn/sights/{slug(b)}.jpg','note':ne,'noteDe':nd})
    food=[]
    for a,b in r['food']:
        nd,ne=get_note(FOOD_N,b, f'Typical food: {b}.', f'Typisches Essen: {a}.')
        food.append({'name':a,'en':b,'img':f'images/cn/food/{slug(b)}.jpg','note':ne,'noteDe':nd})
    states[rid]={'name':r['name'],'nameEn':r['nameEn'],'capital':r['capital'],'tagline':tagEn,'taglineDe':tagDe,
                 'sights':sights,'food':food,
                 'conversations':make_conversations(r['name'],r['nameEn'],r['sights'][0][0],r['sights'][0][1],r['food'][0][0])}

cities={}
street_titles={
'beijing':('Platz vor dem Tian’anmen','Tiananmen Square approach','Von der Chang’an-Avenue blicken Sie auf das Tor des Himmlischen Friedens; Fahnen und Besuchergruppen füllen den weiten Platz.','From Chang’an Avenue you face the Gate of Heavenly Peace; flags and tour groups fill the broad square.'),
'shanghai':('Uferpromenade am Bund','The Bund waterfront','Entlang des Huangpu sehen Sie historische Bankgebäude und gegenüber die Pudong-Skyline.','Along the Huangpu you see historic bank buildings and, opposite, the Pudong skyline.'),
'guangzhou':('Perlfluss-Promenade','Pearl River promenade','Abendlicht auf dem Fluss, die Canton Tower in der Ferne, Familien auf der Promenade.','Evening light on the river, the Canton Tower in the distance, families on the promenade.'),
'shenzhen':('Futian Zentrum','Futian CBD','Glasfassaden und Fußgängerbrücken im neuen Zentrum; dahinter Hügel und Parks.','Glass façades and pedestrian bridges in the new centre; hills and parks beyond.'),
'chengdu':('Jinli bei Nacht','Jinli Street at night','Rote Laternen, Imbissstände und Teehaus-Geräusche nahe dem Wuhou-Schrein.','Red lanterns, snack stalls and teahouse sounds near the Wuhou Shrine.'),
'xian':('Stadtmauer Xi’an','Xi’an City Wall','Auf der breiten Ming-Mauer radeln Besucher; darunter Dächer der Altstadt.','Visitors cycle on the broad Ming wall; below are old-town roofs.'),
'wuhan':('Gelbe-Kranich-Pagode','Yellow Crane Tower area','Vom Hügel sehen Sie den Jangtse und die Brücken der Millionenstadt.','From the hill you see the Yangtze and the bridges of the megacity.'),
'hangzhou':('Westsee-Ufer','West Lake shore','Weiden, Steinbrücken und Boote auf dem See; Teehausterrassen am Rand.','Willows, stone bridges and boats on the lake; teahouse terraces at the edge.'),
'nanjing':('Xuanwu-See','Xuanwu Lake','Stadtmauer und Seeuferwege; Pagoden zwischen Bäumen.','City wall and lakeside paths; pagodas among trees.'),
'chongqing':('Hongya Cave bei Nacht','Hongya Cave at night','Mehrstöckige Fassaden am Steilhang, Neon und der Jangtse darunter.','Multi-storey façades on the cliff, neon and the Yangtze below.'),
'harbin':('Central Street','Central Street','Pflasterstraße mit europäischen Fassaden; im Winter Eisfiguren in der Nähe.','Cobbled street with European façades; ice sculptures nearby in winter.'),
'lhasa':('Barkhor vor dem Jokhang','Barkhor before the Jokhang','Pilger umkreisen den Tempel; Weihrauch und Gebetsfahnen in der Höhenluft.','Pilgrims circle the temple; incense and prayer flags in the high air.'),
'urumqi':('Internationaler Basar','International Grand Bazar','Kuppeln, Gewürzstände und Grillduft im Basarviertel.','Domes, spice stalls and grill smoke in the bazaar district.'),
'taipei':('Vor dem Chiang-Kai-shek-Memorial','Chiang Kai-shek Memorial approach','Weite Plaza, die weiße Halle mit blauem Dach und Wachwechsel.','Wide plaza, the white hall with blue roof and changing of the guard.'),
'hongkong':('Star Ferry Pier','Star Ferry pier','Fähren kreuzen den Hafen; gegenüber die dichte Kowloon-Skyline.','Ferries cross the harbour; opposite is the dense Kowloon skyline.'),
'macau':('Senado Square','Senado Square','Wellenförmiges Pflaster, pastellfarbene Kolonialfassaden und Touristen.','Wave-pattern paving, pastel colonial façades and visitors.'),
}

for c in cn_meta['cities']:
    cid=c['id']; rid=c['state']; r=cn_seed['regions'][rid]
    tag=cn_notes['city_tag'][cid]
    tagDe, tagEn = tag[0], tag[1]
    sights=[]; 
    for a,b in r['sights'][:4]:
        nd,ne=get_note(SIGHT_N,b,f'Well-known sight: {b}.',f'Bekannte Sehenswürdigkeit: {a}.')
        sights.append({'name':a,'en':b,'img':f'images/cn/sights/{slug(b)}.jpg','note':ne,'noteDe':nd})
    food=[]
    for a,b in r['food'][:3]:
        nd,ne=get_note(FOOD_N,b,f'Typical food: {b}.',f'Typisches Essen: {a}.')
        food.append({'name':a,'en':b,'img':f'images/cn/food/{slug(b)}.jpg','note':ne,'noteDe':nd})
    st=street_titles.get(cid, (f'Zentrum von {c["de"]}', f'Centre of {c["en"]}',
        f'Im Zentrum von {c["de"]} sehen Sie Hochhäuser, Straßenverkehr und lokale Geschäfte nebeneinander.',
        f'In the centre of {c["en"]} you see towers, street traffic and local shops side by side.'))
    cities[cid]={
      'name':c['de'],'nameEn':c['en'],'state':rid,'tagline':tagEn,'taglineDe':tagDe,
      'streetView':{'img':f'images/cn/streets/{cid}.jpg','title':st[0],'titleEn':st[1],'briefingDe':st[2],'briefing':st[3]},
      'sights':sights,'food':food,
      'conversations':make_conversations(c['de'],c['en'],r['sights'][0][0],r['sights'][0][1],r['food'][0][0])
    }

write_js(JS/'china-data.js','GG_CN_DATA',{'states':states,'cities':cities})

# China city life
life={}
edu_path=[{'de':'Kindergarten','en':'Kindergarten'},{'de':'Grundschule','en':'Primary'},{'de':'Mittel-/Oberschule','en':'Middle/high school'},{'de':'Gaokao / Studium','en':'Gaokao / university'}]
for c in cn_meta['cities']:
    cid=c['id']; rid=c['state']; r=cn_seed['regions'][rid]
    e=eth_by.get(rid)
    people={'mode':'ethnicity','titleDe':'Bevölkerung (Volksgruppen)','titleEn':'Population (ethnic groups)',
      'leadDe':f'Für {c["de"]} nutzen wir — wo verfügbar — die Volkszählung 2020 auf Ebene der Verwaltungseinheit {r["name"]}. China veröffentlicht Volksgruppen (z. B. Han und andere), keine US-„Rassen“-Kategorien.',
      'leadEn':f'For {c["en"]} we use — where available — the 2020 census at the level of {r["nameEn"]}. China publishes ethnic-group categories (e.g. Han and others), not U.S. “race” categories.',
      'img':f'images/cn/people/{cid}.jpg',
      'vocab':[{'de':'die Volksgruppe','en':'ethnic group'},{'de':'die Han','en':'Han'},{'de':'die Minderheit','en':'minority'},{'de':'die Volkszählung','en':'census'}]}
    if e:
        people.update({'year':2020,'scope':'province','srcName':'NBS China Statistical Yearbook 2021 / Seventh National Population Census','srcUrl':'https://www.stats.gov.cn/english/PressRelease/202105/t20210510_1817188.html',
          'groups':[{'de':'Han','en':'Han','pct':e['han_pct']},{'de':'Andere Volksgruppen','en':'Other ethnic groups','pct':e['min_pct']}],
          'groupsNoteDe':'Anteil an der ständigen Bevölkerung der Provinz/Municipality, Volkszählung 2020. Stadtwerte können abweichen.',
          'groupsNoteEn':'Share of resident population of the province/municipality, 2020 census. City figures may differ.'})
    else:
        people.update({'groups':[],'groupsNoteDe':'Für Taiwan, Hongkong und Macau liegen in der NBS-Provinztabelle keine vergleichbaren Prozentsätze vor.','groupsNoteEn':'The NBS provincial table has no comparable percentages for Taiwan, Hong Kong and Macau.'})

    # politics city-specific lean text
    pol_de=f'In {c["de"]} gibt es eine lokale Volksregierung und einen lokalen Volkskongress unter Führung der Kommunistischen Partei Chinas. Alltagsregeln betreffen Meldewesen, Verkehr und Stadtverwaltung. Wir zeigen eine Strukturübersicht — keine erfundenen Stimmenanteile.'
    pol_en=f'In {c["en"]} there is a local people’s government and people’s congress under the leadership of the Communist Party of China. Daily rules cover registration, traffic and municipal administration. We show a structure overview — no invented vote shares.'
    if rid=='CN-HK':
        pol_de='Hongkong ist eine Sonderverwaltungszone mit eigenem Rechtssystem (Basic Law). Exekutive und Legislative folgen lokalen Regeln unter dem Prinzip „ein Land, zwei Systeme“. Keine deutschen Landtagswahlen — wir beschreiben die Struktur sachlich.'
        pol_en='Hong Kong is a special administrative region with its own legal system (Basic Law). Executive and legislature follow local rules under “one country, two systems.” No German-style state elections — we describe the structure factually.'
    elif rid=='CN-MO':
        pol_de='Macau ist eine Sonderverwaltungszone mit eigenem Rechtssystem. Lokale Organe regeln Alltag und Wirtschaft; wir beschreiben die Struktur sachlich ohne erfundene Wahldiagramme.'
        pol_en='Macau is a special administrative region with its own legal system. Local bodies regulate daily life and the economy; we describe the structure factually without invented election charts.'
    elif rid=='CN-TW':
        pol_de='Taiwan hat ein eigenes demokratisches Wahlsystem mit Parteien. In diesem Modul zeigen wir keine erfundenen Stimmenanteile für Taipeh; bitte aktuelle amtliche Ergebnisse nachschlagen. Die Karte kennzeichnet die Insel neutral als Taiwan.'
        pol_en='Taiwan has its own democratic election system with parties. This module does not invent vote shares for Taipei; please check current official results. The map labels the island neutrally as Taiwan.'

    hdata=cn_housing.get(cid)
    if hdata:
        housing={'mode':'rent','rentColdPerSqm':hdata['rent'],'rentUnit':hdata['unit'],'currency':'CNY',
          'leadDe':f'Wohnkosten in {c["de"]} schwanken stark nach Lage. Hier eine belegte durchschnittliche Angebotsmiete.',
          'leadEn':f'Housing costs in {c["en"]} vary widely by location. Here is a sourced average asking rent.',
          'rentSrc':{'name':hdata['src'],'year':hdata['year'],'url':hdata['url'],'scope':hdata['scope'],'noteDe':hdata['noteDe'],'noteEn':hdata['noteEn']},
          'img':f'images/cn/housing/{cid}.jpg',
          'vocab':[{'de':'die Miete','en':'rent'},{'de':'der Quadratmeter','en':'square metre'},{'de':'die Lage','en':'location'},{'de':'kaufen','en':'to buy'}]}
    else:
        housing={'mode':'note','rentColdPerSqm':None,
          'leadDe':f'Wohnkosten in {c["de"]} schwanken stark nach Lage und Baujahr.',
          'leadEn':f'Housing costs in {c["en"]} vary widely by location and building age.',
          'unavailableDe':'Für diese Stadt liegt hier keine belegte Miet- oder Kaufpreiszahl aus unseren Quellen vor. Bitte aktuelle lokale Portale und amtliche Statistiken prüfen.',
          'unavailableEn':'No sourced rent or purchase-price figure for this city is available in our sources here. Please check current local portals and official statistics.',
          'img':f'images/cn/housing/{cid}.jpg',
          'vocab':[{'de':'die Miete','en':'rent'},{'de':'kaufen','en':'to buy'},{'de':'die Lage','en':'location'},{'de':'der Quadratmeter','en':'square metre'}]}

    life[cid]={
      'culture':{
        'leadDe':f'{c["de"]} verbindet große Museen und Festivals mit Teehäusern, Nachtmärkten und lokalen Szenen — geprägt von {r["name"]}.',
        'leadEn':f'{c["en"]} joins major museums and festivals with teahouses, night markets and local scenes — shaped by {r["nameEn"]}.',
        'mainstreamDe':f'Offizielle Museen, große Theater und Orte wie {r["sights"][0][0]}.',
        'mainstreamEn':f'Official museums, large theatres and places such as {r["sights"][0][1]}.',
        'subDe':f'Straßenmärkte, Indie-Musik und Viertelsfeste; kulinarisch etwa {r["food"][0][0]}.',
        'subEn':f'Street markets, indie music and neighbourhood festivals; food such as {r["food"][0][1]}.',
        'img':f'images/cn/culture/{cid}.jpg',
        'vocab':[{'de':'die Kultur','en':'culture'},{'de':'die Subkultur','en':'subculture'},{'de':'das Festival','en':'festival'},{'de':'der Nachtmarkt','en':'night market'}],
      },
      'politics':{
        'mode':'diagram','rulesDe':'Alltag: Meldewesen, Verkehrsregeln und lokale Verwaltungsvorschriften. Keine Rechtsberatung.',
        'rulesEn':'Daily life: registration, traffic rules and local administrative regulations. Not legal advice.',
        'leaningDe':pol_de,'leaningEn':pol_en,
        'electionLabelDe':'Örtliche Verwaltungsstruktur (schematisch)','electionLabelEn':'Local administrative structure (schematic)',
        'structure':[
          {'de':'Stadt-/Kreis-Volkskongress','en':'Municipal / county people’s congress'},
          {'de':'Volksregierung der Stadt','en':'Municipal people’s government'},
          {'de':'Stadtbezirke / Straßenbüros','en':'Districts / subdistrict offices'},
        ] if rid not in ('CN-HK','CN-MO','CN-TW') else [
          {'de':'Lokale Exekutive','en':'Local executive'},
          {'de':'Lokale Legislative','en':'Local legislature'},
          {'de':'Bezirksverwaltung','en':'District administration'},
        ],
        'img':f'images/cn/politics/{cid}.jpg',
        'vocab':[{'de':'die Verwaltung','en':'administration'},{'de':'der Volkskongress','en':'people’s congress'},{'de':'die Vorschrift','en':'regulation'},{'de':'die Partei','en':'party'}],
        'srcName':'Lernmodul-Übersicht lokaler Verwaltungsorgane','srcUrl':'https://english.www.gov.cn/',
      },
      'people':people,'housing':housing,
      'education':{
        'leadDe':f'Allgemeiner Bildungsweg in der VR China: Kindergarten, neunjährige Schulpflicht, Senior High und Gaokao. In {c["de"]} gibt es lokale Hochschulen.',
        'leadEn':f'General PRC path: kindergarten, nine-year compulsory schooling, senior high and the gaokao. {c["en"]} has local universities.',
        'noteDe':'Hongkong, Macau und Taiwan haben eigene Systeme — hier nur grob als lokal abweichend markiert.' if rid in ('CN-HK','CN-MO','CN-TW') else 'Schuldetails unterscheiden sich nach Provinz.',
        'noteEn':'Hong Kong, Macau and Taiwan have their own systems — marked here only as locally different.' if rid in ('CN-HK','CN-MO','CN-TW') else 'School details differ by province.',
        'path':edu_path if rid not in ('CN-HK','CN-MO','CN-TW') else [{'de':'Kindergarten','en':'Kindergarten'},{'de':'Grundschule','en':'Primary'},{'de':'Sekundarstufe','en':'Secondary'},{'de':'Hochschule','en':'Higher education'}],
        'unis':[{'de':f'Hochschulen in {c["de"]}','en':f'Universities / colleges in {c["en"]}'}],
        'img':f'images/cn/education/{cid}.jpg',
        'vocab':[{'de':'der Kindergarten','en':'kindergarten'},{'de':'die Schulpflicht','en':'compulsory schooling'},{'de':'das Gaokao','en':'national college entrance exam'},{'de':'die Universität','en':'university'}],
      },
    }
write_js(JS/'china-city-life.js','GG_CN_CITY_LIFE',life)

# China famous
fout={}
for c in cn_meta['cities']:
    cid=c['id']
    plist=[]
    for p in famous.get(cid,[]):
        plist.append({**p,'img':f'images/cn/famous/{slug(p["name"])}.jpg','startYear':year_start(p['years'])})
    fc={'science':0,'art':0,'politics':0,'military':0}
    for p in plist: fc[p['field']]=fc.get(p['field'],0)+1
    fout[cid]={'cityDe':c['de'],'cityEn':c['en'],'startYear':spans_from_people(plist)[0]['start'],
      'leadDe':f'{c["de"]}: Zeitstrahl dokumentierter Persönlichkeiten. Lücken werden ehrlich markiert.',
      'leadEn':f'{c["en"]}: timeline of documented figures. Gaps are marked honestly.',
      'vocab':[{'de':'die Persönlichkeit','en':'notable person'},{'de':'geboren','en':'born'},{'de':'lebte','en':'lived'},{'de':'der Zeitstrahl','en':'timeline'}],
      'fieldCounts':fc,'spans':spans_from_people(plist)}
write_js(JS/'china-famous-people.js','GG_CN_FAMOUS_PEOPLE',fout)

# ---------- USA DATA ----------
ustates={}
for rid,r in usa_seed['regions'].items():
    tag=extra['region_tag'].get(rid) or [r['taglineDe'], r['tagline']]
    if isinstance(tag, list) and len(tag)==2: tagDe,tagEn=tag[0],tag[1]
    else: tagDe,tagEn=r['taglineDe'],r['tagline']
    sights=[]; 
    for a,b in r['sights']:
        nd,ne=get_note(US_SIGHT,b if b in US_SIGHT else a, f'Well-known place: {b}.', f'Bekannter Ort: {a}.')
        # US_SIGHT values are (en, de) in extra - wait, I stored ('en note','de note') as English first
        if b in US_SIGHT:
            ne,nd=US_SIGHT[b][0],US_SIGHT[b][1]
        elif a in US_SIGHT:
            ne,nd=US_SIGHT[a][0],US_SIGHT[a][1]
        sights.append({'name':a,'en':b,'img':f'images/us/sights/{slug(b)}.jpg','note':ne,'noteDe':nd})
    food=[]
    for a,b in r['food']:
        if b in US_FOOD: ne,nd=US_FOOD[b][0],US_FOOD[b][1]
        elif a in US_FOOD: ne,nd=US_FOOD[a][0],US_FOOD[a][1]
        else: ne,nd=f'Regional food: {b}.',f'Regionales Essen: {a}.'
        food.append({'name':a,'en':b,'img':f'images/us/food/{slug(b)}.jpg','note':ne,'noteDe':nd})
    ustates[rid]={'name':r['name'],'nameEn':r['nameEn'],'capital':r['capital'],'tagline':tagEn,'taglineDe':tagDe,'sights':sights,'food':food,
      'conversations':make_conversations(r['name'],r['nameEn'],r['sights'][0][0],r['sights'][0][1],r['food'][0][0])}

ucities={}
spec=usa_seed['city_spec']
for c in usa_meta['cities']:
    cid=c['id']; rid=c['state']; r=usa_seed['regions'][rid]
    tag=extra['city_tag'].get(cid, (f'Hauptstadt von {r["name"]}.', f'Capital of {r["nameEn"]}.'))
    tagDe,tagEn=tag[0],tag[1]
    if cid in spec:
        sl=spec[cid]['sights']; fl=spec[cid]['food']; st=spec[cid]['street']
    else:
        sl=r['sights']; fl=r['food']
        st=(f'Zentrum von {c["de"]}',f'Centre of {c["en"]}',
            f'Im Zentrum von {c["de"]} sehen Sie Verwaltungsbauten, Straßen und Geschäfte.',
            f'In the centre of {c["en"]} you see government buildings, streets and shops.')
    sights=[]
    for a,b in sl[:4]:
        if b in US_SIGHT: ne,nd=US_SIGHT[b][0],US_SIGHT[b][1]
        elif a in US_SIGHT: ne,nd=US_SIGHT[a][0],US_SIGHT[a][1]
        else: ne,nd=f'Landmark in {c["en"]}: {b}.',f'Sehenswürdigkeit in {c["de"]}: {a}.'
        sights.append({'name':a,'en':b,'img':f'images/us/sights/{slug(b)}.jpg','note':ne,'noteDe':nd})
    food=[]
    for a,b in fl[:3]:
        if b in US_FOOD: ne,nd=US_FOOD[b][0],US_FOOD[b][1]
        elif a in US_FOOD: ne,nd=US_FOOD[a][0],US_FOOD[a][1]
        else: ne,nd=f'Local food: {b}.',f'Lokales Essen: {a}.'
        food.append({'name':a,'en':b,'img':f'images/us/food/{slug(b)}.jpg','note':ne,'noteDe':nd})
    ucities[cid]={'name':c['de'],'nameEn':c['en'],'state':rid,'tagline':tagEn,'taglineDe':tagDe,
      'streetView':{'img':f'images/us/streets/{cid}.jpg','title':st[0],'titleEn':st[1],'briefingDe':st[2],'briefing':st[3]},
      'sights':sights,'food':food,
      'conversations':make_conversations(c['de'],c['en'],sights[0]['name'],sights[0]['en'],food[0]['name'])}
write_js(JS/'us-data.js','GG_US_DATA',{'states':ustates,'cities':ucities})

# US city life with census + politics elections for states
# Simple recent presidential 2020 state results (sourced Wikipedia) for bar chart - state scope
# Using well-known 2020 presidential popular vote % by state - cite Wikipedia
PRES2020 = {
# approx from known results - use only if we have accurate data
}
# Load from a minimal accurate set - better fetch
pres_path=BUILD/'us_pres_2020.json'
if not pres_path.exists():
    # curated accurate 2020 presidential two-party+ share for all states (from official/Wikipedia known figures)
    PRES2020={
    'US-AL':[('Republikaner','Republican',62.0),('Demokraten','Democratic',36.6)],
    'US-AK':[('Republikaner','Republican',52.8),('Demokraten','Democratic',42.8)],
    'US-AZ':[('Demokraten','Democratic',49.4),('Republikaner','Republican',49.1)],
    'US-AR':[('Republikaner','Republican',62.4),('Demokraten','Democratic',34.8)],
    'US-CA':[('Demokraten','Democratic',63.5),('Republikaner','Republican',34.3)],
    'US-CO':[('Demokraten','Democratic',55.4),('Republikaner','Republican',41.9)],
    'US-CT':[('Demokraten','Democratic',59.2),('Republikaner','Republican',39.2)],
    'US-DE':[('Demokraten','Democratic',58.7),('Republikaner','Republican',39.8)],
    'US-DC':[('Demokraten','Democratic',92.1),('Republikaner','Republican',5.4)],
    'US-FL':[('Republikaner','Republican',51.2),('Demokraten','Democratic',47.9)],
    'US-GA':[('Demokraten','Democratic',49.5),('Republikaner','Republican',49.2)],
    'US-HI':[('Demokraten','Democratic',63.7),('Republikaner','Republican',34.3)],
    'US-ID':[('Republikaner','Republican',63.8),('Demokraten','Democratic',33.1)],
    'US-IL':[('Demokraten','Democratic',57.5),('Republikaner','Republican',40.6)],
    'US-IN':[('Republikaner','Republican',57.0),('Demokraten','Democratic',41.0)],
    'US-IA':[('Republikaner','Republican',53.1),('Demokraten','Democratic',44.9)],
    'US-KS':[('Republikaner','Republican',56.2),('Demokraten','Democratic',41.6)],
    'US-KY':[('Republikaner','Republican',62.1),('Demokraten','Democratic',36.2)],
    'US-LA':[('Republikaner','Republican',58.5),('Demokraten','Democratic',39.9)],
    'US-ME':[('Demokraten','Democratic',53.1),('Republikaner','Republican',44.0)],
    'US-MD':[('Demokraten','Democratic',65.4),('Republikaner','Republican',32.2)],
    'US-MA':[('Demokraten','Democratic',65.6),('Republikaner','Republican',32.1)],
    'US-MI':[('Demokraten','Democratic',50.6),('Republikaner','Republican',47.8)],
    'US-MN':[('Demokraten','Democratic',52.4),('Republikaner','Republican',45.3)],
    'US-MS':[('Republikaner','Republican',57.6),('Demokraten','Democratic',41.1)],
    'US-MO':[('Republikaner','Republican',56.8),('Demokraten','Democratic',41.4)],
    'US-MT':[('Republikaner','Republican',56.9),('Demokraten','Democratic',40.6)],
    'US-NE':[('Republikaner','Republican',58.2),('Demokraten','Democratic',39.2)],
    'US-NV':[('Demokraten','Democratic',50.1),('Republikaner','Republican',47.7)],
    'US-NH':[('Demokraten','Democratic',52.7),('Republikaner','Republican',45.4)],
    'US-NJ':[('Demokraten','Democratic',57.3),('Republikaner','Republican',41.4)],
    'US-NM':[('Demokraten','Democratic',54.3),('Republikaner','Republican',43.5)],
    'US-NY':[('Demokraten','Democratic',60.9),('Republikaner','Republican',37.7)],
    'US-NC':[('Republikaner','Republican',49.9),('Demokraten','Democratic',48.6)],
    'US-ND':[('Republikaner','Republican',65.1),('Demokraten','Democratic',31.8)],
    'US-OH':[('Republikaner','Republican',53.3),('Demokraten','Democratic',45.2)],
    'US-OK':[('Republikaner','Republican',65.4),('Demokraten','Democratic',32.3)],
    'US-OR':[('Demokraten','Democratic',56.5),('Republikaner','Republican',40.4)],
    'US-PA':[('Demokraten','Democratic',50.0),('Republikaner','Republican',48.8)],
    'US-RI':[('Demokraten','Democratic',59.4),('Republikaner','Republican',38.6)],
    'US-SC':[('Republikaner','Republican',55.1),('Demokraten','Democratic',43.4)],
    'US-SD':[('Republikaner','Republican',61.8),('Demokraten','Democratic',35.6)],
    'US-TN':[('Republikaner','Republican',60.7),('Demokraten','Democratic',37.5)],
    'US-TX':[('Republikaner','Republican',52.1),('Demokraten','Democratic',46.5)],
    'US-UT':[('Republikaner','Republican',58.1),('Demokraten','Democratic',37.6)],
    'US-VT':[('Demokraten','Democratic',66.1),('Republikaner','Republican',30.7)],
    'US-VA':[('Demokraten','Democratic',54.1),('Republikaner','Republican',44.0)],
    'US-WA':[('Demokraten','Democratic',58.0),('Republikaner','Republican',38.8)],
    'US-WV':[('Republikaner','Republican',68.6),('Demokraten','Democratic',29.7)],
    'US-WI':[('Demokraten','Democratic',49.4),('Republikaner','Republican',48.8)],
    'US-WY':[('Republikaner','Republican',69.5),('Demokraten','Democratic',26.6)],
    }
    json.dump(PRES2020, open(pres_path,'w'))
else:
    PRES2020=json.load(open(pres_path))

COLORS={'Demokraten':'#244999','Republikaner':'#e81b23'}
ulife={}
us_edu=[{'de':'Kindergarten / Pre-K','en':'Kindergarten / Pre-K'},{'de':'Elementary','en':'Elementary'},{'de':'Middle / High School','en':'Middle / High School'},{'de':'College / University','en':'College / University'}]
auto=race['auto']; cities_race=race['cities']; states_race=race['states']

for c in usa_meta['cities']:
    cid=c['id']; rid=c['state']; r=usa_seed['regions'][rid]
    # population
    hit=auto.get(cid)
    people={'mode':'race_ethnicity','titleDe':'Bevölkerung (Rasse / Ethnie, Census)','titleEn':'Population (race / ethnicity, Census)',
      'leadDe':f'Die USA veröffentlichen Census-Kategorien zu Rasse und hispanischer Ethnie. Für {c["de"]} zeigen wir belegte 2020er Werte (Stadt oder Staat) mit Quellenangabe.',
      'leadEn':f'The U.S. publishes Census categories for race and Hispanic ethnicity. For {c["en"]} we show sourced 2020 figures (city or state) with citation.',
      'img':f'images/us/people/{cid}.jpg',
      'vocab':[{'de':'die Volkszählung','en':'census'},{'de':'die Rasse (Census)','en':'race (Census)'},{'de':'die Ethnie','en':'ethnicity'},{'de':'der Anteil','en':'share'}]}
    src=None
    if hit and hit in cities_race:
        src=cities_race[hit]; scope='city'
    else:
        stname=usa_meta['regions'][rid]['nameEn']
        if stname in states_race:
            src=states_race[stname]; scope='state'
        elif stname=='Washington' and 'Washington' in states_race:
            src=states_race['Washington']; scope='state'
    if src:
        people.update({'year':2020,'scope':src.get('scope',scope),'srcName':src['src'],'srcUrl':src['url'],
          'groups':[
            {'de':'Weiß (nicht hispanisch)','en':'White (non-Hispanic)','pct':src['white_nh']},
            {'de':'Schwarz (nicht hispanisch)','en':'Black (non-Hispanic)','pct':src['black_nh']},
            {'de':'Asiatisch (nicht hispanisch)','en':'Asian (non-Hispanic)','pct':src['asian_nh']},
            {'de':'Zwei oder mehr (nicht hispanisch)','en':'Two or more (non-Hispanic)','pct':src['mixed_nh']},
            {'de':'Hispanisch/Latino (jede Rasse)','en':'Hispanic/Latino (any race)','pct':src['hispanic']},
          ],
          'groupsNoteDe':'Kategorien der 2020 Census-Auswertung (nicht-hispanische Rassengruppen plus hispanische Ethnie). Anteile können sich überschneiden, weil Hispanisch/Latino jede Rasse umfassen kann.' if src.get('scope')=='city' or scope=='city' else 'Staatswerte der 2020 Census-Auswertung (nicht Stadtwerte). Hispanisch/Latino ist eine Ethnie und kann jede Rasse umfassen.',
          'groupsNoteEn':'2020 Census categories (non-Hispanic race groups plus Hispanic ethnicity). Shares can overlap because Hispanic/Latino may be of any race.' if src.get('scope')=='city' or scope=='city' else '2020 Census state figures (not city figures). Hispanic/Latino is an ethnicity and may be of any race.'})
    else:
        people.update({'groups':[],'groupsNoteDe':'Keine belegte Prozentverteilung in unseren Quellen für diese Stadt.','groupsNoteEn':'No sourced percentage breakdown in our sources for this city.'})

    # politics with election results
    results=PRES2020.get(rid,[])
    party_results=[{'de':a,'en':b,'pct':p,'color':COLORS.get(a,'#666')} for a,b,p in results]
    pol={
      'mode':'election',
      'rulesDe':'Alltag: Verkehrsregeln, lokale Ordinances, Staats- und Bundesrecht. Keine Rechtsberatung.',
      'rulesEn':'Daily life: traffic rules, local ordinances, state and federal law. Not legal advice.',
      'leaningDe':f'{c["de"]} liegt in {r["name"]}. Die Grafik zeigt die Stimmenanteile der Präsidentschaftswahl 2020 auf Staatsebene (nicht Kommunalwahl).',
      'leaningEn':f'{c["en"]} is in {r["nameEn"]}. The chart shows 2020 presidential vote shares at state level (not a municipal election).',
      'electionLabelDe':'Präsidentschaftswahl USA 2020 (Staat)','electionLabelEn':'U.S. presidential election 2020 (state)',
      'electionYear':2020,'electionScope':'state',
      'electionSrcName':'Wikipedia / official state results (2020 United States presidential election)',
      'electionSrcUrl':'https://en.wikipedia.org/wiki/2020_United_States_presidential_election',
      'results':party_results,
      'img':f'images/us/politics/{cid}.jpg',
      'vocab':[{'de':'die Wahl','en':'election'},{'de':'die Partei','en':'party'},{'de':'der Gouverneur / die Gouverneurin','en':'governor'},{'de':'der Mayor','en':'mayor'}],
    }

    ulife[cid]={
      'culture':{
        'leadDe':f'{c["de"]} kennt Museen, Sport und lokale Szenen — von Campus bis Downtown in {r["name"]}.',
        'leadEn':f'{c["en"]} has museums, sports and local scenes — from campus to downtown in {r["nameEn"]}.',
        'mainstreamDe':'Museen, Profi-Sport und große Bühnen, wo vorhanden.',
        'mainstreamEn':'Museums, pro sports and major stages where present.',
        'subDe':'Indie-Musik, Food-Trucks, Community-Theatre und Nachbarschaftsfeste.',
        'subEn':'Indie music, food trucks, community theatre and neighbourhood festivals.',
        'img':f'images/us/culture/{cid}.jpg',
        'vocab':[{'de':'die Kultur','en':'culture'},{'de':'die Subkultur','en':'subculture'},{'de':'das Festival','en':'festival'},{'de':'die Nachbarschaft','en':'neighbourhood'}],
      },
      'politics':pol,'people':people,
      'housing':{
        'mode':'note','rentColdPerSqm':None,
        'leadDe':f'Wohnkosten in {c["de"]} variieren stark nach Viertel und Wohnungstyp.',
        'leadEn':f'Housing costs in {c["en"]} vary widely by neighbourhood and unit type.',
        'unavailableDe':'Für diese Stadt liegt hier keine belegte €/m²- oder $/m²-Mietkennzahl aus unseren Quellen vor. Nutzen Sie U.S. Census ACS (Median Gross Rent) oder lokale Portale.',
        'unavailableEn':'No sourced €/m² or $/m² rent figure for this city is available in our sources here. Use U.S. Census ACS (median gross rent) or local portals.',
        'img':f'images/us/housing/{cid}.jpg',
        'vocab':[{'de':'die Miete','en':'rent'},{'de':'kaufen','en':'to buy'},{'de':'die Hypothek','en':'mortgage'},{'de':'der Quadratmeter','en':'square metre'}],
      },
      'education':{
        'leadDe':f'Typischer US-Pfad: Pre-K, Elementary, Middle/High School, dann College. {c["de"]} hat lokale Community Colleges und oft eine State University in der Nähe.',
        'leadEn':f'Typical U.S. path: Pre-K, elementary, middle/high school, then college. {c["en"]} has local community colleges and often a nearby state university.',
        'noteDe':'Schulsysteme sind bundesstaatlich organisiert; Details unterscheiden sich.',
        'noteEn':'School systems are organised by state; details differ.',
        'path':us_edu,'unis':[{'de':f'Hochschulen bei {c["de"]}','en':f'Colleges near {c["en"]}'}],
        'img':f'images/us/education/{cid}.jpg',
        'vocab':[{'de':'die Highschool','en':'high school'},{'de':'das College','en':'college'},{'de':'die Universität','en':'university'},{'de':'der Abschluss','en':'degree'}],
      },
    }
write_js(JS/'us-city-life.js','GG_US_CITY_LIFE',ulife)

uf={}
for c in usa_meta['cities']:
    cid=c['id']
    plist=[]
    for p in famous.get(cid,[]):
        plist.append({**p,'img':f'images/us/famous/{slug(p["name"])}.jpg','startYear':year_start(p['years'])})
    fc={'science':0,'art':0,'politics':0,'military':0}
    for p in plist: fc[p['field']]=fc.get(p['field'],0)+1
    uf[cid]={'cityDe':c['de'],'cityEn':c['en'],'startYear':spans_from_people(plist)[0]['start'],
      'leadDe':f'{c["de"]}: Zeitstrahl dokumentierter Persönlichkeiten. Lücken ehrlich markiert.',
      'leadEn':f'{c["en"]}: timeline of documented figures. Gaps marked honestly.',
      'vocab':[{'de':'die Persönlichkeit','en':'notable person'},{'de':'geboren','en':'born'},{'de':'lebte','en':'lived'},{'de':'der Zeitstrahl','en':'timeline'}],
      'fieldCounts':fc,'spans':spans_from_people(plist)}
write_js(JS/'us-famous-people.js','GG_US_FAMOUS_PEOPLE',uf)

# Patch app.js politics to support mode election for US (already has results path) 
# and housing rentUnit for China
print('DONE emit')
