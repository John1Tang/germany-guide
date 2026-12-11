# China + USA maps finish (2026-12-09)

## Built
- Top-left country switcher: Deutschland · Germany / China · China / USA · United States
- Default remains Germany; hash: legacy `#city=munich` stays DE; multi-country `#country=cn&city=beijing`
- China map: 34 regions (31 mainland provincial-level + Taiwan + Hong Kong + Macau), 35 cities
- USA map: 51 regions (50 states + DC), 54 cities (capitals + DC + NYC/LA/Chicago); AK/HI insets
- Separate data packs: `js/china-*.js`, `js/us-*.js`
- City sections for CN/US: culture, politics (structure diagram, no invented elections), population (CN ethnic groups / US Census race-ethnicity where sourced), housing (honest unavailable notes), education path diagram, famous-people band with field tags default science
- Dialogues remain German+English, set in each place
- Screenshots: `build-notes/screenshots-countries/`

## Gaps
- Most CN/US Wikimedia images not yet downloaded (onerror hides broken thumbs); key streets for Beijing/Shanghai/HK/Guangzhou/NYC/LA/DC/Chicago + some sights present
- Housing prices: not sourced for CN/US cities (explicit unavailable notes)
- Census race/ethnicity charts only for NYC, LA, Chicago, Washington DC; other US cities note QuickFacts
- China ethnicity charts use 2020 province/municipality NBS table (not city-level); TW/HK/MO marked unavailable in that table
- Famous people: curated real figures for major cities only; many capitals have empty science spans by design
- Generic bios for less-documented figures avoid invented anecdotes

## Mac sync
- Extracted tarball into `/Users/john/projects/germany-guide` without deleting `docs/`
- Checksums matched for index.html and app.js (and china/us data sizes match)
