'use client';

import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import SmoothScroll from '@/components/providers/SmoothScroll';
import Loader from '@/components/ui/Loader';
import Cursor from '@/components/ui/Cursor';
import Navbar from '@/components/ui/Navbar';
import SectionRail from '@/components/ui/SectionRail';
import GrainOverlay from '@/components/ui/GrainOverlay';

import Hero from '@/components/sections/Hero';
import ExplodedView from '@/components/sections/ExplodedView';
import SwitchExperience from '@/components/sections/SwitchExperience';
import TypingExperience from '@/components/sections/TypingExperience';
import Materials from '@/components/sections/Materials';
import Collection from '@/components/sections/Collection';
import SoundFeel from '@/components/sections/SoundFeel';
import Customizer from '@/components/sections/Customizer';
import FinalCTA from '@/components/sections/FinalCTA';

// WebGL must be client-only
const Scene = dynamic(() => import('@/components/canvas/Scene'), { ssr: false });

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

export default function Page() {
  // recalculate trigger positions once everything (incl. fonts) settles
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => {
      clearTimeout(t);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  return (
    <SmoothScroll>
      <Loader />
      <Cursor />
      <GrainOverlay />
      <Navbar />
      <SectionRail />

      <Scene />

      <main className="relative z-10">
        <Hero index={0} />
        <ExplodedView index={1} />
        <SwitchExperience index={2} />
        <TypingExperience index={3} />
        <Materials index={4} />
        <Collection index={5} />
        <SoundFeel index={6} />
        <Customizer index={7} />
        <FinalCTA index={8} />
      </main>
    </SmoothScroll>
  );
}
