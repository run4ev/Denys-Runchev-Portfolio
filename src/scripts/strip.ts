/**
 * Endless image strips (HeroReel, Strip). Markup contract inside a [data-strip] root:
 *   [data-row] viewport(s) > [data-track] holding two identical sets of frames
 *   [data-open] frame buttons (data-full, data-w, data-h, data-label) — copies have tabindex=-1
 *   optional [data-toggle] pause button, optional [data-lightbox] (StripLightbox)
 * Root data: data-seconds (drift per frame). Row data: data-offset (fraction of a frame).
 *
 * Motion (after brandonyasin.com): one position per strip eases toward a target. The target moves
 * with a slow drift, page scroll, horizontal wheel/trackpad, and drag with throw; all rows follow
 * it, so a two-row strip keeps its zig-zag order. Fast movement squishes frames slightly.
 * Reduced motion: no motion (CSS falls back to native horizontal scroll); the lightbox still works.
 */
const LERP = 0.06; // share of the remaining distance covered per 60fps frame
const WHEEL = 2; // px of travel per px of horizontal wheel delta
const SCROLL = 0.5; // px of travel per px of page scroll
const THROW = 0.3; // s of release velocity carried after a drag
const SQUISH = 0.002; // scale lost per px/frame of speed, capped at 100 px/frame
const DRAG_START = 4; // px of travel before a press becomes a drag instead of a click

const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = (n: number) => String(n).padStart(2, '0');

let cleanups: (() => void)[] = [];

function lightbox(root: HTMLElement, wasDrag: () => boolean) {
  const dialog = root.querySelector<HTMLDialogElement>('[data-lightbox]');
  const img = root.querySelector<HTMLImageElement>('[data-lb-img]');
  const count = root.querySelector<HTMLElement>('[data-lb-count]');
  const label = root.querySelector<HTMLElement>('[data-lb-label]');
  const stage = root.querySelector<HTMLElement>('[data-lb-stage]');
  if (!dialog || !img || !count || !label || !stage) return;

  const frames = new Map<number, HTMLButtonElement>();
  root.querySelectorAll<HTMLButtonElement>('[data-open]').forEach((f) => {
    const i = Number(f.dataset.open);
    if (!frames.has(i) || f.tabIndex !== -1) frames.set(i, f);
  });
  const total = frames.size;
  let index = 0;

  const show = (i: number) => {
    index = (i + total) % total;
    const f = frames.get(index)?.dataset;
    if (!f) return;
    img.src = f.full ?? '';
    img.width = Number(f.w);
    img.height = Number(f.h);
    img.alt = f.label ?? '';
    count.textContent = `${pad(index + 1)} / ${pad(total)}`;
    label.textContent = f.label ?? '';
    if (!reduce()) {
      img.animate(
        [
          { opacity: 0, transform: 'scale(0.97)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 600, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      );
    }
  };

  root.addEventListener('click', (e) => {
    const frame = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-open]');
    if (!frame || wasDrag()) return;
    dialog.showModal();
    show(Number(frame.dataset.open));
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === 'ArrowLeft') show(index - 1);
  });
  dialog.addEventListener('close', () => frames.get(index)?.focus({ preventScroll: true }));
  stage.addEventListener('click', (e) => e.target === stage && dialog.close());
  root.querySelector('[data-lb-close]')?.addEventListener('click', () => dialog.close());
  root.querySelector('[data-lb-prev]')?.addEventListener('click', () => show(index - 1));
  root.querySelector('[data-lb-next]')?.addEventListener('click', () => show(index + 1));

  cleanups.push(() => dialog.open && dialog.close());
}

function setup(root: HTMLElement) {
  const rows = [...root.querySelectorAll<HTMLElement>('[data-row]')]
    .map((viewport) => ({
      viewport,
      track: viewport.querySelector<HTMLElement>('[data-track]')!,
      offset: Number(viewport.dataset.offset) || 0,
      dir: viewport.dataset.dir === '-1' ? -1 : 1,
      loop: 0,
      shift: 0,
    }))
    .filter((r) => r.track);
  if (!rows.length) return;
  const toggle = root.querySelector<HTMLButtonElement>('[data-toggle]');
  const dialog = root.querySelector<HTMLDialogElement>('[data-lightbox]');

  let moved = false;
  lightbox(root, () => moved);
  if (reduce()) return;

  const seconds = Number(root.dataset.seconds) || 6;
  let speed = 0;
  let target = 0;
  let current = 0;
  let squish = 1;
  let paused = false;
  let hovering = false;
  let dragging = false;
  let pressed = false;
  let pointer = 0;
  let grabDir = 1;
  let startX = 0;
  let lastX = 0;
  let lastT = 0;
  let velocity = 0;
  let lastScroll = scrollY;
  let last = performance.now();
  let raf = 0;

  const measure = () => {
    rows.forEach((r) => {
      const gap = parseFloat(getComputedStyle(r.track).columnGap) || 0;
      const first = r.track.firstElementChild as HTMLElement | null;
      const step = first ? first.offsetWidth + gap : 0;
      r.loop = (r.track.scrollWidth + gap) / 2;
      r.shift = r.offset * step;
      if (r === rows[0]) speed = step / seconds;
    });
  };
  const ease = (f: number, dt: number) => 1 - Math.pow(1 - f, dt / (1000 / 60));

  const tick = (now: number) => {
    const dt = Math.min(100, now - last);
    last = now;
    if (!paused && !hovering && !dragging && !dialog?.open) target += (speed * dt) / 1000;
    const prev = current;
    current += (target - current) * ease(LERP, dt);
    const perFrame = (current - prev) / (dt / (1000 / 60) || 1);
    const goal = 1 - Math.min(100, Math.abs(perFrame)) * SQUISH;
    squish += (goal - squish) * ease(LERP, dt);
    rows.forEach((r) => {
      const p = current * r.dir + r.shift;
      const x = r.loop ? ((p % r.loop) + r.loop) % r.loop : 0;
      r.track.style.transform = `translate3d(${-x}px,0,0)`;
    });
    root.style.setProperty('--squish', squish.toFixed(4));
    raf = requestAnimationFrame(tick);
  };
  const start = () => {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  // rows running backwards (data-dir="-1") invert input so the grabbed row follows the pointer
  const dirOf = (e: Event) => rows.find((r) => r.viewport === e.currentTarget)?.dir ?? 1;
  const onWheel = (e: WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    e.stopPropagation();
    target += e.deltaX * WHEEL * dirOf(e);
  };
  const onScroll = () => {
    target += (scrollY - lastScroll) * SCROLL;
    lastScroll = scrollY;
  };
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    pressed = true;
    moved = false;
    grabDir = dirOf(e);
    pointer = e.pointerId;
    startX = lastX = e.clientX;
    lastT = e.timeStamp;
    velocity = 0;
  };
  const onMove = (e: PointerEvent) => {
    if (!pressed) return;
    if (!dragging) {
      if (Math.abs(e.clientX - startX) < DRAG_START) return;
      dragging = moved = true;
      try {
        (e.currentTarget as HTMLElement).setPointerCapture(pointer);
      } catch {
        /* pointer already gone */
      }
      root.classList.add('is-dragging');
    }
    const dx = (lastX - e.clientX) * grabDir;
    const dt = Math.max(1, e.timeStamp - lastT);
    target += dx;
    current += dx;
    velocity = velocity * 0.6 + (dx / dt) * 1000 * 0.4;
    lastX = e.clientX;
    lastT = e.timeStamp;
  };
  const onUp = (e: PointerEvent) => {
    pressed = false;
    if (!dragging) return;
    dragging = false;
    if (e.timeStamp - lastT < 80) target += velocity * THROW;
    const el = e.currentTarget as HTMLElement;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    root.classList.remove('is-dragging');
  };
  const onEnter = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') hovering = true;
  };
  const onLeave = () => {
    hovering = false;
  };

  if (toggle) {
    toggle.onclick = () => {
      paused = !paused;
      root.classList.toggle('is-paused', paused);
      toggle.textContent = toggle.textContent!.replace(
        paused ? 'Pause' : 'Play',
        paused ? 'Play' : 'Pause',
      );
      toggle.setAttribute('aria-pressed', String(paused));
    };
  }

  rows.forEach(({ viewport }) => {
    viewport.addEventListener('wheel', onWheel, { passive: false });
    viewport.addEventListener('pointerdown', onDown);
    viewport.addEventListener('pointermove', onMove);
    viewport.addEventListener('pointerup', onUp);
    viewport.addEventListener('pointercancel', onUp);
    viewport.addEventListener('pointerenter', onEnter);
    viewport.addEventListener('pointerleave', onLeave);
  });
  addEventListener('scroll', onScroll, { passive: true });

  const resize = new ResizeObserver(measure);
  rows.forEach((r) => resize.observe(r.track));
  const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
  io.observe(root);

  measure();
  root.classList.add('is-live');

  cleanups.push(() => {
    stop();
    resize.disconnect();
    io.disconnect();
    removeEventListener('scroll', onScroll);
    rows.forEach(({ viewport }) => viewport.removeEventListener('wheel', onWheel));
    root.classList.remove('is-live', 'is-dragging');
  });
}

document.addEventListener('astro:page-load', () => {
  document.querySelectorAll<HTMLElement>('[data-strip]').forEach(setup);
});
document.addEventListener('astro:before-swap', () => {
  cleanups.forEach((fn) => fn());
  cleanups = [];
});
