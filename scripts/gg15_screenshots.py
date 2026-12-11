#!/usr/bin/env python3
from pathlib import Path
from playwright.sync_api import sync_playwright
import http.server, threading, socketserver

ROOT = Path('/workspace/germany-guide')
OUT = ROOT / 'build-notes/screenshots-es-it'
OUT.mkdir(parents=True, exist_ok=True)

class Handler(http.server.SimpleHTTPRequestHandler):
  def __init__(self, *a, **k):
    super().__init__(*a, directory=str(ROOT), **k)
  def log_message(self, *args):
    pass

httpd = socketserver.TCPServer(('127.0.0.1', 8777), Handler)
httpd.allow_reuse_address = True
threading.Thread(target=httpd.serve_forever, daemon=True).start()
BASE='http://127.0.0.1:8777/index.html'

with sync_playwright() as p:
  browser = p.chromium.launch(headless=True, executable_path='/usr/bin/google-chrome')
  page = browser.new_page(viewport={'width': 1440, 'height': 920})
  page.goto(BASE, wait_until='networkidle', timeout=90000)
  page.wait_for_timeout(1000)

  page.locator('.country-switch').screenshot(path=str(OUT/'gg15-switcher.png'))
  print('switcher')

  page.click('#tag-es')
  page.wait_for_timeout(800)
  page.wait_for_selector('#spain-map:not([hidden])', timeout=10000)
  page.locator('#map-wrap, .map-wrap, #map-panel, main').first.screenshot(path=str(OUT/'gg15-spain-map.png'))
  print('spain map')

  page.evaluate("window.GG_APP.select('city','madrid')")
  page.wait_for_timeout(1000)
  page.screenshot(path=str(OUT/'gg15-madrid-panel.png'), full_page=False)
  print('madrid panel')

  page.evaluate("""() => {
    const btn = document.querySelector('[data-life-jump="life-politics"]');
    if (btn) btn.click();
    const sec = document.querySelector('#life-politics');
    if (sec) sec.scrollIntoView({block:'center'});
  }""")
  page.wait_for_timeout(600)
  if page.locator('#life-politics').count():
    page.locator('#life-politics').screenshot(path=str(OUT/'gg15-madrid-city-life-politics.png'))
  else:
    page.screenshot(path=str(OUT/'gg15-madrid-city-life-politics.png'))
  print('madrid politics')

  page.click('#tag-it')
  page.wait_for_timeout(800)
  page.wait_for_selector('#italy-map:not([hidden])', timeout=10000)
  page.locator('#map-wrap, .map-wrap, #map-panel, main').first.screenshot(path=str(OUT/'gg15-italy-map.png'))
  print('italy map')

  page.evaluate("window.GG_APP.select('city','roma')")
  page.wait_for_timeout(1000)
  page.screenshot(path=str(OUT/'gg15-roma-panel.png'), full_page=False)
  print('roma panel')

  browser.close()
httpd.shutdown()
print('files:', sorted(p.name for p in OUT.glob('gg15-*.png')))
