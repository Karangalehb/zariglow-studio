import { PatternDesignTemplate } from "@/types/embroidery";
import {
  bullionRose,
  daisyFlower,
  getPaletteSlots,
  satinLeaf,
  wrapPatternSvg,
  wovenRose,
} from "@/data/patterns/svgHelpers";

/**
 * 10 Original Offline Botanical & Floral Embroidery Patterns
 * Inspired by DMC, LoveCrafts, and Cutesy Crafts floral hoop traditions.
 */
export const BOTANICAL_PATTERNS: PatternDesignTemplate[] = [
  // 1. DMC Style
  {
    id: "wildflower-wreath",
    name: "Wildflower Botanical Wreath",
    subtitle: "Chamomile daisies, lavender sprigs & satin blooms",
    category: "botanical",
    inspirationSource: "DMC Style",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Beginner",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "midnight-velvet",
    stitchIds: ["stem", "lazy-daisy", "woven-wheel", "french-knot", "satin"],
    description:
      "A botanical ring blending graceful stem-stitch vines, woven-wheel roses, chamomile lazy-daisy blooms, and clustered French-knot lavender tips.",
    artisanTip:
      "Work the circular stem-stitch vine first in 3 strands, then stitch the woven-wheel roses and finish with French-knot berries.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      const showExtra = variation !== "delicate";
      return wrapPatternSvg(
        `
        <g data-stitch="stem">
          <circle cx="180" cy="140" r="84" fill="none" stroke="${c2}" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="180" cy="140" r="78" fill="none" stroke="${c2}" stroke-width="1.6" stroke-dasharray="6 4" opacity="0.72"/>
          <path d="M 102 108 Q 74 96 66 72 M 258 108 Q 286 96 294 72 M 108 184 Q 82 204 72 224 M 252 184 Q 278 204 288 224" fill="none" stroke="${c2}" stroke-width="2.3" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          ${[
            [116, 76, -32], [146, 62, -16], [214, 62, 16], [244, 76, 32],
            [92, 146, -85], [268, 146, 85], [132, 212, 35], [228, 212, -35],
          ]
            .map(([x, y, rot]) => satinLeaf(x, y, rot, c2, 0.85))
            .join("")}
        </g>
        <g data-stitch="woven-wheel">
          ${wovenRose(180, 56, 17, c1)}
          ${wovenRose(104, 178, 16, c4)}
          ${wovenRose(256, 178, 16, c1)}
          ${showExtra ? wovenRose(180, 224, 15, c0) : ""}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(122, 92, 17, c0, c4)}
          ${daisyFlower(238, 92, 17, c3, c0)}
          ${daisyFlower(142, 214, 15, c3, c1)}
          ${daisyFlower(218, 214, 15, c0, c1)}
        </g>
        <g data-stitch="french-knot">
          ${[
            [66, 72], [72, 82], [62, 84], [76, 92],
            [294, 72], [288, 82], [298, 84], [284, 92],
            [180, 82], [172, 88], [188, 88],
            [180, 198], [172, 192], [188, 192],
          ]
            .map(
              ([x, y], i) =>
                `<circle cx="${x}" cy="${y}" r="3.6" fill="${
                  i % 2 === 0 ? c1 : c0
                }" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="0.7"/>`
            )
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 2. LoveCrafts Style
  {
    id: "queen-bee-lavender",
    name: "Queen Bee & Lavender Sprigs",
    subtitle: "Golden satin honeybee with violet lavender stems",
    category: "botanical",
    inspirationSource: "LoveCrafts Style",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Beginner",
    recommendedPaletteId: "classic-ivory-gold",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["satin", "backstitch", "stem", "french-knot", "lazy-daisy"],
    description:
      "A plump satin-stitched golden honeybee with gossamer backstitch wings hovering between fragrant French-knot lavender sprigs.",
    artisanTip:
      "Stitch the translucent wings in 1–2 strands of ivory backstitch before filling the glossy golden and charcoal abdomen bands.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      const showSprigs = variation !== "delicate";
      return wrapPatternSvg(
        `
        <g data-stitch="stem">
          <path d="M 96 236 Q 112 168 124 88" fill="none" stroke="${c2}" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M 264 236 Q 248 168 236 88" fill="none" stroke="${c2}" stroke-width="2.8" stroke-linecap="round"/>
          ${
            showSprigs
              ? `<path d="M 76 226 Q 92 178 96 122 M 284 226 Q 268 178 264 122" fill="none" stroke="${c2}" stroke-width="2.1" stroke-linecap="round" opacity="0.85"/>`
              : ""
          }
        </g>
        <g data-stitch="lazy-daisy">
          ${[
            [116, 178, -42], [110, 200, 42], [244, 178, 42], [250, 200, -42],
          ]
            .map(
              ([x, y, deg]) =>
                `<g transform="translate(${x} ${y}) rotate(${deg})"><path d="M 0 0 C -6 -10, -4 -22, 0 -22 C 4 -22, 6 -10, 0 0" fill="${c2}" fill-opacity="0.38" stroke="${c2}" stroke-width="2"/></g>`
            )
            .join("")}
        </g>
        <g data-stitch="french-knot">
          ${[
            [124, 88], [118, 98], [128, 102], [116, 110], [126, 114], [115, 122], [124, 128], [114, 136],
            [236, 88], [242, 98], [232, 102], [244, 110], [234, 114], [245, 122], [236, 128], [246, 136],
          ]
            .map(
              ([x, y], i) =>
                `<circle cx="${x}" cy="${y}" r="4.2" fill="${
                  i % 2 === 0 ? c1 : c3
                }" stroke="#FFFDF8" stroke-opacity="0.55" stroke-width="0.7"/>`
            )
            .join("")}
        </g>
        <g data-stitch="backstitch">
          <path d="M 168 122 C 122 72, 104 106, 132 134 C 144 146, 162 142, 170 132 Z" fill="#FFFFFF" fill-opacity="0.16" stroke="#F8FAFC" stroke-width="2.1" stroke-dasharray="4 2"/>
          <path d="M 192 122 C 238 72, 256 106, 228 134 C 216 146, 198 142, 190 132 Z" fill="#FFFFFF" fill-opacity="0.16" stroke="#F8FAFC" stroke-width="2.1" stroke-dasharray="4 2"/>
          <path d="M 170 136 C 138 134, 128 164, 152 168 C 162 170, 170 158, 172 148 Z" fill="#FFFFFF" fill-opacity="0.12" stroke="#F8FAFC" stroke-width="1.6" stroke-dasharray="3 2"/>
          <path d="M 190 136 C 222 134, 232 164, 208 168 C 198 170, 190 158, 188 148 Z" fill="#FFFFFF" fill-opacity="0.12" stroke="#F8FAFC" stroke-width="1.6" stroke-dasharray="3 2"/>
          <path d="M 174 96 Q 166 78 156 76 M 186 96 Q 194 78 204 76" fill="none" stroke="${c0}" stroke-width="2" stroke-linecap="round"/>
          <path d="M 180 218 Q 166 244 184 256" fill="none" stroke="${c0}" stroke-width="1.6" stroke-dasharray="4 4" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <ellipse cx="180" cy="102" rx="13" ry="11" fill="#1E1B2E" stroke="${c0}" stroke-width="1.6"/>
          <ellipse cx="180" cy="126" rx="19" ry="17" fill="${c0}" stroke="#B45309" stroke-width="1.2"/>
          <ellipse cx="180" cy="170" rx="22" ry="34" fill="${c0}" stroke="#B45309" stroke-width="1.2"/>
          <path d="M 159 156 Q 180 164 201 156 M 159 173 Q 180 181 201 173 M 164 190 Q 180 197 196 190" fill="none" stroke="#1E1B2E" stroke-width="7" stroke-linecap="round"/>
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 3. Cutesy Crafts Style
  {
    id: "bloom-floral-heart",
    name: "Blooming Floral Heart",
    subtitle: "Heart silhouette woven from bullion roses & daisies",
    category: "botanical",
    inspirationSource: "Cutesy Crafts Style",
    inspirationUrl:
      "https://cutesycrafts.com/2018/10/20-free-embroidery-patterns.html",
    difficulty: "Beginner",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "royal-plum",
    stitchIds: ["woven-wheel", "lazy-daisy", "satin", "french-knot", "stem"],
    description:
      "A romantic heart shaped entirely from hand-stitched woven-wheel roses, lazy-daisy petals, satin leaf sprays, and delicate French-knot buds.",
    artisanTip:
      "Trace a soft heart guide, place the 5 largest woven-wheel roses first, then tuck daisies and leaves neatly between them.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="stem">
          <path d="M 180 232 C 122 190, 82 146, 88 104 C 92 72, 126 54, 156 68 C 168 74, 176 84, 180 94 C 184 84, 192 74, 204 68 C 234 54, 268 72, 272 104 C 278 146, 238 190, 180 232 Z" fill="none" stroke="${c2}" stroke-width="2.4" stroke-dasharray="6 3" opacity="0.85"/>
        </g>
        <g data-stitch="satin">
          ${[
            [92, 134, -58], [268, 134, 58], [124, 192, -36], [236, 192, 36],
            [144, 62, -16], [216, 62, 16], [180, 152, 0],
          ]
            .map(([x, y, rot]) => satinLeaf(x, y, rot, c2, 0.85))
            .join("")}
        </g>
        <g data-stitch="woven-wheel">
          ${wovenRose(132, 98, 20, c1)}
          ${wovenRose(228, 98, 20, c1)}
          ${wovenRose(180, 126, 22, c4)}
          ${wovenRose(142, 166, 17, c0)}
          ${wovenRose(218, 166, 17, c0)}
          ${variation !== "delicate" ? wovenRose(180, 198, 16, c1) : ""}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(100, 108, 14, c3, c0)}
          ${daisyFlower(260, 108, 14, c3, c0)}
          ${daisyFlower(180, 88, 13, c0, c1)}
          ${daisyFlower(114, 152, 14, c0, c4)}
          ${daisyFlower(246, 152, 14, c0, c4)}
        </g>
        <g data-stitch="french-knot">
          ${[
            [162, 100], [198, 100], [158, 144], [202, 144], [164, 186], [196, 186], [180, 226],
          ]
            .map(
              ([x, y], i) =>
                `<circle cx="${x}" cy="${y}" r="3.8" fill="${
                  i % 2 === 0 ? c3 : c0
                }" stroke="#FFFFFF" stroke-width="0.7"/>`
            )
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 4. DMC Style — Tropical Monstera & Hibiscus
  {
    id: "monstera-tropical-spray",
    name: "Tropical Monstera & Hibiscus",
    subtitle: "Split-leaf monstera palms paired with lush hibiscus",
    category: "botanical",
    inspirationSource: "DMC Style",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Intermediate",
    recommendedPaletteId: "royal-peacock-zari",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["long-short", "satin", "stem", "french-knot", "split"],
    description:
      "Lush split-leaf tropical monstera fronds framing a dramatic 5-petal hibiscus blossom with elongated golden stamen and satin palm veins.",
    artisanTip:
      "Use split stitch along the monstera cutouts first so the angled satin leaf fills stay razor sharp.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="satin">
          <!-- Left split monstera frond -->
          <path d="M 154 186 C 98 184, 72 132, 86 86 C 102 64, 140 66, 162 100 C 172 128, 168 164, 154 186 Z" fill="${c2}" stroke="#064E3B" stroke-width="1.6"/>
          <path d="M 88 122 L 122 126 M 96 150 L 130 146 M 102 96 L 132 108" stroke="#181529" stroke-width="5.2" stroke-linecap="round"/>
          <!-- Right split monstera frond -->
          <path d="M 206 186 C 262 184, 288 132, 274 86 C 258 64, 220 66, 198 100 C 188 128, 192 164, 206 186 Z" fill="${c3}" fill-opacity="0.88" stroke="#064E3B" stroke-width="1.6"/>
          <path d="M 272 122 L 238 126 M 264 150 L 230 146 M 258 96 L 228 108" stroke="#181529" stroke-width="5.2" stroke-linecap="round"/>
        </g>
        <g data-stitch="split">
          <path d="M 154 186 Q 134 142 106 88 M 206 186 Q 226 142 254 88" fill="none" stroke="#FFFBEB" stroke-opacity="0.6" stroke-width="2" stroke-dasharray="5 2.5" stroke-linecap="round"/>
          <path d="M 180 248 Q 178 212 180 176" fill="none" stroke="${c2}" stroke-width="3.6" stroke-linecap="round"/>
        </g>
        <g data-stitch="long-short">
          <!-- Hero 5-petal tropical hibiscus -->
          ${[0, 72, 144, 216, 288]
            .map(
              (deg) =>
                `<g transform="translate(180 156) rotate(${deg})"><path d="M 0 0 C -22 -14, -26 -48, 0 -54 C 26 -48, 22 -14, 0 0 Z" fill="${c1}" fill-opacity="0.92" stroke="${c0}" stroke-width="1.4"/><line x1="0" y1="-8" x2="0" y2="-44" stroke="${c4}" stroke-width="2.4" stroke-linecap="round"/></g>`
            )
            .join("")}
        </g>
        <g data-stitch="stem">
          <!-- Hibiscus curved stamen -->
          <path d="M 180 156 Q 196 118 214 96" fill="none" stroke="${c0}" stroke-width="3.2" stroke-linecap="round"/>
        </g>
        <g data-stitch="french-knot">
          ${[
            [214, 96], [208, 102], [220, 102], [214, 108], [204, 94],
            ...(variation !== "delicate"
              ? [[180, 156], [172, 152], [188, 152], [180, 164]]
              : []),
          ]
            .map(
              ([x, y]) =>
                `<circle cx="${x}" cy="${y}" r="3.8" fill="${c0}" stroke="#FFFDF8" stroke-width="0.8"/>`
            )
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 5. Cutesy Crafts Style — Golden Sunflower Medallion
  {
    id: "sunflower-harvest",
    name: "Golden Sunflower Medallion",
    subtitle: "Radiant double-petal sunflower with French-knot seed dome",
    category: "botanical",
    inspirationSource: "Cutesy Crafts Style",
    inspirationUrl:
      "https://cutesycrafts.com/2018/10/20-free-embroidery-patterns.html",
    difficulty: "Beginner",
    recommendedPaletteId: "vibrant-festive-marigold",
    recommendedFabricId: "indigo-denim",
    stitchIds: ["lazy-daisy", "satin", "french-knot", "stem", "seed"],
    description:
      "A sunny double-ringed sunflower burst with layered golden petals, a richly textured French-knot seed center, and sturdy emerald leaves.",
    artisanTip:
      "Pack French knots tightly inside the center circle using alternating warm brown and bronze threads for realistic seed depth.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c4 } = getPaletteSlots(colors);
      const outerPetals = Array.from({ length: 14 }, (_, i) => i * (360 / 14));
      return wrapPatternSvg(
        `
        <g data-stitch="stem">
          <path d="M 180 186 Q 176 222 182 254" fill="none" stroke="${c2}" stroke-width="4.4" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Sunflower stem leaves -->
          <path d="M 178 214 C 142 198, 118 206, 108 232 C 134 242, 162 234, 178 214 Z" fill="${c2}" stroke="#FFFBEB" stroke-opacity="0.3" stroke-width="1"/>
          <path d="M 182 222 C 218 206, 242 214, 252 240 C 226 250, 198 242, 182 222 Z" fill="${c2}" stroke="#FFFBEB" stroke-opacity="0.3" stroke-width="1"/>
          <!-- Back layer bold petals -->
          ${outerPetals
            .map(
              (deg) =>
                `<g transform="translate(180 124) rotate(${deg + 13})"><path d="M 0 -30 C -11 -48, -9 -76, 0 -84 C 9 -76, 11 -48, 0 -30 Z" fill="${c4}" stroke="#B45309" stroke-width="1"/></g>`
            )
            .join("")}
        </g>
        <g data-stitch="lazy-daisy">
          <!-- Front bright golden petals -->
          ${outerPetals
            .map(
              (deg) =>
                `<g transform="translate(180 124) rotate(${deg})"><path d="M 0 -28 C -10 -46, -8 -74, 0 -80 C 8 -74, 10 -46, 0 -28 Z" fill="${c0}" fill-opacity="0.92" stroke="#FFFBEB" stroke-opacity="0.6" stroke-width="1.2"/></g>`
            )
            .join("")}
        </g>
        <g data-stitch="french-knot">
          <circle cx="180" cy="124" r="32" fill="#3B1E0D" stroke="${c4}" stroke-width="2.4"/>
          ${[
            [180, 124], [166, 118], [194, 118], [170, 134], [190, 134], [180, 108], [180, 140],
            [158, 126], [202, 126], [164, 106], [196, 106], [164, 144], [196, 144],
          ]
            .map(
              ([x, y], i) =>
                `<circle cx="${x}" cy="${y}" r="4.2" fill="${
                  i % 3 === 0 ? c0 : i % 2 === 0 ? "#78350F" : "#92400E"
                }" stroke="#FDE68A" stroke-opacity="0.4" stroke-width="0.7"/>`
            )
            .join("")}
        </g>
        ${
          variation !== "delicate"
            ? `<g data-stitch="seed">
                ${[
                  [92, 92, 20], [268, 92, -20], [88, 152, -15], [272, 152, 15],
                ]
                  .map(
                    ([x, y, rot]) =>
                      `<line x1="${x - 5}" y1="${y}" x2="${x + 5}" y2="${y}" transform="rotate(${rot} ${x} ${y})" stroke="${c1}" stroke-width="2.4" stroke-linecap="round"/>`
                  )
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

  // 6. DMC Style — Sakura Cherry Blossom Bough
  {
    id: "cherry-blossom-branch",
    name: "Sakura Cherry Blossom Bough",
    subtitle: "Delicate curved sakura branch with 5-petal blush blossoms",
    category: "botanical",
    inspirationSource: "DMC Style",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Beginner",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "midnight-velvet",
    stitchIds: ["stem", "satin", "french-knot", "backstitch", "seed"],
    description:
      "A serene Japanese-inspired curving bough adorned with notched pink cherry blossoms, dainty unopened buds, and drifting spring petals.",
    artisanTip:
      "Stitch each sakura petal with 3–4 short satin strokes angling toward the center, then add tiny golden stamen knots.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      const sakura = (cx: number, cy: number, r: number, col: string) => {
        const petals = [0, 72, 144, 216, 288]
          .map(
            (deg) =>
              `<g transform="translate(${cx} ${cy}) rotate(${deg})"><path d="M 0 0 C ${(-r * 0.45).toFixed(1)} ${(-r * 0.35).toFixed(1)}, ${(-r * 0.42).toFixed(1)} ${(-r * 0.95).toFixed(1)}, ${(-r * 0.12).toFixed(1)} ${(-r).toFixed(1)} L 0 ${(-r * 0.84).toFixed(1)} L ${(r * 0.12).toFixed(1)} ${(-r).toFixed(1)} C ${(r * 0.42).toFixed(1)} ${(-r * 0.95).toFixed(1)}, ${(r * 0.45).toFixed(1)} ${(-r * 0.35).toFixed(1)}, 0 0 Z" fill="${col}" fill-opacity="0.92" stroke="#FFFDF8" stroke-width="0.9"/></g>`
          )
          .join("");
        return `${petals}<circle cx="${cx}" cy="${cy}" r="${(r * 0.18).toFixed(1)}" fill="${c0}"/>`;
      };
      return wrapPatternSvg(
        `
        <g data-stitch="stem">
          <path d="M 56 208 C 118 190, 174 146, 232 108 C 258 92, 284 82, 304 72" fill="none" stroke="#8B5A3C" stroke-width="5.2" stroke-linecap="round"/>
          <path d="M 156 158 C 142 122, 118 96, 94 78" fill="none" stroke="#8B5A3C" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M 218 118 C 246 132, 272 146, 294 166" fill="none" stroke="#8B5A3C" stroke-width="3" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          ${sakura(128, 108, 22, c1)}
          ${sakura(204, 126, 26, c1)}
          ${sakura(268, 90, 20, c3)}
          ${sakura(94, 192, 18, c3)}
          ${variation !== "delicate" ? sakura(272, 158, 19, c1) : ""}
          ${satinLeaf(162, 184, 34, c2, 0.85)}
          ${satinLeaf(238, 86, -24, c2, 0.78)}
        </g>
        <g data-stitch="backstitch">
          <path d="M 128 108 L 122 98 M 128 108 L 136 99 M 204 126 L 196 114 M 204 126 L 214 116" stroke="${c0}" stroke-width="1.4" stroke-linecap="round"/>
        </g>
        <g data-stitch="french-knot">
          ${[
            [122, 97], [136, 98], [196, 113], [214, 115], [268, 84], [262, 92], [274, 92],
          ]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.8" fill="${c0}"/>`)
            .join("")}
        </g>
        <g data-stitch="seed">
          <!-- Floating falling sakura petals -->
          ${[
            [154, 228, 28], [216, 206, -34], [250, 228, 18], [92, 134, -22],
          ]
            .map(
              ([x, y, rot]) =>
                `<ellipse cx="${x}" cy="${y}" rx="6.5" ry="3.5" transform="rotate(${rot} ${x} ${y})" fill="${c1}" opacity="0.88"/>`
            )
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 7. DMC Style — Amalfi Lemon & Blossom Sprig
  {
    id: "citrus-lemon-bough",
    name: "Amalfi Lemon & Blossom Sprig",
    subtitle: "Mediterranean golden lemons with crisp white citrus flowers",
    category: "botanical",
    inspirationSource: "DMC Style",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Beginner",
    recommendedPaletteId: "vibrant-festive-marigold",
    recommendedFabricId: "indigo-denim",
    stitchIds: ["satin", "stem", "lazy-daisy", "french-knot", "seed"],
    description:
      "Bright Mediterranean botanical embroidery featuring plump satin-stitched lemons, glossy emerald citrus leaves, and dainty white orange-blossom flowers.",
    artisanTip:
      "Add tiny seed-stitch dimples in soft cream over the lemon satin fill to suggest realistic citrus peel texture.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="stem">
          <path d="M 78 194 C 134 148, 212 128, 286 92" fill="none" stroke="#8B5A3C" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M 152 146 Q 144 176 146 196 M 224 122 Q 232 152 230 174" fill="none" stroke="${c2}" stroke-width="2.6" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Plump Amalfi Lemons -->
          <g transform="translate(144 196) rotate(-18)">
            <ellipse cx="0" cy="0" rx="28" ry="36" fill="${c0}" stroke="#CA8A04" stroke-width="1.5"/>
            <circle cx="0" cy="-36" r="5" fill="${c0}"/>
            <circle cx="0" cy="36" r="5" fill="${c0}"/>
          </g>
          <g transform="translate(232 174) rotate(14)">
            <ellipse cx="0" cy="0" rx="24" ry="31" fill="${c0}" stroke="#CA8A04" stroke-width="1.5"/>
            <circle cx="0" cy="-31" r="4.5" fill="${c0}"/>
            <circle cx="0" cy="31" r="4.5" fill="${c0}"/>
          </g>
          ${satinLeaf(106, 146, -42, c2, 1.25)}
          ${satinLeaf(186, 108, -14, c2, 1.3)}
          ${satinLeaf(264, 128, 44, c2, 1.2)}
          ${satinLeaf(188, 178, 22, c2, 1.05)}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(136, 108, 17, "#FFFDF8", c0)}
          ${daisyFlower(242, 86, 15, "#FFFDF8", c0)}
          ${variation !== "delicate" ? daisyFlower(96, 198, 14, "#FFFDF8", c1) : ""}
        </g>
        <g data-stitch="seed">
          ${[
            [136, 188], [150, 192], [142, 206], [154, 204],
            [226, 166], [238, 172], [230, 184],
          ]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#FEF9C3"/>`)
            .join("")}
        </g>
        <g data-stitch="french-knot">
          ${[
            [136, 108], [242, 86], [286, 92], [276, 84],
          ]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${c3}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 8. Cutesy Crafts Style — Wildflower Mason Jar Bouquet
  {
    id: "mason-jar-bouquet",
    name: "Wildflower Mason Jar Bouquet",
    subtitle: "Embroidered glass jar overflowing with summer meadow blooms",
    category: "botanical",
    inspirationSource: "Cutesy Crafts Style",
    inspirationUrl:
      "https://cutesycrafts.com/2018/10/20-free-embroidery-patterns.html",
    difficulty: "Beginner",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["backstitch", "stem", "woven-wheel", "lazy-daisy", "french-knot"],
    description:
      "Charming farmhouse-style glass mason jar outlined in airy backstitch and bursting with colorful roses, daisies, and wildflower stems.",
    artisanTip:
      "Keep the mason jar outline light in 2-strand pale aqua backstitch so the colorful bouquet overflowing the top steals the show.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="stem">
          <path d="M 164 222 Q 160 156 124 94 M 176 226 L 176 74 M 188 226 Q 196 154 228 96 M 172 222 Q 146 164 102 122 M 192 222 Q 218 164 258 122" fill="none" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g data-stitch="backstitch">
          <!-- Glass mason jar silhouette -->
          <rect x="150" y="138" width="60" height="14" rx="4" fill="${c3}" fill-opacity="0.16" stroke="${c3}" stroke-width="2.2"/>
          <path d="M 152 152 L 136 168 L 136 232 Q 136 244 148 244 L 212 244 Q 224 244 224 232 L 224 168 L 208 152 Z" fill="${c3}" fill-opacity="0.14" stroke="${c3}" stroke-width="2.4" stroke-dasharray="5 2.5" stroke-linejoin="round"/>
          <!-- Twine ribbon around jar neck -->
          <path d="M 148 150 L 212 150 M 180 150 L 166 168 M 180 150 L 194 168" stroke="${c0}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M 146 184 L 146 224" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round"/>
        </g>
        <g data-stitch="woven-wheel">
          ${wovenRose(176, 78, 19, c1)}
          ${wovenRose(132, 102, 16, c4)}
          ${wovenRose(222, 102, 16, c0)}
          ${variation !== "delicate" ? wovenRose(180, 118, 15, c1) : ""}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(102, 118, 15, c0, c1)}
          ${daisyFlower(258, 118, 15, c3, c0)}
          ${daisyFlower(152, 66, 13, c3, c4)}
          ${daisyFlower(206, 66, 13, c0, c1)}
        </g>
        <g data-stitch="french-knot">
          ${[
            [118, 84], [112, 92], [242, 84], [248, 92], [176, 48], [168, 54], [184, 54],
          ]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${i % 2 === 0 ? c0 : c1}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 9. LoveCrafts Style — Trailing Ivy & Fern Terrarium
  {
    id: "potted-houseplant-shelf",
    name: "Trailing Ivy & Fern Terrarium",
    subtitle: "Geometric glass terrarium filled with stitched ferns & succulents",
    category: "botanical",
    inspirationSource: "LoveCrafts Style",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Intermediate",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["backstitch", "feather", "satin", "lazy-daisy", "french-knot"],
    description:
      "Modern houseplant hoop featuring a faceted golden glass terrarium overflowing with feather-stitched ferns, satin succulents, and trailing ivy vines.",
    artisanTip:
      "Use crisp metallic gold backstitch for the geometric terrarium facets so the soft green botanical stitches pop cleanly inside.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <!-- Faceted geometric glass terrarium -->
          <polygon points="180,38 264,104 234,226 126,226 96,104" fill="#FFFFFF" fill-opacity="0.06" stroke="${c0}" stroke-width="2.6" stroke-linejoin="round"/>
          <polyline points="96,104 180,126 264,104" fill="none" stroke="${c0}" stroke-width="1.6" stroke-dasharray="4 3"/>
          <line x1="180" y1="38" x2="180" y2="126" stroke="${c0}" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="126" y1="226" x2="180" y2="126" stroke="${c0}" stroke-width="1.2" opacity="0.5"/>
          <line x1="234" y1="226" x2="180" y2="126" stroke="${c0}" stroke-width="1.2" opacity="0.5"/>
        </g>
        <g data-stitch="feather">
          <!-- Tall lush fern fronds inside terrarium -->
          <path d="M 154 202 Q 134 148 144 92" fill="none" stroke="${c2}" stroke-width="2.6" stroke-linecap="round"/>
          ${[110, 128, 146, 164, 182]
            .map(
              (y) =>
                `<path d="M 146 ${y} L 126 ${y - 10} M 146 ${y} L 164 ${y - 10}" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/>`
            )
            .join("")}
          <path d="M 206 202 Q 226 148 216 96" fill="none" stroke="${c3}" stroke-width="2.6" stroke-linecap="round"/>
          ${[114, 132, 150, 168, 186]
            .map(
              (y) =>
                `<path d="M 214 ${y} L 196 ${y - 10} M 214 ${y} L 234 ${y - 10}" stroke="${c3}" stroke-width="2.4" stroke-linecap="round"/>`
            )
            .join("")}
        </g>
        <g data-stitch="lazy-daisy">
          <!-- Rosette succulent center -->
          ${daisyFlower(180, 186, 22, c2, c0)}
          ${variation !== "delicate" ? daisyFlower(180, 186, 12, c3, c1) : ""}
        </g>
        <g data-stitch="satin">
          <!-- Terrarium pebble base + trailing leaves -->
          <ellipse cx="144" cy="214" rx="14" ry="7" fill="#64748B" opacity="0.8"/>
          <ellipse cx="180" cy="216" rx="18" ry="7" fill="#475569" opacity="0.85"/>
          <ellipse cx="216" cy="214" rx="14" ry="7" fill="#64748B" opacity="0.8"/>
          ${satinLeaf(94, 140, -52, c2, 0.8)}
          ${satinLeaf(266, 140, 52, c2, 0.8)}
        </g>
        <g data-stitch="french-knot">
          ${[
            [180, 82], [172, 90], [188, 90], [134, 206], [226, 206],
          ]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${c1}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 10. LoveCrafts Style — Velvet Pansy & Clover Trio
  {
    id: "pansy-violet-cluster",
    name: "Velvet Pansy & Clover Trio",
    subtitle: "Shaded long-short garden pansies with lucky clover leaves",
    category: "botanical",
    inspirationSource: "LoveCrafts Style",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Intermediate",
    recommendedPaletteId: "royal-peacock-zari",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["long-short", "satin", "stem", "french-knot", "bullion-rose"],
    description:
      "Inspired by LoveCrafts' pansy flower studies: three velvety two-toned pansies with whisker markings, clover foliage, and dainty coiled buds.",
    artisanTip:
      "Blend deep plum into pale lilac petals using long-and-short stitch, then add tiny contrasting center whiskers in a single strand.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      const pansy = (cx: number, cy: number, s: number, topCol: string, lowCol: string) => `
        <g transform="translate(${cx} ${cy}) scale(${s})">
          <ellipse cx="-16" cy="-16" rx="18" ry="16" fill="${topCol}" stroke="#FFFDF8" stroke-width="1"/>
          <ellipse cx="16" cy="-16" rx="18" ry="16" fill="${topCol}" stroke="#FFFDF8" stroke-width="1"/>
          <ellipse cx="-20" cy="4" rx="17" ry="14" fill="${lowCol}" stroke="#FFFDF8" stroke-width="1"/>
          <ellipse cx="20" cy="4" rx="17" ry="14" fill="${lowCol}" stroke="#FFFDF8" stroke-width="1"/>
          <ellipse cx="0" cy="18" rx="19" ry="16" fill="${lowCol}" stroke="#FFFDF8" stroke-width="1"/>
          <circle cx="0" cy="2" r="9" fill="${c0}"/>
          <path d="M 0 2 L -10 -4 M 0 2 L 10 -4 M 0 2 L 0 14 M 0 2 L -8 10 M 0 2 L 8 10" stroke="#1E1B2E" stroke-width="1.6" stroke-linecap="round"/>
        </g>
      `;
      return wrapPatternSvg(
        `
        <g data-stitch="stem">
          <path d="M 180 242 Q 178 188 180 132 M 180 232 Q 140 198 118 158 M 180 232 Q 220 198 242 158" fill="none" stroke="${c2}" stroke-width="3" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          ${satinLeaf(136, 212, -45, c2, 1.15)}
          ${satinLeaf(224, 212, 45, c2, 1.15)}
          ${satinLeaf(102, 184, -68, c2, 0.9)}
          ${satinLeaf(258, 184, 68, c2, 0.9)}
        </g>
        <g data-stitch="long-short">
          ${pansy(180, 108, 1.15, c1, c3)}
          ${pansy(114, 152, 0.86, c4, c0)}
          ${pansy(246, 152, 0.86, c3, c1)}
        </g>
        <g data-stitch="bullion-rose">
          ${variation !== "delicate" ? bullionRose(180, 194, 12, c4) : ""}
        </g>
        <g data-stitch="french-knot">
          ${[
            [180, 110], [114, 154], [246, 154], [148, 86], [212, 86],
          ]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${c0}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },
];
