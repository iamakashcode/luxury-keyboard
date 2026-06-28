'use client';

import { useEffect } from 'react';
import { useSectionScroll } from '@/hooks/useSectionScroll';
import { useStore } from '@/lib/store';
import {
  KEYCAP_COLORS,
  FRAME_COLORS,
  SWITCH_TYPES,
  RGB_MODES,
} from '@/lib/constants';
import TextReveal from '@/components/ui/TextReveal';

function Group({ label, children }) {
  return (
    <div className="border-t border-white/10 py-5">
      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-mist">{label}</p>
      <div className="flex flex-wrap gap-2.5">{children}</div>
    </div>
  );
}

function Dot({ active, color, onClick, label }) {
  return (
    <button
      data-cursor
      data-cursor-label={label}
      onClick={onClick}
      title={label}
      className="relative h-9 w-9 rounded-full transition-transform duration-200 hover:scale-110"
      style={{ background: color }}
    >
      <span
        className={`absolute inset-[-4px] rounded-full border transition-all duration-200 ${
          active ? 'border-accent opacity-100' : 'border-transparent opacity-0'
        }`}
      />
    </button>
  );
}

function Pill({ active, onClick, children, color }) {
  return (
    <button
      data-cursor
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-all duration-300 ${
        active ? 'border-transparent text-ink' : 'border-white/15 text-mist hover:text-white'
      }`}
      style={active ? { background: color || '#e8ecf4' } : {}}
    >
      {children}
    </button>
  );
}

export default function Customizer({ index }) {
  const ref = useSectionScroll('customizer', index);
  // individual selectors so this panel doesn't re-render on every scroll frame
  const keycap = useStore((s) => s.keycap);
  const frame = useStore((s) => s.frame);
  const switchType = useStore((s) => s.switchType);
  const rgb = useStore((s) => s.rgb);
  const setKeycap = useStore((s) => s.setKeycap);
  const setFrame = useStore((s) => s.setFrame);
  const setSwitchType = useStore((s) => s.setSwitchType);
  const setRgb = useStore((s) => s.setRgb);
  const setColorway = useStore((s) => s.setColorway);
  const active = useStore((s) => s.active);

  // while configuring, the customizer values (not a collection colorway) drive the board
  useEffect(() => {
    if (active === index) setColorway(null);
  }, [active, index, setColorway]);

  return (
    <section id="customizer" ref={ref} className="relative flex min-h-[100svh] items-center py-28">
      <div className="container-x grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow mb-4">08 — Configure</p>
          <TextReveal
            as="h2"
            text="Make it unmistakably yours."
            className="headline-clamp text-gradient max-w-md"
          />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
            Every change renders live on the board to your left. Keycaps, frame
            finish, switch feel, lighting — build your one-of-one.
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="glass-strong rounded-3xl p-6 md:p-8">
            <Group label="Keycaps">
              {KEYCAP_COLORS.map((c) => (
                <Dot
                  key={c.id}
                  color={c.cap}
                  label={c.name}
                  active={keycap.id === c.id}
                  onClick={() => setKeycap(c.id)}
                />
              ))}
            </Group>

            <Group label="Frame Finish">
              {FRAME_COLORS.map((c) => (
                <Dot
                  key={c.id}
                  color={c.hex}
                  label={c.name}
                  active={frame.id === c.id}
                  onClick={() => setFrame(c.id)}
                />
              ))}
            </Group>

            <Group label="Switch Feel">
              {SWITCH_TYPES.map((s) => (
                <Pill
                  key={s.id}
                  color={s.color}
                  active={switchType.id === s.id}
                  onClick={() => setSwitchType(s.id)}
                >
                  {s.name}
                </Pill>
              ))}
            </Group>

            <Group label="Lighting">
              {RGB_MODES.map((m) => (
                <Pill
                  key={m.id}
                  color={m.colors[0]}
                  active={rgb.id === m.id}
                  onClick={() => setRgb(m.id)}
                >
                  {m.name}
                </Pill>
              ))}
            </Group>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist">Your build</p>
                <p className="mt-1 text-sm text-white">
                  {frame.name} · {keycap.name} · {switchType.name}
                </p>
              </div>
              <a
                href="#cta"
                data-cursor
                data-cursor-label="Build"
                className="rounded-full bg-accent px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-ink transition-transform duration-200 hover:scale-105"
              >
                $329
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
