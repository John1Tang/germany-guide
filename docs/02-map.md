# 02 – Map

← [Overview](01-overview.md) · [Docs index](README.md) · Next: [Place content](03-place-content.md)

## How the map is delivered

The Germany map is an **inline SVG** inside `index.html` (`#germany-map`), not an external `.svg` file. Embedding keeps `file://` loading reliable (no extra fetches, no CORS surprises).

Desktop layout: map card (left) + side panel (right). On narrower windows the CSS stacks them.

## Geographic data & projection

From the project README and the map credit under the SVG:

| Layer | Source |
| --- | --- |
| Federal-state boundaries | **Natural Earth** 1:10m Admin-1 States and Provinces (public domain) |
| Neighbouring countries | Natural Earth 1:50m Admin-0 Countries (public domain) |
| Lakes (Bodensee, Müritz, Chiemsee) | Natural Earth 1:10m lakes (public domain) |
| Projection | **Lambert conformal conic** — standard parallels 48°40′ N and 53°40′ N, central meridian 10°30′ E |

Credit text under the map is bilingual (German + English).

## What is drawn

### Sea / background
- Full-bleed sea rectangle behind land.

### Neighbours (non-clickable)
Labelled in German on the map: Dänemark, Niederlande, Belgien, Luxemburg, Frankreich, Schweiz, Österreich, Tschechien, Polen.  
The bilingual legend under the map also lists English names and the North Sea / Baltic Sea.

### 16 federal states (`Bundesländer`)
Clickable `<path>` (or grouped) elements with `data-state="DE-XX"` ISO-like codes used throughout the data files:

| Code | German name | English name in data |
| --- | --- | --- |
| DE-BW | Baden-Württemberg | Baden-Württemberg |
| DE-BY | Bayern | Bavaria |
| DE-BE | Berlin | Berlin |
| DE-BB | Brandenburg | Brandenburg |
| DE-HB | Bremen | Bremen |
| DE-HH | Hamburg | Hamburg |
| DE-HE | Hessen | Hesse |
| DE-MV | Mecklenburg-Vorpommern | Mecklenburg-Vorpommern |
| DE-NI | Niedersachsen | Lower Saxony |
| DE-NW | Nordrhein-Westfalen | North Rhine-Westphalia |
| DE-RP | Rheinland-Pfalz | Rhineland-Palatinate |
| DE-SL | Saarland | Saarland |
| DE-SN | Sachsen | Saxony |
| DE-ST | Sachsen-Anhalt | Saxony-Anhalt |
| DE-SH | Schleswig-Holstein | Schleswig-Holstein |
| DE-TH | Thüringen | Thuringia |

`app.js` keeps a `STATE_ORDER` array for chip lists that follows roughly the same set of codes.

### 19 clickable cities
Each city is a small group (`#city-<slug>`) with `data-city`, `data-state`, a hit circle, a visible dot, and a label. Every federal state has at least one city (capital or major city).

| Slug | Name on map / data | State |
| --- | --- | --- |
| berlin | Berlin | DE-BE |
| hamburg | Hamburg | DE-HH |
| munich | München | DE-BY |
| cologne | Köln | DE-NW |
| frankfurt | Frankfurt am Main | DE-HE |
| dresden | Dresden | DE-SN |
| leipzig | Leipzig | DE-SN |
| stuttgart | Stuttgart | DE-BW |
| bremen | Bremen | DE-HB |
| nuremberg | Nürnberg | DE-BY |
| duesseldorf | Düsseldorf | DE-NW |
| hanover | Hannover | DE-NI |
| potsdam | Potsdam | DE-BB |
| mainz | Mainz | DE-RP |
| saarbruecken | Saarbrücken | DE-SL |
| magdeburg | Magdeburg | DE-ST |
| kiel | Kiel | DE-SH |
| erfurt | Erfurt | DE-TH |
| schwerin | Schwerin | DE-MV |

### Lakes
A dedicated `g.lakes` group (Bodensee, Müritz, Chiemsee) for visual orientation; not selection targets.

## Selection behaviour

- Click or keyboard activation on a state or city calls into `app.js`, which fills `#panel` and (for cities) `#famous-band`.
- Selecting a place updates the URL hash when possible: `#state=DE-BY` or `#city=munich`.
- City chips inside a state panel / state chips elsewhere let the learner jump without returning to the SVG.

## Styling notes

Map-specific CSS lives under the “Map elements” section of `css/styles.css` (state fills/hover, city dots, neighbour labels, legend). No external tile server is used.

## Other country maps

Inline SVGs sit beside the Germany map inside `.map-wrap`. Only one is visible at a time (`hidden` attribute toggled by `app.js`).

| SVG id | Coverage | Notes |
| --- | --- | --- |
| `#germany-map` | 16 Länder + 19 cities | Default |
| `#china-map` | Provinces / regions + capitals | Built by `scripts/build_china_map.py` |
| `#usa-map` | 50 states + D.C.; AK/HI insets | Built by `scripts/build_us_map.py` |
| `#spain-map` | 17 autonomous communities + Ceuta + Melilla | Canary Islands inset; built by `scripts/build_spain_map.py` |
| `#italy-map` | 20 regions + regional capitals | Built by `scripts/build_italy_map.py` |
| `#russia-map` | 85 federal subjects + capital cities | Kaliningrad inset; Chukotka unwrapped; `scripts/build_russia_map.py` |

Boundaries: Natural Earth Admin-1 (public domain), dissolved to autonomous communities (Spain) or regions (Italy); Russia keeps Natural Earth federal subjects (see below).

### Spain regions (`data-state`)

ES-AN Andalucía · ES-AR Aragón · ES-AS Asturias · ES-IB Balearic Islands · ES-CN Canary Islands · ES-CB Cantabria · ES-CM Castile-La Mancha · ES-CL Castile and León · ES-CT Catalonia · ES-EX Extremadura · ES-GA Galicia · ES-MD Madrid · ES-MC Murcia · ES-NC Navarre · ES-PV Basque Country · ES-RI La Rioja · ES-VC Valencian Community · ES-CE Ceuta · ES-ML Melilla.

City dots (regional capitals): Sevilla, Zaragoza, Oviedo, Palma, Las Palmas de Gran Canaria (Canaries co-capital Santa Cruz de Tenerife noted in copy), Santander, Toledo, Valladolid, Barcelona, Mérida, Santiago de Compostela, Madrid, Murcia, Pamplona, Vitoria-Gasteiz, Logroño, Valencia, Ceuta, Melilla.

### Italy regions (`data-state`)

IT-21 Piedmont · IT-23 Aosta Valley · IT-25 Lombardy · IT-32 Trentino-Alto Adige · IT-34 Veneto · IT-36 Friuli-Venezia Giulia · IT-42 Liguria · IT-45 Emilia-Romagna · IT-52 Tuscany · IT-55 Umbria · IT-57 Marche · IT-62 Lazio · IT-65 Abruzzo · IT-67 Molise · IT-72 Campania · IT-75 Apulia · IT-77 Basilicata · IT-78 Calabria · IT-82 Sicily · IT-88 Sardinia.

City dots: Rome, Milan, Naples, Turin, Florence, Venice, Bologna, Genoa, Palermo, Bari, Cagliari, Trieste, Trento, Aosta, Ancona, Perugia, L'Aquila, Campobasso, Potenza, Catanzaro.


### Russia federal subjects (`data-state`)

Natural Earth 1:10m Admin-1 features with `adm0_a3=RUS` (85 after dropping nameless artefact `RU-X01~`). Display names are bilingual German/English overrides.

**Kaliningrad** is shown in a bottom-left inset. **Chukotka** longitudes west of −20° are shifted +360° so the Far East stays contiguous on the map.

**Crimea (`UA-43`) and Sevastopol (`UA-40`)** appear in the Natural Earth extract under `adm0_a3=RUS`. Their political status is internationally disputed. The site follows the Natural Earth depiction used for the world globe and labels them as disputed in German and English. This is a cartographic choice for consistency with Natural Earth, not a political claim.

City dots: one capital (or administrative centre) per subject — 85 cities (e.g. Moscow, Saint Petersburg, Novosibirsk, Kazan, Kaliningrad, Anadyr, Simferopol, Sevastopol, …).
