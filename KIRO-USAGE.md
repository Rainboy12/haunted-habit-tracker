# How Kiro Was Used — Haunted Habit Tracker

This document is the Kiro-usage write-up for the Kiroween 2026 Devpost
submission (Costume Contest). Everything described here is verifiable in this
repository.

## 1. Spec-driven development (`.kiro/specs/haunted-habit-tracker/`)

The build followed Kiro's spec workflow, in order:

1. **Requirements** (`requirements.md`) — the app was specified first, in
   EARS format, before any code was written: 8 requirements covering adding
   habits with costumes, daily check-ins and treats, streaks and costume
   levels, tricks on missed days, 7-day history dots, costume-card sharing,
   localStorage persistence/privacy, and static deployment. Each requirement
   has a user story and numbered acceptance criteria.
2. **Design** (`design.md`) — architecture (three static files, no framework,
   no build step), the data model (habits with a `checkins` date map),
   the streak engine's correctness properties (idempotent check-ins, tricks
   fire at most once per missed day, corrupted storage falls back to empty),
   and the testing strategy.
3. **Tasks** (`tasks.md`) — an implementation checklist broken into 6 phases
   (scaffold → CRUD → streaks/treats/tricks → sharing → polish/verify →
   repo/deploy), checked off as each piece landed.

The code was then written to satisfy the spec, not the other way around:
`index.html` implements the structure the requirements describe, `app.js`
implements the streak engine the design document specifies, and the task list
tracks exactly what was done.

## 2. Steering documents (`.kiro/steering/`)

Three steering docs kept decisions consistent across the build:

- `product.md` — the product principles (zero friction, the costume is the
  reward, treats and tricks never guilt, shareable by design, private by
  default) and explicit non-goals (no accounts, no notifications, no backend).
- `tech.md` — stack and conventions (static only, vanilla JS in one IIFE,
  local dates, save-after-every-mutation, full re-render from state,
  1080×1080 card export).
- `structure.md` — the repo layout and the rule that `/.kiro` stays at the
  root and out of `.gitignore`, so the Kiro usage is auditable.

## 3. Agent hook (`.kiro/hooks/habit-tracker.json`)

An agent hook runs `node --check app.js` on every save, so a syntax-broken
file can never reach a commit. A second hook reminds the agent before each
commit that the `.kiro` directory must remain at the repo root (a Devpost
submission requirement).

## 4. Kiro tools used

- **Kiro spec workflow** — requirements, design, and tasks as above.
- **Kiro steering** — product/tech/structure docs.
- **Kiro agent hooks** — automated checks wired into the edit loop.
- **Kiro credits** — the 4,000-credit Kiroween grant (approved 3 Dec 2026)
  funded the AI-assisted build session that produced this repository.

## Why this matters for judging

The Costume Contest rewards a polished, unforgettable spooky UI — and the
"Technological Implementation" score rewards depth of Kiro usage. This entry
does both: the Halloween theme is the whole product (costumes, treats,
tricks, moon, bats, costume cards), and the Kiro usage is structural, not
cosmetic — the spec, the steering, and the hooks shaped what was built and
are all in the repo for judges to read.
