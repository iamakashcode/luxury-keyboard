'use client';

import { useEffect, useRef, useState } from 'react';

export default function Cursor() {
  const ring = useRef(null);
  const dot = useRef(null);
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setHidden(true);
      return;
    }
    const m = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const r = { x: m.x, y: m.y };
    let raf = 0;

    const move = (e) => {
      m.x = e.clientX;
      m.y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${m.x}px, ${m.y}px, 0)`;
      const t = e.target.closest('[data-cursor]');
      if (t) {
        setHover(true);
        setLabel(t.getAttribute('data-cursor-label') || '');
      } else {
        setHover(false);
        setLabel('');
      }
    };
    const tick = () => {
      r.x += (m.x - r.x) * 0.18;
      r.y += (m.y - r.y) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (hidden) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] hidden md:block">
      <div
        ref={ring}
        className="absolute -left-5 -top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 transition-[width,height,background-color,border-color] duration-300 ease-out"
        style={{
          width: hover ? 72 : 40,
          height: hover ? 72 : 40,
          marginLeft: hover ? -16 : 0,
          marginTop: hover ? -16 : 0,
          backgroundColor: hover ? 'rgba(0,229,255,0.12)' : 'transparent',
          borderColor: hover ? 'rgba(0,229,255,0.7)' : 'rgba(255,255,255,0.4)',
          mixBlendMode: 'difference',
        }}
      >
        {label ? (
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white">
            {label}
          </span>
        ) : null}
      </div>
      <div
        ref={dot}
        className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-accent"
      />
    </div>
  );
}
