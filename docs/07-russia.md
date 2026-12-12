# 07 – Russia map pack

← [Docs index](README.md)

## Scope

- Switcher tag: **Russland · Russia** (after Italien · Italy; Welt · World stays first)
- Inline SVG `#russia-map`: 85 federal subjects, 85 capital/admin cities
- Data: `js/ru-data.js`, `js/ru-city-life.js`, `js/ru-famous-people.js`
- Images: `images/ru/`
- Hash: `#country=ru&city=moscow` or `#country=russia&city=moscow`
- World globe: Russia highlighted (`#9b5de5`); click opens Russia map; legend says six learning countries

## Boundaries

Source: Natural Earth 1:10m Admin-1 (`adm0_a3=RUS`). Nameless artefact `RU-X01~` dropped.

Antimeridian: Chukotka rings with longitude &lt; −20° are shifted +360° for a contiguous Far East.

Kaliningrad: inset, bottom-left.

Crimea (`UA-43`) and Sevastopol (`UA-40`): present in the Natural Earth Russia extract; labelled **umstritten / disputed**. Same Natural Earth choice as the world globe; not a political claim by this site.

## Content status (pass 3, 2026-12-11)

| Area | Status |
| --- | --- |
| Named sights | 255/255 cards use curated real names (no “centre / regional museum / park–riverfront” templates); ~13 sight photos still missing after strict Commons download |
| Street photos | Re-audited; Pskov replaced with street-level centre; Anadyr replaced; known aerial/wrong subjects cleared when found |
| Politics photos | Wrong-city / document / map / montage files cleared (e.g. Klintsy postcard, Hartberg-as-Magadan, Sakhalin-mislabeled-as-Saratov). Prefer empty over wrong |
| Food photos | Dish-correct files only; missing slots left empty (no stand-ins) |
| Culture / education | Sight- and region-anchored bilingual leads; major cities have hand-written culture/education notes |
| Famous people | 85/85 cities have ≥1 curated person; ~107 people; EN intros ~100–150 words; portraits when Commons allows |
| Politics charts | Still only verified party-list: Smolensk 2023, Bryansk 2024, Tula 2024 |
| Population charts | Ethnicity for 32 subject codes including Moscow federal city (Rosstat VPN-2020/2021 shares among those stating ethnicity; Wikipedia Moscow ethnic table citing census). Scope labelled |
| Housing charts | Moscow + Saint Petersburg show RUB charts (DOM.RF Q4 2025 monthly flat rent; Moscow also buy thsd RUB/m²). No invented FX |

## Remaining gaps

- ~13 named sights still lack a verified photo (left empty rather than wrong landmark).
- Most regional election charts still empty — only verified Wikipedia party-list tables kept.
- Many oblasts still lack ethnicity charts pending subject-level Rosstat rows.
- Housing charts only for Moscow / SPb where sourced RUB figures exist.
- Some city-life politics images remain empty after QA removed wrong-city files (Omsk, Kurgan, Kyzyl, …).
- Portrait slots empty when no clear freely licensed portrait exists.
- Culture text for smaller capitals is sight/region-anchored, not deep local reporting.

## Intentionally untouched blanks

- Guiyang chili fish, Xue Muqiao, Gonzalo de Berceo (other countries) — do not fill.

## Build scripts

- `scripts/build_russia_map.py`, `scripts/build_russia_packs.py`, `scripts/download_ru_images.py`, `scripts/enrich_russia_pass2.py`, `scripts/russia_pass3_fix.py`
- Sourced JSON under `build-notes/russia/` (`real_sights.json`, `ethnicity_sourced.json`, `elections_sourced.json`, `housing_sourced.json`, `pass3_download_report.json`)
