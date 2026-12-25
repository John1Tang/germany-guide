"""List (and, after a visual check, fetch) free Commons photos for wrong, repeated or missing ones.

Usage:
  python scripts/next/find-photos.py find [--only-hidden] [--shallow] [--budget S]   metadata only, no image
        bytes. --shallow first (article images, few requests), then a plain find for the rest.
  python scripts/next/find-photos.py fetch [--budget S]    download the high-confidence picks to a
                                                           temp folder and draw contact sheets
  (look at the sheets, then record verdicts in scripts/next/replacement-photos.json: "review")
  python scripts/next/find-photos.py review FILE.json      merge verdicts {key: {"ok": title}|{"reject": title, "why": ...}}
  python scripts/next/find-photos.py publish               write next/photos/<cc>/, credits and overlays
  python scripts/next/find-photos.py report                write scripts/next/replacement-photos.md

--cc XX limits find, fetch and publish to one country.
"file:File:…" sources are Commons files already picked by hand (see UK_PICKS).

State lives in replacement-photos.json, API answers in the system temp folder, so a rerun continues.
Requests run one at a time with a generic User-Agent and honour maxlag / Retry-After.
"""
import argparse
import hashlib
import html
import io
import json
import math
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
STATE = HERE / "replacement-photos.json"
REPORT = HERE / "replacement-photos.md"
TMP = Path(tempfile.gettempdir()) / "photo-list-cache"
UA = "photo-list-script/1.0"
NAMES = {"de": "Germany", "cn": "China", "us": "USA", "es": "Spain", "it": "Italy", "ru": "Russia",
         "uk": "United Kingdom"}


class Budget(Exception):
    pass


DEADLINE = [float("inf")]


def check_time():
    if time.monotonic() > DEADLINE[0]:
        raise Budget


# ---------------------------------------------------------------- the pages' photo slots

SLOTS_JS = r"""
const fs=require('fs'),vm=require('vm');
const L=require('./scripts/next/lib/data.js');
const RAW={de:['','GG_'],cn:['china-','GG_CN_'],us:['us-','GG_US_'],es:['es-','GG_ES_'],it:['it-','GG_IT_'],ru:['ru-','GG_RU_'],uk:['uk-','GG_UK_']};
function raw(cc){const [pre,g]=RAW[cc],w={};
  for(const f of ['data','city-life','famous-people'])vm.runInNewContext(fs.readFileSync('js/'+pre+f+'.js','utf8'),{window:w});
  return {DATA:w[g+'DATA'],LIFE:w[g+'CITY_LIFE'],FAMOUS:w[g+'FAMOUS_PEOPLE']};}
function slots({DATA,LIFE,FAMOUS},items){const out=[];
  for(const kind of ['cities','states'])for(const [id,pl] of Object.entries(DATA[kind])){
    const b={pid:id,place:pl.nameEn||pl.name,placeDe:pl.name,kind,sid:pl.state||id};
    if(pl.streetView)out.push({...b,file:'data',path:[kind,id,'streetView','img'],img:pl.streetView.img||null,role:'street',item:pl.streetView.title,itemEn:pl.streetView.titleEn||''});
    for(const k of ['sights','food'])(pl[k]||[]).forEach((it,i)=>{if(items)items.set(out.length,it);
      out.push({...b,file:'data',path:[kind,id,k,i,'img'],img:it.img||null,role:k,item:it.name,itemEn:it.en||''});});
  }
  for(const [id,c] of Object.entries(LIFE))for(const k of ['culture','politics','people','housing','education']){
    const pl=DATA.cities[id]||{};
    if(c[k])out.push({pid:id,place:pl.nameEn||id,placeDe:pl.name||id,kind:'cities',file:'life',path:[id,k,'img'],img:c[k].img||null,role:'life',item:k});
  }
  for(const [id,c] of Object.entries(FAMOUS))(c.spans||[]).forEach((s,si)=>(s.people||[]).forEach((q,pi)=>{
    const pl=DATA.cities[id]||{};
    if(items)items.set(out.length,q);
    out.push({pid:id,place:pl.nameEn||c.cityEn,placeDe:pl.name||c.cityDe,kind:'cities',file:'famous',path:[id,'spans',si,'people',pi,'img'],img:q.img||null,role:'portrait',item:q.name,years:q.years||''});
  }));
  return out;}
const res={};
for(const cc of Object.keys(RAW)){
  const r=slots(raw(cc));let c=r,gone=[],config=true;
  // corrections only, never the photo overlay this script itself writes
  try{const fixes='scripts/next/countries/'+cc+'-corrections.json';
    fs.accessSync('scripts/next/countries/'+cc+'.js');
    const p=raw(cc),pack={data:p.DATA,life:p.LIFE,famous:p.FAMOUS};
    for(const k in pack)pack[k]=JSON.parse(JSON.stringify(pack[k]));
    let drop;
    if(fs.existsSync(fixes)){ // "family" entries have no photo slot; a returned function removes dropped items
      const list=JSON.parse(fs.readFileSync(fixes,'utf8').replace(/^\uFEFF/,'')).filter(e=>e.file!=='family');
      drop=L.applyCorrections(pack,list,cc);
    }
    // slot paths count in the original data (like the overlay's), so list the slots first, then
    // drop, then leave out the slots whose item is gone
    const items=new Map();
    c=slots({DATA:pack.data,LIFE:pack.life,FAMOUS:pack.famous},items);
    if(typeof drop==='function'){drop();
      const left=new Set();(function walk(o){if(o&&typeof o==='object'){left.add(o);Object.values(o).forEach(walk);}})(pack);
      const here=(s,i)=>!items.has(i)||left.has(items.get(i));
      gone=c.filter((s,i)=>!here(s,i));c=c.filter(here);
    }
  }catch(e){if(e.code!=='ENOENT')throw e;config=false;}
  res[cc]={raw:r,now:c,gone,config};
}
process.stdout.write(JSON.stringify(res));
"""


def load_slots():
    out = subprocess.run(["node", "-e", SLOTS_JS], cwd=ROOT, check=True, capture_output=True, encoding="utf-8")
    return json.loads(out.stdout)


def who(s):
    return (s["file"], s["role"], s["pid"], s["item"]) if s["role"] == "portrait" else (s["file"], tuple(s["path"]))


# ---------------------------------------------------------------- what to look for
# cc | current image (no images/<cc>/ prefix, no extension; several = comma) | what it wrongly shows | sources
# sources, tried in order: xx:Wikipedia title, cat:Commons category, q:Commons search (medium confidence)
FLAGGED = """
de|famous/dresden/manfred-von-ardenne|a gravestone|de:Manfred von Ardenne
de|famous/nuremberg/charles-iv-hrr|an 18th-century family group|de:Karl IV. (HRR)
de|famous/potsdam/friedrich-wilhelm-grosser-kurfuerst|a 19th-century painting of someone else|de:Friedrich Wilhelm (Brandenburg)
de|famous/hanover/otto-iv-hrr|a yawning man (Ducreux self-portrait)|de:Otto IV. (HRR)
de|famous/hamburg/philipp-otto-runge|a Renaissance portrait by Botticelli|de:Philipp Otto Runge
de|famous/mainz/anna-seghers|a 17th-century flower painting|de:Anna Seghers
de|famous/cologne/anno-ii|an engraving of "Conrad Mendel"|de:Anno II. von Köln
de|famous/schwerin/friedrich-franz-ii|a medieval fresco of a pope|de:Friedrich Franz II. (Mecklenburg)
de|famous/potsdam/sebastian-haffner|Wilhelm II and Churchill|de:Sebastian Haffner
de|famous/cologne/meister-eckhart,famous/erfurt/meister-eckhart|a drawing credited as Boccaccio|de:Meister Eckhart
de|famous/schwerin/niklot|a modern man (Alfons Parczewski)|de:Niklot|cat:Niklot
de|famous/kiel/herzog-friedrich-iii-gottorf|an 18th-century prince|de:Friedrich III. (Schleswig-Holstein-Gottorf)
de|famous/hanover/kurt-schwitters|Fred Uhlman (painted by Schwitters)|de:Kurt Schwitters
de|sights/alt-saarbruecken|a gravestone in the woods|de:Alt-Saarbrücken|de:Ludwigskirche (Saarbrücken)|de:Saarbrücker Schloss
de|sights/altstadt-duesseldorf,sights/duesseldorfer-altstadt|an office building behind a fence|de:Düsseldorf-Altstadt|cat:Marktplatz (Düsseldorf)
de|food/rheinischer-sauerbraten|raw meat in a supermarket pack|de:Sauerbraten|cat:Sauerbraten
de|food/rostbraetel|raw marinating meat and bottles|de:Rostbrätel|cat:Rostbrätel
cn|food/buddha-jumps-over-the-wall|a book cover|en:Buddha Jumps Over the Wall|cat:Buddha Jumps Over the Wall
cn|food/northeast-chinese-stew|a book cover|zh:乱炖|zh:东北菜|q:猪肉炖粉条
cn|food/portuguese-egg-tart|a red book cover|en:Egg tart|cat:Pastel de nata of Macau|q:Portuguese egg tart Macau
cn|food/sichuan-hot-pot|a book title page|en:Sichuan hotpot|zh:四川火锅|q:Sichuan hot pot Chengdu
cn|food/three-cup-chicken-style|a blue book cover|en:Three-cup chicken|cat:Sanbeiji
cn|food/yak-meat-dishes|a book cover|q:yak meat dish|q:牦牛肉
cn|food/yunnan-flower-cakes|a book cover|zh:鲜花饼|en:Flower cake|q:鲜花饼
cn|food/nang-bread|an engraving of a lizard|en:Nang (bread)|cat:Nang (bread)|q:Uyghur nan bread Xinjiang
cn|food/hand-grabbed-lamb|a 1912 group of boys|zh:手抓羊肉|q:手抓羊肉
cn|food/pan-fried-buns|hamburgers|en:Shengjian mantou|cat:Shengjian mantou
cn|sights/orange-island|a plate of orange slices|en:Orange Isle|zh:橘子洲|cat:Orange Isle
cn|sights/tengwang-pavilion|a metro station|en:Pavilion of Prince Teng
cn|sights/yellow-crane-tower|a construction crane|en:Yellow Crane Tower
cn|sights/sand-lake|a street plan of Sand Lake, Michigan|zh:沙湖 (宁夏)|cat:Sand Lake (Ningxia)
cn|sights/five-avenues|a plaque|zh:五大道|cat:Five Great Avenues
cn|famous/du-fu|Van Gogh's Doctor Gachet|en:Du Fu
cn|famous/su-shi|a room interior|en:Su Shi
cn|famous/songtsen-gampo|a religious chart, not a person|en:Songtsen Gampo
cn|famous/chen-ning-yang|a school admission ticket|en:Chen-Ning Yang
cn|famous/ban-zhao|a portrait of a man (Zhao Zhiqiang)|en:Ban Zhao
cn|famous/nie-er|a modern photo of a French re-enactor|en:Nie Er
cn|famous/bruce-lee|another man (Bruce Y. Lee)|en:Bruce Lee
cn|famous/xu-shen|the legendary Shen Nong|zh:許慎|cat:Xu Shen
cn|sights/li-river|waterfalls in Laos|en:Li River (Guangxi)
cn|sights/muslim-quarter|Jerusalem|en:Muslim Quarter (Xi'an)|zh:回民街|cat:Muslim Quarter (Xi'an)
cn|sights/saint-sophia-cathedral|the cathedral in Kyiv|en:Saint Sophia Cathedral, Harbin|zh:圣索菲亚大教堂 (哈尔滨)
cn|sights/west-lake|a lake in Sikkim|en:West Lake
cn|sights/yellow-mountain|mountains in Montana|en:Huangshan
us|food/basque-tri-tip|a Basque prayer book|en:Tri-tip|cat:Tri-tip|q:grilled tri-tip
us|food/fry-sauce-burger|a book cover|en:Fry sauce|cat:Fry sauce
us|food/funeral-potatoes|a red book cover|en:Funeral potatoes|cat:Funeral potatoes
us|food/green-chile-stew|a book cover|en:Chile verde|q:green chile stew New Mexico
us|food/meat-and-three|a black book cover|en:Meat and three|q:meat and three plate
us|food/old-bay-shrimp|a novel's cover|q:Old Bay shrimp|q:steamed shrimp Old Bay
us|food/wild-salmon|a scanner test card|q:grilled salmon Alaska|q:sockeye salmon fillet
us|food/buckeye-candy|an old black-and-white building|en:Buckeye candy|cat:Buckeye candy|q:buckeye candy peanut butter chocolate
us|food/grouper-sandwich|men on a bench|q:grouper sandwich
us|sights/tower-bridge|Tower Bridge in London|en:Tower Bridge (Sacramento, California)
us|famous/jean-michel-basquiat|a group at a film festival|en:Jean-Michel Basquiat
us|famous/andrew-johnson|a campaign medal|en:Andrew Johnson
us|sights/nebraska-state-capitol|a construction diagram|en:Nebraska State Capitol
us|sights/historic-centre-of-oklahoma-city|the Taipei library|cat:Downtown Oklahoma City|en:Bricktown, Oklahoma City
us|sights/regional-museum-in-saint-paul|a museum text panel in German|
us|sights/regional-museum-in-salt-lake-city|the back of a postcard|
us|sights/regional-museum-in-oklahoma-city|an old black-and-white gallery, place unknown|
us|food/huckleberry-dessert|a Bakewell tart|q:huckleberry pie|q:huckleberry dessert
es|food/castilian-soup,food/castilian-soup-valladolid|a soup-bus curfew notice|es:Sopa castellana|cat:Sopa castellana|es:Sopa de ajo
es|food/catalan-cream-barcelona|three people|en:Crema catalana|cat:Crema catalana
es|food/ceuta-tapas-ceuta|a manhole cover|q:tapas Ceuta
es|food/fideua-valencia|fried food that is not fideuà|en:Fideuà|cat:Fideuà
es|food/harbour-fish|boats on a beach in India|cat:Port of Ceuta|q:pescado puerto Ceuta
es|food/harbour-fish-ceuta|a harbour in the Netherlands|cat:Port of Ceuta|q:pescado puerto Ceuta
es|food/mountain-stew-santander|a family at a table in an old photo|es:Cocido montañés|cat:Cocido montañés
es|sights/bellver-castle-palma|a floor-plan sign|en:Bellver Castle
es|sights/monte-hacho|an old map|es:Monte Hacho|cat:Monte Hacho
es|sights/sagrada-familia|a wooden chair|en:Sagrada Família
es|famous/felipe-gonzalez|a 17th-century woman in a ruff|es:Felipe González
es|famous/joan-miro|a street scene painted by another artist|es:Joan Miró
es|famous/jose-maria-de-pereda|a book cover|es:José María de Pereda
es|famous/santiago-calatrava|a 1927 photo of another man|es:Santiago Calatrava
es|famous/carmen-de-burgos|a newspaper sheet of many faces|es:Carmen de Burgos
es|food/fried-fish-melilla,food/fried-fish-es-ml|a street food stall in Mosul|es:Pescaíto frito|cat:Pescaíto frito
es|food/cider,food/cider-es-as|a US cidery|es:Sidra de Asturias|cat:Cider of Asturias
it|food/farinata-genova|a man in an old photo|it:Farinata di ceci|cat:Farinata
it|food/strudel|a whirlpool|it:Strudel|cat:Apfelstrudel
it|food/ribollita-it-52|an infographic in Georgian and Armenian script|it:Ribollita|cat:Ribollita
it|sights/ancona-cathedral|a floor plan|it:Cattedrale di Ancona
it|sights/dolomites|a mineral specimen|it:Dolomiti
it|sights/langhe-torino|a geological map|it:Langhe|cat:Langhe
it|sights/two-towers-bologna|a film concert|it:Torri degli Asinelli e della Garisenda
it|sights/two-towers|Uppsala Cathedral|it:Torri degli Asinelli e della Garisenda
it|famous/gae-aulenti|a street sign|it:Gae Aulenti
it|famous/buccio-di-ranallo|a town map|it:Buccio di Ranallo
it|famous/galeazzo-alessi|an altar drawing|it:Galeazzo Alessi
it|famous/italo-svevo|a painting of a woman and a man by another artist|it:Italo Svevo
it|famous/niccolo-dell-arca|a painting of the Lamentation by another artist|it:Niccolò dell'Arca
it|famous/aldo-moro|his captivity photo|it:Aldo Moro
it|famous/alcide-de-gasperi|Bishop Endrici|it:Alcide De Gasperi
it|famous/claudio-magris|Emperor Franz Joseph|it:Claudio Magris
it|famous/karl-heinrich-ulrichs|another man (von Donop)|de:Karl Heinrich Ulrichs
it|sights/cathedral-square,sights/cathedral-square-trento|Pisa Cathedral|it:Piazza del Duomo (Trento)|it:Cattedrale di San Vigilio
it|sights/valley-of-the-temples-palermo|a church in Hawaii|it:Valle dei Templi
it|sights/castello-bastions,sights/castello-bastions-cagliari|a castle in Cape Town|it:Castello (Cagliari)|it:Bastione di Saint Remy|cat:Castello (Cagliari)
it|sights/castello-svevo|the castle of Barletta|it:Castello normanno-svevo (Bari)
it|sights/palatine-chapel|the chapel of the palace in Caserta|it:Cappella Palatina (Palermo)
ru|food/medovik|a cake that is not medovik|en:Medovik|cat:Medovik
ru|food/kuban-wine|a glass of Italian Dolcetto|q:Абрау-Дюрсо вино|q:Kuban wine bottle
"""

# es/it city life: the five sections repeat the street photo. people and housing get no proposal.
# city: politics | education | culture   (xx:title;fallback ...)
CITY_LIFE = {
    "es": """
sevilla|es:Hospital de las Cinco Llagas|es:Real Fábrica de Tabacos de Sevilla|es:Teatro de la Maestranza
zaragoza|es:Palacio de la Aljafería|es:Paraninfo de la Universidad de Zaragoza|es:Teatro Principal de Zaragoza
oviedo|es:Junta General del Principado de Asturias|es:Universidad de Oviedo|es:Teatro Campoamor
palma|es:Parlamento de las Islas Baleares|es:Universidad de las Islas Baleares|es:Teatro Principal de Palma de Mallorca
las-palmas|es:Casas consistoriales de Las Palmas de Gran Canaria|es:Universidad de Las Palmas de Gran Canaria|es:Teatro Pérez Galdós
santander|es:Parlamento de Cantabria|es:Universidad de Cantabria|es:Palacio de Festivales de Cantabria
toledo|es:Cortes de Castilla-La Mancha|es:Real Fábrica de Armas de Toledo|es:Teatro de Rojas
valladolid|es:Cortes de Castilla y León|es:Palacio de Santa Cruz (Valladolid)|es:Teatro Calderón (Valladolid)
barcelona|es:Palacio del Parlamento de Cataluña|es:Edificio histórico de la Universidad de Barcelona|es:Gran Teatro del Liceo
merida|es:Asamblea de Extremadura|es:Centro Universitario de Mérida|es:Museo Nacional de Arte Romano
santiago|es:Parlamento de Galicia|es:Colegio de Fonseca|es:Ciudad de la Cultura de Galicia
madrid|es:Asamblea de Madrid|es:Universidad Complutense de Madrid|es:Museo del Prado
murcia|es:Casa consistorial de Murcia|es:Universidad de Murcia|es:Teatro Romea
pamplona|es:Palacio de Navarra|es:Universidad de Navarra|es:Teatro Gayarre
vitoria|es:Parlamento Vasco|es:Campus de Álava|es:Teatro Principal Antzokia
logrono|es:Parlamento de La Rioja|es:Universidad de La Rioja|es:Teatro Bretón (Logroño)
valencia|es:Palacio de Benicarló|es:Centro Cultural La Nau|es:Teatro Principal de Valencia
ceuta|es:Palacio de la Asamblea de Ceuta|es:Campus Universitario de Ceuta|es:Teatro Auditorio del Revellín
melilla|es:Palacio de la Asamblea de Melilla|es:Campus de Melilla|es:Teatro Kursaal Fernando Arrabal
""",
    "it": """
roma|it:Palazzo Senatorio|it:Città universitaria (Roma)|it:Teatro dell'Opera di Roma
milano|it:Palazzo Marino|it:Ca' Granda|it:Teatro alla Scala
napoli|it:Palazzo San Giacomo|it:Università degli Studi di Napoli Federico II|it:Teatro di San Carlo
torino|it:Palazzo Civico (Torino)|it:Palazzo dell'Università (Torino)|it:Teatro Carignano
firenze|it:Palazzo Vecchio|it:Università degli Studi di Firenze|it:Galleria degli Uffizi
venezia|it:Ca' Farsetti|it:Ca' Foscari|it:Teatro La Fenice
bologna|it:Palazzo d'Accursio|it:Palazzo Poggi|it:Teatro Comunale di Bologna
genova|it:Palazzo Doria-Tursi|it:Palazzo dell'Università (Genova)|it:Palazzo Ducale (Genova)
palermo|it:Palazzo Pretorio (Palermo)|it:Palazzo Chiaramonte-Steri|it:Teatro Massimo Vittorio Emanuele
bari|it:Palazzo di Città (Bari)|it:Palazzo Ateneo (Bari)|it:Teatro Petruzzelli
cagliari|it:Palazzo Civico (Cagliari)|it:Università degli Studi di Cagliari|it:Museo archeologico nazionale di Cagliari
trieste|it:Palazzo del Municipio (Trieste)|it:Università degli Studi di Trieste|it:Teatro lirico Giuseppe Verdi
trento|it:Palazzo Thun (Trento)|it:Palazzo Sardagna|it:Teatro Sociale (Trento)
aosta|it:Hôtel de ville (Aosta)|it:Università della Valle d'Aosta|it:Teatro romano di Aosta
ancona|it:Palazzo del Popolo (Ancona)|it:Università Politecnica delle Marche|it:Teatro delle Muse
perugia|it:Palazzo dei Priori (Perugia)|it:Palazzo Gallenga Stuart|it:Teatro comunale Morlacchi
laquila|it:Palazzo Margherita (L'Aquila)|it:Università degli Studi dell'Aquila|it:Teatro comunale dell'Aquila
campobasso|it:Palazzo San Giorgio (Campobasso)|it:Università degli Studi del Molise|it:Teatro Savoia
potenza|it:Palazzo di Città (Potenza)|it:Università degli Studi della Basilicata|it:Teatro Francesco Stabile
catanzaro|it:Palazzo De Nobili|it:Università degli Studi "Magna Graecia" di Catanzaro|it:Teatro Politeama (Catanzaro)
""",
}
EXTRA_LIFE = [("ru", "kaliningrad", "culture", "a bakery sign", "cat:Kaliningrad Regional Drama Theatre|q:Калининградский областной драматический театр")]

# other city-life sections a correction hid: city|section|sources
LIFE_HIDDEN = {"ru": """
vladikavkaz|culture|q:Осетинский театр Владикавказ
magas|politics|ru:Народное собрание Республики Ингушетия|q:Магас Народное собрание Ингушетии
smolensk|culture|ru:Смоленский государственный академический драматический театр имени А. С. Грибоедова|q:Смоленский драматический театр
ryazan|culture|ru:Рязанский государственный областной театр драмы|q:Рязанский театр драмы
maykop|culture|ru:Национальный театр Республики Адыгея|q:Майкоп театр
"""}

# sights that have no photo because a correction replaced or hid them: item name -> sources
BY_ITEM = {
    "North Carolina Museum of Art": "en:North Carolina Museum of Art|cat:North Carolina Museum of Art|cat:North Carolina Museum of Art buildings",
    "Speck": "cat:Speck of South Tyrol|q:Speck Alto Adige affettato",
    "Paella valenciana": "cat:Paella valenciana|q:paella valenciana pollo conejo",
    "Jianbing": "en:Jianbing|cat:Jianbing|q:jianbing guozi",
    "Piazza del Plebiscito": "it:Piazza del Plebiscito (Ancona)|cat:Piazza del Plebiscito (Ancona)|q:Piazza del Plebiscito Ancona",
    "Via Pretoria": "it:Via Pretoria (Potenza)|cat:Via Pretoria (Potenza)|q:Via Pretoria Potenza",
    "Kathedrale von Sevilla": "es:Catedral de Sevilla", "Torre del Oro": "es:Torre del Oro", "La Seo": "es:Catedral del Salvador de Zaragoza",
    "Campo de San Francisco": "es:Campo de San Francisco", "La Lonja": "es:Lonja de Palma de Mallorca",
    "Catedral de Santa Ana": "es:Catedral de Canarias", "Playa de Las Canteras": "es:Playa de Las Canteras",
    "Casa de Colón": "es:Casa de Colón", "El Sardinero": "es:El Sardinero", "Centro Botín": "es:Centro Botín",
    "Alcázar von Toledo": "es:Alcázar de Toledo", "Kathedrale von Valladolid": "es:Catedral de Valladolid",
    "Iglesia de San Pablo": "es:Iglesia conventual de San Pablo (Valladolid)", "Museo Nacional de Escultura": "es:Museo Nacional de Escultura",
    "Römisches Amphitheater von Mérida": "es:Anfiteatro romano de Mérida", "Römische Brücke": "es:Puente romano de Mérida",
    "Monasterio de San Martín Pinario": "es:Monasterio de San Martín Pinario", "Museo do Pobo Galego": "es:Museo del Pueblo Gallego",
    "Museo Salzillo": "es:Museo Salzillo", "Real Casino de Murcia": "es:Real Casino de Murcia",
    "Kathedrale von Pamplona": "es:Catedral de Santa María la Real de Pamplona", "Zitadelle von Pamplona": "es:Ciudadela de Pamplona",
    "Kathedrale Santa María": "es:Catedral de Santa María de Vitoria", "Grüner Gürtel": "es:Anillo Verde de Vitoria-Gasteiz|cat:Anillo Verde de Vitoria-Gasteiz",
    "Konkathedrale Santa María de la Redonda": "es:Concatedral de Santa María de la Redonda", "Puente de Piedra": "es:Puente de Piedra (Logroño)",
}
FOP_RISK = {"Città universitaria (Roma)": "1930s buildings; Italy has no freedom of panorama",
            "Università degli Studi di Trieste": "1930s-50s main building; Italy has no freedom of panorama",
            "Teatro Politeama (Catanzaro)": "modern building (Portoghesi); Italy has no freedom of panorama"}


def build_targets(only_hidden):
    slots = load_slots()
    targets = {}

    def add(key, cc, status, shows, sources, uses):
        t = targets.setdefault(key, {"key": key, "cc": cc, "status": status, "shows": shows, "sources": sources, "uses": []})
        for u in uses:
            if u["path"] not in [x["path"] for x in t["uses"] if x["file"] == u["file"]]:
                t["uses"].append(u)

    for cc, d in slots.items():
        raw = {who(s): s for s in d["raw"]}
        now = d["now"]

        def use(s):
            old = raw.get(who(s))
            return {"file": s["file"], "path": s["path"], "old": old["img"] if old else None, "role": s["role"],
                    "itemEn": s.get("itemEn", ""), "sid": s.get("sid", ""), "kind": "states" if s["path"][0] == "states" else "cities",
                    "place": s["place"], "placeDe": s["placeDe"], "pid": s["pid"], "item": s["item"], "years": s.get("years", "")}

        if cc == "uk":  # only the hand-picked list: nothing else is searched for
            uk_picks(now, d["gone"], use, add)
            continue
        # nulled by a correction, or an item a correction added without a photo
        hidden = {id(s) for s in now if not s["img"] and (
            raw[who(s)]["img"] if who(s) in raw else s["role"] in ("sights", "food", "portrait"))}
        flagged = []
        for line in FLAGGED.strip().splitlines():
            c, stems, shows, *sources = line.split("|")
            if c != cc:
                continue
            flagged.append((stems.split(","), shows, [x for x in sources if x]))
        taken = set()
        for stems, shows, sources in flagged:
            names = {("images/" if cc == "de" else f"images/{cc}/") + x for x in stems}
            for s in now:
                old = raw.get(who(s))
                path = s["img"] or (old and old["img"])
                if path and path.rsplit(".", 1)[0] in names:
                    # a museum label on a street photo is wrong only for the museum, not the street
                    is_hidden = id(s) in hidden
                    if only_hidden and not is_hidden:
                        continue
                    add(f"{cc}:{stems[0]}", cc, "hidden" if is_hidden else "flagged", shows, sources, [use(s)])
                    taken.add(id(s))
        if cc in CITY_LIFE:
            table = {l.split("|")[0]: l.split("|")[1:] for l in CITY_LIFE[cc].strip().splitlines()}
            for s in now:
                if s["role"] != "life" or s["item"] in ("people", "housing") or s["pid"] not in table:
                    continue
                if only_hidden and id(s) not in hidden:
                    continue
                src = table[s["pid"]][["politics", "education", "culture"].index(s["item"])]
                label = {"politics": "city hall or parliament", "education": "university", "culture": "theatre or museum"}[s["item"]]
                add(f"{cc}:life/{s['pid']}/{s['item']}", cc, "hidden" if id(s) in hidden else "repeated",
                    f"the street photo again (wanted: {label})", [src, "q:" + src.split(":", 1)[1]], [use(s)])
                taken.add(id(s))
        for c, pid, section, shows, sources in EXTRA_LIFE:
            for s in now:
                if c == cc and s["role"] == "life" and s["pid"] == pid and s["item"] == section and (not only_hidden or id(s) in hidden):
                    add(f"{cc}:life/{pid}/{section}", cc, "flagged", shows, sources.split("|"), [use(s)])
                    taken.add(id(s))
        if cc in LIFE_HIDDEN:  # other city-life photos hidden by a correction
            table = {tuple(l.split("|")[:2]): l.split("|")[2:] for l in LIFE_HIDDEN[cc].strip().splitlines()}
            for s in now:
                src = table.get((s["pid"], s["item"])) if s["role"] == "life" and id(s) in hidden and id(s) not in taken else None
                if src:
                    add(f"{cc}:life/{s['pid']}/{s['item']}", cc, "hidden", "hidden by a correction", src, [use(s)])
                    taken.add(id(s))
        for s in sorted(now, key=lambda x: x["path"][0] == "states"):  # city first: it has coordinates
            if id(s) in hidden and id(s) not in taken and s["role"] != "life":
                old = raw.get(who(s))
                status = "hidden" if old and old["item"] == s["item"] else "missing"
                shows = ("hidden by a correction" if status == "hidden" else
                         f"no photo (replaced “{old['item']}”)" if old else "no photo (added by a correction)")
                key = f"{cc}:{s['role']}/{s['item']}" + (f"/{s.get('sid', '')}" if s["role"] in ("sights", "street") else "")
                if s["item"] in BY_ITEM:
                    src = BY_ITEM[s["item"]].split("|")
                elif re.search(r"Regional museum|Historic centre|Regionalmuseum|^Zentrum ", s["item"]):
                    src = []  # generic item: any photo would be a guess
                else:
                    names = [("en", s.get("itemEn") or (s["item"] if s["role"] == "portrait" else "")), ("de", s["item"])] + ([(cc, s["item"])] if cc in ("es", "it", "ru") else [])
                    src = [f"{l}:{n}" for l, n in names if n]
                    place = "" if s["role"] == "food" else " " + s["place"]
                    src.append("q:" + (s.get("itemEn") or s["item"]) + place)
                add(key, cc, status, shows, src, [use(s)])
    for line in OVERRIDE.strip().splitlines():
        key, src = line.split("=")
        if key in targets:
            targets[key]["sources"] = src.split("|")
    return targets


# UK: files picked by hand from Commons metadata. where | what is wrong now | Commons file (without "File:")
# where: life/<city>/<section>, an image stem like FLAGGED's, or famous/<slug>=<name on the page>
UK_PICKS = """
life/london/politics|the street photo again|Palace of Westminster as seen from Westminster Bridge.jpg
life/london/culture|the street photo again|The National Theatre, South Bank, London - geograph.org.uk - 1861458.jpg
life/london/education|the street photo again|Wilkins Building 1, UCL, London - Diliff.jpg
life/london/housing|the street photo again|Early victorian Terrace with 38 bus,N1 - Flickr - sludgegulper.jpg
life/birmingham/politics|the street photo again|Council House, Victoria Square, Birmingham - July 2022.jpg
life/birmingham/culture|the street photo again|Birmingham Hippodrome.jpg
life/birmingham/education|the street photo again|Aston Webb buildings in snow, The University of Birmingham, Dec 2009.jpg
life/birmingham/housing|the street photo again|Terraced housing on Coldbath Lane - geograph.org.uk - 5798357.jpg
life/birmingham/people|the street photo again|04 Night view of BirminghamUK - New Street.jpg
life/manchester/politics|the street photo again|Manchester's epicentre - geograph.org.uk - 5363709.jpg
life/manchester/culture|the street photo again|Palace Theatre, Manchester, September 2017.jpg
life/manchester/education|the street photo again|Old Quadrangle, Manchester 1.jpg
life/manchester/housing|the street photo again|Platt Lane in Rusholme.jpg
life/manchester/people|the street photo again|Market Street (1).jpg
life/liverpool/politics|the street photo again|Liverpool Townhall (7684898060).jpg
life/liverpool/culture|the street photo again|Empire Theatre, Liverpool 2018.jpg
life/liverpool/education|the street photo again|Victoria Gallery and Museum University of Liverpool.jpg
life/liverpool/housing|the street photo again|Bromley Avenue, Greenbank Road, Liverpool - geograph.org.uk - 6191421.jpg
life/liverpool/people|the street photo again|Church Street - geograph.org.uk - 5858710.jpg
life/leeds/politics|the street photo again|Civic Hall, Leeds - geograph.org.uk - 4474866.jpg
life/leeds/culture|the street photo again|Leeds - Grand Theater.jpg
life/leeds/education|the street photo again|Parkinson Leeds Uni 3 27 August 2017.jpg
life/leeds/housing|the street photo again|Florence Street, Leeds - geograph.org.uk - 7011094.jpg
life/leeds/people|the street photo again|Leeds - Briggate - 1.jpg
life/newcastle/politics|the street photo again|Newcastle Civic Centre.JPG
life/newcastle/culture|the street photo again|Theatre Royal, Newcastle.jpg
life/newcastle/education|the street photo again|Newcastle University campus.jpg
life/newcastle/housing|the street photo again|Tyneside flats in Jesmond - geograph.org.uk - 6392411.jpg
life/newcastle/people|the street photo again|Northumberland Street, Newcastle.jpg
life/nottingham/politics|the street photo again|Nottingham City Council - geograph.org.uk - 3266780.jpg
life/nottingham/culture|the street photo again|Theatre Royal, Nottingham - geograph.org.uk - 7313941.jpg
life/nottingham/education|the street photo again|0130 - England, Nottingham, Trent Building HDR -HQ-.jpg
life/nottingham/people|the street photo again|Across Old Market Square - geograph.org.uk - 6972860.jpg
life/cambridge/politics|the street photo again|Cambridge Guildhall.jpg
life/cambridge/culture|the street photo again|Cambridge Arts Theatre, St Edward's Passage 2.JPG
life/cambridge/education|the street photo again|Cambridge University Senate House.jpg
life/cambridge/housing|the street photo again|Terraced houses on Northampton Street, Cambridge - geograph.org.uk - 6828559.jpg
life/cambridge/people|the street photo again|CambridgeMarketSquare.jpg
life/brighton/politics|the street photo again|Hove Town Hall, Norton Road-Tisbury Road-Church Road, Hove (December 2016) (2).JPG
life/brighton/culture|the street photo again|Theatre Royal, New Road, Brighton (NHLE Code 1380103) (May 2020) (3).JPG
life/brighton/education|the street photo again|Falmer House, University of Sussex, Falmer (NHLE Code 1381044) (April 2013) (1).JPG
life/brighton/housing|the street photo again|11–14 Richmond Terrace, Brighton (NHLE Code 1380823) (January 2012).jpg
life/brighton/people|the street photo again|Kensington Gardens, Brighton.jpg
life/bristol/politics|the street photo again|Brandon, Bristol, UK - panoramio.jpg
life/bristol/culture|the street photo again|Bristol Old Vic old and new exterior.jpg
life/bristol/education|the street photo again|University of bristol tower after cleaning arp.jpg
life/bristol/housing|the street photo again|Totterdown houses, from Albert Road railway bridge.jpg
life/edinburgh/politics|the street photo again|Holyrood Parliament Edinburgh (6096619764).jpg
life/edinburgh/culture|the street photo again|Usher Hall, Edinburgh.jpg
life/edinburgh/education|the street photo again|Old College, University of Edinburgh (24923171570).jpg
life/edinburgh/housing|the street photo again|Warrender Park Road, Edinburgh.JPG
life/glasgow/politics|the street photo again|Glasgow City Chambers Exterior.jpg
life/glasgow/culture|the street photo again|Theatre Royal, Hope Street, Glasgow.jpg
life/glasgow/education|the street photo again|University of Glasgow Gilbert Scott Building - Feb 2008.jpg
life/glasgow/housing|the street photo again|Glasgow Tenements (25639105040).jpg
life/glasgow/people|the street photo again|A Sunday stroll in Glasgow (50006991056).jpg
life/cardiff/politics|the street photo again|Senedd, Welsh parliament, Cardiff Bay.jpg
life/cardiff/culture|the street photo again|New Theatre Cardiff.jpg
life/cardiff/education|the street photo again|Cardiff University - geograph.org.uk - 2101364.jpg
life/cardiff/housing|the street photo again|Cottages in Westbury Terrace, Llandaff - geograph.org.uk - 5080186.jpg
life/cardiff/people|the street photo again|The Hayes South in Cardiff.JPG
life/belfast/politics|the street photo again|StormontGeneral.jpg
life/belfast/culture|the street photo again|The Grand Opera House Belfast.jpg
life/belfast/education|the street photo again|Main lanyon building Queen's University Belfast.jpg
life/belfast/housing|the street photo again|Annadale Terrace, Belfast - geograph.org.uk - 1756758.jpg
food/cheddar-cheese|a tasting table with several cheeses|Somerset-Cheddar.jpg
food/pan-haggerty|a bowl of dark stew|-2021-11-25 A dish of Pan haggerty, Trimingham, Norfolk (2).JPG
food/cromer-crab|a small live crab on gravel|Cancer pagurus.jpg
food/gypsy-tart|a dark tart|Kentish Gypsy tart.jpg
food/colchester-oysters|oysters in a US supermarket|FMIB 48318 Colchester Pyefleet Oysters--Three Views.jpeg
sights/pontcysyllte-aqueduct|a wooded river valley, no aqueduct|Pontcysyllte aqueduct arp.jpg
famous/van-morrison=Van Morrison|no photo|Van Morrison at Notodden Blues Festival.JPG
sights/nottingham-castle|a paving mosaic|Nottingham Castle and Gardens 03.jpg
"""


def uk_picks(now, gone, use, add):
    for line in UK_PICKS.strip().splitlines():
        where, shows, title = line.split("|")
        if where.startswith("life/"):
            _, pid, section = where.split("/")
            match = lambda s: s["role"] == "life" and s["pid"] == pid and s["item"] == section
            status = "repeated"
        elif "=" in where:
            where, name = where.split("=")
            match = lambda s: s["role"] == "portrait" and s["item"] == name
            status = "missing"
        else:
            match = lambda s: s["img"] and s["img"].rsplit(".", 1)[0] == "images/uk/" + where
            status = "flagged"
        uses = [s for s in now if match(s)]
        if not uses:
            if any(match(s) for s in gone):  # its item was dropped: nothing to fill
                continue
            raise SystemExit(f"UK_PICKS: no slot for {where}")
        # "old" is what the slot holds now, after the corrections
        add(f"uk:{where}", "uk", status, shows, ["file:File:" + title], [dict(use(s), old=s["img"]) for s in uses])


# exact article / category titles for items whose German or guessed name matched no page
OVERRIDE = """
es:sights/Gotisches Viertel/ES-CT=en:Gothic Quarter, Barcelona
es:famous/joan-miro=en:Joan Miró
es:famous/felipe-gonzalez=en:Felipe González
ru:food/kuban-wine=ru:Абрау-Дюрсо (компания)|cat:Abrau-Durso
ru:life/kaliningrad/culture=ru:Калининградский областной драматический театр
ru:food/Chytschiny=ru:Хычин|en:Khychin|cat:Khychin
ru:food/Dagestanische Teigtaschen=ru:Курзе|cat:Kurze
ru:food/Adygeischer Käse=ru:Адыгейский сыр|en:Circassian cheese
ru:food/Fischpirogge Tscherinjan=ru:Черинянь|cat:Cherinyan
ru:sights/Park Orljonok/RU-VOR=ru:Орлёнок (парк, Воронеж)
ru:sights/Gagarin-Park/RU-CHE=ru:Парк имени Ю. А. Гагарина (Челябинск)|cat:Gagarin Park (Chelyabinsk)
ru:sights/Asejew-Villa/RU-TAM=ru:Усадьба Асеевых (Тамбов)|cat:Aseyev Mansion
ru:sights/Epiphaniaskathedrale/RU-ORL=ru:Богоявленский собор (Орёл)
ru:sights/Schiffshaus/RU-IVA=ru:Дом-корабль (Иваново)
ru:sights/Auferstehungskathedrale/RU-TVE=ru:Воскресенский собор (Тверь)
ru:sights/Regierungsgebäude der Oblast Moskau/RU-MOW=ru:Дом Правительства Московской области
ru:life/vladikavkaz/culture=ru:Северо-Осетинский государственный академический театр имени В. В. Тхапсаева
ru:life/smolensk/culture=ru:Смоленский драматический театр
ru:portrait/Grigori Tschoros-Gurkin=ru:Чорос-Гуркин, Григорий Иванович
ru:portrait/Issa Kodsojew=ru:Кодзоев, Исса Аюбович
ru:portrait/Ortjo Stepanow=ru:Степанов, Ортьё Михайлович
ru:portrait/Choza Namsarajew=ru:Намсараев, Хоца Намсараевич
ru:portrait/Jakow Djatschenko=ru:Дьяченко, Яков Васильевич
ru:portrait/Juri Rytchëu=ru:Рытхэу, Юрий Сергеевич
ru:portrait/Juri Wella=ru:Вэлла, Юрий Кылевич
ru:portrait/Walentin Kolumb=ru:Колумб, Валентин Христофорович
ru:portrait/Sergei Tschawain=ru:Чавайн, Сергей Григорьевич
ru:portrait/Iwan Kuratow=ru:Куратов, Иван Алексеевич
ru:portrait/Alexei Tolstoi=ru:Толстой, Алексей Николаевич
ru:portrait/Tembot Keraschew=ru:Керашев, Тембот Магометович
de:sights/Frauenkirche/DE-BY=de:Frauenkirche (München)|cat:Frauenkirche (Munich)
de:portrait/Ferdinand von Bayern (Kurfürst-Erzbischof)=de:Ferdinand von Bayern (1577–1650)
de:portrait/Otto der Reiche=de:Otto (Meißen)
de:portrait/Eberhard I. (Württ.)=de:Eberhard im Bart
de:portrait/Johannes Hoffmann=de:Johannes Hoffmann (Politiker, 1890)
de:portrait/Ludwig Kraft=de:Ludwig Kraft (Nassau-Saarbrücken)
de:portrait/Michael Müller=de:Michael Müller (Politiker, 1964)
de:portrait/Graf Simon I. von Saarbrücken=de:Simon I. (Saarbrücken)
cn:sights/Ruinen von St. Paul/CN-MO=en:Ruins of Saint Paul's|cat:Ruins of St. Paul's
cn:sights/Französische Konzession/CN-SH=en:Shanghai French Concession|cat:Former French Concession of Shanghai
cn:sights/Donghu-See/CN-HB=en:East Lake (Wuhan)|cat:East Lake (Wuhan)
cn:food/Reganmian=en:Hot dry noodles|cat:Hot dry noodles
cn:sights/Altstadtviertel Sanfang Qixiang/CN-FJ=en:Three Lanes and Seven Alleys|cat:Sanfang Qixiang
cn:sights/Baogong-Park/CN-AH=zh:包公园|cat:Baogong Park
cn:sights/Nanshan-Tempel/CN-HI=en:Nanshan Temple (Sanya)|zh:南山寺 (三亚)
cn:food/Yangrou Paomo=en:Yangrou paomo|cat:Yangrou paomo
cn:food/Mahua=en:Mahua (food)|cat:Mahua
cn:food/Guo Bao Rou=en:Guo bao rou|cat:Guo bao rou
cn:food/Guobaorou=en:Guo bao rou|cat:Guo bao rou
cn:food/buddha-jumps-over-the-wall=zh:佛跳墙|cat:Buddha Jumps Over the Wall
us:sights/Nevada State Museum/US-NV=en:Nevada State Museum, Carson City|cat:Nevada State Museum
us:sights/First State Heritage Park/US-DE=cat:First State Heritage Park
us:sights/Michigan History Museum/US-MI=en:Michigan History Center|cat:Michigan Historical Museum
us:sights/South Dakota Cultural Heritage Center/US-SD=cat:South Dakota Cultural Heritage Center
us:sights/Vermont History Museum/US-VT=en:Vermont Historical Society|cat:Vermont History Museum
us:food/Marionberry Pie=en:Marionberry|cat:Marionberry pies
us:sights/Innenstadt von Montgomery/US-AL=cat:Downtown Montgomery, Alabama
us:sights/Innenstadt von Jackson/US-MS=cat:Downtown Jackson, Mississippi
us:sights/Innenstadt von Lincoln/US-NE=cat:Downtown Lincoln, Nebraska
us:sights/Innenstadt von Columbus/US-OH=cat:Downtown Columbus, Ohio
us:sights/Innenstadt von Springfield/US-IL=cat:Downtown Springfield, Illinois
us:sights/Innenstadt von Dover/US-DE=cat:Downtown Dover, Delaware
es:life/murcia/culture=es:Teatro de Romea|cat:Teatro Romea
es:sights/Römisches Amphitheater von Mérida/ES-EX=es:Anfiteatro de Mérida|cat:Roman amphitheatre of Mérida
es:sights/Real Casino de Murcia/ES-MC=es:Casino de Murcia|cat:Real Casino de Murcia
es:sights/Casa de Colón/ES-CN=es:Casa de Colón (Las Palmas de Gran Canaria)|cat:Casa de Colón (Las Palmas)
es:sights/Campo de San Francisco/ES-AS=es:Campo de San Francisco (Oviedo)|cat:Campo de San Francisco (Oviedo)
es:life/logrono/culture=es:Teatro Bretón de los Herreros|cat:Teatro Bretón (Logroño)
es:life/vitoria/culture=es:Teatro Principal (Vitoria)|cat:Teatro Principal (Vitoria-Gasteiz)
es:life/santiago/education=es:Colegio de Fonseca (Santiago de Compostela)|cat:Colexio de Fonseca
es:life/valencia/education=es:La Nau|cat:La Nau (Universitat de València)
it:sights/two-towers-bologna=it:Due torri|cat:Two Towers (Bologna)
it:sights/two-towers=it:Due torri|cat:Two Towers (Bologna)
it:life/trieste/culture=it:Teatro Verdi (Trieste)|cat:Teatro Verdi (Trieste)
it:life/perugia/culture=it:Teatro Francesco Morlacchi|cat:Teatro Morlacchi
it:life/venezia/education=it:Ca' Foscari (palazzo)|cat:Ca' Foscari (Venice)
it:life/genova/education=it:Palazzo dell'Università di Genova|cat:Palazzo dell'Università (Genoa)
it:life/bari/education=it:Palazzo Ateneo|cat:Palazzo Ateneo (Bari)
it:life/bari/politics=it:Palazzo di Città (Bari)|cat:Teatro Piccinni (Bari)
it:life/trento/politics=it:Palazzo Thun (Trento)|cat:Palazzo Thun (Trento)
it:life/aosta/politics=it:Municipio di Aosta|cat:Town hall of Aosta
it:life/campobasso/culture=it:Teatro Savoia (Campobasso)|cat:Teatro Savoia (Campobasso)
it:food/Olive all’ascolana=it:Oliva all'ascolana|cat:Olive all'ascolana
"""


# ---------------------------------------------------------------- polite HTTP

LAST = [0.0]
GAP = 2.5  # seconds between requests; Wikimedia throttles anonymous scripts hard
UPLOAD_GAP = 12.0  # image server: stricter


def request(url, method="GET"):
    for attempt in range(20):
        check_time()
        wait = (UPLOAD_GAP if "//upload." in url and "/thumb/" not in url else GAP) - (time.monotonic() - LAST[0])
        if wait > 0:
            time.sleep(wait)
        req = urllib.request.Request(url, method=method, headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                LAST[0] = time.monotonic()
                return r.headers, r.read() if method == "GET" else b""
        except urllib.error.HTTPError as e:
            LAST[0] = time.monotonic()
            if e.code == 403:
                body = e.read(400).decode("utf-8", "replace")
                raise SystemExit(f"403 from {urllib.parse.urlsplit(url).netloc}: {body}\nStopping (contact details may be required).")
            if e.code in (429, 500, 502, 503, 504):
                pause = (int(e.headers.get("Retry-After") or 0) or 5 * (attempt + 1)) + 2
                if time.monotonic() + pause > DEADLINE[0]:
                    print(f"server asks to wait {pause} s", file=sys.stderr)
                    time.sleep(min(pause, 60))
                    raise Budget
                said = re.sub(r"<[^>]+>|\s+", " ", e.read(1500).decode("utf-8", "replace")).strip()[-300:]
                print(f"HTTP {e.code} from {urllib.parse.urlsplit(url).netloc}, waiting {pause} s: {said}", flush=True)
                time.sleep(pause)
                continue
            raise
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            print("network:", e, flush=True)
            time.sleep(3 * (attempt + 1))
    raise Budget


def api(host, **params):
    params.update(format="json", formatversion="2", maxlag="5")
    url = f"https://{host}/w/api.php?" + urllib.parse.urlencode(sorted(params.items()))
    cache = TMP / (hashlib.sha256(url.encode()).hexdigest()[:32] + ".json")
    if cache.exists():
        return json.loads(cache.read_text(encoding="utf-8"))
    for _ in range(200):
        headers, body = request(url)
        data = json.loads(body)
        if data.get("error", {}).get("code") == "maxlag":
            print("maxlag, waiting", flush=True)
            time.sleep(int(headers.get("Retry-After") or 5))
            continue
        if data.get("error", {}).get("code", "").startswith(("cirrussearch-too-busy", "ratelimited")):
            print("search busy, waiting", flush=True)
            time.sleep(30)
            continue
        if "error" in data:
            raise SystemExit(f"API error: {data['error']}\n{url}")
        TMP.mkdir(parents=True, exist_ok=True)
        cache.write_text(json.dumps(data), encoding="utf-8")
        return data
    raise Budget


def chunks(items, n=50):
    items = list(items)
    for i in range(0, len(items), n):
        yield items[i:i + n]


def pages_by_title(host, titles, **params):
    """{asked title: page} for up to any number of titles, 50 per call."""
    out = {}
    for part in chunks(sorted(set(titles))):
        merged, renames, cont = {}, {}, {}
        while True:
            data = api(host, action="query", titles="|".join(part), redirects="1", **params, **cont)
            q = data.get("query", {})
            for r in q.get("normalized", []) + q.get("redirects", []) + q.get("converted", []):
                renames[r["from"]] = r["to"]
            for p in q.get("pages", []):
                m = merged.setdefault(p["title"], {})
                for k, v in p.items():
                    if isinstance(v, list):
                        m.setdefault(k, []).extend(v)
                    else:
                        m[k] = v
            if "continue" not in data:
                break
            cont = data["continue"]
        for t in part:
            end = t
            for _ in range(3):
                end = renames.get(end, end)
            out[t] = merged.get(end, {"missing": True})
    return out


# ---------------------------------------------------------------- candidates

def year_of(claim):
    try:
        v = claim[0]["mainsnak"]["datavalue"]["value"]["time"]
        return int(v[1:5]) * (-1 if v[0] == "-" else 1)
    except (KeyError, IndexError, TypeError):
        return None


def value(claims, prop):
    try:
        best = sorted(claims[prop], key=lambda c: c.get("rank") != "preferred")[0]
        return best["mainsnak"]["datavalue"]["value"]
    except (KeyError, IndexError):
        return None


def km(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a["latitude"], a["longitude"], b["lat"], b["lon"]))
    return 6371 * math.acos(min(1, math.sin(la1) * math.sin(la2) + math.cos(la1) * math.cos(la2) * math.cos(lo1 - lo2)))


def resolve_articles(targets):
    """{'xx:Title': {qid, lead, p18, category, coord, born, died, description}} (None if no article)."""
    wanted = {}
    for t in targets:
        for s in t["sources"]:
            lang, _, title = s.partition(":")
            if lang not in ("cat", "q", "file"):
                wanted.setdefault(lang, set()).add(title)
    arts, qids = {}, {}
    for lang, titles in wanted.items():
        pages = pages_by_title(f"{lang}.wikipedia.org", titles, prop="pageprops|pageimages",
                               piprop="name", pilicense="free", pilimit="max", ppprop="wikibase_item|disambiguation")
        for title, p in pages.items():
            props = p.get("pageprops", {})
            if p.get("missing") or "disambiguation" in props:
                arts[f"{lang}:{title}"] = None
                continue
            a = arts[f"{lang}:{title}"] = {"qid": props.get("wikibase_item"), "lead": p.get("pageimage")}
            if a["qid"]:
                qids.setdefault(a["qid"], []).append(a)
    for part in chunks(sorted(qids)):
        data = api("www.wikidata.org", action="wbgetentities", ids="|".join(part), props="claims")
        for qid, e in data.get("entities", {}).items():
            claims = e.get("claims", {})
            for a in qids.get(qid, []):
                a.update(p18=value(claims, "P18"), category=value(claims, "P373"), coord=value(claims, "P625"),
                         born=year_of(claims.get("P569")), died=year_of(claims.get("P570")))
    return arts


def city_coords(targets):
    wanted = {}
    for t in targets:
        u = t["uses"][0]
        if u["role"] in ("sights", "life", "street") and u["path"][0] != "states":
            wanted[u["place"]] = None
    pages = pages_by_title("en.wikipedia.org", wanted, prop="coordinates", colimit="max") if wanted else {}
    return {name: p["coordinates"][0] for name, p in pages.items() if p.get("coordinates")}


def doubts_for(t, a, coords):
    """Why this article might not be the item (empty list = it checks out)."""
    u, out = t["uses"][0], []
    if u["role"] == "portrait" and a.get("born"):
        years = [int(x) for x in re.findall(r"\d+", u["years"])][:2]
        died = a.get("died") or 2026
        if years and not any(a["born"] - 3 <= y <= died + 3 for y in years):
            out.append(f"page says {u['years']}, Wikidata {a['born']}–{a.get('died') or ''}")
    if u["role"] == "sights" and t["status"] != "flagged" and t["sources"] and t["uses"][0]["item"] not in BY_ITEM and not a.get("coord"):
        out.append("article has no coordinates to check the place")
    city = coords.get(u["place"])
    if city and a.get("coord"):
        limit = 60 if u["role"] == "life" else 150
        d = km(a["coord"], city)
        if d > limit:
            out.append(f"{d:.0f} km from {u['place']}")
    return out


def file_titles(t, arts, coords, deep, shallow=False, search=True):
    """Ordered candidate files: [(file title, how it was found, high-confidence route, doubts)]."""
    out, cats = [], []
    for s in t["sources"]:
        lang, _, title = s.partition(":")
        if lang in ("cat", "q") and shallow or lang == "q" and not search:
            continue
        if lang in ("cat", "q") and not deep and any(row[2] for row in out):
            continue
        if lang == "file":
            out.append((title, "picked by hand from Commons", True, []))
        elif lang == "cat":
            cats.append((title, "file in the Commons category “%s”" % title, []))
        elif lang == "q":
            data = api("commons.wikimedia.org", action="query", list="search", srsearch=title + " filetype:bitmap",
                       srnamespace="6", srlimit="8")
            out += [(h["title"], "Commons search for “%s”" % title, False, []) for h in data["query"]["search"]]
        else:
            a = arts.get(s)
            if not a:
                continue
            doubts = doubts_for(t, a, coords)
            if a.get("p18"):
                out.append(("File:" + a["p18"], f"Wikidata image of {title} ({a['qid']})", not doubts, doubts))
            if a.get("lead"):
                out.append(("File:" + a["lead"].replace("_", " "), f"lead image of {lang}.wikipedia “{title}”", not doubts, doubts))
            if a.get("category"):
                cats.append((a["category"], f"file in the Commons category of {title} ({a['qid']})", doubts))
        # category files come after the article images of every source
    if shallow or (not deep and any(row[2] for row in out)):
        cats = []
    for name, how, doubts in cats:
        data = api("commons.wikimedia.org", action="query", list="categorymembers", cmtitle="Category:" + name,
                   cmtype="file", cmlimit="30")
        files = [m["title"] for m in data["query"]["categorymembers"]]
        key = [w for w in re.findall(r"\w{4,}", name.lower())]
        files.sort(key=lambda f: not any(w in f.lower() for w in key))
        out += [(f, how, not doubts, doubts) for f in files[:14]]
    seen, unique = set(), []
    for row in out:
        k = row[0].replace("_", " ")
        if k not in seen:
            seen.add(k)
            unique.append((k,) + row[1:])
    return unique


def used_files():
    text = (ROOT / "images" / "ATTRIBUTION.md").read_text(encoding="utf-8")
    return {urllib.parse.unquote(m).replace("_", " ") for m in re.findall(r"/wiki/(File(?::|%3A)[^)\s]+)", text)}


BAD_NAME = re.compile(r"(\.svg|\.pdf|\.djvu|\.tiff?|\.gif)$|\b(map|mapa|mappa|karte|plan|planta|pianta|logo|coat of arms|escudo|stemma|wappen|flag|"
                      r"signature|locator|diagram|book|cover|title page|autograph|grave|tomb|tombe|plaque|placa|targa|seal|grab)\b|地图|地圖", re.I)


def clean(text):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", text or ""))).strip()


def licence_of(meta):
    name = clean(meta.get("LicenseShortName", {}).get("value"))
    code = (meta.get("License", {}).get("value") or "").lower()
    if re.search(r"\b(nc|nd)\b", name.lower() + " " + code.replace("-", " ")):
        return None
    m = re.fullmatch(r"CC BY(-SA)? (\d\.\d)( [a-z-]+)?", name, re.I)
    if not (m or name in ("CC0", "Public domain", "PD")):
        return None
    url = meta.get("LicenseUrl", {}).get("value") or ""
    if not url:
        url = {"CC0": "https://creativecommons.org/publicdomain/zero/1.0/"}.get(name, "")
    if m and not url:
        return None
    return name, url


def file_info(titles):
    pages = pages_by_title("commons.wikimedia.org", titles, prop="imageinfo|categories", cllimit="max", clshow="!hidden",
                           iiprop="url|size|mime|extmetadata", iiurlwidth="1280", iiextmetadatalanguage="en",
                           iiextmetadatafilter="LicenseShortName|License|LicenseUrl|Artist|Credit|ImageDescription|Restrictions|GPSLatitude|GPSLongitude")
    return pages


def judge(title, page, portrait, taken):
    """(candidate dict, None) or (None, why not)."""
    if page.get("missing") and not page.get("imageinfo"):
        return None, "not on Commons"
    info = page.get("imageinfo")
    if not info:
        return None, "no file information"
    info = info[0]
    meta = info.get("extmetadata", {})
    lic = licence_of(meta)
    if not lic:
        return None, "licence not PD/CC0/CC BY/CC BY-SA"
    if info["mime"] not in ("image/jpeg", "image/png", "image/webp"):
        return None, "not a photo format"
    if BAD_NAME.search(title[5:]):
        return None, "map, plan, logo, cover or grave by its name"
    if info["width"] < (300 if portrait else 800):
        return None, "too small"
    if title in taken:
        return None, "already used in images/ATTRIBUTION.md"
    author = clean(meta.get("Artist", {}).get("value")) or clean(meta.get("Credit", {}).get("value"))
    if not author and lic[0] != "Public domain" and lic[0] != "CC0":
        return None, "no author to credit"
    gps = None
    if meta.get("GPSLatitude") and meta.get("GPSLongitude"):
        gps = {"lat": float(meta["GPSLatitude"]["value"]), "lon": float(meta["GPSLongitude"]["value"])}
    return {"title": title, "page": info["descriptionurl"], "author": author[:160] or "unknown", "licence": lic[0],
            "licenceUrl": lic[1], "width": info["width"], "height": info["height"], "bytes": info["size"],
            "mime": info["mime"], "thumb": info.get("thumburl") or info["url"], "gps": gps,
            "description": clean(meta.get("ImageDescription", {}).get("value"))[:200],
            "categories": [c["title"][9:] for c in page.get("categories", [])][:6]}, None


# ---------------------------------------------------------------- state

def load_state():
    if STATE.exists():
        return json.loads(STATE.read_text(encoding="utf-8"))
    return {"entries": {}, "review": {}}


def save_state(state):
    tmp = STATE.with_suffix(".tmp")
    tmp.write_text(json.dumps(state, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    os.replace(tmp, STATE)


def pick(state, entry):
    """The candidate to show or take: the accepted one, else the best not yet rejected."""
    r = state["review"].get(entry["key"], {})
    cands = [c for c in entry.get("candidates", []) if c["title"] not in r.get("rejected", {})]
    if r.get("ok"):
        cands = [c for c in cands if c["title"] == r["ok"]] or cands
    used = {v.get("ok") for k, v in state["review"].items() if k != entry["key"]}
    cands = [c for c in cands if c["title"] not in used]
    if r.get("none"):
        return None
    return cands[0] if cands else None


def cmd_find(args):
    state = load_state()
    targets = build_targets(args.only_hidden)
    if args.cc:
        targets = {k: t for k, t in targets.items() if t["cc"] == args.cc}
    if not args.only_hidden:
        gone = [k for k, e in state["entries"].items() if k not in targets and (not args.cc or e["cc"] == args.cc)]
        for k in gone:
            del state["entries"][k]
        if gone:
            print("dropped (item no longer exists or no longer needs a photo):", ", ".join(gone))
    for key, t in targets.items():  # keep uses current even when the candidates are cached
        if key in state["entries"]:
            state["entries"][key].update(t)
    def wants(k, t):
        e = state["entries"].get(k, {})
        if args.refresh or e.get("sources_done") != t["sources"]:
            return True
        if args.shallow or state["review"].get(k, {}).get("none"):
            return False
        return not e.get("deep") and not pick(state, e) and t["sources"]  # everything rejected: look wider
    todo = [t for k, t in targets.items() if wants(k, t)]
    order = ["street", "sights", "food", "portrait", "life"]
    todo.sort(key=lambda t: order.index(t["uses"][0]["role"]))
    taken = used_files()
    print(f"{len(targets)} subjects, {len(todo)} to search")
    for batch in chunks(todo, 10):
        arts = resolve_articles(batch)
        coords = city_coords(batch)
        deep = {t["key"]: t["key"] in state["entries"] and state["entries"][t["key"]].get("sources_done") == t["sources"] for t in batch}
        lists = {t["key"]: file_titles(t, arts, coords, deep[t["key"]], args.shallow, not args.no_search) for t in batch}
        info = file_info([row[0] for rows in lists.values() for row in rows[:24]])
        for t in batch:
            portrait = t["uses"][0]["role"] == "portrait"
            cands, refused = [], {}
            for title, how, high, doubts in lists[t["key"]][:24]:
                # a hand-picked file may be one the site already has (checked by eye)
                c, why = judge(title, info.get(title, {"missing": True}), portrait, set() if how.startswith("picked") else taken)
                if not c:
                    refused[why] = refused.get(why, 0) + 1
                    continue
                city = coords.get(t["uses"][0]["place"])
                if city and c["gps"] and t["uses"][0]["role"] in ("sights", "life"):
                    d = km({"latitude": c["gps"]["lat"], "longitude": c["gps"]["lon"]}, city)
                    if d > 150:
                        refused["photo taken too far away"] = refused.get("photo taken too far away", 0) + 1
                        continue
                c.update(how=how, confidence="high" if high else "medium", doubts=doubts)
                cands.append(c)
            # high-confidence first; inside a level keep the source order, landscape before portrait format
            article = lambda c: not c["how"].startswith(("Wikidata", "lead"))
            cands.sort(key=lambda c: (c["confidence"] != "high", article(c), (not portrait) and c["width"] < c["height"]))
            state["entries"][t["key"]] = dict(t, candidates=cands[:8], refused=refused, sources_done=t["sources"],
                                           deep=not args.shallow and (deep[t["key"]] or not any(c["confidence"] == "high" for c in cands)))
        save_state(state)
        print(f"  searched {sum(1 for k in targets if k in state['entries'])}/{len(targets)}", flush=True)
    # thumbnail sizes for what would be taken
    for n, e in enumerate(state["entries"].values()):
        c = None if args.cc and e["cc"] != args.cc else pick(state, e)
        if c and "thumbBytes" not in c and c["confidence"] != "high":
            headers, _ = request(c["thumb"], "HEAD")
            c["thumbBytes"] = int(headers.get("Content-Length") or 0)
            if n % 10 == 0:
                save_state(state)
    save_state(state)
    print("find done")


# ---------------------------------------------------------------- fetch and look

PICS = TMP / "pics"


def local(c):
    return PICS / (hashlib.sha256(c["title"].encode()).hexdigest()[:20] + ".img")


def cmd_fetch(args):
    from PIL import Image, ImageDraw, ImageFont, ImageOps
    Image.MAX_IMAGE_PIXELS = 100_000_000
    state = load_state()
    PICS.mkdir(parents=True, exist_ok=True)
    wanted = []
    for key, e in state["entries"].items():
        c = pick(state, e)
        if args.cc and e["cc"] != args.cc:
            continue
        if not c or c["confidence"] != "high" or state["review"].get(key, {}).get("ok") == c["title"]:
            continue
        wanted.append((key, e, c))
    # originals are heavily throttled: take a standard thumbnail size instead where one is big enough
    small = [c for _, _, c in wanted if "/thumb/" not in c["thumb"] and c["width"] > 960 and not local(c).exists()]
    for part in chunks(small, 50):
        pages = pages_by_title("commons.wikimedia.org", [c["title"] for c in part], prop="imageinfo", iiprop="url", iiurlwidth="960")
        for c in part:
            c["thumb"] = pages[c["title"]]["imageinfo"][0]["thumburl"]
    wanted.sort(key=lambda row: "/thumb/" not in row[2]["thumb"])  # originals last
    done = 0
    try:
        for key, e, c in wanted:
            path = local(c)
            if not path.exists():
                try:
                    _, body = request(c["thumb"])
                except urllib.error.HTTPError as ex:
                    print("could not download", c["title"], ex.code, flush=True)
                    continue
                try:
                    with Image.open(io.BytesIO(body)) as im:
                        im.verify()
                except Exception:
                    state["review"].setdefault(key, {}).setdefault("rejected", {})[c["title"]] = "download is not a readable image"
                    continue
                path.write_bytes(body)
            c["thumbBytes"] = path.stat().st_size
            done += 1
            if done % 12 == 0:
                print(f"{done}/{len(wanted)}", flush=True)
                save_state(state)
    except Budget:
        print("stopping the downloads here; drawing what there is", flush=True)
    finally:
        save_state(state)
        print(f"downloaded {done}/{len(wanted)} waiting for a look", flush=True)
    if not args.sheets:
        return
    out = Path(args.sheets)
    out.mkdir(parents=True, exist_ok=True)
    font = ImageFont.truetype("arial.ttf", 15)
    w, h, band = 400, 300, 60
    rows = [(k, e, c) for k, e, c in wanted if local(c).exists()]
    for n in range(0, len(rows), 12):
        part = rows[n:n + 12]
        sheet = Image.new("RGB", (w * 4, (h + band) * ((len(part) + 3) // 4)), "white")
        draw = ImageDraw.Draw(sheet)
        for i, (key, e, c) in enumerate(part):
            x, y = (i % 4) * w, (i // 4) * (h + band)
            with Image.open(local(c)) as im:
                im = ImageOps.exif_transpose(im).convert("RGB")
                im.thumbnail((w - 8, h - 8))
                sheet.paste(im, (x + 4, y + 4))
            u = e["uses"][0]
            name = f"{u['item']} [{u['place']}] {u['years']}"
            for j, line in enumerate((f"{n + i + 1}. {e['cc']} {name}"[:52], c["title"][5:57], c["how"][:52])):
                draw.text((x + 6, y + h + j * 18), line, font=font, fill="black")
        name = out / f"{args.name}-{n // 12 + 1:02d}.jpg"
        sheet.save(name, quality=85)
        print(name)
    (out / f"{args.name}.json").write_text(json.dumps(
        {str(i + 1): {"key": k, "title": c["title"]} for i, (k, e, c) in enumerate(rows)}, ensure_ascii=False, indent=1), encoding="utf-8")


def cmd_review(args):
    """FILE: {"index": sheet .json, "reject": {"3": "why"}, "none": {"key": "why"}}: all other numbers are accepted."""
    state = load_state()
    spec = json.loads(Path(args.file).read_text(encoding="utf-8"))
    index = json.loads(Path(spec["index"]).read_text(encoding="utf-8")) if spec.get("index") else {}
    for n, row in index.items():
        r = state["review"].setdefault(row["key"], {})
        if n in spec.get("reject", {}):
            r.setdefault("rejected", {})[row["title"]] = spec["reject"][n]
            r.pop("ok", None)
        else:
            r["ok"] = row["title"]
    for key, why in spec.get("none", {}).items():
        r = state["review"].setdefault(key, {})
        r["none"] = why
        r.pop("ok", None)
    save_state(state)


# ---------------------------------------------------------------- publish

def slug(key):
    text = key.split(":", 1)[1].replace("life/", "")
    for a, b in (("ä", "ae"), ("ö", "oe"), ("ü", "ue"), ("ß", "ss")):
        text = text.lower().replace(a, b)
    import unicodedata
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    text = re.sub(r"^(famous|sights|food)/", "", text)
    return re.sub(r"[^a-z0-9]+", "-", text).strip("-")


def atomic_json(path, data):
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    os.replace(tmp, path)


# Commons "author" fields that are a sentence, a link or a mail note: the name to print instead
AUTHORS = {
    "File:04 Night view of BirminghamUK - New Street.jpg": "Marek Ślusarczyk (Tupungato)",
    "File:-2021-11-25 A dish of Pan haggerty, Trimingham, Norfolk (2).JPG": "Kolforn",
    "File:Cambridge Arts Theatre, St Edward's Passage 2.JPG": "SlimVirgin (uploader)",
    "File:StormontGeneral.jpg": "robertpaulyoung (Flickr)",
    "File:The Hayes South in Cardiff.JPG": "Welshleprechaun",
    "File:Newcastle Civic Centre.JPG": "Bob Castle at English Wikipedia",
}


def cmd_publish(args):
    from PIL import Image, ImageOps
    state = load_state()
    build_now = build_targets(False)  # overlays follow today's corrections, never stored indices
    for cc in [args.cc] if args.cc else NAMES:
        folder = ROOT / "next" / "photos" / cc
        overlay_file = HERE / "countries" / f"{cc}-photos.json"
        credits, overlay, names = [], [], set()
        for key, e in sorted(state["entries"].items()):
            c = pick(state, e)
            if e["cc"] != cc or not c or state["review"].get(key, {}).get("ok") != c["title"] or key not in build_now:
                continue
            name = slug(key)
            while name in names:
                name += "-2"
            names.add(name)
            folder.mkdir(parents=True, exist_ok=True)
            target = folder / f"{name}.jpg"
            raw = local(c).read_bytes() if local(c).exists() else None
            changes = "resized" if c["width"] > 1280 else "none"
            if raw:
                with Image.open(io.BytesIO(raw)) as im:
                    if im.format == "JPEG" and max(im.size) <= 2600:
                        data = raw
                    else:
                        im = ImageOps.exif_transpose(im)
                        if im.mode != "RGB":
                            rgba = im.convert("RGBA")
                            im = Image.new("RGB", rgba.size, "white")
                            im.paste(rgba, mask=rgba.getchannel("A"))
                        im.thumbnail((1280, 2600))
                        buf = io.BytesIO()
                        im.save(buf, "JPEG", quality=87)
                        data = buf.getvalue()
                        changes = "resized, converted to JPEG"
                tmp = target.with_suffix(".tmp")
                tmp.write_bytes(data)
                os.replace(tmp, target)
            elif not target.exists():
                print("missing download, run fetch again:", key)
                continue
            rel = f"next/photos/{cc}/{name}.jpg"
            author = AUTHORS.get(c["title"], c["author"]).translate(str.maketrans("[]|", "()/"))  # as the credit table writes it
            credits.append({"file": rel, "page": c["page"], "title": c["title"], "author": author,
                            "licence": c["licence"], "licenceUrl": c["licenceUrl"], "changes": changes})
            for u in build_now[key]["uses"]:
                overlay.append({"file": u["file"], "path": u["path"], "old": u["old"], "new": rel})
        # order matters while other sessions build: photos, then credits, then overlay; the reverse when removing
        old_credits = json.loads((folder / "credits.json").read_text(encoding="utf-8")) if (folder / "credits.json").exists() else []
        if credits:  # first every file either overlay may name, then the overlay, then the final credits
            now_files = {x["file"] for x in credits}
            atomic_json(folder / "credits.json", credits + [x for x in old_credits if x["file"] not in now_files])
            atomic_json(overlay_file, overlay)
            atomic_json(folder / "credits.json", credits)
        else:
            overlay_file.unlink(missing_ok=True)
        if folder.exists():
            keep = {Path(x["file"]).name for x in credits} | ({"credits.json"} if credits else set())
            for f in folder.iterdir():
                if f.name not in keep:
                    f.unlink()
        size = sum((ROOT / x["file"]).stat().st_size for x in credits)
        print(f"{cc}: {len(credits)} photos, {len(overlay)} uses, {size / 1e6:.1f} MB")


# ---------------------------------------------------------------- report

def md(text):
    return str(text).replace("|", "/").replace("[", "(").replace("]", ")")


def cmd_report(args):
    state = load_state()
    entries = list(state["entries"].values())
    files = {(cc, x["title"]): (ROOT / x["file"]).stat().st_size for cc in NAMES
             if (f := ROOT / "next" / "photos" / cc / "credits.json").is_file()
             for x in json.loads(f.read_text(encoding="utf-8"))}
    rows, stats = {}, {}
    for e in entries:
        c = pick(state, e)
        r = state["review"].get(e["key"], {})
        accepted = bool(c) and r.get("ok") == c["title"]
        s = stats.setdefault(e["cc"], {"subjects": 0, "added": 0, "proposed": 0, "none": 0, "bytes": 0})
        s["subjects"] += 1
        if not c:
            s["none"] += 1
        else:
            s["added" if accepted else "proposed"] += 1
            s["bytes"] += files.get((e["cc"], c["title"]), 0) if accepted else 0
        rows.setdefault(e["cc"], []).append((e, c, r, accepted))
    total = {k: sum(s[k] for s in stats.values()) for k in ("subjects", "added", "proposed", "none", "bytes")}
    out = ["# Replacement photos", "",
           f"**{total['subjects']} items** need a photo. **{total['added']}** got one that was downloaded and looked at, "
           f"**{total['proposed']}** have only a suggestion (not downloaded, please look before using), "
           f"**{total['none']}** have no safe match. Total size of the chosen photos: **{total['bytes'] / 1e6:.1f} MB**.", "",
           "| Country | Items | Added | Suggestion only | No match | MB |", "| --- | --- | --- | --- | --- | --- |"]
    for cc in NAMES:
        if cc in stats:
            s = stats[cc]
            out.append(f"| {NAMES[cc]} | {s['subjects']} | {s['added']} | {s['proposed']} | {s['none']} | {s['bytes'] / 1e6:.1f} |")
    out += ["", "How to read it: “flagged” = the old photo is wrong; “hidden” = a correction already removed it; "
            "“repeated” = the street photo used again; “missing” = the item is new and never had a photo. "
            "“Looked at” means a small copy was checked by eye on a contact sheet. It is not an expert identification: "
            "for portraits, dishes and buildings the match also rests on the Commons/Wikipedia description.", ""]
    for cc in NAMES:
        if cc not in rows:
            continue
        out += [f"## {NAMES[cc]}", "",
                "| Place · item | Old photo | New photo (click to see) | Author, licence | Size | Checked |",
                "| --- | --- | --- | --- | --- | --- |"]
        for e, c, r, accepted in sorted(rows[cc], key=lambda x: (x[0]["uses"][0]["place"], x[0]["key"])):
            u = e["uses"][0]
            places = ", ".join(dict.fromkeys(x["placeDe"] for x in e["uses"]))
            what = f"{md(places)} · **{md(u['item'])}**"
            before = f"{e['status']}: {md(e['shows'])}"
            rejected = "; ".join(f"rejected {md(t[5:45])}: {md(w)}" for t, w in r.get("rejected", {}).items())
            if not c:
                why = r.get("none") or ("nothing passed the checks" if e["sources"] else "generic item, nothing specific to show")
                out.append(f"| {what} | {before} | **no safe match** ({md(why)}) |  |  | {rejected} |")
                continue
            lic = f"[{c['licence']}]({c['licenceUrl']})" if c["licenceUrl"] else c["licence"]
            risk = next((v for k, v in FOP_RISK.items() if any(k in x for x in e["sources"])), "")
            note = "looked at, accepted" if accepted else f"not looked at ({c['confidence']})"
            note = "; ".join(x for x in (note, c["how"] and md(c["how"]), "; ".join(c["doubts"]), risk, rejected) if x)
            url = c["page"].replace("(", "%28").replace(")", "%29")
            out.append(f"| {what} | {before} | [{md(c['title'][5:])}]({url}) | {md(c['author'][:60])}, {lic} | "
                       f"{c['width']}×{c['height']}, {c['bytes'] / 1e6:.1f} MB → {files.get((e['cc'], c['title']), 0) / 1e6:.2f} MB | {note} |")
        out.append("")
    out += ["## Not in this list", "",
            "- City life “people” and “housing” in Spain and Italy: no proposal, by design.",
            "- Items that never had a photo in the original data (not caused by a correction) were not filled.",
            "- Weak but correct photos and paintings by the artist themselves were kept.",
            "- US city life (270 empty places) was not attempted: it was not on the priority list.",
            "- Potenza, Via Pretoria: Commons has historic photos of the street only as TIFF files, which were not allowed.",
            "- “No safe match” means: searched by Wikipedia article, Commons category and (partly) free text, and what turned up was wrong or unclear. It does not prove that no photo exists."]
    REPORT.write_text("\n".join(out) + "\n", encoding="utf-8")
    print(json.dumps({"total": total, "countries": stats}))


def main():
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("command", choices=["find", "fetch", "review", "publish", "report"])
    p.add_argument("file", nargs="?")
    p.add_argument("--cc", choices=NAMES, help="only this country (find, fetch, publish)")
    p.add_argument("--only-hidden", action="store_true")
    p.add_argument("--no-search", action="store_true", help="no free-text searches (they only give suggestions, and the search server is often busy)")
    p.add_argument("--shallow", action="store_true", help="article images only (few requests); run before a full find")
    p.add_argument("--refresh", action="store_true", help="search every subject again")
    p.add_argument("--budget", type=float, default=0, help="stop after this many seconds; rerun to continue")
    p.add_argument("--sheets", help="folder for contact sheets (fetch)")
    p.add_argument("--name", default="new", help="contact sheet name prefix")
    args = p.parse_args()
    if args.budget:
        DEADLINE[0] = time.monotonic() + args.budget
    try:
        {"find": cmd_find, "fetch": cmd_fetch, "review": cmd_review, "publish": cmd_publish, "report": cmd_report}[args.command](args)
    except Budget:
        print("time budget used up: run the same command again to continue")
        sys.exit(2)


if __name__ == "__main__":
    main()
