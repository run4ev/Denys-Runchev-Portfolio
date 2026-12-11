/**
 * Motion layer: Lenis smooth scroll + GSAP ScrollTrigger.
 * Hooks (add as HTML attributes, no JS needed in pages):
 *   data-reveal              fade/slide in when entering the viewport (batched)
 *   data-parallax="0.12"     vertical parallax on a media element (fraction of its height)
 *   data-split               split text into words and stagger them in on load
 * Everything is skipped when the user prefers reduced motion.
 * Re-initialised on every Astro view-transition navigation.
 */
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  el.innerHTML = words
    .map(
      (w) =>
        `<span aria-hidden="true" style="display:inline-block;overflow:hidden;vertical-align:top"><span class="w" style="display:inline-block">${w}</span></span>`,
    )
    .join(' ');
  el.dataset.splitDone = '1';
}

function initPage() {
  document.documentElement.classList.add('js');
  if (reduce()) return;

  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    splitWords(el);
    gsap.from(el.querySelectorAll('.w'), {
      yPercent: 110,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.035,
      delay: 0.1,
    });
  });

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

  // Lazy autoplay for heavy videos: play only while visible.
  document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]').forEach((v) => {
    ScrollTrigger.create({
      trigger: v,
      onToggle: (self) => (self.isActive ? v.play().catch(() => {}) : v.pause()),
    });
  });

  ScrollTrigger.refresh();
}

function teardown() {
  ScrollTrigger.getAll().forEach((t) => t.kill());
  gsap.globalTimeline.clear();
}

document.addEventListener('astro:page-load', () => {
  initScroll();
  initPage();
  lenis?.scrollTo(0, { immediate: true });
});
document.addEventListener('astro:before-swap', teardown);
