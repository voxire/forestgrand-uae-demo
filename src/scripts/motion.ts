// Forest Grand motion system (GSAP + ScrollTrigger).
// 1. Oak-grain rules that draw across the page once as each section arrives.
// 2. Wood-panel wipes that uncover images.
// 3. Word-by-word heading reveals, hero intro, wood scroll-progress bar.
// 4. A pinned horizontal "forest to port" strip, a species marquee, batched card reveals.
// Everything is skipped when the visitor prefers reduced motion. Works in RTL.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const rtl = document.documentElement.dir === 'rtl';
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return [] as HTMLElement[];
  el.dataset.splitDone = '1';
  const words = (el.textContent || '').trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent || '');
  el.innerHTML = words.map((w) => `<span class="w" aria-hidden="true"><span class="wi">${w}</span></span>`).join(' ');
  return $<HTMLElement>('.wi', el);
}

if (reduce) {
  document.documentElement.classList.add('no-motion');
} else {
  document.documentElement.classList.add('motion');

  // ---------- Wood scroll-progress bar ----------
  const bar = document.querySelector<HTMLElement>('.wood-progress');
  if (bar) {
    gsap.set(bar, { transformOrigin: rtl ? 'right center' : 'left center', scaleX: 0 });
    gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  }

  // ---------- Hero intro ----------
  const hero = document.querySelector<HTMLElement>('.hero');
  if (hero) {
    const h1 = hero.querySelector<HTMLElement>('h1');
    const words = h1 ? splitWords(h1) : [];
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from(hero.querySelector('.hero-media img'), { scale: 1.22, duration: 2.4, ease: 'power2.out' }, 0)
      .from(words, { yPercent: 115, rotate: rtl ? -4 : 4, duration: 1.1, stagger: 0.07 }, 0.25)
      .from(hero.querySelectorAll('p, .row > *, .credit'), { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.7);
    gsap.to(hero.querySelector('.hero-media'), { yPercent: 18, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to(hero.querySelector('.wrap'), { yPercent: -25, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  }

  // ---------- Headings: words rise as they enter ----------
  $<HTMLElement>('main h2, [data-split]').forEach((h) => {
    if (h.closest('.hero')) return;
    const words = splitWords(h);
    gsap.from(words, { yPercent: 110, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.05, scrollTrigger: { trigger: h, start: 'top 88%' } });
  });

  // ---------- Wood-panel wipes over images ----------
  $<HTMLElement>('main .media').forEach((m) => {
    if (m.closest('.hero') || m.closest('.thumbs') || m.closest('.no-wipe')) return;
    const panel = document.createElement('span');
    panel.className = 'wipe';
    m.appendChild(panel);
    const img = m.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: m, start: 'top 85%' } });
    tl.fromTo(panel, { scaleX: 1 }, { scaleX: 0, duration: 1.15, ease: 'power4.inOut', transformOrigin: rtl ? 'left center' : 'right center' });
    if (img && !img.hasAttribute('data-parallax')) tl.from(img, { scale: 1.25, duration: 1.6, ease: 'power3.out' }, 0.1);
  });

  // ---------- Cards and tiles: batched rise ----------
  const cards = $<HTMLElement>('.p-card, .cat-tile, .pillar, .step, .trust, .accordion details, .kv, .spec tr');
  gsap.set(cards, { y: 34, opacity: 0 });
  ScrollTrigger.batch(cards, {
    start: 'top 92%',
    onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out', stagger: 0.07, overwrite: true }),
  });

  // ---------- Species marquee (speed follows scroll) ----------
  $<HTMLElement>('[data-marquee]').forEach((mq) => {
    const track = mq.querySelector<HTMLElement>('.marquee-track');
    if (!track) return;
    track.innerHTML += track.innerHTML;
    const dir = rtl ? 1 : -1;
    const loop = gsap.to(track, { xPercent: 50 * dir, duration: 38, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      trigger: mq, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => { gsap.to(loop, { timeScale: 1 + Math.min(6, Math.abs(self.getVelocity()) / 300), duration: 0.2, overwrite: true }); gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.2 }); },
    });
  });

  // ---------- Pinned horizontal strip (desktop) ----------
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    $<HTMLElement>('[data-hscroll]').forEach((sec) => {
      const track = sec.querySelector<HTMLElement>('.h-track');
      if (!track) return;
      const dist = () => Math.max(0, track.scrollWidth - (sec.querySelector('.h-viewport') as HTMLElement).clientWidth);
      gsap.to(track, {
        x: () => (rtl ? dist() : -dist()), ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      $<HTMLElement>('.h-panel img', sec).forEach((img) => {
        gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), scrub: true } });
      });
    });
  });

  // ---------- Oak-grain section rules ----------
  // Each rule draws across once when its section arrives, a light sweeps along the grain, then it stays still.
  $<HTMLElement>('[data-grain]').forEach((el) => {
    const line = el.querySelector('i'), num = el.querySelector('span');
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true }, onComplete: () => el.classList.add('shine') })
      .fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: 'power3.inOut' })
      .fromTo(num, { autoAlpha: 0, x: rtl ? 12 : -12 }, { autoAlpha: 1, x: 0, duration: 0.8, ease: 'power2.out' }, 0.15);
  });

  // ---------- Fades for anything else marked .reveal ----------
  $<HTMLElement>('.reveal').forEach((el) => {
    el.classList.remove('reveal');
    if (cards.includes(el)) return;
    gsap.from(el, { y: 30, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
