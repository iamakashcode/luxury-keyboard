'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '@/lib/store';
import { SECTIONS } from '@/lib/constants';
import { clamp, damp } from '@/lib/utils';

// World anchors
const SWITCH_POS = new THREE.Vector3(26, 1, -4);

// Per-section camera poses: { pos, look, fov }
const POSES = [
  { pos: [0, 3.0, 9.2], look: [0, 0.2, 0], fov: 34 }, // 0 hero
  { pos: [6.2, 5.2, 9.0], look: [0, 0.6, 0], fov: 40 }, // 1 exploded
  { pos: [26, 2.4, 5.4], look: [26, 1.0, -4], fov: 26 }, // 2 macro switch
  { pos: [0, 8.2, 7.6], look: [0, 0.0, 0], fov: 36 }, // 3 typing (top-ish backdrop)
  { pos: [-6.4, 3.4, 8.4], look: [0, 0.2, 0], fov: 33 }, // 4 materials
  { pos: [0, 2.2, 8.6], look: [0, 0.2, 0], fov: 32 }, // 5 collection
  { pos: [3.8, 1.1, 5.2], look: [0, 0.3, 0], fov: 30 }, // 6 sound
  { pos: [-3.6, 2.6, 8.0], look: [0.6, 0.2, 0], fov: 34 }, // 7 customizer
  { pos: [-2.2, 0.9, 4.0], look: [1.6, 0.0, -1], fov: 30 }, // 8 cta
];

const N = POSES.length;
const posVecs = POSES.map((p) => new THREE.Vector3(...p.pos));
const lookVecs = POSES.map((p) => new THREE.Vector3(...p.look));

const _pos = new THREE.Vector3();
const _look = new THREE.Vector3();
const _curLook = new THREE.Vector3(0, 0, 0);

function smooth(t) {
  return t * t * (3 - 2 * t);
}

export default function CameraRig() {
  const { camera } = useThree();
  const inited = useRef(false);

  useFrame((state, dtRaw) => {
    const dt = Math.min(dtRaw, 1 / 30);
    const S = useStore.getState();

    // continuous global camera parameter from summed section progress
    let u = 0;
    for (let i = 0; i < SECTIONS.length; i++) u += clamp(S.progress[SECTIONS[i].id] || 0);
    const param = clamp(u - 0.5, 0, N - 1);
    const i0 = Math.floor(param);
    const i1 = Math.min(i0 + 1, N - 1);
    const f = smooth(param - i0);

    _pos.lerpVectors(posVecs[i0], posVecs[i1], f);
    _look.lerpVectors(lookVecs[i0], lookVecs[i1], f);
    const fov = THREE.MathUtils.lerp(POSES[i0].fov, POSES[i1].fov, f);

    // ---- per-section dynamic flourishes --------------------------------
    // CTA glide: pan the camera across the keys
    const cta = S.progress.cta || 0;
    if (cta > 0) {
      _pos.x += (cta - 0.5) * 5.0;
      _look.x += (cta - 0.5) * 3.4;
    }
    // Collection: subtle orbit as you scroll the gallery
    const col = S.progress.collection || 0;
    if (S.active === 5 || (param > 4.4 && param < 5.6)) {
      const a = (col - 0.5) * 1.1;
      _pos.x += Math.sin(a) * 2.2;
      _pos.z += (Math.cos(a) - 1) * 1.2;
    }

    // ---- mouse parallax -------------------------------------------------
    const par = S.isMobile ? 0 : 1;
    _pos.x += S.pointer.x * 0.5 * par;
    _pos.y += -S.pointer.y * 0.35 * par;

    if (!inited.current) {
      camera.position.copy(_pos);
      _curLook.copy(_look);
      inited.current = true;
    }

    const lambda = 4.2;
    camera.position.x = damp(camera.position.x, _pos.x, lambda, dt);
    camera.position.y = damp(camera.position.y, _pos.y, lambda, dt);
    camera.position.z = damp(camera.position.z, _pos.z, lambda, dt);

    _curLook.x = damp(_curLook.x, _look.x, lambda, dt);
    _curLook.y = damp(_curLook.y, _look.y, lambda, dt);
    _curLook.z = damp(_curLook.z, _look.z, lambda, dt);
    camera.lookAt(_curLook);

    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = damp(camera.fov, fov, lambda, dt);
      camera.updateProjectionMatrix();
    }
  });

  return null;
}

export { SWITCH_POS };
