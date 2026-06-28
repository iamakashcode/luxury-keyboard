'use client';

import { useSectionScroll } from '@/hooks/useSectionScroll';
import TextReveal from '@/components/ui/TextReveal';

const DETAILS = [
  ['Travel', '4.0 mm total · 2.0 mm actuation'],
  ['Spring', '22 mm dual-stage · gold-plated'],
  ['Stem', 'POM self-lubricating · tight tolerance'],
  ['Force', '45 g actuation · linear curve'],
];

export default function SwitchExperience({ index }) {
  const ref = useSectionScroll('switch', index);

  return (
    <section id="switch" ref={ref} className="relative min-h-[180vh]">
      <div className="sticky top-0 flex min-h-[100svh] items-center">
        <div className="container-x grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">03 — The Switch</p>
            <TextReveal
              as="h2"
              text="Slow it down. Feel every micron."
              className="headline-clamp text-gradient max-w-lg"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
              A macro look at the heart of the board. Watch the spring compress,
              the stem glide, and the contact close — captured in slow motion so
              you can see the engineering you usually only feel.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              {DETAILS.map(([k, v]) => (
                <div key={k} className="glass p-5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{k}</dt>
                  <dd className="mt-2 text-sm leading-snug text-white/85">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="pointer-events-none hidden lg:col-span-7 lg:block" />
        </div>
      </div>
    </section>
  );
}
