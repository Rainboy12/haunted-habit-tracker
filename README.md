# 🎃 Haunted Habit Tracker

**Every habit wears a Halloween costume — and levels up as your streak grows.**

Built for [Kiroween 2026](https://kiroween.devpost.com/) (Costume Contest) with
[Kiro](https://kiro.dev). A spooky habit-tracking web app: add daily habits,
check them off to earn treats 🍬, miss a day and face a trick 😈, and share a
costume card of your streak.

**Live app:** https://rainboy12.github.io/haunted-habit-tracker/

## Features

- **Summon habits with costumes** — Pumpkin, Ghost, Vampire, Witch, Zombie or
  Skeleton. Each habit gets its own costume at creation.
- **Daily check-ins earn treats** — tap the pumpkin button once a day, earn
  1–3 treats per check-in.
- **Streaks level up costumes** — 3 days Spooky, 7 days Haunted, 14 days
  Cursed, 30 days Legendary.
- **Tricks on missed days** — skip a day and the spirits reset your streak
  to zero (the trick counter keeps score).
- **7-day history dots** — see your week at a glance, today outlined in gold.
- **Shareable costume cards** — every habit renders a 1080×1080 PNG card
  (canvas) you can download or share via the Web Share API.
- **Private by default** — all data lives in your browser's localStorage. No
  account, no tracking, no backend.

## Run it locally

No build step, no dependencies. Just serve the folder statically:

```bash
# Option 1: Python
python3 -m http.server 8000

# Option 2: Node
npx serve .
```

Then open http://localhost:8000 — or simply open `index.html` in a browser
(the app works from `file://` too).

## Project structure

```
├── index.html     # Page structure
├── styles.css     # Halloween theme + responsive layout
├── app.js         # State, streaks, rendering, canvas card export
└── .kiro/         # Kiro spec, steering docs and hooks (Devpost requirement)
    ├── specs/haunted-habit-tracker/   # requirements.md, design.md, tasks.md
    ├── steering/                      # product.md, tech.md, structure.md
    └── hooks/habit-tracker.json       # syntax check on save
```

## How Kiro was used

Full write-up in [KIRO-USAGE.md](KIRO-USAGE.md): spec-driven development
(requirements → design → tasks in `.kiro/specs/`), steering documents that
kept the product, tech and structure decisions consistent, and an agent hook
that runs a JS syntax check on every save. The app itself was built following
that spec, file by file.

## License

MIT — see [LICENSE](LICENSE).
