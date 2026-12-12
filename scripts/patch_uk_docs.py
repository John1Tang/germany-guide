from pathlib import Path
p = Path('/workspace/germany-guide/docs/README.md')
t = p.read_text()
t = t.replace(
  'China, United States, Spain, Italy, and Russia maps plus the country switcher (World + six learning countries).',
  'China, United States, Spain, Italy, Russia, and United Kingdom maps plus the country switcher (World + seven learning countries).'
)
if '08-uk.md' not in t:
    t = t.replace(
      '| [07-russia.md](07-russia.md) | Russia federal-subject map, disputed-territory note, gaps |',
      '| [07-russia.md](07-russia.md) | Russia federal-subject map, disputed-territory note, gaps |\n| [08-uk.md](08-uk.md) | United Kingdom 12-region map, cities, gaps |'
    )
t = t.replace(
  '**China**, the **United States**, **Spain**, **Italy**, and **Russia**.',
  '**China**, the **United States**, **Spain**, **Italy**, **Russia**, and the **United Kingdom**.'
)
t = t.replace(
  'Welt · World · Deutschland · Germany · China · China · USA · United States · Spanien · Spain · Italien · Italy · Russland · Russia',
  'Welt · World · Deutschland · Germany · China · China · USA · United States · Spanien · Spain · Italien · Italy · Russland · Russia · Vereinigtes Königreich · UK'
)
if 'uk-*.js' not in t:
    t = t.replace(
      'Separate data packs: `js/es-*.js`, `js/it-*.js`, `js/ru-*.js` (same pattern as `china-*.js` / `us-*.js`)',
      'Separate data packs: `js/es-*.js`, `js/it-*.js`, `js/ru-*.js`, `js/uk-*.js` (same pattern as `china-*.js` / `us-*.js`)'
    )
p.write_text(t)
print('readme ok', '08-uk.md' in t)
f = Path('/workspace/germany-guide/docs/06-files-and-data.md')
ft = f.read_text()
if 'uk-data.js' not in ft:
    ft = ft.replace(
      '| `js/ru-data.js` / `ru-city-life.js` / `ru-famous-people.js` | Russia packs (`GG_RU_*`) |',
      '| `js/ru-data.js` / `ru-city-life.js` / `ru-famous-people.js` | Russia packs (`GG_RU_*`) |\n| `js/uk-data.js` / `uk-city-life.js` / `uk-famous-people.js` | UK packs (`GG_UK_*`) |'
    )
    ft = ft.replace('World + 6 learning countries', 'World + 7 learning countries')
    f.write_text(ft)
    print('06 ok')
