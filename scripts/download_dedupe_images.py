#!/usr/bin/env python3
import json, hashlib, time, urllib.request, urllib.parse, re
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed

ROOT=Path('/workspace/germany-guide')
UA='GermanyGuideBot/1.0 (educational offline mirror; contact: local)'
queue=json.loads((ROOT/'build-notes/countries/dedupe_img_queue.json').read_text())
CLONE=hashlib.sha256((ROOT/'images/us/streets/concord.jpg').read_bytes()).hexdigest() if (ROOT/'images/us/streets/concord.jpg').exists() else ''

def api(url):
    req=urllib.request.Request(url, headers={'User-Agent':UA})
    with urllib.request.urlopen(req, timeout=50) as r:
        return json.load(r)

def search_file(query, limit=8):
    url='https://commons.wikimedia.org/w/api.php?action=query&list=search&srnamespace=6&srlimit=%d&srsearch=%s&format=json'%(limit, urllib.parse.quote(query))
    return [x['title'] for x in api(url).get('query',{}).get('search',[])]

def image_info(title):
    url='https://commons.wikimedia.org/w/api.php?action=query&titles=%s&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth=1280&format=json'%urllib.parse.quote(title)
    data=api(url)
    page=next(iter(data['query']['pages'].values()))
    if 'imageinfo' not in page: return None
    ii=page['imageinfo'][0]
    mime=ii.get('mime','')
    if not mime.startswith('image/') or 'svg' in mime: return None
    meta=ii.get('extmetadata',{})
    def g(k): return re.sub('<[^>]+>','', (meta.get(k) or {}).get('value',''))
    return {'url': ii.get('thumburl') or ii['url'], 'license': g('LicenseShortName') or g('License') or 'see Commons',
            'artist': g('Artist')[:120], 'page': 'https://commons.wikimedia.org/wiki/'+title.replace(' ','_'), 'title': title}

SKIP=re.compile(r'grave|tomb|cemetery|funeral|coffin|collage|montage|coat of arms|flag of|locator map|location map', re.I)

# banned hashes: start with all current unique street hashes we want to keep diversity against
banned=set()
attr=[]
# Force-delete clone street files before download so we don't keep them
for country in ['cn','us']:
    d=ROOT/f'images/{country}/streets'
    for p in list(d.glob('*.jpg'))+list(d.glob('*.jpeg'))+list(d.glob('*.png')):
        h=hashlib.sha256(p.read_bytes()).hexdigest()
        if h==CLONE:
            # delete clone copies except we will replace all; delete all clones
            p.unlink()
        else:
            banned.add(h)

# Also delete known bad portraits and mismatched sights so they get replaced
force_replace=[
 'images/cn/famous/tu-youyou.jpg','images/cn/famous/liang-sicheng.jpg','images/us/famous/jonas-salk.jpg',
 'images/us/sights/washington-state-capitol.jpg','images/us/sights/historic-centre-of-columbia.jpg',
 'images/us/sights/historic-centre-of-washington-d-c.jpg','images/us/sights/santa-monica-pier.jpg',
 'images/us/streets/los-angeles.jpg','images/cn/sights/canton-tower.jpg','images/cn/streets/guangzhou.jpg',
 'images/us/food/bagel.jpg','images/us/sights/united-states-capitol.jpg',
]
for rel in force_replace:
    p=ROOT/rel
    if p.exists():
        banned.discard(hashlib.sha256(p.read_bytes()).hexdigest())
        p.unlink()

def download_item(item):
    path=ROOT/item['path']
    if path.exists() and path.stat().st_size>5000:
        h=hashlib.sha256(path.read_bytes()).hexdigest()
        if h!=CLONE:
            return 'exists', item['path']
        path.unlink()
    kind=item.get('kind','street')
    queries=item.get('queries') or [item.get('query','')]
    errors=[]
    for q in queries:
        if not q: continue
        try:
            titles=search_file(q, 8)
        except Exception as e:
            errors.append(str(e)[:80]); continue
        for title in titles:
            if SKIP.search(title): continue
            if kind=='famous' and re.search(r'group|team|family|collage|montage|statue|busts', title, re.I): continue
            if kind=='street' and re.search(r'map|logo|seal', title, re.I): continue
            try:
                info=image_info(title)
            except Exception as e:
                errors.append(str(e)[:60]); continue
            if not info: continue
            try:
                req=urllib.request.Request(info['url'], headers={'User-Agent':UA})
                data=urllib.request.urlopen(req, timeout=60).read()
            except Exception as e:
                errors.append(str(e)[:60]); continue
            if len(data)<4000: continue
            h=hashlib.sha256(data).hexdigest()
            if h in banned or h==CLONE:
                continue
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
            banned.add(h)
            return 'ok', (item['path'], info)
        time.sleep(0.08)
    return 'fail', (item['path'], errors[:3])

ok=fail=0
failures=[]
# sequential for streets to maintain banned set correctly; parallel safer with lock — do sequential batches
# Use thread pool but synchronize banned with care — simpler: sequential for reliability
for i,item in enumerate(queue):
    status, payload = download_item(item)
    if status=='ok':
        ok+=1
        path, info = payload
        attr.append(f"| `{path}` | [{info['title']}]({info['page']}) | {info['license']} | {info['artist']} |")
    elif status=='exists':
        ok+=1
    else:
        fail+=1
        failures.append(payload)
    if (i+1)%25==0:
        print(f'progress {i+1}/{len(queue)} ok={ok} fail={fail}')

print('DONE ok', ok, 'fail', fail)
(ROOT/'build-notes/countries/dedupe_download_report.json').write_text(json.dumps({'ok':ok,'fail':fail,'failures':failures}, indent=2))
if attr:
    ap=ROOT/'images/ATTRIBUTION.md'
    text=ap.read_text() if ap.exists() else '# Attribution\n'
    text += '\n\n## Dedupe / quality fix downloads\n\n| File | Source | License | Author |\n| --- | --- | --- | --- |\n' + '\n'.join(attr) + '\n'
    ap.write_text(text)
print('failures', len(failures))
for f in failures[:20]:
    print(' ', f[0], f[1])
