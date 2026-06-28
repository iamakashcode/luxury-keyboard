'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '@/lib/store';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Wires a section element to the global scroll director.
 * - scrubs a 0..1 progress value into store.progress[id]
 * - marks the section "active" when it crosses viewport center
 *
 * Returns a ref to attach to the section element.
 */
export function useSectionScroll(id, index, opts = {}) {
  const ref = useRef(null);
  const setSectionProgress = useStore((s) => s.setSectionProgress);
  const setActive = useStore((s) => s.setActive);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // scrub progress across the whole section travel
      ScrollTrigger.create({
        trigger: el,
        start: opts.start || 'top bottom',
        end: opts.end || 'bottom top',
        scrub: true,
        onUpdate: (self) => setSectionProgress(id, self.progress),
      });

      // active when section owns the viewport center
      ScrollTrigger.create({
        trigger: el,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          if (self.isActive) setActive(index);
        },
      });
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, index]);

  return ref;
}
