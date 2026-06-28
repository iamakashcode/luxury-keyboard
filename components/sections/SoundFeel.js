'use client';

import { useSectionScroll } from '@/hooks/useSectionScroll';
import TextReveal from '@/components/ui/TextReveal';
import Waveform from './Waveform';

export default function SoundFeel({ index }) {
  const ref = useSectionScroll('sound', index);

  return (
    <section id="sound" ref={ref} className="relative flex min-h-[100svh] items-center py-28">
      <div className="container-x w-full">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">07 — Sound &amp; Feel</p>
            <TextReveal
              as="h2"
              text="A sound you can see."
              className="headline-clamp text-gradient"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
              Foam-dampened and gasket-isolated for a deep, marbled &ldquo;thock&rdquo;.
              Type anywhere on the page — the waveform below reacts to every
              press, and a vibration ripple radiates out.
            </p>
            <div className="mt-8 flex gap-8 font-mono text-[11px] uppercase tracking-[0.18em] text-mist">
              <span><span className="text-white/30">Profile</span> · Marbled deep</span>
              <span><span className="text-white/30">Damping</span> · 3-layer</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="glass overflow-hidden rounded-3xl p-2">
              <Waveform />
            </div>
            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">
              Live · synthesized from your keystrokes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
