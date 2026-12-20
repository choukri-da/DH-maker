'use client';

import { useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

function setFlag(root: HTMLElement, name: string, on: boolean) {
  if (on === root.hasAttribute(name)) return;
  if (on) root.setAttribute(name, '');
  else root.removeAttribute(name);
}

/**
 * Storefront-only page effects, all driven by CSS variables / data attributes
 * so React never re-renders while scrolling:
 *  - scroll progress bar, nav hairline, back-to-top visibility, hero parallax (--sy)
 *  - scroll reveal for [data-reveal] elements (staggered with --d)
 *  - pointer tilt and spotlight for [data-tilt] / [data-spot] elements (mouse only)
 */
export function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    let ticking = false;
    const bar = document.querySelector<HTMLElement>('.ap-progress');

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      // Custom properties are set on the elements that use them, not on <html>,
      // so scrolling never forces a whole-page style recalculation.
      bar?.style.setProperty('--p', max > 0 ? String(Math.min(1, y / max)) : '0');
      // The hero changes between pages, so look it up on each frame (one cheap query).
      document.querySelector<HTMLElement>('.ap-hero')?.style.setProperty('--sy', String(Math.min(y, 1400)));
      setFlag(root, 'data-scrolled', y > 8);
      setFlag(root, 'data-past', y > 720);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // Scroll reveal (also picks up elements added later, e.g. filtered products).
    const seen = new WeakSet<Element>();
    const timers = new Set<number>();
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        io.unobserve(el);
        el.setAttribute('data-in', '');
        const delay = parseInt(el.style.getPropertyValue('--d'), 10) || 0;
        // Once revealed, drop the reveal attributes so normal hover transitions take over.
        const timer = window.setTimeout(() => {
          el.removeAttribute('data-reveal');
          el.removeAttribute('data-in');
          timers.delete(timer);
        }, 1000 + delay);
        timers.add(timer);
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    const scan = () => {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    // Pointer tilt + spotlight.
    let active: HTMLElement | null = null;
    let raf = 0;
    const reset = (el: HTMLElement) => {
      for (const name of ['--rx', '--ry', '--mx', '--my']) el.style.removeProperty(name);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const target = (event.target as Element | null)?.closest?.('[data-tilt],[data-spot]') as HTMLElement | null;
      if (active && active !== target) reset(active);
      active = target;
      if (!target) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        target.style.setProperty('--mx', x.toFixed(3));
        target.style.setProperty('--my', y.toFixed(3));
        if (target.hasAttribute('data-tilt')) {
          const amp = Number(target.getAttribute('data-tilt')) || 6;
          target.style.setProperty('--rx', `${((0.5 - y) * amp).toFixed(2)}deg`);
          target.style.setProperty('--ry', `${((x - 0.5) * amp).toFixed(2)}deg`);
        }
      });
    };
    const onLeave = () => {
      if (active) reset(active);
      active = null;
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    root.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      timers.forEach(timer => window.clearTimeout(timer));
      for (const name of ['data-scrolled', 'data-past']) root.removeAttribute(name);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="ap-progress" />
      <button type="button" className="ap-top" aria-label="Revenir en haut" title="Revenir en haut" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <ArrowUp className="h-[18px] w-[18px]" />
      </button>
    </>
  );
}
