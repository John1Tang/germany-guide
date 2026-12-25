# 06 – Files, data shapes, sourcing

← [Famous people](05-famous-people.md) · [Docs index](README.md)

## Runtime file map

| Path | Purpose |
| --- | --- |
| `index.html` | Page shell; **embedded SVG map**; `#panel`; `#famous-band`; script tags |
| `css/styles.css` | All styling (no external fonts/CDNs) |
| `js/data.js` | `window.GG_DATA` – states & cities: sights, food, streetView, conversations |
| `js/city-life.js` | `window.GG_CITY_LIFE` – five city-life sections |
| `js/famous-people.js` | `window.GG_FAMOUS_PEOPLE` – timelines |
| `js/china-data.js` / `china-city-life.js` / `china-famous-people.js` | China packs |
| `js/us-data.js` / `us-city-life.js` / `us-famous-people.js` | USA packs |
| `js/es-data.js` / `es-city-life.js` / `es-famous-people.js` | Spain packs (`GG_ES_*`) |
| `js/it-data.js` / `it-city-life.js` / `it-famous-people.js` | Italy packs (`GG_IT_*`) |
| `js/ru-data.js` / `ru-city-life.js` / `ru-famous-people.js` | Russia packs (`GG_RU_*`) |
| `js/uk-data.js` / `uk-city-life.js` / `uk-famous-people.js` | UK packs (`GG_UK_*`) |
| `js/app.js` | Interaction, rendering, speech, hash, field filter, country switcher (World + 7 learning countries) |
| `images/` | Local photos (offline) |
| `images/ATTRIBUTION.md` | Wikimedia Commons source, license, author per file |
| `images/mapping.json` | Helper map from logical food/sight keys → local paths (used by fetch/patch tooling) |
| `README.md` | End-user oriented project readme |
| `docs/` | This implementation outline |

`build-notes/` holds working notes, wiki caches, and screenshots from development; it is **not** required to open the site.

## Image folders (approximate file counts at documentation time)

| Folder | Role | ~Files |
| --- | --- | ---: |
| `images/food/` | Dish photos | 68 |
| `images/sights/` | Landmark photos | 131 |
| `images/streets/` | One street-view image per city | 19 |
| `images/culture/` | City-life culture | 19 |
| `images/politics/` | City-life politics | 19 |
| `images/people/` | Population section | 19 |
| `images/housing/` | Housing section | 19 |
| `images/education/` | Education section | 19 |
| `images/famous/` | Portraits | 313 |

Licenses are typically CC0 / Public Domain / CC BY / CC BY-SA — see `images/ATTRIBUTION.md` (hundreds of rows).

## Data shapes (key fields)

### `GG_DATA.states["DE-XX"]`
`name`, `nameEn`, `capital`, `tagline`, `taglineDe`, `sights[]`, `food[]`, `conversations{A1…C2}`.

### `GG_DATA.cities["slug"]`
Same content fields as states **plus** `state` (parent code) and `streetView{img,title,titleEn,briefing,briefingDe}`.  
No city-life or famous-people blobs here — those live in the other two JS files, keyed by the same city slug.

### Conversation level
`{ title, titleEn, lines:[{who,de,en}], vocab:[{de,en}] }`.

### `GG_CITY_LIFE["slug"]`
Keys: `culture`, `politics`, `people`, `housing`, `education` — see [04](04-city-life-sections.md).

### `GG_FAMOUS_PEOPLE["slug"]`
`cityDe`, `cityEn`, `startYear`, `leadDe`, `leadEn`, `vocab[]`, `fieldCounts{science,art,politics,military}`, `spans[{start,end,people[{name,years,field,link,aboutDe,aboutEn,source,img}]}]`.  
See [05](05-famous-people.md).

## Scripts (authoring / rebuild — not loaded by the browser)

| Script | Role |
| --- | --- |
| `scripts/fetch_and_patch.py` | Download Commons images; patch `data.js` paths |
| `scripts/fix_images.py` / `fill_missing_images.py` / `replace_life_images.py` / `replace_gg12_bad_photos.py` | Image QA / replacement |
| `scripts/build_city_life.py` + `city_life_content.py` + `city_life_sources.py` | Generate `city-life.js` + section photos |
| `scripts/famous_people_seed.py` / `famous_people_extra.py` / `build_famous_people.py` | Curate & generate famous-people data + portraits |
| `scripts/expand_famous_intros.py` / `repair_famous_intros.py` | Grow/repair 100–150 word intros from Wikipedia caches |
| `scripts/gen-levels.js`, `build-unique-levels.js`, `packs-cities*.js`, `rewrite-c1-c2.js` | Conversation level authoring helpers |
| `scripts/screenshot_*.py` | Playwright screenshot checks |

Supporting JSON/text under `scripts/` (`levels-a2-c2.json`, `note_de.json`, logs, etc.) feed those tools.

## How content was sourced

| Kind | Approach |
| --- | --- |
| Map boundaries | Natural Earth (public domain), projected and inlined as SVG |
| Sights & dishes | Well-known regional associations; photos from **Wikimedia Commons** with attribution |
| Street briefings | Curated bilingual copy + Commons street/plaza photos |
| Dialogues | **Original** German/English written for the site at CEFR-style levels A1–C2 |
| City-life numbers | Published stats (Destatis / city statistical offices, official election summaries, Immowelt, ImmoScout24, etc.) copied into JS with source URL/year/scope |
| Famous people | Curated lists tied to each city; bios expanded from Wikipedia; portraits from Commons when available |

## Offline constraint

- Opening `index.html` must work **without network access**.
- No runtime calls to Wikipedia, Immowelt, or tile servers.
- All learner-facing assets are local files under the repo.
- Rebuild scripts **do** use the network when regenerating data/images; that is an authoring step, not part of the learning UX.

## Related reading

- [01-overview.md](01-overview.md) – product purpose & architecture  
- [02-map.md](02-map.md) – SVG layers  
- [03-place-content.md](03-place-content.md) – panel content  
- [04-city-life-sections.md](04-city-life-sections.md) – five city sections  
- [05-famous-people.md](05-famous-people.md) – timeline + known gaps

### Spain / Italy authoring (2026-12-10)

| Script / artefact | Role |
| --- | --- |
| `scripts/build_spain_map.py` | Spain SVG + Canary inset → `build-notes/countries/spain_map.svg` |
| `scripts/build_italy_map.py` | Italy SVG → `build-notes/countries/italy_map.svg` |
| `build-notes/countries/es_admin1.geojson` / `it_admin1.geojson` | Dissolved Natural Earth provinces |
| `build-notes/countries/spain_seed.json` / `italy_seed.json` | Sights, food, streets, famous seeds |
| `images/es/` / `images/it/` | Offline streets, sights, food, city-life, famous portraits |


### Russia authoring (2026-12-11)

| Script / artefact | Role |
| --- | --- |
| `scripts/build_russia_map.py` | Russia SVG + Kaliningrad inset + Chukotka unwrap → `build-notes/countries/russia_map.svg` |
| `scripts/build_russia_packs.py` | Emit `js/ru-*.js` from capitals + curated/default content |
| `scripts/download_ru_images.py` | Wikimedia Commons downloads under `images/ru/` |
| `build-notes/countries/ru_admin1.geojson` | Natural Earth Admin-1 for Russia (85 subjects) |
| `build-notes/countries/ru_capitals.json` | Capitals / administrative centres |
| `images/ru/` | Offline streets, sights, food, city-life, famous portraits |
| Disputed territories | Crimea & Sevastopol included as Natural Earth places them; labelled disputed in UI/docs |

## Family names (2026-12)

Per-country `*-family-names.js` globals (`GG_*_FAMILY_NAMES`) power the city Familiennamen section. Details: [09-family-names.md](09-family-names.md).
