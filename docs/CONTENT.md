# Writing content

## Case structure

Overview (statement + media) → 02 Challenge → 03 Approach (_Full story only_) → 04 Key decisions
(before/after, live prototype) → 05 Result (stats + screens) → 06 Reflection → Credits → Next.

Each section: small label → **one-sentence thesis** → 2–4 sentences body. Mark deep-dive blocks
`full` so the **2-min read** mode hides them.

## Frontmatter

See `src/content.config.ts`. Required: title (lowercase), order, summary, intro, year, role, team,
scope, result, theme. `access: password` for NDA work. `draft: true` hides in production.

## NDA rules

- Describe the client by type: "Global commercial real estate leader, 100+ countries".
- Redraw UI with fake data and neutral branding, or show frameworks / flows only.
- Relative numbers only ("−40% time-to-insight").
- Never pair a client name with a case, UI or number.

## Voice

English, first person, plain and specific. No invented metrics; use `[placeholders]` until real.
