// Central design + content data for the OBSIDIAN experience.

export const BRAND = 'OBSIDIAN';

// Ordered section ids — drive the camera director + nav.
export const SECTIONS = [
  { id: 'hero', label: 'Overview' },
  { id: 'exploded', label: 'Anatomy' },
  { id: 'switch', label: 'Switch' },
  { id: 'typing', label: 'Feel' },
  { id: 'materials', label: 'Materials' },
  { id: 'collection', label: 'Collection' },
  { id: 'sound', label: 'Sound' },
  { id: 'customizer', label: 'Configure' },
  { id: 'cta', label: 'Order' },
];

// Customizer option sets ------------------------------------------------------
export const KEYCAP_COLORS = [
  { id: 'graphite', name: 'Graphite', hex: '#1c1f26', cap: '#2a2e37' },
  { id: 'ceramic', name: 'Ceramic White', hex: '#e7e9ee', cap: '#f4f6fb' },
  { id: 'nardo', name: 'Nardo Grey', hex: '#7d8189', cap: '#9aa0a9' },
  { id: 'olive', name: 'Field Olive', hex: '#3f4a32', cap: '#55623f' },
  { id: 'sakura', name: 'Sakura', hex: '#e9b8c4', cap: '#f4cdd6' },
];

export const FRAME_COLORS = [
  { id: 'obsidian', name: 'Obsidian Black', hex: '#0b0d12', metal: 0.95, rough: 0.28 },
  { id: 'silver', name: 'Brushed Silver', hex: '#c7ccd6', metal: 1.0, rough: 0.32 },
  { id: 'titanium', name: 'Titanium', hex: '#8b8f99', metal: 1.0, rough: 0.22 },
  { id: 'midnight', name: 'Midnight Blue', hex: '#16223f', metal: 0.9, rough: 0.3 },
  { id: 'bronze', name: 'Burnt Bronze', hex: '#5a4329', metal: 1.0, rough: 0.34 },
];

export const SWITCH_TYPES = [
  { id: 'linear', name: 'Linear', color: '#ff3d6e', desc: 'Smooth, uninterrupted travel. 45g actuation.' },
  { id: 'tactile', name: 'Tactile', color: '#7b5cff', desc: 'A defined bump at actuation. 55g.' },
  { id: 'clicky', name: 'Clicky', color: '#00e5ff', desc: 'Crisp audible click. 50g.' },
  { id: 'silent', name: 'Silent', color: '#3ad29f', desc: 'Dampened, near-silent bottom-out. 40g.' },
];

export const RGB_MODES = [
  { id: 'aurora', name: 'Aurora', colors: ['#00e5ff', '#7b5cff', '#ff3d6e'] },
  { id: 'reactive', name: 'Reactive', colors: ['#00e5ff', '#00e5ff'] },
  { id: 'ember', name: 'Ember', colors: ['#ff3d6e', '#ff8a3d'] },
  { id: 'matrix', name: 'Matrix', colors: ['#3ad29f', '#0bff7a'] },
  { id: 'off', name: 'Off', colors: ['#000000', '#000000'] },
];

// Section 5 — materials -------------------------------------------------------
export const MATERIALS = [
  { id: 'cnc', tag: '6063-T5', title: 'CNC Aluminum Body', text: 'Milled from a single billet, bead-blasted and anodized for a seamless monocoque shell.' },
  { id: 'pbt', tag: 'Dye-Sub', title: 'PBT Keycaps', text: '1.5mm doubleshot PBT with a fine matte texture that resists shine for a lifetime.' },
  { id: 'pcb', tag: 'Hot-Swap', title: 'Hot Swappable PCB', text: 'Gold-plated 5-pin sockets. Swap any MX switch in seconds — no soldering iron.' },
  { id: 'gasket', tag: 'Gasket', title: 'Gasket Mount', text: 'The plate floats on poron gaskets for a soft, consistent, cushioned typing bounce.' },
  { id: 'stab', tag: 'Tuned', title: 'Lubed Stabilizers', text: 'Screw-in stabilizers, clipped and tuned with dielectric grease. Zero rattle.' },
];

// Section 6 — collection ------------------------------------------------------
export const COLLECTION = [
  {
    id: 'black',
    name: 'Black Edition',
    sub: 'Anodized 6063 aluminum',
    price: '$329',
    frame: '#0b0d12',
    cap: '#23272f',
    accent: '#00e5ff',
  },
  {
    id: 'silver',
    name: 'Silver Edition',
    sub: 'Brushed & bead-blasted',
    price: '$349',
    frame: '#c7ccd6',
    cap: '#e9ebf0',
    accent: '#7b5cff',
  },
  {
    id: 'rgb',
    name: 'RGB Edition',
    sub: 'South-facing per-key LED',
    price: '$379',
    frame: '#101218',
    cap: '#2b2f38',
    accent: '#ff3d6e',
  },
  {
    id: 'titanium',
    name: 'Limited Titanium',
    sub: 'Grade-5 Ti — 250 made',
    price: '$899',
    frame: '#8b8f99',
    cap: '#b9bdc6',
    accent: '#3ad29f',
  },
];

export const SPECS = [
  ['Layout', '75% · 84 keys'],
  ['Weight', '1.9 kg'],
  ['Mount', 'Gasket'],
  ['Connection', 'USB-C · 8K Hz'],
  ['Battery', 'Wired'],
  ['Plate', 'FR4 / Aluminum'],
];

// Keyboard layout map (rows of key units) for the DOM typing keyboard ----------
export const KEY_ROWS = [
  ['esc', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'bsp'],
  ['tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
  ['caps', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'", 'enter'],
  ['shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/', 'shift2'],
  ['ctrl', 'alt', 'space', 'fn', 'menu'],
];

// width units per key (defaults to 1)
export const KEY_WIDTHS = {
  bsp: 2,
  tab: 1.5,
  '\\': 1.5,
  caps: 1.75,
  enter: 2.25,
  shift: 2.25,
  shift2: 2.75,
  ctrl: 1.25,
  alt: 1.25,
  fn: 1.25,
  menu: 1.25,
  space: 7,
};
