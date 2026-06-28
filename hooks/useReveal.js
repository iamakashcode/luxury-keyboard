'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Scroll-triggered staggered reveal for elements matching `selector`
 * inside the returned container ref. Designed for masked line/word reveals
 * where the child is a [data-reveal] wrapper with an inner span.
 */
export function useReveal(selector = '[data-reveal] > *', opts = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll(selector);
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      gsap.set(targets, { yPercent: 120, opacity: 0 });
      gsap.to(targets, {
        yPercent: 0,
        opacity: 1,
        duration: opts.duration ?? 1.1,
        ease: opts.ease ?? 'power4.out',
        stagger: opts.stagger ?? 0.08,
        scrollTrigger: {
          trigger: el,
          start: opts.start ?? 'top 80%',
          once: opts.once ?? true,
        },
      });
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
