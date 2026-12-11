# 05 – Famous people band

← [City-life sections](04-city-life-sections.md) · [Docs index](README.md) · Next: [Files & data](06-files-and-data.md)

Data: **`js/famous-people.js`** → `window.GG_FAMOUS_PEOPLE`.  
UI: `#famous-band` in `index.html`, filled by `renderFamousPeople()` in `js/app.js` when a **city** is selected. Hidden for states.

## Layout & ordering

- Full-width band **under** the map + panel row.
- Timeline broken into **50-year spans** (`start`–`end`), e.g. 1950–1999, 2000–2026.
- Display order is **newest first** (spans reversed at render time).
- Each city object includes `startYear`, bilingual `leadDe` / `leadEn`, a shared `vocab` strip, `fieldCounts`, and `spans[]`.

### Person object (inside `spans[].people[]`)

| Field | Meaning |
| --- | --- |
| `name` | Display name |
| `years` | Life / activity year string |
| `field` | `science` | `art` | `politics` | `military` |
| `link` | `born` or `lived` (how the person connects to the city) |
| `aboutDe` / `aboutEn` | Bilingual intros (target length **100–150 words**; current English intros fall in that band) |
| `source` | Citation URL (typically Wikipedia) |
| `img` | Local portrait under `images/famous/…`, or `null` |

## Field filter tags

Directly **above the timeline**:

| Tag key | German label | English label | Default |
| --- | --- | --- | :---: |
| `science` | Wissenschaft / Mathematik | Science / mathematics | **yes** |
| `art` | Kunst | Art | |
| `politics` | Politik | Politics | |
| `military` | Militär | Military | |

Behaviour (`app.js`):

- **Single-select** buttons (`aria-pressed`); default filter variable `famousFieldFilter = 'science'`.
- Filtering copies spans and keeps people with `p.field === selectedField` — stored data is not mutated.
- “By field” bar chart always shows all four `fieldCounts`.
- “People per occupied span” chart uses **only the selected field** and drops empty spans.
- If a city has **zero** people in the selected field, a bilingual empty-state message is shown (e.g. Saarbrücken + science).

## Counts (from `famous-people.js` at documentation time)

| Metric | Value |
| --- | ---: |
| Cities with timelines | 19 |
| Total person entries | **454** |
| Science / math | 92 |
| Art | 147 |
| Politics | 206 |
| Military | 9 |
| Portraits present (`img` set) | 295 |
| Missing portraits (`img` null) | 159 |

People per city (all fields): Berlin 47 · Hamburg 30 · Munich 32 · Cologne 27 · Frankfurt 25 · Dresden 21 · Leipzig 22 · Stuttgart 24 · Bremen 21 · Nuremberg 25 · Düsseldorf 22 · Hanover 19 · Potsdam 21 · Mainz 19 · Saarbrücken 18 · Magdeburg 19 · Kiel 19 · Erfurt 19 · Schwerin 24.

## Known gaps (documented, not fixed here)

These were already reported to John during the famous-people work; this outline only records them:

1. **Empty newest period for a selected field**  
   Spans are still laid out newest-first. With the default **science** filter, many cities’ **2000–2026** span has people overall but **no science** entries, so the top of the timeline can look empty or show an empty-field notice until you scroll to older science spans. Example called out in product chat: Berlin opens on 2000–2026 with no science cards there; Saarbrücken has **zero** science people at all.

2. **Leftover Wikipedia-style intro artifacts**  
   Intros were expanded from Wikipedia leads. Some entries may still read like pasted encyclopedia text (boilerplate “lived and worked in …”, dense lead sentences). Treat cleanup as unfinished editorial work.

3. **Density rule not met everywhere**  
   The learning goal was roughly **≥3 people per 50-year span** where history allows. Many spans still have **0** or only **1–2** verified names (about **110** spans currently have 1–2 people). Early centuries are especially sparse; the city leads already warn that gaps are marked honestly.

4. **Some portraits are wrong or missing**  
   Portrait download/repair scripts exist under `scripts/`, and `images/famous/` holds hundreds of files, but mismatches and `img: null` entries remain. Do not assume every face matches the person card without checking.

5. **`fieldCounts` edge cases**  
   A few cities store `military: 0` (or similar) in `fieldCounts` even when the live tallies omit a zero key; the UI treats missing counts as 0 when building the field chart.

## Build / repair scripts (not runtime)

See [06-files-and-data.md](06-files-and-data.md) for `build_famous_people.py`, `famous_people_seed.py`, `famous_people_extra.py`, `expand_famous_intros.py`, `repair_famous_intros.py`, and screenshot helpers. The shipped site only needs the generated `js/famous-people.js` plus local images.
