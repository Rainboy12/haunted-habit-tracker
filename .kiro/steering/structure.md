# Structure Steering

```
haunted-habit-tracker/
├── index.html          # Page structure (hero, stats, form, habit list, how-it-works, card modal)
├── styles.css          # Halloween theme + responsive layout
├── app.js              # All logic: state, streaks, rendering, canvas card
├── LICENSE             # MIT
├── README.md           # Setup, features, Kiro usage summary
├── KIRO-USAGE.md       # Full write-up of how Kiro was used (for Devpost)
└── .kiro/
    ├── specs/
    │   └── haunted-habit-tracker/
    │       ├── requirements.md   # EARS-format requirements
    │       ├── design.md         # Architecture, data model, testing strategy
    │       └── tasks.md          # Implementation checklist
    ├── steering/
    │   ├── product.md  # Product principles and non-goals
    │   ├── tech.md     # Stack and conventions
    │   └── structure.md # This file
    └── hooks/
        └── habit-tracker.json    # Agent hook: syntax check on save
```

Rules:
- `/.kiro` must stay at the repo root and must NOT be listed in `.gitignore`
  (Devpost requires it as proof of Kiro usage).
- No build output, no `node_modules`, no secrets in the repo — ever.
- Keep the app to three files (`index.html`, `styles.css`, `app.js`) so any
  reviewer can read the whole thing in minutes.
