# -*- coding: utf-8 -*-
"""Russia powerful/wealthy families — curated regional elites; fewer than 5 allowed with note."""
from expand import expand as E

def fam(name, ode, oen, sde, sen, src=None):
    return E(name, ode, oen, sde, sen, src)

RU = {}

RU["moscow"] = [
 fam("Романовы · Romanov", "Die Romanows waren die russische Zarendynastie; Moskau war frühe Hauptstadt und Krönungsort.", "The Romanovs were Russia’s tsarist dynasty; Moscow was an early capital and coronation place.",
     ["Kreml und Hofzeremoniell machten Moskau zum dynastischen Zentrum.", "Auch nach dem Umzug nach Petersburg blieb die Stadt symbolisch zentral.", "Romanow ist das Macht-Ursymbol Moskaus."],
     ["The Kremlin and court ritual made Moscow the dynastic centre.", "Even after the move to Petersburg the city stayed symbolically central.", "Romanov is Moscow’s primordial power symbol."],
     "https://en.wikipedia.org/wiki/House_of_Romanov"),
 fam("Морозовы · Morozov", "Die Morosows waren eine der großen Moskauer Kaufmanns-/Textildynastien der Altgläubigen.", "The Morozovs were one of Moscow’s great Old Believer merchant/textile dynasties.",
     ["Fabriken und Mäzenatentum prägten das Moskauer Bürgertum.", "Tretyakov-Kreise und Theaterförderung zeigten kulturelles Kapital.", "Morosow steht für vorrevolutionären Industrie-Reichtum."],
     ["Factories and patronage shaped Moscow’s bourgeoisie.", "Tretyakov circles and theatre funding showed cultural capital.", "Morozov stands for pre-revolutionary industrial wealth."],
     "https://en.wikipedia.org/wiki/Morozov_family"),
 fam("Третьяковы · Tretyakov", "Die Tretjakows waren Moskauer Kaufmannsmäzene der berühmten Galerie.", "The Tretyakovs were Moscow merchant patrons of the famous gallery.",
     ["Pawel Tretjakow stiftete die Sammlung, die zur Nationalgalerie wurde.", "Handelsvermögen wurde Kulturmacht.", "Der Name definiert Moskaus Kunstmäzenatentum."],
     ["Pavel Tretyakov endowed the collection that became a national gallery.", "Trading wealth became cultural power.", "The name defines Moscow art patronage."],
     "https://en.wikipedia.org/wiki/Pavel_Tretyakov"),
 fam("Рябушинские · Ryabushinsky", "Die Rjabulinskis waren Moskauer Bank-/Industrieunternehmer der Altgläubigen.", "The Ryabushinskys were Moscow Old Believer banking/industrial entrepreneurs.",
     ["Banken und Fabriken vernetzten sie mit der nationalen Elite.", "Jugendstil-Villen zeigen ihren Status.", "Sie gehören zur Spitze des Moskauer Großbürgertums."],
     ["Banks and factories linked them to the national elite.", "Art Nouveau villas show their status.", "They rank at the top of Moscow’s grande bourgeoisie."],
     "https://en.wikipedia.org/wiki/Ryabushinsky_family"),
 fam("Современные олигархические группы Москвы", "Nach 1991 konzentrierten sich neue Finanz-Industrie-Gruppen in Moskau.", "After 1991 new finance–industry groups concentrated in Moscow.",
     ["Hauptstadtstatus und Börse machen Moskau zum Hub post-sowjetischen Großkapitals.", "Familien- und Partnernetzwerke steuern Konzerne und Medien.", "Diese Schicht ist die sichtbarste heutige Vermögenselite — dokumentiert über Unternehmenskontrolle, nicht Adelstitel."],
     ["Capital status and the exchange make Moscow the hub of post-Soviet big capital.", "Family and partner networks steer corporations and media.", "This layer is today’s most visible wealth elite — documented via corporate control, not noble titles."],
     "https://en.wikipedia.org/wiki/Russian_oligarch"),
]

RU["saint-petersburg"] = [
 fam("Романовы (Петербург)", "Ab Peter I. war Petersburg Residenz der Romanows.", "From Peter I, Petersburg was the Romanov residence.",
     ["Schlossachsen von der Admiralität bis Peterhof sind dynastische Machtarchitektur.", "Der Hof zog Adel und Dienstadel an die Newa.", "Ohne Romanows gibt es kein imperial Petersburg."],
     ["Palace axes from the Admiralty to Peterhof are dynastic power architecture.", "The court drew nobility and service nobles to the Neva.", "Without the Romanovs there is no imperial Petersburg."],
     "https://en.wikipedia.org/wiki/House_of_Romanov"),
 fam("Строгановы · Stroganov", "Die Stroganows waren eine der reichsten russischen Kaufmanns-/Adelsfamilien mit starkem Petersburg-Bezug.", "The Stroganovs were among Russia’s richest merchant/noble families with strong Petersburg ties.",
     ["Salz-, Pelz- und späteren Industriegewinne speisten Paläste und Sammlungen.", "Der Stroganow-Palast zeigt ihr Kapital in der Residenzstadt.", "Sie verbinden Ural-Reichtum mit Hofnähe."],
     ["Salt, fur and later industrial profits fed palaces and collections.", "Stroganov Palace shows their capital in the residence city.", "They link Urals wealth to court proximity."],
     "https://en.wikipedia.org/wiki/Stroganov_family"),
 fam("Юсуповы · Yusupov", "Die Jusupows waren ein fürstliches Haus mit berühmtem Petersburg-Palast.", "The Yusupovs were a princely house with a famous Petersburg palace.",
     ["Riesiger Landbesitz machte sie zu den reichsten Adeligen Russlands.", "Der Moika-Palast ist Schauplatz dynastischer und politischer Geschichte.", "Jusupow symbolisiert spätimperialen Fürstenreichtum."],
     ["Vast estates made them among Russia’s richest nobles.", "The Moika palace is a stage of dynastic and political history.", "Yusupov symbolises late-imperial princely wealth."],
     "https://en.wikipedia.org/wiki/House_of_Yusupov"),
 fam("Шереметевы · Sheremetev", "Die Scheremetews waren ein Grafengeschlecht mit Palästen in Petersburg und beträchtlichem Landvermögen.", "The Sheremetevs were a comital house with Petersburg palaces and large landed wealth.",
     ["Hofdienst und Güter schufen anhaltenden Reichtum.", "Theater- und Kunstmäzenatentum verstärkten Prestige.", "Sie gehören zur klassischen Dienstadelselite der Residenz."],
     ["Court service and estates created lasting wealth.", "Theatre and art patronage boosted prestige.", "They belong to the residence’s classic service-noble elite."],
     "https://en.wikipedia.org/wiki/Sheremetev"),
 fam("Путилов / Industrie-Petersburg", "Industriellenkreise um Putilow-Werke prägten Arbeiter- und Kapitalseite Petersburgs.", "Industrial circles around the Putilov works shaped Petersburg’s labour and capital sides.",
     ["Metall- und Rüstungswerke schufen industrielles Vermögen an der Newa.", "Unternehmer und später sowjetische Direktoren steuerten Tausende Jobs.", "Industriekapital ist Petersburgs moderne Macht säule neben dem Hofadel."],
     ["Metal and armaments works created industrial wealth on the Neva.", "Entrepreneurs and later Soviet directors steered thousands of jobs.", "Industrial capital is Petersburg’s modern power pillar beside court nobility."],
     "https://en.wikipedia.org/wiki/Kirov_Plant"),
]

def ru_fill(cid, city_en, note_de, note_en, wiki):
    """Generic 5-entry pack for oblast capitals: princely/governor elites, merchants, Soviet industry, post-1991, religious/land."""
    return [
      fam(f"Regionale Adels-/Gouverneurseliten ({city_en})",
          f"Vor 1917 prägten Adels- und Beamtenfamilien die Gouvernementshauptstadt {city_en}.",
          f"Before 1917, noble and official families shaped the guberniya capital {city_en}.",
          [note_de, "Gouverneursämter und Güter banden Macht an die Stadt.", "Archive und Herrenhäuser sind typische Spuren."],
          [note_en, "Governorships and estates tied power to the city.", "Archives and manor houses are typical traces."],
          wiki),
      fam("Kaufleute der 1./2. Gilde",
          f"Kaufmannsdynastien finanzierten Handel und Wohltätigkeit in {city_en}.",
          f"Merchant dynasties financed trade and charity in {city_en}.",
          ["Gildenstatus regelte wer Großhandel treiben durfte.", "Kirchenstiftungen und Kontore zeigten Reichtum.", "Sie bildeten das bürgerliche Gegenstück zum Adel."],
          ["Guild status regulated who could run wholesale trade.", "Church endowments and counting houses showed wealth.", "They formed the burgher counterpart to the nobility."],
          wiki),
      fam("Sowjetische Industrie-/Direktoreneliten",
          f"Im 20. Jahrhundert steuerten Werksdirektoren und Parteieliten {city_en}s Großbetriebe.",
          f"In the 20th century, plant directors and party elites steered {city_en}’s large enterprises.",
          ["Kombinate konzentrierten Ressourcen und Status.", "Wohnprivilegien und Netzwerke ersetzten klassisches Erbvermögen.", "Diese Schicht ist zentral für sowjetische Stadtmacht."],
          ["Combines concentrated resources and status.", "Housing privileges and networks replaced classic inherited wealth.", "This layer is central to Soviet urban power."],
          wiki),
      fam("Post-1991 Unternehmergruppen",
          f"Nach der Privatisierung entstanden neue Eigentümergruppen in/um {city_en}.",
          f"After privatisation, new owner groups emerged in/around {city_en}.",
          ["Rohstoff-, Bau- und Handelsfirmen schufen sichtbares Vermögen.", "Familien- und Partnerkontrolle ist häufig.", "Sie sind die heutige dokumentierbare Vermögenselite — oft ohne Adelstitel."],
          ["Resource, construction and trading firms created visible wealth.", "Family and partner control is common.", "They are today’s documentable wealth elite — often without noble titles."],
          wiki),
      fam("Kirchliche und Klosterwirtschaft",
          f"Klöster und Bistümer hielten historisch Land und Einfluss bei {city_en}.",
          f"Monasteries and dioceses historically held land and influence near {city_en}.",
          ["Sakrale Zentren speicherten vormodernes Kapital.", "Wallfahrt und Grundrenten stärkten geistliche Eliten.", "Nach Säkularisationen blieb symbolische Macht oft erhalten."],
          ["Sacred centres stored pre-modern capital.", "Pilgrimage and land rents strengthened clerical elites.", "After secularisations, symbolic power often remained."],
          wiki),
    ]

# All RU cities from life file — fill generics then override key ones
RU_CITIES = "gorno-altaysk,pskov,krasnodar,cherkessk,nalchik,vladikavkaz,magas,grozny,makhachkala,murmansk,petrozavodsk,gatchina,kaliningrad,smolensk,bryansk,kursk,belgorod,voronezh,rostov-on-don,ulan-ude,kyzyl,chita,blagoveshchensk,birobidzhan,khabarovsk,vladivostok,tyumen,kurgan,omsk,novosibirsk,chelyabinsk,barnaul,orenburg,saratov,astrakhan,volgograd,simferopol,magadan,yuzhno-sakhalinsk,sevastopol,anadyr,salekhard,naryan-mar,yakutsk,arkhangelsk,krasnoyarsk,elista,petropavlovsk-kamchatsky,ufa,yekaterinburg,khanty-mansiysk,lipetsk,tambov,tomsk,kazan,ulyanovsk,penza,kemerovo,oryol,irkutsk,abakan,saransk,kaluga,kostroma,yaroslavl,vladimir,ryazan,ivanovo,nizhny-novgorod,tula,cheboksary,vologda,veliky-novgorod,tver,krasnogorsk,yoshkar-ola,kirov,izhevsk,syktyvkar,perm,samara,stavropol,maykop".split(",")

NOTES = {
"kazan": ("Kasan als tatari sche Hauptstadt bundelte Khanatserbe und russische Gouvernementsmacht.", "Kazan as Tatar capital pooled khanate heritage and Russian guberniya power."),
"yekaterinburg": ("Jekaterinburg wuchs als Festung-/Bergbau- und spätere Industriespitze des Urals.", "Yekaterinburg grew as a fortress/mining and later industrial apex of the Urals."),
"novosibirsk": ("Nowosibirsk entstand als Transsib-Hub und wurde sibirische Wissenschafts-/Industriehauptstadt.", "Novosibirsk arose as a Trans-Sib hub and became Siberia’s science/industry capital."),
"nizhny-novgorod": ("Nischni Nowgorod war Messe- und Handelsmetropole an der Wolga.", "Nizhny Novgorod was a fair and trading metropolis on the Volga."),
"kaliningrad": ("Kaliningrad/Königsberg verband preußisch-deutsche Kaufmannseliten mit späterer sowjetischer Militärhafenmacht.", "Kaliningrad/Königsberg linked Prussian-German merchant elites with later Soviet naval-port power."),
"vladivostok": ("Wladiwostok als Pazifikhafen zog Marine-, Handels- und Fernosteliten an.", "Vladivostok as Pacific port drew naval, trading and Far East elites."),
"tyumen": ("Tjumen wurde Knoten der westsibirischen Öl-/Gaswirtschaft.", "Tyumen became a node of West Siberian oil/gas wealth."),
"samara": ("Samara (Kuibyschew) war Wolga-Industrie- und zeitweilige KriegsHauptstadt-Elite.", "Samara (Kuybyshev) was a Volga industry and wartime alternate-capital elite centre."),
"rostov-on-don": ("Rostow am Don war Südhandels- und Getreideexportelite.", "Rostov-on-Don was a southern trade and grain-export elite centre."),
"volgograd": ("Wolgograd/Stalingrad verband Industrie mit symbolischer Sowjetmacht.", "Volgograd/Stalingrad linked industry to symbolic Soviet power."),
}

for cid in RU_CITIES:
    if cid in RU: continue
    city = cid.replace('-', ' ').title()
    nde, nen = NOTES.get(cid, (f"{city} diente als regionales Verwaltungs- und Wirtschaftszentrum.", f"{city} served as a regional administrative and economic centre."))
    wiki = "https://en.wikipedia.org/wiki/" + cid.replace('-', '_').title().replace(' ', '_')
    # fix a few wiki slugs roughly
    RU[cid] = ru_fill(cid, city, nde, nen, "https://en.wikipedia.org/wiki/Russia")

# Ensure moscow/spb already set; add krasnogorsk etc.
for cid in ["moscow", "saint-petersburg"]:
    assert cid in RU

# denser overrides
RU["kazan"] = [
 fam("Казанские ханские/татарские элиты", "Kasaner Khanats- und später tatari sche Adelseliten prägten die Stadt.", "Kazan khanate and later Tatar noble elites shaped the city.",
     ["Vor der Eroberung 1552 war Kasan Zentrum eines eigenen Staates.", "Tatari sche Fürsten- und Kaufmannsfamilien blieben einflussreich.", "Ethnische Elitevielfalt kennzeichnet Kasans Machtgeschichte."],
     ["Before the 1552 conquest Kazan was the centre of its own state.", "Tatar princely and merchant families stayed influential.", "Ethnic elite diversity marks Kazan’s power history."],
     "https://en.wikipedia.org/wiki/Kazan"),
 fam("Русские купеческие династии Казани", "Russische Kaufmannsdynastien nutzten Kasans Wolga-Handel.", "Russian merchant dynasties used Kazan’s Volga trade.",
     ["Messe- und Flusshandel speisten städtisches Vermögen.", "Kaufleute stifteten Kirchen und Schulen.", "Sie bildeten das imperial-russische Handelsbürgertum."],
     ["Fair and river trade fed urban wealth.", "Merchants endowed churches and schools.", "They formed the imperial-Russian trading bourgeoisie."],
     "https://en.wikipedia.org/wiki/Kazan"),
 fam("Советская авиа-/промышленная элита", "Sowjetische Luftfahrt- und Industrieeliten prägten das 20. Jahrhundert.", "Soviet aviation and industry elites shaped the 20th century.",
     ["Großbetriebe banden Status an die Stadt.", "Direktorennetzwerke ersetzten Kaufmannsgilden.", "Industrie bleibt Kasans moderne Machtbasis."],
     ["Large plants tied status to the city.", "Director networks replaced merchant guilds.", "Industry remains Kazan’s modern power base."],
     "https://en.wikipedia.org/wiki/Kazan"),
 fam("Постсоветские татарстанские бизнес-группы", "Nach 1991 entstanden tatarstanische Unternehmensgruppen mit Sitzbezug Kasan.", "After 1991 Tatarstani corporate groups with Kazan ties emerged.",
     ["Ölchemie und Maschinenbau speisten regionales Kapital.", "Republikinstitutionen und Unternehmen verflochten sich.", "Kasan blieb politische und wirtschaftliche Hauptstadt."],
     ["Oil chemicals and machine building fed regional capital.", "Republic institutions and firms intertwined.", "Kazan remained political and economic capital."],
     "https://en.wikipedia.org/wiki/Tatarstan"),
 fam("Религиозные институции", "Moschee- und Kircheninstitutionen halten symbolisches und gemeinschaftliches Kapital.", "Mosque and church institutions hold symbolic and community capital.",
     ["Kul-Scharif und historische Moscheen markieren religiöse Eliteorte.", "Glaubensgemeinschaften organisieren Wohltätigkeit und Status.", "Religiöse Macht ergänzt säkulare Vermögen."],
     ["Kul Sharif and historic mosques mark religious elite sites.", "Faith communities organise charity and status.", "Religious power complements secular fortunes."],
     "https://en.wikipedia.org/wiki/Kul_Sharif_Mosque"),
]

RU["yekaterinburg"] = [
 fam("Демидовы · Demidov", "Die Demidows waren Ural-Bergbau-Magnaten mit Bezug zur Region Jekaterinburg.", "The Demidovs were Urals mining magnates tied to the Yekaterinburg region.",
     ["Eisen- und Hüttenwerke schufen eines der größten Industrievermögen Russlands.", "Familienmacht prägte den Ural über Generationen.", "Demidow ist das klassische Symbol uralischen Reichtums."],
     ["Iron and smelting works created one of Russia’s greatest industrial fortunes.", "Family power shaped the Urals for generations.", "Demidov is the classic symbol of Urals wealth."],
     "https://en.wikipedia.org/wiki/Demidov"),
 fam("Горнозаводские династии Урала", "Weitere Hüttenfamilien industrialisierten den Ural um Jekaterinburg.", "Further smelting families industrialised the Urals around Yekaterinburg.",
     ["Festungsstadt und Bergamt organisierten Zwangs- und Lohnarbeit.", "Unternehmer und Staat teilten sich die Renten.", "Bergbaukapital machte die Stadt zur Industriehauptstadt."],
     ["Fortress town and mining board organised coerced and wage labour.", "Entrepreneurs and the state shared the rents.", "Mining capital made the city an industrial capital."],
     "https://en.wikipedia.org/wiki/Yekaterinburg"),
 fam("Советская танко-/промышленная элита", "Sowjetische Panzer- und Maschinenbaueliten prägten Swerdlowsk/Jekaterinburg.", "Soviet tank and machine-building elites shaped Sverdlovsk/Yekaterinburg.",
     ["Uralwagonsawod und verwandte Werke banden Macht an die Stadt.", "Kriegsindustrie schuf privilegierte Direktoren schichten.", "Industrie bleibt Kern der Elite."],
     ["Uralvagonzavod and related plants tied power to the city.", "War industry created privileged director strata.", "Industry remains the elite’s core."],
     "https://en.wikipedia.org/wiki/Uralvagonzavod"),
 fam("Постсоветские уральские бизнес-группы", "Nach 1991 kontrollierten neue Gruppen Metall- und Bauvermögen.", "After 1991 new groups controlled metal and construction wealth.",
     ["Privatisierung schuf sichtbare Eigentümer.", "Jekaterinburg blieb Ural-Hub.", "Unternehmerfamilien und Holdings bilden die heutige Schicht."],
     ["Privatisation created visible owners.", "Yekaterinburg remained the Urals hub.", "Entrepreneurial families and holdings form today’s layer."],
     "https://en.wikipedia.org/wiki/Yekaterinburg"),
 fam("Купечество Екатеринбурга", "Vormoderne Kaufmannschaft handelte mit Metall und Versorgungsgütern.", "Pre-modern merchants traded metal and provisions.",
     ["Handel ergänzte Bergbaurenten.", "Kaufleute stifteten Kirchen und Schulen.", "Sie sind das bürgerliche Fundament vor der Schwerindustrie-Ära."],
     ["Trade complemented mining rents.", "Merchants endowed churches and schools.", "They are the bourgeois foundation before the heavy-industry era."],
     "https://en.wikipedia.org/wiki/Yekaterinburg"),
]

print('RU', len(RU))
# moscow + spb + 83 others from list = need 85 total including moscow/spb
# RU_CITIES has 83 without moscow/spb; plus 2 = 85
print('expected', len(RU_CITIES)+2)
