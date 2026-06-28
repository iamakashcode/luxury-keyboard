'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '@/lib/store';
import { damp } from '@/lib/utils';

const tmp = new THREE.Color();

// A big, cutaway-style mechanical switch used for the macro section.
export default function MacroSwitch({ position = [0, 0, 0] }) {
  const stem = useRef();
  const spring = useRef();
  const accentRef = useRef();
  const stemMatRef = useRef();
  const glowRef = useRef();

  // helical spring geometry
  const springGeo = useMemo(() => {
    const pts = [];
    const turns = 6;
    const seg = 140;
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2 * turns;
      const y = (i / seg) * 1.4 - 0.7;
      pts.push(new THREE.Vector3(Math.cos(a) * 0.34, y, Math.sin(a) * 0.34));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, 240, 0.05, 8, false);
  }, []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const S = useStore.getState();
    const accent = S.colorway ? S.colorway.accent : S.switchType.color;

    // slow-motion press cycle: down + dwell + up
    const cycle = (Math.sin(t * 0.9) * 0.5 + 0.5); // 0..1
    const press = Math.pow(cycle, 1.4); // ease the bottom-out
    const travel = press * 0.55;

    if (stem.current) stem.current.position.y = damp(stem.current.position.y, 0.55 - travel, 10, dt);
    if (spring.current) {
      const sc = 1 - press * 0.42;
      spring.current.scale.y = damp(spring.current.scale.y, sc, 10, dt);
      spring.current.position.y = damp(spring.current.position.y, -0.35 - (1 - sc) * 0.0, 10, dt);
    }
    if (accentRef.current) accentRef.current.color.lerp(tmp.set(accent), 0.15);
    if (stemMatRef.current) {
      stemMatRef.current.color.lerp(tmp.set(accent), 0.15);
      stemMatRef.current.emissive.lerp(tmp.set(accent), 0.15);
      stemMatRef.current.emissiveIntensity = 0.4 + press * 1.6;
    }
    if (glowRef.current) {
      glowRef.current.material.opacity = damp(glowRef.current.material.opacity, 0.25 + press * 0.55, 8, dt);
      glowRef.current.material.color.lerp(tmp.set(accent), 0.15);
    }
  });

  return (
    <group position={position} scale={2.4}>
      {/* bottom housing */}
      <RoundedBox args={[1.5, 0.7, 1.5]} radius={0.08} smoothness={4} position={[0, -0.55, 0]}>
        <meshStandardMaterial color={'#0c0e14'} roughness={0.5} metalness={0.2} />
      </RoundedBox>

      {/* metal leaf / contacts */}
      <mesh position={[0.45, -0.45, 0]}>
        <boxGeometry args={[0.08, 0.5, 0.5]} />
        <meshStandardMaterial ref={accentRef} color={'#c7ccd6'} metalness={1} roughness={0.25} />
      </mesh>

      {/* spring */}
      <mesh ref={spring} geometry={springGeo} position={[0, -0.35, 0]}>
        <meshStandardMaterial color={'#d8dde6'} metalness={1} roughness={0.3} />
      </mesh>

      {/* top housing (frame with opening) */}
      <group position={[0, 0.15, 0]}>
        {[
          [0.66, 0, 0, 0.18, 0.5, 1.5],
          [-0.66, 0, 0, 0.18, 0.5, 1.5],
          [0, 0, 0.66, 1.5, 0.5, 0.18],
          [0, 0, -0.66, 1.5, 0.5, 0.18],
        ].map((b, i) => (
          <mesh key={i} position={[b[0], b[1], b[2]]}>
            <boxGeometry args={[b[3], b[4], b[5]]} />
            <meshStandardMaterial color={'#12151c'} roughness={0.45} metalness={0.25} />
          </mesh>
        ))}
      </group>

      {/* stem (the coloured cross slider) */}
      <group ref={stem} position={[0, 0.55, 0]}>
        <mesh>
          <boxGeometry args={[0.7, 0.6, 0.7]} />
          <meshStandardMaterial
            ref={stemMatRef}
            color={'#ff3d6e'}
            emissive={'#ff3d6e'}
            emissiveIntensity={0.8}
            roughness={0.35}
            metalness={0.1}
            toneMapped={false}
          />
        </mesh>
        {/* cross mount on top */}
        <mesh position={[0, 0.34, 0]}>
          <boxGeometry args={[0.34, 0.12, 0.1]} />
          <meshStandardMaterial color={'#0c0e14'} roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.34, 0]}>
          <boxGeometry args={[0.1, 0.12, 0.34]} />
          <meshStandardMaterial color={'#0c0e14'} roughness={0.6} />
        </mesh>
      </group>

      {/* underglow */}
      <mesh ref={glowRef} position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.6, 48]} />
        <meshBasicMaterial color={'#ff3d6e'} transparent opacity={0.4} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}
