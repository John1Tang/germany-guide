# 04 – City-life sections

← [Place content](03-place-content.md) · [Docs index](README.md) · Next: [Famous people](05-famous-people.md)

Data: **`js/city-life.js`** → `window.GG_CITY_LIFE`.  
Rendered only for the **19 cities** by `renderCityLife()` in `js/app.js`.  
Build helpers (offline generation, not needed at runtime): `scripts/build_city_life.py`, `city_life_content.py`, `city_life_sources.py`.

## Jump navigation

Above the sections, a bilingual jump bar links to:

1. Kultur · Culture  
2. Politik · Politics  
3. Bevölkerung · People  
4. Wohnen · Housing  
5. Bildung · Education  
6. Familiennamen · Family names (see [09](09-family-names.md))
7. Berühmte Menschen · Famous people (scrolls to the full-width band; see [05](05-famous-people.md))

## 1. Mainstream culture & subculture (`culture`)

| Field | Role |
| --- | --- |
| `leadDe` / `leadEn` | City cultural overview |
| `mainstreamDe` / `mainstreamEn` | Mainstream institutions / events |
| `subDe` / `subEn` | Subculture / scenes |
| `img` | `images/culture/<city>.jpg` |
| `vocab` | Small bilingual strip |

UI: photo + two cards (Mainstream / Subkultur).

## 2. Politics (`politics`)

| Field | Role |
| --- | --- |
| `electionLabelDe` / `electionLabelEn` | Name of the election shown |
| `electionYear` | Year |
| `electionScope` | e.g. `state` (labelled in the UI) |
| `electionSrcName` / `electionSrcUrl` | Citation |
| `results[]` | `{ de, en, pct, color }` party vote shares → **bar chart** |
| `rulesDe` / `rulesEn` | Everyday rules / institutions for the city |
| `leaningDe` / `leaningEn` | Short reading of the result |
| `img` | `images/politics/<city>.jpg` |
| `vocab` | Party / election terms |

Figures are meant to track official / published state election results; the UI shows source links. Numbers change over time — treat the file as a snapshot.

## 3. Population composition (`people`)

**Nationality-based, not racial categories** (called out explicitly in the leads).

| Field | Role |
| --- | --- |
| `germanPct` / `foreignPct` | Share with / without German nationality |
| `year`, `scope` | e.g. city, 2024 |
| `srcName` / `srcUrl` | Citation |
| `groups[]` | Top origin countries `{ de, en, pct }` → bar chart when present |
| `groupsNote*` / `groupsSrc` | How to read the breakdown |
| `leadDe` / `leadEn` | Explanation including the “no race statistics” point |
| `img` | `images/people/<city>.jpg` |
| `vocab` | e.g. Staatsangehörigkeit, Ausländeranteil |

## 4. Housing (`housing`)

| Field | Role |
| --- | --- |
| `rentColdPerSqm` | Asking **Kaltmiete** €/m² |
| `rentSrc` | `{ name, year, url, noteDe, noteEn, scope }` |
| `nationalRentPerSqm` + `nationalRentSrc` | Germany-wide comparison bar |
| `buyAptPerSqm` / `buyHousePerSqm` | Asking purchase €/m² (house may be `null` for some cities) |
| `buySrc` | Purchase-price citation |
| `nationalBuyApt` / `nationalBuyHouse` | National comparison figures |
| `leadDe` / `leadEn` | Summary |
| `img` | `images/housing/<city>.jpg` |
| `vocab` | Kaltmiete, Warmmiete, etc. |

Typical sources referenced in data/README: Immowelt Mietkompass, ImmoScout24 WohnBarometer. Scope (city vs national) is labelled on charts. At documentation time every city had a rent figure and an apartment purchase figure; house €/m² was `null` for at least **Potsdam** and **Erfurt**.

## 5. Education (`education`)

| Field | Role |
| --- | --- |
| `leadDe` / `leadEn` | Local school / university picture |
| `noteDe` / `noteEn` | Practical tip (e.g. Kita registration) |
| `unis[]` | `{ de, en }` notable higher-ed institutions |
| `path[]` | Steps for the **education-path diagram** (Kita → primary → secondary → training/uni) |
| `sixYearPrimary` | `true` for Berlin & Potsdam (Brandenburg-style 6-year Grundschule); `false` elsewhere in the current data |
| `img` | `images/education/<city>.jpg` |
| `vocab` | Kita, Grundschule, Gymnasium, Universität |

`educationDiagram()` in `app.js` draws the path as a vertical stack; the arrow glyph is rotated 90° so it points down.

## Charts & diagrams

- Shared **`barChart()`** helper (party shares, nationality groups, rent/price comparisons, famous-people field/span counts).
- **Education path** diagram from `path[]`.
- Source lines rendered under figures via `lifeSource()`.

## Offline / sourcing rule

Numeric rates are generated into the JS file with source metadata. The learning site does **not** fetch live APIs when opened from `file://`. Refreshing figures means re-running the build scripts (see [06](06-files-and-data.md)) and keeping photos under `images/`.
