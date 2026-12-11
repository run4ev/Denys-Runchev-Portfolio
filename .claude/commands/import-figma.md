---
description: Pull frames from Figma into a case (images + copy notes)
argument-hint: <case-slug> <figma-url>
---

Import material for case `$1` from Figma `$2`.

1. Use the Figma MCP to list the frames under the given node; propose which frames map to which
   case sections (hero, overview, research, decisions, screens). Ask before downloading.
2. Export chosen frames as PNG @2x (max 3200px wide) into `src/assets/cases/$1/` with
   semantic names (`hero.png`, `screens-desktop.png`, …). Never into `public/`.
3. Replace the matching placeholder imports in `src/content/cases/$1.mdx`; set `ratio` to the
   real aspect ratio.
4. Note any text in the frames that should become case copy — propose it, don't publish it.
5. `npm run build`; report total image weight added.
