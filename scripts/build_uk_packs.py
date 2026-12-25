#!/usr/bin/env python3
"""Emit js/uk-data.js, uk-city-life.js, uk-famous-people.js (window.GG_UK_*)."""
import json, re
from pathlib import Path

ROOT = Path('/workspace/germany-guide')
BUILD = ROOT / 'build-notes' / 'countries'
JS = ROOT / 'js'

seed = json.load(open(BUILD/'uk_seed.json'))
meta = json.load(open(BUILD/'uk_meta.json'))
famous_seed = json.load(open(BUILD/'uk_famous_seed.json'))

def slug(s):
    s=s.lower()
    s=re.sub(r'[^a-z0-9]+','-',s).strip('-')
    return s[:70]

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
          {'who':who,'de':'Am einfachsten zu Fuß oder mit dem Bus. Es sind etwa zehn Minuten.','en':'Easiest on foot or by bus. It is about ten minutes.'},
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

def item(name, en, note_en, note_de, img=None):
    d={'name':name,'en':en,'note':note_en,'noteDe':note_de}
    if img: d['img']=img
    return d

def write_js(path, var_name, obj):
    path.write_text('window.' + var_name + ' = ' + json.dumps(obj, ensure_ascii=False, indent=2) + ';\n')
    print('wrote', path, path.stat().st_size)

# ---- DATA ----
states={}
for rid, r in seed['regions'].items():
    sights=[item(a,b,note_en,note_de, f'images/uk/sights/{slug(b)}.jpg') for a,b,note_en,note_de in r['sights']]
    food=[item(a,b,note_en,note_de, f'images/uk/food/{slug(b)}.jpg') for a,b,note_en,note_de in r['food']]
    states[rid]={
      'name':r['name'],'nameEn':r['nameEn'],'capital':r['capital'],
      'tagline':r['tagline'],'taglineDe':r['taglineDe'],
      'sights':sights,'food':food,
      'conversations': make_conversations(r['name'], r['nameEn'], r['sights'][0][0], r['sights'][0][1], r['food'][0][0]),
    }

cities={}
city_by_id={c['id']:c for c in meta['cities']}
for cid, extra in seed['cities'].items():
    cmeta=city_by_id[cid]
    rid=cmeta['state']
    r=seed['regions'][rid]
    sight0=r['sights'][0]; food0=r['food'][0]
    cities[cid]={
      'name':cmeta['de'],'nameEn':cmeta['en'],'state':rid,
      'tagline': f'City in {r["nameEn"]}: {r["tagline"]}',
      'taglineDe': f'Stadt in {r["name"]}: {r["taglineDe"]}',
      'streetView':{
        'img': f'images/uk/streets/{cid}.jpg',
        'title': extra['streetDe'], 'titleEn': extra['streetEn'],
        'briefing': extra['briefEn'], 'briefingDe': extra['briefDe'],
      },
      'sights':[item(a,b,ne,nd, f'images/uk/sights/{slug(b)}.jpg') for a,b,ne,nd in r['sights']],
      'food':[item(a,b,ne,nd, f'images/uk/food/{slug(b)}.jpg') for a,b,ne,nd in r['food']],
      'conversations': make_conversations(cmeta['de'], cmeta['en'], sight0[0], sight0[1], food0[0]),
    }

write_js(JS/'uk-data.js', 'GG_UK_DATA', {'states':states,'cities':cities})

# ---- CITY LIFE ----
# Sourced ONS PIPR Sept 2025 monthly average rents (£). Region-level unless noted.
# https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/october2025
RENT = {
  'GB-LN': (2260, 'Greater London (ONS PIPR, Sept 2025)', 'https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/october2025'),
  'GB-NE': (750, 'North East England average (ONS PIPR, Sept 2025)', 'https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/october2025'),
  # Nation figures when city sits in that nation and no finer figure kept:
  'GB-SCT': (1004, 'Scotland average (ONS PIPR, Sept 2025)', 'https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/october2025'),
  'GB-WLS': (815, 'Wales average (ONS PIPR, Sept 2025)', 'https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/october2025'),
  'GB-NIR': (865, 'Northern Ireland average (ONS PIPR, to July 2025; advertised new lets)', 'https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/october2025'),
}
UK_RENT = 1354
ENG_RENT = 1410

# Census 2021 non-UK born where verified
POP = {
  'london': {
    'foreignPct': 40.6, 'ukBornPct': 59.4, 'year': 2021, 'scope': 'Greater London region',
    'srcName': 'ONS Census 2021 – International migration, England and Wales',
    'srcUrl': 'https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/internationalmigrationenglandandwales/census2021',
    'noteDe': 'Census 2021: 40,6 % der üblichen Einwohner Londons wurden außerhalb des UK geboren (nicht Staatsangehörigkeit).',
    'noteEn': 'Census 2021: 40.6% of London usual residents were born outside the UK (birthplace, not nationality).',
  },
  'cardiff': {
    'foreignPct': 16.5, 'ukBornPct': 83.5, 'year': 2021, 'scope': 'Cardiff local authority',
    'srcName': 'ONS Census 2021 – International migration, England and Wales',
    'srcUrl': 'https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/internationalmigrationenglandandwales/census2021',
    'noteDe': 'Census 2021: Cardiff hatte den höchsten Anteil außerhalb des UK Geborener unter den Local Authorities in Wales (16,5 %).',
    'noteEn': 'Census 2021: Cardiff had the highest non-UK-born share among Welsh local authorities (16.5%).',
  },
}

CULTURE = {
  'london': ('London mischt West-End-Theater, Museen und globale Popkultur mit starken Kiez-Szenen in Brixton, Shoreditch und Southall.',
             'London mixes West End theatre, museums and global pop culture with strong neighbourhood scenes in Brixton, Shoreditch and Southall.',
             'Royal Opera, National Gallery, Premier League und BBC prägen den Mainstream.',
             'Royal Opera, National Gallery, Premier League and the BBC shape the mainstream.',
             'Grime, Drill, Diaspora-Festivals und unabhängige Galerien tragen die Subkultur.',
             'Grime, drill, diaspora festivals and independent galleries carry the subculture.'),
  'manchester': ('Manchester steht für Industrieerbe, Fußball und eine einflussreiche Musikgeschichte von Factory Records bis heute.',
                 'Manchester stands for industrial heritage, football and an influential music history from Factory Records to today.',
                 'Manchester Museum, Bridgewater Hall und die beiden großen Fußballclubs prägen den Mainstream.',
                 'Manchester Museum, Bridgewater Hall and the two big football clubs shape the mainstream.',
                 'Warehouse-Partys, LGBTQ+-Szene im Village und Street-Art in Northern Quarter.',
                 'Warehouse parties, the Village LGBTQ+ scene and street art in the Northern Quarter.'),
  'edinburgh': ('Edinburgh verbindet Festivalstadt, Aufklärungserbe und eine kompakte Altstadt-Skyline.',
                'Edinburgh joins festival city, Enlightenment heritage and a compact Old Town skyline.',
                'Edinburgh International Festival, Fringe und National Museums prägen den Kalender.',
                'Edinburgh International Festival, Fringe and National Museums shape the calendar.',
                'Literaturszenen, Folk-Sessions und studentische Clubs füllen die Nebenstraßen.',
                'Literary scenes, folk sessions and student clubs fill the side streets.'),
  'glasgow': ('Glasgow ist Schottlands größte Stadt mit Museumsmeile, Musikvenues und postindustrieller Kreativwirtschaft.',
              'Glasgow is Scotland’s largest city with a museum mile, music venues and post-industrial creative industries.',
              'Kelvingrove, SSE Hydro und Celtic/Rangers prägen den Mainstream.',
              'Kelvingrove, the SSE Hydro and Celtic/Rangers shape the mainstream.',
              'Indie-Musik, Comedy und Street-Art in Finnieston und dem Merchant City.',
              'Indie music, comedy and street art in Finnieston and the Merchant City.'),
  'birmingham': ('Birmingham ist Englands zweite Stadt: Kanäle, Balti-Viertel und ein großes Konzerthaus.',
                 'Birmingham is England’s second city: canals, the Balti Triangle and a large concert hall.',
                 'Symphony Hall, Library of Birmingham und Commonwealth Games-Erbe prägen den Mainstream.',
                 'Symphony Hall, Library of Birmingham and Commonwealth Games heritage shape the mainstream.',
                 'Multikulturelle Food-Szenen, Digbeth-Street-Art und Nightlife.',
                 'Multicultural food scenes, Digbeth street art and nightlife.'),
  'liverpool': ('Liverpool mischt Hafenheritage, Beatles-Tourismus und eine starke Fußballkultur.',
                'Liverpool mixes port heritage, Beatles tourism and a strong football culture.',
                'Royal Albert Dock, Philharmonic Hall und die beiden Premier-League-Clubs prägen den Mainstream.',
                'Royal Albert Dock, Philharmonic Hall and the two Premier League clubs shape the mainstream.',
                'Warehouse-Raves, Spoken Word und Community-Arts in den nördlichen Vierteln.',
                'Warehouse raves, spoken word and community arts in the northern neighbourhoods.'),
  'bristol': ('Bristol verbindet Hafenstadt, Street-Art und eine unabhängige Musik-/Animationsszene.',
              'Bristol joins harbour city, street art and an independent music/animation scene.',
              'Watershed, Bristol Old Vic und Balloon Fiesta prägen den Mainstream.',
              'Watershed, Bristol Old Vic and the Balloon Fiesta shape the mainstream.',
              'Banksy-Tourismus, Trip-Hop-Erbe und kritische Stadtpolitik-Szenen.',
              'Banksy tourism, trip-hop heritage and critical urban-politics scenes.'),
  'cardiff': ('Cardiff ist Hauptstadt von Wales mit zweisprachigem Alltag, Stadien und Bucht-Kultur.',
              'Cardiff is the capital of Wales with bilingual daily life, stadiums and bay culture.',
              'Welsh National Opera, Principality Stadium und National Museum prägen den Mainstream.',
              'Welsh National Opera, Principality Stadium and National Museum shape the mainstream.',
              'Walisischsprachige Medien, Indie-Musik und Community-Zentren in den Vororten.',
              'Welsh-language media, indie music and community centres in the suburbs.'),
  'belfast': ('Belfast trägt Industrie-, Titanic- und Friedensprozess-Geschichte in eine wachsende Kulturwirtschaft.',
              'Belfast carries industrial, Titanic and peace-process history into a growing cultural economy.',
              'Titanic Belfast, Ulster Orchestra und Großstadien prägen den Mainstream.',
              'Titanic Belfast, Ulster Orchestra and major stadiums shape the mainstream.',
              'Mural-Touren, Trad-Sessions und Community-Arts diesseits und jenseits der historischen Linien.',
              'Mural tours, trad sessions and community arts across the city’s historic lines.'),
  'cambridge': ('Cambridge ist Universitätsstadt mit Colleges an der Cam und einer starken Science-/Start-up-Szene.',
                'Cambridge is a university city with colleges on the Cam and a strong science/start-up scene.',
                'College-Chöre, Fitzwilliam Museum und Science Festival prägen den Mainstream.',
                'College choirs, Fitzwilliam Museum and the Science Festival shape the mainstream.',
                'Studentische Theater, Folk-Clubs und Tech-Meetups am Rand der Labs.',
                'Student theatre, folk clubs and tech meetups at the edge of the labs.'),
  'leeds': ('Leeds ist Einkaufs- und Universitätsstadt mit Viktoria-Arkaden und einer großen Studentenpopulation.',
            'Leeds is a shopping and university city with Victorian arcades and a large student population.',
            'Opera North, First Direct Arena und Royal Armouries prägen den Mainstream.',
            'Opera North, First Direct Arena and the Royal Armouries shape the mainstream.',
            'Indie-Venues, Northern-Quarter-ähnliche Viertelkultur und Festival-Ableger.',
            'Indie venues, Northern Quarter–style neighbourhood culture and festival offshoots.'),
  'nottingham': ('Nottingham verbindet Robin-Hood-Marke, Spitzenindustriegeschichte und eine junge Universitätsstadt.',
                 'Nottingham joins Robin Hood branding, lace-industry history and a young university city.',
                 'Theatre Royal, Motorpoint Arena und Schlossgelände prägen den Mainstream.',
                 'Theatre Royal, Motorpoint Arena and the castle site shape the mainstream.',
                 'Studentische Nightlife, Independent Cinemas und Community-Arts in Hockley.',
                 'Student nightlife, independent cinemas and community arts in Hockley.'),
  'brighton': ('Brighton ist Seebad mit LGBTQ+-Sichtbarkeit, Pavilion und Festivaldichte an der Südküste.',
               'Brighton is a seaside resort with LGBTQ+ visibility, the Pavilion and dense festivals on the south coast.',
               'Royal Pavilion, Brighton Festival und Premier-League-Fußball prägen den Mainstream.',
               'Royal Pavilion, Brighton Festival and Premier League football shape the mainstream.',
               'Pride, Independent Cafés in North Laine und alternative Strandkultur.',
               'Pride, independent cafés in North Laine and alternative beach culture.'),
  'newcastle': ('Newcastle ist Geordie-Stadt an der Tyne mit Brücken-Skyline und starker Theater-/Musikszene.',
                'Newcastle is a Geordie city on the Tyne with a bridge skyline and a strong theatre/music scene.',
                'Theatre Royal, Sage Gateshead (The Glasshouse) und St. James’ Park prägen den Mainstream.',
                'Theatre Royal, Sage Gateshead (The Glasshouse) and St James’ Park shape the mainstream.',
                'Quayside-Nightlife, Folk und Community-Arts in den östlichen Vierteln.',
                'Quayside nightlife, folk and community arts in the eastern neighbourhoods.'),
}

EDU = {
  'london': (['University College London','Imperial College London','London School of Economics','King’s College London'], False),
  'manchester': (['University of Manchester','Manchester Metropolitan University'], False),
  'edinburgh': (['University of Edinburgh','Heriot-Watt University'], False),
  'glasgow': (['University of Glasgow','University of Strathclyde','Glasgow School of Art'], False),
  'birmingham': (['University of Birmingham','Aston University','Birmingham City University'], False),
  'liverpool': (['University of Liverpool','Liverpool John Moores University'], False),
  'bristol': (['University of Bristol','University of the West of England'], False),
  'cardiff': (['Cardiff University','Cardiff Metropolitan University'], False),
  'belfast': (["Queen's University Belfast",'Ulster University'], False),
  'cambridge': (['University of Cambridge','Anglia Ruskin University'], False),
  'leeds': (['University of Leeds','Leeds Beckett University'], False),
  'nottingham': (['University of Nottingham','Nottingham Trent University'], False),
  'brighton': (['University of Brighton','University of Sussex (nearby Falmer)'], False),
  'newcastle': (['Newcastle University','Northumbria University'], False),
}

edu_path=[
  {'de':'Early years / Kindergarten-ähnlich','en':'Early years'},
  {'de':'Primary School','en':'Primary school'},
  {'de':'Secondary School','en':'Secondary school'},
  {'de':'Sixth Form / College oder Ausbildung','en':'Sixth form / college or apprenticeships'},
  {'de':'Universität / Higher Education','en':'University / higher education'},
]

life={}
for cid, cmeta in city_by_id.items():
    rid=cmeta['state']
    r=seed['regions'][rid]
    cult = CULTURE.get(cid)
    if not cult:
        cult=(f'{cmeta["de"]} liegt in {r["name"]}.', f'{cmeta["en"]} sits in {r["nameEn"]}.',
              'Lokale Theater, Museen und Sport prägen den Mainstream.','Local theatres, museums and sport shape the mainstream.',
              'Nachbarschaftsinitiativen und Musikclubs tragen die Subkultur.','Neighbourhood groups and music clubs carry the subculture.')
    unis, six = EDU.get(cid, ([f'Universities linked to {cmeta["en"]}'], False))

    # politics — leave results empty (no invented tallies); general UK framing
    politics={
      'electionLabelDe':'Kommunal- / Parlamentswahlen (Quelle offen)',
      'electionLabelEn':'Local / parliamentary elections (source pending)',
      'electionYear': None,
      'electionScope': 'city',
      'electionSrcName': None,
      'electionSrcUrl': None,
      'results': [],
      'rulesDe': 'Das Vereinigte Königreich ist eine konstitutionelle Monarchie mit Parlament in Westminster. Schottland, Wales und Nordirland haben devolved legislatures; England wird vor allem über das UK-Parlament und Kommunen verwaltet. Kommunalwahlen und UK-Unterhauswahlen folgen unterschiedlichen Zyklen.',
      'rulesEn': 'The United Kingdom is a constitutional monarchy with Parliament at Westminster. Scotland, Wales and Northern Ireland have devolved legislatures; England is governed mainly via the UK Parliament and local councils. Local and UK general elections follow different cycles.',
      'leaningDe': 'Parteistimmenanteile werden nur gezeigt, wenn eine geprüfte Quelle vorliegt — hier bewusst leer gelassen.',
      'leaningEn': 'Party vote shares are shown only when a verified source is available — left empty here on purpose.',
      'img': f'images/uk/politics/{cid}.jpg',
      'vocab':[{'de':'das Parlament','en':'parliament'},{'de':'die Devolution','en':'devolution'},{'de':'die Kommunalwahl','en':'local election'},{'de':'die Unterhauswahl','en':'general election'}],
    }

    pop = POP.get(cid)
    if pop:
        people={
          'germanPct': None,  # UK context: use uk-born fields via lead text; keep schema flexible
          'foreignPct': pop['foreignPct'],
          'ukBornPct': pop['ukBornPct'],
          'year': pop['year'],
          'scope': pop['scope'],
          'srcName': pop['srcName'],
          'srcUrl': pop['srcUrl'],
          'groups': [],
          'leadDe': pop['noteDe'] + ' Die UK-Statistik berichtet Geburtsland bzw. Pass — keine „Rassen“-Kategorien wie in den USA.',
          'leadEn': pop['noteEn'] + ' UK statistics report country of birth or passports — not U.S.-style race categories.',
          'img': f'images/uk/people/{cid}.jpg',
          'vocab':[{'de':'im Ausland geboren','en':'born abroad'},{'de':'die Volkszählung','en':'census'},{'de':'der Pass','en':'passport'}],
        }
    else:
        people={
          'foreignPct': None,
          'year': 2021,
          'scope': 'city / local authority (figure pending)',
          'srcName': None,
          'srcUrl': None,
          'groups': [],
          'leadDe': f'Für {cmeta["de"]} ist hier noch kein geprüfter Census-Anteil hinterlegt. UK-Statistik nutzt Geburtsland/Pass, keine Rassenkategorien. Diagramm bewusst leer.',
          'leadEn': f'No verified census share is stored yet for {cmeta["en"]}. UK statistics use birthplace/passport, not race categories. Chart left empty on purpose.',
          'img': f'images/uk/people/{cid}.jpg',
          'vocab':[{'de':'im Ausland geboren','en':'born abroad'},{'de':'die Volkszählung','en':'census'}],
        }

    rent_info = RENT.get(rid)
    if rent_info:
        rent_val, rent_scope, rent_url = rent_info
        housing={
          'rentMonthlyGbp': rent_val,
          'rentColdPerSqm': None,  # UK source is monthly average rent, not €/m²
          'rentSrc': {
            'name': 'ONS Price Index of Private Rents (PIPR)',
            'year': 2025,
            'url': rent_url,
            'noteDe': f'Durchschnittliche private Monatsmiete: £{rent_val}. Scope: {rent_scope}. Nicht €/m².',
            'noteEn': f'Average private monthly rent: £{rent_val}. Scope: {rent_scope}. Not €/m².',
            'scope': rent_scope,
          },
          'nationalRentMonthlyGbp': UK_RENT,
          'nationalRentSrc': {
            'name': 'ONS PIPR UK average', 'year': 2025,
            'url': rent_url,
            'noteDe': f'UK-Durchschnitt £{UK_RENT} (Sept 2025).',
            'noteEn': f'UK average £{UK_RENT} (Sept 2025).',
            'scope': 'United Kingdom',
          },
          'buyAptPerSqm': None,
          'buyHousePerSqm': None,
          'buySrc': None,
          'leadDe': f'Wohnen in und um {cmeta["de"]}: gezeigte Miete ist die ONS-PIPR-Monatsmiete für den genannten Scope (£), kein erfundener €/m²-Wert. Kaufpreise pro m² hier absichtlich leer.',
          'leadEn': f'Housing in and around {cmeta["en"]}: the rent shown is the ONS PIPR monthly average for the stated scope (£), not an invented €/m² figure. Purchase €/m² left empty on purpose.',
          'img': f'images/uk/housing/{cid}.jpg',
          'vocab':[{'de':'die Miete','en':'rent'},{'de':'privat vermietet','en':'privately rented'},{'de':'der Durchschnitt','en':'average'}],
        }
    else:
        housing={
          'rentMonthlyGbp': None,
          'rentColdPerSqm': None,
          'rentSrc': None,
          'nationalRentMonthlyGbp': UK_RENT,
          'nationalRentSrc': {
            'name': 'ONS PIPR UK average', 'year': 2025,
            'url': 'https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/october2025',
            'noteDe': f'UK-Durchschnitt £{UK_RENT} (Sept 2025) als Vergleich; Stadt-/Regionswert noch nicht hinterlegt.',
            'noteEn': f'UK average £{UK_RENT} (Sept 2025) for comparison; city/region value not stored yet.',
            'scope': 'United Kingdom',
          },
          'buyAptPerSqm': None,
          'buyHousePerSqm': None,
          'buySrc': None,
          'leadDe': f'Für {cmeta["de"]} ist noch keine geprüfte lokale ONS-Monatsmiete hinterlegt — Diagramm leer statt Schätzung. UK-Durchschnitt £{UK_RENT} (ONS PIPR Sept 2025) nur als Referenz.',
          'leadEn': f'No verified local ONS monthly rent is stored yet for {cmeta["en"]} — chart empty rather than guessed. UK average £{UK_RENT} (ONS PIPR Sept 2025) for reference only.',
          'img': f'images/uk/housing/{cid}.jpg',
          'vocab':[{'de':'die Miete','en':'rent'},{'de':'der Durchschnitt','en':'average'}],
        }

    life[cid]={
      'culture':{
        'leadDe':cult[0],'leadEn':cult[1],
        'mainstreamDe':cult[2],'mainstreamEn':cult[3],
        'subDe':cult[4],'subEn':cult[5],
        'img': f'images/uk/culture/{cid}.jpg',
        'vocab':[{'de':'die Kultur','en':'culture'},{'de':'die Subkultur','en':'subculture'},{'de':'das Viertel','en':'neighbourhood'}],
      },
      'politics': politics,
      'people': people,
      'housing': housing,
      'education':{
        'leadDe': f'Schulpflicht und Curricula unterscheiden sich zwischen England, Wales, Schottland und Nordirland. In {cmeta["de"]} prägen lokale Schulen und die genannten Hochschulen den Bildungsweg.',
        'leadEn': f'School ages and curricula differ across England, Wales, Scotland and Northern Ireland. In {cmeta["en"]}, local schools and the universities listed shape the education path.',
        'noteDe': 'Early years, Primary, Secondary, dann Sixth Form/College oder Ausbildung, danach Universität — vereinfachtes UK-Schema.',
        'noteEn': 'Early years, primary, secondary, then sixth form/college or apprenticeships, then university — simplified UK schema.',
        'unis':[{'de':u,'en':u} for u in unis],
        'path': edu_path,
        'sixYearPrimary': six,
        'img': f'images/uk/education/{cid}.jpg',
        'vocab':[{'de':'die Grundschule','en':'primary school'},{'de':'die Sekundarschule','en':'secondary school'},{'de':'die Universität','en':'university'}],
      },
    }

write_js(JS/'uk-city-life.js', 'GG_UK_CITY_LIFE', life)

# ---- FAMOUS ----
def spans_from_people(people):
    if not people:
        return [{'start':1800,'end':2026,'people':[]}]
    lo=min(p.get('startYear',1900) for p in people)
    lo=(lo//50)*50
    spans=[]
    for s in range(lo, 2050, 50):
        e=min(s+49,2026)
        if s>2026: break
        bucket=[]
        for p in people:
            if s <= p.get('startYear',1900) <= e:
                q={k:v for k,v in p.items() if k!='startYear'}
                q['img']=None  # fill later when portrait exists
                bucket.append(q)
        spans.append({'start':s,'end':e,'people':bucket})
    return spans

famous={}
for cid, cmeta in city_by_id.items():
    people=famous_seed.get(cid, [])
    # field counts
    fc={'science':0,'art':0,'politics':0,'military':0}
    for p in people:
        fc[p['field']]=fc.get(p['field'],0)+1
    famous[cid]={
      'cityDe': cmeta['de'], 'cityEn': cmeta['en'],
      'startYear': min((p['startYear'] for p in people), default=1800),
      'leadDe': f'Berühmte Menschen mit Bezug zu {cmeta["de"]} — geboren oder gewirkt. Lücken bleiben sichtbar; Porträts nur mit freier Lizenz.',
      'leadEn': f'Famous people linked to {cmeta["en"]} — born or lived/worked there. Gaps stay visible; portraits only with a free licence.',
      'vocab':[{'de':'berühmte Menschen','en':'famous people'},{'de':'geboren','en':'born'},{'de':'gewirkt','en':'worked / lived'}],
      'fieldCounts': fc,
      'spans': spans_from_people(people),
    }

write_js(JS/'uk-famous-people.js', 'GG_UK_FAMOUS_PEOPLE', famous)
print('cities', len(cities), 'states', len(states), 'life', len(life), 'famous', len(famous))
print('people total', sum(sum(len(s['people']) for s in v['spans']) for v in famous.values()))
