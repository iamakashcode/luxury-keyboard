'use client';

import { useStore } from '@/lib/store';
import { SECTIONS } from '@/lib/constants';

export default function SectionRail() {
  const active = useStore((s) => s.active);

  return (
    <div className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex">
      {SECTIONS.map((s, i) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          data-cursor
          className="group flex items-center gap-3"
        >
          <span
            className={`font-mono text-[10px] uppercase tracking-[0.25em] transition-all duration-300 ${
              active === i ? 'text-accent opacity-100' : 'text-mist opacity-0 group-hover:opacity-70'
            }`}
          >
            {s.label}
          </span>
          <span
            className={`block h-px transition-all duration-300 ${
              active === i ? 'w-8 bg-accent' : 'w-4 bg-white/30 group-hover:bg-white/60'
            }`}
          />
        </a>
      ))}
    </div>
  );
}
