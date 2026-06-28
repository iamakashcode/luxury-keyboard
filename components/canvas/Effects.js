'use client';

import {
  EffectComposer,
  Bloom,
  DepthOfField,
  ChromaticAberration,
  Noise,
  Vignette,
  SMAA,
} from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { Vector2 } from 'three';
import { useMemo } from 'react';

export default function Effects({ quality = 'high' }) {
  const caOffset = useMemo(() => new Vector2(0.0006, 0.0009), []);

  if (quality === 'low') {
    return (
      <EffectComposer disableNormalPass multisampling={0}>
        <Bloom intensity={0.7} luminanceThreshold={0.55} luminanceSmoothing={0.3} mipmapBlur radius={0.6} />
        <Vignette eskil={false} offset={0.25} darkness={0.85} />
      </EffectComposer>
    );
  }

  return (
    <EffectComposer disableNormalPass multisampling={0}>
      <Bloom
        intensity={1.05}
        luminanceThreshold={0.45}
        luminanceSmoothing={0.32}
        mipmapBlur
        radius={0.78}
      />
      <DepthOfField focusDistance={0.012} focalLength={0.05} bokehScale={4.5} height={480} />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={caOffset}
        radialModulation
        modulationOffset={0.4}
      />
      <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.42} />
      <Vignette eskil={false} offset={0.22} darkness={0.92} />
      <SMAA />
    </EffectComposer>
  );
}
