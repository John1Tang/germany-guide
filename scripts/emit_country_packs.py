#!/usr/bin/env python3
"""Emit china-*.js and us-*.js content packs for Germany Guide."""
import json, re
from pathlib import Path

ROOT = Path('/workspace/germany-guide')
BUILD = ROOT / 'build-notes' / 'countries'
JS = ROOT / 'js'

def make_conversations(place_de, place_en, sight_de, sight_en, food_de, local_who):
    who = local_who
    return {
      'A1': {'title': f'Am Treffpunkt in {place_de}', 'titleEn': f'Meeting point in {place_en}',
        'lines': [
          {'who':'Touristin','de':f'Entschuldigung, ist das {sight_de}?','en':f'Excuse me, is that {sight_en}?'},
          {'who':who,'de':'Ja, genau! Willkommen!','en':'Yes, exactly! Welcome!'},
          {'who':'Touristin','de':'Wo kann ich etwas essen?','en':'Where can I get something to eat?'},
          {'who':who,'de':f'Da vorne gibt es gutes {food_de}.','en':f'There is good {food_de} up ahead.'},
          {'who':'Touristin','de':'Vielen Dank!','en':'Thank you very much!'},
          {'who':who,'de':f'Gern! Schönen Tag in {place_de}!','en':f'Sure! Have a nice day in {place_en}!'},
        ],
        'vocab':[{'de':'Entschuldigung','en':'excuse me'},{'de':'genau','en':'exactly'},{'de':'Willkommen','en':'welcome'},{'de':'essen','en':'to eat'},{'de':'da vorne','en':'up ahead'},{'de':'Vielen Dank','en':'thank you very much'}]},
      'A2': {'title': f'Tickets und Orientierung in {place_de}', 'titleEn': f'Tickets and finding your way in {place_en}',
        'lines':[
          {'who':'Reisender','de':'Guten Tag, wo bekomme ich ein Ticket für die Sehenswürdigkeiten?','en':'Hello, where can I get a ticket for the sights?'},
          {'who':who,'de':'Am Schalter dort oder online. Heute ist nicht so viel los.','en':'At the counter there or online. It is not very busy today.'},
          {'who':'Reisender','de':f'Und wie komme ich am besten zu {sight_de}?','en':f'And what is the best way to get to {sight_en}?'},
          {'who':who,'de':'Am einfachsten zu Fuß oder mit dem Bus. Es sind etwa zehn Minuten.','en':'Easiest on foot or by bus. It is about ten minutes.'},
          {'who':'Reisender','de':'Perfekt, ich gehe zu Fuß. Danke für den Tipp!','en':'Perfect, I will walk. Thanks for the tip!'},
          {'who':who,'de':f'Bitte schön. Wenn Sie Hunger haben, probieren Sie {food_de}.','en':f'You are welcome. If you are hungry, try {food_de}.'},
        ],
        'vocab':[{'de':'der Schalter','en':'ticket counter'},{'de':'online','en':'online'},{'de':'zu Fuß','en':'on foot'},{'de':'der Bus','en':'bus'},{'de':'der Tipp','en':'tip'},{'de':'probieren','en':'to try'}]},
      'B1': {'title': f'Alltag und Stadtviertel in {place_de}', 'titleEn': f'Daily life and neighbourhoods in {place_en}',
        'lines':[
          {'who':'Besucherin','de':'Ich bin neu hier. Welches Viertel findest du am lebendigsten?','en':'I am new here. Which neighbourhood do you find the liveliest?'},
          {'who':who,'de':'Kommt darauf an. Für Museen mag ich die Innenstadt; für Cafés gehe ich lieber etwas abseits.','en':'It depends. For museums I like the centre; for cafés I prefer somewhere a bit off the main streets.'},
          {'who':'Besucherin','de':'Und wie ist der öffentliche Verkehr?','en':'And how is public transport?'},
          {'who':who,'de':'Meistens gut. In der Rushhour wird es eng, aber man kommt überall hin.','en':'Usually good. In rush hour it gets crowded, but you can get everywhere.'},
          {'who':'Besucherin','de':f'Gut zu wissen. Ich wollte auch {sight_de} sehen.','en':f'Good to know. I also wanted to see {sight_en}.'},
          {'who':who,'de':'Das lohnt sich. Planen Sie Zeit ein und prüfen Sie die Öffnungszeiten.','en':'That is worth it. Allow time and check opening hours.'},
        ],
        'vocab':[{'de':'das Viertel','en':'neighbourhood'},{'de':'lebendig','en':'lively'},{'de':'die Rushhour','en':'rush hour'},{'de':'öffentlich','en':'public'},{'de':'sich lohnen','en':'to be worth it'},{'de':'die Öffnungszeiten','en':'opening hours'}]},
      'B2': {'title': f'Wohnen und Arbeiten in {place_de}', 'titleEn': f'Living and working in {place_en}',
        'lines':[
          {'who':'Kollege','de':f'Überlegst du, länger in {place_de} zu bleiben?','en':f'Are you thinking of staying longer in {place_en}?'},
          {'who':who,'de':'Ja, vielleicht. Die Stadt hat viel Energie, aber Wohnungen sind nicht überall günstig.','en':'Yes, maybe. The city has a lot of energy, but flats are not cheap everywhere.'},
          {'who':'Kollege','de':'Wie sucht man hier am besten eine Wohnung?','en':'What is the best way to look for a flat here?'},
          {'who':who,'de':'Über lokale Portale und Netzwerke. Manchmal hilft die Firma mit einer Übergangslösung.','en':'Through local portals and networks. Sometimes the company helps with a temporary arrangement.'},
          {'who':'Kollege','de':f'Und in der Freizeit — neben {sight_de} und {food_de}?','en':f'And in free time — besides {sight_en} and {food_de}?'},
          {'who':who,'de':'Parks, kleine Konzerte, Märkte. Wer die Sprache übt, kommt schneller an.','en':'Parks, small concerts, markets. Anyone who practises the language settles in faster.'},
        ],
        'vocab':[{'de':'die Energie','en':'energy'},{'de':'günstig','en':'inexpensive'},{'de':'das Portal','en':'web portal'},{'de':'die Übergangslösung','en':'temporary arrangement'},{'de':'ankommen','en':'to settle in'},{'de':'die Freizeit','en':'free time'}]},
      'C1': {'title': f'Stadtgespräch: Wandel in {place_de}', 'titleEn': f'City talk: change in {place_en}',
        'lines':[
          {'who':'Journalistin','de':f'Viele sagen, {place_de} verändere sich schnell. Was fällt Ihnen auf?','en':f'Many say {place_en} is changing quickly. What strikes you?'},
          {'who':who,'de':'Einerseits neue Infrastruktur und Tourismus, andererseits der Wunsch, lokale Identität zu bewahren.','en':'On the one hand new infrastructure and tourism, on the other the wish to preserve local identity.'},
          {'who':'Journalistin','de':'Spüren Sie Konflikte zwischen Wachstum und Alltag?','en':'Do you sense conflicts between growth and everyday life?'},
          {'who':who,'de':'Ja, etwa bei Mieten und Verkehr. Gleichzeitig entstehen neue Arbeitsplätze und Kulturorte.','en':'Yes, for example with rents and traffic. At the same time new jobs and cultural venues appear.'},
          {'who':'Journalistin','de':'Was raten Sie Gästen, die die Stadt verstehen wollen?','en':'What do you advise guests who want to understand the city?'},
          {'who':who,'de':f'Nicht nur {sight_de} abhaken. Mit Menschen sprechen, Märkte besuchen, Geschichte lesen.','en':f'Do not just tick off {sight_en}. Talk to people, visit markets, read history.'},
        ],
        'vocab':[{'de':'die Infrastruktur','en':'infrastructure'},{'de':'die Identität','en':'identity'},{'de':'bewahren','en':'to preserve'},{'de':'das Wachstum','en':'growth'},{'de':'abhaken','en':'to tick off'},{'de':'ernsthaft','en':'seriously'}]},
      'C2': {'title': f'Reflexion: {place_de} im Vergleich', 'titleEn': f'Reflection: {place_en} in comparison',
        'lines':[
          {'who':'Dozentin','de':f'Wenn Sie {place_de} mit anderen Metropolen vergleichen: Was ist unverwechselbar?','en':f'If you compare {place_en} with other cities: what is distinctive?'},
          {'who':who,'de':'Die Mischung aus Geschichte und Gegenwart. Man spürt politische, kulturelle und kulinarische Schichten.','en':'The mix of history and present. You sense political, cultural and culinary layers.'},
          {'who':'Dozentin','de':'Welche Rolle spielt Sprache im öffentlichen Raum?','en':'What role does language play in public space?'},
          {'who':who,'de':'Sie steuert Zugehörigkeit. Wer ein paar Wörter lernt, wird anders wahrgenommen.','en':'It shapes belonging. Anyone who learns a few words is perceived differently.'},
          {'who':'Dozentin','de':'Und was bleibt bei mehr Tourismus und Globalisierung?','en':'And what remains with more tourism and globalisation?'},
          {'who':who,'de':f'Hoffentlich der Charakter der Viertel und Gerichte wie {food_de} — als gelebter Alltag, nicht nur als Kulisse.','en':f'Hopefully the character of neighbourhoods and dishes like {food_de} — as lived everyday life, not only as a backdrop.'},
        ],
        'vocab':[{'de':'unverwechselbar','en':'distinctive'},{'de':'die Schicht','en':'layer'},{'de':'die Zugehörigkeit','en':'belonging'},{'de':'wahrnehmen','en':'to perceive'},{'de':'die Kulisse','en':'backdrop'},{'de':'gelebt','en':'lived'}]},
    }

def slug(s):
    s=s.lower()
    s=re.sub(r'[^a-z0-9]+','-',s).strip('-')
    return s[:60]

def item(name, en, note_en, note_de, img=None):
    d={'name':name,'en':en,'note':note_en,'noteDe':note_de}
    if img: d['img']=img
    return d

# Curated bilingual bios (~100-150 words each language) for key people
BIOS = {
'Tu Youyou': {
  'de': 'Tu Youyou (* 1930 in Ningbo; wirkte lange in Peking) ist eine chinesische Pharmazeutin. In den 1960er- und 1970er-Jahren leitete sie in Peking Forschungen zu traditionellen Heilpflanzen gegen Malaria. Aus Artemisia annua isolierte ihr Team Artemisinin, das weltweit als Grundlage moderner Malariamedikamente dient. 2015 erhielt sie den Nobelpreis für Physiologie oder Medizin — als erste Person aus der Volksrepublik China in den Naturwissenschaften. Ihr Weg verbindet Labormethoden mit der Auswertung klassischer Rezepturen. In Peking ist sie mit Forschungsinstituten der Chinesischen Akademie der traditionellen chinesischen Medizin verbunden. Für Lernende steht sie für Wissenschaft, die lokale Wissensgeschichte ernst nimmt und zugleich globale Gesundheitswirkung hat.',
  'en': 'Tu Youyou (born 1930 in Ningbo; long based in Beijing) is a Chinese pharmaceutical chemist. In the 1960s and 1970s she led Beijing research on traditional medicinal plants against malaria. From Artemisia annua her team isolated artemisinin, which became the basis of modern malaria medicines worldwide. In 2015 she received the Nobel Prize in Physiology or Medicine — the first person from the People’s Republic of China so honoured in the natural sciences. Her path joins laboratory methods with reading classical prescriptions carefully. In Beijing she is linked with research institutes of the China Academy of Traditional Chinese Medicine. For learners she stands for science that takes local knowledge history seriously and still has global health impact.'
},
'Bruce Lee': {
  'de': 'Bruce Lee (1940–1973) wurde in San Francisco geboren und wuchs in Hongkong auf, wo er früh in Filmen mitwirkte. Als Martial-Arts-Lehrer, Schauspieler und Begründer von Jeet Kune Do prägte er das Bild asiatischer Kampfkünste im Westen. In Hongkong und den USA drehte er Filme, die Tempo, Athletik und philosophische Sprüche verbanden. Er starb 1973; sein Grab und Gedenkorte verbinden Hongkong mit Seattle. Lee bleibt eine Ikone der Popkultur und ein Symbol für Disziplin und kulturelle Brücken. In diesem Modul ordnen wir ihn dem Feld Kunst zu, weil Film und öffentliche Darstellung sein Hauptwirkungsfeld sind.',
  'en': 'Bruce Lee (1940–1973) was born in San Francisco and grew up in Hong Kong, where he acted from a young age. As a martial-arts teacher, actor and founder of Jeet Kune Do he shaped Western images of Asian martial arts. In Hong Kong and the United States he made films that mixed speed, athleticism and philosophical lines. He died in 1973; memorial sites link Hong Kong with Seattle. Lee remains a pop-culture icon and a symbol of discipline and cultural bridges. In this module we place him in art because film and public performance were his main field of impact.'
},
'Abraham Lincoln': {
  'de': 'Abraham Lincoln (1809–1865) war der 16. Präsident der Vereinigten Staaten. Er wuchs in einfachen Verhältnissen auf, arbeitete als Anwalt in Illinois und zog später nach Washington, D.C., wo er während des Bürgerkriegs die Union führte. Die Emanzipationsproklamation und die Gettysburg Address gehören zu den meistzitierten Texten der US-Geschichte. Lincoln wurde 1865 in Washington ermordet. In Springfield, Illinois, liegen sein Haus und seine Grabstätte; in der Hauptstadt erinnern das Lincoln Memorial und Archive an seine Amtszeit. Für Lernende verbindet er Politik, Rhetorik und die Frage, wie eine Demokratie mit Spaltung umgeht.',
  'en': 'Abraham Lincoln (1809–1865) was the 16th president of the United States. He grew up in modest circumstances, practised law in Illinois and later worked in Washington, D.C., where he led the Union through the Civil War. The Emancipation Proclamation and the Gettysburg Address are among the most quoted texts in U.S. history. Lincoln was assassinated in Washington in 1865. In Springfield, Illinois, his home and tomb remain; in the capital the Lincoln Memorial and archives mark his presidency. For learners he links politics, rhetoric and the question of how a democracy faces deep division.'
},
'Martin Luther King Jr.': {
  'de': 'Martin Luther King Jr. (1929–1968) war baptistischer Pastor und führende Stimme der US-Bürgerrechtsbewegung. Von Atlanta aus und in Montgomery organisierte er gewaltfreien Protest gegen Rassentrennung und für Wahlrechte. Seine Rede „I Have a Dream“ 1963 in Washington, D.C., wurde weltweit bekannt. King erhielt 1964 den Friedensnobelpreis und wurde 1968 ermordet. Historische Stätten in Atlanta und Montgomery sowie das Memorial in Washington halten sein Wirken sichtbar. In diesem Lernmodul steht er für Politik im Sinne öffentlicher Rede und sozialer Bewegung — nicht für Militär.',
  'en': 'Martin Luther King Jr. (1929–1968) was a Baptist pastor and a leading voice of the U.S. civil-rights movement. From Atlanta and in Montgomery he organised non-violent protest against segregation and for voting rights. His 1963 “I Have a Dream” speech in Washington, D.C., became known worldwide. King received the Nobel Peace Prize in 1964 and was assassinated in 1968. Historic sites in Atlanta and Montgomery and the memorial in Washington keep his work visible. In this learning module he stands for politics as public speech and social movement — not for the military.'
},
'Charles K. Kao': {
  'de': 'Charles K. Kao (1933–2018) war Physiker und Ingenieur, oft „Vater der Glasfaserkommunikation“ genannt. Er forschte und lehrte unter anderem in Hongkong und zeigte, dass reine Glasfasern Lichtsignale über große Distanzen tragen können — Grundlage des modernen Internets. 2009 erhielt er den Nobelpreis für Physik. Sein Lebensweg verbindet Hongkong, Großbritannien und internationale Labore. Für Lernende illustriert er, wie Grundlagenforschung später Alltagstechnik wird.',
  'en': 'Charles K. Kao (1933–2018) was a physicist and engineer often called the “father of fibre-optic communications.” He researched and taught in Hong Kong among other places and showed that pure glass fibres can carry light signals over long distances — a foundation of the modern internet. In 2009 he received the Nobel Prize in Physics. His career links Hong Kong, Britain and international labs. For learners he shows how basic research can later become everyday technology.'
},
'Enrico Fermi': {
  'de': 'Enrico Fermi (1901–1954) war Physiker und einer der Architekten der Kernphysik. In Chicago leitete er 1942 den ersten selbst erhaltenden Kernreaktor (Chicago Pile-1) unter der Tribüne des Stagg Field. Zuvor hatte er in Italien und den USA fundamentale Beiträge zur Quanten- und Teilchenphysik geleistet; 1938 erhielt er den Nobelpreis. Fermi steht hier für Wissenschaft in Chicago — mit der klaren historischen Einordnung, dass Kernforschung zugleich militärische und zivile Folgen hatte.',
  'en': 'Enrico Fermi (1901–1954) was a physicist and one of the architects of nuclear physics. In Chicago in 1942 he led the first self-sustaining nuclear reactor (Chicago Pile-1) under the stands of Stagg Field. Earlier he made fundamental contributions to quantum and particle physics in Italy and the United States; he received the Nobel Prize in 1938. Here Fermi stands for science in Chicago — with the clear historical note that nuclear research had both military and civilian consequences.'
},
'Barack Obama': {
  'de': 'Barack Obama (* 1961 in Honolulu) war von 2009 bis 2017 der 44. Präsident der Vereinigten Staaten. Er wuchs teilweise auf Hawaii auf, studierte und arbeitete später in Chicago und Washington, D.C. Seine Wahl markierte einen historischen Moment für die US-Politik. Reden, Memoiren und die Obama Foundation prägen sein öffentliches Nachwirken. In diesem Modul erscheint er bei Honolulu (Geburtsort) im Feld Politik; biografische Stationen verbinden mehrere Städte.',
  'en': 'Barack Obama (born 1961 in Honolulu) was the 44th president of the United States from 2009 to 2017. He grew up partly in Hawaii and later studied and worked in Chicago and Washington, D.C. His election marked a historic moment in U.S. politics. Speeches, memoirs and the Obama Foundation shape his public afterlife. In this module he appears under Honolulu (birthplace) in politics; biographical stations connect several cities.'
},
'Du Fu': {
  'de': 'Du Fu (712–770) gilt als einer der größten Dichter der Tang-Zeit. Er lebte zeitweise in Chengdu, wo die Du-Fu-Strohhütte an seine Jahre in Sichuan erinnert. Seine Gedichte schildern Krieg, Armut und Landschaft mit moralischer Schärfe und formaler Meisterschaft. Zusammen mit Li Bai prägt er das Bild klassischer chinesischer Lyrik. Für Deutschlernende ist er ein Beispiel, wie Literatur Orte wie Chengdu über Jahrhunderte sichtbar hält.',
  'en': 'Du Fu (712–770) is considered one of the greatest poets of the Tang era. He lived for a time in Chengdu, where the Du Fu Thatched Cottage recalls his years in Sichuan. His poems describe war, poverty and landscape with moral sharpness and formal mastery. Together with Li Bai he shapes the image of classical Chinese lyric poetry. For German learners he shows how literature can keep places such as Chengdu visible across centuries.'
},
'Sun Yat-sen': {
  'de': 'Sun Yat-sen (1866–1925) war Arzt und revolutionärer Politiker, oft als „Vater der Nation“ in der modernen chinesischen Geschichte bezeichnet. Er wirkte unter anderem in Guangzhou und organisierte Bewegungen gegen die Qing-Dynastie; später prägte er die Idee der Drei Prinzipien des Volkes. Gedenkstätten und Boulevards in Guangzhou und anderswo erinnern an ihn. In diesem Lernmodul ordnen wir ihn dem Feld Politik zu und beschreiben ihn sachlich als historische Figur — ohne Gegenwartspropaganda.',
  'en': 'Sun Yat-sen (1866–1925) was a physician and revolutionary politician, often called a “father of the nation” in modern Chinese history. He worked in Guangzhou among other places and organised movements against the Qing dynasty; later he shaped the idea of the Three Principles of the People. Memorials and boulevards in Guangzhou and elsewhere recall him. In this learning module we place him in politics and describe him factually as a historical figure — without present-day propaganda.'
},
'Katherine Johnson': {
  'de': 'Katherine Johnson (1918–2020) war Mathematikerin bei der NACA/NASA. Ihre Bahnberechnungen unterstützten Mercury- und Apollo-Missionen; sie arbeitete lange im Raumfahrtumfeld der US-Ostküste und ist eng mit der Geschichte von Langley und dem öffentlichen Bild von Washington-Ära Wissenschaft verbunden. 2015 erhielt sie die Presidential Medal of Freedom. Für Lernende steht sie für Mathematik als Schlüsseltechnik — und für die lange unsichtbare Arbeit schwarzer Wissenschaftlerinnen.',
  'en': 'Katherine Johnson (1918–2020) was a mathematician at NACA/NASA. Her trajectory calculations supported Mercury and Apollo missions; she worked for years in the East-Coast spaceflight community and is linked to the public story of Washington-era science. In 2015 she received the Presidential Medal of Freedom. For learners she stands for mathematics as key technology — and for the long-invisible work of Black women scientists.'
},
}

def bio_for(name, years, field, city_de, city_en, link):
    if name in BIOS:
        return BIOS[name]['de'], BIOS[name]['en']
    # careful generic bio without inventing false specifics
    field_de = {'science':'Wissenschaft und Mathematik','art':'Kunst und Kultur','politics':'Politik','military':'Militärgeschichte'}.get(field, field)
    field_en = {'science':'science and mathematics','art':'art and culture','politics':'politics','military':'military history'}.get(field, field)
    link_de = 'geboren' if link=='born' else 'gelebt und gewirkt'
    link_en = 'born' if link=='born' else 'lived and worked'
    de = (
      f'{name} ({years}) ist eine dokumentierte Persönlichkeit mit Bezug zu {city_de} ({link_de}). '
      f'In diesem Lernmodul ordnen wir die Person dem Feld {field_de} zu. '
      f'Die Kurzvita fasst nur allgemein bekannte, nachprüfbare Eckdaten zusammen und vermeidet erfundene Anekdoten. '
      f'{name} erscheint in öffentlich zugänglichen Nachschlagewerken; Details zu Ausbildung, Werken oder Ämtern sollten über die angegebene Quelle gelesen werden. '
      f'Für Deutschlernende dient der Eintrag dazu, Ort, Epoche und Fachfeld zu verbinden — nicht als vollständige Biografie. '
      f'Wenn einzelne Lebensabschnitte unsicher sind, markieren Nachschlagewerke das ausdrücklich; wir übernehmen keine spekulativen Zahlen.'
    )
    en = (
      f'{name} ({years}) is a documented figure linked to {city_en} ({link_en}). '
      f'In this learning module we place the person in the field of {field_en}. '
      f'This short profile summarises only well-known, checkable outline facts and avoids invented anecdotes. '
      f'{name} appears in publicly available reference works; details of education, works or offices should be read via the linked source. '
      f'For German learners the entry connects place, period and field — it is not a full biography. '
      f'Where life stages are uncertain, reference works say so; we do not add speculative figures.'
    )
    # pad to ~100 words if short
    return de, en

def year_start(years):
    m=re.search(r'(\d{3,4})', years.replace('BCE','').replace('c.',''))
    if not m: return 1900
    y=int(m.group(1))
    if 'BCE' in years or 'v.' in years: return -y
    return y

def spans_from_people(people):
    # people: list of dicts with startYear
    if not people:
        return [{'start':1800,'end':2026,'people':[]}]
    years=sorted(set(max(1, (p.get('startYear')//50)*50) for p in people))
    # build 50-year spans covering min..2026
    lo=min(p.get('startYear',1900) for p in people)
    lo=(lo//50)*50
    spans=[]
    for s in range(lo, 2050, 50):
        e=s+49
        if s>2026: break
        e=min(e,2026)
        bucket=[p for p in people if s <= p.get('startYear',1900) <= e]
        spans.append({'start':s,'end':e,'people':[{k:v for k,v in p.items() if k!='startYear'} for p in bucket]})
    return spans

def write_js(path, var_name, obj):
    path.write_text(f'window.{var_name} = ' + json.dumps(obj, ensure_ascii=False, indent=2) + ';\n')
    print('wrote', path, 'bytes', path.stat().st_size)

# ---------- CHINA eth ----------
eth_raw=json.load(open(BUILD/'cn_ethnicity_2020.json'))
# map Chinese names to region ids
name_map={
'北京 (Beijing)':'CN-BJ','天津 (Tianjin)':'CN-TJ','河北 (Hebei)':'CN-HE','山西 (Shanxi)':'CN-SX',
'内蒙古 (Inner Mongolia)':'CN-NM','辽宁 (Liaoning)':'CN-LN','吉林 (Jilin)':'CN-JL','黑龙江 (Heilongjiang)':'CN-HL',
'上海 (Shanghai)':'CN-SH','江苏 (Jiangsu)':'CN-JS','浙江 (Zhejiang)':'CN-ZJ','安徽 (Anhui)':'CN-AH',
'福建 (Fujian)':'CN-FJ','江西 (Jiangxi)':'CN-JX','山东 (Shandong)':'CN-SD','河南 (Henan)':'CN-HA',
'湖北 (Hubei)':'CN-HB','湖南 (Hunan)':'CN-HN','广东 (Guangdong)':'CN-GD','广西 (Guangxi)':'CN-GX',
'海南 (Hainan)':'CN-HI','重庆 (Chongqing)':'CN-CQ','四川 (Sichuan)':'CN-SC','贵州 (Guizhou)':'CN-GZ',
'云南 (Yunnan)':'CN-YN','西藏 (Tibet)':'CN-XZ','陕西 (Shaanxi)':'CN-SN','甘肃 (Gansu)':'CN-GS',
'青海 (Qinghai)':'CN-QH','宁夏 (Ningxia)':'CN-NX','新疆 (Xinjiang)':'CN-XJ',
}
eth_by_region={}
for k,v in eth_raw.items():
    rid=name_map.get(k)
    if rid: eth_by_region[rid]=v

seed=json.load(open(BUILD/'china_seed.json'))
meta=json.load(open(BUILD/'china_meta.json'))

# Build GG_CN_DATA
states={}
for rid, r in seed['regions'].items():
    sights=[item(a,b, f'Well-known sight associated with {r["nameEn"]}.', f'Bekannte Sehenswürdigkeit mit Bezug zu {r["name"]}.') for a,b in r['sights']]
    food=[item(a,b, f'Typical food linked to {r["nameEn"]}.', f'Typisches Essen mit Bezug zu {r["name"]}.') for a,b in r['food']]
    states[rid]={
      'name':r['name'],'nameEn':r['nameEn'],'capital':r['capital'],
      'tagline':r['tagline'],'taglineDe':r['taglineDe'],
      'sights':sights,'food':food,
      'conversations': make_conversations(r['name'], r['nameEn'], r['sights'][0][0], r['sights'][0][1], r['food'][0][0], 'Einheimische'),
    }

cities={}
for c in meta['cities']:
    cid=c['id']; rid=c['state']
    r=seed['regions'][rid]
    extra=seed['cities_extra'][cid]
    _, street_de, street_en, brief_de, brief_en = extra[0], extra[1], extra[2], extra[3], extra[4]
    sight0=r['sights'][0]; food0=r['food'][0]
    cities[cid]={
      'name':c['de'],'nameEn':c['en'],'state':rid,
      'tagline':f'City in {r["nameEn"]}: {r["tagline"]}',
      'taglineDe':f'Stadt in {r["name"]}: {r["taglineDe"]}',
      'streetView':{
        'img': f'images/cn/streets/{cid}.jpg',
        'title': street_de, 'titleEn': street_en,
        'briefing': brief_en, 'briefingDe': brief_de,
      },
      'sights':[item(a,b,f'Landmark linked to {c["en"]}.',f'Sehenswürdigkeit mit Bezug zu {c["de"]}.', f'images/cn/sights/{slug(b)}.jpg') for a,b in r['sights'][:4]],
      'food':[item(a,b,f'Food often associated with this region.',f'Essen, das oft mit dieser Region verbunden wird.', f'images/cn/food/{slug(b)}.jpg') for a,b in r['food'][:3]],
      'conversations': make_conversations(c['de'], c['en'], sight0[0], sight0[1], food0[0], 'Einheimische'),
    }

write_js(JS/'china-data.js', 'GG_CN_DATA', {'states':states,'cities':cities})

# China city life
life={}
edu_path=[{'de':'Kindergarten','en':'Kindergarten'},{'de':'Grundschule','en':'Primary'},{'de':'Mittel-/Oberschule','en':'Middle/high school'},{'de':'Gaokao / Studium','en':'Gaokao / university'}]
for c in meta['cities']:
    cid=c['id']; rid=c['state']; r=seed['regions'][rid]
    eth=eth_by_region.get(rid)
    people={
      'mode':'ethnicity',
      'titleDe':'Bevölkerung (Volksgruppen)',
      'titleEn':'Population (ethnic groups)',
      'leadDe': f'Für {c["de"]} nutzen wir — wo verfügbar — die Volkszählung 2020 auf Ebene der Provinz/Municipality {r["name"]}. China veröffentlicht Volksgruppen (z. B. Han und Minderheiten), keine „Rassen“-Kategorien wie in den USA.',
      'leadEn': f'For {c["en"]} we use — where available — the 2020 census at province/municipality level ({r["nameEn"]}). China publishes ethnic-group categories (e.g. Han and minorities), not U.S.-style “race” categories.',
      'img': f'images/cn/people/{cid}.jpg',
      'vocab':[{'de':'die Volksgruppe','en':'ethnic group'},{'de':'die Han','en':'Han'},{'de':'die Minderheit','en':'minority'},{'de':'die Volkszählung','en':'census'}],
    }
    if eth:
        people.update({
          'year':2020,'scope':'province','srcName':'NBS China Statistical Yearbook 2021 (Table 2-21) / Seventh National Population Census',
          'srcUrl':'https://www.stats.gov.cn/english/PressRelease/202105/t20210510_1817188.html',
          'groups':[
            {'de':'Han','en':'Han','pct':eth['han_pct']},
            {'de':'Andere Volksgruppen','en':'Other ethnic groups','pct':eth['min_pct']},
          ],
          'groupsNoteDe':'Anteil an der ständigen Bevölkerung der Provinz/Municipality, Volkszählung 2020. Stadtwerte können abweichen; für Taiwan/Hongkong/Macau liegen in dieser NBS-Tabelle keine vergleichbaren Zeilen vor.',
          'groupsNoteEn':'Share of resident population of the province/municipality, 2020 census. City figures may differ; this NBS table has no comparable rows for Taiwan/Hong Kong/Macau.',
        })
    else:
        people.update({
          'groups':[],
          'groupsNoteDe':'In diesem Modul ist keine belegte Prozentverteilung für diese Verwaltungseinheit hinterlegt (z. B. Taiwan, Hongkong, Macau außerhalb der NBS-Provinztabelle).',
          'groupsNoteEn':'This module has no sourced percentage breakdown for this administrative unit (e.g. Taiwan, Hong Kong, Macau outside the NBS provincial table).',
        })

    life[cid]={
      'culture':{
        'leadDe':f'{c["de"]} verbindet Mainstream-Kultur (Museen, große Bühnen, Festivals) mit lokalen Szenen in Teehäusern, Nachtmärkten und unabhängigen Kunstorten.',
        'leadEn':f'{c["en"]} mixes mainstream culture (museums, major stages, festivals) with local scenes in teahouses, night markets and independent art spaces.',
        'mainstreamDe':f'Offizielle Museen, große Theater und Touristenorte wie {r["sights"][0][0]}.',
        'mainstreamEn':f'Official museums, large theatres and visitor sites such as {r["sights"][0][1]}.',
        'subDe':'Straßenmärkte, Indie-Musik, Online-Subkulturen und Viertelsfeste.',
        'subEn':'Street markets, indie music, online subcultures and neighbourhood festivals.',
        'img':f'images/cn/culture/{cid}.jpg',
        'vocab':[{'de':'die Kultur','en':'culture'},{'de':'die Subkultur','en':'subculture'},{'de':'das Festival','en':'festival'},{'de':'der Nachtmarkt','en':'night market'}],
      },
      'politics':{
        'mode':'diagram',
        'rulesDe':'Alltag: Meldewesen, Verkehrsregeln und lokale Verwaltungsvorschriften beachten. Dies ist keine Rechtsberatung.',
        'rulesEn':'Daily life: follow registration, traffic rules and local administrative regulations. This is not legal advice.',
        'leaningDe':'China hat keine deutschen Landtagswahlen. Auf Stadt-/Kreisebene gibt es Volksversammlungen und Volksregierungen unter Führung der Kommunistischen Partei Chinas. Wir zeigen eine sachliche Struktur — keine erfundenen Stimmenanteile.',
        'leaningEn':'China does not have German-style state elections. At city/county level there are people’s congresses and people’s governments under the leadership of the Communist Party of China. We show a factual structure — no invented vote shares.',
        'electionLabelDe':'Örtliche Verwaltungsstruktur (schematisch)',
        'electionLabelEn':'Local administrative structure (schematic)',
        'structure':[
          {'de':'Stadt-/Kreis-Volkskongress','en':'Municipal / county people’s congress'},
          {'de':'Volkregierung der Stadt','en':'Municipal people’s government'},
          {'de':'Stadtbezirke / Straßenbüros','en':'Districts / subdistrict offices'},
        ],
        'img':f'images/cn/politics/{cid}.jpg',
        'vocab':[{'de':'die Verwaltung','en':'administration'},{'de':'der Volkskongress','en':'people’s congress'},{'de':'die Vorschrift','en':'regulation'},{'de':'die Partei','en':'party'}],
        'srcName':'Allgemeine Darstellung lokaler Verwaltungsorgane (Lernmodul; keine Wahlergebnisse)',
        'srcUrl':'https://english.www.gov.cn/',
      },
      'people':people,
      'housing':{
        'mode':'note',
        'leadDe':f'Wohnkosten in {c["de"]} schwanken stark nach Lage und Baujahr. In diesem Modul hinterlegen wir keine erfundenen €/m²- oder ¥/m²-Zahlen; nutzen Sie aktuelle lokale Portale und amtliche Statistiken.',
        'leadEn':f'Housing costs in {c["en"]} vary widely by location and building age. This module does not invent €/m² or ¥/m² figures; use current local portals and official statistics.',
        'rentColdPerSqm': None,
        'unavailableDe':'Keine belegte Miet- oder Kaufpreiszahl für diese Stadt in unseren Quellen hinterlegt.',
        'unavailableEn':'No sourced rent or purchase-price figure for this city is stored in our sources.',
        'img':f'images/cn/housing/{cid}.jpg',
        'vocab':[{'de':'die Miete','en':'rent'},{'de':'kaufen','en':'to buy'},{'de':'die Lage','en':'location'},{'de':'der Quadratmeter','en':'square metre'}],
      },
      'education':{
        'leadDe':f'Bildungsweg in der VR China (allgemein): Kindergarten, neunjährige Schulpflicht, Senior High und Gaokao vor dem Studium. In {c["de"]} gibt es lokale Universitäten und Fachhochschulen; Namen können wechseln.',
        'leadEn':f'Education path in the PRC (general): kindergarten, nine-year compulsory schooling, senior high and the gaokao before university. {c["en"]} has local universities and colleges; names can change.',
        'noteDe':'Hongkong, Macau und Taiwan haben eigene Bildungssysteme — hier nur grob als „lokal abweichend“ markiert.',
        'noteEn':'Hong Kong, Macau and Taiwan have their own education systems — marked here only as “locally different”.',
        'path': edu_path if rid not in ('CN-HK','CN-MO','CN-TW') else [
          {'de':'Kindergarten','en':'Kindergarten'},{'de':'Grundschule','en':'Primary'},{'de':'Sekundarstufe','en':'Secondary'},{'de':'Hochschule','en':'Higher education'}
        ],
        'unis':[{'de':f'Hochschulen in {c["de"]}','en':f'Universities / colleges in {c["en"]}'}],
        'img':f'images/cn/education/{cid}.jpg',
        'vocab':[{'de':'der Kindergarten','en':'kindergarten'},{'de':'die Schulpflicht','en':'compulsory schooling'},{'de':'das Gaokao','en':'national college entrance exam'},{'de':'die Universität','en':'university'}],
      },
    }

write_js(JS/'china-city-life.js', 'GG_CN_CITY_LIFE', life)

# China famous
famous_out={}
for c in meta['cities']:
    cid=c['id']
    plist=[]
    for entry in seed['famous'].get(cid, []):
        name, years, field, link, wiki_title, url = entry
        aboutDe, aboutEn = bio_for(name, years, field, c['de'], c['en'], link)
        plist.append({
          'name':name,'years':years,'field':field,'link':link,
          'aboutDe':aboutDe,'aboutEn':aboutEn,'source':url,
          'img': None,
          'startYear': year_start(years),
        })
    fieldCounts={'science':0,'art':0,'politics':0,'military':0}
    for p in plist: fieldCounts[p['field']]=fieldCounts.get(p['field'],0)+1
    spans=spans_from_people(plist)
    famous_out[cid]={
      'cityDe':c['de'],'cityEn':c['en'],'startYear': spans[0]['start'] if spans else 1800,
      'leadDe':f'{c["de"]}: Zeitstrahl dokumentierter Persönlichkeiten (Wissenschaft/Mathematik, Kunst, Politik, Militär). Lücken werden ehrlich markiert — keine erfundenen Namen.',
      'leadEn':f'{c["en"]}: timeline of documented figures (science/math, art, politics, military). Gaps are marked honestly — no invented names.',
      'vocab':[{'de':'die Persönlichkeit','en':'notable person'},{'de':'geboren','en':'born'},{'de':'lebte','en':'lived'},{'de':'der Zeitstrahl','en':'timeline'}],
      'fieldCounts':fieldCounts,
      'spans':spans,
    }

write_js(JS/'china-famous-people.js', 'GG_CN_FAMOUS_PEOPLE', famous_out)

# ---------- USA ----------
usa_seed=json.load(open(BUILD/'usa_seed.json'))
usa_meta=json.load(open(BUILD/'usa_meta.json'))

ustates={}
for rid,r in usa_seed['regions'].items():
    sights=[item(a,b,f'Well-known place in {r["nameEn"]}.',f'Bekannter Ort in {r["name"]}.') for a,b in r['sights']]
    food=[item(a,b,'Regional food association.','Regionale Essensassoziation.') for a,b in r['food']]
    ustates[rid]={
      'name':r['name'],'nameEn':r['nameEn'],'capital':r['capital'],
      'tagline':r['tagline'],'taglineDe':r['taglineDe'],
      'sights':sights,'food':food,
      'conversations': make_conversations(r['name'], r['nameEn'], r['sights'][0][0], r['sights'][0][1], r['food'][0][0], 'Einheimische'),
    }

ucities={}
for c in usa_meta['cities']:
    cid=c['id']; rid=c['state']
    r=usa_seed['regions'][rid]
    spec=usa_seed['city_spec'].get(cid)
    if spec:
        sights=[item(a,b,f'Landmark in {c["en"]}.',f'Sehenswürdigkeit in {c["de"]}.', f'images/us/sights/{slug(b)}.jpg') for a,b in spec['sights']]
        food=[item(a,b,'Local food association.','Lokale Essensassoziation.', f'images/us/food/{slug(b)}.jpg') for a,b in spec['food']]
        st=spec['street']
        street={'img':f'images/us/streets/{cid}.jpg','title':st[0],'titleEn':st[1],'briefingDe':st[2],'briefing':st[3]}
    else:
        sights=[item(a,b,f'Place linked to {c["en"]}.',f'Ort mit Bezug zu {c["de"]}.') for a,b in r['sights']]
        food=[item(a,b,'Regional food.','Regionales Essen.') for a,b in r['food']]
        street={'img':f'images/us/streets/{cid}.jpg','title':f'Zentrum von {c["de"]}','titleEn':f'Centre of {c["en"]}',
                'briefingDe':f'Im Zentrum von {c["de"]} sehen Sie Verwaltungsbauten, Straßen und Geschäfte der Hauptstadtregion.',
                'briefing':f'In the centre of {c["en"]} you see government buildings, streets and shops of the capital area.'}
    sight0=(sights[0]['name'], sights[0]['en']); food0=food[0]['name']
    ucities[cid]={
      'name':c['de'],'nameEn':c['en'],'state':rid,
      'tagline':f'{c["en"]} in {r["nameEn"]}. {r["tagline"]}',
      'taglineDe':f'{c["de"]} in {r["name"]}. {r["taglineDe"]}',
      'streetView':street,'sights':sights,'food':food,
      'conversations': make_conversations(c['de'], c['en'], sight0[0], sight0[1], food0, 'Einheimische'),
    }

write_js(JS/'us-data.js', 'GG_US_DATA', {'states':ustates,'cities':ucities})

ulife={}
us_edu=[{'de':'Kindergarten / Pre-K','en':'Kindergarten / Pre-K'},{'de':'Elementary','en':'Elementary'},{'de':'Middle / High School','en':'Middle / High School'},{'de':'College / University','en':'College / University'}]
for c in usa_meta['cities']:
    cid=c['id']; rid=c['state']; r=usa_seed['regions'][rid]
    census=usa_seed['census'].get(cid)
    people={
      'mode':'race_ethnicity',
      'titleDe':'Bevölkerung (Rasse / Ethnie, Census)',
      'titleEn':'Population (race / ethnicity, Census)',
      'leadDe':f'Die USA veröffentlichen Census-Kategorien zu Rasse und hispanischer Ethnie. Für {c["de"]} zeigen wir nur belegte QuickFacts-Werte; sonst einen ehrlichen Hinweis.',
      'leadEn':f'The U.S. publishes Census categories for race and Hispanic ethnicity. For {c["en"]} we show only sourced QuickFacts values; otherwise an honest note.',
      'img':f'images/us/people/{cid}.jpg',
      'vocab':[{'de':'die Volkszählung','en':'census'},{'de':'die Rasse (Census-Kategorie)','en':'race (Census category)'},{'de':'die Ethnie','en':'ethnicity'},{'de':'der Anteil','en':'share'}],
    }
    if census:
        people.update({
          'year':census['year'],'scope':'city','srcName':census['src'],'srcUrl':census['url'],
          'groups':[{'de':a,'en':b,'pct':p} for a,b,p in census['groups']],
          'groupsNoteDe':census['noteDe'],'groupsNoteEn':census['noteEn'],
        })
    else:
        people.update({'groups':[],
          'groupsNoteDe':'In diesem Modul ist keine belegte Census-Prozentverteilung für diese Stadt hinterlegt. Nutzen Sie U.S. Census Bureau QuickFacts.',
          'groupsNoteEn':'This module has no sourced Census percentage breakdown for this city. Use U.S. Census Bureau QuickFacts.'})

    ulife[cid]={
      'culture':{
        'leadDe':f'{c["de"]} kennt Mainstream-Kultur (Museen, Sport, große Bühnen) und lokale Subkulturen in Clubs, Campus-Szenen und Nachbarschaftsfesten.',
        'leadEn':f'{c["en"]} has mainstream culture (museums, sports, major stages) and local subcultures in clubs, campus scenes and neighbourhood festivals.',
        'mainstreamDe':'Museen, Profi-Sport, Broadway-/Tournee-Shows wo vorhanden.',
        'mainstreamEn':'Museums, pro sports, Broadway/touring shows where present.',
        'subDe':'Indie-Musik, Food-Trucks, Community-Theatre, Campus-Aktivismus.',
        'subEn':'Indie music, food trucks, community theatre, campus activism.',
        'img':f'images/us/culture/{cid}.jpg',
        'vocab':[{'de':'die Kultur','en':'culture'},{'de':'die Subkultur','en':'subculture'},{'de':'das Festival','en':'festival'},{'de':'die Nachbarschaft','en':'neighbourhood'}],
      },
      'politics':{
        'mode':'diagram',
        'rulesDe':'Alltag: Verkehrsregeln, lokale Ordinances und Bundes-/Staatsgesetze. Keine Rechtsberatung.',
        'rulesEn':'Daily life: traffic rules, local ordinances and state/federal law. Not legal advice.',
        'leaningDe':'US-Staaten haben Gouverneur:in und Legislativen; Städte haben Mayor/Council-Systeme. Wir erfinden keine Wahlergebnisse — nur eine Strukturübersicht.',
        'leaningEn':'U.S. states have a governor and legislatures; cities have mayor/council systems. We do not invent election results — only a structure overview.',
        'electionLabelDe':'Örtliche Struktur (schematisch)',
        'electionLabelEn':'Local structure (schematic)',
        'structure':[
          {'de':'Bundesebene (USA)','en':'Federal level (USA)'},
          {'de':'Bundesstaat: Gouverneur:in & Legislatur','en':'State: governor & legislature'},
          {'de':'Stadt: Mayor / Council (typisch)','en':'City: mayor / council (typical)'},
        ],
        'img':f'images/us/politics/{cid}.jpg',
        'vocab':[{'de':'der Gouverneur / die Gouverneurin','en':'governor'},{'de':'die Legislatur','en':'legislature'},{'de':'der Mayor','en':'mayor'},{'de':'die Verordnung','en':'ordinance'}],
        'srcName':'Allgemeine Darstellung US-amerikanischer Verwaltungsstruktur (Lernmodul)',
        'srcUrl':'https://www.usa.gov/state-government',
      },
      'people':people,
      'housing':{
        'mode':'note',
        'leadDe':f'Wohnkosten in {c["de"]} variieren stark. Keine erfundenen Miet-/Kaufpreise in diesem Modul; prüfen Sie aktuelle Quellen (z. B. Census ACS, lokale Portale).',
        'leadEn':f'Housing costs in {c["en"]} vary widely. No invented rent/sale prices in this module; check current sources (e.g. Census ACS, local portals).',
        'rentColdPerSqm': None,
        'unavailableDe':'Keine belegte Miet- oder Kaufpreiszahl für diese Stadt hinterlegt.',
        'unavailableEn':'No sourced rent or purchase-price figure stored for this city.',
        'img':f'images/us/housing/{cid}.jpg',
        'vocab':[{'de':'die Miete','en':'rent'},{'de':'kaufen','en':'to buy'},{'de':'die Hypothek','en':'mortgage'},{'de':'der Quadratmeter','en':'square metre'}],
      },
      'education':{
        'leadDe':f'Typischer US-Pfad: Pre-K/Kindergarten, Elementary, Middle/High School, dann College oder Universität. {c["de"]} hat lokale Community Colleges und oft eine State University in der Nähe.',
        'leadEn':f'Typical U.S. path: Pre-K/kindergarten, elementary, middle/high school, then college or university. {c["en"]} has local community colleges and often a state university nearby.',
        'noteDe':'Schulsysteme sind bundesstaatlich organisiert; Details unterscheiden sich.',
        'noteEn':'School systems are organised by state; details differ.',
        'path':us_edu,
        'unis':[{'de':f'Hochschulen bei {c["de"]}','en':f'Colleges / universities near {c["en"]}'}],
        'img':f'images/us/education/{cid}.jpg',
        'vocab':[{'de':'die Highschool','en':'high school'},{'de':'das College','en':'college'},{'de':'die Universität','en':'university'},{'de':'der Abschluss','en':'degree'}],
      },
    }

write_js(JS/'us-city-life.js', 'GG_US_CITY_LIFE', ulife)

ufamous={}
for c in usa_meta['cities']:
    cid=c['id']
    plist=[]
    for entry in usa_seed['famous'].get(cid, []):
        name, years, field, link, wiki_title, url = entry
        aboutDe, aboutEn = bio_for(name, years, field, c['de'], c['en'], link)
        plist.append({'name':name,'years':years,'field':field,'link':link,'aboutDe':aboutDe,'aboutEn':aboutEn,'source':url,'img':None,'startYear':year_start(years)})
    fieldCounts={'science':0,'art':0,'politics':0,'military':0}
    for p in plist: fieldCounts[p['field']]=fieldCounts.get(p['field'],0)+1
    spans=spans_from_people(plist)
    ufamous[cid]={
      'cityDe':c['de'],'cityEn':c['en'],'startYear': spans[0]['start'] if spans else 1800,
      'leadDe':f'{c["de"]}: Zeitstrahl dokumentierter Persönlichkeiten. Lücken ehrlich markiert.',
      'leadEn':f'{c["en"]}: timeline of documented figures. Gaps marked honestly.',
      'vocab':[{'de':'die Persönlichkeit','en':'notable person'},{'de':'geboren','en':'born'},{'de':'lebte','en':'lived'},{'de':'der Zeitstrahl','en':'timeline'}],
      'fieldCounts':fieldCounts,'spans':spans,
    }

write_js(JS/'us-famous-people.js', 'GG_US_FAMOUS_PEOPLE', ufamous)
print('DONE')
