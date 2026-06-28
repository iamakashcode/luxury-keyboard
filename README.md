# OBSIDIAN — Cinematic 3D Keyboard Experience

An Awwwards-style, fully 3D, scroll-driven product experience for a fictional
premium mechanical keyboard brand. Built around a single persistent WebGL
canvas: one procedurally-generated keyboard morphs, explodes, and reconfigures
itself across nine cinematic sections.

> No external GLB/HDR assets are required — the keyboard, switch, environment
> lighting, RGB, particles, and sound are all generated procedurally, so it runs
> anywhere with no asset pipeline.

## Tech

- **Next.js 14** (App Router, JavaScript only)
- **Three.js + React Three Fiber** — the 3D scene
- **@react-three/drei** — `RoundedBox`, `Environment` + `Lightformer`, helpers
- **@react-three/postprocessing** — Bloom, Depth of Field, Chromatic Aberration, Noise, Vignette, SMAA
- **GSAP + ScrollTrigger** — scroll director, pinning, reveals
- **Lenis** — smooth scrolling
- **Framer Motion** — UI transitions
- **Zustand** — global state (scroll director + live customizer)
- **GLSL** — custom RGB underglow + particle shaders
- **Web Audio API** — synthesized mechanical key sounds (no samples)
- **Tailwind CSS** — styling

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## How it works

### One canvas, nine acts
`components/canvas/Scene.js` holds a fixed full-screen `<Canvas>` behind the DOM.
Every section writes its own scroll progress into the Zustand store
(`hooks/useSectionScroll.js`). The store is the single source of truth:

- `components/canvas/CameraRig.js` sums section progress into one continuous
  parameter and flies a keyframed camera spline between per-section poses (plus
  mouse parallax, a CTA glide, and a collection orbit).
- `components/canvas/Keyboard.js` reads `progress.exploded` to peel itself into
  layers (keycaps → switches → plate → PCB → foam → frame → cable) and reads the
  live customizer/collection colours to update its materials in real time.
- `components/canvas/MacroSwitch.js` is a large cut-away switch with a spring
  that compresses in slow motion for the macro section.

### Sections
1. **Hero** — floating keyboard, mouse parallax, masked headline reveal
2. **Exploded View** — scroll deconstructs the board; synced parts list
3. **Switch** — macro switch, slow-motion spring compression
4. **Typing** — interactive DOM keyboard (real keys + clicks), reactive RGB, synth sound
5. **Materials** — glass cards with animated connector lines
6. **Collection** — pinned horizontal gallery; each variant recolours the live board
7. **Sound & Feel** — reactive waveform + vibration ripples driven by keystrokes
8. **Customizer** — keycap / frame / switch / RGB controls update the 3D board live
9. **Final CTA** — extreme close-up camera glide + call to action

### Performance / mobile
- Device probe in `SmoothScroll.js` sets `quality` (`high` | `low`).
- Low quality: lower DPR, fewer particles, trimmed post-processing, no parallax,
  no shadows.
- `AdaptiveDpr` / `AdaptiveEvents` throttle automatically under load.
- WebGL is `dynamic(..., { ssr: false })`; the rest is server-rendered.

## Project structure

```
app/                    layout, page, global styles
components/
  canvas/               R3F scene, keyboard, switch, particles, lighting, effects
  sections/             the 9 scroll sections + virtual keyboard + waveform
  ui/                   loader, cursor, navbar, rail, grain, reveals, magnetic
  providers/            Lenis smooth scroll + device probe
hooks/                  scroll-section wiring, reveal helper
lib/                    store (zustand), constants, geometry, sound, math utils
```

## Tuning

Camera framing per section lives in `POSES` in `components/canvas/CameraRig.js`.
Colours, collection variants, materials copy, and switch types live in
`lib/constants.js`.
