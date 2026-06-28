'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '@/lib/store';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SmoothScroll({ children }) {
  const setScroll = useStore((s) => s.setScroll);
  const setPointer = useStore((s) => s.setPointer);
  const setQuality = useStore((s) => s.setQuality);
  const setIsMobile = useStore((s) => s.setIsMobile);

  useEffect(() => {
    // ---- device / quality probe ------------------------------------------
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const smallScreen = window.innerWidth < 820;
    const cores = navigator.hardwareConcurrency || 8;
    const mem = navigator.deviceMemory || 8;
    const lowPower = coarse || smallScreen || cores <= 4 || mem <= 4;
    setIsMobile(coarse || smallScreen);
    setQuality(lowPower ? 'low' : 'high');

    // ---- Lenis smooth scroll ---------------------------------------------
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      const max = e.limit || 1;
      setScroll(max > 0 ? e.scroll / max : 0);
    });

    // drive Lenis from GSAP's ticker for a single rAF loop
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [setScroll, setQuality, setIsMobile]);

  // ---- global pointer parallax -------------------------------------------
  useEffect(() => {
    let raf = 0;
    let tx = 0;
    let ty = 0;
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const tick = () => {
      setPointer(tx, ty);
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [setPointer]);

  return children;
}
