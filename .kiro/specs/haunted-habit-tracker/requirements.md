# Requirements Document — Haunted Habit Tracker

## Introduction

Haunted Habit Tracker is a static, single-page web app built for the Kiroween
2026 hackathon (Costume Contest category). Each habit the user tracks wears a
Halloween costume and levels up as the user's daily streak grows. Checking in
earns treats; missing a day triggers a trick and resets the streak. The app
runs entirely in the browser with no backend, no account, and no tracking.

## Glossary

- **Habit**: A daily action the user wants to repeat (e.g. "Read 10 pages").
- **Costume**: A Halloween persona assigned to a habit (Pumpkin, Ghost,
  Vampire, Witch, Zombie, Skeleton). Purely cosmetic, chosen at creation.
- **Streak**: Number of consecutive days a habit was checked in, ending today
  or yesterday.
- **Treat**: A candy reward (1–3 per check-in) stored per habit and globally.
- **Trick**: What happens when a habit with a live streak misses a day: the
  streak resets to zero and the global trick counter increases.
- **Costume Card**: A shareable 1080×1080 PNG summarising one habit's costume,
  level, streak and treats, rendered on a canvas.

## Requirements

### Requirement 1 — Add habits with costumes

**User Story:** As a user, I want to add a daily habit and give it a Halloween
costume, so that tracking feels like dressing up for Halloween.

#### Acceptance Criteria

1. WHEN the user submits the add-habit form with a non-empty name THEN the
   system SHALL create a habit with that name, the selected costume, and
   today's date as its creation date.
2. WHEN the form is submitted with an empty name THEN the system SHALL NOT
   create a habit.
3. WHEN a habit is created THEN the system SHALL show it in the habit list
   with its costume emoji, level badge (Lv 1 · Sprout), and a 0-day streak.
4. WHEN the user picks a costume THEN the system SHALL highlight the selected
   costume in the picker.

### Requirement 2 — Daily check-in and treats

**User Story:** As a user, I want to check in a habit once per day and earn
treats, so that I get a small reward for consistency.

#### Acceptance Criteria

1. WHEN the user taps "Check in today" on a habit not yet checked in today
   THEN the system SHALL record today's date and award 1–3 treats to the habit
   and to the global total.
2. WHEN a habit is already checked in today THEN the system SHALL disable its
   check-in button and show "Checked in!".
3. WHEN a check-in happens THEN the system SHALL persist the change to
   localStorage immediately.

### Requirement 3 — Streaks and costume levels

**User Story:** As a user, I want my streak to level up my habit's costume,
so that long streaks feel like an achievement.

#### Acceptance Criteria

1. WHEN computing a streak THEN the system SHALL count consecutive checked
   days ending today, or ending yesterday if today is not yet checked in.
2. WHEN a streak reaches 3 / 7 / 14 / 30 days THEN the system SHALL promote
   the costume to Spooky / Haunted / Cursed / Legendary respectively.
3. WHEN a habit's best streak is computed THEN the system SHALL return the
   longest run of consecutive checked days in its history.

### Requirement 4 — Tricks on missed days

**User Story:** As a user, I want a missed day to cost me my streak, so that
the stakes feel real (and spooky).

#### Acceptance Criteria

1. WHEN the app loads and a habit's last check-in is 2 or more days ago while
   it previously had a streak THEN the system SHALL increment the global trick
   counter once for that habit and show the trick banner.
2. WHEN a trick fires THEN the system SHALL NOT fire it again for the same
   missed day on later loads.
3. WHEN a streak is broken by a trick THEN the current streak SHALL compute
   to 0 until the next check-in.

### Requirement 5 — 7-day history dots

**User Story:** As a user, I want to see the last 7 days at a glance, so I
can tell how consistent I have been this week.

#### Acceptance Criteria

1. WHEN rendering a habit THEN the system SHALL show 7 dots for the last 7
   days ending today, filled when that day was checked in.
2. WHEN rendering the dots THEN the system SHALL outline today's dot in gold.

### Requirement 6 — Costume card sharing

**User Story:** As a user, I want to share a costume card of my streak, so I
can show off my progress.

#### Acceptance Criteria

1. WHEN the user opens a habit's card THEN the system SHALL render a
   1080×1080 canvas with the habit name, costume, level, streak, treats and
   best streak.
2. WHEN the user taps "Download PNG" THEN the system SHALL download the card
   as a PNG file.
3. WHEN the user taps "Share" THEN the system SHALL use the Web Share API if
   available, otherwise copy the card text to the clipboard.

### Requirement 7 — Persistence and privacy

**User Story:** As a user, I want my habits to survive a reload without an
account, so that I can use the app instantly.

#### Acceptance Criteria

1. WHEN the app loads THEN the system SHALL restore habits, treats and tricks
   from localStorage.
2. WHEN there is no stored state THEN the system SHALL start empty with an
   inviting empty state.
3. WHEN the user loads demo habits THEN the system SHALL add three sample
   habits with backfilled check-ins so the streak UI is visible immediately.

### Requirement 8 — Static deployment

**User Story:** As a developer, I want the app to be a static site, so it can
be hosted free on GitHub Pages.

#### Acceptance Criteria

1. WHEN the site is served from any static host THEN the system SHALL work
   with no server-side code and no API keys.
2. WHEN the page loads THEN the system SHALL NOT make any network request
   except the optional Google Fonts stylesheet.
