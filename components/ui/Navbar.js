'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BRAND } from '@/lib/constants';
import Magnetic from './Magnetic';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`container-x flex items-center justify-between py-5 transition-all duration-500 ${
          scrolled ? 'opacity-100' : 'opacity-95'
        }`}
        style={{ mixBlendMode: 'difference' }}
      >
        <a href="#hero" data-cursor className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_2px_rgba(0,229,255,0.8)]" />
          <span className="text-sm font-semibold tracking-[0.35em] text-white">{BRAND}</span>
        </a>

        <nav className="hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.25em] text-white/80 md:flex">
          <a href="#exploded" data-cursor className="transition-colors hover:text-accent">Anatomy</a>
          <a href="#materials" data-cursor className="transition-colors hover:text-accent">Materials</a>
          <a href="#collection" data-cursor className="transition-colors hover:text-accent">Collection</a>
          <a href="#customizer" data-cursor className="transition-colors hover:text-accent">Configure</a>
        </nav>

        <Magnetic>
          <a
            href="#cta"
            data-cursor
            data-cursor-label="Go"
            className="glass rounded-full px-5 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:text-accent"
          >
            Pre-order
          </a>
        </Magnetic>
      </div>
    </motion.header>
  );
}
