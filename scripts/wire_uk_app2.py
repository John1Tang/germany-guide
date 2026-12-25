from pathlib import Path
ROOT = Path('/workspace/germany-guide')
app_path = ROOT / 'js/app.js'
app = app_path.read_text()

uk_meta = (
"    uk: {" + chr(10) +
"      id: 'uk', mapId: 'uk-map', flagClass: 'flag-uk'," + chr(10) +
"      titleHtml: 'UK Guide <span class=\"de-title\">· Vereinigtes Königreich entdecken</span>'," + chr(10) +
"      taglineHtml: '<span lang=\"de\">Interaktive Lernkarte · 12 Regionen · 14 Städte · Gespräche A1–C2 (Deutsch lernen)</span><br><span class=\"en\">Interactive learning map · 12 regions · 14 cities · conversations A1–C2 (learn German)</span>'," + chr(10) +
"      hintHtml: '👆 <span lang=\"de\">Klicken Sie auf eine <strong>Region</strong> oder einen <strong>Städtepunkt</strong>.</span><br><span class=\"en\">Click a <strong>region</strong> or a <strong>city dot</strong>.</span>'," + chr(10) +
"      legendCity: 'Stadt · City'," + chr(10) +
"      mapHeadingHtml: 'Karte des Vereinigten Königreichs <span class=\"muted\">· Map of the United Kingdom</span>'," + chr(10) +
"      legendBoxHtml: '<p class=\"legend-title\"><span lang=\"de\">Nachbarn und Meere</span> · Neighbouring countries and seas</p><p class=\"legend-body\">Irland · Ireland · Frankreich · France · Belgien · Belgium · Niederlande · Netherlands · Nordsee · North Sea · Irische See · Irish Sea · Atlantik · Atlantic Ocean · Ärmelkanal · English Channel</p><p class=\"legend-title\"><span lang=\"de\">12 Regionen</span> · 12 regions</p><p class=\"legend-body\">Neun englische Regionen (ITL1) plus Schottland, Wales und Nordirland — aus Natural Earth Admin-1 zusammengeführt; Shetland/Orkney als Einsatz · Nine English ITL1 regions plus Scotland, Wales and Northern Ireland — dissolved from Natural Earth Admin-1; Shetland/Orkney as inset</p>'," + chr(10) +
"      regionWordDe: 'Region', regionWordEn: 'region'," + chr(10) +
"      stateOrder: ['GB-NE','GB-NW','GB-YH','GB-EM','GB-WM','GB-EE','GB-LN','GB-SE','GB-SW','GB-SCT','GB-WLS','GB-NIR']," + chr(10) +
"      dataKey: 'GG_UK_DATA', lifeKey: 'GG_UK_CITY_LIFE', famousKey: 'GG_UK_FAMOUS_PEOPLE'" + chr(10) +
"    }," + chr(10)
)
if "id: 'uk'" not in app:
    needle = '    world: {' + chr(10)
    assert needle in app
    app = app.replace(needle, uk_meta + needle, 1)
    print('meta ok')

old_maps = "['germany-map','china-map','usa-map','spain-map','italy-map','russia-map','world-map']"
new_maps = "['germany-map','china-map','usa-map','spain-map','italy-map','russia-map','uk-map','world-map']"
assert old_maps in app
app = app.replace(old_maps, new_maps)
print('maps ok')

for a,b in [
 ('Sechs Lernländer</span> · Six learning countries','Sieben Lernländer</span> · Seven learning countries'),
 ('sechs Lernländer hervorgehoben','sieben Lernländer hervorgehoben'),
 ('six learning countries highlighted','seven learning countries highlighted'),
 ('3D-Weltkugel · sechs Lernländer','3D-Weltkugel · sieben Lernländer'),
 ('3D world globe · six learning countries','3D world globe · seven learning countries'),
 ('sechs hervorgehobenen Länder','sieben hervorgehobenen Länder'),
 ('six highlighted countries','seven highlighted countries'),
]:
    app = app.replace(a,b)

if 'Vereinigtes Königreich · UK' not in app:
    old = '<li><span class="swatch" style="background:#756890"></span> Russland · Russia</li></ul>'
    new = '<li><span class="swatch" style="background:#756890"></span> Russland · Russia</li><li><span class="swatch" style="background:#6b7f9c"></span> Vereinigtes Königreich · UK</li></ul>'
    assert old in app
    app = app.replace(old, new)
    print('swatch ok')

app = app.replace(
 '🇩🇪🇨🇳🇺🇸🇪🇸🇮🇹🇷🇺 <span lang="de">Hervorgehoben</span> <span class="en">· Highlighted</span>: Deutschland, China, USA, Spanien, Italien, Russland',
 '🇩🇪🇨🇳🇺🇸🇪🇸🇮🇹🇷🇺🇬🇧 <span lang="de">Hervorgehoben</span> <span class="en">· Highlighted</span>: Deutschland, China, USA, Spanien, Italien, Russland, UK',
)

# welcome chips are JS-concatenated strings
if 'data-jump-country="uk"' not in app:
    old = "'<button type=\"button\" class=\"chip\" data-jump-country=\"ru\"><span lang=\"de\">Russland</span> <span class=\"small\">· Russia</span></button>' +" + chr(10) + "        '</div></section>';"
    new = (
      "'<button type=\"button\" class=\"chip\" data-jump-country=\"ru\"><span lang=\"de\">Russland</span> <span class=\"small\">· Russia</span></button>' +" + chr(10) +
      "        '<button type=\"button\" class=\"chip\" data-jump-country=\"uk\"><span lang=\"de\">Vereinigtes Königreich</span> <span class=\"small\">· UK</span></button>' +" + chr(10) +
      "        '</div></section>';"
    )
    if old not in app:
        # show nearby for debug
        i = app.find('data-jump-country="ru"')
        print('CHIP FAIL', repr(app[i-20:i+180]))
        raise SystemExit(1)
    app = app.replace(old, new, 1)
    print('chip ok')

if "uk: ['Vereinigtes Königreich entdecken" not in app:
    old = "ru: ['Russland entdecken, Ort für Ort', 'Explore Russia, one place at a time']" + chr(10) + "    }"
    new = "ru: ['Russland entdecken, Ort für Ort', 'Explore Russia, one place at a time']," + chr(10) + "      uk: ['Vereinigtes Königreich entdecken, Ort für Ort', 'Explore the United Kingdom, one place at a time']" + chr(10) + "    }"
    assert old in app
    app = app.replace(old, new, 1)
    old2 = "ru: ['Die Föderationssubjekte', 'The federal subjects']" + chr(10) + "    }"
    new2 = "ru: ['Die Föderationssubjekte', 'The federal subjects']," + chr(10) + "      uk: ['Die 12 Regionen', 'The 12 regions']" + chr(10) + "    }"
    assert old2 in app
    app = app.replace(old2, new2, 1)
    print('titles ok')

app_path.write_text(app)
print('app written', "id: 'uk'" in app, 'uk-map' in app)

gp = ROOT/'js/world-globe.js'
g = gp.read_text()
if 'GBR:' not in g:
    g = g.replace(
      "    RUS: { country: 'ru', de: 'Russland', en: 'Russia', color: '#756890' }",
      "    RUS: { country: 'ru', de: 'Russland', en: 'Russia', color: '#756890' }," + chr(10) + "    GBR: { country: 'uk', de: 'Vereinigtes Königreich', en: 'United Kingdom', color: '#6b7f9c' }",
    )
if 'GBR: [' not in g:
    g = g.replace('        RUS: [95, 62]', '        RUS: [95, 62],' + chr(10) + '        GBR: [-2.5, 54.2]')
g = g.replace("var codes = ['DEU', 'ITA', 'ESP', 'CHN', 'USA', 'RUS'];", "var codes = ['DEU', 'ITA', 'ESP', 'GBR', 'CHN', 'USA', 'RUS'];")
g = g.replace(
  "var pad = (code === 'DEU' || code === 'ITA' || code === 'ESP') ? 18 : 12;",
  "var pad = (code === 'DEU' || code === 'ITA' || code === 'ESP' || code === 'GBR') ? 18 : 12;",
)
gp.write_text(g)
print('globe', 'GBR:' in g)

cp = ROOT/'css/styles.css'
c = cp.read_text()
if 'flag-uk' not in c:
    c += chr(10) + '.flag-stripe.flag-uk span:nth-child(1) { background: #012169; }' + chr(10)
    c += '.flag-stripe.flag-uk span:nth-child(2) { background: #ffffff; }' + chr(10)
    c += '.flag-stripe.flag-uk span:nth-child(3) { background: #c8102e; }' + chr(10)
    cp.write_text(c)
    print('css')
print('DONE')
