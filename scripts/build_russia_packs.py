#!/usr/bin/env python3
"""Emit ru-data.js, ru-city-life.js, ru-famous-people.js for Germany Guide."""
import json, re
from pathlib import Path

ROOT = Path('/workspace/germany-guide')
BUILD = ROOT / 'build-notes' / 'countries'
JS = ROOT / 'js'

meta = json.load(open(BUILD / 'russia_meta.json'))
caps = json.load(open(BUILD / 'ru_capitals.json'))
display = json.load(open(BUILD / 'ru_display_names.json'))

def make_conversations(place_de, place_en, sight_de, sight_en, food_de, local_who='Einheimischer'):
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
          {'who':who,'de':'Das lohnt sich. Planen Sie etwas Zeit ein.','en':'That is worth it. Allow some time.'},
        ],
        'vocab':[{'de':'das Viertel','en':'neighbourhood'},{'de':'lebendig','en':'lively'},{'de':'die Rushhour','en':'rush hour'},{'de':'öffentlich','en':'public'},{'de':'sich lohnen','en':'to be worth it'},{'de':'die Zeit','en':'time'}]},
      'B2': {'title': f'Wohnen und Arbeiten in {place_de}', 'titleEn': f'Living and working in {place_en}',
        'lines':[
          {'who':'Kollege','de':f'Überlegst du, länger in {place_de} zu bleiben?','en':f'Are you thinking of staying longer in {place_en}?'},
          {'who':who,'de':'Ja, vielleicht. Die Stadt hat viel Energie, aber Wohnungen sind nicht überall günstig.','en':'Yes, maybe. The city has a lot of energy, but flats are not cheap everywhere.'},
          {'who':'Kollege','de':'Wie sucht man hier am besten eine Wohnung?','en':'What is the best way to look for a flat here?'},
          {'who':who,'de':'Über lokale Portale und Netzwerke. Manchmal hilft auch die Firma mit einer Übergangslösung.','en':'Through local portals and networks. Sometimes the company also helps with a temporary solution.'},
          {'who':'Kollege','de':f'Und freizeitlich? Neben {sight_de} und gutem {food_de}?','en':f'And for free time? Besides {sight_en} and good {food_de}?'},
          {'who':who,'de':'Parks, kleine Konzerte, Märkte. Wenn man die Sprache übt, kommt man schneller an.','en':'Parks, small concerts, markets. If you practise the language, you settle in faster.'},
        ],
        'vocab':[{'de':'die Energie','en':'energy'},{'de':'günstig','en':'inexpensive'},{'de':'das Portal','en':'portal'},{'de':'die Übergangslösung','en':'temporary arrangement'},{'de':'freizeitlich','en':'in free time'},{'de':'ankommen','en':'to settle in'}]},
      'C1': {'title': f'Stadtgespräch: Wandel in {place_de}', 'titleEn': f'City talk: change in {place_en}',
        'lines':[
          {'who':'Journalistin','de':f'Viele sagen, {place_de} verändere sich schnell. Was fällt Ihnen besonders auf?','en':f'Many say {place_en} is changing quickly. What strikes you most?'},
          {'who':who,'de':'Einerseits neue Infrastruktur und Tourismus, andererseits der Wunsch, lokale Identität zu bewahren.','en':'On the one hand new infrastructure and tourism, on the other the wish to preserve local identity.'},
          {'who':'Journalistin','de':'Spüren Sie Konflikte zwischen Wachstum und Alltag der Einwohnerinnen und Einwohner?','en':'Do you sense conflicts between growth and residents’ everyday life?'},
          {'who':who,'de':'Ja, etwa bei Mieten und Verkehr. Gleichzeitig entstehen neue Arbeitsplätze und Kulturorte.','en':'Yes, for example with rents and traffic. At the same time new jobs and cultural venues appear.'},
          {'who':'Journalistin','de':'Was würden Sie Gästen raten, die die Stadt ernsthaft verstehen wollen?','en':'What would you advise guests who want to understand the city seriously?'},
          {'who':who,'de':f'Nicht nur {sight_de} abhaken. Mit Menschen sprechen, Märkte besuchen, die Geschichte lesen.','en':f'Do not just tick off {sight_en}. Talk to people, visit markets, read the history.'},
        ],
        'vocab':[{'de':'die Infrastruktur','en':'infrastructure'},{'de':'die Identität','en':'identity'},{'de':'bewahren','en':'to preserve'},{'de':'das Wachstum','en':'growth'},{'de':'abhaken','en':'to tick off'},{'de':'ernsthaft','en':'seriously'}]},
      'C2': {'title': f'Reflexion: {place_de} im Vergleich', 'titleEn': f'Reflection: {place_en} in comparison',
        'lines':[
          {'who':'Dozentin','de':f'Wenn Sie {place_de} mit anderen Städten vergleichen: Was ist unverwechselbar?','en':f'If you compare {place_en} with other cities: what is distinctive?'},
          {'who':who,'de':'Die Mischung aus Geschichte und Gegenwart. Man spürt Schichten — politische, kulturelle, kulinarische.','en':'The mix of history and present. You sense layers — political, cultural, culinary.'},
          {'who':'Dozentin','de':'Welche Rolle spielt Sprache im öffentlichen Raum?','en':'What role does language play in public space?'},
          {'who':who,'de':'Sie steuert Zugehörigkeit. Wer ein paar Wörter lernt, wird anders wahrgenommen — auch als Lernende oder Lernender.','en':'It shapes belonging. Anyone who learns a few words is perceived differently — including as a learner.'},
          {'who':'Dozentin','de':'Und was bleibt, wenn Tourismus und Globalisierung zunehmen?','en':'And what remains when tourism and globalisation increase?'},
          {'who':who,'de':f'Hoffentlich der Charakter der Viertel und Gerichte wie {food_de} — nicht nur als Kulisse, sondern als gelebter Alltag.','en':f'Hopefully the character of the neighbourhoods and dishes like {food_de} — not only as a backdrop, but as lived everyday life.'},
        ],
        'vocab':[{'de':'unverwechselbar','en':'distinctive'},{'de':'die Schicht','en':'layer'},{'de':'die Zugehörigkeit','en':'belonging'},{'de':'wahrnehmen','en':'to perceive'},{'de':'die Kulisse','en':'backdrop'},{'de':'gelebt','en':'lived'}]},
    }

def slugify(s):
    s = s.lower()
    s = re.sub(r'[^a-z0-9]+', '-', s)
    return s.strip('-') or 'item'

# Curated overrides: region_id -> content
CURATED = {
'RU-MOS': {
  'taglineDe':'Hauptstadt Russlands: Kreml, Museen und dichte Stadtkultur.',
  'tagline':'Russia’s capital: the Kremlin, museums and dense urban culture.',
  'sights':[
    ('Kreml','Kremlin','Festungsanlage und Sitz der Präsidialverwaltung am Roten Platz.','Fortress complex and seat of the presidential administration on Red Square.'),
    ('Roter Platz','Red Square','Historischer Platz zwischen Kreml, Kaufhaus GUM und Basilius-Kathedrale.','Historic square between the Kremlin, GUM and St Basil’s Cathedral.'),
    ('Tretjakow-Galerie','Tretyakov Gallery','Bedeutende Sammlung russischer Kunst vom Mittelalter bis zur Moderne.','Major collection of Russian art from the Middle Ages to modern times.'),
  ],
  'food':[
    ('Bliny','Bliny','Dünne Pfannkuchen, süß oder herzhaft mit Sahne, Kaviar oder Füllung.','Thin pancakes, sweet or savoury with cream, caviar or filling.'),
    ('Borschtsch','Borscht','Rote-Bete-Suppe, oft mit Sahne — in Moskau in vielen Varianten.','Beetroot soup, often with sour cream — many variants in Moscow.'),
    ('Pelmeni','Pelmeni','Gefüllte Teigtaschen, typisch mit Fleisch, in Brühe oder mit Butter.','Filled dumplings, typically with meat, in broth or with butter.'),
  ],
  'street':('Tverskaya-Straße','Tverskaya Street','Zentrale Prachtstraße vom Manegeplatz Richtung Norden mit Läden und Theatern.','Central boulevard from Manege Square northward with shops and theatres.'),
},
'RU-SPE': {
  'taglineDe':'Kulturhauptstadt an der Newa: Paläste, Kanäle und Weiße Nächte.',
  'tagline':'Cultural capital on the Neva: palaces, canals and White Nights.',
  'sights':[
    ('Eremitage','Hermitage','Eines der größten Museen der Welt im Winterpalast.','One of the world’s largest museums in the Winter Palace.'),
    ('Peter-und-Paul-Festung','Peter and Paul Fortress','Gründungsort der Stadt mit Kathedrale und Festungsmauern.','Founding site of the city with cathedral and fortress walls.'),
    ('Isaakskathedrale','Saint Isaac’s Cathedral','Monumentale Kuppelkirche und Aussichtspunkt über die Innenstadt.','Monumental domed cathedral and viewpoint over the centre.'),
  ],
  'food':[
    ('Smoked whitefish / Geräucherter Weißfisch','Smoked whitefish','Nordische Fischspezialität an der Ostsee und Newa.','Northern fish specialty from the Baltic and Neva.'),
    ('Pirozhki','Pirozhki','Kleine gefüllte Teigtaschen aus dem Ofen oder der Pfanne.','Small filled buns from the oven or pan.'),
    ('Beef Stroganoff','Beef Stroganoff','Geschmortes Rind in saurer Sahnesauce — klassisch mit Petersburger Bezug.','Braised beef in sour-cream sauce — classically linked to St Petersburg.'),
  ],
  'street':('Newski-Prospekt','Nevsky Prospect','Hauptboulevard mit Geschäften, Kirchen und dem Blick zur Admiralität.','Main boulevard with shops, churches and a view toward the Admiralty.'),
},
'RU-NVS': {
  'taglineDe':'Größte Stadt Sibiriens: Wissenschaftsstadt Akademgorodok und Ob.',
  'tagline':'Siberia’s largest city: Akademgorodok science town and the Ob River.',
  'sights':[
    ('Opernhaus Nowosibirsk','Novosibirsk Opera and Ballet Theatre','Eines der größten Theatergebäude Russlands am Leninplatz.','One of Russia’s largest theatre buildings on Lenin Square.'),
    ('Akademgorodok','Akademgorodok','Wissenschaftsstadt südlich der Stadt mit Instituten und Wäldern.','Science town south of the city with institutes and forests.'),
    ('Schloss der Jugend / Flussufer Ob','Ob River embankment','Promenade und Freizeit am großen sibirischen Strom.','Promenade and leisure along the great Siberian river.'),
  ],
  'food':[
    ('Pelmeni sibirisch','Siberian pelmeni','Fleischgefüllte Teigtaschen — Inbegriff sibirischer Hausmannskost.','Meat-filled dumplings — emblem of Siberian home cooking.'),
    ('Ukha','Ukha','Klare Fischsuppe, oft mit Süßwasserfisch.','Clear fish soup, often with freshwater fish.'),
    ('Pilze und Beeren','Mushrooms and berries','Waldprodukte der Taiga in Suppen, Beilagen und Marmeladen.','Taiga forest products in soups, sides and preserves.'),
  ],
  'street':('Krasny Prospekt','Krasny Prospekt','Lange Hauptachse mit Plätzen, Museen und sowjetischer Architektur.','Long main axis with squares, museums and Soviet-era architecture.'),
},
'RU-SVE': {
  'taglineDe':'Ural-Metropole: Industriegeschichte und Grenze Europa–Asien.',
  'tagline':'Urals metropolis: industrial history and the Europe–Asia boundary.',
  'sights':[
    ('Kirche auf dem Blut','Church on the Blood','Kirche am Ort der Ermordung der Zarenfamilie 1918.','Church on the site of the 1918 killing of the imperial family.'),
    ('Sevastyanov-Haus','Sevastyanov House','Auffälliges historistisches Gebäude am Stadtteich.','Striking historicist building by the city pond.'),
    ('Vysotsky-Aussicht','Vysotsky viewpoint','Hochhaus-Aussicht über die Innenstadt und den Iset.','High-rise viewpoint over the centre and the Iset River.'),
  ],
  'food':[
    ('Ural-Pelmeni','Ural pelmeni','Regionale Teigtaschenkultur der Bergbau- und Industrieregion.','Regional dumpling culture of the mining and industrial region.'),
    ('Schaschlik','Shashlik','Gegrillte Fleischspieße — beliebt in Parks und Höfen.','Grilled meat skewers — popular in parks and courtyards.'),
    ('Honigkuchen','Honey cake (medovik)','Mehrschichtige Honigtorte als Café-Klassiker.','Layered honey cake as a café classic.'),
  ],
  'street':('Prospekt Lenina','Lenin Avenue','Zentrale Achse mit Theater, Plätzen und Ural-Alltag.','Central axis with theatre, squares and Urals everyday life.'),
},
'RU-TA': {
  'taglineDe':'Hauptstadt Tatarstans: Kreml von Kasan und wolga-tatarische Kultur.',
  'tagline':'Capital of Tatarstan: Kazan Kremlin and Volga Tatar culture.',
  'sights':[
    ('Kasaner Kreml','Kazan Kremlin','UNESCO-Welterbe mit Kul-Scharif-Moschee und Mariä-Verkündigungs-Kathedrale.','UNESCO World Heritage site with Kul Sharif Mosque and Annunciation Cathedral.'),
    ('Kul-Scharif-Moschee','Kul Sharif Mosque','Große moderne Moschee im Kreml als Wahrzeichen.','Large modern mosque in the Kremlin as a landmark.'),
    ('Bauman-Straße','Bauman Street','Fußgängerstraße mit Cafés und Straßenmusik.','Pedestrian street with cafés and street music.'),
  ],
  'food':[
    ('Echpochmak','Echpochmak','Dreieckige tatarische Pastete mit Fleisch und Kartoffeln.','Triangular Tatar pastry with meat and potatoes.'),
    ('Tschak-Tschak','Chak-chak','Süße Honig-Teigstückchen — Festtagsgebäck.','Sweet honey dough pieces — festive pastry.'),
    ('Kystyby','Kystyby','Fladen mit Kartoffel- oder Hirsefüllung.','Flatbread with potato or millet filling.'),
  ],
  'street':('Bauman-Straße','Bauman Street','Belebte Fußgängerzone im Zentrum von Kasan.','Lively pedestrian zone in central Kazan.'),
},
'RU-PRI': {
  'taglineDe':'Pazifikhafen am Goldenen Horn: Tor zum Fernen Osten.',
  'tagline':'Pacific port on the Golden Horn: gateway to the Far East.',
  'sights':[
    ('Russki-Brücke','Russky Bridge','Seilbrücke zur Russki-Insel — Wahrzeichen der Stadt.','Cable-stayed bridge to Russky Island — city landmark.'),
    ('Adlerfelsen / Orlinyie Gnezdo','Eagle’s Nest viewpoint','Aussicht über Bucht und Hafen.','Viewpoint over bay and harbour.'),
    ('Uliza Fokina / Sportivnaya Hafen','Fokina Street / harbour front','Zentrum und Uferpromenade am Goldenen Horn.','Centre and waterfront on the Golden Horn.'),
  ],
  'food':[
    ('Meeresfrüchte vom Pazifik','Pacific seafood','Krabben, Jakobsmuscheln und Fisch aus dem Japanischen Meer.','Crab, scallops and fish from the Sea of Japan.'),
    ('Pelmeni mit Meeresfrüchten','Seafood pelmeni','Fernöstliche Variante der Teigtaschen.','Far-Eastern dumpling variant.'),
    ('Kimchi und Marktstände','Kimchi and market stalls','Koreanisch beeinflusste Küche der Grenzregion.','Korean-influenced cooking of the border region.'),
  ],
  'street':('Svetlanskaya-Straße','Svetlanskaya Street','Historische Hauptstraße parallel zur Bucht.','Historic main street parallel to the bay.'),
},
}
# Generic regional defaults by type keywords
DEFAULT_FOOD = [
  ('Pelmeni','Pelmeni','Gefüllte Teigtaschen — weit verbreitetes Alltagsgericht.','Filled dumplings — a widespread everyday dish.'),
  ('Borschtsch','Borscht','Rote-Bete-Suppe mit Gemüse und oft Sauerrahm.','Beetroot soup with vegetables and often sour cream.'),
  ('Kasha / Buchweizen','Buckwheat kasha','Buchweizenbrei als Grundnahrung — herzhaft oder milde.','Buckwheat porridge as a staple — savoury or mild.'),
]

# Per-region sight/food extras (id -> list)
REGION_EXTRA = {
'RU-KGD': {
  'taglineDe':'Exklave an der Ostsee: preußisch-russische Schichtungen und Bernstein.',
  'tagline':'Baltic exclave: Prussian–Russian layers and amber.',
  'sights':[('Königsberger Dom / Dominsel','Königsberg Cathedral','Gotische Kathedrale auf der Dominsel, mit Kant-Grab.','Gothic cathedral on Kneiphof island, with Kant’s tomb.'),
            ('Bernsteinmuseum','Amber Museum','Museum im Dohna-Turm zur Bernsteinküste.','Museum in the Dohna Tower on amber heritage.'),
            ('Fischdorf','Fish Village','Rekonstruiertes Uferquartier mit Speichern und Brücken.','Reconstructed waterfront quarter with warehouses and bridges.')],
  'food':[('Ostseefisch','Baltic fish','Frischer und geräucherter Fisch der Bernsteinküste.','Fresh and smoked fish from the amber coast.'),
          ('Bernsteinlikör / Honig','Amber liqueur / honey','Lokale Süßwaren und Honigspezialitäten.','Local sweets and honey specialties.'),
          ('Königsberger Klopse (lokal adaptiert)','Königsberger Klopse (locally adapted)','Fleischklöße in Kapernsauce — historisches Rezept der Region.','Meatballs in caper sauce — a historic regional recipe.')],
  'street':('Prospekt Mira / Fischdorf','Mira Avenue / Fish Village','Spaziergang vom Zentrum zum rekonstruierten Ufer.','Walk from the centre to the reconstructed waterfront.'),
},
'RU-KDA': {
  'taglineDe':'Kuban und Schwarzmeernähe: Landwirtschaft und südliches Klima.',
  'tagline':'Kuban and Black Sea proximity: agriculture and a southern climate.',
  'sights':[('Stadion und Ufer Kuban','Kuban riverfront','Promenade und Parkanlagen am Kuban.','Promenade and parks on the Kuban.'),
            ('Katharinen-Kathedrale','Catherine Cathedral','Orthodoxe Kathedrale im Zentrum.','Orthodox cathedral in the centre.'),
            ('Park Krasnodar','Krasnodar Park','Großer Landschaftspark am Stadtrand.','Large landscape park on the city edge.')],
  'food':[('Schaschlik','Shashlik','Gegrilltes Fleisch der südlichen Regionen.','Grilled meat of the southern regions.'),
          ('Adygejski Käse','Adyghe cheese','Weicher Frischkäse aus dem Nordkaukasus-Umfeld.','Soft fresh cheese from the North Caucasus area.'),
          ('Weintrauben und Obst','Grapes and fruit','Obst aus dem Kuban-Landwirtschaftsgürtel.','Fruit from the Kuban farming belt.')],
  'street':('Krasnaya-Straße','Krasnaya Street','Zentrale Fußgänger- und Geschäftsachse.','Central pedestrian and shopping axis.'),
},
'RU-SA': {
  'taglineDe':'Jakutien: Permafrost, Lena und extreme Winter.',
  'tagline':'Yakutia: permafrost, the Lena River and extreme winters.',
  'sights':[('Lena-Ufer','Lena embankment','Promenade am großen sibirischen Strom.','Promenade on the great Siberian river.'),
            ('Museum des Mammute','Mammoth Museum','Ausstellungen zu Mammuts und Permafrost.','Exhibits on mammoths and permafrost.'),
            ('Tschutschur-Muran / Stadtpark','City park areas','Grünflächen und Wintersport im Stadtgebiet.','Green spaces and winter sports in the city.')],
  'food':[('Stroganina','Stroganina','Dünn gehobelter gefrorener Fisch — jakutische Spezialität.','Thinly shaved frozen fish — a Yakut specialty.'),
          ('Rentierfleisch','Reindeer meat','Traditionelle Fleischgerichte der Nordvölker.','Traditional meat dishes of northern peoples.'),
          ('Beeren der Taiga','Taiga berries','Preiselbeeren und andere Wildbeeren.','Lingonberries and other wild berries.')],
  'street':('Prospekt Lenina','Lenin Avenue','Hauptachse von Jakutsk.','Main axis of Yakutsk.'),
},
'RU-CHU': {
  'taglineDe':'Tschukotka am Beringmeer: Arktis und antimeridiannahe Küste.',
  'tagline':'Chukotka on the Bering Sea: Arctic coast near the antimeridian.',
  'sights':[('Anadyr-Ufer','Anadyr waterfront','Hafenstadt am Anadyr-Liman.','Port town on the Anadyr Liman.'),
            ('Tschuktschen-Kulturstätten','Chukchi cultural sites','Museen und Kulturzentren zu indigenen Völkern.','Museums and centres on Indigenous peoples.'),
            ('Tundra-Ränder','Tundra edges','Weite arktische Landschaft um die Stadt.','Wide Arctic landscape around the town.')],
  'food':[('Meeresfrüchte der Beringsee','Bering Sea seafood','Fisch und Krustentiere der Pazifik-Arktis.','Fish and shellfish of the Pacific Arctic.'),
          ('Rentier','Reindeer','Wichtiges traditionelles Nahrungsmittel.','An important traditional food.'),
          ('Beeren und Wildkräuter','Berries and wild herbs','Saisonale Sammelprodukte.','Seasonal foraged foods.')],
  'street':('Anadyr Zentrum','Anadyr centre','Kompakte Straßen der arktischen Verwaltungsstadt.','Compact streets of the Arctic administrative town.'),
},
'UA-43': {
  'taglineDe':'Halbinsel am Schwarzen Meer (völkerrechtlich umstritten; Darstellung wie Natural Earth).',
  'tagline':'Black Sea peninsula (internationally disputed; depicted as in Natural Earth).',
  'sights':[('Palast von Livadija (Region)','Livadia Palace (region)','Historischer Palast an der Südküste — in Reiseführern oft genannt.','Historic palace on the south coast — often listed in guides.'),
            ('Felsenlandschaft Südküste','South-coast cliffs','Steilküste und Seebäder der Halbinsel.','Cliffs and seaside towns of the peninsula.'),
            ('Simferopol Zentrum','Simferopol centre','Verwaltungszentrum der Halbinsel.','Administrative centre of the peninsula.')],
  'food':[('Schwarzmeer-Fisch','Black Sea fish','Fischgerichte der Küche am Schwarzen Meer.','Fish dishes of Black Sea cooking.'),
          ('Tschibureki','Chebureki','Frittierte Fleischpasteten — in der Region verbreitet.','Fried meat pastries — common in the region.'),
          ('Obst und Wein','Fruit and wine','Obstgärten und Weine der Südküste.','Orchards and wines of the south coast.')],
  'street':('Karl-Marx- / Kirov-Bereich','Central Simferopol streets','Straßenraum im Verwaltungszentrum.','Streetscape in the administrative centre.'),
},
'UA-40': {
  'taglineDe':'Hafenstadt auf der Krim (völkerrechtlich umstritten; Darstellung wie Natural Earth).',
  'tagline':'Port city in Crimea (internationally disputed; depicted as in Natural Earth).',
  'sights':[('Grafskaya-Treppe / Hafen','Grafskaya Pier / harbour','Historischer Hafenaufgang und Bucht.','Historic harbour steps and bay.'),
            ('Chersones','Chersonesus','Antike Ruinenstätte am Meer.','Ancient ruins by the sea.'),
            ('Malachow-Hügel / Panorama','Malakhov Kurgan area','Geschichtsträchtige Höhen über der Stadt.','Historic heights above the city.')],
  'food':[('Schwarzmeer-Meeresfrüchte','Black Sea seafood','Fisch und Meeresfrüchte aus der Bucht.','Fish and seafood from the bay.'),
          ('Tschibureki','Chebureki','Frittierte Pasteten.','Fried pastries.'),
          ('Lokale Marktstände','Local market stalls','Obst, Käse und Streetfood.','Fruit, cheese and street food.')],
  'street':('Nakhimov-Prospekt','Nakhimov Avenue','Zentrale Achse zum Hafen.','Central axis toward the harbour.'),
},
}

# Famous people curated (city_id -> list of dicts)
FAMOUS = {
'moscow': [
  {'name':'Dmitri Mendeleev','years':'1834–1907','field':'science','link':'worked','aboutDe':'Dmitri Iwanowitsch Mendelejew ordnete die chemischen Elemente im Periodensystem und arbeitete zeitweise in Moskau und Sankt Petersburg. Seine Systematik wurde zur Grundlage der modernen Chemie und zeigt, wie Beobachtung und Theorie zusammenfinden.','aboutEn':'Dmitri Ivanovich Mendeleev arranged the chemical elements in the periodic table and worked in Moscow and Saint Petersburg. His system became a foundation of modern chemistry and shows how observation and theory meet.','source':'https://en.wikipedia.org/wiki/Dmitri_Mendeleev','startYear':1834},
  {'name':'Andrei Sakharov','years':'1921–1989','field':'science','link':'lived','aboutDe':'Andrei Dmitrijewitsch Sacharow war Physiker und später Menschenrechtsaktivist. In Moskau wurde er zu einer Symbolfigur für wissenschaftliche Verantwortung und politische Freiheit in der späten Sowjetzeit.','aboutEn':'Andrei Dmitrievich Sakharov was a physicist and later a human-rights activist. In Moscow he became a symbol of scientific responsibility and political freedom in the late Soviet period.','source':'https://en.wikipedia.org/wiki/Andrei_Sakharov','startYear':1921},
  {'name':'Sofya Kovalevskaya','years':'1850–1891','field':'science','link':'born','aboutDe':'Sofja Kowalewskaja war eine wegweisende Mathematikerin. Obwohl sie viel im Ausland forschte, ist ihre Biografie eng mit Russland und dem wissenschaftlichen Aufbruch des 19. Jahrhunderts verbunden.','aboutEn':'Sofya Kovalevskaya was a pioneering mathematician. Though she did much of her research abroad, her biography is closely tied to Russia and the scientific opening of the nineteenth century.','source':'https://en.wikipedia.org/wiki/Sofya_Kovalevskaya','startYear':1850},
  {'name':'Leo Tolstoy','years':'1828–1910','field':'art','link':'lived','aboutDe':'Lew Tolstoi, Autor von „Krieg und Frieden“ und „Anna Karenina“, hielt sich häufig in Moskau auf und prägte die russische Literatur und Gesellschaftsdebatte. Seine Werke verbinden Familiengeschichte mit moralischer Suche.','aboutEn':'Leo Tolstoy, author of War and Peace and Anna Karenina, often stayed in Moscow and shaped Russian literature and social debate. His works join family history with a moral search.','source':'https://en.wikipedia.org/wiki/Leo_Tolstoy','startYear':1828},
  {'name':'Alexander Pushkin','years':'1799–1837','field':'art','link':'lived','aboutDe':'Alexander Puschkin gilt als Begründer der modernen russischen Literatursprache. In Moskau geboren, verbindet sein Werk Poesie, Drama und Prosa und bleibt bis heute im Stadtraum präsent.','aboutEn':'Alexander Pushkin is regarded as the founder of modern Russian literary language. Born in Moscow, his work joins poetry, drama and prose and remains present in the cityscape.','source':'https://en.wikipedia.org/wiki/Alexander_Pushkin','startYear':1799},
  {'name':'Wassily Kandinsky','years':'1866–1944','field':'art','link':'born','aboutDe':'Wassily Kandinsky, in Moskau geboren, wurde zu einem Wegbereiter der abstrakten Malerei. Seine Schriften und Bilder verbinden Farbe, Musik und innere Notwendigkeit.','aboutEn':'Wassily Kandinsky, born in Moscow, became a pioneer of abstract painting. His writings and pictures join colour, music and inner necessity.','source':'https://en.wikipedia.org/wiki/Wassily_Kandinsky','startYear':1866},
  {'name':'Catherine the Great','years':'1729–1796','field':'politics','link':'ruled','aboutDe':'Katharina II. regierte das Russische Reich von Sankt Petersburg aus, prägte aber auch die Moskauer Repräsentationskultur. Ihre Herrschaft steht für Aufklärungspolitik und territoriale Expansion.','aboutEn':'Catherine II ruled the Russian Empire from Saint Petersburg but also shaped Moscow’s representational culture. Her reign stands for Enlightenment policy and territorial expansion.','source':'https://en.wikipedia.org/wiki/Catherine_the_Great','startYear':1729},
  {'name':'Yuri Gagarin','years':'1934–1968','field':'science','link':'honoured','aboutDe':'Juri Gagarin war der erste Mensch im Weltraum. In Moskau wird er mit Denkmälern und Museen geehrt; sein Flug 1961 wurde zum globalen Symbol der Raumfahrt.','aboutEn':'Yuri Gagarin was the first human in space. In Moscow he is honoured with monuments and museums; his 1961 flight became a global symbol of spaceflight.','source':'https://en.wikipedia.org/wiki/Yuri_Gagarin','startYear':1934},
],
'saint-petersburg': [
  {'name':'Peter the Great','years':'1672–1725','field':'politics','link':'founded','aboutDe':'Peter I. gründete Sankt Petersburg als „Fenster nach Europa“ und verlegte den Schwerpunkt der Macht an die Ostsee. Seine Reformen veränderten Verwaltung, Heer und Kultur.','aboutEn':'Peter I founded Saint Petersburg as a “window to Europe” and shifted the centre of power to the Baltic. His reforms changed administration, the army and culture.','source':'https://en.wikipedia.org/wiki/Peter_the_Great','startYear':1672},
  {'name':'Fyodor Dostoevsky','years':'1821–1881','field':'art','link':'lived','aboutDe':'Fjodor Dostojewski lebte und schrieb in Sankt Petersburg. Romane wie „Schuld und Sühne“ verbinden psychologische Tiefe mit dem Straßenbild der Stadt.','aboutEn':'Fyodor Dostoevsky lived and wrote in Saint Petersburg. Novels such as Crime and Punishment join psychological depth with the city’s streetscape.','source':'https://en.wikipedia.org/wiki/Fyodor_Dostoevsky','startYear':1821},
  {'name':'Ivan Pavlov','years':'1849–1936','field':'science','link':'worked','aboutDe':'Iwan Pawlow erforschte bedingte Reflexe und erhielt den Nobelpreis für Physiologie. Seine Arbeit in Sankt Petersburg prägte die Verhaltensforschung.','aboutEn':'Ivan Pavlov studied conditioned reflexes and received the Nobel Prize in Physiology. His work in Saint Petersburg shaped behavioural research.','source':'https://en.wikipedia.org/wiki/Ivan_Pavlov','startYear':1849},
  {'name':'Anna Akhmatova','years':'1889–1966','field':'art','link':'lived','aboutDe':'Anna Achmatowa war eine der bedeutendsten Dichterinnen des 20. Jahrhunderts. In Leningrad/Sankt Petersburg schrieb sie über Krieg, Erinnerung und Würde.','aboutEn':'Anna Akhmatova was one of the most important poets of the twentieth century. In Leningrad/Saint Petersburg she wrote about war, memory and dignity.','source':'https://en.wikipedia.org/wiki/Anna_Akhmatova','startYear':1889},
  {'name':'Dmitri Shostakovich','years':'1906–1975','field':'art','link':'born','aboutDe':'Dmitri Schostakowitsch, in Sankt Petersburg geboren, komponierte unter politischem Druck Sinfonien und Kammermusik von internationaler Bedeutung.','aboutEn':'Dmitri Shostakovich, born in Saint Petersburg, composed symphonies and chamber music of international importance under political pressure.','source':'https://en.wikipedia.org/wiki/Dmitri_Shostakovich','startYear':1906},
  {'name':'Mikhail Lomonosov','years':'1711–1765','field':'science','link':'studied','aboutDe':'Michail Lomonossow studierte und wirkte in Sankt Petersburg als Universalgelehrter — Chemie, Physik, Sprache und Geographie.','aboutEn':'Mikhail Lomonosov studied and worked in Saint Petersburg as a polymath — chemistry, physics, language and geography.','source':'https://en.wikipedia.org/wiki/Mikhail_Lomonosov','startYear':1711},
],
'kazan': [
  {'name':'Gabdulla Tukay','years':'1886–1913','field':'art','link':'lived','aboutDe':'Gabdulla Tukai ist ein zentraler Dichter der tatarischen Literatur. In Kasan und Umgebung prägte er Sprache und nationales Selbstverständnis.','aboutEn':'Gabdulla Tukay is a central poet of Tatar literature. In and around Kazan he shaped language and national self-understanding.','source':'https://en.wikipedia.org/wiki/Gabdulla_Tukay','startYear':1886},
  {'name':'Nikolai Lobachevsky','years':'1792–1856','field':'science','link':'worked','aboutDe':'Nikolai Lobatschewski entwickelte die nichteuklidische Geometrie und wirkte an der Universität Kasan.','aboutEn':'Nikolai Lobachevsky developed non-Euclidean geometry and worked at Kazan University.','source':'https://en.wikipedia.org/wiki/Nikolai_Lobachevsky','startYear':1792},
  {'name':'Fyodor Chaliapin','years':'1873–1938','field':'art','link':'born','aboutDe':'Fjodor Schaljapin, in der Nähe von Kasan geboren, wurde einer der berühmtesten Bassisten der Operngeschichte.','aboutEn':'Fyodor Chaliapin, born near Kazan, became one of the most famous basses in opera history.','source':'https://en.wikipedia.org/wiki/Feodor_Chaliapin','startYear':1873},
],
'novosibirsk': [
  {'name':'Mikhail Lavrentyev','years':'1900–1980','field':'science','link':'founded','aboutDe':'Michail Lawrentjew war Mathematiker und treibende Kraft hinter Akademgorodok bei Nowosibirsk, einem Zentrum sibirischer Wissenschaft.','aboutEn':'Mikhail Lavrentyev was a mathematician and a driving force behind Akademgorodok near Novosibirsk, a centre of Siberian science.','source':'https://en.wikipedia.org/wiki/Mikhail_Lavrentyev','startYear':1900},
  {'name':'Yevgeny Mravinsky','years':'1903–1988','field':'art','link':'linked','aboutDe':'Jewgeni Mrawinski war ein bedeutender Dirigent; sein Name ist mit der Musikpflege in Russland verbunden, und Nowosibirsk ehrt die klassische Szene mit einem großen Opernhaus.','aboutEn':'Yevgeny Mravinsky was a major conductor; his name is tied to Russian musical life, and Novosibirsk honours the classical scene with a large opera house.','source':'https://en.wikipedia.org/wiki/Yevgeny_Mravinsky','startYear':1903},
],
'yekaterinburg': [
  {'name':'Boris Yeltsin','years':'1931–2007','field':'politics','link':'born','aboutDe':'Boris Jelzin wurde in der Region Swerdlowsk geboren und wurde erster Präsident der Russischen Föderation. Jekaterinburg bleibt mit seiner politischen Biografie verbunden.','aboutEn':'Boris Yeltsin was born in Sverdlovsk Oblast and became the first president of the Russian Federation. Yekaterinburg remains tied to his political biography.','source':'https://en.wikipedia.org/wiki/Boris_Yeltsin','startYear':1931},
  {'name':'Pavel Bazhov','years':'1879–1950','field':'art','link':'lived','aboutDe':'Pawel Baschow sammelte und schrieb Ural-Erzählungen über Bergleute und Meister. Seine Märchen prägen die regionale Identität.','aboutEn':'Pavel Bazhov collected and wrote Urals tales about miners and craftsmen. His stories shape regional identity.','source':'https://en.wikipedia.org/wiki/Pavel_Bazhov','startYear':1879},
],
'kaliningrad': [
  {'name':'Immanuel Kant','years':'1724–1804','field':'science','link':'lived','aboutDe':'Immanuel Kant lebte und lehrte in Königsberg, dem heutigen Kaliningrad. Seine Kritik der reinen Vernunft prägte die moderne Philosophie.','aboutEn':'Immanuel Kant lived and taught in Königsberg, today’s Kaliningrad. His Critique of Pure Reason shaped modern philosophy.','source':'https://en.wikipedia.org/wiki/Immanuel_Kant','startYear':1724},
],
'nizhny-novgorod': [
  {'name':'Maxim Gorky','years':'1868–1936','field':'art','link':'born','aboutDe':'Maxim Gorki wurde in Nischni Nowgorod geboren. Seine Werke über Armut und Gesellschaft machten ihn zu einem zentralen Autor der russischen Moderne.','aboutEn':'Maxim Gorky was born in Nizhny Novgorod. His works on poverty and society made him a central author of Russian modernism.','source':'https://en.wikipedia.org/wiki/Maxim_Gorky','startYear':1868},
],
'ufa': [
  {'name':'Sergei Aksakov','years':'1791–1859','field':'art','link':'born','aboutDe':'Sergei Aksakow, aus der Gegend von Ufa stammend, schrieb Familienchroniken und Naturbeschreibungen der Wolga-Ural-Region.','aboutEn':'Sergei Aksakov, from the Ufa area, wrote family chronicles and nature writing of the Volga–Urals region.','source':'https://en.wikipedia.org/wiki/Sergey_Aksakov','startYear':1791},
],
'samara': [
  {'name':'Alexei Tolstoy','years':'1883–1945','field':'art','link':'lived','aboutDe':'Alexei Tolstoi (der „rote Graf“) hatte Verbindungen zur Wolgaregion; Samara war zeitweise Evakuierungsort sowjetischer Institutionen im Krieg.','aboutEn':'Aleksey Tolstoy (the “Red Count”) had ties to the Volga region; Samara was at times an evacuation site for Soviet institutions in wartime.','source':'https://en.wikipedia.org/wiki/Aleksey_Nikolayevich_Tolstoy','startYear':1883},
],
'volgograd': [
  {'name':'Vasily Chuikov','years':'1900–1982','field':'military','link':'fought','aboutDe':'Wassili Tschuikow befehligte Truppen in der Schlacht von Stalingrad. Die Stadt Wolgograd bleibt mit diesem Wendepunkt des Zweiten Weltkriegs verbunden.','aboutEn':'Vasily Chuikov commanded troops in the Battle of Stalingrad. Volgograd remains tied to this turning point of the Second World War.','source':'https://en.wikipedia.org/wiki/Vasily_Chuikov','startYear':1900},
],
'rostov-on-don': [
  {'name':'Mikhail Sholokhov','years':'1905–1984','field':'art','link':'linked','aboutDe':'Michail Scholochow, Nobelpreisträger, ist mit dem Don-Kosakenland verbunden; Rostow am Don ist das urbane Tor zu dieser Region.','aboutEn':'Mikhail Sholokhov, a Nobel laureate, is tied to the Don Cossack lands; Rostov-on-Don is the urban gateway to that region.','source':'https://en.wikipedia.org/wiki/Mikhail_Sholokhov','startYear':1905},
],
'irkutsk': [
  {'name':'Valentin Rasputin','years':'1937–2015','field':'art','link':'lived','aboutDe':'Walentin Rasputin schrieb über sibirische Dörfer und den Baikalsee. Irkutsk ist ein kulturelles Zentrum dieser Landschaft.','aboutEn':'Valentin Rasputin wrote about Siberian villages and Lake Baikal. Irkutsk is a cultural centre of that landscape.','source':'https://en.wikipedia.org/wiki/Valentin_Rasputin','startYear':1937},
],
'tomsk': [
  {'name':'Nikolay Kamov','years':'1902–1973','field':'science','link':'linked','aboutDe':'Nikolai Kamow war Hubschrauberkonstrukteur; die Techniktradition Sibiriens und Hochschulen wie in Tomsk stehen für Ingenieursbildung.','aboutEn':'Nikolay Kamov was a helicopter designer; Siberia’s engineering tradition and universities such as Tomsk stand for technical education.','source':'https://en.wikipedia.org/wiki/Nikolay_Kamov','startYear':1902},
],
'vladivostok': [
  {'name':'Vladimir Arsenyev','years':'1872–1930','field':'science','link':'lived','aboutDe':'Wladimir Arsenjew erforschte den Fernen Osten und schrieb über die Udehe und die Taiga. Wladiwostok war Ausgangspunkt vieler Expeditionen.','aboutEn':'Vladimir Arsenyev explored the Far East and wrote about the Udege and the taiga. Vladivostok was a starting point for many expeditions.','source':'https://en.wikipedia.org/wiki/Vladimir_Arsenyev','startYear':1872},
],
'perm': [
  {'name':'Sergei Diaghilev','years':'1872–1929','field':'art','link':'born','aboutDe':'Sergei Djagilew, in der Perm-Region geboren, gründete die Ballets Russes und prägte die europäische Moderne.','aboutEn':'Sergei Diaghilev, born in the Perm region, founded the Ballets Russes and shaped European modernism.','source':'https://en.wikipedia.org/wiki/Sergei_Diaghilev','startYear':1872},
],
'tula': [
  {'name':'Leo Tolstoy','years':'1828–1910','field':'art','link':'lived','aboutDe':'Lew Tolstoi lebte auf Jasnaja Poljana bei Tula. Dort entstanden zentrale Werke und pädagogische Experimente.','aboutEn':'Leo Tolstoy lived at Yasnaya Polyana near Tula. Central works and educational experiments took shape there.','source':'https://en.wikipedia.org/wiki/Leo_Tolstoy','startYear':1828},
],
'yaroslavl': [
  {'name':'Fyodor Volkov','years':'1729–1763','field':'art','link':'born','aboutDe':'Fjodor Wolkow gilt als Begründer des ersten öffentlichen russischen Theaters; Jaroslawl ehrt diese Theatertradition.','aboutEn':'Fyodor Volkov is regarded as founder of the first public Russian theatre; Yaroslavl honours that theatre tradition.','source':'https://en.wikipedia.org/wiki/Fyodor_Volkov','startYear':1729},
],
'veliky-novgorod': [
  {'name':'Yaroslav the Wise','years':'c.978–1054','field':'politics','link':'ruled','aboutDe':'Jaroslaw der Weise prägte die Kiewer Rus; Nowgorod war ein wichtiges Zentrum Handel und Recht in der frühen ostslawischen Geschichte.','aboutEn':'Yaroslav the Wise shaped Kievan Rus’; Novgorod was an important centre of trade and law in early East Slavic history.','source':'https://en.wikipedia.org/wiki/Yaroslav_the_Wise','startYear':978},
],
'pskov': [
  {'name':'Princess Olga','years':'c.890–969','field':'politics','link':'linked','aboutDe':'Fürstin Olga wird mit Pskow in Verbindung gebracht und gilt als frühe christliche Herrscherin der Rus.','aboutEn':'Princess Olga is linked with Pskov and is regarded as an early Christian ruler of the Rus’.','source':'https://en.wikipedia.org/wiki/Olga_of_Kiev','startYear':890},
],
'smolensk': [
  {'name':'Mikhail Glinka','years':'1804–1857','field':'art','link':'born','aboutDe':'Michail Glinka, aus dem Smolensker Land, gilt als Begründer der russischen Nationaloper.','aboutEn':'Mikhail Glinka, from the Smolensk lands, is regarded as a founder of Russian national opera.','source':'https://en.wikipedia.org/wiki/Mikhail_Glinka','startYear':1804},
],
}

VOCAB_CULTURE=[{'de':'die Kultur','en':'culture'},{'de':'die Subkultur','en':'subculture'},{'de':'die Szene','en':'scene'},{'de':'das Festival','en':'festival'}]
VOCAB_POL=[{'de':'die Verwaltung','en':'administration'},{'de':'die Regierung','en':'government'},{'de':'die Vorschrift','en':'regulation'},{'de':'die Wahl','en':'election'}]
VOCAB_PEOPLE=[{'de':'die Bevölkerung','en':'population'},{'de':'die Volkszählung','en':'census'},{'de':'der Anteil','en':'share'},{'de':'die Gruppe','en':'group'}]
VOCAB_HOUSE=[{'de':'die Miete','en':'rent'},{'de':'kaufen','en':'to buy'},{'de':'die Wohnung','en':'flat'},{'de':'der Quadratmeter','en':'square metre'}]
VOCAB_EDU=[{'de':'der Kindergarten','en':'kindergarten'},{'de':'die Schule','en':'school'},{'de':'die Universität','en':'university'},{'de':'die Ausbildung','en':'training'}]

EDU_PATH=[
  {'de':'Kindergarten / Vorschule','en':'Kindergarten / preschool'},
  {'de':'Grundschule','en':'Primary school'},
  {'de':'Weiterführende Schule','en':'Secondary school'},
  {'de':'Berufliche Bildung oder Hochschule','en':'Vocational training or university'},
]

def sight_obj(de,en,noteDe,noteEn):
    return {'name':de,'en':en,'note':noteEn,'noteDe':noteDe,'img':None}

def food_obj(de,en,noteDe,noteEn):
    return {'name':de,'en':en,'note':noteEn,'noteDe':noteDe,'img':None}

def default_content(rid, name_de, name_en, capital_de, capital_en):
    extra = REGION_EXTRA.get(rid) or CURATED.get(rid)
    if extra:
        tagline = extra['tagline']
        taglineDe = extra['taglineDe']
        sights = [sight_obj(*s) for s in extra['sights']]
        foods = [food_obj(*f) for f in extra['food']]
        street = extra.get('street')
    else:
        tagline = f'Federal subject of Russia with administrative centre {capital_en}.'
        taglineDe = f'Föderationssubjekt Russlands mit Verwaltungszentrum {capital_de}.'
        sights = [
          sight_obj(f'Zentrum von {capital_de}', f'{capital_en} centre', f'Innenstadt und Verwaltungsbauten von {capital_de}.', f'City centre and administrative buildings of {capital_en}.'),
          sight_obj(f'Regionalmuseum {capital_de}', f'{capital_en} regional museum', 'Heimatmuseum zu Geschichte und Natur der Region.', 'Local museum of the region’s history and nature.'),
          sight_obj(f'Park / Flussufer in {capital_de}', f'Park / riverfront in {capital_en}', 'Öffentliche Grünflächen und Alltagstreffpunkte.', 'Public green spaces and everyday meeting places.'),
        ]
        foods = [food_obj(*f) for f in DEFAULT_FOOD]
        street = (f'Innenstadt {capital_de}', f'{capital_en} centre', f'Straßenbild im Zentrum von {capital_de}.', f'Streetscape in the centre of {capital_en}.')
    return tagline, taglineDe, sights, foods, street

def build_spans(people):
    if not people:
        return [], {'science':0,'art':0,'politics':0,'military':0}
    lo = min(p.get('startYear',1900) for p in people)
    lo = (lo // 50) * 50
    spans = []
    counts = {'science':0,'art':0,'politics':0,'military':0}
    for s in range(lo, 2050, 50):
        e = min(s + 49, 2026)
        if s > 2026:
            break
        bucket = []
        for p in people:
            if s <= p.get('startYear',1900) <= e:
                counts[p['field']] = counts.get(p['field'],0) + 1
                item = {k:v for k,v in p.items() if k != 'startYear'}
                item['img'] = None
                # expand short intros toward 100-150 words if short - keep as written
                bucket.append(item)
        spans.append({'start':s,'end':e,'people':bucket})
    return spans, counts

states = {}
cities = {}
city_life = {}
famous = {}

for rid, names in meta['regions'].items():
    name_de, name_en = names['nameDe'], names['nameEn']
    cap = caps[rid]
    cid = cap['id']
    capital_de, capital_en = cap['de'], cap['en']
    tagline, taglineDe, sights, foods, street = default_content(rid, name_de, name_en, capital_de, capital_en)
    # merge CURATED over REGION_EXTRA already handled
    if rid in CURATED and rid not in REGION_EXTRA:
        c = CURATED[rid]
        tagline, taglineDe = c['tagline'], c['taglineDe']
        sights = [sight_obj(*s) for s in c['sights']]
        foods = [food_obj(*f) for f in c['food']]
        street = c['street']

    conv_state = make_conversations(name_de, name_en, sights[0]['name'], sights[0]['en'], foods[0]['name'])
    states[rid] = {
        'name': name_de,
        'nameEn': name_en,
        'capital': capital_en,
        'tagline': tagline,
        'taglineDe': taglineDe,
        'sights': sights,
        'food': foods,
        'conversations': conv_state,
    }

    conv_city = make_conversations(capital_de, capital_en, sights[0]['name'], sights[0]['en'], foods[0]['name'])
    cities[cid] = {
        'name': capital_de,
        'nameEn': capital_en,
        'state': rid,
        'tagline': tagline,
        'taglineDe': taglineDe,
        'streetView': {
            'img': None,
            'title': street[0],
            'titleEn': street[1],
            'briefingDe': street[2],
            'briefing': street[3],
        },
        'sights': sights,
        'food': foods,
        'conversations': conv_city,
    }

    # city life
    disputed = rid in ('UA-43','UA-40')
    culture_lead_de = f'In {capital_de} mischen sich regionale Traditionen, russischsprachiger Alltag und lokale Szenen.'
    culture_lead_en = f'In {capital_en}, regional traditions, Russian-speaking everyday life and local scenes mix.'
    if disputed:
        culture_lead_de += ' Die politische Zugehörigkeit der Krim ist international umstritten; die Karte folgt Natural Earth.'
        culture_lead_en += ' Crimea’s political status is internationally disputed; the map follows Natural Earth.'

    housing = {
        'mode': 'note',
        'rentColdPerSqm': None,
        'buyPerSqm': None,
        'leadDe': f'Wohnkosten in {capital_de} schwanken stark nach Lage und Zustand.',
        'leadEn': f'Housing costs in {capital_en} vary widely by location and condition.',
        'unavailableDe': 'Keine belegte €/m²-Stadtzahl aus unseren Quellen hinterlegt (DOM.РФ nennt oft Monatsmieten für ganze Wohnungen, nicht €/m²).',
        'unavailableEn': 'No sourced €/m² city figure is stored here (DOM.RF often reports monthly rents for whole flats, not €/m²).',
        'img': None,
        'vocab': VOCAB_HOUSE,
    }
    if cid == 'moscow':
        housing['leadDe'] = 'Laut DOM.РФ (Analyse auf Basis von CIAN, IV. Quartal 2025) lag die durchschnittliche Monatsmiete einer Wohnung in Moskau bei etwa 97.800 Rubel (Wohnungen über 100 m² ausgenommen). Das ist eine Monatsmiete, keine €/m²-Zahl.'
        housing['leadEn'] = 'According to DOM.RF (analysis based on CIAN, Q4 2025), the average monthly rent for a flat in Moscow was about RUB 97,800 (excluding flats over 100 m²). That is a monthly rent, not a €/m² figure.'
        housing['unavailableDe'] = 'Diagramm absichtlich leer: Quelle liefert Monatsmiete je Wohnung, keine belegte €/m²-Kaltmiete.'
        housing['unavailableEn'] = 'Chart intentionally empty: source gives monthly rent per flat, not a sourced €/m² cold rent.'
        housing['rentSrc'] = {'name':'DOM.RF rental market review Q4 2025 (CIAN-based)','year':2025,'url':'https://дом.рф','scope':'Moscow average monthly flat rent'}
    if cid == 'saint-petersburg':
        housing['leadDe'] = 'Laut DOM.РФ (IV. Quartal 2025) lag die durchschnittliche Monatsmiete in Sankt Petersburg bei etwa 52.400 Rubel (große Wohnungen ausgenommen).'
        housing['leadEn'] = 'According to DOM.RF (Q4 2025), the average monthly rent in Saint Petersburg was about RUB 52,400 (excluding very large flats).'
        housing['unavailableDe'] = 'Diagramm absichtlich leer: Quelle liefert Monatsmiete je Wohnung, keine belegte €/m²-Kaltmiete.'
        housing['unavailableEn'] = 'Chart intentionally empty: source gives monthly rent per flat, not a sourced €/m² cold rent.'
        housing['rentSrc'] = {'name':'DOM.RF rental market review Q4 2025 (CIAN-based)','year':2025,'url':'https://дом.рф','scope':'Saint Petersburg average monthly flat rent'}

    city_life[cid] = {
        'culture': {
            'leadDe': culture_lead_de,
            'leadEn': culture_lead_en,
            'mainstreamDe': f'Mainstream: Theater, Museen, öffentliche Feste und russischsprachige Medien prägen den Alltag in {capital_de}.',
            'mainstreamEn': f'Mainstream: theatre, museums, public festivals and Russian-language media shape everyday life in {capital_en}.',
            'subDe': 'Subkulturen: Musik, Street-Art, Hochschulclubs und Online-Communities — je nach Stadtgröße unterschiedlich sichtbar.',
            'subEn': 'Subcultures: music, street art, university clubs and online communities — visibility varies with city size.',
            'img': None,
            'vocab': VOCAB_CULTURE,
        },
        'politics': {
            'electionLabelDe': 'Lokale / regionale Wahlen',
            'electionLabelEn': 'Local / regional elections',
            'electionYear': None,
            'electionScope': 'federal subject / city',
            'electionSrcName': None,
            'electionSrcUrl': None,
            'results': [],
            'rulesDe': 'Russland ist föderal gegliedert; Föderationssubjekte haben eigene Legislativen und Verwaltungen unter dem nationalen Rahmen.',
            'rulesEn': 'Russia is federally organised; federal subjects have their own legislatures and administrations under the national framework.',
            'leaningDe': 'Keine belegten Prozentanteile für eine konkrete Wahl hinterlegt — Diagramm absichtlich leer.',
            'leaningEn': 'No sourced percentages for a specific election are stored — chart intentionally empty.',
            'chartNoteDe': 'Keine erfundenen Wahlergebnisse. Sobald eine belegte Quelle eingetragen wird, erscheint das Diagramm.',
            'chartNoteEn': 'No invented election results. When a sourced figure is added, the chart will appear.',
            'srcNoteDe': '',
            'srcNoteEn': '',
            'img': None,
            'vocab': VOCAB_POL,
        },
        'people': {
            'mode': 'unavailable',
            'titleDe': 'Bevölkerung',
            'titleEn': 'Population',
            'leadDe': f'Für {capital_de} zeigen wir hier keine erfundenen prozentualen Bevölkerungsanteile.',
            'leadEn': f'For {capital_en} we do not show invented percentage population shares.',
            'noteDe': 'Keine belegte Prozentverteilung (z. B. Staatsangehörigkeit) in unseren Quellen für diese Stadt hinterlegt.',
            'noteEn': 'No sourced percentage breakdown (e.g. nationality) is stored for this city in our sources.',
            'img': None,
            'vocab': VOCAB_PEOPLE,
        },
        'housing': housing,
        'education': {
            'leadDe': f'Bildung in {capital_de} folgt dem russischen System von Vorschule über Schule bis Hochschule.',
            'leadEn': f'Education in {capital_en} follows the Russian path from preschool through school to higher education.',
            'noteDe': 'Nach der Schule sind berufliche Bildung und Universitäten übliche Wege; konkrete Hochschulen variieren stark nach Stadt.',
            'noteEn': 'After school, vocational training and universities are common paths; specific institutions vary widely by city.',
            'path': EDU_PATH,
            'unis': [{'de': f'Hochschulen in {capital_de}','en': f'Higher-education institutions in {capital_en}'}],
            'img': None,
            'vocab': VOCAB_EDU,
        },
    }

    people = FAMOUS.get(cid, [])
    spans, counts = build_spans(people)
    famous[cid] = {
        'cityDe': capital_de,
        'cityEn': capital_en,
        'startYear': spans[0]['start'] if spans else 1900,
        'leadDe': f'Berühmte Personen mit Bezug zu {capital_de} — neueste Zeiträume zuerst, Filter standardmäßig Wissenschaft.',
        'leadEn': f'Famous people linked to {capital_en} — newest spans first, filter defaults to science.',
        'vocab': [{'de':'die Wissenschaft','en':'science'},{'de':'die Kunst','en':'art'},{'de':'die Politik','en':'politics'},{'de':'das Militär','en':'military'}],
        'fieldCounts': counts,
        'spans': list(reversed(spans)) if spans else [{'start':1950,'end':2026,'people':[]}],
    }

pack = {'states': states, 'cities': cities}
(JS/'ru-data.js').write_text('window.GG_RU_DATA = ' + json.dumps(pack, ensure_ascii=False, indent=2) + ';\n')
(JS/'ru-city-life.js').write_text('window.GG_RU_CITY_LIFE = ' + json.dumps(city_life, ensure_ascii=False, indent=2) + ';\n')
(JS/'ru-famous-people.js').write_text('window.GG_RU_FAMOUS_PEOPLE = ' + json.dumps(famous, ensure_ascii=False, indent=2) + ';\n')
print('states', len(states), 'cities', len(cities), 'life', len(city_life), 'famous', len(famous))
print('famous with people', sum(1 for v in famous.values() if any(s['people'] for s in v['spans'])))
