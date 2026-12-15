---
description: Scaffold a case study (MDX + asset folder) around the project's design decisions
argument-hint: <slug> [public|password]
---

Create a new case study with slug `$1` (access: `${2:-password}`).

1. Read `CLAUDE.md`, `docs/PROJECT.md`, `docs/CONTENT.md` and `src/content.config.ts`.
   Use `src/content/cases/interstack-b.mdx` for voice and component examples only.
2. Create `src/content/cases/$1.mdx` with `draft: true`, the next `order`, a `theme` for the
   owner to confirm and [brackets] for missing copy. Introduce the users and Denys’s role,
   choose sections around the decisions this project supports, and close with the last verified
   result. Give each section a takeaway and identify the evidence it needs.
3. Create `src/assets/cases/$1/` and list which images are needed (name, ratio, purpose).
4. If access is `password`: keep it anonymised — no client name anywhere in the file.
5. Run `npm run check` and `npm run build`. Report what the owner must fill in.
