#!/usr/bin/env python3
from pathlib import Path

ROOT = Path("/workspace/germany-guide")

html_path = ROOT / "index.html"
html = html_path.read_text()
uk_svg = (ROOT / "build-notes/countries/uk_map.svg").read_text().strip()
if "hidden" not in uk_svg[:120]:
    uk_svg = uk_svg.replace('<svg id="uk-map"', '<svg id="uk-map" hidden', 1)

if 'id="uk-map"' not in html:
    marker = '<div id="world-map"'
    assert marker in html
    html = html.replace(marker, uk_svg + "\n\n        " + marker, 1)
    print("inserted uk svg")
else:
    print("uk svg already present")

if 'data-country="uk"' not in html:
    old = """        <button type="button" class="country-tag" role="tab" aria-selected="false" data-country="ru" id="tag-ru">
          <span lang="de">Russland</span> <span class="en">· Russia</span>
        </button>"""
    new = old + """
        <button type="button" class="country-tag" role="tab" aria-selected="false" data-country="uk" id="tag-uk">
          <span lang="de">Vereinigtes Königreich</span> <span class="en">· UK</span>
        </button>"""
    assert old in html
    html = html.replace(old, new, 1)
    print("added uk tag")

html = html.replace(
    "Germany Guide – Welt · World · Deutschland · China · USA · Spanien · Italien · Russland</title>",
    "Germany Guide – Welt · World · Deutschland · China · USA · Spanien · Italien · Russland · UK</title>",
)
html = html.replace("sechs hervorgehobenen Ländern", "sieben hervorgehobenen Ländern")
html = html.replace("six highlighted countries", "seven highlighted countries")

if "uk-data.js" not in html:
    old = '  <script src="js/ru-famous-people.js"><\/script>\n  <script src="js/world-geojson.js"><\/script>'
    new = (
        '  <script src="js/ru-famous-people.js"><\/script>\n'
        '  <script src="js/uk-data.js"><\/script>\n'
        '  <script src="js/uk-city-life.js"><\/script>\n'
        '  <script src="js/uk-famous-people.js"><\/script>\n'
        '  <script src="js/world-geojson.js"><\/script>'
    )
    assert old in html
    html = html.replace(old, new, 1)
    print("added script tags")

html_path.write_text(html)

app_path = ROOT / "js/app.js"
app = app_path.read_text()

uk_meta = """    uk: {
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
"""

if "id: 'uk'" not in app:
    app = app.replace("    world: {\n", uk_meta + "    world: {\n")
    print("added uk COUNTRY_META")

app = app.replace(
    "['germany-map','china-map','usa-map','spain-map','italy-map','russia-map','world-map']",
    "['germany-map','china-map','usa-map','spain-map','italy-map','russia-map','uk-map','world-map']",
)

app = app.replace("Sechs Lernländer</span> · Six learning countries", "Sieben Lernländer</span> · Seven learning countries")
app = app.replace("sechs Lernländer hervorgehoben", "sieben Lernländer hervorgehoben")
app = app.replace("six learning countries highlighted", "seven learning countries highlighted")
app = app.replace("3D-Weltkugel · sechs Lernländer", "3D-Weltkugel · sieben Lernländer")
app = app.replace("3D world globe · six learning countries", "3D world globe · seven learning countries")
app = app.replace("sechs hervorgehobenen Länder", "sieben hervorgehobenen Länder")
app = app.replace("six highlighted countries", "seven highlighted countries")

if "Vereinigtes Königreich · UK" not in app:
    app = app.replace(
        '<li><span class="swatch" style="background:#756890"></span> Russland · Russia</li></ul>',
        '<li><span class="swatch" style="background:#756890"></span> Russland · Russia</li>'
        '<li><span class="swatch" style="background:#6b7f9c"></span> Vereinigtes Königreich · UK</li></ul>',
    )
    print("added uk legend swatch")

app = app.replace(
    "🇩🇪🇨🇳🇺🇸🇪🇸🇮🇹🇷🇺 <span lang=\"de\">Hervorgehoben</span> <span class=\"en\">· Highlighted</span>: Deutschland, China, USA, Spanien, Italien, Russland",
    "🇩🇪🇨🇳🇺🇸🇪🇸🇮🇹🇷🇺🇬🇧 <span lang=\"de\">Hervorgehoben</span> <span class=\"en\">· Highlighted</span>: Deutschland, China, USA, Spanien, Italien, Russland, UK",
)

if 'data-jump-country="uk"' not in app:
    old = (
        '<button type="button" class="chip" data-jump-country="ru"><span lang="de">Russland</span> <span class="small">· Russia</span></button>'
        + "\n        </div></section>"
    )
    new = (
        '<button type="button" class="chip" data-jump-country="ru"><span lang="de">Russland</span> <span class="small">· Russia</span></button>'
        + "\n        "
        + '<button type="button" class="chip" data-jump-country="uk"><span lang="de">Vereinigtes Königreich</span> <span class="small">· UK</span></button>'
        + "\n        </div></section>"
    )
    assert old in app, "welcome chip block missing"
    app = app.replace(old, new, 1)
    print("added uk welcome chip")

if "uk: ['Vereinigtes Königreich entdecken" not in app:
    app = app.replace(
        "ru: ['Russland entdecken, Ort für Ort', 'Explore Russia, one place at a time']\n    }",
        "ru: ['Russland entdecken, Ort für Ort', 'Explore Russia, one place at a time'],\n"
        "      uk: ['Vereinigtes Königreich entdecken, Ort für Ort', 'Explore the United Kingdom, one place at a time']\n    }",
    )
    app = app.replace(
        "ru: ['Die Föderationssubjekte', 'The federal subjects']\n    }",
        "ru: ['Die Föderationssubjekte', 'The federal subjects'],\n"
        "      uk: ['Die 12 Regionen', 'The 12 regions']\n    }",
    )
    print("added uk welcome titles")

app_path.write_text(app)

globe_path = ROOT / "js/world-globe.js"
globe = globe_path.read_text()
if "GBR:" not in globe:
    globe = globe.replace(
        "    RUS: { country: 'ru', de: 'Russland', en: 'Russia', color: '#756890' }",
        "    RUS: { country: 'ru', de: 'Russland', en: 'Russia', color: '#756890' },\n"
        "    GBR: { country: 'uk', de: 'Vereinigtes Königreich', en: 'United Kingdom', color: '#6b7f9c' }",
    )
    print("added GBR highlight")
if "GBR: [" not in globe:
    globe = globe.replace(
        "        RUS: [95, 62]",
        "        RUS: [95, 62],\n        GBR: [-2.5, 54.2]",
    )
globe = globe.replace(
    "var codes = ['DEU', 'ITA', 'ESP', 'CHN', 'USA', 'RUS'];",
    "var codes = ['DEU', 'ITA', 'ESP', 'GBR', 'CHN', 'USA', 'RUS'];",
)
globe = globe.replace(
    "var pad = (code === 'DEU' || code === 'ITA' || code === 'ESP') ? 18 : 12;",
    "var pad = (code === 'DEU' || code === 'ITA' || code === 'ESP' || code === 'GBR') ? 18 : 12;",
)
globe_path.write_text(globe)

css_path = ROOT / "css/styles.css"
css = css_path.read_text()
if "flag-uk" not in css:
    css += """

.flag-stripe.flag-uk span:nth-child(1) { background: #012169; }
.flag-stripe.flag-uk span:nth-child(2) { background: #ffffff; }
.flag-stripe.flag-uk span:nth-child(3) { background: #c8102e; }
"""
    css_path.write_text(css)
    print("added flag-uk css")

print("wire done")
print("uk-map", 'id="uk-map"' in html_path.read_text())
print("scripts", html_path.read_text().count("uk-data.js"))
print("GG_UK", "GG_UK_DATA" in app_path.read_text())
print("GBR", "GBR:" in globe_path.read_text())
