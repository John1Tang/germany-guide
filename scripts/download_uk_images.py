#!/usr/bin/env python3
import json, time, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path('/workspace/germany-guide')
IMG = ROOT / 'images' / 'uk'
ATTR = []

# dest_rel -> commons file title
FILES = {
  # streets
  'streets/london.jpg': 'Parliament_Square,_London_-_geograph.org.uk_-_2097786.jpg',
  'streets/manchester.jpg': 'Deansgate,_Manchester_(geograph_5729618).jpg',
  'streets/edinburgh.jpg': 'Royal_Mile_Edinburgh.jpg',
  'streets/glasgow.jpg': 'Buchanan_Street,_Glasgow_-_geograph.org.uk_-_1645955.jpg',
  'streets/birmingham.jpg': 'New_Street,_Birmingham_-_geograph.org.uk_-_4352631.jpg',
  'streets/liverpool.jpg': 'Pier_Head,_Liverpool_(1).jpg',
  'streets/bristol.jpg': 'Bristol_Harbourside_-_geograph.org.uk_-_2542816.jpg',
  'streets/cardiff.jpg': 'Castle_Street,_Cardiff_-_geograph.org.uk_-_1690953.jpg',
  'streets/belfast.jpg': 'Belfast_City_Hall_and_Donegall_Square_-_geograph.org.uk_-_1466832.jpg',
  'streets/cambridge.jpg': "King's_Parade,_Cambridge_-_geograph.org.uk_-_3163850.jpg",
  'streets/leeds.jpg': 'Briggate,_Leeds_-_geograph.org.uk_-_1789540.jpg',
  'streets/nottingham.jpg': 'Old_Market_Square,_Nottingham_-_geograph.org.uk_-_3142863.jpg',
  'streets/brighton.jpg': 'Brighton_seafront_-_geograph.org.uk_-_2549065.jpg',
  'streets/newcastle.jpg': 'Grey_Street,_Newcastle_-_geograph.org.uk_-_1639284.jpg',
  # sights (shared region/city)
  'sights/tower-of-london.jpg': 'Tower_of_London_viewed_from_the_River_Thames.jpg',
  'sights/british-museum.jpg': 'British_Museum_from_NE_2.jpg',
  'sights/westminster-abbey.jpg': 'Westminster_Abbey_west.jpg',
  'sights/edinburgh-castle.jpg': 'Edinburgh_Castle_from_the_south_east.jpg',
  'sights/loch-ness.jpg': 'Loch_Ness_and_Urquhart_Castle.jpg',
  'sights/kelvingrove-art-gallery-and-museum.jpg': 'Kelvingrove_Art_Gallery_and_Museum.jpg',
  'sights/hadrian-s-wall.jpg': "Hadrian's_Wall_west_of_Housesteads.jpg",
  'sights/durham-cathedral.jpg': 'Durham_Cathedral._Exterior.jpg',
  'sights/angel-of-the-north.jpg': 'Angel_of_the_North.jpg',
  'sights/lake-district.jpg': 'Derwent_Water,_Lake_District.jpg',
  'sights/manchester-town-hall.jpg': 'Manchester_Town_Hall_from_Lloyd_St.jpg',
  'sights/liverpool-waterfront.jpg': 'Liverpool_Pier_Head.jpg',
  'sights/york-minster.jpg': 'York_Minster_from_city_wall.jpg',
  'sights/yorkshire-dales.jpg': 'Yorkshire_Dales_-_Malham_Cove.jpg',
  'sights/royal-armouries-museum.jpg': 'Royal_Armouries_Museum,_Leeds.jpg',
  'sights/peak-district.jpg': 'Peak_District_view.jpg',
  'sights/lincoln-cathedral.jpg': 'Lincoln_Cathedral_East_End_Exterior_2,_Lincolnshire,_UK_-_Diliff.jpg',
  'sights/nottingham-castle.jpg': 'Nottingham_Castle_gatehouse.jpg',
  'sights/black-country-living-museum.jpg': 'Black_Country_Living_Museum_-_New_Street.jpg',
  'sights/stratford-upon-avon.jpg': "Shakespeare's_Birthplace.jpg",
  'sights/birmingham-canal-network.jpg': 'Gas_Street_Basin,_Birmingham.jpg',
  'sights/king-s-college-chapel.jpg': "King's_College_Chapel,_Cambridge_-_west_front.jpg",
  'sights/norwich-cathedral.jpg': 'Norwich_Cathedral_from_the_north.jpg',
  'sights/constable-country.jpg': 'Flatford_Mill.jpg',
  'sights/royal-pavilion.jpg': 'Brighton_Royal_Pavilion.jpg',
  'sights/canterbury-cathedral.jpg': 'Canterbury_Cathedral_-_Portal_Nave_Cross-Spire.jpeg',
  'sights/white-cliffs-of-dover.jpg': 'White_Cliffs_of_Dover_02.JPG',
  'sights/stonehenge.jpg': 'Stonehenge2007_07_30.jpg',
  'sights/city-of-bath.jpg': 'Roman_Baths_in_Bath_Spa,_England_-_July_2006.jpg',
  'sights/clifton-suspension-bridge.jpg': 'Clifton_Suspension_Bridge.jpg',
  'sights/cardiff-castle.jpg': 'Cardiff_Castle_-_geograph.org.uk_-_2948615.jpg',
  'sights/snowdon-yr-wyddfa.jpg': 'Snowdon_from_Llyn_Llydaw.jpg',
  'sights/pontcysyllte-aqueduct.jpg': 'Pontcysyllte_Aqueduct.jpg',
  'sights/giant-s-causeway.jpg': 'Giant\'s_Causeway_(13).JPG',
  'sights/titanic-belfast.jpg': 'Titanic_Belfast,_April_2012_(01).JPG',
  'sights/peace-bridge.jpg': 'Peace_Bridge,_Derry_-_geograph.org.uk_-_3109133.jpg',
  # food
  'food/fish-and-chips.jpg': 'Fish_and_chips_blackpool.jpg',
  'food/full-english-breakfast.jpg': 'Full_English_breakfast.jpg',
  'food/afternoon-tea.jpg': 'English_afternoon_tea_at_the_Rittenhouse.jpg',
  'food/haggis.jpg': 'Haggis_neeps_and_tatties.jpg',
  'food/scotch-broth.jpg': 'Scotch_broth.jpg',
  'food/shortbread.jpg': 'Shortbread_rounds_on_baking_tray.jpg',
  'food/welsh-rarebit.jpg': 'WelshRarebit.jpg',
  'food/cawl.jpg': 'Cawl_Cymreig.jpg',
  'food/bara-brith.jpg': 'Bara_Brith.jpg',
  'food/cornish-pasty.jpg': 'Cornish_pasty.jpg',
  'food/clotted-cream.jpg': 'Clotted_cream_(cropped).jpg',
  'food/cheddar-cheese.jpg': 'Cheddar_cheese.jpg',
  'food/lancashire-hotpot.jpg': 'Lancashire_hotpot.jpg',
  'food/eccles-cake.jpg': 'Eccles_cake.jpg',
  'food/black-pudding.jpg': 'Black_pudding.jpg',
  'food/yorkshire-pudding.jpg': 'Yorkshire_Pudding.jpg',
  'food/balti.jpg': 'Chicken_balti.jpg',
  'food/ulster-fry.jpg': 'Ulster_fry.jpg',
  'food/irish-stew.jpg': 'Irish_stew_(cropped).jpg',
}

API = 'https://commons.wikimedia.org/w/api.php'

def api(params):
    params = dict(params)
    params['format'] = 'json'
    url = API + '?' + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={'User-Agent': 'GermanyGuideBot/1.0 (offline learning site; educational)'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())

def download_one(title, dest):
    data = api({'action':'query','titles':'File:'+title,'prop':'imageinfo','iiprop':'url|extmetadata|size|mime','iiurlwidth':1600})
    pages = data.get('query',{}).get('pages',{})
    for pid, page in pages.items():
        if pid == '-1' or 'imageinfo' not in page:
            return False, 'missing'
        info = page['imageinfo'][0]
        url = info.get('thumburl') or info.get('url')
        meta = info.get('extmetadata', {})
        artist = (meta.get('Artist',{}) or {}).get('value','')
        license_ = (meta.get('LicenseShortName',{}) or {}).get('value','')
        req = urllib.request.Request(url, headers={'User-Agent': 'GermanyGuideBot/1.0 (offline learning site; educational)'})
        with urllib.request.urlopen(req, timeout=90) as r:
            dest.write_bytes(r.read())
        ATTR.append({'file': str(dest.relative_to(ROOT)), 'commons': title, 'license': license_, 'artist': artist, 'url': 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(title.replace(' ','_'))})
        return True, license_
    return False, 'empty'

ok=fail=0
for rel, title in FILES.items():
    dest = IMG / rel
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.stat().st_size > 5000:
        print('skip', rel)
        ok += 1
        continue
    try:
        good, msg = download_one(title, dest)
        print(('OK' if good else 'FAIL'), rel, title, msg, dest.stat().st_size if dest.exists() else 0)
        if good: ok += 1
        else:
            fail += 1
            if dest.exists(): dest.unlink()
    except Exception as e:
        print('ERR', rel, e)
        fail += 1
        if dest.exists() and dest.stat().st_size < 5000: dest.unlink()
    time.sleep(0.35)
print('done ok', ok, 'fail', fail)
Path('/workspace/uk-build/download_report.json').write_text(json.dumps({'ok':ok,'fail':fail,'attr':ATTR}, ensure_ascii=False, indent=2))
