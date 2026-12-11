# 03 – Place content (states & cities)

← [Map](02-map.md) · [Docs index](README.md) · Next: [City-life sections](04-city-life-sections.md)

Content for the side panel comes from **`js/data.js`** (`window.GG_DATA`) and is rendered by **`js/app.js`**.

## States vs cities

| Feature | States (16) | Cities (19) |
| --- | :---: | :---: |
| Bilingual name + tagline | ✓ | ✓ |
| Capital line | ✓ | — (shows parent state instead) |
| Sights with photos + notes | ✓ | ✓ |
| Typical food with photos + notes | ✓ | ✓ |
| Street-view briefing | — | ✓ |
| Conversations A1–C2 + vocab | ✓ | ✓ |
| Speech ▶ on lines / vocab / descriptions | ✓ | ✓ |
| Five city-life sections | — | ✓ (see [04](04-city-life-sections.md)) |
| Famous-people band | — | ✓ (see [05](05-famous-people.md)) |

Rough inventory from `data.js` at documentation time:

| Bucket | Sights | Food items |
| --- | ---: | ---: |
| All states combined | 63 (~3.9 per state) | 47 (~2.9 per state) |
| All cities combined | 81 (~4.3 per city) | 56 (~2.9 per city) |

## Shared card fields

### Sight / food item
- `name` (German), `en` (English)
- `img` – path under `images/sights/` or `images/food/`
- `note` (English), `noteDe` (German) – short bilingual captions; speakable in the UI

### Street view (cities only) – `streetView`
- `img` → `images/streets/<city>.jpg`
- `title` / `titleEn`
- `briefing` / `briefingDe` – what you see at street level

## Conversations

Every state and every city has:

```text
conversations: {
  A1: { title, titleEn, lines: [{ who, de, en }, ...], vocab: [{ de, en }, ...] },
  A2: { ... },
  B1: { ... },
  B2: { ... },
  C1: { ... },
  C2: { ... }
}
```

- **35 places × 6 levels** = full A1–C2 coverage for all states and cities.
- Dialogues are **original examples** for the site (ordering food, asking about sights, planning a day, richer local talk at higher levels).
- The level bar stays visible while reading. Switch with:
  - level tabs
  - **Leichter · Easier** / **Schwerer · Harder**
  - ← → arrow keys (when not typing in a field)
- The active level is remembered in **`localStorage`** and reused when opening another place.

## Speech / play buttons

Implemented in `app.js` with `SpeechSynthesisUtterance`:

- Play a **whole dialogue** (sequence of lines, German then/with English depending on control).
- Play a **single line**.
- Play **vocabulary** items.
- Play **description** blocks (leads, notes, street briefing, city-life paragraphs, famous intros) via speakable wrappers.
- Stop control clears the queue and speaking highlights.
- Voice picker prefers a local `de-DE` voice; English prefers `en-GB` then `en-US` when available.

## Panel navigation extras

- From a **state**: chips for cities in that state.
- From a **city**: link/chip back to the parent federal state.
- Empty panel state invites the learner to click the map.

City-only blocks below the conversation are documented next: [04-city-life-sections.md](04-city-life-sections.md).
