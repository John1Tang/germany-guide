#!/usr/bin/env python3
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path('/workspace/germany-guide')
OUT = ROOT / 'build-notes/screenshots-famous'
OUT.mkdir(parents=True, exist_ok=True)
INDEX = ROOT.joinpath('index.html').resolve().as_uri()

CITIES = ['berlin', 'munich', 'magdeburg', 'schwerin']

with sync_playwright() as p:
  browser = p.chromium.launch(headless=True, channel='chrome')
  page = browser.new_page(viewport={'width': 1440, 'height': 1000})
  page.goto(INDEX, wait_until='domcontentloaded')
  page.wait_for_timeout(800)

  for cid in CITIES:
    page.evaluate('''(cid) => {
      const chip = document.querySelector('button.chip[data-city="'+cid+'"]');
      if (chip) { chip.click(); return 'chip'; }
      const g = document.querySelector('g.city[data-city="'+cid+'"]');
      if (g) {
        g.dispatchEvent(new MouseEvent('click', {bubbles:true, cancelable:true, view:window}));
        return 'svg';
      }
      return 'none';
    }''', cid)
    page.wait_for_timeout(900)
    band = page.locator('#famous-band')
    band.wait_for(state='visible', timeout=10000)
    page.evaluate('''() => {
      const el = document.getElementById('life-famous');
      if (el) el.scrollIntoView({block:'start'});
    }''')
    page.wait_for_timeout(350)
    page.screenshot(path=str(OUT / f'{cid}-famous-top.png'), full_page=False)

    charts = page.locator('.famous-charts')
    if charts.count():
      charts.first.screenshot(path=str(OUT / f'{cid}-famous-charts.png'))

    # check chart values do not end with % for famous charts
    chart_text = charts.first.inner_text() if charts.count() else ''
    has_pct = any(line.strip().endswith('%') for line in chart_text.splitlines() if line.strip())
    # occupied span
    spans = page.locator('.famous-span:not(.famous-span-empty)')
    if spans.count():
      spans.first.screenshot(path=str(OUT / f'{cid}-famous-span.png'))
      spans.nth(spans.count()-1).scroll_into_view_if_needed()
      page.wait_for_timeout(200)
      spans.nth(spans.count()-1).screenshot(path=str(OUT / f'{cid}-famous-modern.png'))
    cards = page.locator('.famous-card')
    if cards.count():
      cards.first.screenshot(path=str(OUT / f'{cid}-famous-card.png'))
    # portrait with image if any
    img_cards = page.locator('.famous-card img')
    if img_cards.count():
      img_cards.first.scroll_into_view_if_needed()
      page.wait_for_timeout(150)
      img_cards.first.screenshot(path=str(OUT / f'{cid}-famous-portrait.png'))

    text = page.locator('#famous-band').inner_text()
    print(cid,
          'DE', ('Berühmte Menschen' in text),
          'EN', ('Famous people' in text),
          'cards', cards.count(),
          'chart_pct_suffix', has_pct,
          'hinterlegt', ('hinterlegt' in text),
          'gap_note', ('belegten Bezug' in text or 'verified link' in text))
  browser.close()
print('done', OUT)
