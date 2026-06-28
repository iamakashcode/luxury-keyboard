'use client';

import { useEffect, useState } from 'react';
import { useSectionScroll } from '@/hooks/useSectionScroll';
import { useStore } from '@/lib/store';
import { SWITCH_TYPES } from '@/lib/constants';
import { setMuted as setEngineMuted } from '@/lib/sound';
import TextReveal from '@/components/ui/TextReveal';
import VirtualKeyboard from './VirtualKeyboard';

export default function TypingExperience({ index }) {
  const ref = useSectionScroll('typing', index);
  const switchType = useStore((s) => s.switchType);
  const setSwitchType = useStore((s) => s.setSwitchType);
  const [muted, setMuted] = useState(false);

  useEffect(() => setEngineMuted(muted), [muted]);

  return (
    <section id="typing" ref={ref} className="relative flex min-h-[100svh] items-center py-24">
      <div className="container-x w-full">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-4">04 — The Feel</p>
          <TextReveal
            as="h2"
            text="Type on it. Right here."
            className="headline-clamp text-gradient mx-auto"
          />
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-mist">
            Use your real keyboard or click the keys. Lighting reacts, switches
            travel, and every press is synthesized live — pick a feel below.
          </p>
        </div>

        {/* switch-feel selector */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {SWITCH_TYPES.map((s) => (
            <button
              key={s.id}
              data-cursor
              onClick={() => setSwitchType(s.id)}
              className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                switchType.id === s.id
                  ? 'border-transparent text-ink'
                  : 'border-white/15 text-mist hover:text-white'
              }`}
              style={switchType.id === s.id ? { background: s.color } : {}}
            >
              {s.name}
            </button>
          ))}
          <button
            data-cursor
            onClick={() => setMuted((m) => !m)}
            className="ml-2 rounded-full border border-white/15 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-mist transition-colors hover:text-white"
          >
            {muted ? 'Sound Off' : 'Sound On'}
          </button>
        </div>

        <div className="mt-12">
          <VirtualKeyboard />
        </div>
      </div>
    </section>
  );
}
