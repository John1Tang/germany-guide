# -*- coding: utf-8 -*-
"""Emit js/*-family-names.js for germany-guide."""
import json, re, copy, sys
from pathlib import Path

BOX = Path('/Users/john/projects/germany-guide/scripts/family_names')
sys.path.insert(0, str(BOX))

import sources as S
from expand import expand  # noqa: F401
from powerful_de import POWERFUL as DE_POW
# UK
ns_uk = {}
code_uk = (BOX/'powerful_uk.py').read_text(encoding='utf-8')
code_uk = code_uk.replace('from expand import expand as E', 'E = expand')
exec(compile((BOX/'expand.py').read_text(encoding='utf-8'), 'expand.py', 'exec'), ns_uk)
expand_fn = ns_uk['expand']
ns_uk['E'] = expand_fn
ns_uk['expand'] = expand_fn
exec(compile(code_uk, 'powerful_uk.py', 'exec'), ns_uk)
UK_POW = ns_uk['POWERFUL']

from powerful_bulk_cn import CN as CN_POW
from powerful_us_es_it import US as US_POW, ES as ES_POW, IT as IT_POW
from powerful_ru import RU as RU_POW

ROOT = Path('/Users/john/projects/germany-guide')
# Allow running on box with mirrored path
if not ROOT.exists():
    ROOT = Path('/workspace/germany-guide')

OUT = ROOT / 'js'

CITY_LIFE = {
  'de': ('js/city-life.js', 'GG_FAMILY_NAMES', 'family-names.js', 'DE'),
  'cn': ('js/china-city-life.js', 'GG_CN_FAMILY_NAMES', 'china-family-names.js', 'CN'),
  'us': ('js/us-city-life.js', 'GG_US_FAMILY_NAMES', 'us-family-names.js', 'US'),
  'es': ('js/es-city-life.js', 'GG_ES_FAMILY_NAMES', 'es-family-names.js', 'ES'),
  'it': ('js/it-city-life.js', 'GG_IT_FAMILY_NAMES', 'it-family-names.js', 'IT'),
  'ru': ('js/ru-city-life.js', 'GG_RU_FAMILY_NAMES', 'ru-family-names.js', 'RU'),
  'uk': ('js/uk-city-life.js', 'GG_UK_FAMILY_NAMES', 'uk-family-names.js', 'UK'),
}

POW = {
  'de': DE_POW, 'cn': CN_POW, 'us': US_POW, 'es': ES_POW, 'it': IT_POW, 'ru': RU_POW, 'uk': UK_POW,
}

VOCAB = [
  {"de": "der Familienname", "en": "family name / surname"},
  {"de": "die Herkunft", "en": "origin / etymology"},
  {"de": "die Häufigkeit", "en": "frequency"},
  {"de": "die Dynastie", "en": "dynasty"},
]

def city_ids(rel):
    text = (ROOT/rel).read_text(encoding='utf-8')
    return re.findall(r'^  "([a-z0-9_-]+)"\s*:\s*\{', text, re.M)

def city_label(cid):
    return cid.replace('-', ' ').replace('_', ' ').title()

def popular_for(country, cid):
    if country == 'de':
        return copy.deepcopy(S.DE_NATIONAL)
    if country == 'cn':
        p = copy.deepcopy(S.CN_NATIONAL)
        if cid in ('hongkong', 'macau', 'taipei'):
            p['scopeLabelDe'] = 'Landesweite chinesische Nachnamenshäufigkeit (Orientierung). Hongkong/Macau/Taiwan haben eigene amtliche Statistiken; hier keine erfundene Stadt-Top-10.'
            p['scopeLabelEn'] = 'Nationwide Chinese surname frequencies (orientation). Hong Kong/Macao/Taiwan have their own official statistics; no invented city top-10 here.'
            p['noteDe'] = 'Der MPS-Bericht 2020 gilt für das Festland-Haushaltsregister; für SARs/Taiwan nur als Vergleichsrahmen genutzt.'
            p['noteEn'] = 'The 2020 MPS report covers mainland household registration; for SARs/Taiwan it is used only as a comparison frame.'
        return p
    if country == 'us':
        return copy.deepcopy(S.US_NATIONAL)
    if country == 'es':
        return copy.deepcopy(S.ES_NATIONAL)
    if country == 'it':
        return copy.deepcopy(S.IT_NATIONAL)
    if country == 'ru':
        return copy.deepcopy(S.RU_NATIONAL)
    if country == 'uk':
        if cid in ('edinburgh', 'glasgow'):
            return copy.deepcopy(S.UK_SCOTLAND)
        if cid == 'belfast':
            return copy.deepcopy(S.UK_NI)
        if cid == 'cardiff':
            return copy.deepcopy(S.UK_WALES)
        return copy.deepcopy(S.UK_ENG_WALES)
    raise KeyError(country)

def leads(country, city):
    table = {
      'de': (
        f"In {city} — wie in ganz Deutschland — dominieren in belegten bundesweiten Listen berufsständische Namen wie Müller oder Schmidt. Eine amtliche Top-10 nur für diese Stadt liegt hier nicht vor; gezeigt wird die nationale Häufigkeit, ergänzt um einflussreiche Familien mit klarem Stadtbezug.",
        f"In {city} — as across Germany — sourced nationwide lists are dominated by occupational names such as Müller or Schmidt. An official top-10 for this city alone is not available here; we show national frequencies plus influential families with a clear city link.",
      ),
      'cn': (
        f"Für {city} liegt selten eine öffentlich belegte städtische Nachnamen-Top-10 vor. Dieser Abschnitt zeigt die landesweite 2020er Rangliste (Festland-Haushaltsregister) und nennt einflussreiche Familien/Dynastien mit dokumentiertem Stadt- oder Regionsbezug.",
        f"For {city}, a published city-only surname top-10 is rarely available. This section shows the 2020 nationwide ranking (mainland household registration) and names influential families/dynasties with a documented city or regional link.",
      ),
      'us': (
        f"US-Städte veröffentlichen selten eine eigene amtliche Nachnamen-Top-10. Für {city} zeigen wir die nationalen Häufigkeiten des U.S. Census 2010 und nennen einflussreiche oder vermögende Familien mit echtem Stadt- oder Hauptstadtbezug.",
        f"US cities rarely publish an official city surname top-10. For {city} we show U.S. Census 2010 national frequencies and name powerful or wealthy families with a real city or capital-city link.",
      ),
      'es': (
        f"Für {city} zeigt dieser Abschnitt die INE-landesweite Häufigkeit der ersten Nachnamen (Einwohner 2025) — keinen Stadtzensus — sowie einflussreiche Häuser mit dokumentiertem Stadt- oder Regionalbezug.",
        f"For {city} this section shows INE nationwide first-surname frequencies (residents 2025) — not a city census — plus influential houses with a documented city or regional link.",
      ),
      'it': (
        f"Für {city} liegt die landesweite Cognomix-Häufigkeitsliste vor (klar als Nicht-Stadtzensus gekennzeichnet), ergänzt um dokumentierte einflussreiche Familien der Stadt/Region.",
        f"For {city} the nationwide Cognomix frequency list is shown (clearly labelled as not a city census), plus documented influential families of the city/region.",
      ),
      'ru': (
        f"Für {city} gibt es keinen einheitlichen Rosstat-Stadt-Top-10. Gezeigt wird die landesweit häufig zitierte Reihenfolge; einflussreiche Häuser erscheinen nur bei belegtem Stadt-/Regionsbezug.",
        f"For {city} there is no uniform Rosstat city top-10. We show the nationally often-cited order; influential houses appear only with a documented city/regional link.",
      ),
      'uk': (
        f"Für {city} nutzen wir eine nationale bzw. nationspezifische Nachnamensreihenfolge — nicht als Stadtzensus — und ergänzen dokumentierte einflussreiche Familien der Stadt.",
        f"For {city} we use a national or nation-specific surname order — not as a city census — plus documented influential families of the city.",
      ),
    }
    return table[country]

def sent_count(text):
    if not text:
        return 0
    parts = re.split(r'(?<=[.!?。])\s+', text.strip())
    parts = [p for p in parts if p]
    return len(parts)

def emit_country(code):
    rel, glob, out_name, _ = CITY_LIFE[code]
    ids = city_ids(rel)
    powmap = POW[code]
    data = {}
    stats = {'cities': 0, 'with10': 0, 'with5pow': 0, 'powlt5': 0, 'low_sent': []}
    for cid in ids:
        city = city_label(cid)
        pop = popular_for(code, cid)
        # strip helper keys not needed in JS? keep all
        powerful = powmap.get(cid, [])
        # serialize powerful
        pow_out = []
        for pf in powerful:
            about_de = pf.get('aboutDe', '')
            about_en = pf.get('aboutEn', '')
            if sent_count(about_de) < 2 or sent_count(about_en) < 2:
                stats['low_sent'].append((code, cid, pf.get('name'), sent_count(about_de), sent_count(about_en)))
            pow_out.append(pf)
        lead_de, lead_en = leads(code, city)
        entry = {
            'leadDe': lead_de,
            'leadEn': lead_en,
            'popular': pop,
            'powerful': pow_out,
            'vocab': VOCAB,
        }
        if len(pow_out) < 5:
            entry['powerfulNoteDe'] = f"Für {city} sind hier {len(pow_out)} besonders gut belegte Häuser hinterlegt; eine amtliche Top-5-Vermögensliste existiert nicht."
            entry['powerfulNoteEn'] = f"For {city}, {len(pow_out)} especially well-documented houses are stored here; no official top-5 wealth list exists."
            stats['powlt5'] += 1
        else:
            stats['with5pow'] += 1
        if len(pop.get('names') or []) >= 10:
            stats['with10'] += 1
        data[cid] = entry
        stats['cities'] += 1
        if cid not in powmap:
            print('MISSING POWERFUL', code, cid)

    js = "/* Germany Guide – family name analysis (sourced popularity + curated powerful families). */\n"
    js += "(function () {\n  'use strict';\n  window." + CITY_LIFE[code][1] + " = "
    js += json.dumps(data, ensure_ascii=False, indent=2)
    js += ";\n})();\n"
    out_path = OUT / out_name
    out_path.write_text(js, encoding='utf-8')
    print(code, 'wrote', out_path, 'cities', stats['cities'], 'top10', stats['with10'], 'pow5', stats['with5pow'], 'pow<5', stats['powlt5'], 'low_sent', len(stats['low_sent']))
    if stats['low_sent'][:5]:
        print('  sample low', stats['low_sent'][:5])
    return stats

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    all_stats = {}
    for code in CITY_LIFE:
        all_stats[code] = emit_country(code)
    # empty world placeholder not required (world has no cities)
    print('DONE')
    return all_stats

if __name__ == '__main__':
    main()
