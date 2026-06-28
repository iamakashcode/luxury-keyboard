'use client';

import { create } from 'zustand';
import {
  KEYCAP_COLORS,
  FRAME_COLORS,
  SWITCH_TYPES,
  RGB_MODES,
  SECTIONS,
} from './constants';

// Global experience store. Sections write scroll progress here; the WebGL
// scene reads it. The customizer mutates the live keyboard's materials.
export const useStore = create((set, get) => ({
  // ---- lifecycle ----------------------------------------------------------
  ready: false,
  loadProgress: 0,
  setLoadProgress: (p) => set({ loadProgress: p }),
  setReady: (v) => set({ ready: v }),

  // ---- device / quality ---------------------------------------------------
  quality: 'high', // 'high' | 'low'
  isMobile: false,
  setQuality: (q) => set({ quality: q }),
  setIsMobile: (v) => set({ isMobile: v }),

  // ---- scroll director ----------------------------------------------------
  active: 0, // active section index
  scroll: 0, // global 0..1 page progress
  // per-section scrub progress (0..1), keyed by section id
  progress: SECTIONS.reduce((acc, s) => ({ ...acc, [s.id]: 0 }), {}),
  setActive: (i) => set({ active: i }),
  setScroll: (v) => set({ scroll: v }),
  setSectionProgress: (id, p) =>
    set((s) => ({ progress: { ...s.progress, [id]: p } })),

  // ---- pointer ------------------------------------------------------------
  pointer: { x: 0, y: 0 }, // -1..1 normalized, for parallax
  setPointer: (x, y) => set({ pointer: { x, y } }),

  // ---- customizer ---------------------------------------------------------
  keycap: KEYCAP_COLORS[0],
  frame: FRAME_COLORS[0],
  switchType: SWITCH_TYPES[0],
  rgb: RGB_MODES[0],
  setKeycap: (id) =>
    set({ keycap: KEYCAP_COLORS.find((c) => c.id === id) || KEYCAP_COLORS[0] }),
  setFrame: (id) =>
    set({ frame: FRAME_COLORS.find((c) => c.id === id) || FRAME_COLORS[0] }),
  setSwitchType: (id) =>
    set({ switchType: SWITCH_TYPES.find((c) => c.id === id) || SWITCH_TYPES[0] }),
  setRgb: (id) =>
    set({ rgb: RGB_MODES.find((c) => c.id === id) || RGB_MODES[0] }),

  // collection colorway override (section 6). null = use customizer values.
  colorway: null,
  setColorway: (cw) => set({ colorway: cw }),

  // ---- typing interaction -------------------------------------------------
  // monotonically increasing pulse counter — the scene flashes RGB on press.
  lastPress: { code: null, t: 0, n: 0 },
  pressKey: (code) =>
    set((s) => ({ lastPress: { code, t: performance.now(), n: s.lastPress.n + 1 } })),

  // resolved live colors used by the 3D keyboard (customizer or colorway)
  liveColors: () => {
    const s = get();
    if (s.colorway) {
      return {
        frame: s.colorway.frame,
        cap: s.colorway.cap,
        accent: s.colorway.accent,
        metal: 0.95,
        rough: 0.3,
      };
    }
    return {
      frame: s.frame.hex,
      cap: s.keycap.cap,
      accent: s.switchType.color,
      metal: s.frame.metal,
      rough: s.frame.rough,
    };
  },
}));
