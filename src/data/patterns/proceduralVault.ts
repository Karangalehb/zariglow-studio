import {
  DifficultyLevel,
  PatternCategory,
  PatternDesignTemplate,
  VariationStyleId,
} from "@/types/embroidery";
import {
  bullionRose,
  daisyFlower,
  getPaletteSlots,
  satinLeaf,
  wrapPatternSvg,
  wovenRose,
} from "@/data/patterns/svgHelpers";

/**
 * 1,020 Truly Diverse, Non-Repetitive Offline Embroidery Patterns
 * Composed as a mathematical bijection of:
 *   17 Distinct Scenic, Architectural, Folk, Botanical & Heirloom Framing Compositions
 * × 12 Unmistakable Figurative, Botanical, Wildlife, Folk & Cozy Centerpiece Subjects
 * ×  5 Distinct Artistic Rendering Styles (including authentic Hand-Sketched Ink Line Art!)
 * = 1,020 unique compositions + 64 hand-illustrated hero patterns = 1,084 unique offline designs!
 */

interface Slots {
  c0: string;
  c1: string;
  c2: string;
  c3: string;
  c4: string;
}

interface StyleSpec {
  id: string;
  label: string;
  isSketch: boolean;
  source: string;
  sourceUrl: string;
  accentStitch: string;
  tip: string;
}

interface SubjectSpec {
  id: string;
  label: string;
  primaryStitch: string;
  secondaryStitch: string;
  difficulty: DifficultyLevel;
  paletteId: string;
  fabricId: string;
  category: PatternCategory;
  render: (
    cx: number,
    cy: number,
    scale: number,
    s: Slots,
    isSketch: boolean
  ) => string;
}

interface SceneSpec {
  id: string;
  label: string;
  category: PatternCategory;
  frameStitch: string;
  center: { x: number; y: number; scale: number };
  render: (
    s: Slots,
    isSketch: boolean,
    variation: VariationStyleId,
    styleId: string
  ) => string;
}

// 5 DRAMATICALLY DIFFERENT ARTISTIC RENDERING STYLES
const STYLES: StyleSpec[] = [
  {
    id: "sketched-ink",
    label: "Sketched Line Art",
    isSketch: true,
    source: "Sketched Art Studio",
    sourceUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    accentStitch: "backstitch",
    tip: "Use a single strand of crisp ivory or charcoal thread in fine backstitch for an airy hand-drawn sketchbook aesthetic.",
  },
  {
    id: "zari-couture",
    label: "Zari Goldwork",
    isSketch: false,
    source: "DMC Style",
    sourceUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    accentStitch: "shisha",
    tip: "Pair metallic zari gold thread with glossy silk fills and sparkling shisha mirrors for regal bridal shine.",
  },
  {
    id: "modern-hoop",
    label: "Modern Botanical",
    isSketch: false,
    source: "LoveCrafts Style",
    sourceUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    accentStitch: "lazy-daisy",
    tip: "Leave crisp negative space around the colorwork so the modern botanical palette pops cleanly on your garment.",
  },
  {
    id: "folk-tapestry",
    label: "Folk Tapestry",
    isSketch: false,
    source: "Practical Embroidery Style",
    sourceUrl: "https://practicalembroidery.eu/",
    accentStitch: "chain",
    tip: "Outline structural stems in heavy braided chain stitch for traditional European & Indian folk warmth.",
  },
  {
    id: "antique-filigree",
    label: "Heirloom Lace",
    isSketch: false,
    source: "Antique Pattern Library Style",
    sourceUrl: "https://www.antiquepatternlibrary.org/html/warm/embroid.htm",
    accentStitch: "blanket",
    tip: "Work even scalloped blanket stitches and fine seed stippling for delicate 19th-century heirloom lace.",
  },
];

// 12 UNMISTAKABLE CENTERPIECE / HERO SUBJECTS (each rendered differently in Sketch vs Color!)
const SUBJECTS: SubjectSpec[] = [
  {
    id: "butterfly",
    label: "Monarch Butterfly",
    primaryStitch: "satin",
    secondaryStitch: "backstitch",
    difficulty: "Intermediate",
    paletteId: "vibrant-festive-marigold",
    fabricId: "obsidian-cotton",
    category: "celestial",
    render: (cx, cy, sc, { c0, c1, c4 }, isSketch) => {
      const f1 = isSketch ? "none" : c4;
      const f2 = isSketch ? "none" : c1;
      const st = isSketch ? "#FFFDF8" : c0;
      const sw = isSketch ? "2" : "1.8";
      return `<g transform="translate(${cx} ${cy}) scale(${sc})">
        <path d="M -2 -4 C -24 -44, -64 -42, -62 -10 C -60 12, -26 18, -2 8 Z" fill="${f1}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round"/>
        <path d="M 2 -4 C 24 -44, 64 -42, 62 -10 C 60 12, 26 18, 2 8 Z" fill="${f1}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round"/>
        <path d="M -2 8 C -26 10, -48 26, -38 46 C -28 58, -8 44, -2 24 Z" fill="${f2}" stroke="${st}" stroke-width="${sw}"/>
        <path d="M 2 8 C 26 10, 48 26, 38 46 C 28 58, 8 44, 2 24 Z" fill="${f2}" stroke="${st}" stroke-width="${sw}"/>
        <ellipse cx="0" cy="10" rx="4.5" ry="22" fill="${isSketch ? "none" : "#181426"}" stroke="${st}" stroke-width="1.6"/>
        <path d="M -2 -14 Q -12 -32 -22 -34 M 2 -14 Q 12 -32 22 -34" fill="none" stroke="${st}" stroke-width="1.6" stroke-linecap="round"/>
        ${isSketch ? `<path d="M -4 -2 L -42 -20 M 4 -2 L 42 -20 M -4 14 L -30 34 M 4 14 L 30 34" stroke="${c0}" stroke-width="1.2" stroke-dasharray="3 2"/>` : `<circle cx="-36" cy="-16" r="5" fill="${c0}"/><circle cx="36" cy="-16" r="5" fill="${c0}"/>`}
      </g>`;
    },
  },
  {
    id: "songbird",
    label: "Woodland Songbird",
    primaryStitch: "long-short",
    secondaryStitch: "feather",
    difficulty: "Intermediate",
    paletteId: "earthy-terracotta",
    fabricId: "raw-ivory",
    category: "whimsical",
    render: (cx, cy, sc, { c0, c1, c3, c4 }, isSketch) => {
      const st = isSketch ? "#FFFDF8" : c0;
      return `<g transform="translate(${cx} ${cy}) scale(${sc})">
        <path d="M -34 12 C -26 -24, 12 -36, 38 -24 C 48 -18, 52 -6, 46 8 C 36 30, 8 38, -24 28 L -58 40 L -42 16 Z" fill="${isSketch ? "none" : c3}" stroke="${st}" stroke-width="2.1" stroke-linejoin="round"/>
        <path d="M -18 2 C -4 -16, 22 -12, 28 4 C 14 18, -8 18, -18 2 Z" fill="${isSketch ? "none" : c1}" stroke="${isSketch ? c0 : "#FFFDF8"}" stroke-width="1.6"/>
        <polygon points="48,-12 64,-6 46,2" fill="${isSketch ? "none" : c0}" stroke="${st}" stroke-width="1.5"/>
        <circle cx="34" cy="-12" r="2.8" fill="${isSketch ? c0 : "#181426"}" stroke="#FFFDF8" stroke-width="0.9"/>
        ${isSketch ? `<path d="M -12 4 L 16 2 M -10 10 L 12 8" stroke="${c0}" stroke-width="1.1" stroke-dasharray="3 2"/>` : `<path d="M -8 24 C 16 28, 36 16, 42 -2" fill="none" stroke="${c4}" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`}
      </g>`;
    },
  },
  {
    id: "imperial-lotus",
    label: "Imperial Lotus",
    primaryStitch: "long-short",
    secondaryStitch: "satin",
    difficulty: "Intermediate",
    paletteId: "royal-peacock-zari",
    fabricId: "royal-plum",
    category: "botanical",
    render: (cx, cy, sc, { c0, c1, c2, c4 }, isSketch) => {
      const st = isSketch ? "#FFFDF8" : c0;
      return `<g transform="translate(${cx} ${cy}) scale(${sc})">
        <path d="M 0 28 C -48 22, -56 -16, -24 -32 C -8 -14, -4 6, 0 28 Z" fill="${isSketch ? "none" : c1}" stroke="${st}" stroke-width="1.9"/>
        <path d="M 0 28 C 48 22, 56 -16, 24 -32 C 8 -14, 4 6, 0 28 Z" fill="${isSketch ? "none" : c1}" stroke="${st}" stroke-width="1.9"/>
        <path d="M 0 28 C -30 6, -34 -34, -10 -44 C -2 -22, 0 4, 0 28 Z" fill="${isSketch ? "none" : c4}" stroke="${st}" stroke-width="1.7"/>
        <path d="M 0 28 C 30 6, 34 -34, 10 -44 C 2 -22, 0 4, 0 28 Z" fill="${isSketch ? "none" : c4}" stroke="${st}" stroke-width="1.7"/>
        <path d="M 0 28 C -18 -4, -16 -42, 0 -52 C 16 -42, 18 -4, 0 28 Z" fill="${isSketch ? "none" : c0}" stroke="#FFFDF8" stroke-width="1.8"/>
        <ellipse cx="0" cy="34" rx="44" ry="8" fill="${isSketch ? "none" : c2}" stroke="${isSketch ? c0 : "#FFFDF8"}" stroke-width="1.4" stroke-dasharray="${isSketch ? "4 2.5" : "none"}"/>
      </g>`;
    },
  },
  {
    id: "crescent-star",
    label: "Celestial Crescent",
    primaryStitch: "satin",
    secondaryStitch: "french-knot",
    difficulty: "Beginner",
    paletteId: "monochrome-charcoal-gold",
    fabricId: "midnight-velvet",
    category: "celestial",
    render: (cx, cy, sc, { c0, c3 }, isSketch) => {
      const st = isSketch ? "#FFFDF8" : c0;
      return `<g transform="translate(${cx} ${cy}) scale(${sc})">
        <path d="M 14 -38 A 40 40 0 1 0 14 38 A 30 30 0 1 1 14 -38 Z" fill="${isSketch ? "none" : c0}" stroke="${st}" stroke-width="2.2"/>
        <path d="M 18 -20 L 23 -4 L 39 0 L 23 4 L 18 20 L 13 4 L -3 0 L 13 -4 Z" fill="${isSketch ? "none" : c3}" stroke="#FFFDF8" stroke-width="1.7"/>
        ${isSketch ? `<path d="M -22 -18 L -14 -10 M -26 0 L -16 4 M -22 18 L -14 14" stroke="${c0}" stroke-width="1.2"/>` : `<circle cx="-22" cy="-24" r="3.4" fill="#FFFDF8"/><circle cx="-28" cy="24" r="3" fill="${c3}"/>`}
      </g>`;
    },
  },
  {
    id: "vintage-teacup",
    label: "Porcelain Teacup",
    primaryStitch: "backstitch",
    secondaryStitch: "lazy-daisy",
    difficulty: "Beginner",
    paletteId: "pastel-mint-cream",
    fabricId: "royal-plum",
    category: "whimsical",
    render: (cx, cy, sc, { c0, c1, c2, c3 }, isSketch) => {
      const st = isSketch ? "#FFFDF8" : c0;
      return `<g transform="translate(${cx} ${cy}) scale(${sc})">
        <ellipse cx="0" cy="4" rx="38" ry="9" fill="none" stroke="${st}" stroke-width="2"/>
        <path d="M -38 4 C -36 38, -20 48, 0 48 C 20 48, 36 38, 38 4" fill="${isSketch ? "none" : c3}" fill-opacity="${isSketch ? "0" : "0.28"}" stroke="${st}" stroke-width="2.1"/>
        <path d="M 36 10 C 56 8, 56 34, 32 38" fill="none" stroke="${st}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M -46 50 Q 0 62 46 50" fill="none" stroke="${c0}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M -12 -4 Q -22 -24 -10 -42 M 6 -6 Q 18 -24 6 -46" fill="none" stroke="${c2}" stroke-width="1.8" stroke-dasharray="4 3" stroke-linecap="round"/>
        ${daisyFlower(0, -34, 12, isSketch ? c0 : c1, c0)}
      </g>`;
    },
  },
  {
    id: "rose-cluster",
    label: "Garden Rose Trio",
    primaryStitch: "woven-wheel",
    secondaryStitch: "bullion-rose",
    difficulty: "Beginner",
    paletteId: "pastel-mint-cream",
    fabricId: "emerald-silk",
    category: "botanical",
    render: (cx, cy, sc, { c0, c1, c2, c4 }, isSketch) => {
      if (isSketch) {
        return `<g transform="translate(${cx} ${cy}) scale(${sc})">
          <circle cx="0" cy="-10" r="24" fill="none" stroke="#FFFDF8" stroke-width="2"/>
          <path d="M -14 -14 C -8 -24, 10 -24, 14 -10 C 16 4, -8 10, -14 -2 C -16 -10, -4 -14, 4 -10" fill="none" stroke="${c0}" stroke-width="1.7" stroke-linecap="round"/>
          <circle cx="-26" cy="18" r="15" fill="none" stroke="#FFFDF8" stroke-width="1.8"/>
          <circle cx="26" cy="18" r="15" fill="none" stroke="#FFFDF8" stroke-width="1.8"/>
          <path d="M -42 4 L -56 -4 L -44 16 Z M 42 4 L 56 -4 L 44 16 Z" fill="none" stroke="${c2}" stroke-width="1.6"/>
        </g>`;
      }
      return `<g transform="translate(${cx} ${cy}) scale(${sc})">
        ${satinLeaf(-36, 4, -52, c2, 0.9)}
        ${satinLeaf(36, 4, 52, c2, 0.9)}
        ${satinLeaf(0, 38, 180, c2, 0.85)}
        ${wovenRose(0, -12, 22, c1)}
        ${bullionRose(-24, 16, 15, c4)}
        ${bullionRose(24, 16, 15, c0)}
      </g>`;
    },
  },
  {
    id: "peacock-plume",
    label: "Peacock Feather",
    primaryStitch: "feather",
    secondaryStitch: "shisha",
    difficulty: "Artisan",
    paletteId: "royal-peacock-zari",
    fabricId: "peacock-silk",
    category: "antique",
    render: (cx, cy, sc, { c0, c1, c2, c3 }, isSketch) => {
      const st = isSketch ? "#FFFDF8" : c0;
      const angles = [-65, -45, -25, -8, 8, 25, 45, 65];
      return `<g transform="translate(${cx} ${cy}) scale(${sc})">
        <path d="M 0 54 Q -6 22 0 -8" fill="none" stroke="${st}" stroke-width="2.4" stroke-linecap="round"/>
        ${angles
          .map((deg) => {
            const r = ((deg - 90) * Math.PI) / 180;
            return `<line x1="${(Math.cos(r) * 18).toFixed(1)}" y1="${(
              -10 +
              Math.sin(r) * 22
            ).toFixed(1)}" x2="${(Math.cos(r) * 52).toFixed(1)}" y2="${(
              -10 +
              Math.sin(r) * 46
            ).toFixed(1)}" stroke="${isSketch ? c0 : c2}" stroke-width="1.8" stroke-linecap="round"/>`;
          })
          .join("")}
        <ellipse cx="0" cy="-12" rx="26" ry="34" fill="${isSketch ? "none" : c3}" fill-opacity="${isSketch ? "0" : "0.7"}" stroke="${st}" stroke-width="1.8" stroke-dasharray="${isSketch ? "4 2.5" : "none"}"/>
        <ellipse cx="0" cy="-14" rx="15" ry="20" fill="${isSketch ? "none" : c1}" stroke="${st}" stroke-width="1.6"/>
        <circle cx="0" cy="-16" r="8" fill="${isSketch ? "none" : "url(#patMirror)"}" stroke="${st}" stroke-width="1.8"/>
      </g>`;
    },
  },
  {
    id: "kalocsa-tulip",
    label: "Kalocsa Folk Tulip",
    primaryStitch: "satin",
    secondaryStitch: "chain",
    difficulty: "Intermediate",
    paletteId: "solid-crimson-gold",
    fabricId: "raw-ivory",
    category: "folk",
    render: (cx, cy, sc, { c0, c1, c2, c4 }, isSketch) => {
      const st = isSketch ? "#FFFDF8" : c0;
      return `<g transform="translate(${cx} ${cy}) scale(${sc})">
        <path d="M 0 48 L 0 4" stroke="${isSketch ? "#FFFDF8" : c2}" stroke-width="2.8" stroke-dasharray="${isSketch ? "none" : "6 3"}" stroke-linecap="round"/>
        <path d="M 0 12 C -34 4, -40 -26, -22 -44 C -10 -28, -4 -18, 0 -12 C 4 -18, 10 -28, 22 -44 C 40 -26, 34 4, 0 12 Z" fill="${isSketch ? "none" : c1}" stroke="${st}" stroke-width="2"/>
        <path d="M 0 10 C -14 -14, -14 -38, 0 -52 C 14 -38, 14 -14, 0 10 Z" fill="${isSketch ? "none" : c4}" stroke="${st}" stroke-width="1.8"/>
        <path d="M -2 38 C -26 28, -32 8, -16 4 C -6 14, -2 26, -2 38 Z M 2 38 C 26 28, 32 8, 16 4 C 6 14, 2 26, 2 38 Z" fill="${isSketch ? "none" : c2}" stroke="${st}" stroke-width="1.5"/>
      </g>`;
    },
  },
  {
    id: "dragonfly",
    label: "Lace Dragonfly",
    primaryStitch: "backstitch",
    secondaryStitch: "chain",
    difficulty: "Intermediate",
    paletteId: "royal-peacock-zari",
    fabricId: "midnight-velvet",
    category: "whimsical",
    render: (cx, cy, sc, { c0, c2, c3 }, isSketch) => {
      const st = isSketch ? "#FFFDF8" : c0;
      return `<g transform="translate(${cx} ${cy}) scale(${sc})">
        <path d="M -4 -10 C -36 -36, -68 -30, -64 -10 C -60 4, -26 6, -4 -2 Z" fill="${isSketch ? "none" : "#FFFFFF"}" fill-opacity="${isSketch ? "0" : "0.14"}" stroke="${st}" stroke-width="1.9" stroke-dasharray="4 2"/>
        <path d="M 4 -10 C 36 -36, 68 -30, 64 -10 C 60 4, 26 6, 4 -2 Z" fill="${isSketch ? "none" : "#FFFFFF"}" fill-opacity="${isSketch ? "0" : "0.14"}" stroke="${st}" stroke-width="1.9" stroke-dasharray="4 2"/>
        <path d="M -4 2 C -32 4, -52 18, -44 30 C -34 38, -14 20, -4 10 Z" fill="${isSketch ? "none" : c3}" fill-opacity="${isSketch ? "0" : "0.24"}" stroke="${st}" stroke-width="1.7"/>
        <path d="M 4 2 C 32 4, 52 18, 44 30 C 34 38, 14 20, 4 10 Z" fill="${isSketch ? "none" : c3}" fill-opacity="${isSketch ? "0" : "0.24"}" stroke="${st}" stroke-width="1.7"/>
        <ellipse cx="0" cy="-8" rx="6" ry="12" fill="${isSketch ? "none" : c2}" stroke="${st}" stroke-width="1.8"/>
        <line x1="0" y1="6" x2="0" y2="48" stroke="${isSketch ? "#FFFDF8" : c3}" stroke-width="4" stroke-dasharray="6 3" stroke-linecap="round"/>
      </g>`;
    },
  },
  {
    id: "toadstool",
    label: "Woodland Toadstool",
    primaryStitch: "satin",
    secondaryStitch: "french-knot",
    difficulty: "Beginner",
    paletteId: "solid-crimson-gold",
    fabricId: "obsidian-cotton",
    category: "whimsical",
    render: (cx, cy, sc, { c0, c1, c2 }, isSketch) => {
      const st = isSketch ? "#FFFDF8" : c0;
      return `<g transform="translate(${cx} ${cy}) scale(${sc})">
        <path d="M -12 2 L 12 2 L 16 44 L -16 44 Z" fill="${isSketch ? "none" : "#F5EFE6"}" stroke="${st}" stroke-width="2"/>
        <path d="M -46 4 C -42 -42, 42 -42, 46 4 Q 0 14 -46 4 Z" fill="${isSketch ? "none" : c1}" stroke="${st}" stroke-width="2.2"/>
        <circle cx="-18" cy="-16" r="5" fill="${isSketch ? "none" : "#FFFDF8"}" stroke="${st}" stroke-width="1.4"/>
        <circle cx="8" cy="-22" r="6" fill="${isSketch ? "none" : "#FFFDF8"}" stroke="${st}" stroke-width="1.4"/>
        <circle cx="24" cy="-8" r="4.5" fill="${isSketch ? "none" : "#FFFDF8"}" stroke="${st}" stroke-width="1.4"/>
        <path d="M -32 46 Q 0 38 32 46" fill="none" stroke="${c2}" stroke-width="2.6" stroke-dasharray="4 3" stroke-linecap="round"/>
      </g>`;
    },
  },
  {
    id: "royal-paisley",
    label: "Heritage Paisley",
    primaryStitch: "chain",
    secondaryStitch: "shisha",
    difficulty: "Artisan",
    paletteId: "vibrant-festive-marigold",
    fabricId: "royal-plum",
    category: "folk",
    render: (cx, cy, sc, { c0, c1, c3, c4 }, isSketch) => {
      const st = isSketch ? "#FFFDF8" : c0;
      return `<g transform="translate(${cx} ${cy}) scale(${sc})">
        <path d="M 8 -46 C -26 -38, -42 -4, -30 26 C -20 48, 16 50, 30 30 C 44 10, 30 -18, 8 -22 C -4 -24, -8 -36, 8 -46 Z" fill="${isSketch ? "none" : c4}" fill-opacity="${isSketch ? "0" : "0.82"}" stroke="${st}" stroke-width="2.4" stroke-dasharray="${isSketch ? "none" : "6 2.5"}"/>
        <path d="M 2 -28 C -16 -20, -24 2, -16 20 C -10 34, 12 34, 18 20 C 26 6, 16 -12, 2 -14" fill="none" stroke="${isSketch ? c0 : "#FFFDF8"}" stroke-width="1.7" stroke-dasharray="4 2.5"/>
        <circle cx="0" cy="14" r="11" fill="${isSketch ? "none" : "url(#patMirror)"}" stroke="${isSketch ? "#FFFDF8" : c1}" stroke-width="2.2"/>
      </g>`;
    },
  },
  {
    id: "nordic-star",
    label: "Nordic Eight-Star",
    primaryStitch: "cross-stitch",
    secondaryStitch: "satin",
    difficulty: "Beginner",
    paletteId: "classic-indigo-cream",
    fabricId: "raw-ivory",
    category: "folk",
    render: (cx, cy, sc, { c0, c1, c3 }, isSketch) => {
      const st = isSketch ? "#FFFDF8" : c0;
      return `<g transform="translate(${cx} ${cy}) scale(${sc})">
        ${[0, 45, 90, 135, 180, 225, 270, 315]
          .map((deg, idx) => {
            const len = idx % 2 === 0 ? 48 : 34;
            return `<g transform="rotate(${deg})"><polygon points="0,-8 8,${(-len * 0.52).toFixed(1)} 0,${-len} -8,${(-len * 0.52).toFixed(1)}" fill="${isSketch ? "none" : idx % 2 === 0 ? c1 : c0}" stroke="${st}" stroke-width="1.7"/></g>`;
          })
          .join("")}
        <circle cx="0" cy="0" r="8" fill="${isSketch ? "none" : c3}" stroke="${st}" stroke-width="1.8"/>
      </g>`;
    },
  },
];

// 17 DRAMATICALLY DIFFERENT SCENIC, ARCHITECTURAL, BOTANICAL & COUTURE FRAMES
const SCENES: SceneSpec[] = [
  {
    id: "alpine-horizon",
    label: "Alpine Horizon Hoop",
    category: "sketched",
    frameStitch: "backstitch",
    center: { x: 180, y: 112, scale: 0.72 },
    render: ({ c0, c2, c3 }, isSketch, variation) => `
      <g data-stitch="backstitch">
        <circle cx="180" cy="140" r="102" fill="none" stroke="${isSketch ? "#FFFDF8" : c0}" stroke-width="2" stroke-dasharray="6 3"/>
        <polyline points="82,174 134,126 176,168 222,124 278,174" fill="none" stroke="${isSketch ? "#FFFDF8" : c3}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M 102 198 Q 180 184 258 198" fill="none" stroke="${c2}" stroke-width="2" stroke-dasharray="6 3"/>
        ${variation !== "delicate" ? `<path d="M 134 126 L 146 168 M 222 124 L 236 168" stroke="${c0}" stroke-opacity="0.65" stroke-width="1.4"/>` : ""}
      </g>
    `,
  },
  {
    id: "parisian-archway",
    label: "Botanical Archway",
    category: "antique",
    frameStitch: "backstitch",
    center: { x: 180, y: 146, scale: 0.82 },
    render: ({ c0, c2 }, isSketch, variation) => `
      <g data-stitch="backstitch">
        <path d="M 106 244 L 106 118 A 74 74 0 0 1 254 118 L 254 244 Z" fill="none" stroke="${isSketch ? "#FFFDF8" : c0}" stroke-width="2.4"/>
        <path d="M 118 236 L 118 118 A 62 62 0 0 1 242 118 L 242 236" fill="none" stroke="${c0}" stroke-opacity="0.7" stroke-width="1.4" stroke-dasharray="4 3"/>
        ${variation !== "delicate" ? `<path d="M 96 244 L 264 244" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/>` : ""}
      </g>
    `,
  },
  {
    id: "ceramic-amphora",
    label: "Atelier Ceramic Vase",
    category: "botanical",
    frameStitch: "stem",
    center: { x: 180, y: 102, scale: 0.85 },
    render: ({ c0, c1, c2 }, isSketch, variation) => `
      <g data-stitch="stem">
        <path d="M 154 152 L 206 152 L 198 168 C 222 184, 220 226, 200 244 L 160 244 C 140 226, 138 184, 162 168 Z" fill="${isSketch ? "none" : c1}" fill-opacity="${isSketch ? "0" : "0.22"}" stroke="${isSketch ? "#FFFDF8" : c0}" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M 164 152 Q 146 118 124 88 M 196 152 Q 214 118 236 88" fill="none" stroke="${c2}" stroke-width="2" stroke-linecap="round"/>
        ${variation !== "delicate" ? `<path d="M 148 202 Q 180 212 212 202" fill="none" stroke="${c0}" stroke-width="1.8" stroke-dasharray="4 3"/>` : ""}
      </g>
    `,
  },
  {
    id: "sashiko-waves",
    label: "Sashiko Seigaiha Waves",
    category: "folk",
    frameStitch: "kantha",
    center: { x: 180, y: 122, scale: 0.82 },
    render: ({ c0, c3 }, isSketch, variation) => `
      <g data-stitch="kantha">
        ${[196, 218, 240]
          .map(
            (y, i) =>
              `<path d="M 64 ${y} Q 94 ${y - 22} 124 ${y} Q 154 ${y - 22} 184 ${y} Q 214 ${y - 22} 244 ${y} Q 274 ${y - 22} 300 ${y}" fill="none" stroke="${isSketch ? "#FFFDF8" : i % 2 === 0 ? c3 : c0}" stroke-width="2" stroke-dasharray="6 3.5" stroke-linecap="round"/>`
          )
          .join("")}
        ${variation !== "delicate" ? `<circle cx="180" cy="140" r="106" fill="none" stroke="${c0}" stroke-width="1.5" stroke-dasharray="7 5"/>` : ""}
      </g>
    `,
  },
  {
    id: "art-deco-fan",
    label: "Art Deco Sunburst",
    category: "antique",
    frameStitch: "backstitch",
    center: { x: 180, y: 152, scale: 0.78 },
    render: ({ c0, c1 }, isSketch, variation) => `
      <g data-stitch="backstitch">
        <path d="M 62 218 A 118 118 0 0 1 298 218" fill="none" stroke="${isSketch ? "#FFFDF8" : c0}" stroke-width="2.4"/>
        <path d="M 88 218 A 92 92 0 0 1 272 218" fill="none" stroke="${c0}" stroke-width="1.6" stroke-dasharray="5 3"/>
        <line x1="62" y1="218" x2="298" y2="218" stroke="${isSketch ? "#FFFDF8" : c0}" stroke-width="2.2"/>
        ${variation !== "delicate" ? `<line x1="94" y1="232" x2="266" y2="232" stroke="${c1}" stroke-width="2"/>` : ""}
      </g>
    `,
  },
  {
    id: "collar-yoke",
    label: "Neckline Yoke Arch",
    category: "antique",
    frameStitch: "blanket",
    center: { x: 180, y: 162, scale: 0.78 },
    render: ({ c0, c1 }, isSketch, variation) => `
      <g data-stitch="blanket">
        <path d="M 48 66 Q 112 204 180 212 Q 248 204 312 66" fill="none" stroke="${isSketch ? "#FFFDF8" : c0}" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M 56 72 Q 116 192 180 198 Q 244 192 304 72" fill="none" stroke="${c0}" stroke-width="7" stroke-dasharray="2 7" opacity="0.78"/>
        ${variation !== "delicate" ? `<path d="M 74 66 Q 126 174 180 180 Q 234 174 286 66" fill="none" stroke="${c1}" stroke-width="1.6" stroke-dasharray="4 3"/>` : ""}
      </g>
    `,
  },
  {
    id: "hem-runner",
    label: "Skirt & Saree Runner",
    category: "folk",
    frameStitch: "chain",
    center: { x: 180, y: 140, scale: 0.76 },
    render: ({ c0, c2 }, isSketch, variation) => `
      <g data-stitch="chain">
        <line x1="30" y1="74" x2="330" y2="74" stroke="${isSketch ? "#FFFDF8" : c0}" stroke-width="3.6" stroke-dasharray="7 3.5" stroke-linecap="round"/>
        <line x1="30" y1="206" x2="330" y2="206" stroke="${isSketch ? "#FFFDF8" : c0}" stroke-width="3.6" stroke-dasharray="7 3.5" stroke-linecap="round"/>
        <path d="M 32 140 Q 68 106 104 140 M 256 140 Q 292 174 328 140" fill="none" stroke="${c2}" stroke-width="2.4" stroke-dasharray="5 3"/>
        ${variation !== "delicate" ? `<line x1="30" y1="220" x2="330" y2="220" stroke="${c2}" stroke-width="1.6" stroke-dasharray="4 4"/>` : ""}
      </g>
    `,
  },
  {
    id: "corner-spray",
    label: "Atelier Corner Spray",
    category: "botanical",
    frameStitch: "stem",
    center: { x: 146, y: 124, scale: 0.85 },
    render: ({ c0, c2 }, isSketch, variation) => `
      <g data-stitch="stem">
        <path d="M 62 242 C 60 152, 72 78, 120 62 C 174 44, 242 54, 302 64" fill="none" stroke="${isSketch ? "#FFFDF8" : c2}" stroke-width="3" stroke-linecap="round"/>
        ${variation !== "delicate" ? `<path d="M 86 226 C 88 156, 98 102, 142 86 C 186 72, 242 80, 282 88" fill="none" stroke="${c0}" stroke-width="1.6" stroke-dasharray="5 3"/>` : ""}
      </g>
    `,
  },
  {
    id: "tree-canopy",
    label: "Tree of Life Canopy",
    category: "folk",
    frameStitch: "chain",
    center: { x: 180, y: 102, scale: 0.82 },
    render: ({ c0, c2 }, isSketch, variation) => `
      <g data-stitch="chain">
        <path d="M 180 246 L 180 156 M 180 202 C 138 192, 108 168, 96 138 M 180 202 C 222 192, 252 168, 264 138" fill="none" stroke="${isSketch ? "#FFFDF8" : c0}" stroke-width="3.6" stroke-dasharray="${isSketch ? "none" : "6 3"}" stroke-linecap="round"/>
        <path d="M 122 246 Q 180 226 238 246" fill="none" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/>
        ${variation !== "delicate" ? `${satinLeaf(102, 144, -44, c2, 0.85)}${satinLeaf(258, 144, 44, c2, 0.85)}` : ""}
      </g>
    `,
  },
  {
    id: "heart-frame",
    label: "Heart Tapestry Frame",
    category: "whimsical",
    frameStitch: "stem",
    center: { x: 180, y: 142, scale: 0.78 },
    render: ({ c0, c1 }, isSketch, variation) => `
      <g data-stitch="stem">
        <path d="M 180 244 C 114 198, 70 148, 78 102 C 84 64, 124 46, 156 64 C 168 70, 176 80, 180 92 C 184 80, 192 70, 204 64 C 236 46, 276 64, 282 102 C 290 148, 246 198, 180 244 Z" fill="none" stroke="${isSketch ? "#FFFDF8" : c1}" stroke-width="2.5" stroke-dasharray="6 3"/>
        ${variation !== "delicate" ? `<circle cx="180" cy="244" r="4" fill="${c0}"/>` : ""}
      </g>
    `,
  },
  {
    id: "diamond-lozenge",
    label: "Diamond Bagh Lozenge",
    category: "folk",
    frameStitch: "cross-stitch",
    center: { x: 180, y: 140, scale: 0.84 },
    render: ({ c0, c2 }, isSketch, variation) => `
      <g data-stitch="cross-stitch">
        <polygon points="180,30 302,140 180,250 58,140" fill="none" stroke="${isSketch ? "#FFFDF8" : c0}" stroke-width="2.4"/>
        <polygon points="180,48 282,140 180,232 78,140" fill="none" stroke="${c2}" stroke-width="1.6" stroke-dasharray="5 3"/>
        ${variation !== "delicate" ? `<circle cx="180" cy="30" r="4" fill="${c0}"/><circle cx="180" cy="250" r="4" fill="${c0}"/><circle cx="58" cy="140" r="4" fill="${c0}"/><circle cx="302" cy="140" r="4" fill="${c0}"/>` : ""}
      </g>
    `,
  },
  {
    id: "crescent-garland",
    label: "Half-Moon Garland",
    category: "celestial",
    frameStitch: "feather",
    center: { x: 194, y: 140, scale: 0.82 },
    render: ({ c0, c2 }, isSketch, variation) => `
      <g data-stitch="feather">
        <path d="M 224 44 A 100 100 0 1 0 224 236" fill="none" stroke="${isSketch ? "#FFFDF8" : c2}" stroke-width="3" stroke-linecap="round"/>
        <path d="M 224 44 A 100 100 0 1 0 224 236" fill="none" stroke="${c0}" stroke-width="9" stroke-dasharray="2 10" stroke-linecap="round" opacity="0.82"/>
        ${variation !== "delicate" ? `<path d="M 212 62 A 84 84 0 1 0 212 218" fill="none" stroke="${c0}" stroke-width="1.4" stroke-dasharray="4 4"/>` : ""}
      </g>
    `,
  },
  {
    id: "ribbon-festoon",
    label: "Victorian Ribbon Swag",
    category: "antique",
    frameStitch: "satin",
    center: { x: 180, y: 122, scale: 0.8 },
    render: ({ c0, c1, c2 }, isSketch, variation) => `
      <g data-stitch="satin">
        <path d="M 68 98 Q 180 236 292 98" fill="none" stroke="${isSketch ? "#FFFDF8" : c1}" stroke-width="3" stroke-linecap="round"/>
        <path d="M 68 98 C 46 86, 42 104, 58 112 Z M 292 98 C 314 86, 318 104, 302 112 Z" fill="${isSketch ? "none" : c1}" stroke="${isSketch ? "#FFFDF8" : c0}" stroke-width="1.6"/>
        ${variation !== "delicate" ? `<path d="M 80 112 Q 180 222 280 112" fill="none" stroke="${c2}" stroke-width="1.8" stroke-dasharray="5 3"/>` : ""}
      </g>
    `,
  },
  {
    id: "double-wreath",
    label: "Wildflower Double Hoop",
    category: "botanical",
    frameStitch: "herringbone",
    center: { x: 180, y: 140, scale: 0.84 },
    render: ({ c0, c2 }, isSketch, variation) => `
      <g data-stitch="herringbone">
        <circle cx="180" cy="140" r="98" fill="none" stroke="${isSketch ? "#FFFDF8" : c2}" stroke-width="2.6"/>
        <circle cx="180" cy="140" r="88" fill="none" stroke="${c0}" stroke-width="1.8" stroke-dasharray="6 4"/>
        ${variation !== "delicate" ? [0, 90, 180, 270].map((d) => { const r = (d * Math.PI) / 180; return `<circle cx="${(180 + Math.cos(r) * 93).toFixed(1)}" cy="${(140 + Math.sin(r) * 93).toFixed(1)}" r="4.5" fill="${c0}"/>`; }).join("") : ""}
      </g>
    `,
  },
  {
    id: "oval-cameo",
    label: "Antique Cameo Oval",
    category: "antique",
    frameStitch: "blanket",
    center: { x: 180, y: 138, scale: 0.82 },
    render: ({ c0, c1 }, isSketch, variation) => `
      <g data-stitch="blanket">
        <ellipse cx="180" cy="138" rx="84" ry="102" fill="none" stroke="${isSketch ? "#FFFDF8" : c0}" stroke-width="2.4"/>
        <ellipse cx="180" cy="138" rx="74" ry="92" fill="none" stroke="${c0}" stroke-width="6.5" stroke-dasharray="2 7" opacity="0.72"/>
        ${variation !== "delicate" ? `<path d="M 180 240 L 164 256 M 180 240 L 196 256" stroke="${c1}" stroke-width="2.6" stroke-linecap="round"/>` : ""}
      </g>
    `,
  },
  {
    id: "open-storybook",
    label: "Sketched Storybook",
    category: "sketched",
    frameStitch: "backstitch",
    center: { x: 180, y: 112, scale: 0.8 },
    render: ({ c0 }, isSketch, variation) => `
      <g data-stitch="backstitch">
        <path d="M 180 242 C 148 228, 108 228, 76 238 L 86 184 C 118 174, 152 178, 180 192 C 208 178, 242 174, 274 184 L 284 238 C 252 228, 212 228, 180 242 Z" fill="${isSketch ? "none" : "#FFFDF8"}" fill-opacity="${isSketch ? "0" : "0.06"}" stroke="${isSketch ? "#FFFDF8" : c0}" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="180" y1="192" x2="180" y2="242" stroke="${c0}" stroke-width="2"/>
        ${variation !== "delicate" ? `<path d="M 98 202 Q 134 196 164 206 M 196 206 Q 226 196 262 202" fill="none" stroke="#FFFDF8" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="4 3"/>` : ""}
      </g>
    `,
  },
  {
    id: "astrolabe-compass",
    label: "Celestial Astrolabe",
    category: "celestial",
    frameStitch: "seed",
    center: { x: 180, y: 140, scale: 0.78 },
    render: ({ c0, c3 }, isSketch, variation) => `
      <g data-stitch="seed">
        <circle cx="180" cy="140" r="102" fill="none" stroke="${isSketch ? "#FFFDF8" : c0}" stroke-width="1.8" stroke-dasharray="4 4"/>
        <line x1="180" y1="24" x2="180" y2="52" stroke="${c0}" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="180" y1="228" x2="180" y2="256" stroke="${c0}" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="64" y1="140" x2="92" y2="140" stroke="${c0}" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="268" y1="140" x2="296" y2="140" stroke="${c0}" stroke-width="2.4" stroke-linecap="round"/>
        ${variation !== "delicate" ? `<circle cx="180" cy="140" r="88" fill="none" stroke="${c3}" stroke-width="1.2" stroke-dasharray="2 7"/>` : ""}
      </g>
    `,
  },
];

function buildAll1020DiversePatterns(): PatternDesignTemplate[] {
  const result: PatternDesignTemplate[] = [];
  const total = SCENES.length * SUBJECTS.length * STYLES.length; // 17 * 12 * 5 = 1,020

  // Coprime interleaving across 17 scenes, 12 subjects, and 5 styles
  // guarantees 100% unique bijection AND zero adjacent repetition on any page!
  for (let step = 0; step < total; step++) {
    const counter = 65 + step; // #1..#64 are our 64 Hand-Illustrated Hero Artworks
    const si = step % SCENES.length; // 0..16 (17)
    const subi = (Math.floor(step / SCENES.length) + si * 5) % SUBJECTS.length; // 0..11 (12, gcd(5,12)=1)
    const sti =
      (Math.floor(step / (SCENES.length * SUBJECTS.length)) +
        si * 2 +
        subi * 3) %
      STYLES.length; // 0..4 (5)

    const scene = SCENES[si];
    const subject = SUBJECTS[subi];
    const style = STYLES[sti];

    const codeNum = String(counter).padStart(4, "0");
    const id = `atelier-${codeNum}-${style.id}-${subject.id}-${scene.id}`;
    const name = `${style.label}: ${subject.label} · ${scene.label}`;

    const stitchIds = Array.from(
      new Set(
        style.isSketch
          ? [
              "backstitch",
              "split",
              scene.frameStitch,
              subject.primaryStitch,
              "french-knot",
            ]
          : [
              subject.primaryStitch,
              scene.frameStitch,
              style.accentStitch,
              subject.secondaryStitch,
              "french-knot",
            ]
      )
    ).slice(0, 5);

    const category: PatternCategory = style.isSketch
      ? "sketched"
      : si % 2 === 0
      ? scene.category
      : subject.category;

    result.push({
      id,
      name,
      subtitle: `Design #${counter} · ${style.label} (${subject.label} inside ${scene.label})`,
      category,
      inspirationSource: style.source,
      inspirationUrl: style.sourceUrl,
      difficulty: style.isSketch ? "Beginner" : subject.difficulty,
      recommendedPaletteId: style.isSketch
        ? "classic-ivory-gold"
        : subject.paletteId,
      recommendedFabricId: style.isSketch
        ? "obsidian-cotton"
        : subject.fabricId,
      stitchIds,
      description: `Original offline ZariGlow pattern #${counter} rendered in ${style.label.toLowerCase()} — combining a ${subject.label.toLowerCase()} centerpiece with a ${scene.label.toLowerCase()}.`,
      artisanTip: style.tip,
      buildSvg: (colors: string[], variation: VariationStyleId) => {
        const slots = getPaletteSlots(colors);
        const accentLayer =
          variation !== "delicate"
            ? `<g data-stitch="${style.accentStitch}">
                ${
                  style.isSketch
                    ? `<circle cx="96" cy="72" r="2.6" fill="${slots.c0}"/><circle cx="264" cy="72" r="2.6" fill="${slots.c0}"/><circle cx="96" cy="208" r="2.6" fill="${slots.c0}"/><circle cx="264" cy="208" r="2.6" fill="${slots.c0}"/>`
                    : `${daisyFlower(86, 86, 11, slots.c0, slots.c1)}${daisyFlower(
                        274,
                        86,
                        11,
                        slots.c3,
                        slots.c0
                      )}`
                }
              </g>`
            : "";

        return wrapPatternSvg(
          `
          ${scene.render(slots, style.isSketch, variation, style.id)}
          ${accentLayer}
          <g data-stitch="${style.isSketch ? "backstitch" : subject.primaryStitch}">
            ${subject.render(
              scene.center.x,
              scene.center.y,
              scene.center.scale,
              slots,
              style.isSketch
            )}
          </g>
          `,
          variation,
          colors
        );
      },
    });
  }

  return result;
}

export const PROCEDURAL_VAULT_PATTERNS: PatternDesignTemplate[] =
  buildAll1020DiversePatterns();
