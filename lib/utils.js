// Small math helpers used across the 3D + animation system.

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const lerp = (a, b, t) => a + (b - a) * t;

// frame-rate independent damping (exponential smoothing)
export const damp = (current, target, lambda, dt) =>
  lerp(current, target, 1 - Math.exp(-lambda * dt));

export const map = (v, inMin, inMax, outMin, outMax, clamped = true) => {
  const t = (v - inMin) / (inMax - inMin);
  const r = outMin + (outMax - outMin) * t;
  return clamped ? clamp(r, Math.min(outMin, outMax), Math.max(outMin, outMax)) : r;
};

// normalized progress of value v across [start, end]
export const range = (v, start, end) => clamp((v - start) / (end - start));

export const easeInOut = (t) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export const easeOut = (t) => 1 - Math.pow(1 - t, 3);

export const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

// hex string -> [r,g,b] 0..1
export const hexToRgb = (hex) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, '$1$1') : h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
