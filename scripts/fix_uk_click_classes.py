from pathlib import Path
import re
html_path = Path('/workspace/germany-guide/index.html')
html = html_path.read_text()
start = html.find('<svg id="uk-map"')
assert start >= 0, 'uk-map start missing'
end = html.find('</svg>', start)
assert end > start
end = end + len('</svg>')
svg = html[start:end]
print('svg len', len(svg))
svg = svg.replace('class="uk-region"', 'class="state"')
svg = svg.replace('class="uk-city"', 'class="city"')
svg = svg.replace('class="uk-label"', 'class="state-label"')
svg = svg.replace('class="uk-city-label"', 'class="city-label"')
svg = svg.replace('#uk-map .uk-region', '#uk-map .state')
svg = svg.replace('#uk-map .uk-city', '#uk-map .city')
svg = svg.replace('#uk-map .uk-label', '#uk-map .state-label')
svg = svg.replace('#uk-map .uk-city-label', '#uk-map .city-label')
svg = re.sub(r'<path id="(GB-[A-Z]+)" class="state"', lambda m: '<path id="state-' + m.group(1) + '" class="state"', svg)
svg = svg.replace('id="GB-SCT-isles"', 'id="state-GB-SCT-isles"')
html = html[:start] + svg + html[end:]
html_path.write_text(html)
print('city', svg.count('class="city"'), 'state', svg.count('class="state"'), 'uk-city left', svg.count('uk-city'))
print('state-GB-LN', 'id="state-GB-LN"' in svg)
app_path = Path('/workspace/germany-guide/js/app.js')
app = app_path.read_text()
if "v === 'uk'" not in app.split('parseHash')[1][:1500]:
    needle = "v === 'de' || v === 'cn' || v === 'us' || v === 'es' || v === 'it' || v === 'ru' || v === 'world'"
    repl = "v === 'de' || v === 'cn' || v === 'us' || v === 'es' || v === 'it' || v === 'ru' || v === 'uk' || v === 'world'"
    app = app.replace(needle, repl, 1)
    needle2 = "v === 'germany' || v === 'china' || v === 'usa' || v === 'spain' || v === 'italy' || v === 'russia'"
    repl2 = "v === 'germany' || v === 'china' || v === 'usa' || v === 'spain' || v === 'italy' || v === 'russia' || v === 'united-kingdom' || v === 'britain'"
    app = app.replace(needle2, repl2, 1)
    app = app.replace(
        "v === 'russia' ? 'ru' : v === 'world' ? 'world' : v;",
        "v === 'russia' ? 'ru' : (v === 'united-kingdom' || v === 'britain') ? 'uk' : v === 'world' ? 'world' : v;"
    )
    app_path.write_text(app)
    print('hash patched')
else:
    print('hash already has uk')
