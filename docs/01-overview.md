# 01 – Overview

← [Docs index](README.md) · Next: [Map](02-map.md)

## Purpose

Germany Guide is an **offline interactive learning site** for beginners discovering Germany (default), with additional maps for China, the United States, Spain, and Italy.

- Open by double-clicking **`index.html`** (or any `file://` URL to that file).
- **No install, no build step, no server, and no network** are required at runtime.
- Everything visible is **bilingual**: German and English side by side (labels, leads, notes, dialogues, vocabulary, chart captions).
- **Speech**: ▶ buttons use the browser’s built-in **`SpeechSynthesis`** API with a preferred `de-DE` voice for German and an English voice for English lines. If no German voice is installed, the UI shows a short warning and falls back; text remains readable.

Tip from the project README: deep-link with `#city=munich` or `#state=DE-BY`.

## What the learner sees

```
┌ header (title + click hint) ─────────────────────────────┐
├ map card (SVG) ──────────────┬ side panel (selected place)┤
│  16 Länder + 19 city dots    │  sights / food / street    │
│  neighbours + seas           │  conversation A1–C2        │
│                              │  city-life sections (city) │
└──────────────────────────────┴────────────────────────────┘
┌ famous-people band (cities only; full width) ─────────────┐
└───────────────────────────────────────────────────────────┘
┌ footer ───────────────────────────────────────────────────┘
```

States and cities share the panel pattern for sights, food, and conversations. **Street view**, the **five city-life sections**, and the **famous-people band** appear only for cities.

## Runtime architecture

| Layer | Role |
| --- | --- |
| `index.html` | Shell, embedded SVG map, empty `#panel` and `#famous-band` |
| `css/styles.css` | Layout (two-column desktop, stacks on narrow windows), cards, charts, famous band, field tags |
| `js/data.js` | `window.GG_DATA = { states, cities }` – sights, food, streetView, conversations |
| `js/city-life.js` | `window.GG_CITY_LIFE` – five sections per city |
| `js/famous-people.js` | `window.GG_FAMOUS_PEOPLE` – per-city timelines |
| `js/app.js` | Selection, panel + famous-band rendering, speech, level switcher, hash routing, field filter |

Script load order in `index.html`: Germany packs → China packs → US packs → Spain packs (`es-*.js`) → Italy packs (`it-*.js`) → `app.js`.

## Interaction highlights (implemented in `app.js`)

- Click / keyboard-activate a state path or city marker on the SVG.
- Conversation levels **A1, A2, B1, B2, C1, C2** via tabs, **Leichter · Easier** / **Schwerer · Harder**, or ← → keys.
- Chosen level is stored in **`localStorage`** and kept when switching places.
- City-life jump nav scrolls to culture / politics / people / housing / education / famous people.
- Famous-people **field tags** (science default) re-filter the timeline without mutating stored data.
- Hash sync: `#state=DE-XX` / `#city=slug` via `history.replaceState` (best-effort on `file://`).

## Design constraints

- **Offline-first**: images and data are local; no CDN fonts or remote scripts in the page.
- **Original dialogues** written for the site (not scraped).
- **Sourced figures** for elections, population, rents, and purchase prices (see [04](04-city-life-sections.md)).
- Content quality notes and unfinished edges for famous people are listed in [05](05-famous-people.md) — document only; this outline does not fix them.
