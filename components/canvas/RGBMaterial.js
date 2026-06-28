'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { hexToRgb } from '@/lib/utils';
import { useStore } from '@/lib/store';

const MODE_INDEX = { aurora: 0, reactive: 1, ember: 2, matrix: 3, off: 4 };

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Flowing RGB underglow. Bloom turns this into per-key light bleed.
const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uMode;
  uniform float uIntensity;
  uniform float uReact;       // decaying 0..1 press flash
  uniform vec2  uReactPos;    // press location in uv
  uniform vec3  uColorA;
  uniform vec3  uColorB;
  uniform vec3  uColorC;

  // smooth band
  float band(float x, float c, float w) {
    return smoothstep(w, 0.0, abs(x - c));
  }

  void main() {
    vec2 uv = vUv;
    vec3 col = vec3(0.0);
    float t = uTime;

    if (uMode < 0.5) {
      // AURORA — three colours flowing diagonally
      float f = uv.x * 1.6 + uv.y * 0.8;
      float a = 0.5 + 0.5 * sin(f * 6.2831 - t * 0.6);
      float b = 0.5 + 0.5 * sin(f * 6.2831 - t * 0.6 + 2.094);
      float c = 0.5 + 0.5 * sin(f * 6.2831 - t * 0.6 + 4.188);
      col = uColorA * a + uColorB * b + uColorC * c;
      col *= 0.6;
    } else if (uMode < 1.5) {
      // REACTIVE — calm uniform wash that breathes
      float breathe = 0.45 + 0.25 * sin(t * 1.2);
      col = mix(uColorA, uColorB, uv.y) * breathe;
    } else if (uMode < 2.5) {
      // EMBER — warm vertical flames
      float flame = 0.5 + 0.5 * sin(uv.x * 22.0 + t * 2.0) * sin(uv.y * 8.0 - t * 1.4);
      col = mix(uColorA, uColorB, uv.y) * (0.4 + 0.6 * flame);
    } else if (uMode < 3.5) {
      // MATRIX — scrolling scan rows
      float rows = fract(uv.y * 10.0 - t * 0.9);
      float scan = smoothstep(0.0, 0.15, rows) * smoothstep(1.0, 0.6, rows);
      col = mix(uColorA, uColorB, uv.x) * (0.2 + scan);
    } else {
      // OFF
      col = vec3(0.0);
    }

    // reactive press ripple
    float d = distance(uv, uReactPos);
    float ripple = uReact * smoothstep(0.35, 0.0, d) * (0.6 + 0.4 * sin(d * 40.0 - t * 10.0));
    col += (uColorA + uColorB) * 0.5 * ripple * 1.6;

    col *= uIntensity;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function RGBMaterial({ pulseRef, reactPosRef }) {
  const ref = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMode: { value: 0 },
      uIntensity: { value: 1.4 },
      uReact: { value: 0 },
      uReactPos: { value: new THREE.Vector2(0.5, 0.5) },
      uColorA: { value: new THREE.Color() },
      uColorB: { value: new THREE.Color() },
      uColorC: { value: new THREE.Color() },
    }),
    []
  );

  useFrame((state, dt) => {
    const u = ref.current?.uniforms;
    if (!u) return;
    const { rgb, switchType, colorway } = useStore.getState();
    const accent = colorway ? colorway.accent : switchType.color;
    u.uTime.value = state.clock.elapsedTime;
    u.uMode.value = MODE_INDEX[rgb.id] ?? 0;

    const a = rgb.colors[0] || accent;
    const b = rgb.colors[1] || rgb.colors[0] || accent;
    const c = rgb.colors[2] || rgb.colors[1] || accent;
    u.uColorA.value.set(...hexToRgb(a));
    u.uColorB.value.set(...hexToRgb(b));
    u.uColorC.value.set(...hexToRgb(c));

    // press flash decays
    const pulse = pulseRef?.current ?? 0;
    u.uReact.value = THREE.MathUtils.damp(u.uReact.value, pulse, 6, dt);
    if (reactPosRef?.current) u.uReactPos.value.copy(reactPosRef.current);
  });

  return (
    <shaderMaterial
      ref={ref}
      args={[{ uniforms, vertexShader: vertex, fragmentShader: fragment }]}
      toneMapped={false}
    />
  );
}
