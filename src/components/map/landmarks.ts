import * as THREE from "three";
import type { ModelKind } from "@/data/types";

/**
 * Low-poly "diorama" landmark archetypes, built from primitives in metres.
 * Local axes: +x east, +y up, +z south. The model sits on y = 0 and is roughly `size` metres across.
 */
type Builder = (size: number, color: THREE.Color) => THREE.Group;

/** Matte, flat-shaded paper-model material. Shiny parts (gold, aluminium) pass metalness and get a standard material. */
const mat = (c: THREE.ColorRepresentation, opts: Partial<THREE.MeshStandardMaterialParameters> = {}): THREE.Material =>
  opts.metalness
    ? new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.4, ...opts })
    : new THREE.MeshLambertMaterial({ color: c, flatShading: true });

const shade = (c: THREE.Color, k: number) => c.clone().multiplyScalar(k);
const WHITE = new THREE.Color("#f6efe2");
const GOLD = new THREE.Color("#e8b923");

function box(w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0) {
  const g = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  g.position.set(x, y + h / 2, z);
  return g;
}
function cyl(r: number, h: number, m: THREE.Material, x = 0, y = 0, z = 0, seg = 10, rTop = r) {
  const g = new THREE.Mesh(new THREE.CylinderGeometry(rTop, r, h, seg), m);
  g.position.set(x, y + h / 2, z);
  return g;
}
function dome(r: number, m: THREE.Material, x = 0, y = 0, z = 0, seg = 12) {
  const g = new THREE.Mesh(new THREE.SphereGeometry(r, seg, 8, 0, Math.PI * 2, 0, Math.PI / 2), m);
  g.position.set(x, y, z);
  return g;
}
function cone(r: number, h: number, m: THREE.Material, x = 0, y = 0, z = 0, seg = 8) {
  const g = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), m);
  g.position.set(x, y + h / 2, z);
  return g;
}
/** Small domed kiosk on four legs, the signature Rajput/Mughal rooftop element. */
function chhatri(r: number, m: THREE.Material, domeM: THREE.Material, x: number, y: number, z: number) {
  const g = new THREE.Group();
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(box(r * 0.25, r * 1.2, r * 0.25, m, x + dx * r * 0.7, y, z + dz * r * 0.7));
  g.add(box(r * 2, r * 0.25, r * 2, m, x, y + r * 1.2, z));
  g.add(dome(r * 0.9, domeM, x, y + r * 1.45, z));
  return g;
}
function battlements(len: number, y: number, m: THREE.Material, along: "x" | "z", ox: number, oz: number, step: number) {
  const g = new THREE.Group();
  const n = Math.floor(len / step);
  for (let i = 0; i < n; i++) {
    const t = -len / 2 + step / 2 + i * step;
    g.add(box(step * 0.5, step * 0.5, step * 0.5, m, along === "x" ? ox + t : ox, y, along === "z" ? oz + t : oz));
  }
  return g;
}

const fort: Builder = (s, c) => {
  const g = new THREE.Group();
  const wall = mat(c), dark = mat(shade(c, 0.82)), roof = mat(shade(c, 1.1));
  const half = s / 2, h = s * 0.12, t = s * 0.05;
  // Curtain walls on a slightly irregular plan
  g.add(box(s, h, t, wall, 0, 0, -half), box(s, h, t, wall, 0, 0, half), box(t, h, s, wall, -half, 0, 0), box(t, h, s, wall, half, 0, 0));
  g.add(battlements(s, h, dark, "x", 0, -half, s / 14), battlements(s, h, dark, "x", 0, half, s / 14), battlements(s, h, dark, "z", -half, 0, s / 14), battlements(s, h, dark, "z", half, 0, s / 14));
  // Round bastions at corners and mid-walls
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]]) {
    const r = s * (x && z ? 0.08 : 0.06);
    g.add(cyl(r, h * 1.3, dark, x * half, 0, z * half, 12));
    g.add(dome(r * 0.7, roof, x * half, h * 1.3, z * half, 10));
  }
  // Inner palace block, terraces and chhatris
  g.add(box(s * 0.5, h * 1.6, s * 0.4, wall, s * 0.05, 0, -s * 0.05));
  g.add(box(s * 0.3, h * 0.8, s * 0.25, roof, s * 0.05, h * 1.6, -s * 0.05));
  g.add(chhatri(s * 0.035, wall, mat(WHITE), -s * 0.12, h * 1.6, -s * 0.18), chhatri(s * 0.035, wall, mat(WHITE), s * 0.22, h * 1.6, s * 0.08));
  // Gate tower
  g.add(box(s * 0.14, h * 1.6, t * 2, dark, 0, 0, half));
  g.add(chhatri(s * 0.04, wall, mat(WHITE), 0, h * 1.6, half));
  return g;
};

const palace: Builder = (s, c) => {
  const g = new THREE.Group();
  const wall = mat(c), trim = mat(shade(c, 0.8)), domeM = mat(WHITE);
  const h = s * 0.12;
  g.add(box(s, h, s * 0.35, wall));
  g.add(box(s * 0.9, h * 0.15, s * 0.36, trim, 0, h));
  g.add(box(s * 0.3, h * 0.7, s * 0.4, wall, -s * 0.25, h)); // wing pavilions
  g.add(box(s * 0.2, h * 0.7, s * 0.4, wall, s * 0.3, h));
  // Clock tower
  g.add(box(s * 0.08, h * 3.2, s * 0.08, wall, s * 0.05, 0, 0));
  g.add(cone(s * 0.065, h * 0.9, trim, s * 0.05, h * 3.2, 0, 4));
  // Domes and chhatris along the roof
  g.add(dome(s * 0.07, domeM, -s * 0.25, h * 1.7), dome(s * 0.05, domeM, s * 0.3, h * 1.7));
  for (const x of [-0.45, -0.1, 0.2, 0.45]) g.add(chhatri(s * 0.025, wall, domeM, x * s, h * 1.15, s * 0.15));
  return g;
};

const temple: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), d = mat(shade(c, 0.85));
  g.add(box(s, s * 0.08, s * 0.7, d)); // plinth
  g.add(box(s * 0.45, s * 0.25, s * 0.45, m, -s * 0.2, s * 0.08)); // mandapa
  g.add(dome(s * 0.2, m, -s * 0.2, s * 0.33));
  // Shikhara: stacked, tapering 8-sided tiers
  let y = s * 0.08;
  for (let i = 0; i < 5; i++) {
    const r = s * (0.24 - i * 0.035), hh = s * 0.14;
    g.add(cyl(r, hh, i % 2 ? d : m, s * 0.2, y, 0, 8, r * 0.85));
    y += hh;
  }
  g.add(cone(s * 0.06, s * 0.12, m, s * 0.2, y, 0, 8));
  g.add(box(s * 0.01, s * 0.12, s * 0.01, mat("#7a4a2a"), s * 0.2, y + s * 0.12));
  g.add(box(s * 0.08, s * 0.05, s * 0.005, mat("#ff7a1a"), s * 0.24, y + s * 0.19)); // flag
  return g;
};

const domeB: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), d = mat(shade(c, 0.9));
  g.add(box(s, s * 0.06, s, d));
  g.add(box(s * 0.55, s * 0.3, s * 0.55, m, 0, s * 0.06));
  g.add(cyl(s * 0.2, s * 0.08, m, 0, s * 0.36));
  g.add(dome(s * 0.22, m, 0, s * 0.44, 0, 16));
  g.add(cone(s * 0.02, s * 0.12, mat(GOLD), 0, s * 0.64));
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    g.add(cyl(s * 0.035, s * 0.6, m, x * s * 0.4, s * 0.06, z * s * 0.4, 8));
    g.add(dome(s * 0.045, m, x * s * 0.4, s * 0.66, z * s * 0.4, 8));
  }
  return g;
};

const geodesic: Builder = (s, c) => {
  const g = new THREE.Group();
  const metal = mat(c, { metalness: 0.7, roughness: 0.35 });
  g.add(cyl(s * 0.55, s * 0.06, mat("#d8d2c4"), 0, 0, 0, 16));
  const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(s * 0.45, 1), metal);
  ico.position.y = s * 0.06;
  ico.scale.y = 0.9;
  g.add(ico);
  g.add(cone(s * 0.03, s * 0.18, mat(GOLD), 0, s * 0.46));
  return g;
};

const gate: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), d = mat(shade(c, 0.85));
  const h = s * 0.9;
  g.add(box(s * 0.28, h, s * 0.5, m, -s * 0.36), box(s * 0.28, h, s * 0.5, m, s * 0.36));
  g.add(box(s, s * 0.25, s * 0.5, m, 0, h));
  const arch = new THREE.Mesh(new THREE.TorusGeometry(s * 0.22, s * 0.06, 6, 12, Math.PI), d);
  arch.position.set(0, h * 0.62, s * 0.26);
  g.add(arch);
  for (const x of [-0.42, 0, 0.42]) g.add(chhatri(s * 0.06, m, mat(WHITE), x * s, h + s * 0.25, 0));
  return g;
};

const museum: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), w = mat(WHITE);
  const h = s * 0.18;
  g.add(box(s, s * 0.04, s * 0.6, w));
  g.add(box(s * 0.85, h, s * 0.45, m, 0, s * 0.04, -s * 0.03));
  for (let i = 0; i < 7; i++) g.add(cyl(s * 0.018, h, w, -s * 0.36 + i * s * 0.12, s * 0.04, s * 0.22, 6));
  g.add(box(s * 0.9, s * 0.04, s * 0.5, w, 0, s * 0.04 + h));
  g.add(cyl(s * 0.12, s * 0.08, m, 0, s * 0.08 + h));
  g.add(dome(s * 0.13, w, 0, s * 0.16 + h, 0, 14));
  return g;
};

const station: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), roof = mat("#6f7f6a"), w = mat(WHITE);
  const h = s * 0.16;
  g.add(box(s, h, s * 0.25, m, 0, 0, -s * 0.1));
  g.add(box(s * 0.25, h, s * 0.5, m, -s * 0.38), box(s * 0.25, h, s * 0.5, m, s * 0.38));
  for (const x of [-0.38, 0.38]) g.add(cone(s * 0.12, s * 0.1, roof, x * s, h, 0, 4));
  g.add(box(s * 0.18, h * 1.6, s * 0.18, m, 0, 0, -s * 0.1));
  g.add(cyl(s * 0.08, s * 0.06, m, 0, h * 1.6, -s * 0.1, 8));
  g.add(dome(s * 0.09, roof, 0, h * 1.6 + s * 0.06, -s * 0.1, 10));
  g.add(cone(s * 0.015, s * 0.08, mat(GOLD), 0, h * 1.6 + s * 0.14, -s * 0.1));
  for (const x of [-0.48, -0.25, 0.25, 0.48]) g.add(cone(s * 0.02, s * 0.12, w, x * s, h, -s * 0.22, 6));
  return g;
};

const facade: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), d = mat(shade(c, 0.78)), w = mat("#fbe3dc");
  // Stepped pyramid of five storeys of jharokha windows
  for (let i = 0; i < 5; i++) {
    const width = s * (1 - i * 0.14), y = i * s * 0.12;
    g.add(box(width, s * 0.12, s * 0.12, m, 0, y));
    const n = Math.max(3, 11 - i * 2);
    for (let j = 0; j < n; j++) {
      const x = -width / 2 + width / n / 2 + j * (width / n);
      g.add(cyl(s * 0.02, s * 0.08, j % 2 ? w : d, x, y + s * 0.02, s * 0.07, 6));
    }
  }
  g.add(chhatri(s * 0.05, m, mat(WHITE), 0, s * 0.6, 0));
  return g;
};

const yantra: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), d = mat(shade(c, 0.85));
  // Samrat yantra: a giant right-angled gnomon with quadrant arcs
  const shape = new THREE.Shape();
  shape.moveTo(-s * 0.4, 0); shape.lineTo(s * 0.4, 0); shape.lineTo(s * 0.4, s * 0.55); shape.lineTo(-s * 0.4, 0);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: s * 0.08, bevelEnabled: false });
  const gn = new THREE.Mesh(geo, m);
  gn.position.z = -s * 0.04;
  g.add(gn);
  for (const z of [-0.25, 0.25]) {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(s * 0.22, s * 0.03, 4, 12, Math.PI), d);
    arc.position.set(s * 0.1, 0, z * s);
    g.add(arc);
  }
  g.add(cyl(s * 0.12, s * 0.06, d, -s * 0.3, 0, s * 0.3, 12));
  return g;
};

const statue: Builder = (s, c) => {
  const g = new THREE.Group();
  const gold = mat(c, { metalness: 0.6, roughness: 0.3 });
  g.add(cyl(s * 0.2, s * 0.15, mat("#d8d2c4"), 0, 0, 0, 8));
  g.add(cyl(s * 0.07, s * 0.9, gold, 0, s * 0.15, 0, 8, s * 0.05));
  g.add(new THREE.Mesh(new THREE.SphereGeometry(s * 0.07, 8, 6), gold));
  g.children[g.children.length - 1].position.y = s * 1.1;
  g.add(box(s * 0.01, s * 0.5, s * 0.01, gold, s * 0.1, s * 0.75)); // trishul
  g.add(cone(s * 0.03, s * 0.08, gold, s * 0.1, s * 1.25, 0, 3));
  return g;
};

const tank: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), water = mat("#4aa3c8", { metalness: 0.2, roughness: 0.2 });
  for (let i = 0; i < 4; i++) {
    const w = s * (1 - i * 0.12);
    g.add(box(w, s * 0.02, w * 0.6, m, 0, -i * s * 0.02 + s * 0.06));
  }
  g.add(box(s * 0.6, s * 0.01, s * 0.3, water, 0, s * 0.075));
  g.add(temple(s * 0.3, new THREE.Color("#f2ead8")).translateX(-s * 0.55));
  return g;
};

/** Tapering fluted victory tower with balcony rings between storeys (Qutub Minar). `size` is the height. */
const minar: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), band = mat(shade(c, 0.8)), top = mat(WHITE);
  g.add(box(s * 0.32, s * 0.03, s * 0.32, mat(shade(c, 0.9))));
  const storeys = [0.32, 0.2, 0.16, 0.12, 0.12];
  let y = s * 0.03, r = s * 0.075;
  storeys.forEach((h, i) => {
    const r2 = r * 0.82;
    g.add(cyl(r, s * h, i >= 3 ? top : m, 0, y, 0, 16, r2));
    y += s * h;
    g.add(cyl(r2 * 1.35, s * 0.012, band, 0, y, 0, 16));
    r = r2;
  });
  g.add(dome(r * 0.9, band, 0, y + s * 0.012, 0, 10));
  return g;
};

/** Nine-sided white lotus of folded petals on a stepped base with pools (Lotus Temple). */
const lotus: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), water = mat("#7fb3c4"), base = mat(shade(c, 0.85));
  g.add(cyl(s * 0.6, s * 0.03, water, 0, 0, 0, 18));
  g.add(cyl(s * 0.36, s * 0.06, base, 0, s * 0.03, 0, 18));
  for (const [ring, tilt, len] of [[0, 0.55, 0.42], [1, 0.25, 0.5]] as const) {
    for (let i = 0; i < 9; i++) {
      const petal = new THREE.Mesh(new THREE.SphereGeometry(s * 0.1, 8, 6, 0, Math.PI), m);
      petal.scale.set(1, len * 4.5, 0.35);
      const a = (i / 9) * Math.PI * 2 + ring * (Math.PI / 9);
      petal.position.set(Math.sin(a) * s * (0.2 - ring * 0.08), s * 0.09, Math.cos(a) * s * (0.2 - ring * 0.08));
      petal.rotation.set(0, a, 0);
      petal.rotateX(tilt);
      g.add(petal);
    }
  }
  return g;
};

/** Gilded two-storey shrine with a fluted dome on a causeway in a square pool (Golden Temple). */
const shrine: Builder = (s, c) => {
  const g = new THREE.Group();
  const gold = mat(GOLD, { metalness: 0.6, roughness: 0.3 }), white = mat(WHITE), water = mat("#5f93a6");
  g.add(box(s, s * 0.02, s, white));
  g.add(box(s * 0.8, s * 0.03, s * 0.8, water, 0, s * 0.02));
  g.add(box(s * 0.06, s * 0.04, s * 0.4, white, 0, s * 0.02, s * 0.2));
  g.add(box(s * 0.2, s * 0.06, s * 0.2, white, 0, s * 0.02));
  g.add(box(s * 0.16, s * 0.12, s * 0.16, c.getHex() === GOLD.getHex() ? gold : mat(c), 0, s * 0.08));
  g.add(box(s * 0.12, s * 0.06, s * 0.12, gold, 0, s * 0.2));
  g.add(dome(s * 0.07, gold, 0, s * 0.26, 0, 14));
  g.add(cone(s * 0.012, s * 0.06, gold, 0, s * 0.33));
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(chhatri(s * 0.02, gold, gold, x * s * 0.07, s * 0.2, z * s * 0.07));
  g.add(box(s, s * 0.08, s * 0.06, white, 0, s * 0.02, -s * 0.47));
  return g;
};

/** Mughal garden tomb: wide arcaded plinth, a tall block with arched recesses, one high double dome and corner chhatris, no minarets (Humayun's Tomb). */
const tomb: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), w = mat(WHITE), d = mat(shade(c, 0.78));
  g.add(box(s, s * 0.1, s, m));
  for (const side of [-1, 1]) for (let i = -3; i <= 3; i++) {
    g.add(box(s * 0.07, s * 0.06, s * 0.01, d, i * s * 0.13, s * 0.02, side * s * 0.5));
    g.add(box(s * 0.01, s * 0.06, s * 0.07, d, side * s * 0.5, s * 0.02, i * s * 0.13));
  }
  g.add(box(s * 0.56, s * 0.24, s * 0.56, m, 0, s * 0.1));
  for (const side of [-1, 1]) {
    g.add(box(s * 0.18, s * 0.17, s * 0.01, w, 0, s * 0.13, side * s * 0.28));
    g.add(box(s * 0.01, s * 0.17, s * 0.18, w, side * s * 0.28, s * 0.13, 0));
  }
  g.add(cyl(s * 0.16, s * 0.1, m, 0, s * 0.34, 0, 16));
  g.add(dome(s * 0.19, w, 0, s * 0.44, 0, 18));
  g.add(cone(s * 0.015, s * 0.08, mat(GOLD), 0, s * 0.62));
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(chhatri(s * 0.04, m, w, x * s * 0.22, s * 0.34, z * s * 0.22));
  return g;
};

/** Charminar: square arched block with an open gallery on top and four tall fluted corner minarets, each capped by a small dome. Size is the width. */
const charminar: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), d = mat(shade(c, 0.6)), lite = mat(shade(c, 1.12));
  const h = s * 0.55, w = s * 0.8;
  g.add(box(w, h, w, m));
  for (const side of [-1, 1]) {
    g.add(box(w * 0.42, h * 0.62, s * 0.02, d, 0, 0, side * w * 0.5));
    g.add(box(s * 0.02, h * 0.62, w * 0.42, d, side * w * 0.5, 0, 0));
  }
  g.add(box(w * 1.06, s * 0.03, w * 1.06, lite, 0, h));
  g.add(box(w * 0.9, s * 0.12, w * 0.9, m, 0, h + s * 0.03));
  for (const side of [-1, 1]) for (let i = -2; i <= 2; i++) {
    g.add(box(w * 0.08, s * 0.08, s * 0.01, d, i * w * 0.17, h + s * 0.04, side * w * 0.45));
    g.add(box(s * 0.01, s * 0.08, w * 0.08, d, side * w * 0.45, h + s * 0.04, i * w * 0.17));
  }
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const px = x * w * 0.5, pz = z * w * 0.5;
    g.add(cyl(s * 0.07, s * 1.05, m, px, 0, pz, 12, s * 0.055));
    for (const y of [0.55, 0.75, 0.92]) g.add(cyl(s * 0.085, s * 0.025, lite, px, s * y, pz, 12));
    g.add(dome(s * 0.06, lite, px, s * 1.05, pz, 10));
  }
  return g;
};

/** Many-storey tiered temple tower (Tera Manzil): stacked shrinking storeys with ledges and a small spire. Size is the height. */
const tiers: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), ledge = mat(WHITE);
  const n = 9;
  let y = 0;
  for (let i = 0; i < n; i++) {
    const w = s * (0.42 - i * 0.03), h = (s * 0.88) / n;
    g.add(box(w, h, w, m, 0, y));
    y += h;
    g.add(box(w * 1.12, s * 0.012, w * 1.12, ledge, 0, y));
  }
  g.add(cone(s * 0.07, s * 0.12, mat(GOLD), 0, y));
  return g;
};

/** Indo-Saracenic durbar palace (Mysore Palace): long three-storey front with an arcade, a tall central tower with a gilded dome, and domed corner towers. Size is the width. */
const durbar: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), d = mat(shade(c, 0.7)), lite = mat(shade(c, 1.1)), gold = mat(GOLD, { metalness: 0.5 }), pink = mat("#d98c8c");
  const h = s * 0.14, depth = s * 0.4;
  g.add(box(s, h, depth, m));
  g.add(box(s * 1.02, s * 0.012, depth * 1.02, lite, 0, h));
  g.add(box(s * 0.8, h * 0.6, depth * 0.85, m, 0, h));
  // Front arcade
  for (let i = -7; i <= 7; i++) g.add(box(s * 0.035, h * 0.6, s * 0.01, d, i * s * 0.062, 0, depth / 2));
  // Central tower and gilded dome
  g.add(box(s * 0.16, h * 3, s * 0.16, m, 0, 0, depth * 0.1));
  g.add(cyl(s * 0.075, s * 0.05, lite, 0, h * 3, depth * 0.1, 12));
  g.add(dome(s * 0.08, gold, 0, h * 3 + s * 0.05, depth * 0.1, 14));
  g.add(cone(s * 0.015, s * 0.06, gold, 0, h * 3 + s * 0.12, depth * 0.1, 6));
  // Corner and flank towers with pink domes
  for (const [x, z] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5], [-0.22, 0.5], [0.22, 0.5]]) {
    const px = x * s, pz = z * depth, tall = Math.abs(x) < 0.3 ? 2.2 : 1.9;
    g.add(box(s * 0.07, h * tall, s * 0.07, m, px, 0, pz));
    g.add(dome(s * 0.04, pink, px, h * tall, pz, 10));
  }
  for (const x of [-0.36, -0.1, 0.1, 0.36]) g.add(chhatri(s * 0.018, m, mat(WHITE), x * s, h * 1.6, depth * 0.3));
  return g;
};

/** Tall Himalayan palace (Leh Palace): a broad, many-storey block that steps in as it rises, with dark window bands and wooden balconies. Size is the height. */
const dzong: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), win = mat(shade(c, 0.45)), wood = mat("#6b3f24");
  const n = 6;
  let y = 0;
  for (let i = 0; i < n; i++) {
    const w = s * (0.75 - i * 0.05), d = s * (0.45 - i * 0.025), h = (s * 0.9) / n;
    g.add(box(w, h, d, m, 0, y));
    g.add(box(w * 0.8, h * 0.28, d * 1.01, win, 0, y + h * 0.4));
    if (i % 2) g.add(box(w * 0.3, h * 0.35, s * 0.03, wood, -w * 0.15, y + h * 0.35, d / 2));
    y += h;
  }
  g.add(box(s * 0.3, s * 0.06, s * 0.22, wood, 0, y));
  g.add(cyl(s * 0.02, s * 0.08, mat(GOLD, { metalness: 0.5 }), 0, y + s * 0.06, 0, 6));
  return g;
};

/** Mahabodhi-style temple: a tall straight-sided pyramidal tower on a plinth, four small corner towers, and a stupa finial. Size is the height. */
const bodhi: Builder = (s, c) => {
  const g = new THREE.Group();
  const m = mat(c), d = mat(shade(c, 0.78)), gold = mat(GOLD, { metalness: 0.5 });
  g.add(box(s * 0.55, s * 0.08, s * 0.55, d));
  let y = s * 0.08;
  const n = 8;
  for (let i = 0; i < n; i++) {
    const w = s * (0.3 - i * 0.025), h = (s * 0.72) / n;
    g.add(box(w, h, w, i % 2 ? d : m, 0, y));
    y += h;
  }
  g.add(dome(s * 0.05, gold, 0, y));
  g.add(cone(s * 0.02, s * 0.1, gold, 0, y + s * 0.04, 0, 6));
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    g.add(box(s * 0.08, s * 0.16, s * 0.08, m, x * s * 0.21, s * 0.08, z * s * 0.21));
    g.add(cone(s * 0.05, s * 0.08, d, x * s * 0.21, s * 0.24, z * s * 0.21, 4));
  }
  return g;
};

const BUILDERS: Record<ModelKind, Builder> = { fort, palace, temple, dome: domeB, geodesic, gate, museum, station, facade, yantra, statue, tank, minar, lotus, shrine, tomb, charminar, tiers, dzong, bodhi, durbar };

export function buildLandmark(kind: ModelKind, size: number, color = "#d9a066"): THREE.Group {
  const g = BUILDERS[kind](size, new THREE.Color(color));
  g.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (mesh.isMesh) { mesh.castShadow = true; mesh.receiveShadow = true; }
  });
  return g;
}
