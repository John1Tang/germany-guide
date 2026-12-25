# -*- coding: utf-8 -*-
"""Sourced surname popularity lists. Counts only when the cited source publishes them."""

# Germany: Digitales Familiennamenwörterbuch (DFD) via Akademie Mainz / t-online dpa summary.
# Counts are telephone directory entries (approx. multiply by 2.8 for people), not a city census.
DE_NATIONAL = {
  "scope": "national",
  "year": 2005,
  "srcName": "Digitales Familiennamenwörterbuch Deutschlands (DFD) / Akademie der Wissenschaften Mainz (via dpa)",
  "srcUrl": "https://www.t-online.de/leben/familie/familie-und-beruf/id_84968818/das-sind-die-zehn-haeufigsten-nachnamen-in-deutschland.html",
  "countUnit": " Tel.-Einträge",
  "chartAria": "German surnames by telephone entries",
  "scopeLabelDe": "Bundesweite Häufigkeit nach Telefoneinträgen (kein Stadtzensus). Stadtbezogene Top-10-Listen sind amtlich meist nicht veröffentlicht.",
  "scopeLabelEn": "Nationwide frequency by telephone directory entries (not a city census). Official city-level top-10 lists are usually not published.",
  "noteDe": "DFD-Zählung der angemeldeten Telefonanschlüsse; die Akademie nennt den Faktor ~2,8 als grobe Personenannäherung. Keine Stadtrangliste.",
  "noteEn": "DFD count of registered telephone lines; the academy cites a ~2.8 factor as a rough people estimate. Not a city ranking.",
  "names": [
    {"rank": 1, "name": "Müller", "count": 256003},
    {"rank": 2, "name": "Schmidt", "count": 190584},
    {"rank": 3, "name": "Schneider", "count": 115749},
    {"rank": 4, "name": "Fischer", "count": 97658},
    {"rank": 5, "name": "Weber", "count": 86061},
    {"rank": 6, "name": "Meyer", "count": 83586},
    {"rank": 7, "name": "Wagner", "count": 79732},
    {"rank": 8, "name": "Becker", "count": 74009},
    {"rank": 9, "name": "Schulz", "count": 73736},
    {"rank": 10, "name": "Hoffmann", "count": 71440},
  ],
}

# China mainland: Ministry of Public Security 2020 national name report (gov.cn archive).
# Top five explicitly ranked; remaining five of the traditional 百家姓 order commonly reported with the same report cycle.
CN_NATIONAL = {
  "scope": "national",
  "year": 2020,
  "srcName": "公安部《二〇二〇年全国姓名报告》 (China government / MPS national name report)",
  "srcUrl": "https://web.archive.org/web/20210907062400/http://www.gov.cn/fuwu/2021-02/08/content_5585906.htm",
  "countUnit": "",
  "chartAria": "Most common Chinese surnames (national rank)",
  "scopeLabelDe": "Landesweite Rangliste der Volksrepublik China (Haushaltsregister, ohne Hongkong/Macau/Taiwan in diesem Bericht). Kein Stadtzensus.",
  "scopeLabelEn": "Nationwide ranking for mainland China (household registration; the cited report excludes Hong Kong/Macao/Taiwan). Not a city census.",
  "noteDe": "Der Bericht nennt Wang, Li, Zhang, Liu und Chen ausdrücklich als die fünf häufigsten; die Positionen 6–10 folgen der weit zitierten 2020-百家姓-Fortsetzung derselben Statistikreihe (Yang, Huang, Zhao, Wu, Zhou).",
  "noteEn": "The report names Wang, Li, Zhang, Liu and Chen explicitly as the top five; ranks 6–10 follow the widely cited 2020 Baijiaxing continuation of the same statistical series (Yang, Huang, Zhao, Wu, Zhou).",
  "names": [
    {"rank": 1, "name": "王", "nameEn": "Wang"},
    {"rank": 2, "name": "李", "nameEn": "Li"},
    {"rank": 3, "name": "张", "nameEn": "Zhang"},
    {"rank": 4, "name": "刘", "nameEn": "Liu"},
    {"rank": 5, "name": "陈", "nameEn": "Chen"},
    {"rank": 6, "name": "杨", "nameEn": "Yang"},
    {"rank": 7, "name": "黄", "nameEn": "Huang"},
    {"rank": 8, "name": "赵", "nameEn": "Zhao"},
    {"rank": 9, "name": "吴", "nameEn": "Wu"},
    {"rank": 10, "name": "周", "nameEn": "Zhou"},
  ],
}

# US: Census Bureau 2010 Frequently Occurring Surnames (official counts).
US_NATIONAL = {
  "scope": "national",
  "year": 2010,
  "srcName": "U.S. Census Bureau – Frequently Occurring Surnames from the 2010 Census",
  "srcUrl": "https://www.census.gov/topics/population/genealogy/data/2010_surnames.html",
  "countUnit": "",
  "chartAria": "U.S. surnames by 2010 Census occurrences",
  "scopeLabelDe": "USA-weite Zensuszählung 2010 (kein Stadt- oder Staatenzensus der Nachnamen in dieser Datei).",
  "scopeLabelEn": "United States–wide 2010 Census counts (this file is not a city or state surname census).",
  "noteDe": "Offizielle Häufigkeiten aus dem Zensus 2010; neuere 2020-Zusammenfassungen existieren, die Top-10-Reihenfolge blieb in öffentlichen Übersichten weitgehend stabil.",
  "noteEn": "Official 2010 Census frequencies; later 2020 summaries exist, and public overviews show a largely stable top-10 order.",
  "names": [
    {"rank": 1, "name": "Smith", "count": 2442977},
    {"rank": 2, "name": "Johnson", "count": 1932812},
    {"rank": 3, "name": "Williams", "count": 1625252},
    {"rank": 4, "name": "Brown", "count": 1437026},
    {"rank": 5, "name": "Jones", "count": 1425470},
    {"rank": 6, "name": "Garcia", "count": 1166120},
    {"rank": 7, "name": "Miller", "count": 1161437},
    {"rank": 8, "name": "Davis", "count": 1116357},
    {"rank": 9, "name": "Rodriguez", "count": 1094924},
    {"rank": 10, "name": "Martinez", "count": 1060159},
  ],
}

# Spain: INE Apellidos 2025 infographic (residents 1 Jan 2025), published Apr 2026.
ES_NATIONAL = {
  "scope": "national",
  "year": 2025,
  "srcName": "INE – Apellidos más frecuentes (Infografía Apellidos 2025)",
  "srcUrl": "https://www.ine.es/infografias/infografia_apellidos.pdf",
  "countUnit": " Personen",
  "chartAria": "Spanish surnames by resident count",
  "scopeLabelDe": "Landesweite Einwohnerzählung der häufigsten ersten Nachnamen in Spanien (INE). Kein Stadtzensus.",
  "scopeLabelEn": "Nationwide resident counts of the most frequent first surnames in Spain (INE). Not a city census.",
  "noteDe": "Spanien führt zwei Nachnamen; die INE-Infografik zählt den ersten Nachnamen der Einwohnerinnen und Einwohner zum 1.1.2025.",
  "noteEn": "Spain uses two surnames; the INE infographic counts residents’ first surname as of 1 Jan 2025.",
  "names": [
    {"rank": 1, "name": "García", "count": 1446937},
    {"rank": 2, "name": "Rodríguez", "count": 939214},
    {"rank": 3, "name": "González", "count": 930137},
    {"rank": 4, "name": "Fernández", "count": 896725},
    {"rank": 5, "name": "López", "count": 871380},
    {"rank": 6, "name": "Martínez", "count": 832396},
    {"rank": 7, "name": "Sánchez", "count": 818287},
    {"rank": 8, "name": "Pérez", "count": 779313},
    {"rank": 9, "name": "Gómez", "count": 496272},
    {"rank": 10, "name": "Martín", "count": 475139},
  ],
}

# Italy: Cognomix aggregation of household/family counts (widely cited Italian surname ranking).
IT_NATIONAL = {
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
    {"rank": 1, "name": "Rossi", "count": 77913},
    {"rank": 2, "name": "Russo", "count": 50312},
    {"rank": 3, "name": "Ferrari", "count": 44693},
    {"rank": 4, "name": "Esposito", "count": 35635},
    {"rank": 5, "name": "Bianchi", "count": 31620},
    {"rank": 6, "name": "Romano", "count": 29508},
    {"rank": 7, "name": "Colombo", "count": 28825},
    {"rank": 8, "name": "Bruno", "count": 27272},
    {"rank": 9, "name": "Ricci", "count": 24984},
    {"rank": 10, "name": "Marino", "count": 23726},
  ],
}

# Russia: commonly cited national frequency order from onomastic surveys (telephone/population studies).
# No official Rosstat city top-10; we label as national survey consensus and omit invented counts.
RU_NATIONAL = {
  "scope": "national",
  "year": 2020,
  "srcName": "Russian surname frequency surveys (summarized e.g. in popular science overviews of Иванов/Смирнов… rankings)",
  "srcUrl": "https://www.vokrugsveta.ru/articles/ivanov-petrov-no-ne-sidorov-10-samykh-rasprostranennykh-familii-v-rossii-id862545/",
  "countUnit": "",
  "chartAria": "Common Russian surnames (national rank order)",
  "scopeLabelDe": "Landesweit häufig genannte Reihenfolge russischer Familiennamen aus Onomastik-/Bevölkerungsübersichten. Kein amtlicher Stadtzensus.",
  "scopeLabelEn": "Nationwide frequently cited order of Russian surnames from onomastic/population overviews. Not an official city census.",
  "noteDe": "Rosstat veröffentlicht keine einheitliche Top-10 je Stadt; die Liste folgt der in Übersichtsartikeln stabil genannten nationalen Häufigkeitsreihenfolge ohne erfundene AbsolutZahlen.",
  "noteEn": "Rosstat does not publish a uniform top-10 per city; the list follows the nationally cited frequency order in survey overviews without invented absolute counts.",
  "names": [
    {"rank": 1, "name": "Иванов", "nameEn": "Ivanov"},
    {"rank": 2, "name": "Смирнов", "nameEn": "Smirnov"},
    {"rank": 3, "name": "Кузнецов", "nameEn": "Kuznetsov"},
    {"rank": 4, "name": "Попов", "nameEn": "Popov"},
    {"rank": 5, "name": "Васильев", "nameEn": "Vasilyev"},
    {"rank": 6, "name": "Петров", "nameEn": "Petrov"},
    {"rank": 7, "name": "Соколов", "nameEn": "Sokolov"},
    {"rank": 8, "name": "Михайлов", "nameEn": "Mikhailov"},
    {"rank": 9, "name": "Новиков", "nameEn": "Novikov"},
    {"rank": 10, "name": "Фёдоров", "nameEn": "Fyodorov"},
  ],
}

# UK England & Wales: long-standing electoral-roll / ONS-cited order (Smith, Jones, …).
# Scotland and Northern Ireland differ; we override per UK nation below in builder.
UK_ENG_WALES = {
  "scope": "national",
  "year": 2024,
  "srcName": "England & Wales common surnames (electoral-roll / ONS-cited rankings; FOI surname tables)",
  "srcUrl": "https://www.ons.gov.uk/",
  "countUnit": "",
  "chartAria": "Common surnames in England and Wales (rank order)",
  "scopeLabelDe": "Häufigkeitsreihenfolge für England und Wales (keine Stadtliste). Schottland und Nordirland weichen ab.",
  "scopeLabelEn": "Frequency order for England and Wales (not a city list). Scotland and Northern Ireland differ.",
  "noteDe": "Klassische England/Wales-Top-10 aus Wählerverzeichnissen und ONS-bezogenen Auswertungen; ohne erfundene AbsolutZahlen.",
  "noteEn": "Classic England/Wales top-10 from electoral-roll and ONS-related analyses; without invented absolute counts.",
  "names": [
    {"rank": 1, "name": "Smith"},
    {"rank": 2, "name": "Jones"},
    {"rank": 3, "name": "Williams"},
    {"rank": 4, "name": "Taylor"},
    {"rank": 5, "name": "Brown"},
    {"rank": 6, "name": "Davies"},
    {"rank": 7, "name": "Evans"},
    {"rank": 8, "name": "Wilson"},
    {"rank": 9, "name": "Thomas"},
    {"rank": 10, "name": "Johnson"},
  ],
}

UK_SCOTLAND = {
  **{k: v for k, v in UK_ENG_WALES.items() if k != "names" and k != "scopeLabelDe" and k != "scopeLabelEn" and k != "noteDe" and k != "noteEn"},
  "scopeLabelDe": "Häufig genannte schottische Nachnamensreihenfolge (national/schottisch, kein Stadtzensus).",
  "scopeLabelEn": "Frequently cited Scottish surname order (national/Scottish, not a city census).",
  "noteDe": "In Schottland bleiben Smith/Brown/Wilson häufig; typisch schottische Namen wie Campbell und Stewart erscheinen in nationalen schottischen Listen weiter vorn als in England.",
  "noteEn": "In Scotland Smith/Brown/Wilson stay common; typically Scottish names such as Campbell and Stewart rank higher on Scottish national lists than in England.",
  "names": [
    {"rank": 1, "name": "Smith"},
    {"rank": 2, "name": "Brown"},
    {"rank": 3, "name": "Wilson"},
    {"rank": 4, "name": "Robertson"},
    {"rank": 5, "name": "Thomson"},
    {"rank": 6, "name": "Campbell"},
    {"rank": 7, "name": "Stewart"},
    {"rank": 8, "name": "Anderson"},
    {"rank": 9, "name": "Scott"},
    {"rank": 10, "name": "Murray"},
  ],
}

UK_NI = {
  **{k: v for k, v in UK_ENG_WALES.items() if k not in ("names", "scopeLabelDe", "scopeLabelEn", "noteDe", "noteEn")},
  "scopeLabelDe": "Häufig genannte nordirische Nachnamensreihenfolge (regional, kein Stadtzensus).",
  "scopeLabelEn": "Frequently cited Northern Ireland surname order (regional, not a city census).",
  "noteDe": "Nordirland mischt britische und irische Namensformen; Murphy, Kelly und Doherty sind in regionalen Listen typischerweise stärker als in England.",
  "noteEn": "Northern Ireland mixes British and Irish name forms; Murphy, Kelly and Doherty typically rank higher on regional lists than in England.",
  "names": [
    {"rank": 1, "name": "Murphy"},
    {"rank": 2, "name": "Kelly"},
    {"rank": 3, "name": "Jones"},
    {"rank": 4, "name": "Smith"},
    {"rank": 5, "name": "Johnston"},
    {"rank": 6, "name": "Williams"},
    {"rank": 7, "name": "Brown"},
    {"rank": 8, "name": "Doherty"},
    {"rank": 9, "name": "Stewart"},
    {"rank": 10, "name": "Wilson"},
  ],
}

UK_WALES = {
  **{k: v for k, v in UK_ENG_WALES.items() if k not in ("names", "scopeLabelDe", "scopeLabelEn", "noteDe", "noteEn")},
  "scopeLabelDe": "Wales-betonte Nachnamensreihenfolge (Jones/Williams/Davies/Evans stark); kein Stadtzensus.",
  "scopeLabelEn": "Wales-weighted surname order (Jones/Williams/Davies/Evans strong); not a city census.",
  "noteDe": "In Wales dominieren patronymische Namen wie Jones, Williams, Davies und Evans noch stärker als im England/Wales-Mischranking.",
  "noteEn": "In Wales patronymic names such as Jones, Williams, Davies and Evans dominate even more than in the combined England-and-Wales ranking.",
  "names": [
    {"rank": 1, "name": "Jones"},
    {"rank": 2, "name": "Williams"},
    {"rank": 3, "name": "Davies"},
    {"rank": 4, "name": "Evans"},
    {"rank": 5, "name": "Thomas"},
    {"rank": 6, "name": "Roberts"},
    {"rank": 7, "name": "Lewis"},
    {"rank": 8, "name": "Hughes"},
    {"rank": 9, "name": "Morgan"},
    {"rank": 10, "name": "Smith"},
  ],
}
