'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSectionScroll } from '@/hooks/useSectionScroll';
import { useStore } from '@/lib/store';
import { COLLECTION } from '@/lib/constants';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const N = COLLECTION.length;

export default function Collection({ index }) {
  const dirRef = useSectionScroll('collection', index);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const setColorway = useStore((s) => s.setColorway);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: pin,
        start: 'top top',
        end: () => `+=${window.innerHeight * (N - 1) * 1.1}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          gsap.set(track, { x: -p * (N - 1) * window.innerWidth });
          const i = Math.round(p * (N - 1));
          setActiveCard(i);
          setColorway(COLLECTION[i]);
        },
        onLeave: () => setColorway(null),
        onLeaveBack: () => setColorway(null),
      });
      return () => st.kill();
    }, pin);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="collection" ref={dirRef} className="relative">
      <div ref={pinRef} className="relative h-[100svh] overflow-hidden">
        {/* header overlay */}
        <div className="container-x pointer-events-none absolute inset-x-0 top-0 z-10 pt-28">
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow mb-3">06 — Collection</p>
              <h2 className="headline-clamp text-gradient">Four ways to obsess.</h2>
            </div>
            <div className="hidden font-mono text-[11px] uppercase tracking-[0.25em] text-mist md:block">
              {String(activeCard + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
            </div>
          </div>
        </div>

        {/* horizontal track */}
        <div
          ref={trackRef}
          className="flex h-full will-change-transform"
          style={{ width: `${N * 100}vw` }}
        >
          {COLLECTION.map((v, i) => (
            <article
              key={v.id}
              className="relative flex h-full w-screen flex-col items-center justify-center px-8"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-50"
                style={{
                  background: `radial-gradient(60% 50% at 50% 60%, ${v.accent}22, transparent 70%)`,
                }}
              />
              <div className="relative z-10 mt-24 flex flex-col items-center text-center">
                <span
                  className="mb-5 font-mono text-[11px] uppercase tracking-[0.35em]"
                  style={{ color: v.accent }}
                >
                  {v.sub}
                </span>
                <h3 className="display-clamp text-white">{v.name}</h3>
                <div className="mt-8 flex items-center gap-6">
                  <span className="text-2xl font-light text-white">{v.price}</span>
                  <a
                    href="#cta"
                    data-cursor
                    data-cursor-label="Add"
                    className="glass rounded-full px-6 py-2.5 text-[12px] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:text-accent"
                  >
                    Configure
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* progress dots */}
        <div className="absolute inset-x-0 bottom-10 z-10 flex justify-center gap-3">
          {COLLECTION.map((v, i) => (
            <span
              key={v.id}
              className="h-1 rounded-full transition-all duration-500"
              style={{
                width: activeCard === i ? 28 : 10,
                background: activeCard === i ? v.accent : 'rgba(255,255,255,0.25)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
