# Performance with heavy images and animation

Targets: Lighthouse ≥ 95 performance on desktop, LCP < 2.0s, CLS < 0.05, JS < 120 KB gzip per page.

## Images

- Originals in `src/assets/cases/<case>/` (JPG/PNG, up to ~2560–3200px wide, ≤ 3 MB each).
- Render with `<Media src={img}>` → AVIF + WebP at 640–2560w with `sizes`, lazy by default.
- Only the case hero uses `priority` (eager + fetchpriority=high).
- Always set `ratio` so layout never shifts.
- Keep raw design files (`.fig`, `.psd`, huge PNGs) out of git → `design-sources/` (ignored).

## Video

- Encode before committing:
  `ffmpeg -i in.mov -vf "scale=1920:-2" -c:v libx264 -crf 24 -preset slow -an -movflags +faststart out.mp4`
  `ffmpeg -i in.mov -vf "scale=1920:-2" -c:v libvpx-vp9 -crf 34 -b:v 0 -an out.webm`
- Always a poster image. Muted, loop, `playsinline`; plays only in view (motion.ts).
- ≤ ~8 MB per loop in `public/media/`. Larger → Cloudflare R2 / Bunny / Mux and use the URL, or
  enable Git LFS (see `.gitattributes`).

## Animation

- Animate `transform` and `opacity` only. No layout-thrashing scroll handlers — use ScrollTrigger.
- Kill triggers on `astro:before-swap` (already done in motion.ts).
- Heavy WebGL / 3D: load inside an island with `client:visible`, lazy-import the library.
