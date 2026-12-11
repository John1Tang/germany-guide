#!/usr/bin/env python3
import json, urllib.request, urllib.parse, re, time, hashlib
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed

ROOT=Path('/workspace/germany-guide')
UA='GermanyGuideBot/1.0 (educational offline mirror; contact: local)'
queue=json.load(open(ROOT/'build-notes/countries/img_queue.json'))
attr_path=ROOT/'images'/'ATTRIBUTION.md'
attr_lines=[]

def api(url):
    req=urllib.request.Request(url, headers={'User-Agent':UA})
    with urllib.request.urlopen(req, timeout=45) as r:
        return json.load(r)

def search_file(query, limit=5):
    url='https://commons.wikimedia.org/w/api.php?action=query&list=search&srnamespace=6&srlimit=%d&srsearch=%s&format=json'%(limit, urllib.parse.quote(query))
    data=api(url)
    return [x['title'] for x in data.get('query',{}).get('search',[])]

def image_info(title):
    url='https://commons.wikimedia.org/w/api.php?action=query&titles=%s&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth=1280&format=json'%urllib.parse.quote(title)
    data=api(url)
    page=next(iter(data['query']['pages'].values()))
    if 'imageinfo' not in page: return None
    ii=page['imageinfo'][0]
    mime=ii.get('mime','')
    if not mime.startswith('image/'): return None
    if 'svg' in mime: return None
    meta=ii.get('extmetadata',{})
    def g(k): return re.sub('<[^>]+>','', (meta.get(k) or {}).get('value',''))
    return {
        'url': ii.get('thumburl') or ii['url'],
        'license': g('LicenseShortName') or g('License') or 'see Commons',
        'artist': g('Artist')[:120],
        'page': 'https://commons.wikimedia.org/wiki/'+title.replace(' ','_'),
        'title': title,
    }

# Prefer portrait-like for famous: add "portrait" to query
SKIP_WORDS=re.compile(r'grave|tomb|cemetery|funeral|coffin|group photo|statue of liberty replica', re.I)

def pick_title(titles, kind):
    for t in titles:
        if SKIP_WORDS.search(t): continue
        if kind=='famous' and re.search(r'grave|tomb|cemetery', t, re.I): continue
        return t
    return titles[0] if titles else None

def download_one(item):
    out=ROOT/item['path']
    if out.exists() and out.stat().st_size>5000:
        return 'exists', item['path']
    out.parent.mkdir(parents=True, exist_ok=True)
    q=item['query']
    if item['kind']=='famous':
        q=item['query']+' portrait -grave -tomb'
    elif item['kind']=='food':
        q=item['query']+' dish food'
    elif item['kind']=='sights':
        q=item['query']
    try:
        titles=search_file(q, 6)
        title=pick_title(titles, item['kind'])
        if not title:
            # fallback shorter query
            titles=search_file(item['query'].split()[0:3] and ' '.join(item['query'].split()[:4]), 5)
            title=pick_title(titles, item['kind'])
        if not title:
            return 'fail-search', item['path']
        info=image_info(title)
        if not info:
            return 'fail-info', item['path']
        req=urllib.request.Request(info['url'], headers={'User-Agent':UA})
        data=urllib.request.urlopen(req, timeout=60).read()
        if len(data)<3000:
            return 'fail-small', item['path']
        out.write_bytes(data)
        return 'ok', (item['path'], info)
    except Exception as e:
        return 'err', (item['path'], str(e)[:80])

# Special: force good Times Square image for NYC
special=[
  {'path':'images/us/streets/new-york.jpg','kind':'streets','query':'Times Square New York night neon buildings pedestrians','country':'us'},
]
# put special first
queue=special+[x for x in queue if x['path']!='images/us/streets/new-york.jpg']

ok=0; fail=0; results=[]
# Process in threads but limit rate
with ThreadPoolExecutor(max_workers=6) as ex:
    futs={ex.submit(download_one, item): item for item in queue}
    for i, fut in enumerate(as_completed(futs)):
        status, payload = fut.result()
        if status=='ok':
            ok+=1
            path, info = payload
            attr_lines.append(f"| `{path}` | [{info['title']}]({info['page']}) | {info['license']} | {info['artist']} |")
        elif status=='exists':
            ok+=1
        else:
            fail+=1
            results.append((status, payload))
        if (i+1)%40==0:
            print(f'progress {i+1}/{len(queue)} ok={ok} fail={fail}')

print('DONE ok', ok, 'fail', fail)
# append attribution
if attr_lines:
    text=attr_path.read_text()
    text+='\n\n## China & US quality downloads\n\n| File | Source | License | Author |\n| --- | --- | --- | --- |\n'+'\n'.join(attr_lines)+'\n'
    attr_path.write_text(text)
json.dump({'ok':ok,'fail':fail,'failures':results[:100]}, open(ROOT/'build-notes/countries/img_download_report.json','w'), indent=2)
print('failures sample', results[:10])
