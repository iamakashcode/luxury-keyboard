'use client';

import { useSectionScroll } from '@/hooks/useSectionScroll';
import { BRAND } from '@/lib/constants';
import TextReveal from '@/components/ui/TextReveal';
import Magnetic from '@/components/ui/Magnetic';

export default function FinalCTA({ index }) {
  const ref = useSectionScroll('cta', index);

  return (
    <section id="cta" ref={ref} className="relative min-h-[150vh]">
      <div className="sticky top-0 flex min-h-[100svh] flex-col items-center justify-center text-center">
        <div className="container-x">
          <p className="eyebrow mb-6">09 — Order</p>
          <TextReveal
            as="h2"
            text="Every Keystroke Matters"
            className="display-clamp text-shimmer mx-auto max-w-5xl"
          />
          <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-mist">
            Built in limited batches, tuned by hand, and shipped in a custom
            aluminum case. Your daily driver — engineered to outlast the trend.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Magnetic strength={0.4}>
              <a
                href="#collection"
                data-cursor
                data-cursor-label="Go"
                className="inline-block rounded-full bg-accent px-9 py-4 text-[13px] font-semibold uppercase tracking-[0.25em] text-ink"
              >
                Explore Collection
              </a>
            </Magnetic>
            <a
              href="#customizer"
              data-cursor
              className="rounded-full border border-white/20 px-9 py-4 text-[13px] font-medium uppercase tracking-[0.25em] text-white/80 transition-colors hover:text-accent"
            >
              Configure Yours
            </a>
          </div>
        </div>
      </div>

      {/* footer */}
      <footer className="absolute inset-x-0 bottom-0">
        <div className="container-x border-t border-white/10 py-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <span className="inline-block h-2 w-2 rounded-full bg-accent" />
              <span className="text-sm font-semibold tracking-[0.35em] text-white">{BRAND}</span>
            </div>
            <nav className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
              <a href="#hero" data-cursor className="hover:text-accent">Top</a>
              <a href="#materials" data-cursor className="hover:text-accent">Materials</a>
              <a href="#collection" data-cursor className="hover:text-accent">Collection</a>
              <a href="#customizer" data-cursor className="hover:text-accent">Configure</a>
            </nav>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
              © {new Date().getFullYear()} {BRAND} — Engineered for precision
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
