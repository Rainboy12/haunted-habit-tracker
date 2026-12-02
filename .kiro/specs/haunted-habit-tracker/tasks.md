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
  - [ ] 5.4 Live verification on the GitHub Pages URL (after deploy)

- [x] 6. Repository and deployment
  - [x] 6.1 MIT LICENSE, README with setup instructions, KIRO-USAGE write-up
  - [x] 6.2 `.kiro/` spec, steering and hooks at repo root
  - [ ] 6.3 Create public GitHub repo Rainboy12/haunted-habit-tracker and push
  - [ ] 6.4 Enable GitHub Pages and verify the live URL responds
