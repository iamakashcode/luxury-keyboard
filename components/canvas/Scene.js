'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, AdaptiveEvents, Preload } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '@/lib/store';
import CameraRig, { SWITCH_POS } from './CameraRig';
import Lighting from './Lighting';
import StudioEnv from './StudioEnv';
import Keyboard from './Keyboard';
import MacroSwitch from './MacroSwitch';
import Particles from './Particles';
import Effects from './Effects';

export default function Scene() {
  const quality = useStore((s) => s.quality);
  const high = quality === 'high';

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={high ? [1, 2] : [1, 1.5]}
        camera={{ position: [0, 3, 9.2], fov: 34, near: 0.1, far: 220 }}
        gl={{
          antialias: false,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          gl.setClearColor('#05060a', 1);
        }}
      >
        <fog attach="fog" args={['#05060a', 14, 70]} />

        <Suspense fallback={null}>
          <CameraRig />
          <Lighting quality={quality} />
          <StudioEnv quality={quality} />

          <Keyboard quality={quality} />
          <MacroSwitch position={SWITCH_POS.toArray()} />

          <Particles count={high ? 700 : 250} radius={42} />

          <Preload all />
        </Suspense>

        <Effects quality={quality} />

        <AdaptiveDpr pixelated={false} />
        <AdaptiveEvents />
      </Canvas>
    </div>
  );
}
