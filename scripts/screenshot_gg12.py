#!/usr/bin/env python3
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path('/workspace/germany-guide')
OUT = ROOT / 'build-notes/screenshots-gg12'
OUT.mkdir(parents=True, exist_ok=True)
INDEX = ROOT.joinpath('index.html').resolve().as_uri()

CITIES = [
  'berlin','hamburg','frankfurt','dresden','kiel',
  'magdeburg','bremen','potsdam','erfurt','schwerin'
]
SECTIONS = [
  ('life-culture','culture'),
  ('life-politics','politics'),
  ('life-people','people'),
  ('life-housing','housing'),
  ('life-education','education'),
]

with sync_playwright() as p:
  browser = p.chromium.launch(headless=True, channel='chrome')
  # wide enough for map+panel; panel min 380px
  page = browser.new_page(viewport={'width': 1400, 'height': 900})
  page.goto(INDEX, wait_until='domcontentloaded')
  page.wait_for_timeout(800)

  for cid in CITIES:
    chip = page.locator(f'[data-city="{cid}"]').first
    if chip.count() == 0:
      # try map circle title
      page.evaluate(f'''() => {{
        const nodes = document.querySelectorAll("[data-city]");
        for (const n of nodes) if (n.getAttribute("data-city")==="{cid}") {{ n.click(); return; }}
      }}''')
    else:
      chip.click()
    page.wait_for_timeout(500)
    # ensure life sections exist
    edu = page.locator('#life-education')
    if edu.count() == 0:
      print('NO LIFE', cid)
      page.screenshot(path=str(OUT / f'{cid}-panel.png'), full_page=False)
      continue
    # education path close-up
    path = page.locator('.edu-path')
    path.wait_for(state='visible', timeout=5000)
    # scroll education into view within panel
    page.evaluate('''() => {
      const el = document.getElementById('life-education');
      const panel = document.querySelector('.panel');
      if (el && panel) {
        panel.scrollTop = el.offsetTop - 40;
      } else if (el) el.scrollIntoView();
    }''')
    page.wait_for_timeout(200)
    path.screenshot(path=str(OUT / f'{cid}-edu-path.png'))
    # also full education section
    page.locator('#life-education').screenshot(path=str(OUT / f'{cid}-education.png'))
    # other sections
    for sid, name in SECTIONS:
      if name == 'education':
        continue
      page.evaluate(f'''() => {{
        const el = document.getElementById("{sid}");
        const panel = document.querySelector(".panel");
        if (el && panel) panel.scrollTop = el.offsetTop - 40;
      }}''')
      page.wait_for_timeout(150)
      page.locator(f'#{sid}').screenshot(path=str(OUT / f'{cid}-{name}.png'))
    # also narrow viewport education path
    page.set_viewport_size({'width': 420, 'height': 800})
    page.wait_for_timeout(300)
    page.evaluate('''() => {
      const el = document.getElementById("life-education");
      const panel = document.querySelector(".panel");
      if (el && panel) panel.scrollTop = el.offsetTop - 20;
      else if (el) el.scrollIntoView();
    }''')
    page.wait_for_timeout(200)
    page.locator('.edu-path').screenshot(path=str(OUT / f'{cid}-edu-path-narrow.png'))
    page.set_viewport_size({'width': 1400, 'height': 900})
    page.wait_for_timeout(200)
    print('OK', cid)

  browser.close()

print('wrote', len(list(OUT.glob("*.png"))), 'pngs to', OUT)
