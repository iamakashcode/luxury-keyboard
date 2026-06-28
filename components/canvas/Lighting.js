'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useStore } from '@/lib/store';

// Cinematic lighting: cool key + warm rim + a slow sweeping spot that travels
// across the keycaps, plus an IBL environment for metallic reflections.
export default function Lighting({ quality = 'high' }) {
  const sweep = useRef();
  const accentLight = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (sweep.current) {
      sweep.current.position.x = Math.sin(t * 0.35) * 9;
      sweep.current.position.z = Math.cos(t * 0.25) * 6 + 2;
    }
    if (accentLight.current) {
      const S = useStore.getState();
      const accent = S.colorway ? S.colorway.accent : S.switchType.color;
      accentLight.current.color.set(accent);
      accentLight.current.intensity = 6 + Math.sin(t * 2) * 1.5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.35} />

      {/* cool key light from above-front */}
      <directionalLight
        position={[6, 12, 8]}
        intensity={2.4}
        color={'#cfe6ff'}
        castShadow={quality === 'high'}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />

      {/* warm fill from the side */}
      <directionalLight position={[-8, 4, -4]} intensity={0.8} color={'#ffb27a'} />

      {/* travelling sweep across the keycaps */}
      <spotLight
        ref={sweep}
        position={[0, 9, 4]}
        angle={0.5}
        penumbra={1}
        intensity={quality === 'high' ? 60 : 30}
        distance={40}
        color={'#ffffff'}
        target-position={[0, 0, 0]}
      />

      {/* accent point light tinted by the active switch / RGB */}
      <pointLight ref={accentLight} position={[0, 2.5, 3]} intensity={6} distance={18} color={'#00e5ff'} />
    </>
  );
}
