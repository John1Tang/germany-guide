from pathlib import Path
ROOT = Path('/workspace/germany-guide')
html_path = ROOT / 'index.html'
html = html_path.read_text()
uk_svg = (ROOT / 'build-notes/countries/uk_map.svg').read_text().strip()
if 'hidden' not in uk_svg[:120]:
    uk_svg = uk_svg.replace('<svg id="uk-map"', '<svg id="uk-map" hidden', 1)
if 'id="uk-map"' not in html:
    marker = '<div id="world-map"'
    assert marker in html
    html = html.replace(marker, uk_svg + chr(10)+chr(10)+'        ' + marker, 1)
    print('inserted uk svg')
if 'data-country="uk"' not in html:
    old = (
        '        <button type="button" class="country-tag" role="tab" aria-selected="false" data-country="ru" id="tag-ru">'
        + chr(10) + '          <span lang="de">Russland</span> <span class="en">· Russia</span>'
        + chr(10) + '        </button>'
    )
    new = old + chr(10) + (
        '        <button type="button" class="country-tag" role="tab" aria-selected="false" data-country="uk" id="tag-uk">'
        + chr(10) + '          <span lang="de">Vereinigtes Königreich</span> <span class="en">· UK</span>'
        + chr(10) + '        </button>'
    )
    assert old in html
    html = html.replace(old, new, 1)
    print('added uk tag')
html = html.replace(
    'Germany Guide – Welt · World · Deutschland · China · USA · Spanien · Italien · Russland</title>',
    'Germany Guide – Welt · World · Deutschland · China · USA · Spanien · Italien · Russland · UK</title>',
)
html = html.replace('sechs hervorgehobenen Ländern', 'sieben hervorgehobenen Ländern')
html = html.replace('six highlighted countries', 'seven highlighted countries')
if 'uk-data.js' not in html:
    old = '  <script src="js/ru-famous-people.js"></script>' + chr(10) + '  <script src="js/world-geojson.js"></script>'
    new = (
        '  <script src="js/ru-famous-people.js"></script>' + chr(10) +
        '  <script src="js/uk-data.js"></script>' + chr(10) +
        '  <script src="js/uk-city-life.js"></script>' + chr(10) +
        '  <script src="js/uk-famous-people.js"></script>' + chr(10) +
        '  <script src="js/world-geojson.js"></script>'
    )
    assert old in html
    html = html.replace(old, new, 1)
    print('added scripts')
html_path.write_text(html)
print('html ok', html.count('uk-map'), 'tag-uk' in html)
