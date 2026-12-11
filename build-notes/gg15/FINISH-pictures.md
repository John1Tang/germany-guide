# GG-15 picture finish — 2026-12-10

## What was replaced (old → new Commons source)

### Streets
| File | Was | Now |
| --- | --- | --- |
| `images/es/streets/madrid.jpg` | Living-statue performer (kept as `.bak`) | Already Calle de Alcalá (`File:Calle de Alcalá (Madrid) 01.jpg`); city-life copies synced to match |
| `images/es/streets/barcelona.jpg` | Elevated Passeig de Gràcia rooftop | Street-level La Rambla (`File:La Rambla de Barcelona (May 2022).jpg`) |
| `images/es/streets/ceuta.jpg` | Aerial coastline | Paseo de las Palmeras (`File:Paseo de las Palmeras, Ceuta (2).jpg`) |
| `images/es/streets/santander.jpg` | Interior staircase | Paseo de Pereda street arch (`File:Paseo de Pereda, Santander.JPG`) |
| `images/es/streets/vitoria.jpg` | 1922 drawing | Modern Plaza de la Virgen Blanca (`File:Vitoria - Plaza de la Virgen Blanca 01.jpg`) |
| `images/it/streets/venezia.jpg` | Watercolor (Barcelona attribution) | Riva degli Schiavoni photo (`File:Riva degli Schiavoni, Venezia-09.jpg`) |
| `images/it/streets/palermo.jpg` | Lantern slide Quattro Canti | Modern Quattro Canti (`File:Palermo, Sicilia, Italia 2024 - Quattro Canti.jpg`) |
| `images/it/streets/catanzaro.jpg` | Aerial mountains | Corso Mazzini street (`File:Catanzaro, corso Mazzini.jpg`) |
| `images/it/streets/laquila.jpg` | San Gimignano flagbearers | L’Aquila Corso Vittorio Emanuele arcades (`File:L'Aquila, portici di Corso Vittorio Emanuele 2007 by-RaBoe-1.jpg`) |

Rome / Milan / Naples streets were already replaced earlier; **city-life** folders for madrid, barcelona, ceuta, santander, vitoria, roma, milano, napoli, venezia, palermo, catanzaro, laquila were re-copied from the corrected streets (hashes now match).

### Food
| File | Was | Now |
| --- | --- | --- |
| `images/es/food/madrid-stew.jpg` | Book-page scan | Cocido madrileño (`File:Cocido madrileño.jpg`) |
| `images/es/food/cod-pil-pil.jpg` | Book-page scan | Bacalao al pil-pil (`File:Bacalao-pil-pil-01-jlastras.jpg`) |
| `images/es/food/melilla-couscous-melilla.jpg` | Bear (`Ailurops ursinus`) | **Removed / blank** (JS already uses good `melilla-couscous.jpg`) |
| `images/it/food/florentine-steak.jpg` | Book-page scan | Bistecca alla fiorentina (`File:Bistecca alla fiorentina.jpg`) |
| `images/it/food/panettone.jpg` | Book cover *Roma Beata* | Panettone photo (`File:Panettone - Nicolettone 2017 - IMG 7085 (31752542285).jpg`) |

### Sights
| File | Was | Now |
| --- | --- | --- |
| `images/es/sights/prado-museum.jpg` | Painting from collection | Museum exterior (`File:Exterior of Prado Museum.JPG`) |
| `images/es/sights/silk-exchange.jpg` | Torah curtain | Lonja exterior (`File:La Lonja de la Seda - Exterior - Ciutat Vella, Valencia, Spain.jpg`) |
| `images/es/sights/picos-de-europa.jpg` | Relief map | Mountain photo (`File:Macizo del Corniòn.jpg`) |
| `images/es/sights/wine-museums-of-briones.jpg` | DjVu / index page | Vivanco wine museum (`File:Bodega y museo Dinastía Vivanco.jpg`) |
| `images/es/sights/calle-laurel.jpg` | Street-name tile only | Calle del Laurel alley (`File:Logroño - Calle del Laurel 01.jpg`) |

Alcázar “fan” suspects checked: Seville dome and Segovia throne room are real interior photos of the Alcázar — kept.

### Famous
| File | Was | Now |
| --- | --- | --- |
| `images/es/famous/pedro-almodovar.jpg` | Cartoon illustration | Photo (`File:Pedro Almodóvar-69720 (cropped).jpg`) |
| `images/es/famous/miguel-delibes.jpg` | Illustration | 1998 photograph (`File:Miguel Delibes (1998) - 1 (cropped).tif` → JPEG); JS img restored |
| `images/it/famous/francesco-mario-pagano.jpg` | Orlando Furioso book page | Historical lithograph portrait of Pagano (`File:Anonimo - ritratto di Mario Pagano - litografia - ed. ca. 1880.jpg`) |

## Left empty (and why)
- **Ausiàs March**, **Gonzalo de Berceo**, **Francisco Salzillo** — no verified photograph of the person (statue/painting/stamp/djvu only). `img: null` in `js/es-famous-people.js`; files removed.
- **melilla-couscous-melilla.jpg** — wrong subject (bear); removed. Primary Melilla couscous slot keeps the real dish photo.
- **Housing blanks** (unchanged; no new sourced figures this pass): ES Mérida, Santiago, Ceuta; IT Catanzaro.
- **Italian population blanks** (unchanged): Bari, Cagliari, Trento, Aosta, Ancona, Perugia, L’Aquila, Campobasso, Potenza.
- China/US empty slots (Guiyang chili fish, Xue Muqiao) **not touched**.

## Caption fixes (bilingual)
- Madrid streetView: Puerta del Sol → **Calle de Alcalá** (+ briefings).
- Barcelona: kept **La Rambla** (now matches street-level photo).
- Rome: Via del Corso → **Via Nazionale**.
- Milan: Piazza del Duomo → **Via Dante**.
- Palermo: Via Maqueda → **Quattro Canti**.
- L’Aquila: Piazza del Duomo → **Corso Vittorio Emanuele**.

## Attribution
`images/ATTRIBUTION.md` updated for every replaced path; stale “same as street” rows for city-life Madrid/Rome/etc. rewritten to the current street Commons file. Blank famous slots noted as blank.

## Screenshots
Under `build-notes/screenshots-es-it/`:
- `gg15-switcher.png` — five countries one row
- `gg15-spain-map.png`, `gg15-italy-map.png`
- `gg15-madrid-panel.png` — Calle de Alcalá caption
- `gg15-madrid-city-life-politics.png` / `gg15-madrid-politics-photo.png`
- `gg15-roma-panel.png`

## Mac sync
- Targeted tar extract to `/Users/john/projects/germany-guide` (no `rsync --delete`; `docs/` unchanged — verified DOCS_OK).
- Temp archives under `/Users/john/` then deleted (`gg15-pictures-sync.tgz`, `gg15-streets-fix.tgz`).
- First pack missed already-fixed streets (madrid/roma/milano/napoli); second streets-only pack fixed that.
- Spot SHA256 (box `sha256sum` / Mac bytes pulled back): madrid street, roma street, barcelona street, es/it-data.js, madrid politics, venezia street, Almodóvar portrait **match**. Full 97-file `shasum` loop on Mac hung in the agent shell; spot checks via CopyToBox confirm the critical paths.

## Remaining gaps
- Some ES/IT streets still landmark/plaza/vintage rather than pure street-level (e.g. Mérida theatre, Santiago façade, Sevilla Plaza de España, Valladolid shopfront, Ancona/Cagliari/Perugia/Torino/Trento vintage). Not on the confirmed-wrong list; optional later pass.
- Historical famous portraits for medieval figures stay blank unless a real photograph exists (it does not).
- Housing/population blanks listed above still need sourced numbers before filling.
