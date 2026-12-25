from pathlib import Path
import re
html_path = Path('/workspace/germany-guide/index.html')
html = html_path.read_text()
start = html.find('<svg id="uk-map"')
end = html.find('</svg>', start) + 6
svg = html[start:end]
def move_label(svg, name, dx=0, dy=0):
    pat = re.compile(r'(<text class="city-label" x=")([-0-9.]+)(" y=")([-0-9.]+)("[^>]*>' + re.escape(name) + r'</text>)')
    m = pat.search(svg)
    if not m:
        print('label not found', name); return svg
    x = float(m.group(2)) + dx; y = float(m.group(4)) + dy
    repl = m.group(1) + f'{x:.1f}' + m.group(3) + f'{y:.1f}' + m.group(5)
    print('move', name, m.group(2), m.group(4), '->', f'{x:.1f}', f'{y:.1f}')
    return svg[:m.start()] + repl + svg[m.end():]
svg = move_label(svg, 'Glasgow', dx=-25, dy=-12)
svg = move_label(svg, 'Edinburgh', dx=18, dy=-14)
svg = move_label(svg, 'Liverpool', dx=-30, dy=10)
svg = move_label(svg, 'Manchester', dx=16, dy=-10)
svg = move_label(svg, 'Leeds', dx=10, dy=-8)
svg = move_label(svg, 'Newcastle', dx=8, dy=-10)
html = html[:start] + svg + html[end:]
html_path.write_text(html)
print('labels ok')
app_path = Path('/workspace/germany-guide/js/app.js')
app = app_path.read_text()
old = "titleHtml: 'UK Guide <span class=\"de-title\">· Vereinigtes Königreich entdecken</span>',"
new = "titleHtml: 'UK Guide <span class=\"de-title\">· UK entdecken</span>',"
if old in app:
    app_path.write_text(app.replace(old, new, 1)); print('title ok')
else:
    print('title pattern missing')
css_path = Path('/workspace/germany-guide/css/styles.css')
css = css_path.read_text()
if '#site-title .de-title' not in css:
    css += chr(10) + '#site-title { line-height: 1.25; }' + chr(10) + '#site-title .de-title { white-space: nowrap; }' + chr(10)
    css_path.write_text(css); print('css ok')
else:
    print('css exists')
