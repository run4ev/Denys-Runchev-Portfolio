# Design system (Concept B — Minimal)

## Grid

- 4 columns, 24px gutter, 24px page padding (16px under 900px).
- ≤900px: 2 columns; ≤560px: 1 column.
- Content starts on a column line: `.from-2` (case content, hero media) or `.from-3` (statements).
- Case pages: left column = sticky section index + reading mode (index hidden ≤900px); content =
  columns 2–4. Content opens with the project overview (frontmatter: role, year, team, result →
  "Project"; domain, market, users, platforms → "Context"; `deliverables` → "What was done"), all
  11px caps in three columns, 40px below the hero band.
- Section rhythm: 1px `--rule` on top, 40px padding above, 16px label → thesis, 24px thesis →
  body, 32px between blocks, 40px between sections. Paragraphs 14px apart.

## Type (Inter Tight, self-hosted)

| Token        | Size                     | Use                           |
| ------------ | ------------------------ | ----------------------------- |
| `.caps`      | 11px, uppercase, +0.02em | nav, labels, captions, lists  |
| body         | 14px / 1.6               | case prose                    |
| `.thesis`    | 22px                     | section thesis                |
| `.statement` | 24–30px                  | one large sentence per screen |
| `--fs-hero`  | 24–36px / 1.15           | case hero intro only          |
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
- Case pages: the content column and the overview carry `data-split-scope` (every heading,
  paragraph, label and caption rises word by word as it scrolls in) and `data-parallax-scope`
  (every `<Media>` frame drifts up to ±40px against the scroll). Opt a block out with
  `data-no-split`.
- Page transitions: Astro `<ClientRouter />` fade; case title has a `transition:name`.
- Long-read hooks (case pages): `data-progress` reading bar, `data-bleed` (sticky aside fades
  while wide media overlaps it), `data-hscroll` pinned horizontal gallery (desktop; native swipe
  on mobile), `data-bars` chart bars grow in, `data-focus` statements light up at the reading
  line, `data-count` numbers count up, `data-pan` tall screenshots pan inside their frame.
- Easing `expo.out` / `cubic-bezier(0.16,1,0.3,1)`; 0.6–1.1s. Everything off under reduced motion.

## Table (reference list)

The Work list on the home page is the reference for every list of rows on the site: Work and Lab. New lists must reuse it, not invent a variant.

- **Structure:** a section (`.page`, `padding-bottom: var(--section)`) with a header row, then a
  `<ul class="tbl">` of rows. Both header and rows are `.grid` (4 columns), so cells sit on the
  page column lines.
- **Header row:** `grid caps tbl-head rule hairline` — 1px `--rule` line above, `--line` hairline
  below, 12px vertical padding. Column 1 = list name + muted count `(04)`; other columns = muted
  column titles.
- **Data row:** `grid caps tbl-row hairline` — 14px vertical padding, `--line` hairline below. All
  text is `.caps` (11px uppercase).
  - Column 1: the name (Work rows prefix a muted two-digit index + two spaces).
  - Column 2: description / kind (`hide-sm`).
  - Column 3: muted meta — year, reading time, years, sector (`hide-sm` only when the row is a link).
  - Column 4: `→` right-aligned (`tbl-end`) when the whole row is a link.
- **Interaction:** the whole row is one `<a>` (no nested links), no hover effect, no preview;
  keyboard focus uses the global visible focus ring. Rows that are not links have no arrow.
  Non-link rows may use `data-reveal`.
- **≤900px:** grid is 2 columns; `hide-sm` cells disappear.
- Styles live in `src/styles/base.css` (`.tbl`, `.tbl-head`, `.tbl-row`, `.tbl-end`). Don't re-declare them per component.

## Header

Sticky. Transparent at the top of the page; once scrolled it gets `--bg` + a `--line` hairline.
On case pages it stays on the case colour (accent 90% over `--bg`, `--case-ink` text) while over
the hero, then switches. ≤900px it slides away on scroll down and returns on scroll up. Its height
is published as `--header-h`; sticky elements and anchors offset by it (+24px).

## Components

`Header`, `Footer`, `ThemeDot`, `Clock`, `Media`, `WorkIndex` (reference table), `IndexColumns` (CV / who I worked with / capabilities / availability — home and About),
`LabList`, case: `Section`, `Steps`, `Stats`, `MediaPair`, `Bleed` (wide / full-bleed / end = content column to the right page edge, optional
tint or accent band), `Filmstrip`, `Bars`, `Focus`, `Pull`, `Rows`, `Split` (media + one-column
side; `flush` keeps media in the content column, `reverse` puts text first, `align`, `drop` starts the text partway down the media),
`ScreenRow` (phone screens across the content column, every second one dropped, caps label under
each; 3 / 2 per row on smaller screens),
`Collage` (overlapping media or text placed by % across all 4 columns; stacks ≤900px, item
width there via `m`), `Timeline`
(phase columns with activity pills), `Sitemap` (product sitemap board: screen pills, connectors,
release dots, notes; drawn in design px and scaled with the column like an image, so its small
diagram text is exempt from the type scale; scrolls sideways ≤900px; uses `--surface` and
`--status-next`); `Section indent`
starts the body on page column 3; `Media pan` for tall screenshots; islands: `BeforeAfter`, `RolePrototype` (tabs over slotted `<Media slot="panel0">`).

Case hero: sits on a `--case-accent` band (90% opacity) that reaches behind the header. Title
and intro start on column 2, intro below the title. `HeroReel` renders the frontmatter `reel`
list as an endless edge-to-edge strip of 16:9 frames (11.4vw tall, 1px gap) flush with the bottom
of the band. Position eases toward a target (lerp 0.06/frame, after brandonyasin.com); the target
moves with a slow drift (~6 s per frame), page scroll, horizontal wheel/trackpad and drag with
throw, and fast movement squishes frames slightly. Frames rest at 20% opacity; the hovered one goes
to 100% and scales 1.05. It enters last and slowly (2.8 s, after the title/intro split). Drift
stops on hover; a Pause button appears on keyboard focus; under reduced motion it becomes a static
swipeable row. A 1px `--case-ink` line closes the band under the strip. Clicking a frame (a press
that moves < 4px; anything more is a drag) opens it in a full-screen `<dialog>` on `--case-ink`
with counter + label, Prev / Next, arrow keys, Esc and click-outside to close.
`heroVideo` replaces it when set.

Strip engine and lightbox are shared: `src/scripts/strip.ts` drives every `[data-strip]` (rows
`[data-row]`, optional `data-offset` in frames), `StripLightbox.astro` is the dialog.

`Strip` (in-content decks): full-bleed like `Bleed size="full"`, slides at natural aspect ratio,
full opacity, 12px gaps, caption row ("label · N slides"). `rows={2}` deals slides alternately
into two rows offset by half a frame, so they read one by one in a zig-zag; both rows move as one.
`size`: `md` (15vw, 150–250px tall) or `lg` (30vw, 220–500px). Same drift / drag / lightbox /
reduced-motion behaviour as the hero. `SubSection` adds a "04.1 Label" + thesis inside a section.

`Strip slant`: two tilted rows running in opposite directions in a clipped box (no caption);
used inside `Split` (media from the page edge through column 3, text in column 4). `Columns`
puts two short sections side by side (2 + 1 columns, no rules). `Steps vertical`, `Rows stack`
(label above value) and `Pull end` (right half) fit those narrow placements; `MediaPair gap="1px"`
makes a tiled grid.

Stage hero (frontmatter `stage`): title in column 2 with the intro (22px) beside it in columns
3–4; a 16:9 `HeroStage` fills columns 2–4 with the previous slide peeking from the left page
edge, auto-advancing every 5 s (slide + fade, pauses on hover / off-screen / Pause button, static
under reduced motion); then the project overview and the `reel` strip, all inside the band.

Split hero (frontmatter `heroImage`, wins over `stage`): no band. Back link, title and intro
(22px thesis) in column 1; one image from column 2 to the right page edge, starting at the page
top under the transparent header; the hero is exactly one screen tall (100svh, min 560px), title
and intro sit at its bottom. On desktop the hero snaps: a scroll down from it glides (1.1 s) to the
project overview 28px under the header, a scroll up from there glides back to the top
(`data-snap-hero` / `data-snap-target` in motion.ts; off under reduced motion and ≤900px). The project overview follows on the page
background in columns 2–4. ≤900px: text, then the image at 4:3, then the overview.

Case variants: a case with `variantOf: <id>` gets its own URL, is hidden from the Work list, and
borrows its parent's index / next link (e.g. `/work/interstack-b`).
