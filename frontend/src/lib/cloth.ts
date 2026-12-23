/**
 * Thirty-six fabrics, one for each state and union territory.
 *
 * Every weave is a small SVG tile drawn from a textile tradition (patola,
 * leheriya, phulkari, kantha, gamosa...). The same tiles fill the map of
 * India, the edges of cards and the frames around photographs.
 */

type Palette = { g: string; a: string; b: string; c: string };
type Tile = { w: number; h: number; body: string };

const rect = (x: number, y: number, w: number, h: number, f: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const dot = (x: number, y: number, r: number, f: string) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const shape = (d: string, f: string) => `<path d="${d}" fill="${f}"/>`;
const line = (d: string, s: string, w: number, extra = "") =>
  `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" ${extra}/>`;

/** A stepped diamond, the way a loom draws one. */
const diamond = (cx: number, cy: number, n: number, u: number, f: string) => {
  let top = "";
  let bottom = "";
  for (let i = 0; i < n; i++) {
    const w = n - i;
    top += `M${cx - w * u} ${cy - (i + 1) * u}h${w * 2 * u}v${u}h${-w * 2 * u}z`;
    bottom += `M${cx - w * u} ${cy + i * u}h${w * 2 * u}v${u}h${-w * 2 * u}z`;
  }
  return shape(top + bottom, f);
};
const ring = (n: number, r: number, size: number, f: string) =>
  Array.from({ length: n }, (_, i) => {
    const t = (i * 2 * Math.PI) / n;
    return dot(+(16 + r * Math.cos(t)).toFixed(1), +(16 + r * Math.sin(t)).toFixed(1), size, f);
  }).join("");

export const WEAVES = {
  patola: ({ g, a, b, c }: Palette): Tile => ({
    w: 36, h: 36,
    body:
      rect(0, 0, 36, 36, g) + diamond(18, 18, 7, 2, a) + diamond(18, 18, 4, 2, b) + diamond(18, 18, 2, 2, c) +
      [[0, 0], [36, 0], [0, 36], [36, 36]].map(([x, y]) => diamond(x, y, 4, 2, b) + diamond(x, y, 2, 2, g)).join(""),
  }),
  bandhani: ({ g, a, b }: Palette): Tile => ({
    w: 32, h: 32,
    body:
      rect(0, 0, 32, 32, g) + ring(10, 10, 1.35, a) + ring(5, 5, 1.2, b) + dot(16, 16, 1.5, a) +
      [[0, 0], [32, 0], [0, 32], [32, 32]].map(([x, y]) => dot(x, y, 2.6, b) + dot(x, y, 1.1, g)).join(""),
  }),
  leheriya: ({ g, a, b }: Palette): Tile => ({
    w: 32, h: 24,
    body:
      rect(0, 0, 32, 24, g) +
      [-24, 0, 24].map((o) =>
        line(`M-8 ${o + 13}L0 ${o + 5}L8 ${o + 13}L16 ${o + 5}L24 ${o + 13}L32 ${o + 5}L40 ${o + 13}`, a, 4.6) +
        line(`M-8 ${o + 21.5}L0 ${o + 13.5}L8 ${o + 21.5}L16 ${o + 13.5}L24 ${o + 21.5}L32 ${o + 13.5}L40 ${o + 21.5}`, b, 1.9),
      ).join(""),
  }),
  phulkari: ({ g, a, b, c }: Palette): Tile => ({
    w: 32, h: 32,
    body:
      rect(0, 0, 32, 32, g) +
      Array.from({ length: 6 }, (_, i) => line(`M${15.5 - i * 2.5} ${2 + i * 2.5}L${28 - i * 2.5} ${14.5 + i * 2.5}`, i % 2 ? a : b, 1.8, `stroke-dasharray="3.4 .8"`)).join("") +
      [[0, 0], [32, 0], [0, 32], [32, 32]].map(([x, y]) => diamond(x, y, 3, 1.5, c)).join("") +
      [[16, 0], [0, 16], [32, 16], [16, 32]].map(([x, y]) => dot(x, y, 1.2, a)).join(""),
  }),
  temple: ({ g, a, b }: Palette): Tile => ({
    w: 18, h: 44,
    body:
      rect(0, 0, 18, 44, g) + shape("M0 20L9 4L18 20Z", a) + shape("M5.4 20L9 13.5L12.6 20Z", g) + rect(0, 20, 18, 3, a) +
      rect(0, 25, 18, 1.4, b) + rect(0, 28, 18, 1.4, b) + dot(9, 36, 1.7, b) + dot(0, 41, 1, a) + dot(18, 41, 1, a),
  }),
  kasavu: ({ g, a, b }: Palette): Tile => ({
    w: 40, h: 40,
    body:
      rect(0, 0, 40, 40, g) + rect(0, 0, 40, 7, a) + rect(0, 2.7, 40, 1.6, b) + rect(0, 9, 40, 1.4, a) + rect(0, 12, 40, 0.8, a) +
      line("M0 26H40", a, 0.9, `stroke-dasharray="2 2"`),
  }),
  kantha: ({ g, a, b }: Palette): Tile => ({
    w: 30, h: 30,
    body:
      rect(0, 0, 30, 30, g) +
      [3, 9, 21, 27].map((y, i) => line(`M${i % 2 ? -3 : 0} ${y}H30`, a, 1.3, `stroke-dasharray="3.6 2.4"`)).join("") +
      `<circle cx="15" cy="15" r="4.5" fill="${g}" stroke="${b}" stroke-width="1.5" stroke-dasharray="2.4 1.4"/>` + dot(15, 15, 1.4, b),
  }),
  gamosa: ({ g, a }: Palette): Tile => ({
    w: 30, h: 30,
    body:
      rect(0, 0, 30, 30, g) + diamond(15, 16, 4, 2, a) + diamond(15, 16, 1, 2, g) + rect(0, 0, 30, 2, a) + rect(0, 3.4, 30, 0.8, a) +
      rect(3, 15, 2, 2, a) + rect(25, 15, 2, 2, a),
  }),
  naga: ({ g, a, b, c }: Palette): Tile => ({
    w: 26, h: 44,
    body:
      rect(0, 0, 26, 44, g) + rect(0, 4, 26, 11, a) + rect(0, 18, 26, 1.6, b) + rect(0, 31, 26, 8, a) +
      [2, 10.6, 19.2].map((x) => rect(x, 8.6, 4.6, 1.8, b)).join("") + line("M0 28l6.5-5 6.5 5 6.5-5 6.5 5", c, 1.6),
  }),
  buta: ({ g, a, b }: Palette): Tile => {
    const leaf = "M0-9C6-8 8-1 5 4C2.5 8.6-5 8.4-6 3C-6.8-1.6-1-3-.4-5.6C-.1-7-1.6-7.6 0-9Z";
    const one = (x: number, y: number) => `<g transform="translate(${x} ${y})">${shape(leaf, a)}${dot(0, 2.4, 1.9, b)}</g>`;
    return { w: 32, h: 36, body: rect(0, 0, 32, 36, g) + one(8, 10) + one(24, 28) + dot(24, 9, 1, b) + dot(8, 28, 1, b) };
  },
  ajrakh: ({ g, a, b }: Palette): Tile => ({
    w: 36, h: 36,
    body:
      rect(0, 0, 36, 36, g) +
      Array.from({ length: 8 }, (_, i) => `<g transform="translate(18 18) rotate(${i * 45})">${shape("M0-3C3.4-6 2.6-10.5 0-13C-2.6-10.5-3.4-6 0-3Z", i % 2 ? b : a)}</g>`).join("") +
      dot(18, 18, 2.4, b) +
      [[0, 0], [36, 0], [0, 36], [36, 36]].map(([x, y]) => dot(x, y, 6, a) + dot(x, y, 3.6, g) + dot(x, y, 1.5, b)).join("") +
      [[18, 0], [18, 36], [0, 18], [36, 18]].map(([x, y]) => dot(x, y, 1.3, b)).join(""),
  }),
  madras: ({ g, a, b, c }: Palette): Tile => ({
    w: 40, h: 40,
    body:
      rect(0, 0, 40, 40, g) + `<g opacity=".8">${rect(4, 0, 10, 40, a)}${rect(0, 4, 40, 10, a)}</g>` +
      `<g opacity=".75">${rect(24, 0, 5, 40, b)}${rect(0, 24, 40, 5, b)}</g>` +
      rect(33, 0, 1.2, 40, c) + rect(0, 33, 40, 1.2, c) + rect(18, 0, 0.9, 40, c) + rect(0, 18, 40, 0.9, c),
  }),
  kullu: ({ g, a, b, c }: Palette): Tile => ({
    w: 32, h: 46,
    body:
      rect(0, 0, 32, 46, g) + rect(0, 0, 32, 2.4, a) + rect(0, 43.6, 32, 2.4, a) + diamond(16, 16, 5, 2, a) + diamond(16, 16, 3, 2, b) +
      diamond(16, 16, 1, 2, c) + diamond(0, 16, 2, 2, c) + diamond(32, 16, 2, 2, c) + rect(0, 30, 32, 1.6, b) + rect(0, 33, 32, 5, a) +
      [2, 10, 18, 26].map((x) => rect(x, 34.6, 4, 1.8, c)).join(""),
  }),
  ikat: ({ g, a, b }: Palette): Tile => {
    let one = "";
    let two = "";
    for (let i = 0; i < 14; i++) {
      const d = Math.abs(i - 6.5) * 1.7;
      const j = (((i * 7) % 5) * 5) / 10;
      one += `M${i * 2} ${+(3 + d + j).toFixed(1)}h1.6v12h-1.6z`;
      two += `M${i * 2} ${+(20 + d - j).toFixed(1)}h1.6v5.4h-1.6z`;
    }
    return { w: 28, h: 36, body: rect(0, 0, 28, 36, g) + shape(one, a) + shape(two, b) };
  },
  mithila: ({ g, a, b }: Palette): Tile => ({
    w: 28, h: 28,
    body:
      rect(0, 0, 28, 28, g) +
      [[14, 0], [28, 14], [0, 14], [14, 28]].map(([x, y]) =>
        dot(x, y, 13.6, g) + line(`M${x - 13} ${y}a13 13 0 0 1 26 0`, a, 1.5) + line(`M${x - 9} ${y}a9 9 0 0 1 18 0`, b, 1.5) +
        line(`M${x - 5} ${y}a5 5 0 0 1 10 0`, a, 1.5) + dot(x, y - 1, 1.4, b),
      ).join(""),
  }),
  tile: ({ g, a, b }: Palette): Tile => ({
    w: 32, h: 32,
    body:
      rect(0, 0, 32, 32, g) +
      [[0, 0, 0], [32, 0, 90], [32, 32, 180], [0, 32, 270]].map(([x, y, t]) =>
        `<g transform="translate(${x} ${y}) rotate(${t})">${line("M13 0A13 13 0 0 1 0 13", a, 2.4)}${line("M8 0A8 8 0 0 1 0 8", b, 1.6)}</g>`,
      ).join("") +
      `<g transform="translate(16 16) rotate(45)">${rect(-3.4, -3.4, 6.8, 6.8, a)}${rect(-1.4, -1.4, 2.8, 2.8, g)}</g>`,
  }),
  jaal: ({ g, a, b }: Palette): Tile => ({
    w: 30, h: 44,
    body:
      rect(0, 0, 30, 44, g) +
      line("M15 0C27 8 27 14 15 22C3 30 3 36 15 44M15 0C3 8 3 14 15 22C27 30 27 36 15 44", a, 1.5) +
      dot(15, 11, 3.4, b) + dot(15, 11, 1.3, g) + dot(0, 33, 3.4, b) + dot(30, 33, 3.4, b) + dot(0, 33, 1.3, g) + dot(30, 33, 1.3, g) + dot(15, 33, 1.2, a),
  }),
  reef: ({ g, a, b }: Palette): Tile => ({
    w: 28, h: 20,
    body:
      rect(0, 0, 28, 20, g) + line("M0 6q7-6 14 0t14 0", a, 2) + line("M0 11q7-6 14 0t14 0", b, 1.2) + line("M0 16q7-6 14 0t14 0", a, 2),
  }),
};

/** Named after the dyes and materials they imitate. */
export const DYE = {
  neel: "#23307E",
  rani: "#D6196B",
  haldi: "#F5B301",
  kesar: "#EE6C1A",
  manjistha: "#B5202B",
  mor: "#0F7C8F",
  jamun: "#5B2A78",
  chuna: "#FFFFFF",
  kajal: "#14163A",
  gulabi: "#F9C2D3",
  aasmani: "#A9D6E5",
  mehndi: "#7C9A1E",
} as const;

const { neel, rani, haldi, kesar, manjistha, mor, jamun, chuna, kajal, gulabi, aasmani, mehndi } = DYE;
type Weave = keyof typeof WEAVES;
type Cloth = readonly [Weave, string, string, string?, string?];

export const CLOTH = {
  "andhra-pradesh": ["ajrakh", chuna, manjistha, neel],
  "arunachal-pradesh": ["kullu", kajal, rani, haldi, chuna],
  assam: ["gamosa", chuna, manjistha],
  bihar: ["mithila", chuna, rani, neel],
  chhattisgarh: ["kantha", manjistha, haldi, chuna],
  goa: ["tile", chuna, neel, haldi],
  gujarat: ["patola", manjistha, haldi, chuna, neel],
  haryana: ["phulkari", neel, gulabi, rani, haldi],
  "himachal-pradesh": ["kullu", chuna, manjistha, neel, haldi],
  jharkhand: ["kullu", chuna, mehndi, manjistha, haldi],
  karnataka: ["temple", neel, rani, haldi],
  kerala: ["kasavu", chuna, haldi, manjistha],
  "madhya-pradesh": ["buta", haldi, manjistha, chuna],
  maharashtra: ["jaal", jamun, haldi, rani],
  manipur: ["naga", rani, kajal, chuna, haldi],
  meghalaya: ["madras", haldi, manjistha, kajal, chuna],
  mizoram: ["naga", chuna, manjistha, kajal, neel],
  nagaland: ["naga", kajal, manjistha, chuna, haldi],
  odisha: ["ikat", kesar, manjistha, chuna],
  punjab: ["phulkari", manjistha, haldi, kesar, chuna],
  rajasthan: ["leheriya", rani, haldi, chuna],
  sikkim: ["kullu", mor, haldi, chuna, manjistha],
  "tamil-nadu": ["temple", rani, haldi, chuna],
  telangana: ["patola", kajal, chuna, rani, haldi],
  tripura: ["gamosa", haldi, jamun],
  "uttar-pradesh": ["jaal", gulabi, manjistha, rani],
  uttarakhand: ["bandhani", haldi, manjistha, chuna],
  "west-bengal": ["kantha", chuna, manjistha, neel],
  "andaman-and-nicobar-islands": ["reef", mor, aasmani, haldi],
  chandigarh: ["madras", chuna, mor, haldi, kajal],
  "dadra-and-nagar-haveli-and-daman-and-diu": ["tile", gulabi, manjistha, neel],
  delhi: ["jaal", manjistha, chuna, haldi],
  "jammu-and-kashmir": ["buta", mor, gulabi, manjistha],
  ladakh: ["kullu", aasmani, neel, manjistha, chuna],
  lakshadweep: ["reef", aasmani, mor, chuna],
  puducherry: ["madras", haldi, rani, neel, chuna],
} as const satisfies Record<string, Cloth>;

/** Cloths for the parts of the site that belong to no single state. */
export const SECTION_CLOTH = {
  heritage: ["ajrakh", neel, chuna, haldi],
  traditions: ["bandhani", rani, chuna, haldi],
  festivals: ["leheriya", haldi, manjistha, chuna],
  risk: ["patola", manjistha, kajal, haldi, chuna],
  culture: ["mithila", mor, haldi, chuna],
  night: ["buta", kajal, haldi, rani],
} as const satisfies Record<string, Cloth>;

export type ClothName = keyof typeof CLOTH | keyof typeof SECTION_CLOTH;

export function isCloth(name: string): name is ClothName {
  return name in CLOTH || name in SECTION_CLOTH;
}

export function tileOf(name: ClothName): Tile & { ground: string; thread: string } {
  const [weave, g, a, b = a, c = b] = (name in CLOTH
    ? CLOTH[name as keyof typeof CLOTH]
    : SECTION_CLOTH[name as keyof typeof SECTION_CLOTH]) as Cloth;
  return { ...WEAVES[weave]({ g, a, b, c }), ground: g, thread: a };
}
