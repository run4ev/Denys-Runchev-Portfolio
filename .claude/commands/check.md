---
description: Full quality pass before a commit / deploy
---

1. `npm run format` then `npm run build` — fix every error and warning.
2. Start `npm run preview`; with Playwright, screenshot `/`, `/work`, `/work/interstack-b`, `/about`
   at 1440×900 and 390×844, light and dark (`colorScheme`). Look at them.
3. Check: no horizontal overflow, content shares the grid line, no hard-coded colours (grep
   `#[0-9a-fA-F]{6}` in `src/components` and `src/layouts`), images have alt text, reduced
   motion works.
4. Report issues found and what you fixed, in a short list.
