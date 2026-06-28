import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Keycap geometry: a tapered, top-dished MX-style cap, built once and reused
// across all instances. Unit base ~ 1 x 1, height ~0.7.
// ---------------------------------------------------------------------------
export function makeKeycapGeometry(taper = 0.78, height = 0.62, dish = 0.06) {
  const geo = new THREE.BoxGeometry(1, height, 1, 4, 2, 4);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  const top = height / 2;

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    // taper the upper half inward toward the top
    if (v.y > -top * 0.2) {
      const t = (v.y + top) / height; // 0 bottom -> 1 top
      const s = THREE.MathUtils.lerp(1, taper, t);
      v.x *= s;
      v.z *= s;
    }
    // dish the very top inward (concave sculpt)
    if (v.y >= top - 1e-4) {
      const r = Math.sqrt(v.x * v.x + v.z * v.z);
      v.y -= dish * Math.max(0, 1 - r * 2.0);
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

// ---------------------------------------------------------------------------
// 75% layout generator → array of { x, z, w, row } in key-units, centred at 0.
// Returns { keys, cols, rows, width, depth }.
// ---------------------------------------------------------------------------
export function buildLayout() {
  // [count, width] pairs per visual row (top → bottom)
  const rows = [
    [[1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]], // function-ish row
    [[1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 2], [1, 1]],
    [[1, 1.5], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1.5], [1, 1]],
    [[1, 1.75], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 2.25], [1, 1]],
    [[1, 2.25], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1.75], [1, 1], [1, 1]],
    [[1, 1.25], [1, 1.25], [1, 1.25], [1, 6.25], [1, 1], [1, 1], [1, 1], [1, 1]],
  ];

  const gap = 0.07;
  const unit = 1;
  let maxWidth = 0;
  rows.forEach((r) => {
    let w = 0;
    r.forEach(([, kw]) => (w += kw * unit + gap));
    maxWidth = Math.max(maxWidth, w);
  });
  const depth = rows.length * (unit + gap);

  const keys = [];
  rows.forEach((r, ri) => {
    let cursor = 0;
    let rowW = 0;
    r.forEach(([, kw]) => (rowW += kw * unit + gap));
    const startX = -rowW / 2;
    r.forEach(([, kw]) => {
      const cx = startX + cursor + (kw * unit) / 2;
      const cz = -depth / 2 + ri * (unit + gap) + unit / 2;
      keys.push({ x: cx, z: cz, w: kw, row: ri });
      cursor += kw * unit + gap;
    });
  });

  return { keys, width: maxWidth, depth };
}

// pseudo-random but stable per index
export function hashNoise(i) {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}
