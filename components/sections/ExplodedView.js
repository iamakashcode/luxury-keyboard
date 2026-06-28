'use client';

import { useEffect, useState } from 'react';
import { useSectionScroll } from '@/hooks/useSectionScroll';
import { useStore } from '@/lib/store';
import TextReveal from '@/components/ui/TextReveal';

const PARTS = [
  { n: '01', name: 'Keycaps', spec: 'Doubleshot PBT · Cherry profile' },
  { n: '02', name: 'Switches', spec: 'Hot-swap MX · factory lubed' },
  { n: '03', name: 'Switch Plate', spec: 'FR4 / aluminum · gasket float' },
  { n: '04', name: 'PCB', spec: 'Hot-swap · per-key RGB' },
  { n: '05', name: 'Stabilizers', spec: 'Screw-in · clipped & tuned' },
  { n: '06', name: 'Internal Foam', spec: 'Poron + PE · resonance control' },
  { n: '07', name: 'Aluminum Frame', spec: '6063-T5 billet · anodized' },
  { n: '08', name: 'USB-C Cable', spec: 'Braided · aviator connector' },
];

export default function ExplodedView({ index }) {
  const ref = useSectionScroll('exploded', index);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const unsub = useStore.subscribe((s) => {
      const p = s.progress.exploded || 0;
      const i = Math.min(PARTS.length - 1, Math.floor(p * PARTS.length));
      setActive((cur) => (cur === i ? cur : i));
    });
    return unsub;
  }, []);

  return (
    <section id="exploded" ref={ref} className="relative min-h-[260vh]">
      <div className="sticky top-0 flex min-h-[100svh] items-center">
        <div className="container-x grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">02 — Anatomy</p>
            <TextReveal
              as="h2"
              text="Eighty-four parts. One obsession."
              className="headline-clamp text-gradient max-w-md"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
              Scroll to deconstruct the OBS—75. Every layer is engineered to be
              felt — then disappears into a seamless monocoque shell.
            </p>

            <ul className="mt-10 space-y-1">
              {PARTS.map((p, i) => (
                <li
                  key={p.n}
                  className={`flex items-baseline gap-4 border-l-2 py-2 pl-4 transition-all duration-500 ${
                    active === i
                      ? 'border-accent opacity-100'
                      : 'border-white/10 opacity-40'
                  }`}
                >
                  <span className="font-mono text-[11px] text-accent">{p.n}</span>
                  <span className="flex-1">
                    <span className="block text-base font-medium text-white">{p.name}</span>
                    <span
                      className={`block overflow-hidden font-mono text-[11px] uppercase tracking-[0.15em] text-mist transition-all duration-500 ${
                        active === i ? 'max-h-6 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      {p.spec}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* right side reserved for the WebGL keyboard */}
          <div className="pointer-events-none hidden lg:col-span-7 lg:block">
            <div className="flex justify-end">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/20">
                Exploded view · live WebGL
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
