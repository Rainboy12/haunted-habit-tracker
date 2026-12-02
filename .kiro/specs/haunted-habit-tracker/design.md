# Design Document — Haunted Habit Tracker

## Overview

A zero-backend, single-page web app: `index.html` (structure), `styles.css`
(Halloween theme), `app.js` (state + logic, one IIFE, no framework). State
lives in `localStorage` under key `hht-state-v1`. Deployed as a static site
on GitHub Pages.

## Architecture

```
index.html  — semantic layout: hero/stats, trick banner, add form, habit list, how-it-works
styles.css  — dark purple/orange Halloween theme, responsive (mobile-first grid)
app.js      — state load/save, streak math, rendering, canvas card export
.kiro/      — Kiro spec (requirements/design/tasks), steering docs, hooks
```

No build step, no bundler, no dependencies at runtime. Google Fonts
(Creepster for the title, Inter for body) is the only external request, with
system-font fallbacks if it fails.

## Components and Responsibilities

### State (`state` object in app.js)
- `habits[]`: `{ id, name, costume, createdAt, checkins: {YYYY-MM-DD: true}, treats }`
- `totalTreats`, `totalTricks`: global counters.
- `trickAppliedFor` (per habit): last date a trick was fired, so a trick
  fires exactly once per missed day.

### Streak engine
- `currentStreak(habit)`: walks backwards from today (or yesterday if today
  is unchecked) while consecutive check-ins exist.
- `bestStreak(habit)`: longest consecutive run in the full check-in history.
- `levelFor(streak)`: 0 Sprout, 3 Spooky, 7 Haunted, 14 Cursed, 30 Legendary.
- `applyTricks()`: on load, any habit whose last check-in is 2+ days ago
  and which had a streak gets one trick and the banner appears.

### Rendering
- `renderCostumePicker()`, `renderStats()`, `renderHabits()`, `render()`:
  full re-render from state after every mutation (state is small; simplicity
  beats incremental DOM updates here).
- Habit card: costume emoji, name, costume + creation date, level badge,
  streak line, 7-day dots, check-in button, card/delete buttons.

### Costume card (canvas)
- `drawCard(habit)`: 1080×1080 canvas, dark gradient, orange border, moon,
  costume emoji, wrapped habit name, level, big streak line, treats/best,
  Kiroween footer. Exported via `toDataURL('image/png')`.
- `shareCard()`: Web Share API with clipboard fallback.

## Data Model

```json
{
  "habits": [
    {
      "id": "h-abc123",
      "name": "Read 10 pages before bed",
      "costume": "pumpkin",
      "createdAt": "2026-12-03",
      "checkins": { "2026-12-01": true, "2026-12-02": true },
      "treats": 4
    }
  ],
  "totalTreats": 4,
  "totalTricks": 0
}
```

## Correctness Properties

- Streaks never count a day twice; a check-in is idempotent per date.
- A trick fires at most once per habit per missed day.
- `localStorage` is written after every mutation; a corrupted stored value
  falls back to an empty state instead of crashing.
- Dates are computed in the user's local timezone (a "day" is a local day).

## Testing Strategy

- Manual verification checklist (run before every deploy):
  1. Add a habit, check it in, reload — streak and treats persist.
  2. Check in twice the same day — button stays disabled, no double treats.
  3. Load demo habits — three habits appear with visible streaks and dots.
  4. Open a costume card — canvas renders, PNG downloads, share copies text.
  5. Delete a habit — confirm dialog, habit disappears.
  6. Resize to 360px wide — layout holds, no horizontal scroll.
- Automated: `node --check app.js` for syntax; HTML parsed with Python's
  html.parser as a smoke check.
