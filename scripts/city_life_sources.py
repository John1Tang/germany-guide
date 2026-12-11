# -*- coding: utf-8 -*-
"""Sourced figures and bilingual copy for the five city life sections.
All numeric figures carry source name, year, URL, and scope (city/state/national).
"""
from __future__ import annotations

# Landtag / Bürgerschaft / Abgeordnetenhaus — latest results (vote share %).
# Source: Wikipedia "Liste der letzten Landtagswahlergebnisse in Deutschland"
# (Stand 19 Oct 2026), citing official state results.
# https://de.wikipedia.org/wiki/Liste_der_letzten_Landtagswahlergebnisse_in_Deutschland
ELECTIONS = {
  "DE-BW": {"labelDe": "Landtagswahl Baden-Württemberg 2026", "labelEn": "Baden-Württemberg state election 2026",
            "year": 2026, "results": [("Grüne", "Greens", 30.2), ("CDU", "CDU", 29.7), ("AfD", "AfD", 18.8), ("SPD", "SPD", 5.5), ("FDP", "FDP", 4.4), ("Linke", "Left", 4.4)]},
  "DE-BY": {"labelDe": "Landtagswahl Bayern 2023", "labelEn": "Bavaria state election 2023",
            "year": 2023, "results": [("CSU", "CSU", 37.0), ("FW", "Free Voters", 15.8), ("AfD", "AfD", 14.6), ("Grüne", "Greens", 14.4), ("SPD", "SPD", 8.4), ("FDP", "FDP", 3.0)]},
  "DE-BE": {"labelDe": "Abgeordnetenhauswahl Berlin 2026", "labelEn": "Berlin House of Representatives election 2026",
            "year": 2026, "results": [("Linke", "Left", 25.7), ("CDU", "CDU", 18.8), ("AfD", "AfD", 16.3), ("Grüne", "Greens", 14.3), ("SPD", "SPD", 12.1), ("BSW", "BSW", 4.7)]},
  "DE-BB": {"labelDe": "Landtagswahl Brandenburg 2024", "labelEn": "Brandenburg state election 2024",
            "year": 2024, "results": [("SPD", "SPD", 30.9), ("AfD", "AfD", 29.2), ("BSW", "BSW", 13.5), ("CDU", "CDU", 12.1), ("Grüne", "Greens", 4.1), ("Linke", "Left", 3.0)]},
  "DE-HB": {"labelDe": "Bürgerschaftswahl Bremen 2023", "labelEn": "Bremen state election 2023",
            "year": 2023, "results": [("SPD", "SPD", 29.8), ("CDU", "CDU", 26.2), ("Grüne", "Greens", 11.9), ("Linke", "Left", 10.9), ("BIW", "BIW", 9.4), ("FDP", "FDP", 5.1)]},
  "DE-HH": {"labelDe": "Bürgerschaftswahl Hamburg 2025", "labelEn": "Hamburg state election 2025",
            "year": 2025, "results": [("SPD", "SPD", 33.5), ("CDU", "CDU", 19.8), ("Grüne", "Greens", 18.5), ("Linke", "Left", 11.2), ("AfD", "AfD", 7.5), ("Volt", "Volt", 3.2)]},
  "DE-HE": {"labelDe": "Landtagswahl Hessen 2023", "labelEn": "Hesse state election 2023",
            "year": 2023, "results": [("CDU", "CDU", 34.6), ("AfD", "AfD", 18.4), ("SPD", "SPD", 15.1), ("Grüne", "Greens", 14.8), ("FDP", "FDP", 5.0), ("FW", "Free Voters", 3.5)]},
  "DE-MV": {"labelDe": "Landtagswahl Mecklenburg-Vorpommern 2026", "labelEn": "Mecklenburg-Western Pomerania state election 2026",
            "year": 2026, "results": [("AfD", "AfD", 38.2), ("SPD", "SPD", 35.5), ("Linke", "Left", 6.5), ("Grüne", "Greens", 5.7), ("CDU", "CDU", 4.9), ("BSW", "BSW", 4.8)]},
  "DE-NI": {"labelDe": "Landtagswahl Niedersachsen 2022", "labelEn": "Lower Saxony state election 2022",
            "year": 2022, "results": [("SPD", "SPD", 33.4), ("CDU", "CDU", 28.1), ("Grüne", "Greens", 14.5), ("AfD", "AfD", 11.0), ("FDP", "FDP", 4.7), ("Linke", "Left", 2.7)]},
  "DE-NW": {"labelDe": "Landtagswahl Nordrhein-Westfalen 2022", "labelEn": "North Rhine-Westphalia state election 2022",
            "year": 2022, "results": [("CDU", "CDU", 35.7), ("SPD", "SPD", 26.7), ("Grüne", "Greens", 18.2), ("FDP", "FDP", 5.9), ("AfD", "AfD", 5.4), ("Linke", "Left", 2.1)]},
  "DE-RP": {"labelDe": "Landtagswahl Rheinland-Pfalz 2026", "labelEn": "Rhineland-Palatinate state election 2026",
            "year": 2026, "results": [("CDU", "CDU", 31.0), ("SPD", "SPD", 25.9), ("AfD", "AfD", 19.5), ("Grüne", "Greens", 7.9), ("Linke", "Left", 4.4), ("FW", "Free Voters", 4.2)]},
  "DE-SL": {"labelDe": "Landtagswahl Saarland 2022", "labelEn": "Saarland state election 2022",
            "year": 2022, "results": [("SPD", "SPD", 43.5), ("CDU", "CDU", 28.5), ("AfD", "AfD", 5.7), ("Grüne", "Greens", 5.0), ("FDP", "FDP", 4.8), ("Linke", "Left", 2.6)]},
  "DE-SN": {"labelDe": "Landtagswahl Sachsen 2024", "labelEn": "Saxony state election 2024",
            "year": 2024, "results": [("CDU", "CDU", 31.9), ("AfD", "AfD", 30.6), ("BSW", "BSW", 11.8), ("SPD", "SPD", 7.3), ("Grüne", "Greens", 5.1), ("Linke", "Left", 4.5)]},
  "DE-ST": {"labelDe": "Landtagswahl Sachsen-Anhalt 2026", "labelEn": "Saxony-Anhalt state election 2026",
            "year": 2026, "results": [("AfD", "AfD", 43.8), ("CDU", "CDU", 17.2), ("SPD", "SPD", 9.3), ("Grüne", "Greens", 8.9), ("Linke", "Left", 8.6), ("BSW", "BSW", 5.3)]},
  "DE-SH": {"labelDe": "Landtagswahl Schleswig-Holstein 2022", "labelEn": "Schleswig-Holstein state election 2022",
            "year": 2022, "results": [("CDU", "CDU", 43.4), ("Grüne", "Greens", 18.3), ("SPD", "SPD", 16.0), ("FDP", "FDP", 6.4), ("SSW", "SSW", 5.7), ("AfD", "AfD", 4.4)]},
  "DE-TH": {"labelDe": "Landtagswahl Thüringen 2024", "labelEn": "Thuringia state election 2024",
            "year": 2024, "results": [("AfD", "AfD", 32.8), ("CDU", "CDU", 23.6), ("BSW", "BSW", 15.8), ("Linke", "Left", 13.1), ("SPD", "SPD", 6.1), ("Grüne", "Greens", 3.2)]},
}

# Asking rents: Immowelt Mietkompass standard 75 m² Bestand, 1 Oct 2026 (city-level)
# https://www.immowelt.de/ueberuns/presse/pressemitteilungenkontakt/immoweltde/2026/immowelt-mietkompass-berlin-bremst-beim-mietanstieg-hamburg-und-frankfurt-ziehen-davon/
IMMOWELT_RENT_2026_10 = {
  "berlin": 14.63, "hamburg": 13.98, "munich": 21.65, "cologne": 13.90,
  "frankfurt": 17.12, "dresden": 9.59, "leipzig": 9.68, "stuttgart": 15.21,
  "bremen": 10.54, "nuremberg": 12.15, "duesseldorf": 14.18, "hanover": 11.27,
}
IMMOWELT_SRC = {
  "name": "immowelt Mietkompass", "year": 2026,
  "url": "https://www.immowelt.de/ueberuns/presse/pressemitteilungenkontakt/immoweltde/2026/immowelt-mietkompass-berlin-bremst-beim-mietanstieg-hamburg-und-frankfurt-ziehen-davon/",
  "noteDe": "Angebots-Kaltmiete Standardwohnung 75 m² (Bestand), Stand 01.10.2026, Stadtwerte.",
  "noteEn": "Asking cold rent for a standard 75 m² existing flat, as of 1 Oct 2026, city figures.",
  "scope": "city",
}

# marktmiete.de 2026 Bestands-Nettokaltmiete 60–80 m² (used when Immowelt top-15 missing)
# https://www.marktmiete.de/mietpreise/
MARKTMIETE_RENT_2026 = {
  "potsdam": 15.94, "mainz": 16.05, "saarbruecken": 10.32, "magdeburg": 7.17,
  "kiel": 11.88, "erfurt": 9.99, "schwerin": 9.73,
}
MARKTMIETE_SRC = {
  "name": "marktmiete.de", "year": 2026,
  "url": "https://www.marktmiete.de/mietpreise/",
  "noteDe": "Marktmiete netto kalt für Bestandswohnung 60–80 m², Stadtwerte 2026.",
  "noteEn": "Market net cold rent for an existing 60–80 m² flat, city figures 2026.",
  "scope": "city",
}

# ImmoScout24 WohnBarometer Q4 2025 asking purchase €/m² (Top-8 metros)
# https://www.scout24.com/fileadmin/user_upload/IS24_20260108_WBM_Q4_2025_Kauf.pdf
IS24_BUY_Q4_2025 = {
  "berlin": {"apt": 4884, "house": 4821},
  "duesseldorf": {"apt": 4534, "house": 5568},
  "frankfurt": {"apt": 5343, "house": 5793},
  "hamburg": {"apt": 5283, "house": 5922},
  "cologne": {"apt": 4340, "house": 5381},
  "leipzig": {"apt": 2992, "house": 3864},
  "munich": {"apt": 8266, "house": 8639},
  "stuttgart": {"apt": 5008, "house": 5979},
}
IS24_SRC = {
  "name": "ImmoScout24 WohnBarometer Q4 2025", "year": 2025,
  "url": "https://www.scout24.com/fileadmin/user_upload/IS24_20260108_WBM_Q4_2025_Kauf.pdf",
  "noteDe": "Angebots-Kaufpreise Bestand €/m², Q4 2025, Stadtwerte der acht größten Metropolen im Bericht.",
  "noteEn": "Asking purchase prices for existing stock €/m², Q4 2025, city figures for the eight largest metros in the report.",
  "scope": "city",
}
IS24_NAT = {"apt": 2574, "house": 2844}  # Germany overall Q4 2025

# National asking cold rent (immowelt Mietkompass, Bestand, 01.10.2026)
IMMOWELT_NAT_RENT = 10.83

# Additional city purchase prices from immowelt Preiskompass (Bestand, stand 01.01.2026)
# https://www.immowelt.de/ratgeber/news/immobilienpreise-steigen-weiter-aber-nicht-ueberall-gleich-stark
IMMOWELT_BUY_2026_01 = {
  "bremen": {"apt": 3042, "house": 2885},
  "dresden": {"apt": 2853, "house": 3490},
  "hanover": {"apt": 3493, "house": 3567},
  "nuremberg": {"apt": 3608, "house": 4501},
}
IMMOWELT_BUY_SRC = {
  "name": "immowelt Preiskompass", "year": 2026,
  "url": "https://www.immowelt.de/ratgeber/news/immobilienpreise-steigen-weiter-aber-nicht-ueberall-gleich-stark",
  "noteDe": "Angebots-Kaufpreise Bestand €/m², Stand 01.01.2026, Stadtwerte (Großstädte).",
  "noteEn": "Asking purchase prices for existing stock €/m², as of 1 Jan 2026, city figures (large cities).",
  "scope": "city",
}

# Potsdam apartment purchase (Postbank Wohnatlas 2026 / HWWI, year 2025 average)
# https://ga.de/sonderthemen/spezial/presseportal/postbank-wohnatlas-2026-trendwende-immobilienpreise-in-deutschland-2025-wieder-gestiegen_aid-146901359
POTSDAM_BUY = {"apt": 5897, "house": None}
POTSDAM_BUY_SRC = {
  "name": "Postbank Wohnatlas 2026 (HWWI / VALUE AG)", "year": 2025,
  "url": "https://ga.de/sonderthemen/spezial/presseportal/postbank-wohnatlas-2026-trendwende-immobilienpreise-in-deutschland-2025-wieder-gestiegen_aid-146901359",
  "noteDe": "Durchschnittlicher Quadratmeterpreis Eigentumswohnungen Bestand 2025, Stadt Potsdam (nur Wohnung; kein Hauswert in der Quelle).",
  "noteEn": "Average €/m² for existing condominiums in 2025, City of Potsdam (apartment only; no house figure in this source).",
  "scope": "city",
}

# Foreign national share (Ausländeranteil). Prefer city; else state Destatis 31.12.2024 BAMF MB.
# City figures from city offices / Regionalatlas-style summaries (year noted per entry).
FOREIGN = {
  "berlin": {"pct": 22.5, "year": 2024, "scope": "city", "src": "Destatis / Amt für Statistik Berlin-Brandenburg", "url": "https://www.destatis.de/EN/Themes/Society-Environment/Population/Current-Population/Tables/population-by-laender-basis-2022.html",
             "groups": [("Türkei", "Turkey", 2.5), ("Ukraine", "Ukraine", 1.5), ("Polen", "Poland", 1.2), ("Syrien", "Syria", 1.1)],
             "groupsNoteDe": "Anteil an der Gesamtbevölkerung, Ende 2024 (Stadt).",
             "groupsNoteEn": "Share of total population, end of 2024 (city).",
             "groupsSrc": "Statistik Berlin-Brandenburg 2025",
             "leadDe": "Berlin ist eine internationale Millionenstadt: etwa 22,5 % der Einwohnerinnen und Einwohner haben keine deutsche Staatsangehörigkeit (Stadt, 2024). Deutschland veröffentlicht keine „Rassen“-Statistik — üblich sind Staatsangehörigkeit und Migrationshintergrund.",
             "leadEn": "Berlin is an international city of millions: about 22.5% of residents are foreign nationals (city, 2024). Germany does not publish “race” statistics — nationality and migration background are the usual categories."},
  "hamburg": {"pct": 19.3, "year": 2024, "scope": "city", "src": "Destatis Bevölkerungsfortschreibung", "url": "https://www.bamf.de/SharedDocs/Anlagen/DE/Forschung/Migrationsberichte/MB-2024/migrationsbericht-2024-kap8-anhang.pdf?__blob=publicationFile&v=3",
              "groups": [("Türkei", "Turkey", 2.5), ("Ukraine", "Ukraine", 2.1), ("Afghanistan", "Afghanistan", 1.7), ("Polen", "Poland", 1.4)],
              "groupsNoteDe": "Grobe Anteile an der Gesamtbevölkerung aus AZR-Zahlen 31.12.2025 ÷ ~1,87 Mio. Einwohner (Stadt).",
              "groupsNoteEn": "Approx. shares of total population from AZR counts 31 Dec 2025 ÷ ~1.87m residents (city).",
              "groupsSrc": "Statistikamt Nord A I 4 – j 25 HH",
              "leadDe": "Als Hafen- und Handelsstadt hat Hamburg einen Ausländeranteil von etwa 19,3 % (Stadt, 2024). Deutsche Staatsangehörige liegen bei ca. 80,7 %. Es gibt keine offizielle „Rassen“-Statistik — die Statistik nutzt Staatsangehörigkeit.",
              "leadEn": "As a harbour and trading city, Hamburg’s foreign-national share is about 19.3% (city, 2024). German nationals are about 80.7%. There is no official “race” statistic — statistics use nationality."},
  "munich": {"pct": 30.6, "year": 2024, "scope": "city", "src": "LH München Demografiebericht / Quartalsheft 2025", "url": "https://stadt.muenchen.de/dam/jcr:cebf6524-ecba-4a0d-b64d-a39bf08dd999/mb250101.pdf",
             "groups": [("Türkei", "Turkey", 2.5), ("Kroatien", "Croatia", 2.3), ("Italien", "Italy", 1.8), ("Ukraine", "Ukraine", 1.5)],
             "groupsNoteDe": "Anteil an der Hauptwohnsitzbevölkerung, 31.12.2024 (Stadt).",
             "groupsNoteEn": "Share of main-residence population, 31 Dec 2024 (city).",
             "groupsSrc": "Statistisches Amt München, Quartalsheft 1/2025",
             "leadDe": "München hat mit rund 30,6 % einen der höchsten Ausländeranteile unter den Großstädten (Stadt, 2024). Häufigste Staatsangehörigkeiten: Türkei, Kroatien, Italien. Deutschland veröffentlicht keine „Rassen“-Statistik.",
             "leadEn": "Munich’s foreign-national share of about 30.6% is among the highest in large German cities (city, 2024). Most common nationalities: Turkey, Croatia, Italy. Germany does not publish “race” statistics."},
  "cologne": {"pct": 21.2, "year": 2024, "scope": "city", "src": "Stadt Köln KSN 4/2025 Bevölkerung in Köln 2024", "url": "https://www.stadt-koeln.de/mediaasset/content/pdf15/statistik-einwohner-und-haushalte/ksn_4_2025_bev%C3%B6lkerung_in_k%C3%B6ln_2024_factsheet.pdf",
              "groups": [("Türkei", "Turkey", 4.5), ("Italien", "Italy", 1.6), ("Ukraine", "Ukraine", 1.5)],
              "groupsNoteDe": "Anteil an der Gesamtbevölkerung (1.097.519), 31.12.2024 (Stadt).",
              "groupsNoteEn": "Share of total population (1,097,519), 31 Dec 2024 (city).",
              "groupsSrc": "Stadt Köln KSN 4/2025",
              "leadDe": "In Köln hatten Ende 2024 etwa 21,2 % der Einwohnerinnen und Einwohner keine deutsche Staatsangehörigkeit (Stadt). Die größte Gruppe kommt aus der Türkei. Es gibt keine „Rassen“-Statistik — nur Staatsangehörigkeit und Migrationshintergrund.",
              "leadEn": "In Cologne at end-2024 about 21.2% of residents were foreign nationals (city). The largest group is from Turkey. There is no “race” statistic — only nationality and migration background."},
  "frankfurt": {"pct": 29.5, "year": 2024, "scope": "city", "src": "Regionalatlas / Destatis kreisfreie Städte", "url": "https://www.statistikportal.de/de/karten/migrationintegrationregionen",
                "groups": None,
                "groupsNoteDe": "Die Stadt veröffentlicht den Ausländeranteil; eine detaillierte Aufschlüsselung der häufigsten Staatsangehörigkeiten ist hier nicht hinterlegt.",
                "groupsNoteEn": "The city publishes the foreign-national share; a detailed breakdown of the most common nationalities is not stored here.",
                "groupsSrc": None,
                "leadDe": "Frankfurt am Main ist Finanz- und Messestadt mit hohem internationalen Anteil: etwa 29,5 % Ausländeranteil (Stadt, 2024). Deutschland erhebt keine „Rassen“-Statistik.",
                "leadEn": "Frankfurt am Main is a finance and trade-fair city with a high international share: about 29.5% foreign nationals (city, 2024). Germany does not collect “race” statistics."},
  "dresden": {"pct": 11.7, "year": 2024, "scope": "city", "src": "Regionalatlas / Destatis kreisfreie Städte", "url": "https://www.statistikportal.de/de/karten/migrationintegrationregionen",
              "groups": None,
              "groupsNoteDe": "Die Stadt veröffentlicht den Ausländeranteil; eine detaillierte Aufschlüsselung der häufigsten Staatsangehörigkeiten ist hier nicht hinterlegt.",
              "groupsNoteEn": "The city publishes the foreign-national share; a detailed breakdown of the most common nationalities is not stored here.",
              "groupsSrc": None,
              "leadDe": "In Dresden liegt der Ausländeranteil bei etwa 11,7 % (Stadt, 2024) — unter dem bundesweiten Großstadt-Niveau. Statistik arbeitet mit Staatsangehörigkeit, nicht mit „Rasse“.",
              "leadEn": "In Dresden the foreign-national share is about 11.7% (city, 2024) — below typical large-city levels. Statistics use nationality, not “race”."},
  "leipzig": {"pct": 13.8, "year": 2024, "scope": "city", "src": "Regionalatlas / Destatis kreisfreie Städte", "url": "https://www.statistikportal.de/de/karten/migrationintegrationregionen",
              "groups": None,
              "groupsNoteDe": "Die Stadt veröffentlicht den Ausländeranteil; eine detaillierte Aufschlüsselung der häufigsten Staatsangehörigkeiten ist hier nicht hinterlegt.",
              "groupsNoteEn": "The city publishes the foreign-national share; a detailed breakdown of the most common nationalities is not stored here.",
              "groupsSrc": None,
              "leadDe": "Leipzig wächst und zieht Studierende an: der Ausländeranteil liegt bei etwa 13,8 % (Stadt, 2024). Offizielle Statistik nutzt Staatsangehörigkeit, keine „Rassen“-Kategorien.",
              "leadEn": "Leipzig is growing and attracts students: the foreign-national share is about 13.8% (city, 2024). Official statistics use nationality, not “race” categories."},
  "stuttgart": {"pct": 27.4, "year": 2024, "scope": "city", "src": "Regionalatlas / Destatis kreisfreie Städte", "url": "https://www.statistikportal.de/de/karten/migrationintegrationregionen",
                "groups": None,
                "groupsNoteDe": "Die Stadt veröffentlicht den Ausländeranteil; eine detaillierte Aufschlüsselung der häufigsten Staatsangehörigkeiten ist hier nicht hinterlegt.",
                "groupsNoteEn": "The city publishes the foreign-national share; a detailed breakdown of the most common nationalities is not stored here.",
                "groupsSrc": None,
                "leadDe": "In der Autostadt Stuttgart haben etwa 27,4 % der Einwohnerinnen und Einwohner eine ausländische Staatsangehörigkeit (Stadt, 2024). Es gibt keine „Rassen“-Statistik.",
                "leadEn": "In the car city of Stuttgart about 27.4% of residents are foreign nationals (city, 2024). There is no “race” statistic."},
  "bremen": {"pct": 22.8, "year": 2024, "scope": "city", "src": "Destatis / BAMF MB 2024 (Stadtstaat)", "url": "https://www.bamf.de/SharedDocs/Anlagen/DE/Forschung/Migrationsberichte/MB-2024/migrationsbericht-2024-kap8-anhang.pdf?__blob=publicationFile&v=3",
             "groups": None,
             "groupsNoteDe": "Stadtstaat-Wert (entspricht Stadt Bremen insgesamt in der Fortschreibung). Detaillierte Staatsangehörigkeits-Anteile sind hier nicht hinterlegt.",
             "groupsNoteEn": "City-state figure (matches Bremen city in the population update). Detailed nationality shares are not stored here.",
             "groupsSrc": None,
             "leadDe": "Bremen als Stadtstaat weist einen Ausländeranteil von etwa 22,8 % aus (2024). Statistik basiert auf Staatsangehörigkeit — nicht auf „Rasse“.",
             "leadEn": "Bremen as a city-state reports a foreign-national share of about 22.8% (2024). Statistics are based on nationality — not “race”."},
  "nuremberg": {"pct": 26.1, "year": 2024, "scope": "city", "src": "Regionalatlas / Destatis kreisfreie Städte", "url": "https://www.statistikportal.de/de/karten/migrationintegrationregionen",
                "groups": None,
                "groupsNoteDe": "Die Stadt veröffentlicht den Ausländeranteil; eine detaillierte Aufschlüsselung der häufigsten Staatsangehörigkeiten ist hier nicht hinterlegt.",
                "groupsNoteEn": "The city publishes the foreign-national share; a detailed breakdown of the most common nationalities is not stored here.",
                "groupsSrc": None,
                "leadDe": "Nürnberg hat einen Ausländeranteil von etwa 26,1 % (Stadt, 2024). Offizielle Zahlen nutzen Staatsangehörigkeit, keine „Rassen“-Kategorien.",
                "leadEn": "Nuremberg’s foreign-national share is about 26.1% (city, 2024). Official figures use nationality, not “race” categories."},
  "duesseldorf": {"pct": 23.7, "year": 2024, "scope": "city", "src": "Regionalatlas / Destatis kreisfreie Städte", "url": "https://www.statistikportal.de/de/karten/migrationintegrationregionen",
                  "groups": None,
                  "groupsNoteDe": "Die Stadt veröffentlicht den Ausländeranteil; eine detaillierte Aufschlüsselung der häufigsten Staatsangehörigkeiten ist hier nicht hinterlegt.",
                  "groupsNoteEn": "The city publishes the foreign-national share; a detailed breakdown of the most common nationalities is not stored here.",
                  "groupsSrc": None,
                  "leadDe": "Düsseldorf als Messe- und Japan-Stadt liegt bei etwa 23,7 % Ausländeranteil (Stadt, 2024). Deutschland veröffentlicht keine „Rassen“-Statistik.",
                  "leadEn": "Düsseldorf as a trade-fair and Japan-linked city has about a 23.7% foreign-national share (city, 2024). Germany does not publish “race” statistics."},
  "hanover": {"pct": 25.9, "year": 2024, "scope": "city", "src": "Landesamt für Statistik Niedersachsen / AZR (via Stadt Braunschweig JB 2025 Tab. 02_23)", "url": "https://www.braunschweig.de/politik_verwaltung/statistik/jahrbuch/jahrbuch/02_23_export.pdf",
              "groups": [("Russische Föderation", "Russian Federation", 3.0), ("Rumänien", "Romania", 2.3), ("Polen", "Poland", 1.8), ("Syrien", "Syria", 1.8)],
              "groupsNoteDe": "Anteil an der Gesamtbevölkerung der Landeshauptstadt Hannover, AZR 31.12.2024 (Stadt, nicht Region).",
              "groupsNoteEn": "Share of total population of the City of Hanover, AZR 31 Dec 2024 (city, not the region).",
              "groupsSrc": "LSN / AZR 31.12.2024",
              "leadDe": "In der Landeshauptstadt Hannover liegt der Ausländeranteil bei etwa 25,9 % (Stadt, 31.12.2024) — höher als in der umliegenden Region Hannover. Statistik nutzt Staatsangehörigkeit, keine „Rasse“.",
              "leadEn": "In the City of Hanover the foreign-national share is about 25.9% (city, 31 Dec 2024) — higher than in the surrounding Hanover Region. Statistics use nationality, not “race”."},
  "potsdam": {"pct": 13.52, "year": 2024, "scope": "city", "src": "Landeshauptstadt Potsdam Statistik", "url": "https://www.potsdam.de/de/bevoelkerung-auslaender-und-auslaenderanteil-der-landeshauptstadt-potsdam-seit-1992",
              "groups": None,
              "groupsNoteDe": "Nichtdeutsche mit Hauptwohnsitz, Stadt Potsdam 2024. Detaillierte Staatsangehörigkeits-Anteile sind hier nicht hinterlegt.",
              "groupsNoteEn": "Non-German main-residence residents, City of Potsdam 2024. Detailed nationality shares are not stored here.",
              "groupsSrc": None,
              "leadDe": "Potsdam nahe Berlin hat einen Ausländeranteil von etwa 13,5 % (Stadt, 2024). Offizielle Statistik arbeitet mit Staatsangehörigkeit, nicht mit „Rasse“.",
              "leadEn": "Potsdam near Berlin has a foreign-national share of about 13.5% (city, 2024). Official statistics use nationality, not “race”."},
  "mainz": {"pct": 20.8, "year": 2024, "scope": "city", "src": "Stadt Mainz Statistischer Jahresbericht 2024", "url": "https://www.mainz.de/medien/internet/downloads/statistischer-jahresbericht/Statistischer-Jahresbericht-2024-Kapitel-01-Flaeche-und-Bevoelkerung.pdf",
            "groups": None,
            "groupsNoteDe": "Stadt Mainz (ca. 20,8 %). Detaillierte Staatsangehörigkeits-Anteile sind hier nicht hinterlegt.",
            "groupsNoteEn": "City of Mainz (about 20.8%). Detailed nationality shares are not stored here.",
            "groupsSrc": None,
            "leadDe": "Mainz als Universitäts- und Medienstadt liegt bei etwa 20,8 % Ausländeranteil (Stadt, 2024). Es gibt keine „Rassen“-Statistik — nur Staatsangehörigkeit.",
            "leadEn": "Mainz as a university and media city has about a 20.8% foreign-national share (city, 2024). There is no “race” statistic — only nationality."},
  "saarbruecken": {"pct": 20.0, "year": 2024, "scope": "city", "src": "Destatis Ausländerstatistik / Gemeindeauswertung (via Urbistat)", "url": "https://adminstat.urbistat.com/AdminStat/en/de/demografia/stranieri/saarbrucken%2c-landeshauptstadt/20186906/4",
                   "groups": None,
                   "groupsNoteDe": "Stadtwert Saarbrücken 2024 (Destatis-Auswertung). Detaillierte Staatsangehörigkeits-Anteile sind hier nicht hinterlegt.",
                   "groupsNoteEn": "City of Saarbrücken figure 2024 (Destatis-based). Detailed nationality shares are not stored here.",
                   "groupsSrc": None,
                   "leadDe": "Saarbrücken an der französisch-deutschen Grenze hat einen Ausländeranteil von etwa 20,0 % (Stadt, 2024). Statistik nutzt Staatsangehörigkeit, keine „Rasse“.",
                   "leadEn": "Saarbrücken on the Franco-German border has a foreign-national share of about 20.0% (city, 2024). Statistics use nationality, not “race”."},
  "magdeburg": {"pct": 15.3, "year": 2024, "scope": "city", "src": "Landeshauptstadt Magdeburg Amt für Statistik (Heft 118, 31.12.2024)", "url": "https://www.magdeburg.de/PDF/Bev%C3%B6lkerung_Demografie_2025_Heft_118.PDF",
                "groups": None,
                "groupsNoteDe": "Stadtwert Magdeburg 15,3 % (Melderegister, 31.12.2024). Die Stadt nennt u. a. Syrien, Ukraine und Indien als große Gruppen; prozentuale Anteile je Staatsangehörigkeit sind hier nicht hinterlegt.",
                "groupsNoteEn": "City of Magdeburg 15.3% (population register, 31 Dec 2024). The city names Syria, Ukraine and India among large groups; percentage shares by nationality are not stored here.",
                "groupsSrc": None,
                "leadDe": "In Magdeburg stieg der Ausländeranteil auf 15,3 % (Stadt, 31.12.2024) — deutlich über dem Landeswert Sachsen-Anhalt. Offizielle Statistik nutzt Staatsangehörigkeit, keine „Rasse“.",
                "leadEn": "In Magdeburg the foreign-national share rose to 15.3% (city, 31 Dec 2024) — well above the Saxony-Anhalt state figure. Official statistics use nationality, not “race”."},
  "kiel": {"pct": 15.3, "year": 2024, "scope": "city", "src": "Landeshauptstadt Kiel Statistische Kurzinformation Nr. 526", "url": "https://www.kiel.de/de/kiel_zukunft/statistik_kieler_zahlen/_statistische_kurzinformationen/2025/Kurzinfo_Nr._526_-_Die_Kieler_Bevoelkerung_am_31._Dezember_2024.pdf",
           "groups": None,
           "groupsNoteDe": "Stadtwert Kiel 15,3 % (38.541 Ausländerinnen und Ausländer von 251.379, 31.12.2024). Detaillierte Staatsangehörigkeits-Anteile sind hier nicht hinterlegt.",
           "groupsNoteEn": "City of Kiel 15.3% (38,541 foreign nationals of 251,379, 31 Dec 2024). Detailed nationality shares are not stored here.",
           "groupsSrc": None,
           "leadDe": "In der Fördestadt Kiel liegt der Ausländeranteil bei 15,3 % (Stadt, 31.12.2024) — höher als der Landeswert Schleswig-Holstein. Statistik arbeitet mit Staatsangehörigkeit, nicht mit „Rasse“.",
           "leadEn": "In the fjord city of Kiel the foreign-national share is 15.3% (city, 31 Dec 2024) — higher than the Schleswig-Holstein state figure. Statistics use nationality, not “race”."},
  "erfurt": {"pct": 12.1, "year": 2024, "scope": "city", "src": "Thüringer Landesamt für Statistik (kreisfreie Stadt Erfurt)", "url": "https://statistik.thueringen.de/datenbank/TabAnzeige.asp?tabelle=kzd00002%7C%7C",
             "groups": None,
             "groupsNoteDe": "Stadtwert Erfurt 12,1 % (2024). Detaillierte Staatsangehörigkeits-Anteile sind hier nicht hinterlegt.",
             "groupsNoteEn": "City of Erfurt 12.1% (2024). Detailed nationality shares are not stored here.",
             "groupsSrc": None,
             "leadDe": "Erfurt als Landeshauptstadt hat einen Ausländeranteil von 12,1 % (Stadt, 2024) — über dem Thüringer Landeswert. Es gibt keine „Rassen“-Statistik.",
             "leadEn": "Erfurt as state capital has a foreign-national share of 12.1% (city, 2024) — above the Thuringia state figure. There is no “race” statistic."},
  "schwerin": {"pct": 11.64, "year": 2024, "scope": "city", "src": "Landeshauptstadt Schwerin Ortsteilstatistik 31.12.2024", "url": "https://www.schwerin.de/export/sites/default/.galleries/Dokumente/Stadtportraet/Nachrichten_SN_STT_31122024.pdf",
               "groups": None,
               "groupsNoteDe": "Stadtwert Schwerin 11,64 % (11.605 von 99.687, Melderegister 31.12.2024). Detaillierte Staatsangehörigkeits-Anteile sind hier nicht hinterlegt.",
               "groupsNoteEn": "City of Schwerin 11.64% (11,605 of 99,687, population register 31 Dec 2024). Detailed nationality shares are not stored here.",
               "groupsSrc": None,
               "leadDe": "In Schwerin liegt der Ausländeranteil bei 11,64 % (Stadt, 31.12.2024) — höher als der Landeswert Mecklenburg-Vorpommern. Statistik nutzt Staatsangehörigkeit, keine „Rasse“.",
               "leadEn": "In Schwerin the foreign-national share is 11.64% (city, 31 Dec 2024) — higher than the Mecklenburg-Western Pomerania state figure. Statistics use nationality, not “race”."},
}

print('sources module ok', len(ELECTIONS), len(FOREIGN))
