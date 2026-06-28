'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useProgress } from '@react-three/drei';
import { useStore } from '@/lib/store';
import { BRAND } from '@/lib/constants';

export default function Loader() {
  const { progress } = useProgress();
  const setReady = useStore((s) => s.setReady);
  const [shown, setShown] = useState(0);
  const [done, setDone] = useState(false);

  // ease the displayed counter toward real progress; since most geometry is
  // procedural we also fill on a time curve so the bar always reaches 100%.
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = () => {
      const elapsed = performance.now() - start;
      const timePct = Math.min(100, (elapsed / 1800) * 100);
      const target = Math.max(progress, timePct);
      setShown((s) => {
        const next = s + (target - s) * 0.12;
        return next > 99.4 ? 100 : next;
      });
      if (target >= 99.5 && elapsed > 1600) {
        setShown(100);
        setDone(true);
        setReady(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress, setReady]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-ink"
          exit={{ y: '-100%' }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-gradient text-5xl font-semibold tracking-[0.3em] md:text-7xl"
            >
              {BRAND}
            </motion.div>
          </div>

          <div className="mt-8 h-px w-[220px] overflow-hidden bg-white/10 md:w-[320px]">
            <div
              className="h-full bg-gradient-to-r from-accent to-accent2"
              style={{ width: `${shown}%` }}
            />
          </div>

          <div className="mt-4 flex w-[220px] justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-mist md:w-[320px]">
            <span>Engineering precision</span>
            <span>{Math.round(shown)}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
