# Tech Steering

## Stack

- **Static site only**: plain HTML + CSS + vanilla JavaScript. No framework,
  no bundler, no build step, no runtime dependencies.
- **Hosting**: GitHub Pages (free), served from the `main` branch root.
- **Fonts**: Google Fonts (Creepster for the display title, Inter for body)
  with system-font fallbacks; the app works fully if fonts fail to load.
- **Storage**: `localStorage` key `hht-state-v1`, JSON. No cookies, no
  tracking, no third-party scripts.

## Conventions

- One IIFE in `app.js`, `'use strict'`, no globals leaked.
- Dates are local `YYYY-MM-DD` strings; a "day" is a local calendar day.
- All state mutations go through `saveState()` immediately (no deferred writes).
- Rendering is a full re-render from state after each mutation — the state is
  tiny, so simplicity wins over incremental DOM updates.
- Canvas card export is exactly 1080×1080 (square, social-friendly).
- Accessibility: semantic HTML, labels on inputs, buttons are real `<button>`
  elements, focus outlines preserved.

## Constraints

- Must work from any static host with zero server-side code and zero API keys.
- Must work offline after first load except for the optional font request.
- No emoji-free rule applies to the app UI itself: Halloween emoji are the
  costume system (they are content, not chrome).
