# Implementation Plan — Haunted Habit Tracker

- [x] 1. Scaffold the static site
  - [x] 1.1 Create `index.html` with hero, stats bar, add-habit form, habit list, how-it-works
  - [x] 1.2 Create `styles.css` with the dark Halloween theme and responsive layout
  - [x] 1.3 Create `app.js` skeleton (IIFE, state load/save, init on DOMContentLoaded)

- [x] 2. Implement habit CRUD
  - [x] 2.1 Add-habit form with costume picker (6 costumes)
  - [x] 2.2 Render habit cards with costume, level badge, streak line, 7-day dots
  - [x] 2.3 Delete habit with confirmation dialog
  - [x] 2.4 Empty state when no habits exist

- [x] 3. Implement check-ins, streaks, levels, treats and tricks
  - [x] 3.1 Daily check-in (once per day, 1–3 random treats)
  - [x] 3.2 Streak computation (consecutive days ending today or yesterday)
  - [x] 3.3 Best-streak computation over full history
  - [x] 3.4 Costume levels: Sprout 0, Spooky 3, Haunted 7, Cursed 14, Legendary 30
  - [x] 3.5 Trick detection on load (missed day breaks streak once, banner shows)
  - [x] 3.6 Global stats bar (habits, best streak, treats, tricks)

- [x] 4. Implement costume card sharing
  - [x] 4.1 Canvas renderer (1080×1080) with name, costume, level, streak, treats
  - [x] 4.2 Download PNG export
  - [x] 4.3 Web Share API with clipboard fallback

- [x] 5. Polish and verify
  - [x] 5.1 Demo-habits loader with backfilled check-ins
  - [x] 5.2 `node --check app.js` + HTML parse smoke check
  - [x] 5.3 Responsive check (mobile 360px layout)
  - [x] 5.4 Live verification on the GitHub Pages URL (after deploy)
  - Verified: HTTP 200, correct title, app.js + styles.css 200. Headless
    Chrome interaction suite passed: add habit, check-in (streak 1, treats),
    double check-in blocked, costume card canvas renders (368KB PNG),
    persistence across reload, demo streaks 6/13/3 with correct levels,
    trick fires once on a missed day (banner + counter 1, streak 0).
  - Bug found + fixed by that suite: shiftDate added milliseconds to the
    day-of-month number, so multi-day streaks always computed as 1.

- [x] 6. Repository and deployment
  - [x] 6.1 MIT LICENSE, README with setup instructions, KIRO-USAGE write-up
  - [x] 6.2 `.kiro/` spec, steering and hooks at repo root
  - [x] 6.3 Create public GitHub repo Rainboy12/haunted-habit-tracker and push
  - [x] 6.4 Enable GitHub Pages and verify the live URL responds
    - Repo: https://github.com/Rainboy12/haunted-habit-tracker
    - Live: https://rainboy12.github.io/haunted-habit-tracker/ (HTTP 200 verified)
