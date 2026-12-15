# Roadmap

## Done (v0.1 — 2026-12-11)

- [x] Astro 7 + MDX + Preact + GSAP/Lenis setup, CI, agent docs
- [x] Concept B shell: Home, Work, About, Lab, 404; light/dark dot; Kyiv clock
- [x] Case template + Interstack case with placeholders, before/after, live role prototype
- [x] NDA cases as request-access stubs

## Next (v1 launch)

- [ ] Interstack: real copy, metrics, brand designer credit, exported images / hero video (Figma)
- [x] `public/cv.pdf` and LinkedIn URL
- [ ] Confirm final domain and mailbox in `src/data/site.ts`
- [ ] Portrait on About (optional)
- [ ] Mobile pass: compact header (name + menu + dot), case aside as collapsible
- [ ] Real OG image per case (generate at build)
- [ ] Deploy (Vercel/Netlify), domain, Plausible/Umami
- [ ] Lighthouse + a11y pass in both themes

## Later

- [ ] Password gate for NDA cases: switch to `output: 'server'` (or hybrid) with the Vercel/Netlify
      adapter and an Astro middleware checking a cookie set from `CASE_PASSWORD`; keep NDA MDX
      out of the static bundle.
- [ ] Cases 2–4 (AI copilot, data platform, design system)
- [ ] Lab: first 3 notes; RSS
- [ ] Case transitions: shell colour morphs into case accent on navigation
