#!/usr/bin/env python3
"""Download Wikimedia Commons images for Germany Guide and patch data.js."""
from __future__ import annotations

import hashlib
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from io import BytesIO
from pathlib import Path

from PIL import Image

ROOT = Path('/workspace/germany-guide')
DATA_JS = ROOT / 'js' / 'data.js'
IMG = ROOT / 'images'
DIRS = {
    'sights': IMG / 'sights',
    'food': IMG / 'food',
    'streets': IMG / 'streets',
}
for d in DIRS.values():
    d.mkdir(parents=True, exist_ok=True)

UA = 'GermanyGuideBot/1.0 (educational offline learning site; contact: local-user)'
API = 'https://commons.wikimedia.org/w/api.php'
MAX_W = 800
JPEG_Q = 78

# Hand-picked Commons search queries for streets (iconic plaza/street photos, not Google SV)
STREETS = {
    'berlin': {
        'query': 'Unter den Linden Brandenburg Gate Berlin',
        'fallback': ['Unter den Linden Berlin', 'Brandenburger Tor Straße'],
        'file_hint': None,
        'title': 'Unter den Linden',
        'titleEn': 'Under the Linden Trees',
        'briefing': 'From street level on Unter den Linden you look straight at the Brandenburg Gate’s columns and Quadriga. Broad tree-lined pavements, tourist buses and bike lanes fill the boulevard; the Reichstag dome and Pariser Platz sit just beyond the gate.',
        'briefingDe': 'Auf Unter den Linden sehen Sie das Brandenburger Tor und die breite Allee mit Bäumen und Fahrrädern.',
    },
    'hamburg': {
        'query': 'Speicherstadt Hamburg canal',
        'fallback': ['Jungfernstieg Hamburg', 'Speicherstadt Bridges Hamburg'],
        'title': 'Speicherstadt',
        'titleEn': 'Warehouse District',
        'briefing': 'Red-brick warehouse façades rise straight from the canals, with iron bridges and cobbled quays underfoot. You smell the water and hear gulls; the Elbphilharmonie’s glass crown peeks beyond the Speicherstadt warehouses toward the harbour.',
        'briefingDe': 'In der Speicherstadt stehen rote Speicherhäuser am Kanal. Brücken und das Wasser prägen das Bild.',
    },
    'munich': {
        'query': 'Marienplatz München Neues Rathaus',
        'fallback': ['Marienplatz Munich', 'Neues Rathaus Marienplatz'],
        'title': 'Marienplatz',
        'titleEn': 'Marienplatz',
        'briefing': 'Marienplatz opens under the ornate New Town Hall with its Glockenspiel tower. Pedestrians pack the square; tram tracks cross the edges, and the twin onion domes of the Frauenkirche rise a short walk west.',
        'briefingDe': 'Am Marienplatz sehen Sie das Neue Rathaus mit dem Glockenspiel und viele Fußgänger.',
    },
    'cologne': {
        'query': 'Kölner Dom Domplatte',
        'fallback': ['Cologne Cathedral square', 'Domplatte Köln'],
        'title': 'Domplatte',
        'titleEn': 'Cathedral Square',
        'briefing': 'Standing on the Domplatte, the blackened twin spires of Cologne Cathedral fill the sky. Street musicians and tour groups gather on the stone plaza; the Rhine and Hohenzollern Bridge sit a few minutes downhill past the old town lanes.',
        'briefingDe': 'Auf der Domplatte steht der Kölner Dom mit seinen zwei Türmen direkt vor Ihnen.',
    },
    'frankfurt': {
        'query': 'Römerberg Frankfurt',
        'fallback': ['Römer Frankfurt square', 'Römerberg Fachwerkhäuser'],
        'title': 'Römerberg',
        'titleEn': 'Römerberg Square',
        'briefing': 'Half-timbered houses ring Römerberg around the old city hall (Römer). The square feels like a stage set of reconstructed façades; glass skyscrapers of the banking district rise just beyond the historic core.',
        'briefingDe': 'Am Römerberg sehen Sie Fachwerkhäuser und das Rathaus Römer im Zentrum.',
    },
    'dresden': {
        'query': 'Frauenkirche Dresden Neumarkt',
        'fallback': ['Neumarkt Dresden Frauenkirche', 'Dresden Frauenkirche square'],
        'title': 'Neumarkt vor der Frauenkirche',
        'titleEn': 'Neumarkt at the Frauenkirche',
        'briefing': 'The rebuilt stone dome of the Frauenkirche dominates Neumarkt. Baroque façades surround the open plaza; a short stroll leads to the Zwinger courtyard and the terrace above the Elbe.',
        'briefingDe': 'Auf dem Neumarkt steht die Frauenkirche mit ihrer großen Kuppel im Zentrum.',
    },
    'leipzig': {
        'query': 'Markt Leipzig Altes Rathaus',
        'fallback': ['Leipzig market square', 'Altes Rathaus Leipzig Markt'],
        'title': 'Markt',
        'titleEn': 'Market Square',
        'briefing': 'Leipzig’s Markt is framed by the long Renaissance Old Town Hall. Market stalls and tram lines share the edges; arcades lead into nearby shopping passages a block from the Thomaskirche.',
        'briefingDe': 'Am Markt in Leipzig sehen Sie das Alte Rathaus und oft Markstände.',
    },
    'stuttgart': {
        'query': 'Schlossplatz Stuttgart',
        'fallback': ['Neues Schloss Stuttgart Schlossplatz', 'Schlossplatz Stuttgart fountain'],
        'title': 'Schlossplatz',
        'titleEn': 'Palace Square',
        'briefing': 'Schlossplatz is a wide green square in front of the New Palace. People sit on the lawns; Königstraße shopping street starts nearby, and the TV tower crowns a hillside above the city basin.',
        'briefingDe': 'Am Schlossplatz liegen Rasenflächen vor dem Neuen Schloss in der Innenstadt.',
    },
    'bremen': {
        'query': 'Bremer Marktplatz Rathaus Roland',
        'fallback': ['Bremen market square Roland', 'Marktplatz Bremen'],
        'title': 'Marktplatz',
        'titleEn': 'Market Square',
        'briefing': 'The Weser Renaissance town hall and the stone Roland statue face each other across Bremen’s Marktplatz. Cobblestones and café tables fill the square; the Town Musicians statue sits a few steps away toward the cathedral.',
        'briefingDe': 'Auf dem Bremer Marktplatz stehen Rathaus und Rolandstatue nah beieinander.',
    },
    'nuremberg': {
        'query': 'Hauptmarkt Nürnberg Frauenkirche',
        'fallback': ['Nuremberg Hauptmarkt', 'Hauptmarkt Nuremberg fountain'],
        'title': 'Hauptmarkt',
        'titleEn': 'Main Market',
        'briefing': 'Hauptmarkt spreads below the Gothic Frauenkirche façade and the Schöner Brunnen fountain. Half-timbered and stone houses line the edges; the castle hill (Kaiserburg) rises above the old town lanes behind you.',
        'briefingDe': 'Am Hauptmarkt sehen Sie die Frauenkirche und den Schönen Brunnen.',
    },
    'duesseldorf': {
        'query': 'Rheinuferpromenade Düsseldorf',
        'fallback': ['Düsseldorf Rhine promenade', 'Burgplatz Düsseldorf Rhine'],
        'title': 'Rheinuferpromenade',
        'titleEn': 'Rhine Promenade',
        'briefing': 'A broad riverside walk runs along the Rhine with cafés under plane trees. Across the water you see the Rheinkniebrücke; inland, narrow Altstadt lanes and Altbier pubs start just behind the embankment.',
        'briefingDe': 'An der Rheinuferpromenade gehen Sie direkt am Rhein mit Cafés und Bäumen.',
    },
    'hanover': {
        'query': 'Opernplatz Hannover',
        'fallback': ['Georgstraße Hannover', 'Hannover Kröpcke'],
        'title': 'Opernplatz',
        'titleEn': 'Opera Square',
        'briefing': 'Opernplatz opens in front of the classical opera house on a busy downtown corner. Trams and shoppers pass along Georgstraße; the red-thread walking route and the New Town Hall park lie a short walk south.',
        'briefingDe': 'Am Opernplatz steht das Opernhaus; Straßenbahnen und Geschäfte sind nah.',
    },
    'potsdam': {
        'query': 'Schloss Sanssouci Terrasse Potsdam',
        'fallback': ['Sanssouci Palace terrace', 'Park Sanssouci vineyard terraces'],
        'title': 'Terrassen vor Sanssouci',
        'titleEn': 'Terraces at Sanssouci',
        'briefing': 'From the vineyard terraces you look up at Sanssouci Palace’s yellow Rococo façade. Gravel paths, statues and trimmed box hedges step down the slope; the wider park paths lead on to the New Palace.',
        'briefingDe': 'Vor Schloss Sanssouci liegen Weinbergterrassen und ein Blick auf die gelbe Fassade.',
    },
    'mainz': {
        'query': 'Mainzer Dom Markt',
        'fallback': ['Mainz Cathedral square', 'Domplatz Mainz'],
        'title': 'Markt am Dom',
        'titleEn': 'Market by the Cathedral',
        'briefing': 'Mainz Cathedral’s red sandstone towers rise over the market square. Market stalls crowd the plaza on market days; Gutenberg Museum and the Rhine promenade sit within a few minutes’ walk.',
        'briefingDe': 'Am Markt vor dem Mainzer Dom sehen Sie die roten Türme und oft Markstände.',
    },
    'saarbruecken': {
        'query': 'Ludwigskirche Saarbrücken',
        'fallback': ['Ludwigskirche Saarbrucken square', 'Schlossplatz Saarbrücken'],
        'title': 'Ludwigsplatz an der Ludwigskirche',
        'titleEn': 'Ludwigsplatz at Ludwigskirche',
        'briefing': 'Baroque Ludwigskirche sits at the centre of a calm, planned square of pale façades. The atmosphere is quiet compared with bigger cities; Saarbrücken Castle and the Saar riverbanks are a short downhill walk.',
        'briefingDe': 'An der Ludwigskirche steht eine barocke Kirche auf einem ruhigen Platz.',
    },
    'magdeburg': {
        'query': 'Magdeburger Dom Domplatz',
        'fallback': ['Magdeburg Cathedral', 'Dom Magdeburg exterior'],
        'title': 'Domplatz',
        'titleEn': 'Cathedral Square',
        'briefing': 'Magdeburg Cathedral’s twin Gothic towers dominate Domplatz. Wide lawns and paths give you space to see the full west façade; Hundertwasser’s Green Citadel is a colourful contrast a short walk into the centre.',
        'briefingDe': 'Am Domplatz erhebt sich der Magdeburger Dom mit zwei gotischen Türmen.',
    },
    'kiel': {
        'query': 'Kiellinie Kiel Förde',
        'fallback': ['Kiel waterfront Kiellinie', 'Kiel harbour promenade'],
        'title': 'Kiellinie',
        'titleEn': 'Kiellinie Promenade',
        'briefing': 'The Kiellinie follows the Kiel Fjord with sailing boats, ferries and naval ships in view. Bikes and walkers share the waterside path; during Kiel Week the shore fills with masts, stalls and festival crowds.',
        'briefingDe': 'An der Kiellinie gehen Sie an der Förde entlang und sehen Boote und Schiffe.',
    },
    'erfurt': {
        'query': 'Krämerbrücke Erfurt',
        'fallback': ['Kraemerbruecke Erfurt', 'Erfurt Merchants Bridge'],
        'title': 'Krämerbrücke',
        'titleEn': 'Merchants’ Bridge',
        'briefing': 'Half-timbered houses sit directly on the stone Krämerbrücke over the Gera. From the bridge street you walk between little shops as if on a normal lane; the cathedral hill and Domplatz open just uphill.',
        'briefingDe': 'Auf der Krämerbrücke stehen Fachwerkhäuser auf der Brücke über der Gera.',
    },
    'schwerin': {
        'query': 'Schweriner Schloss See',
        'fallback': ['Schwerin Castle lake', 'Schweriner Schloss exterior'],
        'title': 'Schweriner Schloss am Burgsee',
        'titleEn': 'Schwerin Castle on the Burgsee',
        'briefing': 'Schwerin Castle’s turrets rise from an island in the Burgsee, reached by a short bridge. From the lakeside path you see reflections of the façades; formal gardens and the old town sit just across the water.',
        'briefingDe': 'Das Schweriner Schloss liegt auf einer Insel im See und wirkt wie ein Märchenschloss.',
    },
}

# Curated search queries for foods (name -> list of queries)
FOOD_QUERIES = {
    'Currywurst': ['Currywurst', 'Currywurst mit Pommes'],
    'Döner Kebab': ['Döner Kebab', 'Doner kebab sandwich'],
    'Berliner Pfannkuchen': ['Berliner Pfannkuchen', 'Berliner doughnut jam'],
    'Bulette': ['Bulette Berliner', 'Frikadelle Bulette'],
    'Fischbrötchen': ['Fischbrötchen', 'Fischbroetchen herring'],
    'Franzbrötchen': ['Franzbrötchen', 'Franzbroetchen Hamburg'],
    'Labskaus': ['Labskaus', 'Labskaus Hamburg'],
    'Weißwurst': ['Weißwurst Brezn Senf', 'Weisswurst Munich'],
    'Brezn': ['Brezn Brezel Bayern', 'Bavarian pretzel'],
    'Schweinshaxe': ['Schweinshaxe', 'Schweinshaxe München'],
    'Obatzda': ['Obatzda', 'Obatzter Brezel'],
    'Kölsch': ['Kölsch Bier Stange', 'Koelsch beer glass'],
    'Halve Hahn': ['Halve Hahn', 'Halver Hahn Köln'],
    'Kölsche Kaviar': ['Kölsche Kaviar', 'Blutwurst Röggelchen'],
    'Himmel un Ääd': ['Himmel und Erde Blutwurst', 'Himmel un Ääd'],
    'Apfelwein': ['Apfelwein Bembel Frankfurt', 'Frankfurter Apfelwein'],
    'Frankfurter Grüne Soße': ['Grüne Soße Frankfurt', 'Frankfurter Grüne Sauce'],
    'Handkäs mit Musik': ['Handkäs mit Musik', 'Handkaese mit Musik'],
    'Frankfurter Würstchen': ['Frankfurter Würstchen', 'Frankfurter sausages'],
    'Dresdner Stollen': ['Dresdner Christstollen', 'Dresden Stollen'],
    'Eierschecke': ['Eierschecke', 'Eierschecke Sachsen'],
    'Quarkkäulchen': ['Quarkkäulchen', 'Quarkkeulchen'],
    'Sauerbraten': ['Rheinischer Sauerbraten', 'Sauerbraten'],
    'Rheinischer Sauerbraten': ['Rheinischer Sauerbraten', 'Sauerbraten Rotkohl'],
    'Leipziger Allerlei': ['Leipziger Allerlei', 'Leipziger Allerlei Gemüse'],
    'Leipziger Lerche': ['Leipziger Lerche Gebäck', 'Leipziger Lerche pastry'],
    'Gose': ['Gose Bier Leipzig', 'Leipziger Gose'],
    'Maultaschen': ['Maultaschen', 'Maultaschen Schwaben'],
    'Spätzle & Käsespätzle': ['Käsespätzle', 'Kaesespaetzle'],
    'Käsespätzle': ['Käsespätzle', 'Kaesespaetzle'],
    'Linsen mit Spätzle': ['Linsen mit Spätzle', 'Linsen Spaetzle'],
    'Schwarzwälder Kirschtorte': ['Schwarzwälder Kirschtorte', 'Black Forest cake'],
    'Schäufele': ['Schäufele', 'Schaeufele Franken'],
    'Nürnberger Rostbratwurst': ['Nürnberger Rostbratwurst', 'Nuremberg bratwurst'],
    'Nürnberger Lebkuchen': ['Nürnberger Lebkuchen', 'Nuremberg gingerbread'],
    'Altbier': ['Altbier Düsseldorf', 'Altbier glass'],
    'Senfrostbraten': ['Senfrostbraten', 'Senfbraten'],
    'Grünkohl mit Bregenwurst': ['Grünkohl mit Bregenwurst', 'Gruenkohl Bregenwurst'],
    'Lüttje Lage': ['Lüttje Lage Hannover', 'Luettje Lage'],
    'Beelitzer Spargel': ['Beelitzer Spargel', 'Spargel Hollandaise'],
    'Spreewälder Gurken': ['Spreewälder Gurken', 'Spreewaldgurken'],
    'Spreewälder Leinöl': ['Leinöl Quark Kartoffeln', 'Spreewald Leinoel'],
    'Bremer Knipp': ['Bremer Knipp', 'Knipp Bremen'],
    'Bremer Klaben': ['Bremer Klaben', 'Klaben'],
    'Mainzer Spundekäs': ['Spundekäs', 'Spundekaese Mainz'],
    'Rheinhessen-Wein': ['Rheinhessen Wein Glas', 'Wine glass Rhine'],
    'Dibbelabbes': ['Dibbelabbes', 'Dibbelabbes Saarland'],
    'Lyoner': ['Lyoner Wurst', 'Lyoner sausage'],
    'Lyonnaiser': ['Lyoner Wurst', 'Fleischwurst Lyoner'],
    'Gefillde': ['Gefillde', 'Gefüllte Kartoffelklöße'],
    'Schwenker': ['Schwenker Grill', 'Schwenkbraten'],
    'Baumkuchen': ['Baumkuchen', 'Baumkuchen Anschnitt'],
    'Salzwedeler Baumkuchen': ['Salzwedeler Baumkuchen', 'Baumkuchen'],
    'Bötel mit Lehm und Stroh': ['Eisbein mit Sauerkraut', 'Eisbein Erbsenpüree'],
    'Halloren Kugeln': ['Halloren Kugeln', 'Halloren-Kugeln'],
    'Kieler Sprotten': ['Kieler Sprotten', 'Sprotten geräuchert'],
    'Kohl und Pinkel': ['Grünkohl mit Pinkel', 'Pinkel Gruenkohl'],
    'Grünkohl mit Pinkel': ['Grünkohl mit Pinkel', 'Pinkelwurst Gruenkohl'],
    'Thüringer Rostbratwurst': ['Thüringer Rostbratwurst', 'Thueringer Bratwurst'],
    'Thüringer Klöße': ['Thüringer Klöße', 'Thueringer Kloesse'],
    'Rostbrätel': ['Rostbrätel', 'Rostbraetel'],
    'Rote Grütze': ['Rote Grütze', 'Rote Gruetze'],
    'Mecklenburger Rippenbraten': ['Rippenbraten', 'Schweinerippenbraten'],
    'Sanddorn': ['Sanddorn Beeren', 'Sea buckthorn berries'],
    'Lübecker Marzipan': ['Lübecker Marzipan', 'Lubeck marzipan'],
    'Friesischer Tee': ['Ostfriesentee', 'East Frisian tea cream'],
    'Heidschnuckenbraten': ['Heidschnucke', 'Heidschnuckenbraten'],
    'Harzer Käse': ['Harzer Käse', 'Harzer Kaese'],
    'Braunschweiger Mettwurst': ['Braunschweiger Mettwurst', 'Mettwurst'],
    'Pfälzer Saumagen': ['Saumagen', 'Pfälzer Saumagen'],
    'Riesling': ['Riesling Weinglas', 'Riesling wine glass'],
}

SIGHT_QUERIES = {
    'Brandenburger Tor': ['Brandenburger Tor Berlin', 'Brandenburg Gate'],
    'Reichstagsgebäude': ['Reichstag dome Berlin', 'Reichstagsgebäude Berlin'],
    'Museumsinsel': ['Museumsinsel Berlin', 'Museum Island Berlin'],
    'East Side Gallery': ['East Side Gallery Berlin', 'East Side Gallery'],
    'Fernsehturm': ['Fernsehturm Berlin', 'Berlin TV Tower'],  # overridden per-city context when needed
    'Speicherstadt': ['Speicherstadt Hamburg', 'Speicherstadt'],
    'Elbphilharmonie': ['Elbphilharmonie Hamburg', 'Elbphilharmonie'],
    'Miniatur Wunderland': ['Miniatur Wunderland Hamburg', 'Miniatur Wunderland'],
    'Landungsbrücken': ['Landungsbrücken Hamburg', 'St Pauli Landungsbruecken'],
    'Fischmarkt': ['Hamburger Fischmarkt', 'Fischmarkt Hamburg'],
    'Marienplatz & Neues Rathaus': ['Marienplatz Neues Rathaus München', 'Marienplatz Munich'],
    'Frauenkirche': ['Frauenkirche München', 'Frauenkirche Munich'],  # context-dependent
    'Englischer Garten': ['Englischer Garten München', 'English Garden Munich'],
    'Viktualienmarkt': ['Viktualienmarkt München', 'Viktualienmarkt'],
    'Schloss Nymphenburg': ['Schloss Nymphenburg', 'Nymphenburg Palace'],
    'Kölner Dom': ['Kölner Dom', 'Cologne Cathedral'],
    'Hohenzollernbrücke': ['Hohenzollernbrücke Köln', 'Hohenzollern Bridge Cologne'],
    'Altstadt': ['Altstadt Köln Rhein', 'Cologne old town Rhine'],  # weak; city-specific later
    'Schokoladenmuseum': ['Schokoladenmuseum Köln', 'Cologne Chocolate Museum'],
    'Römerberg & Römer': ['Römerberg Frankfurt', 'Roemer Frankfurt'],
    'Kaiserdom St. Bartholomäus': ['Kaiserdom Frankfurt', 'Frankfurt Cathedral'],
    'Main Tower': ['Main Tower Frankfurt', 'Maintower Aussicht'],
    'Museumsufer': ['Museumsufer Frankfurt', 'Frankfurt Museumsufer'],
    'Zwinger': ['Zwinger Dresden', 'Dresden Zwinger'],
    'Semperoper': ['Semperoper Dresden', 'Semper Opera'],
    'Brühlsche Terrasse': ['Brühlsche Terrasse', 'Bruehlsche Terrasse Dresden'],
    'Fürstenzug': ['Fürstenzug Dresden', 'Procession of Princes Dresden'],
    'Frauenkirche Dresden': ['Frauenkirche Dresden', 'Dresden Frauenkirche'],
    'Thomaskirche': ['Thomaskirche Leipzig', 'St Thomas Church Leipzig'],
    'Völkerschlachtdenkmal': ['Völkerschlachtdenkmal Leipzig', 'Monument Battle of Nations'],
    'Markt & Altes Rathaus': ['Altes Rathaus Leipzig Markt', 'Leipzig market square'],
    'Zoo Leipzig': ['Zoo Leipzig', 'Leipzig Zoo'],
    'Mercedes-Benz Museum': ['Mercedes-Benz Museum Stuttgart', 'Mercedes Benz Museum'],
    'Porsche Museum': ['Porsche Museum Stuttgart', 'Porsche Museum'],
    'Schlossplatz': ['Schlossplatz Stuttgart', 'Schlossplatz Stuttgart Neues Schloss'],
    'Wilhelma': ['Wilhelma Stuttgart', 'Wilhelma zoo'],
    'Rathaus und Roland': ['Bremer Rathaus Roland', 'Bremen Roland statue'],
    'Bremer Stadtmusikanten': ['Bremer Stadtmusikanten', 'Town Musicians of Bremen'],
    'Schnoorviertel': ['Schnoor Bremen', 'Schnoorviertel'],
    'Universum Bremen': ['Universum Bremen', 'Universum Science Center Bremen'],
    'Kaiserburg': ['Kaiserburg Nürnberg', 'Nuremberg Castle'],
    'Albrecht-Dürer-Haus': ['Albrecht-Dürer-Haus', 'Albrecht Duerer House'],
    'Christkindlesmarkt': ['Christkindlesmarkt Nürnberg', 'Nuremberg Christmas market'],
    'Rheinuferpromenade': ['Rheinuferpromenade Düsseldorf', 'Dusseldorf Rhine promenade'],
    'Rheinturm': ['Rheinturm Düsseldorf', 'Rhine Tower Duesseldorf'],
    'MedienHafen': ['Medienhafen Düsseldorf', 'Media Harbour Duesseldorf'],
    'Düsseldorfer Altstadt': ['Düsseldorfer Altstadt', 'Dusseldorf Altstadt'],
    'Herrenhäuser Gärten': ['Herrenhäuser Gärten', 'Herrenhausen Gardens'],
    'Neues Rathaus': ['Neues Rathaus Hannover', 'New Town Hall Hanover'],
    'Maschsee': ['Maschsee Hannover', 'Maschsee'],
    'Roter Faden': ['Roter Faden Hannover', 'Red Thread Hanover'],
    'Schloss Sanssouci': ['Schloss Sanssouci', 'Sanssouci Palace'],
    'Park Sanssouci': ['Park Sanssouci', 'Sanssouci Park'],
    'Neues Palais': ['Neues Palais Potsdam', 'New Palace Potsdam'],
    'Holländisches Viertel': ['Holländisches Viertel Potsdam', 'Dutch Quarter Potsdam'],
    'Schloss Cecilienhof': ['Schloss Cecilienhof', 'Cecilienhof'],
    'Mainzer Dom': ['Mainzer Dom', 'Mainz Cathedral'],
    'Gutenberg-Museum': ['Gutenberg-Museum Mainz', 'Gutenberg Museum'],
    'Augustinerstraße': ['Augustinerstraße Mainz', 'Augustinerstrasse Mainz'],
    'Mainzer Fastnacht': ['Mainzer Fastnacht', 'Mainz carnival parade'],
    'Ludwigskirche': ['Ludwigskirche Saarbrücken', 'Ludwigskirche Saarbrucken'],
    'Saarbrücker Schloss': ['Saarbrücker Schloss', 'Saarbrucken Castle'],
    'Alt-Saarbrücken': ['Alt-Saarbrücken', 'Old Saarbruecken'],
    'Völklinger Hütte': ['Völklinger Hütte', 'Voelklingen Ironworks'],
    'Magdeburger Dom': ['Magdeburger Dom', 'Magdeburg Cathedral'],
    'Grüne Zitadelle': ['Grüne Zitadelle Magdeburg', 'Green Citadel Magdeburg'],
    'Jahrtausendturm': ['Jahrtausendturm Magdeburg', 'Millennium Tower Magdeburg'],
    'Magdeburger Reiter': ['Magdeburger Reiter', 'Magdeburg Horseman'],
    'Kiellinie': ['Kiellinie Kiel', 'Kiellinie'],
    'Kieler Woche': ['Kieler Woche', 'Kiel Week sailing'],
    'Laboe Marine-Ehrenmal': ['Laboe Marine-Ehrenmal', 'Laboe Naval Memorial'],
    'Holstenstraße': ['Holstenstraße Kiel', 'Holstenstrasse Kiel'],
    'Krämerbrücke': ['Krämerbrücke Erfurt', 'Kraemerbruecke'],
    'Erfurter Dom': ['Erfurter Dom', 'Erfurt Cathedral'],
    'Erfurter Dom & Krämerbrücke': ['Erfurter Dom', 'Erfurt Cathedral'],
    'Domplatz': ['Domplatz Erfurt', 'Erfurt Domplatz'],
    'Zitadelle Petersberg': ['Zitadelle Petersberg Erfurt', 'Petersberg Citadel'],
    'Schweriner Schloss': ['Schweriner Schloss', 'Schwerin Castle'],
    'Schlossgarten': ['Schlossgarten Schwerin', 'Schwerin castle garden'],
    'Schweriner Dom': ['Schweriner Dom', 'Schwerin Cathedral'],
    'Pfaffenteich': ['Pfaffenteich Schwerin', 'Pfaffenteich'],
    # State-only highlights
    'Heidelberger Schloss': ['Heidelberger Schloss', 'Heidelberg Castle'],
    'Schwarzwald': ['Schwarzwald Landschaft', 'Black Forest Germany'],
    'Bodensee': ['Bodensee Mainau', 'Lake Constance Germany'],
    'Mercedes-Benz Museum & Porsche Museum': ['Mercedes-Benz Museum Stuttgart', 'Mercedes Benz Museum'],
    'Schloss Neuschwanstein': ['Schloss Neuschwanstein', 'Neuschwanstein Castle'],
    'Zugspitze': ['Zugspitze', 'Zugspitze peak'],
    'Rothenburg ob der Tauber': ['Rothenburg ob der Tauber', 'Rothenburg Tauber'],
    'München': ['Marienplatz München', 'Munich Marienplatz'],
    'Spreewald': ['Spreewald Kahn', 'Spreewald canals'],
    'Filmpark Babelsberg': ['Filmpark Babelsberg', 'Babelsberg studio'],
    'Böttcherstraße': ['Böttcherstraße Bremen', 'Boettcherstrasse'],
    'Hamburger Hafen': ['Hamburger Hafen', 'Port of Hamburg'],
    'Bergpark Wilhelmshöhe': ['Bergpark Wilhelmshöhe', 'Wilhelmshoehe Kassel'],
    'Rheingau': ['Rheingau Weinberge', 'Rheingau vineyards'],
    'Römer': ['Römer Frankfurt', 'Roemer Frankfurt city hall'],
    'Deutsche Märchenstraße': ['Deutsche Märchenstraße', 'Sababurg'],
    'Kreidefelsen auf Rügen': ['Kreidefelsen Rügen', 'Rugen chalk cliffs'],
    'Stralsund und Wismar': ['Stralsund Alter Markt', 'Stralsund old town'],
    'Müritz': ['Müritz See', 'Lake Mueritz'],
    'Lüneburger Heide': ['Lüneburger Heide', 'Lueneburg Heath'],
    'Harz': ['Harz Brocken', 'Harz mountains'],
    'Wattenmeer': ['Wattenmeer', 'Wadden Sea Germany'],
    'Hermannsdenkmal': ['Hermannsdenkmal', 'Hermann Monument'],
    'Zeche Zollverein': ['Zeche Zollverein', 'Zollverein'],
    'Oberes Mittelrheintal': ['Oberes Mittelrheintal', 'Rhine valley castles'],
    'Porta Nigra': ['Porta Nigra Trier', 'Porta Nigra'],
    'Dom zu Speyer': ['Dom zu Speyer', 'Speyer Cathedral'],
    'Moseltal': ['Moseltal Weinberge', 'Moselle valley'],
    'Saarschleife': ['Saarschleife', 'Saar Loop'],
    'Lutherstadt Wittenberg': ['Wittenberg Markt', 'Wittenberg Schlosskirche'],
    'Quedlinburg': ['Quedlinburg Fachwerk', 'Quedlinburg old town'],
    'Bauhaus Dessau': ['Bauhaus Dessau', 'Bauhaus Building Dessau'],
    'Sächsische Schweiz': ['Sächsische Schweiz Bastei', 'Saxon Switzerland Bastei'],
    'Holstentor': ['Holstentor Lübeck', 'Holsten Gate'],
    'Lübecker Altstadt': ['Lübeck Altstadt', 'Lubeck old town'],
    'Sylt': ['Sylt Strand', 'Sylt beach'],
    'Wartburg': ['Wartburg Eisenach', 'Wartburg Castle'],
    'Weimar': ['Weimar Markt', 'Weimar city'],
    'Thüringer Wald': ['Thüringer Wald', 'Thuringian Forest'],
}


def slugify(name: str) -> str:
    table = str.maketrans({
        'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'Ä': 'Ae', 'Ö': 'Oe', 'Ü': 'Ue', 'ß': 'ss',
        ' ': '-', '/': '-', '&': 'and', ',': '', '.': '', "'": '', '"': '', '(': '', ')': '',
        '–': '-', '—': '-', ':': '',
    })
    s = name.translate(table)
    s = re.sub(r'[^A-Za-z0-9_-]+', '-', s)
    s = re.sub(r'-{2,}', '-', s).strip('-').lower()
    return s[:80] or hashlib.md5(name.encode()).hexdigest()[:12]


def http_get_json(params: dict) -> dict:
    q = urllib.parse.urlencode(params)
    req = urllib.request.Request(API + '?' + q, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=40) as resp:
        return json.loads(resp.read().decode('utf-8'))


def http_get_bytes(url: str) -> bytes:
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return resp.read()


SKIP_TITLE = re.compile(
    r'(logo|flag|coat of arms|karte|map|svg icon|icon |diagram|schema|wappen|banner|wordmark|pictogram|symbol)',
    re.I,
)


def search_commons(queries: list[str], want: int = 8) -> list[dict]:
    """Return imageinfo-bearing page dicts."""
    seen = set()
    results = []
    for q in queries:
        if not q:
            continue
        try:
            data = http_get_json({
                'action': 'query',
                'format': 'json',
                'generator': 'search',
                'gsrsearch': q,
                'gsrnamespace': 6,
                'gsrlimit': want,
                'prop': 'imageinfo',
                'iiprop': 'url|extmetadata|size|mime|user',
                'iiurlwidth': MAX_W,
            })
        except Exception as e:
            print(f'  API error for {q!r}: {e}', flush=True)
            continue
        pages = (data.get('query') or {}).get('pages') or {}
        for page in pages.values():
            title = page.get('title') or ''
            if title in seen:
                continue
            seen.add(title)
            info = (page.get('imageinfo') or [None])[0]
            if not info:
                continue
            mime = (info.get('mime') or '').lower()
            if not mime.startswith('image/'):
                continue
            if mime in ('image/svg+xml', 'image/gif') and 'svg' in mime:
                continue
            if mime == 'image/svg+xml':
                continue
            if SKIP_TITLE.search(title):
                continue
            results.append({'title': title, 'info': info, 'query': q})
        if results:
            break
        time.sleep(0.15)
    return results


def license_ok(meta: dict) -> bool:
    lic = ((meta.get('LicenseShortName') or {}).get('value') or '').lower()
    if not lic:
        # allow if Attribution required fields exist; Commons files usually have license
        return True
    bad = ['noncommercial', 'nc-', 'nd ', '-nd', 'all rights reserved', 'copyrighted']
    if any(b in lic for b in bad):
        # still allow CC BY-NC? task says prefer CC0/PD/BY/BY-SA — skip NC/ND
        if 'nc' in lic or 'nd' in lic:
            return False
    return True


def pick_result(results: list[dict]) -> dict | None:
    scored = []
    for r in results:
        info = r['info']
        mime = (info.get('mime') or '').lower()
        meta = info.get('extmetadata') or {}
        if not license_ok(meta):
            continue
        if mime == 'image/svg+xml':
            continue
        score = 0
        if mime in ('image/jpeg', 'image/webp'):
            score += 5
        if mime == 'image/png':
            score += 2
        w = info.get('width') or 0
        if w >= 600:
            score += 3
        if w >= 1200:
            score += 1
        # prefer photos with artist/credit
        if (meta.get('Artist') or {}).get('value'):
            score += 1
        scored.append((score, r))
    if not scored:
        return None
    scored.sort(key=lambda x: -x[0])
    return scored[0][1]


def save_image(raw: bytes, dest: Path) -> bool:
    try:
        im = Image.open(BytesIO(raw))
        im = im.convert('RGB')
        w, h = im.size
        if w > MAX_W:
            nh = int(h * (MAX_W / w))
            im = im.resize((MAX_W, nh), Image.Resampling.LANCZOS)
        dest.parent.mkdir(parents=True, exist_ok=True)
        im.save(dest, format='JPEG', quality=JPEG_Q, optimize=True)
        return True
    except Exception as e:
        print(f'  pillow fail {dest.name}: {e}', flush=True)
        return False


def meta_fields(info: dict) -> dict:
    meta = info.get('extmetadata') or {}
    def g(k):
        return (meta.get(k) or {}).get('value') or ''
    artist = re.sub(r'<[^>]+>', '', g('Artist')).strip()
    license_name = g('LicenseShortName') or g('License') or 'see source'
    credit = re.sub(r'<[^>]+>', '', g('Credit')).strip()
    return {
        'artist': artist or info.get('user') or 'unknown',
        'license': license_name,
        'credit': credit,
        'descriptionurl': info.get('descriptionurl') or '',
        'thumburl': info.get('thumburl') or info.get('url') or '',
    }


def download_one(kind: str, key: str, queries: list[str], out_name: str) -> dict:
    rel = f'images/{kind}/{out_name}.jpg'
    dest = ROOT / rel
    result = {
        'key': key, 'kind': kind, 'rel': rel, 'ok': False, 'error': None,
        'attribution': None,
    }
    if dest.exists() and dest.stat().st_size > 2000:
        # keep existing; still need attribution if we have sidecar
        result['ok'] = True
        result['cached'] = True
        return result
    results = search_commons(queries)
    pick = pick_result(results)
    if not pick:
        result['error'] = 'no suitable Commons result'
        return result
    info = pick['info']
    url = info.get('thumburl') or info.get('url')
    if not url:
        result['error'] = 'no url'
        return result
    try:
        raw = http_get_bytes(url)
    except Exception as e:
        result['error'] = f'download: {e}'
        return result
    if not save_image(raw, dest):
        result['error'] = 'save failed'
        return result
    mf = meta_fields(info)
    result['ok'] = True
    result['attribution'] = {
        'file': rel,
        'commons_title': pick['title'],
        'source_url': mf['descriptionurl'],
        'license': mf['license'],
        'author': mf['artist'],
        'query': pick['query'],
    }
    time.sleep(0.05)
    return result


def extract_items(text: str):
    """Return lists of (scope, id, kind, name, en) for sights/food."""
    # Split STATES / CITIES object bodies
    m_states = re.search(r'var STATES = (\{.*?\});\s*\n\s*var CITIES', text, re.S)
    m_cities = re.search(r'var CITIES = (\{.*?\});\s*\n\s*window\.GG_DATA', text, re.S)
    items = []

    def parse_section(body: str, scope: str):
        # find top-level keys
        for km in re.finditer(r"\n    ('[^']+'|[a-z]+):\s*\{", body):
            key = km.group(1).strip("'")
            start = km.end() - 1
            # brace match
            depth = 0
            i = start
            while i < len(body):
                ch = body[i]
                if ch == '{':
                    depth += 1
                elif ch == '}':
                    depth -= 1
                    if depth == 0:
                        block = body[start:i+1]
                        break
                i += 1
            else:
                continue
            for kind in ('sights', 'food'):
                bm = re.search(rf"{kind}:\s*\[(.*?)\]\s*,\s*(?:food|conversation)", block, re.S)
                if not bm:
                    continue
                for im in re.finditer(
                    r"\{\s*name:\s*'((?:\\'|[^'])*)'\s*,\s*en:\s*'((?:\\'|[^'])*)'",
                    bm.group(1),
                ):
                    items.append((scope, key, kind, im.group(1), im.group(2)))

    if m_states:
        parse_section(m_states.group(1), 'state')
    if m_cities:
        parse_section(m_cities.group(1), 'city')
    return items


def city_specific_sight_query(city_id: str, name: str, en: str) -> list[str]:
    # Disambiguate common names
    special = {
        ('munich', 'Frauenkirche'): ['Frauenkirche München', 'Frauenkirche Munich onion domes'],
        ('dresden', 'Frauenkirche'): ['Frauenkirche Dresden', 'Dresden Frauenkirche dome'],
        ('berlin', 'Fernsehturm'): ['Fernsehturm Berlin', 'Berliner Fernsehturm'],
        ('stuttgart', 'Fernsehturm'): ['Fernsehturm Stuttgart', 'Stuttgart TV Tower'],
        ('cologne', 'Altstadt'): ['Kölner Altstadt Rhein', 'Cologne old town'],
        ('nuremberg', 'Altstadt'): ['Nürnberger Altstadt', 'Nuremberg old town'],
        ('duesseldorf', 'Altstadt'): ['Düsseldorfer Altstadt', 'Dusseldorf Altstadt streets'],
        ('hanover', 'Neues Rathaus'): ['Neues Rathaus Hannover', 'New Town Hall Hanover'],
        ('saarbruecken', 'Ludwigskirche'): ['Ludwigskirche Saarbrücken', 'Ludwigskirche'],
        ('stuttgart', 'Schlossplatz'): ['Schlossplatz Stuttgart', 'Neues Schloss Stuttgart'],
        ('schwerin', 'Schlossgarten'): ['Schlossgarten Schwerin', 'Schwerin Burggarten'],
        ('erfurt', 'Domplatz'): ['Domplatz Erfurt', 'Erfurt cathedral square'],
    }
    if (city_id, name) in special:
        return special[(city_id, name)]
    return None


def main():
    text = DATA_JS.read_text(encoding='utf-8')
    items = extract_items(text)
    print(f'Parsed {len(items)} sight/food entries')

    # Unique download jobs: prefer city-first for ambiguous names by using name+en key
    # Deduplicate by slug of German name, but allow city-specific overrides via slug suffix
    jobs = []  # (kind, map_key, queries, out_slug, for_keys list)
    # map_key used in img_map: (kind, name, en) -> rel path  OR (kind, name) 
    img_map = {}  # (kind, name) -> rel ; overrides: (kind, name, city_id)

    # Collect unique foods by name
    foods = {}
    sights_generic = {}
    sight_overrides = {}  # (city_id, name) -> queries

    for scope, id_, kind, name, en in items:
        if kind == 'food':
            foods[name] = en
        else:
            if scope == 'city':
                oq = city_specific_sight_query(id_, name, en)
                if oq:
                    sight_overrides[(id_, name)] = (en, oq)
            sights_generic[name] = en

    # Build food jobs
    for name, en in foods.items():
        slug = slugify(name)
        queries = FOOD_QUERIES.get(name) or [name, f'{name} {en}', en]
        jobs.append(('food', name, None, queries, slug))

    # Generic sights
    for name, en in sights_generic.items():
        slug = slugify(name)
        queries = SIGHT_QUERIES.get(name) or [name, f'{name} {en}', f'{name} Deutschland', en]
        jobs.append(('sights', name, None, queries, slug))

    # Override sights get distinct files
    for (cid, name), (en, oq) in sight_overrides.items():
        slug = slugify(f'{name}-{cid}')
        jobs.append(('sights', name, cid, oq, slug))

    # Street jobs
    for cid, meta in STREETS.items():
        queries = [meta['query']] + meta.get('fallback', [])
        jobs.append(('streets', cid, cid, queries, cid))

    print(f'Jobs to fetch: {len(jobs)}')

    attributions = []
    successes = []
    failures = []

    def run_job(job):
        kind, key, city, queries, slug = job
        return download_one(kind, key if kind != 'streets' else city, queries, slug) | {
            'map_name': key,
            'city': city,
            'slug': slug,
            'kind': kind,
        }

    # Sequential is safer for Commons rate limits; mild parallelism
    with ThreadPoolExecutor(max_workers=4) as ex:
        futs = [ex.submit(run_job, j) for j in jobs]
        for i, fut in enumerate(as_completed(futs), 1):
            r = fut.result()
            status = 'OK' if r['ok'] else 'MISS'
            print(f'[{i}/{len(jobs)}] {status} {r["kind"]}/{r.get("slug")} {r.get("error") or ""}', flush=True)
            if r['ok']:
                successes.append(r)
                if r.get('attribution'):
                    attributions.append(r['attribution'])
                # cached files: try load attribution from previous run map if any
            else:
                failures.append(r)

    # For cached files without attribution, that's ok — we'll still map paths
    # Build img_map
    path_by = {}  # (kind, name) -> rel
    path_by_city = {}  # (kind, name, city) -> rel
    street_paths = {}

    for r in successes:
        rel = r['rel']
        if r['kind'] == 'streets':
            street_paths[r['city']] = rel
        elif r.get('city'):
            path_by_city[(r['kind'], r['map_name'], r['city'])] = rel
            # also set generic if not set
            path_by.setdefault((r['kind'], r['map_name']), rel)
        else:
            path_by[(r['kind'], r['map_name'])] = rel

    # Also include cached files that were skipped for attribution
    for kind, key, city, queries, slug in jobs:
        rel = f'images/{kind}/{slug}.jpg'
        dest = ROOT / rel
        if not dest.exists():
            continue
        if kind == 'streets':
            street_paths[city] = rel
        elif city:
            path_by_city[(kind, key, city)] = rel
            path_by.setdefault((kind, key), rel)
        else:
            path_by[(kind, key)] = rel

    mapping = {
        'path_by': {f'{k[0]}|{k[1]}': v for k, v in path_by.items()},
        'path_by_city': {f'{k[0]}|{k[1]}|{k[2]}': v for k, v in path_by_city.items()},
        'streets': street_paths,
        'failures': [{'kind': f['kind'], 'key': f.get('map_name'), 'error': f.get('error')} for f in failures],
    }
    (IMG / 'mapping.json').write_text(json.dumps(mapping, indent=2, ensure_ascii=False), encoding='utf-8')

    # ATTRIBUTION.md
    # Merge with any existing attributions from a sidecar
    attr_path = IMG / 'ATTRIBUTION.md'
    lines = [
        '# Image attribution',
        '',
        'All photos are from [Wikimedia Commons](https://commons.wikimedia.org/).',
        'Licenses are typically CC0, Public Domain, CC BY, or CC BY-SA. See each Commons file page for the exact terms.',
        '',
        '| File | Source | License | Author |',
        '| --- | --- | --- | --- |',
    ]
    # dedupe by file
    by_file = {}
    for a in attributions:
        by_file[a['file']] = a
    for a in sorted(by_file.values(), key=lambda x: x['file']):
        author = a['author'].replace('|', '\\|').replace('\n', ' ')[:120]
        lic = a['license'].replace('|', '\\|')[:80]
        src = a['source_url'] or a.get('commons_title', '')
        lines.append(f"| `{a['file']}` | [{a.get('commons_title','source')}]({src}) | {lic} | {author} |")
    # For cached without new attribution, note
    all_files = sorted(str(p.relative_to(ROOT)) for p in IMG.rglob('*.jpg'))
    missing_attr = [f for f in all_files if f not in by_file]
    if missing_attr:
        lines.append('')
        lines.append('## Files reused/cached without fresh metadata this run')
        for f in missing_attr:
            lines.append(f'- `{f}` (see Commons; filename slug matches the subject)')
    attr_path.write_text('\n'.join(lines) + '\n', encoding='utf-8')

    # Patch data.js
    new_text = patch_data_js(text, path_by, path_by_city, street_paths)
    DATA_JS.write_text(new_text, encoding='utf-8')

    # Stats
    food_ok = sum(1 for name in foods if ('food', name) in path_by)
    sight_ok = sum(1 for name in sights_generic if ('sights', name) in path_by)
    print('\n=== SUMMARY ===')
    print(f'Foods: {food_ok}/{len(foods)} imaged')
    print(f'Sights (unique names): {sight_ok}/{len(sights_generic)} imaged')
    print(f'Streets: {len(street_paths)}/19')
    print(f'Failures this run: {len(failures)}')
    total = sum(p.stat().st_size for p in IMG.rglob('*.jpg'))
    print(f'Images size: {total/1024/1024:.1f} MB, files: {len(list(IMG.rglob("*.jpg")))}')
    (IMG / 'summary.json').write_text(json.dumps({
        'foods_ok': food_ok, 'foods_total': len(foods),
        'sights_ok': sight_ok, 'sights_total': len(sights_generic),
        'streets': len(street_paths),
        'failures': mapping['failures'],
        'bytes': total,
    }, indent=2), encoding='utf-8')


def js_escape(s: str) -> str:
    return s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n')


def patch_data_js(text: str, path_by, path_by_city, street_paths) -> str:
    # Inject img into sight/food objects: after en: '...'
    # We process object by object carefully.

    def inject_img_in_block(block: str, kind: str, city_id: str | None) -> str:
        def repl(m):
            name = m.group(1)
            en = m.group(2)
            rest = m.group(3)  # starts with , note: ...
            # skip if already has img
            # Look ahead in rest until closing of this object — rest is from after en quote to before next
            # Actually our regex captures only up to en; we'll insert right after en field
            full = m.group(0)
            if "img:" in full:
                return full
            rel = None
            if city_id and (kind, name, city_id) in path_by_city:
                rel = path_by_city[(kind, name, city_id)]
            if not rel:
                rel = path_by.get((kind, name))
            if not rel:
                return full
            # Insert after en: '...'
            return "{ name: '%s', en: '%s', img: '%s'%s" % (
                name.replace('\\', '\\\\').replace("'", "\\'") if False else name,
                en,
                rel,
                rest if rest.startswith(',') else ',' + rest,
            )

        # Match each item object start through en field, keep the comma after
        pattern = re.compile(
            r"\{ name: '((?:\\'|[^'])*)', en: '((?:\\'|[^'])*)'(,)"
        )
        # Only within kind arrays — caller passes the array contents or whole block?
        return pattern.sub(lambda m: (
            "{ name: '%s', en: '%s', img: '%s'%s" % (
                m.group(1), m.group(2),
                (path_by_city.get((kind, m.group(1), city_id)) if city_id else None)
                or path_by.get((kind, m.group(1)) or ''),
                m.group(3),
            )
            if ((city_id and (kind, m.group(1), city_id) in path_by_city) or (kind, m.group(1)) in path_by)
            else m.group(0)
        ), block)

    # Better approach: process each top-level entity
    def process_entities(body: str, scope: str) -> str:
        out = []
        last = 0
        for km in re.finditer(r"\n    ('[^']+'|[a-z]+):\s*\{", body):
            key = km.group(1).strip("'")
            start = km.end() - 1
            depth = 0
            i = start
            while i < len(body):
                if body[i] == '{':
                    depth += 1
                elif body[i] == '}':
                    depth -= 1
                    if depth == 0:
                        end = i + 1
                        break
                i += 1
            else:
                continue
            out.append(body[last:start])
            block = body[start:end]
            city_id = key if scope == 'city' else None

            # Patch sights array items
            def patch_array(blk: str, kind: str) -> str:
                m = re.search(rf"({kind}:\s*\[)(.*?)(\]\s*,\s*(?:food|conversation))", blk, re.S)
                if not m:
                    return blk
                arr = m.group(2)

                def item_repl(im):
                    name, en, comma = im.group(1), im.group(2), im.group(3)
                    # Avoid double-inject
                    # Check if img already between en and note — look at following text in match
                    # Our pattern stops at first comma after en, so if img already there pattern differs
                    rel = None
                    if city_id and (kind, name, city_id) in path_by_city:
                        rel = path_by_city[(kind, name, city_id)]
                    if not rel:
                        rel = path_by.get((kind, name))
                    if not rel:
                        return im.group(0)
                    return "{ name: '%s', en: '%s', img: '%s'%s" % (name, en, rel, comma)

                new_arr = re.sub(
                    r"\{ name: '((?:\\'|[^'])*)', en: '((?:\\'|[^'])*)'(,)",
                    item_repl,
                    arr,
                )
                return blk[:m.start()] + m.group(1) + new_arr + m.group(3) + blk[m.end():]

            block = patch_array(block, 'sights')
            block = patch_array(block, 'food')

            # Inject streetView for cities after tagline line
            if scope == 'city' and key in street_paths and key in STREETS:
                if 'streetView:' not in block:
                    meta = STREETS[key]
                    sv = (
                        "\n      streetView: {\n"
                        f"        img: '{street_paths[key]}',\n"
                        f"        title: '{js_escape(meta['title'])}',\n"
                        f"        titleEn: '{js_escape(meta['titleEn'])}',\n"
                        f"        briefing: '{js_escape(meta['briefing'])}',\n"
                        f"        briefingDe: '{js_escape(meta['briefingDe'])}'\n"
                        "      },"
                    )
                    # Insert after tagline: '...',
                    block = re.sub(
                        r"(tagline: '((?:\\'|[^'])*)',)",
                        r"\1" + sv,
                        block,
                        count=1,
                    )

            out.append(block)
            last = end
        out.append(body[last:])
        return ''.join(out)

    m_states = re.search(r'(var STATES = )(\{.*?\})(;\s*\n\s*var CITIES)', text, re.S)
    m_cities = re.search(r'(var CITIES = )(\{.*?\})(;\s*\n\s*window\.GG_DATA)', text, re.S)
    if not m_states or not m_cities:
        raise SystemExit('Could not locate STATES/CITIES in data.js')

    new_states = process_entities(m_states.group(2), 'state')
    new_cities = process_entities(m_cities.group(2), 'city')
    text = text[:m_states.start()] + m_states.group(1) + new_states + m_states.group(3)
    # re-find cities after states replacement (lengths changed)
    m_cities = re.search(r'(var CITIES = )(\{.*?\})(;\s*\n\s*window\.GG_DATA)', text, re.S)
    text = text[:m_cities.start()] + m_cities.group(1) + process_entities(m_cities.group(2), 'city') + m_cities.group(3)
    return text


if __name__ == '__main__':
    main()
