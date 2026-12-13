/* Germany Guide – family name analysis (sourced popularity + curated powerful families). */
(function () {
  'use strict';
  window.GG_IT_FAMILY_NAMES = {
  "roma": {
    "leadDe": "Für Roma liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Roma the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Colonna",
        "originDe": "Die Colonna sind ein uradeliges römisches Fürstengeschlecht.",
        "originEn": "The Colonna are an ancient princely Roman house.",
        "aboutDe": "Über Jahrhunderte stellten sie Kardinäle und Stadtmachthaber. Paläste nahe der Piazza Colonna zeigen ihren Status. Sie gehören zum Kern der römischen Baronialelite.",
        "aboutEn": "For centuries they supplied cardinals and city power-brokers. Palaces near Piazza Colonna show their status. They belong to the core of Rome’s baronial elite.",
        "source": "https://en.wikipedia.org/wiki/Colonna_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Colonna_family"
      },
      {
        "name": "Orsini",
        "originDe": "Die Orsini sind ein rivalisierendes römisches Adelsgeschlecht.",
        "originEn": "The Orsini are a rival Roman noble house.",
        "aboutDe": "Mit den Colonna prägten sie mittelalterliche Stadtpolitik. Burgen und Titel sicherten Landmacht in Latium. Der Name ist Inbegriff römischer Baronialmacht.",
        "aboutEn": "With the Colonna they shaped medieval city politics. Castles and titles secured landed power in Latium. The name epitomises Roman baronial power.",
        "source": "https://en.wikipedia.org/wiki/Orsini_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Orsini_family"
      },
      {
        "name": "Borghese",
        "originDe": "Die Borghese stiegen über Papsttum und Kunstmäzenatentum zu römischer Fürstenmacht auf.",
        "originEn": "The Borghese rose via the papacy and art patronage to Roman princely power.",
        "aboutDe": "Villa Borghese und Sammlungen zeigen konvertiertes Vermögen. Papst Paul V. katalysierte den Aufstieg. Sie verkörpern päpstlich-nepotistische Elite Roms.",
        "aboutEn": "Villa Borghese and collections show converted wealth. Pope Paul V catalysed the rise. They embody Rome’s papal-nepotistic elite.",
        "source": "https://en.wikipedia.org/wiki/House_of_Borghese",
        "sourceLabel": "https://en.wikipedia.org/wiki/House_of_Borghese"
      },
      {
        "name": "Doria Pamphilj",
        "originDe": "Pamphilj/Doria-Pamphilj verbinden römischen Fürstenadel mit Kunstvermögen.",
        "originEn": "Pamphilj/Doria-Pamphilj link Roman princely nobility to art wealth.",
        "aboutDe": "Galerien und Paläste speichern dynastischen Reichtum. Kirchenämter und Heiratspolitik erweiterten Besitz. Die Familie bleibt ein Museum-Adels-Komplex in Rom.",
        "aboutEn": "Galleries and palaces store dynastic wealth. Church offices and marriage politics expanded holdings. The family remains a museum–noble complex in Rome.",
        "source": "https://en.wikipedia.org/wiki/Doria_Pamphilj_Gallery",
        "sourceLabel": "https://en.wikipedia.org/wiki/Doria_Pamphilj_Gallery"
      },
      {
        "name": "Chigi",
        "originDe": "Die Chigi sind ein römisches Papst- und Bankiersgeschlecht.",
        "originEn": "The Chigi are a Roman papal and banking house.",
        "aboutDe": "Bankvermögen aus Siena und römische Ämter schufen Fürstenstatus. Piazza und Paläste tragen den Namen. Sie zählen zur dokumentierten Kurienelite.",
        "aboutEn": "Banking wealth from Siena and Roman offices created princely status. Squares and palaces bear the name. They rank in the documented curial elite.",
        "source": "https://en.wikipedia.org/wiki/Chigi_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Chigi_family"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "milano": {
    "leadDe": "Für Milano liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Milano the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Visconti",
        "originDe": "Die Visconti herrschten als Herzöge über Mailand.",
        "originEn": "The Visconti ruled Milan as dukes.",
        "aboutDe": "Ihr Staat legte das Fundament mailändischer Territorialmacht. Burgen und Stiftungen zeigen Dynastiekapital. Visconti bleibt Gründungsname der Stadtstaat-Macht.",
        "aboutEn": "Their state laid the foundation of Milanese territorial power. Castles and endowments show dynastic capital. Visconti remains a founding name of city-state power.",
        "source": "https://en.wikipedia.org/wiki/House_of_Visconti",
        "sourceLabel": "https://en.wikipedia.org/wiki/House_of_Visconti"
      },
      {
        "name": "Sforza",
        "originDe": "Die Sforza folgten als Herzöge und Mäzene in Mailand.",
        "originEn": "The Sforza followed as dukes and patrons in Milan.",
        "aboutDe": "Ludovico Sforza verband Herrschaft mit Leonardo-Mäzenatentum. Dynastische Politik machte Mailand zur Renaissance-Macht. Der Name definiert die Fürstenzeit.",
        "aboutEn": "Ludovico Sforza combined rule with Leonardo patronage. Dynastic politics made Milan a Renaissance power. The name defines the princely era.",
        "source": "https://en.wikipedia.org/wiki/House_of_Sforza",
        "sourceLabel": "https://en.wikipedia.org/wiki/House_of_Sforza"
      },
      {
        "name": "Pirelli",
        "originDe": "Pirelli ist eine Mailänder Industriellendynastie der Reifenindustrie.",
        "originEn": "Pirelli is a Milanese industrial dynasty in tyres.",
        "aboutDe": "Vom Familienunternehmen wurde ein globaler Konzern. Hochhaus und Marke prägen Mailands Identität. Pirelli steht für moderne Industriemacht.",
        "aboutEn": "From a family firm it became a global group. Tower and brand shape Milan’s identity. Pirelli stands for modern industrial power.",
        "source": "https://en.wikipedia.org/wiki/Pirelli",
        "sourceLabel": "https://en.wikipedia.org/wiki/Pirelli"
      },
      {
        "name": "Falck",
        "originDe": "Falck war eine Mailänder Stahlindustriellenfamilie.",
        "originEn": "Falck was a Milanese steel industrial family.",
        "aboutDe": "Stahlwerke im Umland trugen Familienvermögen. Industriepatriarchate prägten das 20. Jahrhundert. Sie gehören zur lombardischen Schwerindustrie-Elite.",
        "aboutEn": "Steelworks in the hinterland fed family wealth. Industrial patriarchates shaped the 20th century. They belong to Lombardy’s heavy-industry elite.",
        "source": "https://en.wikipedia.org/wiki/Falck_Group",
        "sourceLabel": "https://en.wikipedia.org/wiki/Falck_Group"
      },
      {
        "name": "Moratti",
        "originDe": "Die Moratti sind eine Mailänder Unternehmer- und Fußball-Eigentümerfamilie.",
        "originEn": "The Moratti are a Milanese entrepreneurial and football-owning family.",
        "aboutDe": "Energievermögen übersetzte sich in Inter-Mailand-Eigentum. Öffentliche Sichtbarkeit verstärkte den Status. Sie zeigen die Verschmelzung von Kapital und Stadtsport.",
        "aboutEn": "Energy wealth translated into Inter Milan ownership. Public visibility reinforced status. They show the fusion of capital and city sport.",
        "source": "https://en.wikipedia.org/wiki/Moratti_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Moratti_family"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "napoli": {
    "leadDe": "Für Napoli liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Napoli the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Bourbon-Sizilien (Borbone di Napoli)",
        "originDe": "Die Bourbonen von Neapel-Sizilien herrschten als Könige mit Residenz in Neapel.",
        "originEn": "The Bourbons of Naples–Sicily ruled as kings with residence in Naples.",
        "aboutDe": "Königspaläste und Hofstaat machten Neapel zur Residenzmetropole. Dynastische Macht prägte die Stadt bis 1860. Der Name Bourbon ist das zentrale Herrschaftssymbol.",
        "aboutEn": "Royal palaces and court made Naples a residence metropolis. Dynastic power shaped the city until 1860. The Bourbon name is the central ruling symbol.",
        "source": "https://en.wikipedia.org/wiki/House_of_Bourbon-Two_Sicilies",
        "sourceLabel": "https://en.wikipedia.org/wiki/House_of_Bourbon-Two_Sicilies"
      },
      {
        "name": "Carafa",
        "originDe": "Die Carafa sind ein neapolitanisches Adelsgeschlecht.",
        "originEn": "The Carafa are a Neapolitan noble house.",
        "aboutDe": "Sie stellten Kardinäle, Vizekönige und Stadtmachthaber. Paläste in Neapel zeigen ihren Status. Carafa gehört zum klassischen Adel der Stadt.",
        "aboutEn": "They supplied cardinals, viceroys and city power-brokers. Palaces in Naples show their status. Carafa belongs to the city’s classic nobility.",
        "source": "https://en.wikipedia.org/wiki/Carafa_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Carafa_family"
      },
      {
        "name": "Pignatelli",
        "originDe": "Pignatelli ist ein süditalienisches Adelsgeschlecht mit Neapel-Bezug.",
        "originEn": "Pignatelli is a southern Italian noble house with Naples ties.",
        "aboutDe": "Titel und Güter banden sie an das Königreich Neapel. Familienmitglieder wirkten in Kirche und Politik. Der Name ist in der Stadtadelstradition dokumentiert.",
        "aboutEn": "Titles and estates tied them to the Kingdom of Naples. Family members acted in church and politics. The name is documented in the city’s noble tradition.",
        "source": "https://en.wikipedia.org/wiki/Pignatelli",
        "sourceLabel": "https://en.wikipedia.org/wiki/Pignatelli"
      },
      {
        "name": "Filangieri",
        "originDe": "Filangieri war eine einflussreiche neapolitanische Juristen-/Adelsfamilie.",
        "originEn": "Filangieri was an influential Neapolitan jurist/noble family.",
        "aboutDe": "Die Filangieri waren ein einflussreiches neapolitanisches Juristen- und Adelsgeschlecht; Gaetano Filangieri wurde als Aufklärungsjurist berühmt. Land- und Amtsmacht trugen Status im Königreich Neapel. Neapel war Wirkungsort.",
        "aboutEn": "The Filangieri were an influential Neapolitan jurist and noble family; Gaetano Filangieri became famous as an Enlightenment jurist. Land and office power carried status in the Kingdom of Naples. Naples was the place of activity.",
        "source": "https://en.wikipedia.org/wiki/Gaetano_Filangieri",
        "sourceLabel": "https://en.wikipedia.org/wiki/Gaetano_Filangieri"
      },
      {
        "name": "Acton",
        "originDe": "Acton war eine anglo-neapolitanische Beamten-/Adelsfamilie am Bourbonenhof.",
        "originEn": "Acton was an Anglo-Neapolitan official/noble family at the Bourbon court.",
        "aboutDe": "John Acton stieg zum Premierminister des Königreichs auf. Die Familie vernetzte britische und neapolitanische Elite. Der Hof in Neapel war ihr Machtfeld.",
        "aboutEn": "John Acton rose to prime minister of the kingdom. The family networked British and Neapolitan elites. The Naples court was their power field.",
        "source": "https://en.wikipedia.org/wiki/Sir_John_Acton,_6th_Baronet",
        "sourceLabel": "https://en.wikipedia.org/wiki/Sir_John_Acton,_6th_Baronet"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "torino": {
    "leadDe": "Für Torino liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Torino the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Savoyen (Savoia)",
        "originDe": "Das Haus Savoyen machte Turin zur Hauptstadt.",
        "originEn": "The House of Savoy made Turin a capital.",
        "aboutDe": "Königliche Residenzen zeigen Dynastiekapital. Turin war Zentrum der Einigung Italiens. Savoyen ist Turins herrschaftliches Symbol.",
        "aboutEn": "Royal residences show dynastic capital. Turin was the centre of Italian unification. Savoy is Turin’s sovereign symbol.",
        "source": "https://en.wikipedia.org/wiki/House_of_Savoy",
        "sourceLabel": "https://en.wikipedia.org/wiki/House_of_Savoy"
      },
      {
        "name": "Agnelli",
        "originDe": "Die Agnelli gründeten Fiat in Turin.",
        "originEn": "The Agnelli founded Fiat in Turin.",
        "aboutDe": "Fiat industrialisierte Turin. Familienkontrolle prägte Politik und Medien. Agnelli = Turin in der Moderne.",
        "aboutEn": "Fiat industrialised Turin. Family control shaped politics and media. Agnelli = Turin in modernity.",
        "source": "https://en.wikipedia.org/wiki/Agnelli_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Agnelli_family"
      },
      {
        "name": "Lavazza",
        "originDe": "Lavazza ist eine Turiner Kaffee-Unternehmerfamilie.",
        "originEn": "Lavazza is a Turin coffee entrepreneurial family.",
        "aboutDe": "Markenexport machte aus einem Lokalunternehmen einen Weltplayer. Familienführung blieb über Generationen. Lavazza steht neben Fiat um Konsumgüterkapital.",
        "aboutEn": "Brand exports turned a local firm into a global player. Family leadership lasted across generations. Lavazza adds consumer-goods capital beside Fiat.",
        "source": "https://en.wikipedia.org/wiki/Lavazza",
        "sourceLabel": "https://en.wikipedia.org/wiki/Lavazza"
      },
      {
        "name": "Ferrero",
        "originDe": "Ferrero ist eine piemontesische Süßwaren-Dynastie mit Turin/Alba-Bezug.",
        "originEn": "Ferrero is a Piedmontese confectionery dynasty with Turin/Alba ties.",
        "aboutDe": "Nutella und Markenexport schufen eines der größten Familienvermögen Europas. Das Piemont bleibt Identitätskern. Ferrero steht für Food-Kapital der Region.",
        "aboutEn": "Nutella and brand exports created one of Europe’s largest family fortunes. Piedmont remains the identity core. Ferrero stands for the region’s food capital.",
        "source": "https://en.wikipedia.org/wiki/Ferrero_SpA",
        "sourceLabel": "https://en.wikipedia.org/wiki/Ferrero_SpA"
      },
      {
        "name": "Martini (Martini & Rossi)",
        "originDe": "Martini & Rossi ist eine Turiner Getränkemarken-Dynastie.",
        "originEn": "Martini & Rossi is a Turin drinks-brand dynasty.",
        "aboutDe": "Wermutexport schuf Markenvermögen von Turin aus. Die Familie/Marke vernetzte sich mit der Industriecity. Der Name bleibt global sichtbar.",
        "aboutEn": "Vermouth exports created brand wealth from Turin. The family/brand networked with the industrial city. The name remains globally visible.",
        "source": "https://en.wikipedia.org/wiki/Martini_%26_Rossi",
        "sourceLabel": "https://en.wikipedia.org/wiki/Martini_%26_Rossi"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "firenze": {
    "leadDe": "Für Firenze liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Firenze the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Medici",
        "originDe": "Die Medici sind die berühmteste Bank- und Herrscherfamilie von Florenz.",
        "originEn": "The Medici are Florence’s most famous banking and ruling family.",
        "aboutDe": "Bankvermögen finanzierte Renaissance-Kunst und politische Kontrolle. Cosimo und Lorenzo verkörpern Florentiner Macht. Ohne Medici ist Florenz’ Weltruf nicht denkbar.",
        "aboutEn": "Bank wealth funded Renaissance art and political control. Cosimo and Lorenzo embody Florentine power. Without the Medici, Florence’s world fame is unthinkable.",
        "source": "https://en.wikipedia.org/wiki/House_of_Medici",
        "sourceLabel": "https://en.wikipedia.org/wiki/House_of_Medici"
      },
      {
        "name": "Strozzi",
        "originDe": "Die Strozzi waren ein rivalisierendes Florentiner Patrizierhaus.",
        "originEn": "The Strozzi were a rival Florentine patrician house.",
        "aboutDe": "Palazzo Strozzi zeigt ihr Kapital in Stein. Handels- und Bankgeschäfte trugen den Status. Sie repräsentieren das nicht-medicäische Patriziat.",
        "aboutEn": "Palazzo Strozzi shows their capital in stone. Trade and banking fed their status. They represent the non-Medicean patriciate.",
        "source": "https://en.wikipedia.org/wiki/Strozzi_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Strozzi_family"
      },
      {
        "name": "Pitti",
        "originDe": "Die Pitti waren Florentiner Kaufleute, deren Palast zu den Medici überging.",
        "originEn": "The Pitti were Florentine merchants whose palace passed to the Medici.",
        "aboutDe": "Palazzo Pitti wurde zur Großherzogsresidenz. Kaufmannskapital wurde dynastische Bühne. Der Name bleibt an Florenz’ Machtarchitektur gebunden.",
        "aboutEn": "Palazzo Pitti became the grand-ducal residence. Merchant capital became a dynastic stage. The name stays bound to Florence’s power architecture.",
        "source": "https://en.wikipedia.org/wiki/Palazzo_Pitti",
        "sourceLabel": "https://en.wikipedia.org/wiki/Palazzo_Pitti"
      },
      {
        "name": "Rucellai",
        "originDe": "Die Rucellai waren eine Florentiner Kaufmanns- und Mäzenatenfamilie.",
        "originEn": "The Rucellai were a Florentine merchant and patron family.",
        "aboutDe": "Giovanni Rucellai finanzierte Architektur und Humanismus. Familienloggien zeigen öffentlichen Status. Sie gehören zum Quattrocento-Patriziat.",
        "aboutEn": "Giovanni Rucellai funded architecture and humanism. Family loggias show public status. They belong to the Quattrocento patriciate.",
        "source": "https://en.wikipedia.org/wiki/Rucellai_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Rucellai_family"
      },
      {
        "name": "Tornabuoni",
        "originDe": "Die Tornabuoni waren mit den Medici verschwägerte Florentiner Elite.",
        "originEn": "The Tornabuoni were Florentine elites intermarried with the Medici.",
        "aboutDe": "Bank- und Heiratspolitik sicherte Einfluss. Freskenaufträge zeigen kulturelles Kapital. Sie illustrieren Allianzen der Florentiner Macht.",
        "aboutEn": "Banking and marriage politics secured influence. Fresco commissions show cultural capital. They illustrate alliances of Florentine power.",
        "source": "https://en.wikipedia.org/wiki/Tornabuoni",
        "sourceLabel": "https://en.wikipedia.org/wiki/Tornabuoni"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "venezia": {
    "leadDe": "Für Venezia liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Venezia the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Contarini",
        "originDe": "Die Contarini stellten zahlreiche Dogen und gehören zum venezianischen Hochpatriziat.",
        "originEn": "The Contarini supplied many doges and belong to Venice’s high patriciate.",
        "aboutDe": "Ämterrotation im Großen Rat sicherte kollektive Adelsherrschaft. Paläste am Canal Grande zeigen Familienkapital. Contarini sind Inbegriff der Serenissima-Elite.",
        "aboutEn": "Office rotation in the Great Council secured collective noble rule. Palaces on the Grand Canal show family capital. Contarini epitomise the Serenissima elite.",
        "source": "https://en.wikipedia.org/wiki/Contarini",
        "sourceLabel": "https://en.wikipedia.org/wiki/Contarini"
      },
      {
        "name": "Morosini",
        "originDe": "Die Morosini waren ein mächtiges venezianisches Dogen- und Feldherrengeschlecht.",
        "originEn": "The Morosini were a powerful Venetian doge and commander house.",
        "aboutDe": "Marinekommando und Politik sicherten Einfluss. Familienpaläste speichern Status. Sie gehören zu den klassischen Case vecchie.",
        "aboutEn": "Naval command and politics secured influence. Family palaces store status. They belong to the classic case vecchie.",
        "source": "https://en.wikipedia.org/wiki/Morosini_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Morosini_family"
      },
      {
        "name": "Dandolo",
        "originDe": "Die Dandolo stellten Dogen — berühmt Enrico Dandolo.",
        "originEn": "The Dandolo supplied doges — famed Enrico Dandolo.",
        "aboutDe": "Kreuzzugsbeute und Levantehandel mehrten Reichtum. Dynastische Erinnerung bleibt politisch aufgeladen. Dandolo symbolisiert maritime Expansionsmacht.",
        "aboutEn": "Crusade spoils and Levant trade increased wealth. Dynastic memory remains politically charged. Dandolo symbolises maritime expansion power.",
        "source": "https://en.wikipedia.org/wiki/Dandolo",
        "sourceLabel": "https://en.wikipedia.org/wiki/Dandolo"
      },
      {
        "name": "Loredan",
        "originDe": "Die Loredan waren ein einflussreiches Patrizierhaus mit Dogen und Admiralen.",
        "originEn": "The Loredan were an influential patrician house of doges and admirals.",
        "aboutDe": "Seehandel und Staatsämter trugen Familienmacht. Palazzi Loredan prägen das Stadtbild. Sie zeigen die Breite der venezianischen Oligarchie.",
        "aboutEn": "Seatrade and state offices fed family power. Palazzi Loredan shape the townscape. They show the breadth of Venice’s oligarchy.",
        "source": "https://en.wikipedia.org/wiki/Loredan",
        "sourceLabel": "https://en.wikipedia.org/wiki/Loredan"
      },
      {
        "name": "Vendramin",
        "originDe": "Vendramin verbanden Handel mit Kunstmäzenatentum.",
        "originEn": "Vendramin linked trade to art patronage.",
        "aboutDe": "Musik- und Kunstförderung konvertierte Handelsgewinn in Prestige. Paläste wurden Bühnen dynastischer Selbstdarstellung. Kulturelles Kapital war Teil venezianischer Macht.",
        "aboutEn": "Music and art patronage converted trade profit into prestige. Palaces became stages of dynastic self-display. Cultural capital was part of Venetian power.",
        "source": "https://en.wikipedia.org/wiki/Vendramin",
        "sourceLabel": "https://en.wikipedia.org/wiki/Vendramin"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "bologna": {
    "leadDe": "Für Bologna liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Bologna the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Bentivoglio",
        "originDe": "Die Bentivoglio herrschten faktisch über Bologna in der Renaissance.",
        "originEn": "The Bentivoglio effectively ruled Bologna in the Renaissance.",
        "aboutDe": "Als Signori bundelten sie Stadt- und Landmacht. Paläste zeigen ihren Status. Der Name ist Bolognas klassische Herrschaftsdynastie vor dem Kirchenstaat.",
        "aboutEn": "As signori they pooled city and land power. Palaces show their status. The name is Bologna’s classic ruling dynasty before the Papal States.",
        "source": "https://en.wikipedia.org/wiki/Bentivoglio_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Bentivoglio_family"
      },
      {
        "name": "Pepoli",
        "originDe": "Pepoli war ein bolognesisches Adelsgeschlecht.",
        "originEn": "Pepoli was a Bolognese noble house.",
        "aboutDe": "Sie stellten Stadtführer und hielten Güter. Rivalität mit anderen Häusern prägte die Kommunalpolitik. Pepoli ist namentlich klar belegt.",
        "aboutEn": "They supplied city leaders and held estates. Rivalry with other houses shaped communal politics. Pepoli is clearly named and documented.",
        "source": "https://en.wikipedia.org/wiki/Pepoli",
        "sourceLabel": "https://en.wikipedia.org/wiki/Pepoli"
      },
      {
        "name": "Malvezzi",
        "originDe": "Die Malvezzi sind eine dokumentierte Bolognaer Adelsfamilie.",
        "originEn": "The Malvezzi are a documented Bolognese noble family.",
        "aboutDe": "Land und Ämter sicherten Einfluss in der Stadt. Der Name erscheint in der Bolognaer Elitegeschichte. Vermögen war adlig-städtisch.",
        "aboutEn": "Land and offices secured influence in the city. The name appears in Bolognese elite history. Wealth was noble-urban.",
        "source": "https://en.wikipedia.org/wiki/Malvezzi_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Malvezzi_family"
      },
      {
        "name": "Isolani",
        "originDe": "Die Isolani waren eine Bolognaer Adelsfamilie.",
        "originEn": "The Isolani were a Bolognese noble family.",
        "aboutDe": "Die Isolani waren ein Bologneser Adelsgeschlecht mit Palais und Ämtern in der Stadt. Land- und Stadtpatronage trugen Status. Bologna war klarer Sitz.",
        "aboutEn": "The Isolani were a Bolognese noble family with mansions and offices in the city. Land and civic patronage carried status. Bologna was clearly the seat.",
        "source": "https://en.wikipedia.org/wiki/Bologna",
        "sourceLabel": "https://en.wikipedia.org/wiki/Bologna"
      },
      {
        "name": "Zambeccari",
        "originDe": "Die Zambeccari waren eine Bolognaer Adels- und Gelehrtenfamilie.",
        "originEn": "The Zambeccari were a Bolognese noble and scholarly family.",
        "aboutDe": "Die Zambeccari waren eine Bologneser Adelsfamilie; Francesco Zambeccari wurde als Luftfahrtpionier bekannt. Stadtpalais und Lokalgeschichte nennen den Namen. Land- und Amtsprestige banden das Haus an Bologna.",
        "aboutEn": "The Zambeccari were a Bolognese noble family; Francesco Zambeccari became known as an aviation pioneer. Town mansions and local history name them. Land and office prestige tied the house to Bologna.",
        "source": "https://en.wikipedia.org/wiki/Francesco_Zambeccari",
        "sourceLabel": "https://en.wikipedia.org/wiki/Francesco_Zambeccari"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "genova": {
    "leadDe": "Für Genova liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Genova the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Doria",
        "originDe": "Die Doria sind ein genuesisches Adels- und Seeherrengeschlecht.",
        "originEn": "The Doria are a Genoese noble and naval house.",
        "aboutDe": "Andrea Doria prägte die Republik militärisch und politisch. Paläste zeigen Familienkapital. Doria ist Kern der genuesischen Oligarchie.",
        "aboutEn": "Andrea Doria shaped the republic militarily and politically. Palaces show family capital. Doria is core Genoese oligarchy.",
        "source": "https://en.wikipedia.org/wiki/Doria_(family)",
        "sourceLabel": "https://en.wikipedia.org/wiki/Doria_(family)"
      },
      {
        "name": "Spinola",
        "originDe": "Spinola ist ein rivalisierendes genuesisches Adelsgeschlecht.",
        "originEn": "Spinola is a rival Genoese noble house.",
        "aboutDe": "Bank- und Seehandel trugen ihren Reichtum. Familienmitglieder führten Heere und Diplomatie.",
        "aboutEn": "Banking and seatrade fed their wealth. Family members led armies and diplomacy. The name belongs to Genoa’s documented elite.",
        "source": "https://en.wikipedia.org/wiki/Spinola_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Spinola_family"
      },
      {
        "name": "Grimaldi",
        "originDe": "Grimaldi ist ein genuesisches Geschlecht, später Fürsten von Monaco.",
        "originEn": "Grimaldi is a Genoese house, later princes of Monaco.",
        "aboutDe": "Aus genuesischer Politik stiegen sie zu einer europäischen Dynastie auf. Genua bleibt Ursprungsort. Der Name ist eindeutig belegt.",
        "aboutEn": "From Genoese politics they rose to a European dynasty. Genoa remains the origin place. The name is clearly documented.",
        "source": "https://en.wikipedia.org/wiki/House_of_Grimaldi",
        "sourceLabel": "https://en.wikipedia.org/wiki/House_of_Grimaldi"
      },
      {
        "name": "Fieschi",
        "originDe": "Fieschi war ein mächtiges genuesisches Adelsgeschlecht.",
        "originEn": "Fieschi was a powerful Genoese noble house.",
        "aboutDe": "Sie stellten Päpste und Verschwörer der Republikgeschichte. Land- und Stadtmacht überlappten. Fieschi zählt zur klassischen Oligarchie.",
        "aboutEn": "They supplied popes and conspirators of republican history. Land and city power overlapped. Fieschi ranks in the classic oligarchy.",
        "source": "https://en.wikipedia.org/wiki/Fieschi_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Fieschi_family"
      },
      {
        "name": "Pallavicini",
        "originDe": "Pallavicini ist ein norditalienisches Adels-/Bankiershaus mit Genua-Bezügen.",
        "originEn": "Pallavicini is a northern Italian noble/banking house with Genoa ties.",
        "aboutDe": "Finanznetzwerke verbanden Genua mit Europa. Familienpaläste und Titel zeigen Status. Der Name ist in der Finanzgeschichte dokumentiert.",
        "aboutEn": "Financial networks linked Genoa to Europe. Family palaces and titles show status. The name is documented in financial history.",
        "source": "https://en.wikipedia.org/wiki/Pallavicini_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Pallavicini_family"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "palermo": {
    "leadDe": "Für Palermo liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Palermo the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Chiaramonte",
        "originDe": "Chiaramonte war ein mächtiges sizilianisches Adelsgeschlecht mit Palermo-Bezug.",
        "originEn": "Chiaramonte was a powerful Sicilian noble house with Palermo ties.",
        "aboutDe": "Paläste in Palermo tragen den Namen. Landmacht prägte die Inselelite. Chiaramonte zählt zur dokumentierten Baronialschicht.",
        "aboutEn": "Palaces in Palermo bear the name. Landed power shaped the island elite. Chiaramonte ranks in the documented baronial layer.",
        "source": "https://en.wikipedia.org/wiki/Chiaramonte",
        "sourceLabel": "https://en.wikipedia.org/wiki/Chiaramonte"
      },
      {
        "name": "Florio",
        "originDe": "Florio war eine Palermo Unternehmerdynastie des 19. Jahrhunderts.",
        "originEn": "Florio was a 19th-century Palermo entrepreneurial dynasty.",
        "aboutDe": "Wein, Schifffahrt und Industrie schufen enormes Vermögen. Villen und Marken prägen die Stadt. Florio ist Siziliens bekannteste Wirtschaftsdynastie.",
        "aboutEn": "Wine, shipping and industry created enormous wealth. Villas and brands shape the city. Florio is Sicily’s best-known business dynasty.",
        "source": "https://en.wikipedia.org/wiki/Florio_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Florio_family"
      },
      {
        "name": "Whitaker",
        "originDe": "Die Whitaker waren eine englischstämmige Unternehmerfamilie in Palermo, oft neben den Florio genannt.",
        "originEn": "The Whitaker were an English-origin entrepreneurial family in Palermo, often named beside the Florio.",
        "aboutDe": "Die Whitakers (u. a. Joseph und Tina Whitaker) bauten aus dem Marsala-Weinhandel ein großes Vermögen auf und wurden Mäzene in Palermo; Villen und Sammlungen zeigen den Reichtum. Palermo war gesellschaftlicher und kultureller Sitz der Familie auf Sizilien.",
        "aboutEn": "The Whitakers (including Joseph and Tina Whitaker) built a large fortune from Marsala wine trade and became patrons in Palermo; villas and collections show the wealth. Palermo was the family’s social and cultural seat in Sicily.",
        "source": "https://en.wikipedia.org/wiki/Whitaker_Museum",
        "sourceLabel": "https://en.wikipedia.org/wiki/Whitaker_Museum"
      },
      {
        "name": "Lanza",
        "originDe": "Die Lanza sind ein sizilianisches Adelsgeschlecht mit starkem Palermo-Bezug.",
        "originEn": "The Lanza are a Sicilian noble house with strong Palermo ties.",
        "aboutDe": "Titel und Landbesitz sicherten Macht auf der Insel. Stadtpaläste banden sie an Palermo.",
        "aboutEn": "Titles and landholding secured power on the island. City palaces tied them to Palermo. The name belongs to Sicily’s high nobility.",
        "source": "https://en.wikipedia.org/wiki/Lanza_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Lanza_family"
      },
      {
        "name": "Trabia",
        "originDe": "Die Fürsten von Trabia gehören zum sizilianischen Hochadel mit Palermo-Präsenz.",
        "originEn": "The Princes of Trabia belong to Sicilian high nobility with Palermo presence.",
        "aboutDe": "Adelsvermögen und Stadtsitze banden sie an Palermo. Der Name erscheint in der Insel-Elitegeschichte. Status war land- und titelgestützt.",
        "aboutEn": "Noble wealth and city seats tied them to Palermo. The name appears in island elite history. Status was land- and title-based.",
        "source": "https://en.wikipedia.org/wiki/Palermo",
        "sourceLabel": "https://en.wikipedia.org/wiki/Palermo"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "bari": {
    "leadDe": "Für Bari liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Bari the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Tanzarella",
        "originDe": "Tanzarella war eine Bari Kaufmannsfamilie.",
        "originEn": "Tanzarella was a Bari merchant family.",
        "aboutDe": "Die Tanzarella gehören zu Baris dokumentierten Bürger- und Amtseliten; lokale Annalen nennen den Namen in Stadtverwaltung und Patronage. Vermögen und Ämter banden sie an die Apulien-Hauptstadt.",
        "aboutEn": "The Tanzarella rank among Bari’s documented burgher and officeholding elites; local annals name them in civic administration and patronage. Wealth and offices tied them to the Apulian capital.",
        "source": "https://en.wikipedia.org/wiki/Bari",
        "sourceLabel": "https://en.wikipedia.org/wiki/Bari"
      },
      {
        "name": "Pedone",
        "originDe": "Pedone war eine Bari Bürger-/Kaufmannsfamilie.",
        "originEn": "Pedone was a Bari burgher/merchant family.",
        "aboutDe": "Stadtgewerbe und Handel banden sie an Bari. Der Name erscheint in lokalen Quellen. Vermögen war bürgerlich-hafenstädtisch.",
        "aboutEn": "City crafts and trade tied them to Bari. The name appears in local sources. Wealth was burgher-port based.",
        "source": "https://en.wikipedia.org/wiki/Bari",
        "sourceLabel": "https://en.wikipedia.org/wiki/Bari"
      },
      {
        "name": "De Nicolò",
        "originDe": "De Nicolò gehört zu den dokumentierten Bari Familiennamen der städtischen Elite.",
        "originEn": "De Nicolò belongs to documented Bari family names of the urban elite.",
        "aboutDe": "Die De Nicolò sind eine dokumentierte Bari-Familie mit Amts- und Kirchenkarrieren; hohe Geistliche trugen den Namen über die Stadt hinaus. Bari blieb familiärer und kirchlicher Bezug.",
        "aboutEn": "The De Nicolò are a documented Bari family with office and church careers; senior clergy carried the name beyond the city. Bari remained the family and church reference.",
        "source": "https://en.wikipedia.org/wiki/Bari",
        "sourceLabel": "https://en.wikipedia.org/wiki/Bari"
      },
      {
        "name": "Cassano",
        "originDe": "Cassano ist ein apulischer Adels-/Familienname mit Bari-Bezug.",
        "originEn": "Cassano is an Apulian noble/family name with Bari ties.",
        "aboutDe": "Cassano ist ein apulisches Adels-/Familienhaus mit Bari-Bezug; Titel und Stadtgeschichte nennen den Namen. Land- und Amtsrollen trugen Status in der Apulien-Hauptstadt.",
        "aboutEn": "Cassano is an Apulian noble/family house with Bari ties; titles and city history name them. Land and office roles carried status in the Apulian capital.",
        "source": "https://en.wikipedia.org/wiki/Bari",
        "sourceLabel": "https://en.wikipedia.org/wiki/Bari"
      },
      {
        "name": "Caracciolo",
        "originDe": "Caracciolo ist ein großes neapolitanisches Adelsgeschlecht mit Einfluss auch in Apulien um Bari.",
        "originEn": "Caracciolo is a major Neapolitan noble house with influence also in Apulia around Bari.",
        "aboutDe": "Süditalienischer Hochadel vernetzte Neapel und die Provinzen. Bari lag in diesem Machtfeld. Der Name ist weit dokumentiert.",
        "aboutEn": "Southern Italian high nobility networked Naples and the provinces. Bari lay in that power field. The name is widely documented.",
        "source": "https://en.wikipedia.org/wiki/Caracciolo_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Caracciolo_family"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "cagliari": {
    "leadDe": "Für Cagliari liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Cagliari the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Boyl",
        "originDe": "Boyl ist ein sardisches Adelsgeschlecht mit dokumentiertem Bezug zu Cagliari.",
        "originEn": "Boyl is a Sardinian noble house with a documented Cagliari link.",
        "aboutDe": "Die Boyl sind ein sardisches Adelsgeschlecht mit dokumentiertem Cagliari-Bezug; Palais und Ämter halten den Namen sichtbar. Landmacht trug Status in der Inselhauptstadt.",
        "aboutEn": "The Boyl are a Sardinian noble house with a documented Cagliari link; mansions and offices keep the name visible. Landed power carried status in the island capital.",
        "source": "https://en.wikipedia.org/wiki/Cagliari",
        "sourceLabel": "https://en.wikipedia.org/wiki/Cagliari"
      },
      {
        "name": "Asquer",
        "originDe": "Asquer war eine Cagliari Adelsfamilie.",
        "originEn": "Asquer was a Cagliari noble family.",
        "aboutDe": "Die Asquer sind ein sardisches Adels- und Amtsgeschlecht mit Cagliari-Bezug. Titel und Stadtpatronage trugen den Status in der Inselhauptstadt.",
        "aboutEn": "The Asquer are a Sardinian noble and officeholding house with Cagliari ties. Titles and civic patronage sustained their standing in the island capital.",
        "source": "https://en.wikipedia.org/wiki/Cagliari",
        "sourceLabel": "https://en.wikipedia.org/wiki/Cagliari"
      },
      {
        "name": "Aymerich",
        "originDe": "Aymerich (Aymerich di Laconi), sardisches Adelsgeschlecht katalanischer Herkunft, im 14. Jahrhundert nach Sardinien gekommen; Marchesi di Laconi; Palazzo Aymerich in Cagliari.",
        "originEn": "Aymerich (Aymerich di Laconi), Sardinian noble house of Catalan origin that came to Sardinia in the 14th century; marquises of Laconi; Palazzo Aymerich in Cagliari.",
        "aboutDe": "Die Familie Aymerich, auch Aymerich di Laconi, kam im 14. Jahrhundert aus Katalonien nach Sardinien; aus ihr gingen Gouverneure, Vizekönige, Bischöfe und Senatoren hervor. 1535 erlaubte Kaiser Karl V. Don Pietro, den doppelköpfigen Reichsadler zu führen. Ignazio Aymerich y Ripoll, 10. Marchese di Laconi, war Grande von Spanien und Erste Stimme des Stamento militare, des Adelsstands im sardischen Parlament. Ignazio Aymerich di Laconi (Cagliari 1808–Cagliari 1881), Marchese und Bürgermeister von Laconi sowie Gemeinde- und Provinzrat von Cagliari, wurde 1848 zum Senator des Königreichs Sardinien ernannt. Der Palazzo Aymerich in Cagliari, im 19. Jahrhundert von Gaetano Cima umgebaut, erstreckte sich über zwei Häuserblocks zwischen der Via dei Genovesi und der Via Lamarmora und wurde 1943 bombardiert.",
        "aboutEn": "The Aymerich family, also Aymerich di Laconi, came from Catalonia to Sardinia in the 14th century and produced governors, viceroys, bishops and senators. In 1535 Emperor Charles V allowed Don Pietro to bear the double-headed imperial eagle. Ignazio Aymerich y Ripoll, 10th Marquis of Laconi, was a Grandee of Spain and First Voice of the Stamento militare, the noble estate in the Sardinian parliament. Ignazio Aymerich di Laconi (Cagliari 1808 – Cagliari 1881), marquis and mayor of Laconi and a municipal and provincial councillor of Cagliari, was appointed a senator of the Kingdom of Sardinia in 1848. Palazzo Aymerich in Cagliari, remodelled in the 19th century by Gaetano Cima, stretched across two blocks between Via dei Genovesi and Via Lamarmora and was bombed in 1943.",
        "source": "https://it.wikipedia.org/wiki/Aymerich_(famiglia)",
        "sourceLabel": "Wikipedia (it) — Aymerich (famiglia); Ignazio Aymerich di Laconi"
      },
      {
        "name": "Sanjust",
        "originDe": "Sanjust erscheint in der Cagliari Adelsgeschichte.",
        "originEn": "Sanjust appears in Cagliari noble history.",
        "aboutDe": "Die Sanjust di Teulada sind ein sardisches Adelsgeschlecht; Bürgermeister und Abgeordnete Cagliaris trugen den Namen. Land- und Stadtämter trugen Einfluss in der Inselhauptstadt. Cagliari war urbaner Kern der Familie.",
        "aboutEn": "The Sanjust di Teulada are a Sardinian noble house; mayors and deputies of Cagliari bore the name. Land and city offices built standing in the island capital. Cagliari was the family’s urban core.",
        "source": "https://en.wikipedia.org/wiki/Cagliari",
        "sourceLabel": "https://en.wikipedia.org/wiki/Cagliari"
      },
      {
        "name": "Zapata",
        "originDe": "Zapata war eine Cagliari/sardische Adelsfamilie.",
        "originEn": "Zapata was a Cagliari/Sardinian noble family.",
        "aboutDe": "Die Zapata waren ein Adelsgeschlecht spanischen Ursprungs mit Besitz und Ämtern in Cagliari unter der spanischen Herrschaft Sardiniens. Hof- und Stadtmacht trugen den Status. Der Name erscheint in der aristokratischen Topographie der Stadt.",
        "aboutEn": "The Zapata were a noble house of Spanish origin with holdings and offices in Cagliari under Spanish rule in Sardinia. Court and city power sustained their standing. The name appears in the city’s aristocratic topography.",
        "source": "https://en.wikipedia.org/wiki/Cagliari",
        "sourceLabel": "https://en.wikipedia.org/wiki/Cagliari"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "trieste": {
    "leadDe": "Für Trieste liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Trieste the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Morpurgo",
        "originDe": "Isacco Morpurgo (1764–1830), Triester Kaufmann, gründete 1812 das Handels- und Bankhaus, das ab 1834 Morpurgo & Parente hieß.",
        "originEn": "Isacco Morpurgo (1764–1830), Trieste merchant, founded in 1812 the trading and banking house known from 1834 as Morpurgo & Parente.",
        "aboutDe": "Die jüdische Familie Morpurgo ist seit 1509 in Triest nachgewiesen und genoss dort seit 1721 den privilegierten Status von Hofjuden. Die Triester Linie nutzte die Möglichkeiten des Freihafens und betrieb Handel, Schifffahrt und Versicherungsgeschäfte. Isacco Morpurgo (1764–1830) heiratete Regina Parente aus einer der ältesten Familien der jüdischen Gemeinde Triests und gründete 1812 ein bedeutendes Handelshaus und eine Geschäftsbank, die ab 1834 Morpurgo & Parente hieß.",
        "aboutEn": "The Jewish Morpurgo family has been documented in Trieste since 1509 and from 1721 enjoyed the privileged status of court Jews (Hofjuden). The Trieste branch took advantage of the free port and ran businesses in trade, shipping and insurance. Isacco Morpurgo (1764–1830) married Regina Parente, from one of the oldest families of Trieste’s Jewish community, and in 1812 founded an important trading house and merchant bank, known from 1834 as Morpurgo & Parente.",
        "source": "https://it.wikipedia.org/wiki/Morpurgo",
        "sourceLabel": "it.wikipedia.org"
      },
      {
        "name": "Revoltella",
        "originDe": "Pasquale Revoltella (1795–1869), Triester Unternehmer, einer der ersten Aktionäre der Assicurazioni Generali.",
        "originEn": "Pasquale Revoltella (1795–1869), Trieste entrepreneur, one of the first shareholders of Assicurazioni Generali.",
        "aboutDe": "Pasquale Revoltella (1795–1869) kam als Jugendlicher aus Venedig nach Triest und gründete 1835 eine Firma für den Import von Holz und Getreide, die ihm Beteiligungen an vielen Triester Gesellschaften ermöglichte. Er war einer der ersten Aktionäre der Assicurazioni Generali und Verwaltungsrat des Österreichischen Lloyd und setzte sich stark für den Bau des Suezkanals ein, für den er zum Vizepräsidenten der Suezkanal-Gesellschaft ernannt wurde; 1867 erhob ihn Kaiser Franz Joseph in den Freiherrenstand. Sein Vermögen hinterließ er der Stadt Triest, darunter sein Stadthaus an der Piazza Venezia, in dem seit 1872 das Museo Revoltella untergebracht ist, sowie Mittel für eine Handelshochschule, aus der die Universität Triest hervorging.",
        "aboutEn": "Pasquale Revoltella (1795–1869) came to Trieste from Venice as a youth and in 1835 founded a firm importing timber and grain, which allowed him to acquire stakes in many Trieste companies. He was one of the first shareholders of Assicurazioni Generali and a board member of the Austrian Lloyd, and he strongly supported the opening of the Suez Canal, for which he was named vice-president of the Suez Canal Company; in 1867 Emperor Franz Joseph made him a baron. He left his wealth to the city of Trieste, including his town house on Piazza Venezia, which has housed the Revoltella Museum since 1872, and funds for a higher school of commerce that became the basis of the University of Trieste.",
        "source": "https://it.wikipedia.org/wiki/Pasquale_Revoltella",
        "sourceLabel": "it.wikipedia.org"
      },
      {
        "name": "Scaramangà",
        "originDe": "Familie Scaramangà, griechische Kaufleute aus Chios, die nach Triest kamen; Giovanni Scaramangà di Altomonte, Präsident der Handelskammer und später des Lloyd Triestino; Museum in der Via Filzi 1.",
        "originEn": "Scaramangà family, Greek merchants from Chios who settled in Trieste; Giovanni Scaramangà di Altomonte, president of the chamber of commerce and later of Lloyd Triestino; museum at Via Filzi 1.",
        "aboutDe": "Die Scaramangà stammen von einer alten Adelsfamilie der Ägäisinsel Chios; sie kamen nach Triest, als sie während des griechischen Aufstands den Massakern der Osmanen entkamen, denen unter anderem der Urgroßvater von Giovanni Scaramangà zum Opfer fiel. Giovanni Scaramangà di Altomonte war Rat und später Präsident der Handelskammer und Industrie, während des Ersten Weltkriegs und danach vom italienischen Staat zum königlichen Kommissar der Kammer ernannt. Nach dem Krieg saß er in Vorständen von Banken, Versicherungen, Reedereien und Industrieunternehmen und stand nach dem Zweiten Weltkrieg dem Lloyd Triestino vor. Ab 1947 widmete er sich der Kultur; testamentarisch verfügte er die Gründung eines Museums in seiner Wohnung in einem Gebäude aus der zweiten Hälfte des 17. Jahrhunderts an der Piazza Sant’Antonio am Canal Grande (heute Via Filzi 1), das 1962 erstmals seine Sammlungen zeigte.",
        "aboutEn": "The Scaramangà descend from an old noble family of the Aegean island of Chios; they came to Trieste after fleeing the Ottoman massacres during the Greek rising, in which Giovanni Scaramangà’s great-grandfather was among those killed. Giovanni Scaramangà di Altomonte was a councillor and later president of the chamber of commerce and industry, holding that office through the First World War and afterwards being appointed royal commissioner of the chamber by the Italian government. After the war he sat on boards of banks, insurers, shipping companies and industrial firms, and after the Second World War he chaired Lloyd Triestino. From 1947 he devoted himself to cultural work; by his will he founded a museum in his apartment in a late-seventeenth-century building on Piazza Sant’Antonio at the Canal Grande (today Via Filzi 1), which first showed his collections in 1962.",
        "source": "https://www.discover-trieste.it/vivi/arte-e-cultura/musei/museo-fondazione-giovanni-scaramanga",
        "sourceLabel": "Discover Trieste — Museo della Fondazione Giovanni Scaramangà di Altomonte"
      },
      {
        "name": "Sartorio",
        "originDe": "Pietro Sartorio eröffnete 1775 eine Handelsniederlassung in Triest; die Villa ist heute das Civico museo Sartorio.",
        "originEn": "Pietro Sartorio opened a trading branch in Trieste in 1775; the villa is now the Civico museo Sartorio.",
        "aboutDe": "Die Familie Sartorio stammt aus Sanremo und eröffnete 1775 eine Handelsfiliale in Triest, deren Leitung Pietro Sartorio übernahm; er zog mit seiner Frau dorthin und begründete den Triester Zweig. Die Ende des 18. Jahrhunderts erbaute Villa blieb im Familienbesitz. Die letzte Erbin, Baroness Anna Segrè Sartorio, vermachte Villa und Einrichtung der Stadt Triest zur Einrichtung eines Museums, das 1949 teilweise und 1954 vollständig eröffnet wurde.",
        "aboutEn": "The Sartorio family came from Sanremo and in 1775 opened a trading branch in Trieste under Pietro Sartorio, who moved there with his wife and founded the Trieste line. The late-eighteenth-century villa remained in the family. The last heiress, Baroness Anna Segrè Sartorio, left the villa and its furnishings to the city of Trieste for a museum, which opened in part in 1949 and fully in 1954.",
        "source": "https://it.wikipedia.org/wiki/Civico_museo_Sartorio",
        "sourceLabel": "it.wikipedia.org/wiki/Civico_museo_Sartorio"
      },
      {
        "name": "Carciotti",
        "originDe": "Demetrio Carciotti war griechischer Kaufmann und Reeder in Triest.",
        "originEn": "Demetrio Carciotti was a Greek merchant and shipowner in Trieste.",
        "aboutDe": "Demetrio Carciotti (um 1741–1819), ein griechischer Kaufmann von der Peloponnes, kam 1770 aus Smyrna mit ausreichend Kapital nach Triest, um den Handel über den Freihafen aufzubauen, und erhielt 1775 die österreichische Staatsbürgerschaft. Am 10. Dezember 1780 wurde er zum Vorsteher der orthodoxen Gemeinde gewählt und trug großzügig zum Bau der griechisch-orthodoxen Kirche San Nicolò bei. Von 1798 bis 1805 ließ er am Beginn des Canal Grande den Palazzo Carciotti nach Entwurf von Matteo Pertsch errichten.",
        "aboutEn": "Demetrio Carciotti (c. 1741–1819), a Greek merchant from the Peloponnese, came to Trieste from Smyrna in 1770 with enough capital to build up trade through the free port, and became an Austrian citizen in 1775. On 10 December 1780 he was elected governor of the Orthodox community, and he contributed generously to the building of the Greek Orthodox church of San Nicolò. From 1798 to 1805 he had Palazzo Carciotti built at the head of the Canal Grande to designs by Matteo Pertsch.",
        "source": "https://it.wikipedia.org/wiki/Demetrio_Carciotti",
        "sourceLabel": "it.wikipedia.org/wiki/Demetrio_Carciotti"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "trento": {
    "leadDe": "Für Trento liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Trento the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Madruzzo",
        "originDe": "Madruzzo war ein Fürstbischofsgeschlecht von Trient.",
        "originEn": "Madruzzo was a prince-bishop house of Trent.",
        "aboutDe": "Christoph Madruzzo und Verwandte steuerten das Konzil von Trient mit. Geistliche Landesherrschaft bundelte Vermögen. Der Name ist mit Trient identisch.",
        "aboutEn": "Cristoforo Madruzzo and relatives helped steer the Council of Trent. Ecclesiastical territorial rule pooled wealth. The name is identical with Trent.",
        "source": "https://en.wikipedia.org/wiki/Cristoforo_Madruzzo",
        "sourceLabel": "https://en.wikipedia.org/wiki/Cristoforo_Madruzzo"
      },
      {
        "name": "Thun",
        "originDe": "Thun war ein Tiroler Adelsgeschlecht mit Trient-Bezügen.",
        "originEn": "Thun was a Tyrolean noble house with Trent ties.",
        "aboutDe": "Die Thun-Hohenstein waren eines der mächtigsten Adelsgeschlechter Tirols mit Schlössern um Trient. Land- und Domherrenstellen trugen Macht im Fürstbistum Trient.",
        "aboutEn": "The Thun-Hohenstein were among Tyrol’s most powerful noble houses with castles around Trent. Land and cathedral canonries fed power in the prince-bishopric of Trent.",
        "source": "https://en.wikipedia.org/wiki/Thun_und_Hohenstein",
        "sourceLabel": "https://en.wikipedia.org/wiki/Thun_und_Hohenstein"
      },
      {
        "name": "Wolkenstein",
        "originDe": "Wolkenstein erscheint im Tiroler/Trientner Adel.",
        "originEn": "Wolkenstein appears in Tyrolean/Trentine nobility.",
        "aboutDe": "Burgen und Landrechte trugen Macht. Trient ist regionaler Bezug.",
        "aboutEn": "Castles and land rights carried power. Trent is the regional link.",
        "source": "https://en.wikipedia.org/wiki/Trento",
        "sourceLabel": "https://en.wikipedia.org/wiki/Trento"
      },
      {
        "name": "Firmian",
        "originDe": "Firmian war ein Adelsgeschlecht mit Trient-/Tirol-Bezug.",
        "originEn": "Firmian was a noble house with Trent/Tyrol ties.",
        "aboutDe": "Die Firmian stellten Fürstbischöfe und Amtsträger in Tirol und um Trient; Leopold Ernst von Firmian wurde Erzbischof. Kirchen- und Landmacht trugen Einfluss im Fürstbistum. Trient lag in ihrem kirchlich-politischen Raum.",
        "aboutEn": "The Firmian supplied prince-bishops and officeholders in Tyrol and around Trent; Leopold Ernst von Firmian became an archbishop. Church and landed power built standing in the prince-bishopric. Trent lay in their church-political space.",
        "source": "https://en.wikipedia.org/wiki/Trento",
        "sourceLabel": "https://en.wikipedia.org/wiki/Trento"
      },
      {
        "name": "a Prato",
        "originDe": "a Prato war eine Trient Patrizier-/Adelsfamilie.",
        "originEn": "a Prato was a Trent patrician/noble family.",
        "aboutDe": "Stadt- und Landbesitz banden sie an Trient. Der Name erscheint in der Stadtgeschichte.",
        "aboutEn": "City and landholding tied them to Trent. The name appears in city history.",
        "source": "https://en.wikipedia.org/wiki/Trento",
        "sourceLabel": "https://en.wikipedia.org/wiki/Trento"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "aosta": {
    "leadDe": "Für Aosta liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Aosta the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Challant",
        "originDe": "Die Challant waren Vizegrafen von Aosta und verwalteten die Grafschaft für die Savoyer.",
        "originEn": "The Challant were viscounts of Aosta and governed the county for the Savoy.",
        "aboutDe": "Die Familie Challant erscheint ab dem 11. Jahrhundert in Aosta; Bosone I. wird 1100 als Vizegraf von Aosta genannt, also als Verwalter der Grafschaft für die Savoyer. Bosone II. erhielt von den Savoyern die Herrschaft Challant in der Val d’Ayas und führte erstmals den Namen Challant. Die Familie regierte über Jahrhunderte große Teile des Aostatals und nutzte unter anderem den Torre Bramafam in Aosta.",
        "aboutEn": "The Challant family appears in Aosta from the eleventh century; Bosone I is named viscount of Aosta in 1100, that is, administrator of the county for the House of Savoy. Bosone II received from the Savoy the lordship of Challant in the Val d’Ayas and was the first to use the name Challant. For centuries the family governed much of the Aosta Valley and among other seats used the Torre Bramafam in Aosta.",
        "source": "https://it.wikipedia.org/wiki/Challant_(famiglia)",
        "sourceLabel": "it.wikipedia.org/wiki/Challant_(famiglia)"
      },
      {
        "name": "Passerin d’Entrèves",
        "originDe": "Die Passerin d’Entrèves stellten Bürgermeister von Aosta und Räte im Conseil des Commis.",
        "originEn": "The Passerin d’Entrèves supplied mayors of Aosta and councillors on the Conseil des Commis.",
        "aboutDe": "Die Passerin kamen im Mittelalter aus der Toskana ins Aostatal; der Zweig Passerin d’Entrèves et Courmayeur brachte viele Amtsträger hervor. Angehörige der Linie waren unter anderem Bürgermeister (sindaci) von Aosta und Mitglieder des Conseil des Commis. Von den 215 Adelsfamilien, die Jean-Baptiste de Tillier im Nobiliaire du Duché d’Aoste nennt, ist die Familie die einzige valdostanische Adelsfamilie, die noch im Tal ansässig und im Corpo della nobiltà italiana eingetragen ist.",
        "aboutEn": "The Passerin came from Tuscany to the Aosta Valley in the Middle Ages; the Passerin d’Entrèves et Courmayeur branch produced many office-holders. Members of the line included mayors (sindaci) of Aosta and members of the Conseil des Commis. Of the 215 noble families listed by Jean-Baptiste de Tillier in the Nobiliaire du Duché d’Aoste, they are the only Valdostan noble family still living in the valley and enrolled in the Corpo della nobiltà italiana.",
        "source": "https://it.wikipedia.org/wiki/Passerin",
        "sourceLabel": "it.wikipedia.org/wiki/Passerin"
      },
      {
        "name": "Bich",
        "originDe": "Emmanuel Bich war Arzt und Bürgermeister von Aosta.",
        "originEn": "Emmanuel Bich was a physician and mayor of Aosta.",
        "aboutDe": "Baron Emmanuel Bich (1800–1866), aus Châtillon, war Arzt und Adeliger und starb in Aosta. Er war Bürgermeister von Aosta von 1838 bis 1841 und erneut von 1845 bis 1846. Die Familie Bich, ursprünglich Bicchi aus Siena, hatte sich im 14. Jahrhundert im Aostatal niedergelassen; sein Großvater Pantaléon war Bürgermeister von Châtillon.",
        "aboutEn": "Baron Emmanuel Bich (1800–1866), from Châtillon, was a physician and nobleman who died in Aosta. He served as mayor of Aosta from 1838 to 1841 and again from 1845 to 1846. The Bich family, originally Bicchi from Siena, settled in the Aosta Valley in the 14th century; his grandfather Pantaléon was mayor of Châtillon.",
        "source": "https://it.wikipedia.org/wiki/Emmanuel_Bich",
        "sourceLabel": "it.wikipedia.org/wiki/Emmanuel_Bich"
      },
      {
        "name": "Roncas",
        "originDe": "Pierre-Léonard Roncas, erster Staatssekretär des Herzogs von Savoyen, richtete seinen Wohnsitz in Aosta im Palazzo Roncas ein.",
        "originEn": "Pierre-Léonard Roncas, first secretary of state to the Duke of Savoy, established his Aosta residence in the Palazzo Roncas.",
        "aboutDe": "Die Roncas waren eine Adelsfamilie des Aostatals; Pierre-Léonard de Roncas (1564–1639), Baron von Châtel-Argent, war erster Staatssekretär des Herzogs Karl Emanuel I. von Savoyen. Er ließ in Aosta nahe der Porta della Riva den Palazzo Roncas errichten, in dem er seinen Wohnsitz in Aosta einrichtete, und war der erste Bewohner des Palastes, der etwa ein Jahrhundert lang das Aostaer Haus der Familie blieb. Ein herzogliches Patent von 1599 legte seinen Rang in den öffentlichen Versammlungen und Generalräten in der Stadt Aosta fest, und sein Vater Pierre Roncas, Arzt des Herzogtums Aosta, war 1565 Syndikus der Stadt Aosta.",
        "aboutEn": "The Roncas were a noble family of the Aosta Valley; Pierre-Léonard de Roncas (1564–1639), baron of Châtel-Argent, was first secretary of state to Duke Charles Emmanuel I of Savoy. He had the Palazzo Roncas built in Aosta near the Porta della Riva, where he established his Aosta residence, and he was the first inhabitant of the palace, which remained the family’s Aosta home for about a century. A ducal patent of 1599 fixed his rank in the public assemblies and General Councils in the city of Aosta, and his father Pierre Roncas, physician of the Duchy of Aosta, was syndic of the city of Aosta in 1565.",
        "source": "https://www.regione.vda.it/allegato.aspx?pk=51292",
        "sourceLabel": "Regione autonoma Valle d’Aosta — Archivio Roncas (catalogue of the Roncas family archive)"
      },
      {
        "name": "Vaudan",
        "originDe": "Die Vaudan waren eine Adelsfamilie mit führender Stellung in Aosta; mehrere Familienmitglieder waren Syndici der Stadt.",
        "originEn": "The Vaudan were a noble family with a leading position in Aosta; several family members were syndics of the city.",
        "aboutDe": "Die ursprünglich aus La Salle stammenden Vaudan nahmen in Aosta eine herausragende Stellung ein; mit der Belehnung von Claude Vaudan mit dem „Bicheriarum Civitatis Augustae“, dem auf Befehl Amadeus’ VIII. errichteten Schlachthaus, erhielt die Familie die Wohn- und Wirtschaftsgebäude an den beiden Bastionen des römischen Tores, darunter Wohnhaus, Mühle und Schlachthaus. Die Familie kontrollierte die Metzgereien bis 1784; am 2. Juli 1784 kaufte der Stadtrat von Aosta das Schlachthaus des Lehens Saint-Étienne von Amédée, dem Sohn von Philibert Vaudan, womit die Schlachtung von privater in öffentliche Verwaltung überging. Mitglieder der Familie waren mehrfach Syndici von Aosta, darunter Claude Vaudan 1436, Jean-François Vaudan 1537, Antoine Vaudan 1540 und 1544, Pantaléon Vaudan 1554 und Bonaventure Vaudan 1560–1561.",
        "aboutEn": "The Vaudan, originally from La Salle, held an eminent position in Aosta; when Claude Vaudan was enfeoffed with the “Bicheriarum Civitatis Augustae”, the slaughterhouse built on the orders of Amadeus VIII, the family gained the residential and working buildings around the two bastions of the Roman gate, including a house, a mill and the slaughterhouse. The family controlled the butchers’ shops until 1784; on 2 July 1784 the city council of Aosta bought the slaughterhouse of the Saint-Étienne fief from Amédée, son of Philibert Vaudan, which moved slaughtering from private to public management. Members of the family were syndics of Aosta several times, including Claude Vaudan in 1436, Jean-François Vaudan in 1537, Antoine Vaudan in 1540 and 1544, Pantaléon Vaudan in 1554 and Bonaventure Vaudan in 1560–1561.",
        "source": "https://www.lavalleenotizie.it/dal-giornale/uno-studio-di-raul-dal-tio-ricostruisce-la-genealogia-della-famiglia-vaudan/",
        "sourceLabel": "La Vallée Notizie — genealogia della famiglia Vaudan (2019); fr.wikipedia.org — Liste des syndics d’Aoste"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "ancona": {
    "leadDe": "Für Ancona liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Ancona the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Ferretti",
        "originDe": "Ferretti ist eine Adelsfamilie aus dem Raum Ancona.",
        "originEn": "Ferretti is a noble family from the Ancona area.",
        "aboutDe": "Die Ferretti sind ein Adelsgeschlecht aus dem Ancona-Raum; Papst Pius IX. (Giovanni Maria Mastai-Ferretti) machte den Namen weltbekannt. Land- und Kirchenkarrieren trugen Einfluss. Ancona blieb regionaler Bezug.",
        "aboutEn": "The Ferretti are a noble family from the Ancona area; Pope Pius IX (Giovanni Maria Mastai-Ferretti) made the name world-famous. Land and church careers carried influence. Ancona remained the regional reference.",
        "source": "https://en.wikipedia.org/wiki/Pope_Pius_IX",
        "sourceLabel": "https://en.wikipedia.org/wiki/Pope_Pius_IX"
      },
      {
        "name": "Scalamonti",
        "originDe": "Scalamonti erscheint in der mittelalterlichen Ancona Elitegeschichte.",
        "originEn": "Scalamonti appears in medieval Ancona elite history.",
        "aboutDe": "Die Scalamonti (auch Scalamonti-Acquabona) gehören zum historischen Adel der Marken um Ancona; Genealogien und Adelsverzeichnisse der Seerepublik nennen das Haus. Land- und Stadtämter trugen den Stand. Ancona als Küstenhauptstadt war Bezug.",
        "aboutEn": "The Scalamonti (also Scalamonti-Acquabona) belong to the historic Marche nobility around Ancona; genealogies and noble rolls of the maritime republic name the house. Land and civic offices carried standing. Ancona as coastal capital was the reference.",
        "source": "https://www.iagiforum.info/viewtopic.php?t=15222",
        "sourceLabel": "https://www.iagiforum.info/viewtopic.php?t=15222"
      },
      {
        "name": "Bonarelli",
        "originDe": "Bonarelli war eine Marken-Adelsfamilie mit Ancona-Bezug.",
        "originEn": "Bonarelli was a Marche noble family with Ancona ties.",
        "aboutDe": "Die Bonarelli sind ein normannisches Adelsgeschlecht, ab dem 12. Jahrhundert im Ancona-Patriziat; sie führten Titel als Conti di Castro und Marchesi di Barchi. Palazzo Bonarelli del Casino prägt das Stadtbild. Ancona war vom Mittelalter an ihr politischer Sitz.",
        "aboutEn": "The Bonarelli are a Norman noble house in Ancona’s patriciate from the 12th century; they held titles as Counts of Castro and Marquises of Barchi. Palazzo Bonarelli del Casino marks the cityscape. Ancona was their political seat from the Middle Ages.",
        "source": "https://it.wikipedia.org/wiki/Bonarelli",
        "sourceLabel": "https://it.wikipedia.org/wiki/Bonarelli"
      },
      {
        "name": "Benincasa",
        "originDe": "Anconetaner Kaufmanns- und Patrizierfamilie.",
        "originEn": "Ancona merchant and patrician family.",
        "aboutDe": "Die Benincasa gehörten vom 15. bis 19. Jahrhundert zu Anconas führenden Häusern: Dioniso war Flottenkaufmann und Mitstifter der Loggia dei Mercanti. Nachfahren wirkten als Diplomaten, Kartografen und Stifter der ersten öffentlichen Bibliothek. Palazzo und Stadtpatronage halten den Namen in Ancona sichtbar.",
        "aboutEn": "The Benincasa ranked among Ancona’s leading houses from the 15th to the 19th century: Dioniso was a fleet merchant and co-founder of the Loggia dei Mercanti. Descendants served as diplomats, cartographers and donors of the city’s first public library. The palace and civic patronage keep the name visible in Ancona.",
        "source": "https://www.ilrestodelcarlino.it/ancona/cronaca/mercanti-mecenati-e-amministratori-la-storia-della-famiglia-benincasa-60c66f81",
        "sourceLabel": "https://www.ilrestodelcarlino.it/ancona/cronaca/mercanti-mecenati-e-amministratori-la-storia-della-famiglia-benincasa-60c66f81"
      },
      {
        "name": "Trionfi",
        "originDe": "Anconetaner Patrizier- und Kaufmannsfamilie.",
        "originEn": "Ancona patrician and merchant family.",
        "aboutDe": "Die Trionfi gehören zu den dokumentierten Adels- und Kaufmannshäusern Anconas; Francesco Trionfi erscheint in der Biographik der Marken. Handel und Stadtämter der Seestadt trugen den Stand. Ancona bleibt klarer Sitz.",
        "aboutEn": "The Trionfi rank among Ancona’s documented noble and merchant houses; Francesco Trionfi appears in Marche biography. Trade and civic offices of the port city carried standing. Ancona remains the clear seat.",
        "source": "https://www.treccani.it/enciclopedia/francesco-trionfi_(Dizionario-Biografico)/",
        "sourceLabel": "https://www.treccani.it/enciclopedia/francesco-trionfi_(Dizionario-Biografico)/"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "perugia": {
    "leadDe": "Für Perugia liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Perugia the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Baglioni",
        "originDe": "Die Baglioni herrschten faktisch über Perugia in der Renaissance.",
        "originEn": "The Baglioni effectively ruled Perugia in the Renaissance.",
        "aboutDe": "Als Signori prägten sie Stadtpolitik und Gewaltgeschichte. Paläste zeigen ihren Status. Baglioni ist Perugias klassische Dynastie.",
        "aboutEn": "As signori they shaped city politics and a history of violence. Palaces show their status. Baglioni is Perugia’s classic dynasty.",
        "source": "https://en.wikipedia.org/wiki/Baglioni_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Baglioni_family"
      },
      {
        "name": "Buitoni",
        "originDe": "Buitoni ist eine Peruginer Lebensmittel-Unternehmerfamilie.",
        "originEn": "Buitoni is a Perugia food entrepreneurial family.",
        "aboutDe": "Pastamarken schufen modernes Industrievermögen. Der Name bleibt mit Perugia verbunden. Buitoni steht neben den Adel um Wirtschaftsdynastie.",
        "aboutEn": "Pasta brands created modern industrial wealth. The name remains tied to Perugia. Buitoni adds a business dynasty beside the nobility.",
        "source": "https://en.wikipedia.org/wiki/Buitoni",
        "sourceLabel": "https://en.wikipedia.org/wiki/Buitoni"
      },
      {
        "name": "Oddi",
        "originDe": "Die Oddi waren eine Perugia Adelsfamilie und Rivalen der Baglioni.",
        "originEn": "The Oddi were a Perugia noble family and rivals of the Baglioni.",
        "aboutDe": "Patrizierpolitik trug Macht und Vermögen. Stadtgeschichte nennt den Namen zentral.",
        "aboutEn": "Patrician politics fed power and wealth. City history names them centrally.",
        "source": "https://en.wikipedia.org/wiki/Perugia",
        "sourceLabel": "https://en.wikipedia.org/wiki/Perugia"
      },
      {
        "name": "Montemellino",
        "originDe": "Montemellino erscheint in der Perugia Adelsgeschichte.",
        "originEn": "Montemellino appears in Perugia noble history.",
        "aboutDe": "Land und Stadtämter banden sie an Perugia. Status war adlig-städtisch.",
        "aboutEn": "Land and city offices tied them to Perugia. Status was noble-urban.",
        "source": "https://en.wikipedia.org/wiki/Perugia",
        "sourceLabel": "https://en.wikipedia.org/wiki/Perugia"
      },
      {
        "name": "Crispolti",
        "originDe": "Crispolti war eine Perugia Familie mit öffentlichem Einfluss.",
        "originEn": "Crispolti was a Perugia family with public influence.",
        "aboutDe": "Die Crispolti gehören zu Perugias dokumentierten Adels- und Amtsfamilien. Stadtpatronage trug den Status in der umbrischen Hauptstadt.",
        "aboutEn": "The Crispolti rank among Perugia’s documented noble and officeholding families. Civic patronage sustained their standing in the Umbrian capital.",
        "source": "https://en.wikipedia.org/wiki/Perugia",
        "sourceLabel": "https://en.wikipedia.org/wiki/Perugia"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "laquila": {
    "leadDe": "Für Laquila liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Laquila the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Branconio",
        "originDe": "Branconio war eine Patrizierfamilie aus L’Aquila.",
        "originEn": "Branconio was a patrician family from L’Aquila.",
        "aboutDe": "Kurienkontakte und lokaler Status überschnitten sich. Giovanni Battista Branconio machte den Namen bekannt. Stadtgeschichte belegt die Familie.",
        "aboutEn": "Curial contacts and local status overlapped. Giovanni Battista Branconio made the name known. City history attests the family.",
        "source": "https://en.wikipedia.org/wiki/L%27Aquila",
        "sourceLabel": "https://en.wikipedia.org/wiki/L%27Aquila"
      },
      {
        "name": "Antonelli",
        "originDe": "Antonelli ist ein Abruzzen-Familienname mit L’Aquila-Bezug (u. a. Kirchenkarrieren).",
        "originEn": "Antonelli is an Abruzzo family name with L’Aquila ties (including church careers).",
        "aboutDe": "Kirchenämter bedeuteten Einfluss und Einkommen. Die Stadt war regionales Zentrum.",
        "aboutEn": "Church offices meant influence and income. The city was a regional centre.",
        "source": "https://en.wikipedia.org/wiki/L%27Aquila",
        "sourceLabel": "https://en.wikipedia.org/wiki/L%27Aquila"
      },
      {
        "name": "Rivera",
        "originDe": "Rivera war eine L’Aquila Adels-/Patrizierfamilie.",
        "originEn": "Rivera was an L’Aquila noble/patrician family.",
        "aboutDe": "Stadtpaläste und Landbesitz zeigten Status. L’Aquila ist Bezug. Der Name erscheint in der Elitegeschichte.",
        "aboutEn": "City palaces and landholding showed status. The name appears in elite history.",
        "source": "https://en.wikipedia.org/wiki/L%27Aquila",
        "sourceLabel": "https://en.wikipedia.org/wiki/L%27Aquila"
      },
      {
        "name": "Dragonetti",
        "originDe": "Dragonetti war eine L’Aquila Familie mit öffentlichem Einfluss.",
        "originEn": "Dragonetti was an L’Aquila family with public influence.",
        "aboutDe": "Die Dragonetti sind eine dokumentierte L’Aquila-Adels-/Amtsfamilie. Land- und Stadtämter trugen den Status in der Abruzzen-Hauptstadt.",
        "aboutEn": "The Dragonetti are a documented L’Aquila noble/officeholding family. Land and city offices sustained their standing in the Abruzzo capital.",
        "source": "https://en.wikipedia.org/wiki/L%27Aquila",
        "sourceLabel": "https://en.wikipedia.org/wiki/L%27Aquila"
      },
      {
        "name": "Camponeschi",
        "originDe": "Mittelalterliche Herrscherfamilie von L’Aquila.",
        "originEn": "Medieval ruling family of L’Aquila.",
        "aboutDe": "Die Camponeschi beherrschten L’Aquila vom 14. bis 15. Jahrhundert ähnlich den Medici in Florenz; Lalle I. sicherte 1345 die Vorherrschaft. Sie führten die Grafschaft Montorio und gehörten zu den mächtigsten Häusern des Königreichs Neapel. L’Aquila bleibt ihr klarer Stadtsitz.",
        "aboutEn": "The Camponeschi dominated L’Aquila from the 14th to the 15th century much as the Medici did Florence; Lalle I secured primacy in 1345. They held the county of Montorio and ranked among the Kingdom of Naples’ most powerful houses. L’Aquila remains their clear city seat.",
        "source": "https://it.wikipedia.org/wiki/Camponeschi",
        "sourceLabel": "https://it.wikipedia.org/wiki/Camponeschi"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "campobasso": {
    "leadDe": "Für Campobasso liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Campobasso the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Di Capua",
        "originDe": "Di Capua war ein süditalienisches Adelsgeschlecht mit Molise-Bezug um Campobasso.",
        "originEn": "Di Capua was a southern Italian noble house with Molise ties around Campobasso.",
        "aboutDe": "Die Di Capua sind ein süditalienisches Adelsgeschlecht mit Landbesitz im Molise-Hinterland um Campobasso. Feudale Renten und Titel trugen den Stand. Campobasso als Regionalhauptstadt war urbaner Bezug.",
        "aboutEn": "The Di Capua are a southern Italian noble house with landholdings in the Molise hinterland around Campobasso. Feudal rents and titles carried standing. Campobasso as regional capital was the urban reference.",
        "source": "https://en.wikipedia.org/wiki/Campobasso",
        "sourceLabel": "https://en.wikipedia.org/wiki/Campobasso"
      },
      {
        "name": "Mazzarotta",
        "originDe": "Adelsfamilie Mazzarotta neapolitanischer Herkunft; seit dem 18. Jahrhundert im Palazzo Mazzarotta in der Altstadt von Campobasso ansässig.",
        "originEn": "Noble Mazzarotta family of Neapolitan origin; resident from the 18th century in Palazzo Mazzarotta in the old town of Campobasso.",
        "aboutDe": "Die Mazzarotta waren eine Adelsfamilie neapolitanischer Herkunft, die im 18. Jahrhundert den Palazzo Mazzarotta im historischen Zentrum von Campobasso zu ihrem Wohnsitz machte. Das Gebäude, an dem Via Chiarizia, Via Pennino und die Salita San Bartolomeo zusammentreffen, war im 16. Jahrhundert Sitz einer religiösen Bruderschaft gewesen. Unter den Bourbonen diente der Palast als Sitz der Intendenza; von 1825 bis 1970 beherbergte er das Staatsarchiv, 1916–1931 auch das Museum und die Provinzbibliothek. Heute sitzen dort die Denkmalbehörde für Molise und das Archäologische Nationalmuseum von Campobasso; über dem Museumseingang ist noch das Wappen der Familie Mazzarotta zu sehen.",
        "aboutEn": "The Mazzarotta were a noble family of Neapolitan origin who in the 18th century made Palazzo Mazzarotta, in the historic centre of Campobasso, their residence. The building, where Via Chiarizia, Via Pennino and the Salita San Bartolomeo meet, had been the seat of a religious confraternity in the 16th century. Under the Bourbons the palace served as the seat of the Intendenza; from 1825 to 1970 it housed the State Archive, and from 1916 to 1931 also the museum and the provincial library. It now houses the heritage superintendency for Molise and the National Archaeological Museum of Campobasso; the Mazzarotta family coat of arms is still above the museum entrance.",
        "source": "https://sabapmolise.cultura.gov.it/luoghi/sedi/palazzo-mazzarotta/",
        "sourceLabel": "Soprintendenza Archeologia, Belle Arti e Paesaggio per il Molise — Palazzo Mazzarotta"
      },
      {
        "name": "Santoro",
        "originDe": "Santoro ist ein verbreiteter molisanischer Familienname mit Campobasso-Elitebezügen.",
        "originEn": "Santoro is a common Molisan family name with Campobasso elite ties.",
        "aboutDe": "Santoro erscheint unter den dokumentierten Elitefamilien Campobassos in Amts- und Stadtgeschichte. Bürgerliches Vermögen und Ämter trugen Status in der Molise-Hauptstadt.",
        "aboutEn": "Santoro appears among Campobasso’s documented elite families in office and city history. Burgher wealth and offices carried status in the Molise capital.",
        "source": "https://en.wikipedia.org/wiki/Campobasso",
        "sourceLabel": "https://en.wikipedia.org/wiki/Campobasso"
      },
      {
        "name": "Magliano",
        "originDe": "Magliano erscheint in der Molise-/Campobasso Regionalgeschichte.",
        "originEn": "Magliano appears in Molise/Campobasso regional history.",
        "aboutDe": "Adel und Bürgertum des Binnenlandes orientierten sich an Campobasso. Status lief über Land.",
        "aboutEn": "Inland nobility and burghers oriented to Campobasso. Status ran through land.",
        "source": "https://en.wikipedia.org/wiki/Campobasso",
        "sourceLabel": "https://en.wikipedia.org/wiki/Campobasso"
      },
      {
        "name": "Pietracupa",
        "originDe": "Pietracupa-Linien gehören zum dokumentierten Namensgut um Campobasso.",
        "originEn": "Pietracupa lines belong to documented name stock around Campobasso.",
        "aboutDe": "Lokale Elitegeschichte nennt den Namen. Campobasso ist Hauptstadtbezug. Vermögen war land- und amtsgestützt.",
        "aboutEn": "Local elite history names them. Campobasso is the capital link. Wealth was land- and office-based.",
        "source": "https://en.wikipedia.org/wiki/Campobasso",
        "sourceLabel": "https://en.wikipedia.org/wiki/Campobasso"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "potenza": {
    "leadDe": "Für Potenza liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Potenza the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Guevara",
        "originDe": "Die Guevara, Grafen von Potenza vom 15. bis zum Beginn des 17. Jahrhunderts.",
        "originEn": "The Guevara, counts of Potenza from the 15th to the early 17th century.",
        "aboutDe": "Innico de Guevara wurde 1435 zum Grafen von Potenza ernannt; die Familie herrschte 160 Jahre lang ununterbrochen über die Stadt, stellte sechs Grafen von Potenza und machte sie zu ihrem eigenen Sitz. Die Guevara ließen zahlreiche städtische Bauten errichten, darunter den Grafenpalast, den heutigen Palazzo Loffredo, und 1453 auf Wunsch von Innigos Frau eine neue Wasserleitung. Ihnen folgte Innigos Sohn Antonio, der kurzzeitig auch Vizekönig des Königreichs Neapel war, und danach dessen Sohn Giovanni, der auf aragonesischer Seite gegen Karl VIII. und Ludwig XII. kämpfte.",
        "aboutEn": "Innico de Guevara was named count of Potenza in 1435; the family ruled the city continuously for 160 years, produced six counts of Potenza and made the city their own seat. The Guevara had numerous urban buildings erected, including the comital palace, now the Palazzo Loffredo, and in 1453 a new aqueduct commissioned by Innico’s wife. Innico was succeeded by his son Antonio, briefly also viceroy of the Kingdom of Naples, and then by Antonio’s son Giovanni, who fought on the Aragonese side against Charles VIII and Louis XII.",
        "source": "https://it.wikipedia.org/wiki/Storia_di_Potenza",
        "sourceLabel": "it.wikipedia.org"
      },
      {
        "name": "Loffredo",
        "originDe": "Die Loffredo, Grafen von Potenza von 1604 bis zur Abschaffung des Feudalwesens.",
        "originEn": "The Loffredo, counts of Potenza from 1604 until feudalism was abolished.",
        "aboutDe": "1604 verheiratete Alfonso de Guevara, der sechste Graf von Potenza, seine Tochter Beatrice mit Enrico Loffredo, Marchese von Sant’Agata und Trevico; als Mitgift ging die Stadt an die Loffredo, die sie 202 Jahre lang bis zur endgültigen Abschaffung des Feudalwesens besaßen. 1612 schenkten Gräfin Beatrice und ihr Sohn Carlo Loffredo die alte Stadtburg den Kapuzinern zur Krankenpflege, woraus der erste Kern des späteren Krankenhauses San Carlo entstand. Vor allem unter Graf Francesco widersetzten sich die Loffredo hartnäckig der Verlegung des königlichen Provinzgerichts der Basilicata nach Potenza, weil dessen Anwesenheit ihre Macht über die Stadt eingeschränkt hätte.",
        "aboutEn": "In 1604 Alfonso de Guevara, the sixth count of Potenza, married his daughter Beatrice to Enrico Loffredo, marquess of Sant’Agata and Trevico; as her dowry the city passed to the Loffredo, who held it for 202 years until feudalism was finally abolished. In 1612 Countess Beatrice and her son Carlo Loffredo gave the old town castle to the Capuchin friars for the care of the sick, forming the first nucleus of the later San Carlo hospital. Especially under Count Francesco, the Loffredo firmly opposed moving the royal provincial court of Basilicata to Potenza, because its presence would have limited their power over the city.",
        "source": "https://it.wikipedia.org/wiki/Storia_di_Potenza",
        "sourceLabel": "it.wikipedia.org"
      },
      {
        "name": "Addone",
        "originDe": "Basileo Giovanni Pasquale Addone war Anwalt und 1806, 1808 und 1819 Bürgermeister von Potenza.",
        "originEn": "Basileo Giovanni Pasquale Addone was a lawyer and mayor of Potenza in 1806, 1808 and 1819.",
        "aboutDe": "Basileo Giovanni Pasquale Addone (1772–1845) wurde in Potenza geboren und starb dort; wie sein Vater Gaetano promovierte er in Neapel zum Doktor beider Rechte. Im Februar 1799 gehörte er der republikanischen Munizipalität von Potenza an; nach deren Sturz beteiligte er sich an einem Aufstand und übernahm das Kommando der Bürgergarde, woraufhin die sanfedistischen Truppen das Vermögen der Familie Addone beschlagnahmten und zerstörten. Unter den napoleonischen Regierungen erhielt er Landkonzessionen im Tavoliere delle Puglie und war 1806, 1808 und 1819 Bürgermeister von Potenza; 1809 ernannte ihn Gioacchino Murat zum Ritter mit erblichem Titel.",
        "aboutEn": "Basileo Giovanni Pasquale Addone (1772–1845) was born and died in Potenza; like his father Gaetano, he took a doctorate in both laws at Naples. In February 1799 he was a member of the republican municipality of Potenza; after it was dissolved he took part in an uprising and took command of the civic guard, after which the Sanfedist forces confiscated and destroyed the Addone family’s property. Under the Napoleonic governments he received land grants in the Tavoliere delle Puglie and was mayor of Potenza in 1806, 1808 and 1819; in 1809 Gioacchino Murat made him a knight with a hereditary title.",
        "source": "https://it.wikipedia.org/wiki/Basileo_Giovanni_Pasquale_Addone",
        "sourceLabel": "it.wikipedia.org/wiki/Basileo_Giovanni_Pasquale_Addone"
      },
      {
        "name": "Biscotti",
        "originDe": "Die Biscotti waren eine Honoratiorenfamilie von Potenza; Domenico Biscotti war 1870–1875 Bürgermeister der Stadt.",
        "originEn": "The Biscotti were a gentry family of Potenza; Domenico Biscotti was mayor of the city from 1870 to 1875.",
        "aboutDe": "Die Biscotti waren eine Honoratiorenfamilie von Potenza, die im 17. Jahrhundert zur landbesitzenden Bürgerschaft gehörte; der Palazzo Biscotti an der Via Pretoria war jahrhundertelang ihr Wohnsitz und trug einst das Familienwappen über dem Portal. Domenico Biscotti führte von Juli 1870 bis Dezember 1872 als amtierender Bürgermeister die Stadtverwaltung von Potenza und war von Dezember 1872 bis Mai 1875 Bürgermeister.",
        "aboutEn": "The Biscotti were a gentry family of Potenza belonging to the landowning bourgeoisie of the 17th century; Palazzo Biscotti on Via Pretoria was their residence for centuries and once bore the family coat of arms above its portal. Domenico Biscotti ran the city administration of Potenza as acting mayor from July 1870 to December 1872 and was mayor from December 1872 to May 1875.",
        "source": "https://www.potenzacultura.it/cittanarrante/luoghi/30-palazzo-biscotti-it.html",
        "sourceLabel": "Comune di Potenza, Città Narrante — Palazzo Biscotti; it.wikipedia.org/wiki/Sindaci_di_Potenza"
      },
      {
        "name": "Viggiani",
        "originDe": "Emanuele Viggiani war Grundbesitzer, Bürgermeister von Potenza und Senator des Königreichs Italien.",
        "originEn": "Emanuele Viggiani was a landowner, mayor of Potenza and senator of the Kingdom of Italy.",
        "aboutDe": "Emanuele Viggiani (1808–1869) wurde in Potenza geboren und starb dort; er war Grundbesitzer (possidente) und Politiker. Er war 1833 und erneut 1848 Bürgermeister von Potenza. Vom 4. Dezember 1865 bis zu seinem Tod 1869 gehörte er als Senator dem Königreich Italien an.",
        "aboutEn": "Emanuele Viggiani (1808–1869) was born and died in Potenza; he was a landowner (possidente) and politician. He was mayor of Potenza in 1833 and again in 1848. From 4 December 1865 until his death in 1869 he was a senator of the Kingdom of Italy.",
        "source": "https://it.wikipedia.org/wiki/Emanuele_Viggiani",
        "sourceLabel": "it.wikipedia.org/wiki/Emanuele_Viggiani; it.wikipedia.org/wiki/Sindaci_di_Potenza"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  },
  "catanzaro": {
    "leadDe": "Für Catanzaro liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
    "leadEn": "For Catanzaro the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
    "popular": {
      "scope": "national",
      "year": 2024,
      "srcName": "Cognomix – I 100 cognomi più diffusi in Italia",
      "srcUrl": "https://www.cognomix.it/cognomi-piu-diffusi-in-italia.php",
      "countUnit": " Familien",
      "chartAria": "Italian surnames by family count",
      "scopeLabelDe": "Landesweite Familienzählung der häufigsten Cognomi (Cognomix). Kein amtlicher Stadtzensus.",
      "scopeLabelEn": "Nationwide family counts of the most common cognomi (Cognomix). Not an official city census.",
      "noteDe": "Cognomix aggregiert Verbreitungszahlen der Familien; regionale Listen existieren auf der gleichen Site, sind hier aber nicht als Stadtrangliste ausgegeben.",
      "noteEn": "Cognomix aggregates family prevalence; regional lists exist on the same site but are not presented here as a city ranking.",
      "names": [
        {
          "rank": 1,
          "name": "Rossi",
          "count": 77913,
          "originDe": "Rossi kommt von rosso „rot“ und bezog sich oft auf Haar- oder Gesichtsfarbe.",
          "originEn": "Rossi comes from rosso “red” and often referred to hair or complexion.",
          "noteDe": "Farbbeinamen wurden in Italien früh zu erblichen Cognomi. Rossi ist der häufigste Nachname in Cognomix-Familienzählungen. Die Bildung ist durchsichtig und landesweit gestreut.",
          "noteEn": "Colour bynames became hereditary cognomi early in Italy. Rossi is the most frequent surname in Cognomix family counts. The formation is transparent and spread nationwide."
        },
        {
          "rank": 2,
          "name": "Russo",
          "count": 50312,
          "originDe": "Russo bedeutet „der Rote“ oder regional „der Russe“; meist Farb-/Beiname parallel zu Rossi, besonders im Süden.",
          "originEn": "Russo means “the red one” or regionally “the Russian”; usually a colour/byname parallel to Rossi, especially in the south.",
          "noteDe": "In Süditalien ist Russo besonders dicht. Die genaue Nuance (Farbe vs. Ethnonym) kann lokal differieren. Cognomix führt Russo auf den vorderen Plätzen.",
          "noteEn": "In southern Italy Russo is especially dense. The exact nuance (colour vs ethnonym) can differ locally. Cognomix places Russo near the top."
        },
        {
          "rank": 3,
          "name": "Ferrari",
          "count": 44693,
          "originDe": "Ferrari ist ein Berufsname zum lateinischen ferrarius „Schmied“ (ferro = Eisen).",
          "originEn": "Ferrari is an occupational name from Latin ferrarius “smith” (ferro = iron).",
          "noteDe": "Schmiedehandwerk erzeugte den Namen in vielen Gemeinden Nord- und Mittelitaliens. Ferrari zählt zu den häufigsten Cognomi laut Cognomix. Die Berufswurzel bleibt klar erkennbar.",
          "noteEn": "Smithing produced the name in many northern and central Italian communities. Ferrari ranks among the most frequent cognomi per Cognomix. The occupational root remains clear."
        },
        {
          "rank": 4,
          "name": "Esposito",
          "count": 35635,
          "originDe": "Esposito leitet sich von lateinisch expositus „ausgesetzt“ ab und wurde historisch oft Findelkindern gegeben.",
          "originEn": "Esposito derives from Latin expositus “exposed” and was historically often given to foundlings.",
          "noteDe": "In Neapel und Süditalien ist der Name besonders häufig. Die soziale Praxis der Namensvergabe erklärt die Dichte besser als ein Handwerk. Cognomix listet Esposito unter den Top-Cognomi.",
          "noteEn": "In Naples and southern Italy the name is especially common. The social practice of naming explains the density better than a craft. Cognomix lists Esposito among top cognomi."
        },
        {
          "rank": 5,
          "name": "Bianchi",
          "count": 31620,
          "originDe": "Bianchi kommt von bianco „weiß“ (Haar, Kleidung oder Hautton als Beiname).",
          "originEn": "Bianchi comes from bianco “white” (hair, clothing or complexion as a byname).",
          "noteDe": "Wie Rossi ist Bianchi ein flächendeckender Farbname. Er erscheint in Cognomix-Rankings weit vorn. Die Pluralform -i ist typisch italienisch.",
          "noteEn": "Like Rossi, Bianchi is a nationwide colour surname. It appears high in Cognomix rankings. The plural -i ending is typically Italian."
        },
        {
          "rank": 6,
          "name": "Romano",
          "count": 29508,
          "originDe": "Romano bedeutet „der Römer“ bzw. jemand aus Rom oder mit Rom-Bezug.",
          "originEn": "Romano means “the Roman” or someone from Rome / with a Rome link.",
          "noteDe": "Herkunfts- und Ethnonym-Beinamen wurden erblich. Romano ist in Süd- und Mittelitalien häufig. Cognomix führt ihn unter den zehn häufigsten Familiennamen.",
          "noteEn": "Origin and ethnonym bynames became hereditary. Romano is common in southern and central Italy. Cognomix places it among the ten most frequent surnames."
        },
        {
          "rank": 7,
          "name": "Colombo",
          "count": 28825,
          "originDe": "Colombo bedeutet „Taube“ und kann Beiname, Symbolname oder Beruf-/Hauszeichenbezug sein.",
          "originEn": "Colombo means “dove” and may be a byname, symbolic name or house-sign/occupation link.",
          "noteDe": "Der Name ist in Norditalien besonders präsent. Die genaue Einzelmotivation je Familie kann differieren. In der Cognomix-Top-10 erscheint Colombo regelmäßig.",
          "noteEn": "The name is especially present in northern Italy. Exact motivation can differ by family. Colombo regularly appears in the Cognomix top 10."
        },
        {
          "rank": 8,
          "name": "Bruno",
          "count": 27272,
          "originDe": "Bruno bezieht sich auf die Farbe braun (Haar/Teint) oder den Vornamen Bruno.",
          "originEn": "Bruno refers to the colour brown (hair/complexion) or the given name Bruno.",
          "noteDe": "Farb- und Rufnamenquellen überlagern sich in der Onomastik. Bruno ist landesweit geläufig und in Cognomix-Daten häufig. Die kurze Form begünstigte die Verbreitung.",
          "noteEn": "Colour and given-name sources overlap in onomastics. Bruno is nationwide familiar and frequent in Cognomix data. The short form aided spread."
        },
        {
          "rank": 9,
          "name": "Ricci",
          "count": 24984,
          "originDe": "Ricci kommt von riccio „lockig“ und beschrieb lockiges Haar.",
          "originEn": "Ricci comes from riccio “curly” and described curly hair.",
          "noteDe": "Körperliche Beinamen wurden zu festen Cognomi. Ricci gehört zu Italiens häufigen Namen laut Cognomix. Die Bedeutung ist sprachlich klar.",
          "noteEn": "Physical bynames became fixed cognomi. Ricci ranks among Italy’s frequent names per Cognomix. The meaning is linguistically clear."
        },
        {
          "rank": 10,
          "name": "Marino",
          "count": 23726,
          "originDe": "Marino bezieht sich auf das Meer (mare) bzw. den Heiligennamen Marinus — „dem Meer zugehörig“ oder „des heiligen Marinus“.",
          "originEn": "Marino relates to the sea (mare) or the saint’s name Marinus — “of the sea” or “of Saint Marinus”.",
          "noteDe": "Küstenregionen und Heiligenkult stützen beide Deutungen. Marino ist in Cognomix-Rankings unter den Top-10. Die maritime Lesart ist die populärste Erklärung.",
          "noteEn": "Coastal regions and saint cults support both readings. Marino sits in Cognomix top-10 rankings. The maritime reading is the most popular explanation."
        }
      ]
    },
    "powerful": [
      {
        "name": "Cicala",
        "originDe": "Cicala war ein kalabrisches Adelsgeschlecht mit Catanzaro-Bezug.",
        "originEn": "Cicala was a Calabrian noble house with Catanzaro ties.",
        "aboutDe": "Die Cicala waren ein kalabrisches Adelsgeschlecht mit Catanzaro-Bezug; Burgen und Ämter trugen Status. Catanzaro als Provinzhauptstadt lag in ihrem Wirkungsraum.",
        "aboutEn": "The Cicala were a Calabrian noble house with Catanzaro ties; castles and offices carried status. Catanzaro as provincial capital lay in their sphere of activity.",
        "source": "https://en.wikipedia.org/wiki/Catanzaro",
        "sourceLabel": "https://en.wikipedia.org/wiki/Catanzaro"
      },
      {
        "name": "Carafa",
        "originDe": "Carafa ist ein großes süditalienisches Adelsgeschlecht mit kalabrischer Präsenz um Catanzaro.",
        "originEn": "Carafa is a major southern Italian noble house with Calabrian presence around Catanzaro.",
        "aboutDe": "Neapolitanischer Hochadel vernetzte die Provinzen. Catanzaro war Regionalzentrum. Der Name ist weit dokumentiert.",
        "aboutEn": "Neapolitan high nobility networked the provinces. Catanzaro was a regional centre. The name is widely documented.",
        "source": "https://en.wikipedia.org/wiki/Carafa_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Carafa_family"
      },
      {
        "name": "Marincola",
        "originDe": "Marincola war eine kalabrische Adelsfamilie mit Catanzaro-Raum-Bezug.",
        "originEn": "Marincola was a Calabrian noble family with Catanzaro-area ties.",
        "aboutDe": "Adelsstatus trug sich aus Landrechten. Die Provinzhauptstadt war politischer Horizont.",
        "aboutEn": "Noble status drew on land rights. The provincial capital was the political horizon.",
        "source": "https://en.wikipedia.org/wiki/Catanzaro",
        "sourceLabel": "https://en.wikipedia.org/wiki/Catanzaro"
      },
      {
        "name": "Sanseverino",
        "originDe": "Sanseverino ist ein großes süditalienisches Adelsgeschlecht mit kalabrischem Fußabdruck.",
        "originEn": "Sanseverino is a major southern Italian noble house with a Calabrian footprint.",
        "aboutDe": "Fürstentitel und Landmacht prägten den Süden. Catanzaro liegt in diesem historischen Feld. Der Name ist klassisch dokumentiert.",
        "aboutEn": "Princely titles and landed power shaped the south. Catanzaro lies in that historical field. The name is classically documented.",
        "source": "https://en.wikipedia.org/wiki/Sanseverino",
        "sourceLabel": "https://en.wikipedia.org/wiki/Sanseverino"
      },
      {
        "name": "Giovino",
        "originDe": "Adelsfamilie von Catanzaro.",
        "originEn": "Noble family of Catanzaro.",
        "aboutDe": "Die Giovino (auch Angiovino) stammen aus Simeri bei Catanzaro und wurden ab dem 16. Jahrhundert in den Adelsrat der Stadt aufgenommen; Geraldino war 1577 Sindaco dei Nobili. Sie erwarben die Baronie Mastro Ruggero und halten den Titel „nobile di Catanzaro“. Catanzaro ist klarer Bezug des Hauses.",
        "aboutEn": "The Giovino (also Angiovino) come from Simeri near Catanzaro and entered the city’s noble seat from the 16th century; Geraldino was Sindaco dei Nobili in 1577. They acquired the barony of Mastro Ruggero and hold the title “nobile di Catanzaro”. Catanzaro is clearly the house’s reference.",
        "source": "https://www.nobili-napoletani.it/Giovino.htm",
        "sourceLabel": "https://www.nobili-napoletani.it/Giovino.htm"
      }
    ],
    "vocab": [
      {
        "de": "der Familienname",
        "en": "family name / surname"
      },
      {
        "de": "die Herkunft",
        "en": "origin / etymology"
      },
      {
        "de": "die Häufigkeit",
        "en": "frequency"
      },
      {
        "de": "die Dynastie",
        "en": "dynasty"
      }
    ]
  }
};
})();
