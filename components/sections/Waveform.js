'use client';

import { useEffect, useRef } from 'react';
import { useStore } from '@/lib/store';
import { playKey, resumeAudio } from '@/lib/sound';
import { hexToRgb } from '@/lib/utils';

export default function Waveform() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let level = 0.0;
    const ripples = [];
    let lastN = useStore.getState().lastPress.n;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const trigger = () => {
      level = 1;
      ripples.push({ r: 0, a: 1 });
    };

    // standalone interactivity: keydown + tap drive the waveform here too
    const onKey = (e) => {
      if (e.repeat) return;
      resumeAudio();
      playKey(useStore.getState().switchType.id);
      useStore.getState().pressKey('wave');
    };
    const onTap = () => {
      resumeAudio();
      playKey(useStore.getState().switchType.id);
      useStore.getState().pressKey('wave');
    };
    window.addEventListener('keydown', onKey);
    canvas.addEventListener('pointerdown', onTap);

    const draw = (t) => {
      const time = t * 0.001;
      const S = useStore.getState();

      // detect any global key press (from this section or others)
      if (S.lastPress.n !== lastN) {
        lastN = S.lastPress.n;
        trigger();
      }

      const accent = S.colorway ? S.colorway.accent : S.switchType.color;
      const [cr, cg, cb] = hexToRgb(accent).map((v) => Math.round(v * 255));

      ctx.clearRect(0, 0, w, h);
      const mid = h / 2;
      const amp = (0.12 + level * 0.78) * (h * 0.42);

      // layered waveform
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const op = 0.18 + layer * 0.28;
        ctx.strokeStyle = `rgba(${cr},${cg},${cb},${op})`;
        ctx.lineWidth = layer === 2 ? 2 : 1;
        const phase = time * (1.2 + layer * 0.6);
        const la = amp * (1 - layer * 0.22);
        for (let x = 0; x <= w; x += 2) {
          const nx = x / w;
          const env = Math.sin(nx * Math.PI); // taper at edges
          const y =
            mid +
            Math.sin(nx * 22 - phase) *
              Math.sin(nx * 7 + phase * 0.5) *
              la *
              env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // glow centerline
      ctx.fillStyle = `rgba(${cr},${cg},${cb},${0.05 + level * 0.1})`;
      ctx.fillRect(0, mid - 1, w, 2);

      // vibration ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 6;
        rp.a *= 0.96;
        if (rp.a < 0.02) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${cr},${cg},${cb},${rp.a * 0.5})`;
        ctx.lineWidth = 1.5;
        ctx.ellipse(w / 2, mid, rp.r * 2.4, rp.r, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      level *= 0.94;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('keydown', onKey);
      canvas.removeEventListener('pointerdown', onTap);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-cursor
      data-cursor-label="Tap"
      className="h-[300px] w-full cursor-none touch-none"
    />
  );
}
