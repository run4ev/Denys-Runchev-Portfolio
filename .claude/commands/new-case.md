---
description: Scaffold a new case study (MDX + asset folder) following the case template
argument-hint: <slug> [public|password]
---

Create a new case study with slug `$1` (access: `${2:-password}`).

1. Read `CLAUDE.md`, `docs/CONTENT.md` and `src/content.config.ts`.
2. Copy the structure of `src/content/cases/interstack.mdx` to `src/content/cases/$1.mdx`:
   frontmatter with placeholders in [brackets], next `order`, a `theme` the owner should confirm.
   Sections: Overview media, 02 Challenge, 03 Approach (full), 04 Key decisions, 05 Result,
   06 Reflection.
3. Create `src/assets/cases/$1/` and list which images are needed (name, ratio, purpose).
4. If access is `password`: keep it anonymised — no client name anywhere in the file.
5. Run `npm run check` and `npm run build`. Report what the owner must fill in.
