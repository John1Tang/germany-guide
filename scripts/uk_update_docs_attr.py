from pathlib import Path
import json, re
ROOT = Path('/workspace/germany-guide')
attr = ROOT / 'images' / 'ATTRIBUTION.md'
text = attr.read_text() if attr.exists() else '# Image attribution' + chr(10)
if '## United Kingdom' in text:
    text = text.split('## United Kingdom')[0].rstrip()
rows = ['', '', '## United Kingdom (' + '`images/uk/`' + ')', '',
 'Downloaded from Wikimedia Commons for the offline learning site. Licenses as recorded at download time.',
 '', '| File | Commons file / note | License |', '| --- | --- | --- |']
meta_map = {}
for rep in ['/workspace/uk-build/download_report.json','/workspace/uk-build/download_report2.json','/workspace/uk-build/media_report.json','/workspace/uk-build/media_fix.json']:
    p = Path(rep)
    if not p.exists(): continue
    data = json.loads(p.read_text())
    items = data if isinstance(data, list) else data.get('attr', [])
    for a in items:
        if isinstance(a, dict) and a.get('file'):
            meta_map[a['file']] = a
for meta in (ROOT / 'images' / 'uk').rglob('*.meta.json'):
    try:
        a = json.loads(meta.read_text())
    except Exception:
        continue
    rel = str(Path(str(meta)[:-10]).relative_to(ROOT))
    a['file'] = rel
    meta_map[rel] = a
for p in sorted((ROOT / 'images' / 'uk').rglob('*')):
    if p.suffix.lower() not in {'.jpg', '.jpeg', '.png', '.gif'}: continue
    if '.meta' in p.name: continue
    rel = str(p.relative_to(ROOT))
    a = meta_map.get(rel, {})
    commons = a.get('commons') or 'Wikimedia Commons (see download logs / file page)'
    lic = a.get('license') or 'see Commons file page'
    rows.append('| `' + rel + '` | ' + commons + ' | ' + lic + ' |')
attr.write_text(text + chr(10) + chr(10).join(rows) + chr(10))
print('attr', len(rows))
doc = ROOT / 'docs' / '08-uk.md'
d = doc.read_text()
status = '''## Content status (updated 2026-12-12)

| Area | Status |
| --- | --- |
| Named sights / food | Curated bilingual cards; food photos filled where Commons had a dish-correct file |
| Street photos | 14 cities; London Regent Street, Birmingham Corporation Street, Cardiff St Mary Street after QA |
| Conversations | A1–C2 for all 12 regions + 14 cities |
| City taglines | City-specific bilingual taglines for all 14 cities |
| City-life | Culture/education notes for 14 cities; politics charts empty on purpose |
| Population charts | London 40.6% and Cardiff 16.5% non-UK born (ONS Census 2021); others empty |
| Housing charts | ONS PIPR monthly rents for London, North East, Scotland, Wales, NI |
| Famous people | 35 people; EN/DE intros about 100–150 words; portraits where free likeness found |

## Remaining gaps

- Famous portraits empty: Cardinal Basil Hume, George Green, Sir Anthony Berry, Van Morrison.
- Politics vote-share charts empty.
- Population charts only London + Cardiff.
- Housing charts only where ONS region/nation averages are stored.

## Intentionally untouched blanks (other countries)

- Guiyang chili fish, Xue Muqiao, Gonzalo de Berceo, and Russia gaps in [07-russia.md](07-russia.md).
'''
if '## Content status' in d:
    d2 = re.sub(r'## Content status[\\s\\S]*?(?=## Build scripts|## Sources|$)', status + chr(10), d, count=1)
else:
    d2 = d + chr(10) + status
if '## Build scripts' in d2 and status.split(chr(10))[0] not in d2.split('## Build scripts')[0]:
    pass
doc.write_text(d2)
print('doc updated', 'Content status (updated 2026-12-12)' in d2)
