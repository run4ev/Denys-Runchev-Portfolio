# Design system (Concept B — Minimal)

## Grid

- 4 columns, 24px gutter, 24px page padding (16px under 900px).
- ≤900px: 2 columns; ≤560px: 1 column.
- Content starts on a column line: `.from-2` (case content, hero media) or `.from-3` (statements).
- Case pages: left column = sticky facts + reading mode + section index; content = columns 2–4.

## Type (Inter Tight, self-hosted)

| Token        | Size                     | Use                           |
| ------------ | ------------------------ | ----------------------------- |
| `.caps`      | 11px, uppercase, +0.02em | nav, labels, captions, lists  |
| body         | 14px / 1.6               | case prose                    |
| `.thesis`    | 22px                     | section thesis                |
| `.statement` | 24–30px                  | one large sentence per screen |
| `.title`     | 40–56px lowercase        | case name                     |
| footer giant | 48–132px lowercase       | name in footer                |

## Colour

Light: bg `#F8F6F2`, fg `#111111`, muted `#6E6C66`, line `#D9D6CF`, placeholder `#E6E3DC`.
Dark: bg `#111110`, fg `#F2F0EA`, muted `#9A978F`, line `#2E2D2A`, placeholder `#24231F`.
Case theme (frontmatter): `accent` (hero, active dot), `heroInk` (text on accent), `tint` (soft
background for media / previews). Examples: Interstack `#48C962`; data platform `#5CC8FF`;
luxury `#C9A961`.

## Theming

`data-theme="light|dark"` on `<html>`, set before paint by `ThemeScript.astro` (localStorage →
system preference). The dot (`ThemeDot.astro`) toggles it. Never hard-code colours.

## Motion

- Lenis smooth scroll + GSAP ScrollTrigger (`src/scripts/motion.ts`).
- `data-reveal` → fade-up on enter; `data-parallax="0.06"` → media drift; `data-split` → words
  rise on load (titles, statements).
- Page transitions: Astro `<ClientRouter />` fade; case title has a `transition:name`.
- Work list: preview follows the cursor (GSAP `quickTo`).
- Easing `expo.out` / `cubic-bezier(0.16,1,0.3,1)`; 0.6–1.1s. Everything off under reduced motion.

## Components

`Header`, `Footer`, `ThemeDot`, `Clock`, `Media`, `WorkIndex` (List/Grid + cursor preview),
`LabList`, case: `Section`, `Steps`, `Stats`, `MediaPair`; islands: `BeforeAfter`, `RolePrototype`.
