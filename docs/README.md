# Germany Guide – implementation docs

This folder outlines how the **Germany Guide** offline learning site is implemented today.

It started as the Germany map outline and now also documents the China, United States, Spain, Italy, Russia, and United Kingdom maps plus the country switcher (World + seven learning countries).

## Doc index

| File | Covers |
| --- | --- |
| [01-overview.md](01-overview.md) | Purpose, how to open, bilingual + speech model, high-level architecture |
| [02-map.md](02-map.md) | Embedded SVG map, Natural Earth data, 16 states, 19 cities, neighbours, projection |
| [03-place-content.md](03-place-content.md) | State vs city panels: sights, food, street view, A1–C2 conversations, vocabulary, play buttons |
| [04-city-life-sections.md](04-city-life-sections.md) | Five city-only sections in `js/city-life.js` (culture, politics, population, housing, education) |
| [05-famous-people.md](05-famous-people.md) | Full-width famous-people band, 50-year spans, field tags, known gaps |
| [06-files-and-data.md](06-files-and-data.md) | File map, image folders, attribution, data shapes, sourcing & offline constraint |
| [07-russia.md](07-russia.md) | Russia federal-subject map, disputed-territory note, gaps |
| [08-uk.md](08-uk.md) | United Kingdom 12-region map, cities, gaps |
| [09-family-names.md](09-family-names.md) | Family-name analysis for every city (popular top-10 + powerful families) |

## Short outline of the site

1. **`index.html`** – self-contained page with the Germany SVG map embedded inline (so `file://` works).
2. **Side panel** – click a state or city → bilingual sights, food, (cities only) street briefing, and levelled German conversations with speech buttons.
3. **City life block** (cities only) – five sourced sections with photos, bar charts, and an education-path diagram.
4. **Famous-people band** – full-width under the map+panel row; 50-year timeline, newest first; field filter defaulting to science/math.
5. **Data files** – `js/data.js`, `js/city-life.js`, `js/famous-people.js`; UI logic in `js/app.js`; styles in `css/styles.css`; photos under `images/`.

## Verified counts (from the JS data files)

| Item | Count |
| --- | ---: |
| Federal states (`GG_DATA.states`) | 16 |
| Clickable cities (`GG_DATA.cities`) | 19 |
| Places with A1–C2 conversations | 35 (16 states + 19 cities) |
| Cities with city-life sections | 19 |
| Cities with famous-people timelines | 19 |
| Famous-people entries (all fields) | 454 |
| Famous people by field | science 92 · art 147 · politics 206 · military 9 |

Counts were read from the code on the documentation date; regenerate locally if the data files change.

## Multi-country maps (2026-12-10, Russia 2026-12-11)

In addition to Germany, the site includes interactive maps for **China**, the **United States**, **Spain**, **Italy**, **Russia**, and the **United Kingdom**.

- Top-left switcher order: Welt · World · Deutschland · Germany · China · China · USA · United States · Spanien · Spain · Italien · Italy · Russland · Russia · Vereinigtes Königreich · UK
- Hash deep links: `#country=es&city=madrid`, `#country=it&city=roma`, `#country=ru&city=moscow` / `#country=russia&city=moscow` (legacy `#city=munich` stays Germany)
- Separate data packs: `js/es-*.js`, `js/it-*.js`, `js/ru-*.js`, `js/uk-*.js` (same pattern as `china-*.js` / `us-*.js`)
- See [02-map.md](02-map.md) and [06-files-and-data.md](06-files-and-data.md) for details.
