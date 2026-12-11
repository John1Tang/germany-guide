# Germany Guide – Interactive Learning Map

A self-contained, offline learning website for beginners. Click a federal state or a city on the map of Germany to see:

1. **Local tourist sights** (Sehenswürdigkeiten) with photos
2. **Typical local food** (Typisches Essen) with photos
3. For each city, a **street-view briefing** (Straßenblick): an iconic street/plaza photo plus a short description of what you see at street level
4. A **conversation** in German with an English translation at levels **A1, A2, B1, B2, C1 and C2**, with ▶ play buttons. The level bar stays visible while you read; switch with the tabs, **Leichter · Easier** / **Schwerer · Harder**, or the ← → arrow keys. The chosen level is remembered and stays selected when you open another place.
5. A small **vocabulary strip** (Wortschatz) for each conversation

For **each of the 19 cities** (not the state panels), five extra bilingual sections with photos, diagrams and graphs:

1. **Mainstream culture & subculture** (Kultur & Subkultur)
2. **Policies, political views and main parties** with a chart of the latest state election vote shares
3. **Population composition** by nationality (German vs foreign nationals; top origin countries when available) — official categories, not racial labels
4. **Housing**: asking cold rents and, where published for the top metros, purchase prices for flats and houses
5. **Education** from Kita through secondary school to local universities, with an education-path diagram

Figures are sourced (Immowelt, ImmoScout24, Destatis/city statistics, official election results). City vs state vs national scope is labelled on each figure. Prices and vote shares change — check the linked sources for updates.

## How to open it

Double-click **`index.html`**. It opens in your normal web browser (Chrome, Safari, Edge, Firefox).
No installation, no build step, no server and no internet connection are needed.

Tip: you can link directly to a place by adding `#city=munich` or `#state=DE-BY` to the file address.

## What's included

- **Map:** all 16 federal states (*Bundesländer*), drawn from real boundary data, plus neighbouring countries and the North Sea / Baltic Sea.
- **16 states:** Baden-Württemberg, Bayern (Bavaria), Berlin, Brandenburg, Bremen, Hamburg, Hessen (Hesse), Mecklenburg-Vorpommern, Niedersachsen (Lower Saxony), Nordrhein-Westfalen (North Rhine-Westphalia), Rheinland-Pfalz (Rhineland-Palatinate), Saarland, Sachsen (Saxony), Sachsen-Anhalt (Saxony-Anhalt), Schleswig-Holstein, Thüringen (Thuringia).
- **19 clickable cities:** Berlin, Hamburg, München (Munich), Köln (Cologne), Frankfurt am Main, Dresden, Leipzig, Stuttgart, Bremen, Nürnberg (Nuremberg), Düsseldorf, Hannover (Hanover), Potsdam, Mainz, Saarbrücken, Magdeburg, Kiel, Erfurt, Schwerin.
  Every state has at least one clickable city (its capital, or a major city).
- **Audio:** the ▶ buttons use the browser's built-in speech synthesis with a German (`de-DE`) voice. If no German voice is installed, the page shows a note and falls back to the default voice; all German text and English translations remain readable.

### Adding a German voice (optional, macOS)
System Settings → Accessibility → Spoken Content → System Voice → Manage Voices → download a German voice, then reload the page.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The page, with the SVG map embedded directly (so it works from `file://`) |
| `css/styles.css` | Layout and styling (desktop two-column layout; stacks on smaller windows) |
| `js/data.js` | All content: sights, food, street briefings, dialogues, vocabulary |
| `js/city-life.js` | Per-city culture, politics, population, housing and education (sourced figures + chart data) |
| `js/app.js` | Click handling, side panel rendering, speech playback and fallback |
| `images/` | Local photos for food, sights, streets, culture, politics, people, housing and education (offline) |
| `images/ATTRIBUTION.md` | Wikimedia Commons source, license and author for each image |
| `README.md` | This file |

## Map data and attribution

- State boundaries: **Natural Earth**, 1:10m Admin-1 States and Provinces (public domain) – https://www.naturalearthdata.com/
- Neighbouring countries: Natural Earth 1:50m Admin-0 Countries (public domain)
- Lakes (Bodensee, Müritz, Chiemsee): Natural Earth 1:10m lakes (public domain)
- Projection: Lambert conformal conic (standard parallels 48°40′ and 53°40′ N, central meridian 10°30′ E)

## Notes

- Dialogues are original examples written for this site at levels A1–C2 (ordering local food, asking about sights, planning a day, and more nuanced local conversations).
- Sights and dishes are well-known, established regional associations; opening hours, prices and admission rules change, so check locally.
