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
        "aboutDe": "Stahlwerke im Umland speisten Familienvermögen. Industriepatriarchate prägten das 20. Jahrhundert. Sie gehören zur lombardischen Schwerindustrie-Elite.",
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
        "aboutDe": "Gaetano Filangieri prägte Rechts- und Reformdenken. Adelsstatus und Ämter banden die Familie an Neapel. Der Name ist intellektuell und politisch belegt.",
        "aboutEn": "Gaetano Filangieri shaped legal and reform thought. Noble status and offices tied the family to Naples. The name is attested intellectually and politically.",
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
        "aboutDe": "Markenexport machte aus einem Lokalunternehmen einen Weltplayer. Familienführung blieb über Generationen. Lavazza ergänzt Fiat um Konsumgüterkapital.",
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
        "aboutDe": "Palazzo Strozzi zeigt ihr Kapital in Stein. Handels- und Bankgeschäfte speisten den Status. Sie repräsentieren das nicht-medicäische Patriziat.",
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
        "aboutDe": "Seehandel und Staatsämter speisten Familienmacht. Palazzi Loredan prägen das Stadtbild. Sie zeigen die Breite der venezianischen Oligarchie.",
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
    ],
    "powerfulNoteDe": "Nur 2 besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.",
    "powerfulNoteEn": "Only 2 especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels."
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
        "aboutDe": "Bank- und Seehandel speisten ihren Reichtum. Familienmitglieder führten Heere und Diplomatie. Der Name gehört zur dokumentierten Elite Genuas.",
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
    ],
    "powerfulNoteDe": "Nur 2 besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.",
    "powerfulNoteEn": "Only 2 especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels."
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
        "name": "Tanzarella / Pedone-local",
        "originDe": "Historische Adels- und Kaufmannsfamilien wie die Tanzi prägten Bari; dokumentiert ist u. a. die Familie Tanzarella in der Lokalgeschichte.",
        "originEn": "Historic noble and merchant families such as Tanzi shaped Bari; the Tanzarella family is among those documented in local history.",
        "aboutDe": "Hafenhandel speiste bürgerliches Vermögen. Namentliche Linien sind in Stadtchroniken belegt. Weitere Plätze bleiben leer statt Gruppenlabels.",
        "aboutEn": "Port trade fed burgher wealth. Named lines are attested in city chronicles. Remaining slots stay empty rather than group labels.",
        "source": "https://en.wikipedia.org/wiki/Bari",
        "sourceLabel": "https://en.wikipedia.org/wiki/Bari"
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
    ],
    "powerfulNoteDe": "Nur 1 besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.",
    "powerfulNoteEn": "Only 1 especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels."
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
        "aboutDe": "Titel und Güter banden die Familie an die Inselhauptstadt. Adelsnetzwerke prägten Cagliaris Oberschicht. Der Name ist in der Regionalgeschichte belegt.",
        "aboutEn": "Titles and estates tied the family to the island capital. Noble networks shaped Cagliari’s upper tier. The name is attested in regional history."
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
    ],
    "powerfulNoteDe": "Nur 1 besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.",
    "powerfulNoteEn": "Only 1 especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels."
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
        "originDe": "Morpurgo war eine triestinische Kaufmanns-/Versicherungsfamilie.",
        "originEn": "Morpurgo was a Triestine merchant/insurance family.",
        "aboutDe": "Assicurazioni Generali und Handel speisten jüdisch-triestinisches Kapital. Familienmäzenatentum prägte die Stadt. Morpurgo ist namentlich klar belegt.",
        "aboutEn": "Assicurazioni Generali and trade fed Jewish-Triestine capital. Family patronage shaped the city. Morpurgo is clearly named and documented.",
        "source": "https://en.wikipedia.org/wiki/Morpurgo",
        "sourceLabel": "https://en.wikipedia.org/wiki/Morpurgo"
      },
      {
        "name": "Revoltella",
        "originDe": "Revoltella war ein triestinischer Unternehmer und Mäzen.",
        "originEn": "Revoltella was a Triestine entrepreneur and patron.",
        "aboutDe": "Sein Vermögen stiftete Museen und Infrastruktur. Triest als Habsburg-Hafen war sein Feld. Der Name bleibt im Museum Revoltella sichtbar.",
        "aboutEn": "His wealth endowed museums and infrastructure. Trieste as Habsburg port was his field. The name remains visible in the Revoltella Museum.",
        "source": "https://en.wikipedia.org/wiki/Pasquale_Revoltella",
        "sourceLabel": "https://en.wikipedia.org/wiki/Pasquale_Revoltella"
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
    ],
    "powerfulNoteDe": "Nur 2 besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.",
    "powerfulNoteEn": "Only 2 especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels."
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
    ],
    "powerfulNoteDe": "Nur 1 besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.",
    "powerfulNoteEn": "Only 1 especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels."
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
        "name": "Savoyen (Aosta)",
        "originDe": "Das Haus Savoyen herrschte über das Aostatal; Aosta war regionales Zentrum.",
        "originEn": "The House of Savoy ruled the Aosta Valley; Aosta was a regional centre.",
        "aboutDe": "Dynastische Verwaltung band die Stadt an Turin/Savoyen. Titel und Güter sicherten Einfluss. Savoyen ist der klarste Dynastiename der Region.",
        "aboutEn": "Dynastic administration tied the city to Turin/Savoy. Titles and estates secured influence. Savoy is the clearest dynasty name of the region.",
        "source": "https://en.wikipedia.org/wiki/House_of_Savoy",
        "sourceLabel": "https://en.wikipedia.org/wiki/House_of_Savoy"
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
    ],
    "powerfulNoteDe": "Nur 1 besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.",
    "powerfulNoteEn": "Only 1 especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels."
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
        "originDe": "Ferretti ist eine Adelsfamilie aus dem Raum Ancona; Papst Pius IX. stammte aus verwandtem markesischen Umfeld.",
        "originEn": "Ferretti is a noble family from the Ancona area; Pius IX came from a related Marche milieu.",
        "aboutDe": "Adels- und Kirchnetze banden die Marken an Ancona. Namentliche Linien sind in der Regionalgeschichte belegt. Weitere Plätze bleiben leer statt Gruppenlabels.",
        "aboutEn": "Noble and church nets tied the Marche to Ancona. Named lines are attested in regional history. Remaining slots stay empty rather than group labels."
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
    ],
    "powerfulNoteDe": "Nur 1 besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.",
    "powerfulNoteEn": "Only 1 especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels."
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
        "aboutDe": "Pastamarken schufen modernes Industrievermögen. Der Name bleibt mit Perugia verbunden. Buitoni ergänzt den Adel um Wirtschaftsdynastie.",
        "aboutEn": "Pasta brands created modern industrial wealth. The name remains tied to Perugia. Buitoni adds a business dynasty beside the nobility.",
        "source": "https://en.wikipedia.org/wiki/Buitoni",
        "sourceLabel": "https://en.wikipedia.org/wiki/Buitoni"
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
    ],
    "powerfulNoteDe": "Nur 2 besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.",
    "powerfulNoteEn": "Only 2 especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels."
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
        "originDe": "Branconio war eine Patrizier- und Humanistenfamilie aus L’Aquila, bekannt durch Giovanni Battista Branconio dell’Aquila.",
        "originEn": "Branconio was a patrician and humanist family from L’Aquila, known through Giovanni Battista Branconio dell’Aquila.",
        "aboutDe": "Römische Kurienkontakte und lokaler Status überlappten. Der Name ist in Stadt- und Kunstgeschichte belegt. Weitere Plätze bleiben leer statt Gruppenlabels.",
        "aboutEn": "Roman curial contacts and local status overlapped. The name is attested in city and art history. Remaining slots stay empty rather than group labels."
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
    ],
    "powerfulNoteDe": "Nur 1 besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.",
    "powerfulNoteEn": "Only 1 especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels."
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
        "name": "Di Capua / Molise",
        "originDe": "Historische Feudalfamilien wie die Di Capua prägten Molise; Campobasso ist die Regionalhauptstadt.",
        "originEn": "Historic feudal families such as Di Capua shaped Molise; Campobasso is the regional capital.",
        "aboutDe": "Landmacht im Hinterland speiste den Adel. Die Hauptstadt rahmt regionale Dynastien. Namentliche Belege sind begrenzt — keine Gruppenlabels als Füllung.",
        "aboutEn": "Landed power in the hinterland fed the nobility. The capital frames regional dynasties. Named evidence is limited — no group labels as padding.",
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
    ],
    "powerfulNoteDe": "Nur 1 besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.",
    "powerfulNoteEn": "Only 1 especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels."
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
        "name": "Gesualdo",
        "originDe": "Gesualdo war ein süditalienisches Adelsgeschlecht mit Basilicata-Bezug; Potenza ist die Regionalhauptstadt.",
        "originEn": "Gesualdo was a southern Italian noble house with Basilicata ties; Potenza is the regional capital.",
        "aboutDe": "Carlo Gesualdo machte den Namen kulturell berühmt. Landgüter banden die Familie an den Süden. Der Regionalbezug zur Hauptstadt Potenza ist indirekt über die Provinz.",
        "aboutEn": "Carlo Gesualdo made the name culturally famous. Estates tied the family to the south. The regional link to capital Potenza is indirect via the province.",
        "source": "https://en.wikipedia.org/wiki/Carlo_Gesualdo",
        "sourceLabel": "https://en.wikipedia.org/wiki/Carlo_Gesualdo"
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
    ],
    "powerfulNoteDe": "Nur 1 besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.",
    "powerfulNoteEn": "Only 1 especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels."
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
        "name": "Cicala / Carafa-Calabria",
        "originDe": "Carafa-Linien wirkten auch in Kalabrien; Catanzaro ist Regionalhauptstadt.",
        "originEn": "Carafa lines also acted in Calabria; Catanzaro is the regional capital.",
        "aboutDe": "Süditalienischer Adel vernetzte Neapel und Kalabrien. Namentliche Dynastien sind belegt, lokale Fülle aber begrenzt. Weitere Plätze bleiben leer statt Gruppenlabels.",
        "aboutEn": "Southern Italian nobility networked Naples and Calabria. Named dynasties are attested, but local density is limited. Remaining slots stay empty rather than group labels.",
        "source": "https://en.wikipedia.org/wiki/Carafa_family",
        "sourceLabel": "https://en.wikipedia.org/wiki/Carafa_family"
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
    ],
    "powerfulNoteDe": "Nur 1 besonders gut belegte, namentlich genannte Familien sind hier hinterlegt; die übrigen Plätze bleiben leer, statt sie mit Gruppenbegriffen zu füllen.",
    "powerfulNoteEn": "Only 1 especially well-documented, named families are stored here; remaining slots stay empty rather than padding with group labels."
  }
};
})();
