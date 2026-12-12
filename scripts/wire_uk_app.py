from pathlib import Path
ROOT = Path('/workspace/germany-guide')
app_path = ROOT / 'js/app.js'
app = app_path.read_text()
uk_meta = '''    uk: {
      id: 'uk', mapId: 'uk-map', flagClass: 'flag-uk',
      titleHtml: 'UK Guide <span class="de-title">· Vereinigtes Königreich entdecken</span>',
      taglineHtml: '<span lang="de">Interaktive Lernkarte · 12 Regionen · 14 Städte · Gespräche A1–C2 (Deutsch lernen)</span><br><span class="en">Interactive learning map · 12 regions · 14 cities · conversations A1–C2 (learn German)</span>',
      hintHtml: '👆 <span lang="de">Klicken Sie auf eine <strong>Region</strong> oder einen <strong>Städtepunkt</strong>.</span><br><span class="en">Click a <strong>region</strong> or a <strong>city dot</strong>.</span>',
      legendCity: 'Stadt · City',
      mapHeadingHtml: 'Karte des Vereinigten Königreichs <span class="muted">· Map of the United Kingdom</span>',
      legendBoxHtml: '<p class="legend-title"><span lang="de">Nachbarn und Meere</span> · Neighbouring countries and seas</p><p class="legend-body">Irland · Ireland · Frankreich · France · Belgien · Belgium · Niederlande · Netherlands · Nordsee · North Sea · Irische See · Irish Sea · Atlantik · Atlantic Ocean · Ärmelkanal · English Channel</p><p class="legend-title"><span lang="de">12 Regionen</span> · 12 regions</p><p class="legend-body">Neun englische Regionen (ITL1) plus Schottland, Wales und Nordirland — aus Natural Earth Admin-1 zusammengeführt; Shetland/Orkney als Einsatz · Nine English ITL1 regions plus Scotland, Wales and Northern Ireland — dissolved from Natural Earth Admin-1; Shetland/Orkney as inset</p>',
      regionWordDe: 'Region', regionWordEn: 'region',
      stateOrder: ['GB-NE','GB-NW','GB-YH','GB-EM','GB-WM','GB-EE','GB-LN','GB-SE','GB-SW','GB-SCT','GB-WLS','GB-NIR'],
      dataKey: 'GG_UK_DATA', lifeKey: 'GG_UK_CITY_LIFE', famousKey: 'GG_UK_FAMOUS_PEOPLE'
    },
'''
if "id: 'uk'" not in app:
    app = app.replace('    world: {\n', uk_meta + '    world: {\n')
    print('meta')
app = app.replace(
    "['germany-map','china-map','usa-map','spain-map','italy-map','russia-map','world-map']",
    "['germany-map','china-map','usa-map','spain-map','italy-map','russia-map','uk-map','world-map']",
)
repls = [
 ('Sechs Lernländer</span> · Six learning countries','Sieben Lernländer</span> · Seven learning countries'),
 ('sechs Lernländer hervorgehoben','sieben Lernländer hervorgehoben'),
 ('six learning countries highlighted','seven learning countries highlighted'),
 ('3D-Weltkugel · sechs Lernländer','3D-Weltkugel · sieben Lernländer'),
 ('3D world globe · six learning countries','3D world globe · seven learning countries'),
 ('sechs hervorgehobenen Länder','sieben hervorgehobenen Länder'),
 ('six highlighted countries','seven highlighted countries'),
]
for a,b in repls:
    app = app.replace(a,b)
if 'Vereinigtes Königreich · UK' not in app:
    app = app.replace(
        '<li><span class="swatch" style="background:#756890"></span> Russland · Russia</li></ul>',
        '<li><span class="swatch" style="background:#756890"></span> Russland · Russia</li><li><span class="swatch" style="background:#6b7f9c"></span> Vereinigtes Königreich · UK</li></ul>',
    )
    print('swatch')
app = app.replace(
    '🇩🇪🇨🇳🇺🇸🇪🇸🇮🇹🇷🇺 <span lang="de">Hervorgehoben</span> <span class="en">· Highlighted</span>: Deutschland, China, USA, Spanien, Italien, Russland',
    '🇩🇪🇨🇳🇺🇸🇪🇸🇮🇹🇷🇺🇬🇧 <span lang="de">Hervorgehoben</span> <span class="en">· Highlighted</span>: Deutschland, China, USA, Spanien, Italien, Russland, UK',
)
if 'data-jump-country="uk"' not in app:
    old = (
        '<button type="button" class="chip" data-jump-country="ru"><span lang="de">Russland</span> <span class="small">· Russia</span></button>'
        + chr(10) + '        </div></section>'
    )
    new = (
        '<button type="button" class="chip" data-jump-country="ru"><span lang="de">Russland</span> <span class="small">· Russia</span></button>'
        + chr(10) + '        <button type="button" class="chip" data-jump-country="uk"><span lang="de">Vereinigtes Königreich</span> <span class="small">· UK</span></button>'
        + chr(10) + '        </div></section>'
    )
    assert old in app
    app = app.replace(old, new, 1)
    print('chip')
if "uk: ['Vereinigtes Königreich entdecken" not in app:
    app = app.replace(
        "ru: ['Russland entdecken, Ort für Ort', 'Explore Russia, one place at a time']\n    }",
        "ru: ['Russland entdecken, Ort für Ort', 'Explore Russia, one place at a time'],\n      uk: ['Vereinigtes Königreich entdecken, Ort für Ort', 'Explore the United Kingdom, one place at a time']\n    }",
    )
    app = app.replace(
        "ru: ['Die Föderationssubjekte', 'The federal subjects']\n    }",
        "ru: ['Die Föderationssubjekte', 'The federal subjects'],\n      uk: ['Die 12 Regionen', 'The 12 regions']\n    }",
    )
    print('titles')
app_path.write_text(app)
print('app', 'GG_UK_DATA' in app, "id: 'uk'" in app)

gp = ROOT / 'js/world-globe.js'
g = gp.read_text()
if 'GBR:' not in g:
    g = g.replace(
        "    RUS: { country: 'ru', de: 'Russland', en: 'Russia', color: '#756890' }",
        "    RUS: { country: 'ru', de: 'Russland', en: 'Russia', color: '#756890' },\n    GBR: { country: 'uk', de: 'Vereinigtes Königreich', en: 'United Kingdom', color: '#6b7f9c' }",
    )
if 'GBR: [' not in g:
    g = g.replace('        RUS: [95, 62]', '        RUS: [95, 62],\n        GBR: [-2.5, 54.2]')
g = g.replace("var codes = ['DEU', 'ITA', 'ESP', 'CHN', 'USA', 'RUS'];", "var codes = ['DEU', 'ITA', 'ESP', 'GBR', 'CHN', 'USA', 'RUS'];")
g = g.replace(
    "var pad = (code === 'DEU' || code === 'ITA' || code === 'ESP') ? 18 : 12;",
    "var pad = (code === 'DEU' || code === 'ITA' || code === 'ESP' || code === 'GBR') ? 18 : 12;",
)
gp.write_text(g)
print('globe', 'GBR:' in g)

cp = ROOT / 'css/styles.css'
c = cp.read_text()
if 'flag-uk' not in c:
    c += chr(10) + '.flag-stripe.flag-uk span:nth-child(1) { background: #012169; }' + chr(10)
    c += '.flag-stripe.flag-uk span:nth-child(2) { background: #ffffff; }' + chr(10)
    c += '.flag-stripe.flag-uk span:nth-child(3) { background: #c8102e; }' + chr(10)
    cp.write_text(c)
    print('css')
print('DONE')
