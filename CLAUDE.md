# CLAUDE.md — agent instructions

You are working on Denys Runchev's portfolio site. Read this file, then the relevant doc in `docs/`
before changing anything.

## Project in one paragraph

Astro 7 static site. Minimal, neutral shell (Concept B: warm off-white `#F8F6F2`, ink `#111`,
Inter Tight, 11px uppercase labels, one large statement per screen, 4-column Swiss grid). Case
studies are MDX files with a `theme` (accent, heroInk, tint) that re-colours the case page. Light /
dark theme via the dot in the header (`data-theme` on `<html>`). Heavy imagery is optimised by
`astro:assets`; motion via GSAP ScrollTrigger + Lenis, always respecting reduced motion.

## Commands

- `npm run dev` — dev server (drafts visible)
- `npm run check` — type + Astro diagnostics. **Run after every change.**
- `npm run build` — check + production build. **Must pass before you say you're done.**
- `npm run format` — Prettier

## Rules

1. **Grid first.** Layout uses `.grid` (4 cols → 2 at ≤900px → 1 at ≤560px) and `.from-2` /
   `.from-3` to start content on a column line. Content blocks on a page share one left edge.
   Don't invent new spacing; use tokens in `src/styles/tokens.css`.
2. **Type scale is fixed:** `.caps` (11px), body 14px, `.thesis` 22px, `.statement` 24–30px,
   `.title` 40–56px lowercase, footer giant. No other font sizes without updating DESIGN.md.
3. **Colours only via CSS variables** (`--bg`, `--fg`, `--muted`, `--line`, `--ph`, `--case-*`).
   Never hard-code hex in components — it breaks dark mode.
4. **Images:** put originals in `src/assets/...` and render with `<Media src={img}>` (AVIF/WebP,
   srcset, lazy). Only the hero gets `priority`. Never put large images in `public/`.
5. **Video:** `<Media video="/media/x.mp4" poster=...>` — muted, loop, plays only in view.
   Files > ~20 MB go to a CDN, not git (see docs/PERFORMANCE.md).
6. **Motion:** use the attribute hooks (`data-reveal`, `data-parallax`, `data-split`) from
   `src/scripts/motion.ts`. New animations go there or in a component `<script>` that listens to
   `astro:page-load` and cleans up on `astro:before-swap`. Always no-op under
   `prefers-reduced-motion`.
7. **Interactive pieces** = Preact islands in `src/components/islands/`, hydrated with
   `client:visible` from MDX. Keep them small; style with CSS variables.
8. **Content:** global copy in `src/data/site.ts`. Case copy in MDX. Placeholders use
   `[square brackets]` — never invent metrics, client names or quotes.
9. **NDA:** cases with `access: password` must stay anonymised. Never name a client inside a case
   or pair a client name with a specific case, UI or number. Client names appear only as a list.
10. **Accessibility:** real `<button>`/`<a>`, visible focus, alt text, 4.5:1 contrast in both themes.
11. **Don't** add a CSS framework, UI kit or new dependency without asking. Don't change the
    positioning line or the title "Principal Experience Designer" without asking.

## Adding a case

Before writing or revising a case, read `docs/PROJECT.md` and `docs/CONTENT.md`. Use
`src/content/cases/interstack-b.mdx` as a voice and storytelling reference, not a fixed outline.
Show the user need, the design decision and the verified result. For scaffolding use `/new-case`
(`.claude/commands/new-case.md`). Schema: `src/content.config.ts`.

## Adding a Lab article

Before writing or revising an article, read [Lab authoring](docs/CONTENT.md#lab-articles)
and [Lab layout and figures](docs/DESIGN.md#lab-articles). Use `src/content/lab/the-canyon.mdx`
and `src/components/lab/CanyonFigure.astro` as references. Lab articles use 1rem prose.
Keep explanatory figures static, theme-aware and accessible.

## Language

Site content: English. The owner often writes to you in Ukrainian — reply in the language he uses,
short and to the point.
