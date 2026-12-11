# Denys Runchev — Portfolio

Personal site of **Denys Runchev, Principal Experience Designer · AI & Enterprise UX**.
Minimal Swiss-grid shell; each case study re-themes itself with its brand colour, carries heavy
imagery and live interactive pieces.

Built with **Astro 7 · MDX · Preact islands · GSAP + Lenis**. Content in English.

## Quick start

```bash
nvm use            # Node 22+
npm install
npm run dev        # http://localhost:4321 (drafts visible)
npm run build      # astro check + static build to dist/
npm run preview    # serve dist/
```

## Where things live

| What                                               | Where                                                                          |
| -------------------------------------------------- | ------------------------------------------------------------------------------ |
| Global copy (name, email, clients, CV, experience) | `src/data/site.ts`                                                             |
| Case studies (one MDX each)                        | `src/content/cases/*.mdx`                                                      |
| Case images (originals, optimised at build)        | `src/assets/cases/<case>/`                                                     |
| Lab notes                                          | `src/content/lab/*.md(x)`                                                      |
| Design tokens (colour, type, grid, motion)         | `src/styles/tokens.css`                                                        |
| Layouts                                            | `src/layouts/Base.astro`, `CaseLayout.astro`                                   |
| Components                                         | `src/components/` (`case/` for case blocks, `islands/` for interactive Preact) |
| Motion (Lenis + ScrollTrigger)                     | `src/scripts/motion.ts`                                                        |
| Short videos                                       | `public/media/` (large → CDN)                                                  |

## Docs

- `CLAUDE.md` — instructions for AI agents (Claude Code, Cursor). **Read first.**
- `docs/PROJECT.md` — positioning, audiences, decisions
- `docs/DESIGN.md` — grid, type, colour, theming, motion rules
- `docs/CONTENT.md` — how to write a case, NDA rules
- `docs/PERFORMANCE.md` — image / video / animation budgets
- `docs/ROADMAP.md` — what's done, what's next

## Deploy

Vercel or Netlify: import the GitHub repo, framework preset **Astro**, build `npm run build`,
output `dist`. Set the domain in `astro.config.mjs` (`site`) and in `public/robots.txt`.

Design source: wireframes v2 canvas (Concept B — Minimal) on claude.ai.
