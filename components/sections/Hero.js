'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useStore } from '@/lib/store';
import { useSectionScroll } from '@/hooks/useSectionScroll';
import { SPECS } from '@/lib/constants';

export default function Hero({ index }) {
  const scrollRef = useSectionScroll('hero', index);
  const ready = useStore((s) => s.ready);
  const root = useRef(null);

  // hide lines on mount so there is no flash before the intro plays
  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      gsap.set('[data-hero-line] > span', { yPercent: 120 });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!ready || !root.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.to('[data-hero-line] > span', {
        yPercent: 0,
        duration: 1.2,
        stagger: 0.12,
      })
        .from('[data-hero-eyebrow]', { opacity: 0, y: 20, duration: 0.9 }, 0.2)
        .from('[data-hero-sub]', { opacity: 0, y: 20, duration: 0.9 }, 0.7)
        .from('[data-hero-foot] > *', { opacity: 0, y: 16, duration: 0.8, stagger: 0.08 }, 0.9);
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={(el) => {
        scrollRef.current = el;
        root.current = el;
      }}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden"
    >
      {/* eyebrow */}
      <div className="container-x pt-32 md:pt-36">
        <p data-hero-eyebrow className="eyebrow">
          OBS—75 · Mechanical Keyboard · Series 01
        </p>
      </div>

      {/* center title */}
      <div className="container-x pointer-events-none flex flex-1 items-center">
        <h1 className="display-clamp text-white">
          <span data-hero-line className="reveal-line">
            <span className="text-gradient">Engineered</span>
          </span>
          <span data-hero-line className="reveal-line">
            <span className="text-white/40">For</span>
          </span>
          <span data-hero-line className="reveal-line">
            <span className="text-shimmer">Precision</span>
          </span>
        </h1>
      </div>

      {/* footer row: subtitle + scroll hint + spec marquee */}
      <div className="container-x pb-10">
        <div className="flex items-end justify-between gap-8">
          <p data-hero-sub className="max-w-sm text-sm leading-relaxed text-mist">
            A CNC-milled aluminum keyboard tuned by hand. Gasket mounted, hot-swappable,
            and obsessively dampened for a sound you feel in your fingertips.
          </p>
          <div className="hidden flex-col items-center gap-3 md:flex">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist">Scroll</span>
            <span className="scroll-hint" />
          </div>
        </div>

        <div
          data-hero-foot
          className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-mist"
        >
          {SPECS.map(([k, v]) => (
            <span key={k} className="flex items-center gap-2">
              <span className="text-white/30">{k}</span>
              <span className="text-white/80">{v}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
