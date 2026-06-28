'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '@/lib/store';
import { makeKeycapGeometry, buildLayout, hashNoise } from '@/lib/geometry';
import { damp, clamp } from '@/lib/utils';
import RGBMaterial from './RGBMaterial';

const dummy = new THREE.Object3D();
const tmpColor = new THREE.Color();

export default function Keyboard({ quality = 'high' }) {
  const group = useRef();
  const capsRef = useRef();
  const switchHousingRef = useRef();
  const switchStemRef = useRef();
  const ledRef = useRef();
  const platePivot = useRef();
  const pcbPivot = useRef();
  const foamPivot = useRef();
  const casePivot = useRef();
  const cableRef = useRef();
  const frameMatRef = useRef();
  const capMatRef = useRef();
  const stemMatRef = useRef();

  // press flash plumbing for the RGB shader
  const pulseRef = useRef(0);
  const reactPosRef = useRef(new THREE.Vector2(0.5, 0.5));
  const lastPressN = useRef(0);

  const { keys, width, depth } = useMemo(() => buildLayout(), []);
  const capGeo = useMemo(() => makeKeycapGeometry(), []);
  const count = keys.length;

  // resting + explode parameters baked per key
  const keyData = useMemo(
    () =>
      keys.map((k, i) => ({
        ...k,
        n: hashNoise(i),
        n2: hashNoise(i + 99),
      })),
    [keys]
  );

  const padX = 0.6;
  const padZ = 0.6;
  const caseW = width + padX * 2;
  const caseD = depth + padZ * 2;

  useFrame((state, dtRaw) => {
    const dt = Math.min(dtRaw, 1 / 30);
    const t = state.clock.elapsedTime;
    const S = useStore.getState();
    const E = clamp(S.progress.exploded || 0); // 0..1 explode
    const active = S.active;
    const px = S.pointer.x;
    const py = S.pointer.y;
    const colors = S.liveColors();

    // ---- group idle motion + mouse tilt --------------------------------
    if (group.current) {
      // slow hero spin, fades once we start exploring
      const heroInfluence = clamp(1 - E * 1.4) * (active <= 1 ? 1 : 0.15);
      const spin = group.current.userData.spin ?? 0;
      group.current.userData.spin = spin + dt * 0.12 * heroInfluence;

      const targetRotY = group.current.userData.spin + px * 0.35 * heroInfluence;
      const targetRotX = -0.12 + (-py * 0.18) * heroInfluence + E * 0.15;
      group.current.rotation.y = damp(group.current.rotation.y, targetRotY, 4, dt);
      group.current.rotation.x = damp(group.current.rotation.x, targetRotX, 4, dt);

      const bob = Math.sin(t * 0.8) * 0.06 * (1 - E * 0.5);
      group.current.position.y = damp(group.current.position.y, bob, 4, dt);
    }

    // ---- layered explode -------------------------------------------------
    const ease = E * E * (3 - 2 * E); // smoothstep
    if (casePivot.current) casePivot.current.position.y = damp(casePivot.current.position.y, -1.3 * ease, 6, dt);
    if (foamPivot.current) foamPivot.current.position.y = damp(foamPivot.current.position.y, -0.55 * ease, 6, dt);
    if (pcbPivot.current) pcbPivot.current.position.y = damp(pcbPivot.current.position.y, 0.35 * ease, 6, dt);
    if (platePivot.current) platePivot.current.position.y = damp(platePivot.current.position.y, 0.95 * ease, 6, dt);
    if (cableRef.current) {
      cableRef.current.position.x = damp(cableRef.current.position.x, 2.4 * ease, 6, dt);
      cableRef.current.position.y = damp(cableRef.current.position.y, 1.1 * ease, 6, dt);
    }

    // ---- keycaps + switches instances -----------------------------------
    const capRest = 0.55;
    const swRest = 0.18;
    for (let i = 0; i < count; i++) {
      const k = keyData[i];
      // staggered lift so layers peel rather than jump
      const stag = 0.45 + k.n * 0.55;
      const local = clamp((E - (1 - stag) * 0.25) / stag);
      const lift = local * (2.4 + k.n2 * 1.0);
      const drift = local * (k.n - 0.5) * 1.2;
      const spinK = local * (k.n2 - 0.5) * 1.6;
      const floaty = Math.sin(t * 0.9 + i) * 0.04 * (1 - E);

      // keycap
      dummy.position.set(k.x + drift, capRest + lift + floaty, k.z + drift * 0.6);
      dummy.rotation.set(spinK * 0.6, spinK, spinK * 0.4);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      capsRef.current.setMatrixAt(i, dummy.matrix);

      // switch (lifts less, revealed under caps)
      const swLift = local * (1.35 + k.n * 0.5);
      dummy.position.set(k.x + drift * 0.4, swRest + swLift, k.z + drift * 0.25);
      dummy.rotation.set(spinK * 0.3, spinK * 0.5, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      switchHousingRef.current.setMatrixAt(i, dummy.matrix);
      // stem sits inside housing top
      dummy.position.y += 0.16;
      dummy.scale.set(0.32, 0.5, 0.32);
      dummy.updateMatrix();
      switchStemRef.current.setMatrixAt(i, dummy.matrix);
    }
    capsRef.current.instanceMatrix.needsUpdate = true;
    switchHousingRef.current.instanceMatrix.needsUpdate = true;
    switchStemRef.current.instanceMatrix.needsUpdate = true;

    // ---- live material colours (customizer / collection) ---------------
    if (frameMatRef.current) {
      frameMatRef.current.color.lerp(tmpColor.set(colors.frame), 0.12);
      frameMatRef.current.metalness = damp(frameMatRef.current.metalness, colors.metal, 5, dt);
      frameMatRef.current.roughness = damp(frameMatRef.current.roughness, colors.rough, 5, dt);
    }
    if (capMatRef.current) capMatRef.current.color.lerp(tmpColor.set(colors.cap), 0.12);
    if (stemMatRef.current) {
      stemMatRef.current.color.lerp(tmpColor.set(colors.accent), 0.15);
      stemMatRef.current.emissive.lerp(tmpColor.set(colors.accent), 0.15);
    }

    // ---- press flash decay + trigger from typing -----------------------
    pulseRef.current = damp(pulseRef.current, 0, 4, dt);
    if (S.lastPress.n !== lastPressN.current) {
      lastPressN.current = S.lastPress.n;
      pulseRef.current = 1;
      reactPosRef.current.set(0.3 + Math.random() * 0.4, 0.3 + Math.random() * 0.4);
    }
  });

  return (
    <group ref={group} rotation={[-0.12, 0, 0]} scale={0.42}>
      {/* ---- aluminum case ------------------------------------------------ */}
      <group ref={casePivot}>
        <RoundedBox
          args={[caseW, 0.9, caseD]}
          radius={0.16}
          smoothness={6}
          position={[0, -0.42, 0]}
        >
          <meshStandardMaterial
            ref={frameMatRef}
            color={'#0b0d12'}
            metalness={0.95}
            roughness={0.28}
            envMapIntensity={1.2}
          />
        </RoundedBox>
        {/* bottom weight / accent */}
        <RoundedBox args={[caseW - 0.3, 0.18, caseD - 0.3]} radius={0.06} smoothness={4} position={[0, -0.92, 0]}>
          <meshStandardMaterial color={'#05060a'} metalness={1} roughness={0.5} />
        </RoundedBox>
      </group>

      {/* ---- internal foam ------------------------------------------------ */}
      <group ref={foamPivot}>
        <mesh position={[0, -0.28, 0]}>
          <boxGeometry args={[caseW - 0.5, 0.12, caseD - 0.5]} />
          <meshStandardMaterial color={'#1a1410'} roughness={1} metalness={0} />
        </mesh>
      </group>

      {/* ---- PCB + RGB LED layer ------------------------------------------ */}
      <group ref={pcbPivot}>
        <mesh position={[0, -0.13, 0]}>
          <boxGeometry args={[caseW - 0.6, 0.06, caseD - 0.6]} />
          <meshStandardMaterial color={'#0a160f'} roughness={0.6} metalness={0.2} />
        </mesh>
        {/* emissive glow plane — bloom turns this into underglow */}
        <mesh ref={ledRef} position={[0, -0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[caseW - 0.7, caseD - 0.7]} />
          <RGBMaterial pulseRef={pulseRef} reactPosRef={reactPosRef} />
        </mesh>
      </group>

      {/* ---- switch plate ------------------------------------------------- */}
      <group ref={platePivot}>
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[caseW - 0.55, 0.05, caseD - 0.55]} />
          <meshStandardMaterial color={'#3a3f4b'} metalness={1} roughness={0.4} envMapIntensity={1} />
        </mesh>
        {/* stabilizers — a couple of representative bars */}
        <mesh position={[0, 0.07, depth / 2 - 0.55]}>
          <boxGeometry args={[3.2, 0.06, 0.18]} />
          <meshStandardMaterial color={'#0a0c12'} metalness={0.6} roughness={0.4} />
        </mesh>
      </group>

      {/* ---- switches (instanced) ----------------------------------------- */}
      <instancedMesh ref={switchHousingRef} args={[undefined, undefined, count]} castShadow>
        <boxGeometry args={[0.62, 0.34, 0.62]} />
        <meshStandardMaterial color={'#101218'} roughness={0.55} metalness={0.1} />
      </instancedMesh>
      <instancedMesh ref={switchStemRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[0.62, 0.34, 0.62]} />
        <meshStandardMaterial
          ref={stemMatRef}
          color={'#ff3d6e'}
          emissive={'#ff3d6e'}
          emissiveIntensity={0.6}
          roughness={0.4}
          toneMapped={false}
        />
      </instancedMesh>

      {/* ---- keycaps (instanced) ------------------------------------------ */}
      <instancedMesh ref={capsRef} args={[capGeo, undefined, count]} castShadow receiveShadow>
        <meshStandardMaterial
          ref={capMatRef}
          color={'#2a2e37'}
          roughness={0.62}
          metalness={0.04}
          envMapIntensity={0.6}
        />
      </instancedMesh>

      {/* ---- USB-C cable -------------------------------------------------- */}
      <group ref={cableRef}>
        <Cable depth={caseD} />
      </group>
    </group>
  );
}

// A braided-look USB-C cable as a swept tube
function Cable({ depth }) {
  const geo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.1, -depth / 2),
      new THREE.Vector3(0.4, 0.4, -depth / 2 - 1.2),
      new THREE.Vector3(1.6, 0.2, -depth / 2 - 1.6),
      new THREE.Vector3(2.6, 0.9, -depth / 2 - 0.6),
      new THREE.Vector3(3.0, 1.6, -depth / 2 - 1.8),
    ]);
    return new THREE.TubeGeometry(curve, 64, 0.07, 10, false);
  }, [depth]);

  return (
    <>
      <mesh geometry={geo}>
        <meshStandardMaterial color={'#1b1e26'} roughness={0.8} metalness={0.2} />
      </mesh>
      {/* USB-C connector */}
      <mesh position={[0, 0.1, -depth / 2 + 0.18]}>
        <boxGeometry args={[0.34, 0.16, 0.4]} />
        <meshStandardMaterial color={'#c7ccd6'} metalness={1} roughness={0.25} />
      </mesh>
    </>
  );
}
