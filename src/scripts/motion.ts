// Smooth scroll + scroll-triggered reveals. Fully disabled under prefers-reduced-motion.
// Markup hooks: data-reveal (fade-up), data-reveal-words (word-by-word), data-count="120" (counter; the
// final value must already be in the HTML so reduced-motion users see it), data-parallax (+ data-parallax-img).
// Words never drop below AA contrast: they go from roast to espresso, not fade to transparent.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce) {
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as unknown as { __lenis: Lenis }).__lenis = lenis; // used by the mobile menu to stop/start scrolling

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: 40, opacity: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  gsap.utils.toArray<HTMLElement>('[data-reveal-words]').forEach((el) => {
    const words = el.textContent!.trim().split(/\s+/);
    el.replaceChildren(...words.flatMap((w, i) => {
      const span = document.createElement('span');
      span.className = 'inline-block';
      span.textContent = w;
      return i === 0 ? [span] : [document.createTextNode(' '), span];
    }));
    gsap.fromTo(
      el.children,
      { color: token('--color-roast') },
      { color: token('--color-espresso'), stagger: 0.05, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } },
    );
  });

  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const obj = { v: 0 };
    gsap.to(obj, { v: end, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => { el.textContent = Math.round(obj.v).toString(); } });
  });

  gsap.utils.toArray<HTMLElement>('[data-parallax] [data-parallax-img]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}
