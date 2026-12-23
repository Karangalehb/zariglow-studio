import { PatternDesignTemplate } from "@/types/embroidery";
import {
  daisyFlower,
  getPaletteSlots,
  satinLeaf,
  wrapPatternSvg,
  wovenRose,
} from "@/data/patterns/svgHelpers";

/**
 * 10 Original Offline Folk, Heritage & Cultural Embroidery Patterns
 * Inspired by Practical Embroidery (Hungarian/European folk), DMC, and LoveCrafts folk styles.
 */
export const FOLK_PATTERNS: PatternDesignTemplate[] = [
  // 21. Practical Embroidery Style — Kalocsa Folk Tulip Bouquet
  {
    id: "kalocsa-folk-bouquet",
    name: "Kalocsa Folk Tulip Bouquet",
    subtitle: "Hungarian braided chain stems & symmetrical folk tulips",
    category: "folk",
    inspirationSource: "Practical Embroidery Style",
    inspirationUrl: "https://practicalembroidery.eu/",
    difficulty: "Intermediate",
    recommendedPaletteId: "royal-peacock-zari",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["chain", "satin", "long-short", "lazy-daisy", "french-knot"],
    description:
      "Bold symmetrical Kalocsa folk tulips rising from braided chain-stitch arches, shaded bellflowers, and jewel-toned berry clusters.",
    artisanTip:
      "Use Hungarian braided chain stitch for the arching stems so the bold satin tulips feel grounded and authentic.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="chain">
          <path d="M 180 238 L 180 112" fill="none" stroke="${c2}" stroke-width="4.4" stroke-dasharray="7 3.5" stroke-linecap="round"/>
          <path d="M 180 212 C 134 202, 108 164, 116 116 M 180 212 C 226 202, 252 164, 244 116" fill="none" stroke="${c2}" stroke-width="3.8" stroke-dasharray="6 3.5" stroke-linecap="round"/>
          <path d="M 180 230 C 148 238, 120 226, 94 198 M 180 230 C 212 238, 240 226, 266 198" fill="none" stroke="${c0}" stroke-width="3" stroke-dasharray="5 3" stroke-linecap="round"/>
        </g>
        <g data-stitch="long-short">
          <path d="M 180 124 C 146 116, 138 78, 154 52 C 164 68, 172 78, 180 84 C 188 78, 196 68, 206 52 C 222 78, 214 116, 180 124 Z" fill="${c1}" stroke="#FFFBEB" stroke-opacity="0.5" stroke-width="1.2"/>
          <path d="M 180 122 C 166 96, 166 64, 180 42 C 194 64, 194 96, 180 122 Z" fill="${c4}" stroke="${c0}" stroke-width="1.4"/>
        </g>
        <g data-stitch="satin">
          <g transform="translate(114 106) rotate(-22)">
            <path d="M 0 14 C -20 10, -24 -12, -12 -24 C -4 -14, 0 -10, 0 -10 C 0 -10, 4 -14, 12 -24 C 24 -12, 20 10, 0 14 Z" fill="${c3}" stroke="${c0}" stroke-width="1.4"/>
          </g>
          <g transform="translate(246 106) rotate(22)">
            <path d="M 0 14 C -20 10, -24 -12, -12 -24 C -4 -14, 0 -10, 0 -10 C 0 -10, 4 -14, 12 -24 C 24 -12, 20 10, 0 14 Z" fill="${c3}" stroke="${c0}" stroke-width="1.4"/>
          </g>
          ${satinLeaf(162, 168, -28, c2, 1.1)}
          ${satinLeaf(198, 168, 28, c2, 1.1)}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(92, 188, 16, c1, c0)}
          ${daisyFlower(268, 188, 16, c1, c0)}
          ${variation !== "delicate" ? daisyFlower(180, 164, 14, c0, c1) : ""}
        </g>
        <g data-stitch="french-knot">
          ${[[140, 74], [220, 74], [180, 28], [134, 152], [226, 152]]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4" fill="${i % 2 === 0 ? c0 : c4}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 22. Practical Embroidery Style — Folk Songbird & Berry Branch
  {
    id: "hungarian-bird-branch",
    name: "Folk Songbird & Berry Branch",
    subtitle: "Embroidered folk bird perched on a braided berry twig",
    category: "folk",
    inspirationSource: "Practical Embroidery Style",
    inspirationUrl: "https://practicalembroidery.eu/",
    difficulty: "Intermediate",
    recommendedPaletteId: "earthy-terracotta",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["chain", "satin", "long-short", "feather", "french-knot"],
    description:
      "A joyful folkloric songbird with a heart-ornamented satin wing and feathered tail, perched on a sweeping chain-stitch berry branch.",
    artisanTip:
      "Stitch the curved branch in chain stitch first so the songbird's perched claws sit naturally across the twig.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="chain">
          <path d="M 68 202 C 134 196, 224 190, 294 166" fill="none" stroke="${c0}" stroke-width="4.4" stroke-dasharray="7 3.5" stroke-linecap="round"/>
          <path d="M 116 198 Q 98 174 84 164 M 234 182 Q 258 198 278 206" fill="none" stroke="${c0}" stroke-width="2.8" stroke-dasharray="5 3" stroke-linecap="round"/>
        </g>
        <g data-stitch="long-short">
          <path d="M 134 156 C 142 104, 186 78, 226 90 C 242 96, 250 108, 248 122 C 242 158, 206 184, 152 178 Z" fill="${c3}" stroke="#FFFBEB" stroke-opacity="0.45" stroke-width="1.2"/>
          <path d="M 176 176 C 214 180, 244 158, 246 126 C 232 146, 204 162, 176 164 Z" fill="${c4}" opacity="0.88"/>
        </g>
        <g data-stitch="feather">
          <path d="M 136 160 L 76 128 M 136 166 L 70 152 M 138 172 L 82 176" stroke="${c1}" stroke-width="5.2" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <path d="M 148 142 C 166 112, 204 114, 214 134 C 196 154, 166 156, 148 142 Z" fill="${c1}" stroke="${c0}" stroke-width="1.8"/>
          <polygon points="246,104 268,110 246,118" fill="${c0}"/>
          <path d="M 184 176 L 180 194 M 198 175 L 200 192" stroke="${c0}" stroke-width="2.4" stroke-linecap="round"/>
          ${satinLeaf(104, 212, -24, c2, 0.9)}
          ${satinLeaf(262, 160, -32, c2, 0.9)}
        </g>
        <g data-stitch="french-knot">
          <circle cx="232" cy="106" r="4" fill="#181426" stroke="#FFFDF8" stroke-width="1.4"/>
          ${[
            [84, 164], [76, 170], [278, 206], [286, 200],
            ...(variation !== "delicate" ? [[174, 136], [186, 134], [198, 134]] : []),
          ]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c1}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 23. Practical Embroidery Style — Matyó Heritage Rose Medallion
  {
    id: "matyo-rose-medallion",
    name: "Matyó Heritage Rose Medallion",
    subtitle: "Layered Hungarian folk rosette surrounded by scalloped petals",
    category: "folk",
    inspirationSource: "Practical Embroidery Style",
    inspirationUrl: "https://practicalembroidery.eu/",
    difficulty: "Artisan",
    recommendedPaletteId: "solid-crimson-gold",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["satin", "chain", "long-short", "blanket", "french-knot"],
    description:
      "An opulent concentric Hungarian Matyó folk rose radiating scalloped satin petals, braided chain curls, and symmetrical eyelet leaves.",
    artisanTip:
      "Stitch the bold crimson center medallion first, then radiate concentric contrasting rings outward for authentic Matyó richness.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      const petals = Array.from({ length: 8 }, (_, i) => i * 45);
      return wrapPatternSvg(
        `
        <g data-stitch="chain">
          ${petals
            .map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x = (180 + Math.cos(rad) * 96).toFixed(1);
              const y = (140 + Math.sin(rad) * 96).toFixed(1);
              return `<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="${c0}" stroke-width="2.4" stroke-dasharray="5 3"/>`;
            })
            .join("")}
        </g>
        <g data-stitch="long-short">
          ${petals
            .map(
              (deg) =>
                `<g transform="translate(180 140) rotate(${deg})"><path d="M 0 -24 C -24 -44, -22 -78, 0 -86 C 22 -78, 24 -44, 0 -24 Z" fill="${c1}" stroke="${c0}" stroke-width="1.6"/></g>`
            )
            .join("")}
        </g>
        <g data-stitch="satin">
          ${petals
            .map(
              (deg) =>
                `<g transform="translate(180 140) rotate(${deg + 22.5})"><path d="M 0 -20 C -14 -38, -14 -64, 0 -72 C 14 -64, 14 -38, 0 -20 Z" fill="${c2}" stroke="#FFFDF8" stroke-opacity="0.4" stroke-width="1.1"/></g>`
            )
            .join("")}
          <circle cx="180" cy="140" r="26" fill="${c4}" stroke="${c0}" stroke-width="2.4"/>
        </g>
        <g data-stitch="blanket">
          <circle cx="180" cy="140" r="36" fill="none" stroke="${c0}" stroke-width="6.5" stroke-dasharray="2 7"/>
        </g>
        <g data-stitch="french-knot">
          <circle cx="180" cy="140" r="8" fill="${c0}"/>
          ${variation !== "delicate"
            ? petals
                .map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const x = (180 + Math.cos(rad) * 96).toFixed(1);
                  const y = (140 + Math.sin(rad) * 96).toFixed(1);
                  return `<circle cx="${x}" cy="${y}" r="4.4" fill="${c3}"/>`;
                })
                .join("")
            : ""}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 24. Practical Embroidery Style — Folk Tree of Life & Pomegranates
  {
    id: "folk-pomegranate-tree",
    name: "Folk Tree of Life & Pomegranates",
    subtitle: "Symmetrical heritage tree crowned with jeweled pomegranates",
    category: "folk",
    inspirationSource: "Practical Embroidery Style",
    inspirationUrl: "https://practicalembroidery.eu/",
    difficulty: "Artisan",
    recommendedPaletteId: "earthy-terracotta",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["chain", "satin", "french-knot", "stem", "cross-stitch"],
    description:
      "An heirloom folk Tree of Life rooted in a cross-stitched heart hill, branching symmetrically into crowned pomegranates filled with seed knots.",
    artisanTip:
      "Work the central trunk and mirrored branches in chain stitch, then fill each pomegranate's split heart with ruby French-knot seeds.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      const pome = (cx: number, cy: number, r: number) => `
        <g transform="translate(${cx} ${cy})">
          <polygon points="${-r * 0.35},${-r * 0.9} ${-r * 0.55},${-r * 1.35} 0,${-r * 1.1} ${r * 0.55},${-r * 1.35} ${r * 0.35},${-r * 0.9}" fill="${c0}"/>
          <circle cx="0" cy="0" r="${r}" fill="${c1}" stroke="${c0}" stroke-width="1.8"/>
          <ellipse cx="0" cy="2" rx="${(r * 0.52).toFixed(1)}" ry="${(r * 0.64).toFixed(1)}" fill="${c4}" opacity="0.55"/>
        </g>
      `;
      return wrapPatternSvg(
        `
        <g data-stitch="chain">
          <path d="M 180 232 L 180 96" fill="none" stroke="#8B5A3C" stroke-width="5.2" stroke-dasharray="7 3" stroke-linecap="round"/>
          <path d="M 180 184 C 138 178, 114 156, 102 128 M 180 184 C 222 178, 246 156, 258 128" fill="none" stroke="${c2}" stroke-width="3.6" stroke-dasharray="6 3" stroke-linecap="round"/>
          <path d="M 180 136 C 148 122, 134 94, 136 74 M 180 136 C 212 122, 226 94, 224 74" fill="none" stroke="${c2}" stroke-width="3.2" stroke-dasharray="5 3" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          ${pome(180, 74, 22)}
          ${pome(102, 128, 17)}
          ${pome(258, 128, 17)}
          ${satinLeaf(136, 74, -36, c2, 0.95)}
          ${satinLeaf(224, 74, 36, c2, 0.95)}
          ${satinLeaf(146, 176, -54, c2, 0.9)}
          ${satinLeaf(214, 176, 54, c2, 0.9)}
        </g>
        <g data-stitch="cross-stitch">
          <!-- Folk mound base -->
          ${[138, 152, 166, 180, 194, 208, 222]
            .map(
              (x) =>
                `<line x1="${x - 4.5}" y1="234" x2="${x + 4.5}" y2="243" stroke="${c0}" stroke-width="2.2"/><line x1="${x + 4.5}" y1="234" x2="${x - 4.5}" y2="243" stroke="${c0}" stroke-width="2.2"/>`
            )
            .join("")}
        </g>
        <g data-stitch="french-knot">
          ${[
            [174, 72], [186, 72], [180, 82], [180, 66],
            [98, 126], [106, 130], [254, 126], [262, 130],
            ...(variation !== "delicate" ? [[126, 204], [234, 204]] : []),
          ]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${c0}"/>`)
            .join("")}
        </g>
        <g data-stitch="stem">
          <path d="M 116 246 Q 180 226 244 246" fill="none" stroke="${c3}" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 25. Practical Embroidery Style — Hungarian Braided Chain Scallop Border
  {
    id: "braided-chain-border",
    name: "Hungarian Braided Scallop Border",
    subtitle: "Horizontal hem & neckline border with rhythmic folk scallops",
    category: "folk",
    inspirationSource: "Practical Embroidery Style",
    inspirationUrl: "https://practicalembroidery.eu/",
    difficulty: "Beginner",
    recommendedPaletteId: "royal-peacock-zari",
    recommendedFabricId: "royal-plum",
    stitchIds: ["chain", "herringbone", "lazy-daisy", "blanket", "french-knot"],
    description:
      "A rhythmic horizontal embroidery border designed specifically for dress hems, sleeves, and saree edges — combining braided chain rails, herringbone zigzags, and daisy scallops.",
    artisanTip:
      "Baste two parallel guide threads across your dress hem before stitching so every scallop stays perfectly aligned.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="chain">
          <line x1="28" y1="92" x2="332" y2="92" stroke="${c0}" stroke-width="4.4" stroke-dasharray="8 4" stroke-linecap="round"/>
          <line x1="28" y1="188" x2="332" y2="188" stroke="${c0}" stroke-width="4.4" stroke-dasharray="8 4" stroke-linecap="round"/>
        </g>
        <g data-stitch="herringbone">
          <polyline points="32,140 56,110 80,170 104,110 128,170 152,110 176,170 200,110 224,170 248,110 272,170 296,110 320,170 332,140" fill="none" stroke="${c2}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
          <polyline points="32,140 56,170 80,110 104,170 128,110 152,170 176,110 200,170 224,110 248,170 272,110 296,170 320,110 332,140" fill="none" stroke="${c3}" stroke-width="2.2" opacity="0.78" stroke-linejoin="round"/>
        </g>
        <g data-stitch="blanket">
          <path d="M 32 198 Q 62 228 92 198 Q 122 228 152 198 Q 182 228 212 198 Q 242 228 272 198 Q 302 228 332 198" fill="none" stroke="${c1}" stroke-width="3" stroke-linecap="round"/>
          ${variation !== "delicate"
            ? `<path d="M 32 82 Q 62 52 92 82 Q 122 52 152 82 Q 182 52 212 82 Q 242 52 272 82 Q 302 52 332 82" fill="none" stroke="${c1}" stroke-width="3" stroke-linecap="round"/>`
            : ""}
        </g>
        <g data-stitch="lazy-daisy">
          ${[62, 122, 182, 242, 302]
            .map((x) => daisyFlower(x, 140, 14, c1, c0))
            .join("")}
        </g>
        <g data-stitch="french-knot">
          ${[62, 122, 182, 242, 302]
            .map(
              (x) =>
                `<circle cx="${x}" cy="212" r="4" fill="${c4}"/><circle cx="${x}" cy="68" r="4" fill="${c0}"/>`
            )
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 26. Practical Embroidery Style — Traditional Folk Rooster & Wheat
  {
    id: "redwork-folk-rooster",
    name: "Traditional Folk Rooster & Wheat",
    subtitle: "Eastern European folk rooster with sweeping plume tail",
    category: "folk",
    inspirationSource: "Practical Embroidery Style",
    inspirationUrl: "https://practicalembroidery.eu/",
    difficulty: "Intermediate",
    recommendedPaletteId: "solid-crimson-gold",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["backstitch", "chain", "satin", "feather", "french-knot"],
    description:
      "Classic folkloric rooster motif crafted with dramatic arching tail plumes, scalloped crown comb, decorative wing scrolls, and golden wheat stalks.",
    artisanTip:
      "Stitch the sweeping tail arcs in alternating crimson and gold chain stitch for striking traditional folk contrast.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="chain">
          <!-- Dramatic arching folk tail plumes -->
          <path d="M 142 154 C 102 104, 64 114, 72 162" fill="none" stroke="${c1}" stroke-width="6" stroke-dasharray="8 3.5" stroke-linecap="round"/>
          <path d="M 146 164 C 98 128, 72 152, 86 196" fill="none" stroke="${c0}" stroke-width="5.2" stroke-dasharray="7 3.5" stroke-linecap="round"/>
          <path d="M 152 174 C 112 154, 96 184, 114 214" fill="none" stroke="${c3}" stroke-width="4.4" stroke-dasharray="6 3.5" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Folk rooster body, neck & crest comb -->
          <path d="M 142 156 C 148 118, 198 114, 218 84 C 228 70, 248 76, 248 94 C 248 144, 224 196, 174 196 C 150 196, 138 178, 142 156 Z" fill="${c1}" stroke="${c0}" stroke-width="2"/>
          <!-- Scalloped red comb & wattle -->
          <path d="M 222 76 C 216 58, 228 56, 232 68 C 236 54, 248 58, 244 74 C 254 66, 260 76, 248 84 Z" fill="${c4}" stroke="${c0}" stroke-width="1.2"/>
          <polygon points="248,88 268,94 248,102" fill="${c0}"/>
          <ellipse cx="246" cy="108" rx="5.5" ry="9" fill="${c4}"/>
          <!-- Decorative patterned wing -->
          <path d="M 158 158 C 174 134, 208 136, 216 158 C 200 176, 172 178, 158 158 Z" fill="${c0}" stroke="#FFFDF8" stroke-width="1.4"/>
        </g>
        <g data-stitch="backstitch">
          <!-- Rooster legs & spurs -->
          <path d="M 182 196 L 178 232 M 178 232 L 166 236 M 178 232 L 190 236 M 204 194 L 208 232 M 208 232 L 196 236 M 208 232 L 220 236" stroke="${c0}" stroke-width="2.8" stroke-linecap="round"/>
        </g>
        <g data-stitch="feather">
          <!-- Golden wheat stalk behind rooster -->
          ${variation !== "delicate"
            ? `<path d="M 278 234 Q 288 178 274 128" fill="none" stroke="${c0}" stroke-width="2.2" stroke-linecap="round"/>
               ${[142, 158, 174, 190]
                 .map((y) => `<path d="M 278 ${y} L 264 ${y - 10} M 278 ${y} L 292 ${y - 10}" stroke="${c0}" stroke-width="2.4" stroke-linecap="round"/>`)
                 .join("")}`
            : ""}
        </g>
        <g data-stitch="french-knot">
          <circle cx="236" cy="88" r="3.6" fill="#181426" stroke="#FFFDF8" stroke-width="1.2"/>
          <circle cx="178" cy="156" r="3.4" fill="${c1}"/><circle cx="192" cy="156" r="3.4" fill="${c1}"/><circle cx="204" cy="156" r="3" fill="${c1}"/>
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 27. Practical Embroidery Style — Nordic Eight-Point Folk Star & Pines
  {
    id: "nordic-winter-star",
    name: "Nordic Eight-Point Folk Star",
    subtitle: "Crisp Scandinavian cross-stitch star & diamond garland",
    category: "folk",
    inspirationSource: "Practical Embroidery Style",
    inspirationUrl: "https://practicalembroidery.eu/",
    difficulty: "Beginner",
    recommendedPaletteId: "classic-indigo-cream",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["cross-stitch", "satin", "backstitch", "fly", "french-knot"],
    description:
      "A geometric Scandinavian folk snowflake star combining crisp counted cross-stitch diamonds, satin star points, and Nordic fly-stitch pine tips.",
    artisanTip:
      "Cross all top legs of your cross-stitches in the exact same direction so the Nordic star reflects light evenly.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      const dirs = [0, 45, 90, 135, 180, 225, 270, 315];
      return wrapPatternSvg(
        `
        <g data-stitch="satin">
          ${dirs
            .map((deg, idx) => {
              const len = idx % 2 === 0 ? 92 : 66;
              return `<g transform="translate(180 140) rotate(${deg})"><polygon points="0,-16 12,${-len * 0.55} 0,${-len} -12,${-len * 0.55}" fill="${idx % 2 === 0 ? c1 : c0}" stroke="#FFFDF8" stroke-opacity="0.5" stroke-width="1.2"/></g>`;
            })
            .join("")}
        </g>
        <g data-stitch="fly">
          ${[0, 90, 180, 270]
            .map(
              (deg) =>
                `<g transform="translate(180 140) rotate(${deg})"><path d="M -22 -72 L 0 -92 L 22 -72 M -16 -56 L 0 -72 L 16 -56" fill="none" stroke="${c3}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>`
            )
            .join("")}
        </g>
        <g data-stitch="cross-stitch">
          ${[
            [180, 140], [180, 30], [180, 250], [70, 140], [290, 140],
            [102, 62], [258, 62], [102, 218], [258, 218],
          ]
            .map(
              ([x, y]) =>
                `<line x1="${x - 6}" y1="${y - 6}" x2="${x + 6}" y2="${y + 6}" stroke="${c0}" stroke-width="2.6" stroke-linecap="round"/><line x1="${x + 6}" y1="${y - 6}" x2="${x - 6}" y2="${y + 6}" stroke="${c0}" stroke-width="2.6" stroke-linecap="round"/>`
            )
            .join("")}
        </g>
        <g data-stitch="backstitch">
          ${variation !== "delicate"
            ? `<rect x="108" y="68" width="144" height="144" transform="rotate(45 180 140)" fill="none" stroke="${c2}" stroke-width="1.8" stroke-dasharray="5 3"/>`
            : ""}
        </g>
        <g data-stitch="french-knot">
          ${dirs
            .map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x = (180 + Math.cos(rad) * 104).toFixed(1);
              const y = (140 + Math.sin(rad) * 104).toFixed(1);
              return `<circle cx="${x}" cy="${y}" r="3.6" fill="${c0}"/>`;
            })
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 28. Practical Embroidery Style — Delft Bluework Floral Corner Spray
  {
    id: "bluework-vine-corner",
    name: "Delft Bluework Corner Spray",
    subtitle: "Porcelain-inspired L-shaped neckline & hem corner vine",
    category: "folk",
    inspirationSource: "Practical Embroidery Style",
    inspirationUrl: "https://practicalembroidery.eu/",
    difficulty: "Beginner",
    recommendedPaletteId: "classic-indigo-cream",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["stem", "lazy-daisy", "satin", "backstitch", "french-knot"],
    description:
      "A crisp porcelain bluework corner motif designed to frame square dress necklines, jacket collars, and hem corners with curling stems and folk daisies.",
    artisanTip:
      "Use a single bold shade of indigo or cobalt floss across every stitch for authentic Dutch bluework elegance.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="stem">
          <!-- Sweeping L-corner framing vines -->
          <path d="M 68 232 C 66 154, 72 86, 118 68 C 166 50, 232 58, 294 64" fill="none" stroke="${c1}" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M 88 218 C 92 152, 102 104, 146 90 C 188 76, 238 84, 274 88" fill="none" stroke="${c3}" stroke-width="2.2" stroke-dasharray="6 3" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Porcelain hero tulip at the corner elbow -->
          <g transform="translate(114 96) rotate(-42)">
            <path d="M 0 18 C -24 12, -26 -16, -14 -28 C -4 -16, 0 -10, 0 -10 C 0 -10, 4 -16, 14 -28 C 26 -16, 24 12, 0 18 Z" fill="${c1}" stroke="${c0}" stroke-width="1.5"/>
          </g>
          ${satinLeaf(76, 152, -70, c2, 1.05)}
          ${satinLeaf(102, 178, 45, c2, 0.95)}
          ${satinLeaf(186, 60, 12, c2, 1.05)}
          ${satinLeaf(216, 94, -18, c2, 0.95)}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(74, 206, 16, c3, c0)}
          ${daisyFlower(264, 68, 16, c3, c0)}
          ${daisyFlower(160, 126, 17, c0, c1)}
          ${variation !== "delicate" ? daisyFlower(132, 166, 13, c1, c0) : ""}
        </g>
        <g data-stitch="backstitch">
          <path d="M 140 144 Q 178 138 202 114" fill="none" stroke="${c0}" stroke-width="1.8" stroke-dasharray="4 2.5" stroke-linecap="round"/>
        </g>
        <g data-stitch="french-knot">
          ${[[88, 60], [60, 88], [296, 64], [68, 236], [198, 114], [148, 72]]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.8" fill="${c0}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 29. DMC Style — Heritage Diamond Bagh Medallion
  {
    id: "phulkari-diamond-burst",
    name: "Heritage Diamond Bagh Medallion",
    subtitle: "Geometric satin-darned Punjabi phulkari & mirror centerpiece",
    category: "folk",
    inspirationSource: "DMC Style",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Intermediate",
    recommendedPaletteId: "vibrant-festive-marigold",
    recommendedFabricId: "royal-plum",
    stitchIds: ["satin", "shisha", "cross-stitch", "kantha", "french-knot"],
    description:
      "A vibrant geometric diamond tapestry inspired by heirloom phulkari darning stitchwork, anchored by gleaming shisha mirrors and golden kantha ripples.",
    artisanTip:
      "Alternate vertical and horizontal satin blocks in each diamond quadrant so the silk thread catches the light in shimmering checks.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="kantha">
          <polygon points="180,26 306,140 180,254 54,140" fill="none" stroke="${c0}" stroke-width="2.6" stroke-dasharray="8 4"/>
          <polygon points="180,42 288,140 180,238 72,140" fill="none" stroke="${c3}" stroke-width="2" stroke-dasharray="6 4"/>
        </g>
        <g data-stitch="satin">
          <!-- Four directional phulkari diamond quadrants -->
          <polygon points="180,58 228,104 180,140 132,104" fill="${c1}" stroke="${c0}" stroke-width="1.6"/>
          <polygon points="180,222 228,176 180,140 132,176" fill="${c1}" stroke="${c0}" stroke-width="1.6"/>
          <polygon points="88,140 132,104 180,140 132,176" fill="${c4}" stroke="${c0}" stroke-width="1.6"/>
          <polygon points="272,140 228,104 180,140 228,176" fill="${c4}" stroke="${c0}" stroke-width="1.6"/>
          <!-- Inner golden diamond -->
          <polygon points="180,104 218,140 180,176 142,140" fill="${c0}" stroke="#FFFDF8" stroke-width="1.6"/>
        </g>
        <g data-stitch="shisha">
          <circle cx="180" cy="140" r="17" fill="url(#patMirror)" stroke="${c1}" stroke-width="3.2"/>
          <circle cx="180" cy="80" r="9" fill="url(#patMirror)" stroke="${c0}" stroke-width="2.4"/>
          <circle cx="180" cy="200" r="9" fill="url(#patMirror)" stroke="${c0}" stroke-width="2.4"/>
          <circle cx="114" cy="140" r="9" fill="url(#patMirror)" stroke="${c0}" stroke-width="2.4"/>
          <circle cx="246" cy="140" r="9" fill="url(#patMirror)" stroke="${c0}" stroke-width="2.4"/>
        </g>
        <g data-stitch="cross-stitch">
          ${[
            [132, 104], [228, 104], [132, 176], [228, 176],
          ]
            .map(
              ([x, y]) =>
                `<line x1="${x - 6}" y1="${y - 6}" x2="${x + 6}" y2="${y + 6}" stroke="${c2}" stroke-width="2.8"/><line x1="${x + 6}" y1="${y - 6}" x2="${x - 6}" y2="${y + 6}" stroke="${c2}" stroke-width="2.8"/>`
            )
            .join("")}
        </g>
        ${
          variation !== "delicate"
            ? `<g data-stitch="french-knot">
                ${[[180, 26], [180, 254], [54, 140], [306, 140]]
                  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c0}" stroke="#FFFDF8" stroke-width="1"/>`)
                  .join("")}
              </g>`
            : ""
        }
        `,
        variation,
        colors
      );
    },
  },

  // 30. LoveCrafts Style — Twin Folk Butterflies & Acorn Vine
  {
    id: "folk-butterfly-garland",
    name: "Twin Folk Moths & Acorn Vine",
    subtitle: "Mirrored folk moths dancing across a leafy botanical arch",
    category: "folk",
    inspirationSource: "LoveCrafts Style",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Intermediate",
    recommendedPaletteId: "earthy-terracotta",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["satin", "stem", "backstitch", "french-knot", "seed"],
    description:
      "Two mirrored Scandinavian-folk moths with patterned crescent wings perched symmetrically along a curving woodland vine with tiny golden acorns.",
    artisanTip:
      "Stitch both moths symmetrically layer-by-layer so left and right wing proportions match effortlessly.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      const moth = (cx: number, cy: number, rot: number) => `
        <g transform="translate(${cx} ${cy}) rotate(${rot})">
          <path d="M 0 -6 C -24 -36, -54 -28, -46 0 C -40 16, -16 14, 0 4 Z" fill="${c1}" stroke="${c0}" stroke-width="1.6"/>
          <path d="M 0 -6 C 24 -36, 54 -28, 46 0 C 40 16, 16 14, 0 4 Z" fill="${c1}" stroke="${c0}" stroke-width="1.6"/>
          <path d="M 0 4 C -22 10, -34 32, -16 38 C -4 40, 0 24, 0 14 Z" fill="${c4}" stroke="${c0}" stroke-width="1.4"/>
          <path d="M 0 4 C 22 10, 34 32, 16 38 C 4 40, 0 24, 0 14 Z" fill="${c4}" stroke="${c0}" stroke-width="1.4"/>
          <ellipse cx="0" cy="6" rx="4.5" ry="18" fill="#181426" stroke="${c0}" stroke-width="1.2"/>
          <circle cx="-24" cy="-10" r="6" fill="${c0}"/><circle cx="24" cy="-10" r="6" fill="${c0}"/>
        </g>
      `;
      return wrapPatternSvg(
        `
        <g data-stitch="stem">
          <path d="M 64 218 Q 180 146 296 218" fill="none" stroke="${c2}" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M 180 182 L 180 86" fill="none" stroke="${c2}" stroke-width="2.6" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          ${moth(114, 114, -18)}
          ${moth(246, 114, 18)}
          <!-- Central golden woodland acorn -->
          <ellipse cx="180" cy="82" rx="14" ry="18" fill="${c0}" stroke="#78350F" stroke-width="1.4"/>
          <path d="M 164 74 Q 180 60 196 74 Z" fill="#78350F" stroke="${c0}" stroke-width="1.2"/>
          ${satinLeaf(146, 198, -36, c2, 1)}
          ${satinLeaf(214, 198, 36, c2, 1)}
        </g>
        <g data-stitch="backstitch">
          <path d="M 180 182 Q 160 218 136 226 M 180 182 Q 200 218 224 226" fill="none" stroke="${c0}" stroke-width="2" stroke-dasharray="4 2.5" stroke-linecap="round"/>
        </g>
        <g data-stitch="french-knot">
          ${[[180, 128], [180, 146], [180, 164], [136, 226], [224, 226]]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c3}"/>`)
            .join("")}
        </g>
        ${
          variation !== "delicate"
            ? `<g data-stitch="seed">
                ${[[180, 44, 0], [166, 52, -25], [194, 52, 25]]
                  .map(([x, y, rot]) => `<line x1="${x - 5}" y1="${y}" x2="${x + 5}" y2="${y}" transform="rotate(${rot} ${x} ${y})" stroke="${c0}" stroke-width="2.4" stroke-linecap="round"/>`)
                  .join("")}
              </g>`
            : ""
        }
        `,
        variation,
        colors
      );
    },
  },
];
