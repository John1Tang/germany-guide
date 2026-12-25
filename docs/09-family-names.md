# 09 – Family name analysis

← [UK](08-uk.md) · [Docs index](README.md)

Data files (offline, no CDN):

| Country | File | Global |
| --- | --- | --- |
| Germany | `js/family-names.js` | `GG_FAMILY_NAMES` |
| China | `js/china-family-names.js` | `GG_CN_FAMILY_NAMES` |
| United States | `js/us-family-names.js` | `GG_US_FAMILY_NAMES` |
| Spain | `js/es-family-names.js` | `GG_ES_FAMILY_NAMES` |
| Italy | `js/it-family-names.js` | `GG_IT_FAMILY_NAMES` |
| Russia | `js/ru-family-names.js` | `GG_RU_FAMILY_NAMES` |
| United Kingdom | `js/uk-family-names.js` | `GG_UK_FAMILY_NAMES` |

Rendered by `renderFamilyNames()` in `js/app.js` inside `renderCityLife()`, after education and before the famous-people band. Jump nav label: **Familiennamen · Family names** (`#life-family`).

## Section contents (each city)

1. **Briefing** — bilingual lead explaining that city-level official top-10 lists are usually unavailable.
2. **Most common family names** — top 10 when a sourced national/regional list exists; bar chart only when the source publishes real counts.
3. **Powerful / wealthy families** — up to 5 documented houses with a real city or immediate-region link; each entry has origin + ≥2 sentences in German and English.
4. **Vocabulary** strip.

## Popularity sources (scope labelled in UI)

| Area | Source | Scope |
| --- | --- | --- |
| Germany | Digitales Familiennamenwörterbuch (DFD) telephone entries, via Akademie Mainz / dpa summary | **National** (not city) |
| China mainland | MPS 《二〇二〇年全国姓名报告》 (gov.cn archive) | **National** household register |
| United States | U.S. Census Bureau Frequently Occurring Surnames **2010** | **National** |
| Spain | INE Infografía Apellidos 2025 (residents 1 Jan 2025) | **National** first surname |
| Italy | Cognomix top cognomi (family counts) | **National** |
| Russia | Commonly cited national frequency order (onomastic overviews) | **National** (no Rosstat city top-10) |
| UK | England & Wales / Scotland / Wales / Northern Ireland commonly cited orders | **Nation-level**, not city |

City-level top-10 surname censuses are generally not published; the UI states the scope explicitly in both languages. No invented percentages or counts.

## Powerful families

Curated from standard historical references (noble houses, merchant dynasties, industrial families, institutional elites). Entries require a documented city/regional link. Build helpers live under `scripts/family_names/` (`emit_family_names.py`, `sources.py`, `powerful_*.py`).

## Coverage (at section introduction)

| Country | Cities | Top-10 lists | With 5 powerful houses |
| --- | ---: | ---: | ---: |
| Germany | 19 | 19 national | 19 |
| China | 35 | 35 national (SARs/Taiwan labelled as orientation) | 35 |
| United States | 54 | 54 national | 54 |
| Spain | 19 | 19 national | 19 |
| Italy | 20 | 20 national | 20 |
| Russia | 85 | 85 national | 85 |
| United Kingdom | 14 | 14 nation-specific | 14 |

## Offline rule

All data is embedded in the JS files. Opening the site from `file://` does not fetch live surname APIs.
