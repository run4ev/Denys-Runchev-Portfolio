/**
 * Motion layer: Lenis smooth scroll + GSAP ScrollTrigger.
 * Hooks (add as HTML attributes, no JS needed in pages):
 *   data-reveal              fade/slide in when entering the viewport (batched)
 *   data-parallax="0.12"     vertical parallax on a media element (fraction of its height)
 *   data-split               split text into words and stagger them in on load
 *   data-split-scope         every text block inside gets the same word rise when it scrolls in
 *   data-parallax-scope      every <Media> frame inside drifts slightly against the scroll
 *   data-speed="120"         element drifts this many px across its scroll pass (own speed)
 *   data-snap-hero           full-screen hero: a scroll down from it glides to [data-snap-target]
 *                            (value = gap in px below the header), a scroll up glides back to top
 *   data-progress            reading-progress bar: scaleX 0→1 across [data-progress-target]
 *   data-bleed               wide/full-bleed block: hides [data-aside] while it overlaps it
 *                            (omit with keepNav on Bleed / Collage to keep the contents visible)
 *   data-hscroll             horizontal gallery, pinned and scrubbed on desktop (Filmstrip)
 *   data-bars                bar chart: [data-bar] children grow in on enter
 *   data-focus               long-read statements: each child lights up at the reading line
 *   data-count               number counts up on enter ("1,000", "~3 mo", "26.7%")
 *   data-pan                 tall screenshot pans inside its frame while scrolling (Media pan)
 * Everything except reading progress is skipped when the user prefers reduced motion.
 * Re-initialised on every Astro view-transition navigation.
 */
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let mm: gsap.MatchMedia | null = null;
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(sel),
];

function initScroll() {
  if (reduce() || lenis) return;
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return;
  const words = (el.textContent ?? '').trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent?.trim() ?? '');
  // Greetings can include external city names. Keep every word as plain text.
  const content = document.createDocumentFragment();
  for (const word of words) {
    const clip = document.createElement('span');
    clip.setAttribute('aria-hidden', 'true');
    clip.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top';
    const inner = document.createElement('span');
    inner.className = 'w';
    inner.style.display = 'inline-block';
    inner.textContent = word;
    clip.append(inner);
    if (content.childNodes.length) content.append(' ');
    content.append(clip);
  }
  el.replaceChildren(content);
  el.dataset.splitDone = '1';
}

function riseWords(el: HTMLElement) {
  splitWords(el);
  return gsap.from(el.querySelectorAll('.w'), {
    yPercent: 110,
    duration: 1.1,
    ease: 'expo.out',
    stagger: 0.035,
    delay: 0.1,
  });
}

async function localGreeting(signal: AbortSignal) {
  const hour = new Date().getHours();
  const greeting =
    hour < 5 || hour >= 22
      ? 'Late night session'
      : hour < 12
        ? 'Good morning'
        : hour < 16
          ? 'It’s a lovely day'
          : 'Good evening';
  try {
    const response = await fetch('https://get.geojs.io/v1/ip/geo.json', {
      signal,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      cache: 'no-store',
    });
    if (!response.ok) return greeting;
    const { city } = await response.json();
    if (typeof city === 'string' && city.trim() && city.length <= 64 && !/^unknown$/i.test(city)) {
      return `${greeting} in ${city.trim()}`;
    }
  } catch {
    // A slow or blocked lookup should never prevent entry.
  }
  return greeting;
}

let cancelGreeting: (() => void) | undefined;

async function startPage() {
  const cover = document.querySelector<HTMLElement>('[data-greeting]:not([hidden])');
  const text = cover?.querySelector<HTMLElement>('.title');
  if (!cover || !text || reduce()) {
    cover?.remove();
    initPage();
    return;
  }

  const events = new AbortController();
  const lookup = new AbortController();
  const timeout = window.setTimeout(() => lookup.abort(), 800);
  let intro: gsap.core.Timeline | undefined;
  let started = false;
  function reveal() {
    if (started) return;
    started = true;
    initPage();
  }
  function dismiss() {
    clearTimeout(timeout);
    lookup.abort();
    events.abort();
    cover?.remove();
    cancelGreeting = undefined;
  }
  cancelGreeting = () => {
    intro?.kill();
    dismiss();
  };
  const skip = () => {
    cancelGreeting?.();
    reveal();
  };
  for (const event of ['keydown', 'pointerdown', 'wheel', 'focusin']) {
    window.addEventListener(event, skip, { signal: events.signal, passive: true });
  }
  const greeting = await localGreeting(lookup.signal);
  clearTimeout(timeout);
  if (events.signal.aborted) return;
  text.textContent = greeting;
  intro = gsap
    .timeline({ onComplete: dismiss })
    .add(riseWords(text))
    .to(text, { opacity: 0, duration: 0.4, ease: 'power2.inOut' }, '+=1.2')
    // Keep the background opaque until the greeting has cleared.
    .to(cover, { opacity: 0, duration: 0.45, ease: 'power2.out', onStart: reveal }, '+=0.25');
}

const SPLIT_BLOCKS = 'h2, h3, p, dt, dd, figcaption, blockquote';

/** Like splitWords, but keeps inline markup (links, em) and stays readable for screen readers. */
function splitInline(el: HTMLElement) {
  if (el.dataset.splitDone) return;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  nodes.forEach((t) => {
    const parts = (t.nodeValue ?? '').split(/(\s+)/);
    if (!parts.some((p) => p.trim())) return;
    const frag = document.createDocumentFragment();
    parts.forEach((p) => {
      if (!p) return;
      if (!p.trim()) return frag.append(' ');
      const clip = document.createElement('span');
      clip.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top';
      const w = document.createElement('span');
      w.className = 'w';
      w.style.display = 'inline-block';
      w.textContent = p;
      clip.append(w);
      frag.append(clip);
    });
    t.replaceWith(frag);
  });
  el.dataset.splitDone = '1';
}

function initSplitScope() {
  $$('[data-split-scope]').forEach((scope) => {
    $$(SPLIT_BLOCKS, scope)
      .filter(
        (el) =>
          el.textContent?.trim() &&
          !el.dataset.splitDone &&
          !el.closest('[data-split], [data-count], [data-no-split], .visually-hidden') &&
          !el.parentElement?.closest(SPLIT_BLOCKS),
      )
      .forEach((el) => {
        splitInline(el);
        const words = el.querySelectorAll('.w');
        gsap.from(words, {
          yPercent: 110,
          duration: 1.1,
          ease: 'expo.out',
          stagger: Math.min(0.035, 0.6 / words.length),
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });
  });
}

function initParallaxScope() {
  $$('[data-parallax-scope]').forEach((scope) => {
    $$('figure.media:not(.pan) > .frame', scope)
      .filter((frame) => !frame.querySelector('[data-parallax]') && !frame.closest('[data-speed]'))
      .forEach((frame) => {
        const d = () => Math.min(64, frame.offsetHeight * 0.09);
        gsap.fromTo(
          frame,
          { y: () => d() },
          {
            y: () => -d(),
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
  });
}

// Each [data-speed] element drifts by its own amount (px over the pass through the viewport),
// so siblings with different values move at different speeds. Desktop only.
function initSpeed() {
  if (!window.matchMedia('(min-width: 901px)').matches) return;
  $$('[data-speed]').forEach((el) => {
    const px = parseFloat(el.dataset.speed || '0');
    gsap.fromTo(
      el,
      { y: px / 2 },
      {
        y: -px / 2,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
}

let unsnap: (() => void) | null = null;

function initHeroSnap() {
  const hero = document.querySelector('[data-snap-hero]');
  const target = document.querySelector<HTMLElement>('[data-snap-target]');
  if (!lenis || !hero || !target || !window.matchMedia('(min-width: 901px)').matches) return;
  const l = lenis;
  let busy = false;
  const dest = () => {
    const header = document.querySelector<HTMLElement>('.header')?.offsetHeight ?? 0;
    const gap = Number(target.dataset.snapTarget) || 0;
    return Math.round(target.getBoundingClientRect().top + l.scroll - header - gap);
  };
  const onScroll = () => {
    if (busy) return;
    const y = l.scroll;
    const d = dest();
    if (y <= 0 || y >= d - 1 || l.direction === 0) return;
    busy = true;
    l.scrollTo(l.direction === 1 ? d : 0, {
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      lock: true,
      force: true,
      onComplete: () => {
        busy = false;
      },
    });
  };
  l.on('scroll', onScroll);
  unsnap = () => l.off('scroll', onScroll);
}

function initProgress() {
  $$('[data-progress]').forEach((bar) => {
    const target = document.querySelector('[data-progress-target]') ?? document.body;
    gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: target, start: 'top top', end: 'bottom bottom', scrub: true },
      },
    );
  });
}

/** Wide media would run under the sticky aside — fade the aside out while they overlap. */
function initBleed() {
  const aside = document.querySelector<HTMLElement>('[data-aside]');
  if (!aside) return;
  const over = new Set<Element>();
  const stickTop = () => parseFloat(getComputedStyle(aside).top) || 24;
  const sync = () => aside.classList.toggle('is-covered', over.size > 0);
  $$('[data-bleed]').forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: () => `top ${stickTop() + aside.offsetHeight}px`,
      end: () => `bottom top+=${stickTop()}`,
      invalidateOnRefresh: true,
      refreshPriority: -1, // measure after pins have added their spacing
      onToggle: (self) => {
        if (self.isActive) over.add(el);
        else over.delete(el);
        sync();
      },
    });
  });
}

function initHScroll() {
  mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    $$('[data-hscroll]').forEach((root) => {
      const track = root.querySelector<HTMLElement>('[data-hscroll-track]');
      if (!track) return;
      const distance = () => Math.max(0, track.scrollWidth - root.clientWidth);
      if (distance() === 0) return;
      root.classList.add('is-pinned');
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'center center',
          end: () => `+=${distance()}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      return () => root.classList.remove('is-pinned');
    });
  });
}

function initBars() {
  $$('[data-bars]').forEach((chart) => {
    gsap.from($$('[data-bar]', chart), {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.06,
      scrollTrigger: { trigger: chart, start: 'top 80%', once: true },
    });
  });
}

function initFocus() {
  $$('[data-focus]').forEach((list) => {
    [...list.children].forEach((item) => {
      ScrollTrigger.create({
        trigger: item,
        start: 'top 55%',
        end: 'bottom 45%',
        toggleClass: 'is-on',
      });
    });
  });
}

function initCount() {
  $$('[data-count]').forEach((el) => {
    const text = el.textContent ?? '';
    const m = text.match(/(\d[\d,]*(?:\.\d+)?)/);
    if (!m || m.index === undefined) return;
    const raw = m[1];
    const target = parseFloat(raw.replace(/,/g, ''));
    const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
    const grouped = raw.includes(',');
    const [before, after] = [text.slice(0, m.index), text.slice(m.index + raw.length)];
    const fmt = (n: number) =>
      grouped ? Math.round(n).toLocaleString('en-US') : n.toFixed(decimals);
    el.setAttribute('aria-label', text.trim());
    const state = { n: 0 };
    el.textContent = before + fmt(0) + after;
    gsap.to(state, {
      n: target,
      duration: 1.4,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      onUpdate: () => {
        el.textContent = before + fmt(state.n) + after;
      },
    });
  });
}

function initPan() {
  $$('[data-pan]').forEach((frame) => {
    const pic = frame.querySelector<HTMLElement>('picture, img');
    if (!pic) return;
    frame.classList.add('is-panning');
    gsap.fromTo(
      pic,
      { y: 0 },
      {
        y: () => -Math.max(0, pic.offsetHeight - frame.clientHeight),
        ease: 'none',
        scrollTrigger: {
          trigger: frame,
          start: 'top 70%',
          end: 'bottom 30%',
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      },
    );
  });
}

function initPage() {
  document.documentElement.classList.add('js');
  initProgress();
  initBleed();
  if (reduce()) {
    ScrollTrigger.refresh();
    return;
  }

  // Pinned sections first so later triggers measure positions after pin spacing.
  initHScroll();

  document.querySelectorAll<HTMLElement>('[data-split]').forEach(riseWords);

  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) =>
      gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08 }),
  });

  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const amount = parseFloat(el.dataset.parallax || '0.1');
    gsap.fromTo(
      el,
      { yPercent: -amount * 100 },
      {
        yPercent: amount * 100,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement ?? el, scrub: true },
      },
    );
  });

  initSplitScope();
  initParallaxScope();
  initSpeed();
  initHeroSnap();
  initBars();
  initFocus();
  initCount();
  initPan();

  // Lazy autoplay for heavy videos: play only while visible.
  document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]').forEach((v) => {
    ScrollTrigger.create({
      trigger: v,
      onToggle: (self) =>
        self.isActive && !v.dataset.userPaused ? v.play().catch(() => {}) : v.pause(),
    });
  });

  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}

function teardown() {
  cancelGreeting?.();
  unsnap?.();
  unsnap = null;
  mm?.revert();
  mm = null;
  ScrollTrigger.getAll().forEach((t) => t.kill());
  gsap.globalTimeline.clear();
}

document.addEventListener('astro:page-load', () => {
  initScroll();
  startPage();
  lenis?.scrollTo(0, { immediate: true });
});
document.addEventListener('astro:before-swap', teardown);
