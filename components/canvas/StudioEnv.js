'use client';

import { Environment, Lightformer } from '@react-three/drei';

// Self-contained studio IBL built from Lightformers (no external HDR fetch).
// Gives the metallic frame crisp, controllable reflections.
export default function StudioEnv({ quality = 'high' }) {
  return (
    <Environment resolution={quality === 'high' ? 256 : 128} frames={1} background={false}>
      {/* dark gradient backdrop */}
      <color attach="background" args={['#05060a']} />
      <Lightformer
        form="rect"
        intensity={2.6}
        color="#cfe6ff"
        position={[0, 6, 4]}
        scale={[14, 6, 1]}
        rotation={[-Math.PI / 3, 0, 0]}
      />
      {/* long soft strip — sweep reflection across the case */}
      <Lightformer
        form="rect"
        intensity={3.4}
        color="#ffffff"
        position={[-6, 3, 2]}
        scale={[3, 12, 1]}
        rotation={[0, Math.PI / 2, 0]}
      />
      <Lightformer
        form="rect"
        intensity={2.0}
        color="#9fb8ff"
        position={[6, 2, -2]}
        scale={[3, 12, 1]}
        rotation={[0, -Math.PI / 2, 0]}
      />
      {/* warm rim from behind */}
      <Lightformer
        form="circle"
        intensity={2.2}
        color="#ff8a5c"
        position={[0, 4, -8]}
        scale={[8, 8, 1]}
      />
      {/* soft underglow */}
      <Lightformer
        form="rect"
        intensity={0.6}
        color="#3a4a8a"
        position={[0, -4, 0]}
        scale={[12, 12, 1]}
        rotation={[Math.PI / 2, 0, 0]}
      />
    </Environment>
  );
}
