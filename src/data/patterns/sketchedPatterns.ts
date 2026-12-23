import { PatternDesignTemplate } from "@/types/embroidery";
import {
  daisyFlower,
  getPaletteSlots,
  satinLeaf,
  wrapPatternSvg,
  wovenRose,
} from "@/data/patterns/svgHelpers";

/**
 * 12 Original Hand-Sketched & Continuous-Line Art Embroidery Patterns
 * Inspired by modern fine-line sketchbook embroidery: airy single-strand backstitch/split-stitch
 * contours, pencil cross-hatching texture, generous negative space, and delicate stitched floral pops.
 */
export const SKETCHED_PATTERNS: PatternDesignTemplate[] = [
  // 41. Continuous-Line Muse & Floral Crown
  {
    id: "sketch-woman-floral-profile",
    name: "Sketched Muse & Floral Crown",
    subtitle: "Continuous one-line portrait sketch blooming with wildflowers",
    category: "sketched",
    inspirationSource: "Sketched Art Studio",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Beginner",
    recommendedPaletteId: "classic-ivory-gold",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["backstitch", "split", "woven-wheel", "lazy-daisy", "french-knot"],
    description:
      "Minimalist continuous-line ink-sketch woman's profile rendered in fine 1-strand backstitch, crowned with a vibrant burst of hand-stitched wildflowers.",
    artisanTip:
      "Use a single strand of crisp ivory or charcoal floss in tiny backstitches so the profile flows like a fountain-pen sketch.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <!-- Continuous one-line portrait contour -->
          <path d="M 142 246 C 148 214, 150 198, 146 184 C 134 182, 126 174, 128 164 C 122 162, 122 154, 128 152 C 122 146, 114 140, 124 128 C 122 104, 134 78, 166 72 C 204 66, 224 94, 218 134 C 214 162, 198 186, 192 204 C 194 220, 206 234, 224 246" fill="none" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Delicate double sketch pass -->
          <path d="M 144 244 C 150 214, 152 198, 148 184 M 126 128 C 124 104, 136 80, 166 74" fill="none" stroke="${c0}" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="4 3" stroke-linecap="round"/>
          <!-- Closed eyelash & delicate collarbone -->
          <path d="M 134 126 Q 144 134 154 126" fill="none" stroke="#FFFDF8" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M 134 160 Q 142 164 146 160" fill="none" stroke="${c1}" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M 116 244 Q 146 226 178 242 Q 204 228 238 244" fill="none" stroke="#FFFDF8" stroke-opacity="0.7" stroke-width="1.5" stroke-dasharray="5 3"/>
        </g>
        <g data-stitch="split">
          <!-- Flowing sketched hair waves turning into botanical stems -->
          <path d="M 176 74 C 218 82, 236 122, 226 166 C 218 196, 234 214, 248 224" fill="none" stroke="${c0}" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M 162 72 C 198 54, 238 66, 254 96" fill="none" stroke="${c2}" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M 146 78 C 122 54, 96 64, 88 92" fill="none" stroke="${c2}" stroke-width="1.7" stroke-linecap="round"/>
        </g>
        <g data-stitch="woven-wheel">
          ${wovenRose(176, 66, 15, c1)}
          ${wovenRose(212, 80, 14, c4)}
          ${variation !== "delicate" ? wovenRose(144, 72, 12, c0) : ""}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(242, 102, 13, c3, c0)}
          ${daisyFlower(114, 78, 12, c0, c1)}
          ${daisyFlower(236, 144, 12, c1, c0)}
        </g>
        <g data-stitch="french-knot">
          ${[[160, 52], [196, 56], [230, 68], [254, 96], [88, 92], [248, 224]]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.1" fill="${i % 2 === 0 ? c0 : c3}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 42. Sketched Hands Holding Wildflowers
  {
    id: "sketch-hands-wildflowers",
    name: "Sketched Hands & Wildflowers",
    subtitle: "Fine ink-drawn hand cradling a vibrant wildflower bouquet",
    category: "sketched",
    inspirationSource: "Sketched Art Studio",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Intermediate",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "midnight-velvet",
    stitchIds: ["backstitch", "stem", "lazy-daisy", "woven-wheel", "french-knot"],
    description:
      "Expressive fine-line sketched hand gently clutching a gathered bundle of wildflowers, uniting graphic pen-drawing elegance with colorful embroidered petals.",
    artisanTip:
      "Stitch the hand outline in crisp 2-strand ivory backstitch and keep the fingers light so the colorful stems feel tucked naturally in the palm.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="stem">
          <path d="M 154 246 L 132 76 M 166 248 L 166 56 M 178 248 L 198 62 M 188 244 L 228 84 M 158 244 L 106 108" fill="none" stroke="${c2}" stroke-width="2.1" stroke-linecap="round"/>
        </g>
        <g data-stitch="backstitch">
          <!-- Delicate ink-sketched cradling hand & cuff -->
          <path d="M 96 218 C 122 204, 146 196, 174 196 C 194 196, 208 202, 214 210 C 218 216, 210 222, 198 220 L 172 216" fill="none" stroke="#FFFDF8" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 212 206 C 224 202, 232 210, 224 218 C 218 224, 204 226, 186 226" fill="none" stroke="#FFFDF8" stroke-width="2.1" stroke-linecap="round"/>
          <path d="M 218 220 C 226 224, 224 234, 210 236 C 194 238, 162 238, 134 234 L 96 242" fill="none" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Sketch shading lines on wrist -->
          <path d="M 104 224 L 122 218 M 108 232 L 128 226 M 162 198 Q 170 184 186 186 Q 196 188 192 198" fill="none" stroke="${c0}" stroke-opacity="0.65" stroke-width="1.3" stroke-dasharray="3 2.5"/>
        </g>
        <g data-stitch="woven-wheel">
          ${wovenRose(166, 66, 16, c1)}
          ${wovenRose(198, 76, 14, c4)}
          ${variation !== "delicate" ? wovenRose(136, 90, 13, c0) : ""}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(106, 108, 14, c3, c0)}
          ${daisyFlower(228, 84, 15, c0, c1)}
          ${daisyFlower(184, 118, 13, c1, c0)}
          ${daisyFlower(138, 132, 12, c3, c4)}
        </g>
        <g data-stitch="french-knot">
          ${[[146, 62], [186, 52], [218, 66], [116, 86], [242, 106], [166, 142]]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${i % 2 === 0 ? c0 : c1}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 43. One-Line Stretching Cat & Crescent
  {
    id: "sketch-stretching-cat",
    name: "One-Line Stretching Cat",
    subtitle: "Fluid single-stroke kitty silhouette with starry sparks",
    category: "sketched",
    inspirationSource: "Sketched Art Studio",
    inspirationUrl:
      "https://cutesycrafts.com/2018/10/20-free-embroidery-patterns.html",
    difficulty: "Beginner",
    recommendedPaletteId: "monochrome-charcoal-gold",
    recommendedFabricId: "royal-plum",
    stitchIds: ["backstitch", "split", "satin", "french-knot", "seed"],
    description:
      "Playful modern continuous-line cat mid-stretch with a high curling tail, minimalist pencil-hatch shading, and a delicate golden crescent above.",
    artisanTip:
      "Keep your stitches short around the cat's ears and arched spine so the single-line drawing stays effortlessly smooth.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <!-- Continuous one-line stretching cat -->
          <path d="M 78 214 L 116 214 C 132 194, 144 176, 154 166 C 148 158, 146 146, 150 134 L 144 114 L 160 126 C 168 124, 176 124, 182 126 L 194 112 L 194 134 C 202 146, 198 160, 188 168 C 206 154, 228 134, 248 134 C 266 134, 274 152, 268 176 L 264 214 L 246 214 L 250 176 C 236 176, 212 184, 194 198 L 182 214 L 166 214 L 172 192 C 154 196, 134 206, 118 214" fill="none" stroke="#FFFDF8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- High curling tail -->
          <path d="M 262 142 C 282 124, 294 94, 280 76 C 268 62, 248 76, 258 92" fill="none" stroke="#FFFDF8" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        <g data-stitch="split">
          <!-- Sketch-book secondary contour shadow & ground stroke -->
          <path d="M 64 222 Q 180 218 296 222" fill="none" stroke="${c0}" stroke-width="1.5" stroke-dasharray="8 4" stroke-linecap="round"/>
          <path d="M 158 144 Q 164 148 170 144 M 178 144 Q 184 148 190 144" fill="none" stroke="${c0}" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M 140 150 L 122 146 M 140 156 L 124 160 M 202 150 L 220 146 M 202 156 L 218 160" stroke="${c0}" stroke-width="1.2" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Minimalist golden crescent moon hovering above -->
          <path d="M 118 68 A 24 24 0 1 0 118 112 A 18 18 0 1 1 118 68 Z" fill="${c0}" stroke="#FFFDF8" stroke-width="1"/>
        </g>
        <g data-stitch="french-knot">
          <circle cx="174" cy="154" r="2.8" fill="${c1}"/>
          ${[[88, 76], [142, 64], [228, 74], [274, 54], [292, 118]]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3" fill="${i % 2 === 0 ? c0 : c3}"/>`)
            .join("")}
        </g>
        ${
          variation !== "delicate"
            ? `<g data-stitch="seed">
                ${[[208, 172, -18], [224, 166, -12], [240, 164, -8]]
                  .map(([x, y, rot]) => `<line x1="${x - 5}" y1="${y}" x2="${x + 5}" y2="${y}" transform="rotate(${rot} ${x} ${y})" stroke="${c0}" stroke-opacity="0.65" stroke-width="1.6" stroke-linecap="round"/>`)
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

  // 44. Line-Art Stag with Blooming Antlers
  {
    id: "sketch-floral-deer-antlers",
    name: "Sketched Stag & Floral Antlers",
    subtitle: "Delicate ink-line woodland deer with blooming wildflower antlers",
    category: "sketched",
    inspirationSource: "Sketched Art Studio",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Intermediate",
    recommendedPaletteId: "earthy-terracotta",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["backstitch", "stem", "lazy-daisy", "woven-wheel", "french-knot"],
    description:
      "A graceful double-exposure style line-art deer head with fine sketched contours and branching antlers bursting into stitched wildflowers.",
    artisanTip:
      "Stitch the deer face and branching antlers in warm charcoal or antique gold backstitch before scattering pastel petals across the tips.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <!-- Minimalist symmetrical sketched deer head -->
          <path d="M 180 236 L 154 202 L 146 154 L 116 138 L 144 134 L 158 122 L 202 122 L 216 134 L 244 138 L 214 154 L 206 202 Z" fill="none" stroke="#FFFDF8" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"/>
          <!-- Fine geometric pencil-sketch facial planes -->
          <path d="M 158 122 L 180 184 L 202 122 M 146 154 L 180 184 L 214 154 M 180 184 L 180 236 M 162 212 L 180 220 L 198 212" fill="none" stroke="${c0}" stroke-opacity="0.6" stroke-width="1.3" stroke-dasharray="4 2.5"/>
          <circle cx="162" cy="162" r="3.2" fill="#FFFDF8"/><circle cx="198" cy="162" r="3.2" fill="#FFFDF8"/>
        </g>
        <g data-stitch="stem">
          <!-- Branching woodland antlers -->
          <path d="M 164 122 C 148 92, 114 78, 86 58 M 136 96 L 128 62 M 114 82 L 94 94" fill="none" stroke="${c0}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M 196 122 C 212 92, 246 78, 274 58 M 224 96 L 232 62 M 246 82 L 266 94" fill="none" stroke="${c0}" stroke-width="2.6" stroke-linecap="round"/>
        </g>
        <g data-stitch="woven-wheel">
          ${wovenRose(126, 70, 14, c1)}
          ${wovenRose(234, 70, 14, c4)}
          ${variation !== "delicate" ? wovenRose(180, 118, 12, c0) : ""}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(90, 62, 13, c0, c1)}
          ${daisyFlower(270, 62, 13, c3, c0)}
          ${daisyFlower(102, 96, 11, c2, c0)}
          ${daisyFlower(258, 96, 11, c2, c0)}
        </g>
        <g data-stitch="french-knot">
          ${[[150, 92], [210, 92], [110, 52], [250, 52], [180, 232]]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${i % 2 === 0 ? c0 : c1}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 45. Ink-Sketched Alpine Peaks & River
  {
    id: "sketch-mountain-river-sun",
    name: "Sketched Alpine Peaks & River",
    subtitle: "Fine-line mountain landscape with stitched sunrise & pines",
    category: "sketched",
    inspirationSource: "Sketched Art Studio",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Beginner",
    recommendedPaletteId: "earthy-terracotta",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["backstitch", "satin", "feather", "kantha", "french-knot"],
    description:
      "A hand-drawn travel sketchbook landscape framed in a crisp circular hoop: cross-hatched alpine ridges, a winding river, tiny pine trees, and a golden sun.",
    artisanTip:
      "Use fine directional backstitch hatch strokes on the right slope of each peak to create authentic ink-illustration shading.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <!-- Sketch hoop horizon frame -->
          <circle cx="180" cy="140" r="96" fill="none" stroke="${c0}" stroke-width="2" stroke-dasharray="6 3"/>
          <!-- Layered sketched mountain peaks -->
          <polyline points="88,162 142,88 188,154 226,102 272,162" fill="none" stroke="#FFFDF8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
          <!-- Ink cross-hatching shadow strokes on slopes -->
          <path d="M 142 88 L 154 156 M 148 106 L 166 132 M 154 122 L 174 146 M 226 102 L 236 160 M 232 118 L 250 144" stroke="${c0}" stroke-opacity="0.72" stroke-width="1.3" stroke-linecap="round"/>
          <!-- Snowcap outlines -->
          <polyline points="128,108 142,116 156,108" fill="none" stroke="#FFFDF8" stroke-width="1.6"/>
          <polyline points="214,118 226,125 238,118" fill="none" stroke="#FFFDF8" stroke-width="1.6"/>
        </g>
        <g data-stitch="satin">
          <!-- Radiant rising sun -->
          <circle cx="192" cy="78" r="18" fill="${c4}" stroke="${c0}" stroke-width="1.6"/>
        </g>
        <g data-stitch="kantha">
          <!-- Winding river & sky ripples -->
          <path d="M 180 156 C 148 172, 214 186, 162 212 C 148 220, 156 230, 178 234" fill="none" stroke="${c3}" stroke-width="4.2" stroke-dasharray="7 3" stroke-linecap="round"/>
          <path d="M 110 74 L 138 74 M 224 72 L 250 72" stroke="${c0}" stroke-width="1.6" stroke-dasharray="5 3" stroke-linecap="round"/>
        </g>
        <g data-stitch="feather">
          <!-- Miniature woodland pine trees -->
          ${[[114, 194], [134, 204], [226, 196], [246, 188]]
            .map(([x, y]) => `<path d="M ${x} ${y} L ${x} ${y - 26} M ${x} ${y - 22} L ${x - 7} ${y - 14} M ${x} ${y - 22} L ${x + 7} ${y - 14} M ${x} ${y - 14} L ${x - 9} ${y - 6} M ${x} ${y - 14} L ${x + 9} ${y - 6}" stroke="${c2}" stroke-width="2" stroke-linecap="round"/>`)
            .join("")}
        </g>
        ${
          variation !== "delicate"
            ? `<g data-stitch="french-knot">
                ${[[166, 60], [220, 62], [116, 98], [254, 114]]
                  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.8" fill="${c1}"/>`)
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

  // 46. Sketched Teacup & Blooming Steam
  {
    id: "sketch-teacup-blooming-steam",
    name: "Sketched Teacup & Floral Steam",
    subtitle: "Hand-sketched porcelain cup steaming with colorful blooms",
    category: "sketched",
    inspirationSource: "Sketched Art Studio",
    inspirationUrl:
      "https://cutesycrafts.com/2018/10/20-free-embroidery-patterns.html",
    difficulty: "Beginner",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "royal-plum",
    stitchIds: ["backstitch", "stem", "lazy-daisy", "woven-wheel", "french-knot"],
    description:
      "Cozy hand-sketched vintage teacup & saucer with curling steam tendrils that blossom into stitched daisies, roses, and lavender buds.",
    artisanTip:
      "Outline the porcelain teacup with crisp 2-strand backstitch and keep the rising steam curls light so the floating flowers feel weightless.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <!-- Hand-sketched vintage teacup & saucer -->
          <ellipse cx="176" cy="154" rx="54" ry="12" fill="none" stroke="#FFFDF8" stroke-width="2.2"/>
          <path d="M 122 154 C 122 204, 146 222, 176 222 C 206 222, 230 204, 230 154" fill="#FFFDF8" fill-opacity="0.06" stroke="#FFFDF8" stroke-width="2.3"/>
          <!-- Curled teacup handle -->
          <path d="M 228 164 C 254 162, 256 196, 224 202" fill="none" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Saucer dish -->
          <path d="M 102 224 Q 176 244 250 224" fill="none" stroke="${c0}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M 118 220 Q 176 234 234 220" fill="none" stroke="#FFFDF8" stroke-opacity="0.7" stroke-width="1.4" stroke-dasharray="4 3"/>
          <!-- Sketch hatch shading on cup -->
          <path d="M 134 174 Q 138 194 148 208 M 142 178 Q 146 194 154 204" fill="none" stroke="${c0}" stroke-opacity="0.55" stroke-width="1.2"/>
        </g>
        <g data-stitch="stem">
          <!-- Curling aromatic steam tendrils -->
          <path d="M 156 146 C 142 122, 166 102, 148 76 M 178 144 C 194 116, 166 94, 184 58 M 198 146 C 216 124, 198 102, 218 78" fill="none" stroke="${c2}" stroke-width="2" stroke-dasharray="5 3" stroke-linecap="round"/>
        </g>
        <g data-stitch="woven-wheel">
          ${wovenRose(182, 66, 16, c1)}
          ${variation !== "delicate" ? wovenRose(146, 86, 13, c4) : ""}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(218, 82, 14, c0, c1)}
          ${daisyFlower(130, 114, 12, c3, c0)}
          ${daisyFlower(176, 188, 12, c0, c1)}
        </g>
        <g data-stitch="french-knot">
          ${[[164, 108], [198, 114], [160, 52], [204, 56], [234, 114]]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${i % 2 === 0 ? c0 : c3}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 47. Sketched Open Book & Wildflower Garden
  {
    id: "sketch-open-book-garden",
    name: "Sketched Storybook & Garden",
    subtitle: "Hand-drawn open book sprouting blooming botanical stems",
    category: "sketched",
    inspirationSource: "Sketched Art Studio",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Beginner",
    recommendedPaletteId: "classic-ivory-gold",
    recommendedFabricId: "emerald-silk",
    stitchIds: ["backstitch", "stem", "lazy-daisy", "satin", "french-knot"],
    description:
      "A booklover's sketched open novel outlined in crisp pen-line backstitch, with lively wildflower stems and butterflies rising from the center spine.",
    artisanTip:
      "Keep the fanned book page lines light in 1-strand cream backstitch so the colorful garden feels magical and dimensional.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <!-- Open sketched book pages & spine -->
          <path d="M 180 228 C 148 214, 108 214, 74 224 L 84 168 C 116 158, 152 162, 180 176 C 208 162, 244 158, 276 168 L 286 224 C 252 214, 212 214, 180 228 Z" fill="#FFFDF8" fill-opacity="0.06" stroke="#FFFDF8" stroke-width="2.3" stroke-linejoin="round"/>
          <line x1="180" y1="176" x2="180" y2="228" stroke="${c0}" stroke-width="2.2"/>
          <!-- Sketched page text lines -->
          <path d="M 96 184 Q 130 178 164 188 M 94 198 Q 130 192 164 202 M 196 188 Q 230 178 264 184 M 196 202 Q 230 192 266 198" fill="none" stroke="#FFFDF8" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="4 3"/>
        </g>
        <g data-stitch="stem">
          <path d="M 180 176 Q 178 118 180 56 M 178 174 Q 148 122 122 76 M 182 174 Q 212 122 238 76 M 176 174 Q 126 138 94 114 M 184 174 Q 234 138 266 114" fill="none" stroke="${c2}" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          ${satinLeaf(148, 132, -38, c2, 0.85)}
          ${satinLeaf(212, 132, 38, c2, 0.85)}
          ${satinLeaf(162, 102, -24, c2, 0.78)}
          ${satinLeaf(198, 102, 24, c2, 0.78)}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(180, 58, 16, c1, c0)}
          ${daisyFlower(122, 76, 14, c0, c4)}
          ${daisyFlower(238, 76, 14, c3, c0)}
          ${variation !== "delicate" ? daisyFlower(94, 114, 12, c4, c0) + daisyFlower(266, 114, 12, c1, c0) : ""}
        </g>
        <g data-stitch="french-knot">
          ${[[154, 68], [206, 68], [138, 98], [222, 98], [180, 94]]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${i % 2 === 0 ? c0 : c3}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 48. Continuous-Line Swallow & Olive Twig
  {
    id: "sketch-swallow-olive-branch",
    name: "Sketched Swallow & Olive Twig",
    subtitle: "Fine-line soaring swallow carrying a stitched olive sprig",
    category: "sketched",
    inspirationSource: "Sketched Art Studio",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Beginner",
    recommendedPaletteId: "classic-ivory-gold",
    recommendedFabricId: "indigo-denim",
    stitchIds: ["backstitch", "split", "satin", "stem", "french-knot"],
    description:
      "Graceful ink-drawn swallow in mid-flight rendered in airy continuous line art, carrying a delicate green olive twig in its beak.",
    artisanTip:
      "This minimalist sketched bird looks extraordinary on a dress shoulder, shirt collar, or denim jacket chest pocket.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <!-- Graceful continuous-line soaring swallow -->
          <path d="M 68 188 L 128 148 C 110 112, 94 74, 118 56 C 144 68, 162 96, 174 114 C 190 104, 212 98, 232 104 L 250 102 L 236 114 C 228 134, 204 156, 168 164 L 116 218 L 138 162 L 68 188 Z" fill="#FFFDF8" fill-opacity="0.06" stroke="#FFFDF8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
          <!-- Back wing sketch outline -->
          <path d="M 164 106 C 176 74, 198 54, 214 58 C 208 82, 194 98, 182 108" fill="none" stroke="${c0}" stroke-width="2" stroke-linecap="round"/>
        </g>
        <g data-stitch="split">
          <!-- Pen-sketch wing feather lines -->
          <path d="M 122 86 L 154 116 M 116 104 L 146 126 M 186 78 L 178 102" stroke="${c0}" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round"/>
        </g>
        <g data-stitch="stem">
          <!-- Delicate olive branch carried in beak -->
          <path d="M 244 106 C 264 118, 282 146, 294 180 M 244 106 Q 268 92 292 84" fill="none" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          ${satinLeaf(272, 134, 48, c2, 0.85)}
          ${satinLeaf(260, 152, -32, c2, 0.82)}
          ${satinLeaf(282, 160, 56, c2, 0.8)}
          ${satinLeaf(276, 92, 22, c2, 0.78)}
        </g>
        <g data-stitch="french-knot">
          <circle cx="224" cy="110" r="2.8" fill="${c0}"/>
          ${variation !== "delicate"
            ? [[268, 120], [286, 146], [286, 86], [92, 128]]
                .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${i % 2 === 0 ? c1 : c3}"/>`)
                .join("")
            : ""}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 49. Sketched Ballerina & Stitched Floral Tutu
  {
    id: "sketch-ballerina-petal-skirt",
    name: "Sketched Ballerina & Petal Tutu",
    subtitle: "Delicate ink-line dancer wearing a blooming floral skirt",
    category: "sketched",
    inspirationSource: "Sketched Art Studio",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Intermediate",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "midnight-velvet",
    stitchIds: ["backstitch", "woven-wheel", "lazy-daisy", "satin", "french-knot"],
    description:
      "Fashion-illustration style sketched ballerina on pointe with flowing ink arms and a dimensional 3D skirt stitched from roses and silk petals.",
    artisanTip:
      "Stitch the ballerina figure in fine 1-strand champagne thread, then pack her tutu waist densely with woven-wheel roses and lazy-daisy ruffles.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <!-- Fashion-sketch ballerina posture -->
          <circle cx="180" cy="64" r="11" fill="none" stroke="#FFFDF8" stroke-width="2.1"/>
          <circle cx="188" cy="54" r="4.5" fill="none" stroke="${c0}" stroke-width="1.6"/>
          <!-- Graceful raised arms -->
          <path d="M 172 90 C 146 78, 128 54, 142 36 M 188 90 C 216 78, 232 52, 218 36" fill="none" stroke="#FFFDF8" stroke-width="2.1" stroke-linecap="round"/>
          <!-- Slender bodice & pointe legs -->
          <path d="M 172 88 L 174 128 L 186 128 L 188 88 Z" fill="${c1}" fill-opacity="0.22" stroke="#FFFDF8" stroke-width="1.8"/>
          <path d="M 174 164 L 166 244 M 186 164 L 214 232" fill="none" stroke="#FFFDF8" stroke-width="2.1" stroke-linecap="round"/>
          <!-- Pointe shoe ribbons -->
          <path d="M 164 230 L 170 236 M 204 218 L 212 224" stroke="${c1}" stroke-width="1.8"/>
        </g>
        <g data-stitch="satin">
          <!-- Translucent layered skirt tulle lines -->
          <path d="M 172 128 C 134 134, 114 156, 122 168 Q 180 184 238 168 C 246 156, 226 134, 188 128 Z" fill="${c1}" fill-opacity="0.24" stroke="${c0}" stroke-width="1.5" stroke-dasharray="4 2.5"/>
        </g>
        <g data-stitch="woven-wheel">
          ${wovenRose(180, 146, 14, c1)}
          ${wovenRose(152, 152, 13, c4)}
          ${wovenRose(208, 152, 13, c3)}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(132, 158, 12, c0, c1)}
          ${daisyFlower(228, 158, 12, c0, c1)}
          ${variation !== "delicate" ? daisyFlower(166, 166, 11, c2, c0) + daisyFlower(194, 166, 11, c2, c0) : ""}
        </g>
        <g data-stitch="french-knot">
          ${[[114, 144], [246, 144], [140, 178], [220, 178], [180, 184]]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${c0}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 50. Pen-Sketch Twin Koi & Water Ripples
  {
    id: "sketch-koi-yinyang-pond",
    name: "Sketched Twin Koi & Ripples",
    subtitle: "Flowing ink-drawn koi circling in delicate pond ripples",
    category: "sketched",
    inspirationSource: "Sketched Art Studio",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Intermediate",
    recommendedPaletteId: "vibrant-festive-marigold",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["backstitch", "kantha", "satin", "split", "french-knot"],
    description:
      "Harmonious yin-yang pair of hand-sketched koi fish gliding around concentric Kantha water ripples with minimal coral and gold fin accents.",
    artisanTip:
      "Keep the koi bodies as crisp sketchy outlines and add only selective splashes of coral and gold satin stitch for authentic sumi-e elegance.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="kantha">
          <circle cx="180" cy="140" r="96" fill="none" stroke="${c3}" stroke-opacity="0.55" stroke-width="1.6" stroke-dasharray="8 6"/>
          <circle cx="180" cy="140" r="68" fill="none" stroke="${c3}" stroke-opacity="0.4" stroke-width="1.3" stroke-dasharray="6 7"/>
        </g>
        <g data-stitch="backstitch">
          <!-- Upper swirling sketched koi -->
          <path d="M 118 118 C 134 74, 198 68, 232 96 C 244 106, 250 120, 240 126 C 218 118, 192 98, 152 112 C 134 118, 124 134, 108 144 C 102 128, 106 112, 118 118 Z" fill="#FFFDF8" fill-opacity="0.08" stroke="#FFFDF8" stroke-width="2.3" stroke-linejoin="round"/>
          <!-- Lower mirrored sketched koi -->
          <path d="M 242 162 C 226 206, 162 212, 128 184 C 116 174, 110 160, 120 154 C 142 162, 168 182, 208 168 C 226 162, 236 146, 252 136 C 258 152, 254 168, 242 162 Z" fill="#FFFDF8" fill-opacity="0.08" stroke="#FFFDF8" stroke-width="2.3" stroke-linejoin="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Selective coral & gold ink-wash koi markings -->
          <ellipse cx="186" cy="92" rx="16" ry="8" transform="rotate(14 186 92)" fill="${c4}" opacity="0.9"/>
          <ellipse cx="152" cy="96" rx="10" ry="6" transform="rotate(-18 152 96)" fill="${c1}" opacity="0.85"/>
          <ellipse cx="174" cy="188" rx="16" ry="8" transform="rotate(14 174 188)" fill="${c0}" opacity="0.9"/>
          <ellipse cx="208" cy="184" rx="10" ry="6" transform="rotate(-18 208 184)" fill="${c4}" opacity="0.85"/>
        </g>
        <g data-stitch="split">
          <!-- Flowing sketched pectoral fins -->
          <path d="M 196 108 Q 204 128 184 134 M 164 172 Q 156 152 176 146" fill="none" stroke="${c0}" stroke-width="1.8" stroke-linecap="round"/>
        </g>
        <g data-stitch="french-knot">
          <circle cx="228" cy="108" r="2.6" fill="#FFFDF8"/>
          <circle cx="132" cy="172" r="2.6" fill="#FFFDF8"/>
          ${variation !== "delicate"
            ? [[180, 140], [168, 134], [192, 146], [96, 98], [264, 182]]
                .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.8" fill="${c3}"/>`)
                .join("")
            : ""}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 51. Sketched Arched Window & Climbing Roses
  {
    id: "sketch-parisian-rose-arch",
    name: "Sketched Rose Archway Window",
    subtitle: "Architectural pen-sketch window draped in climbing roses",
    category: "sketched",
    inspirationSource: "Sketched Art Studio",
    inspirationUrl:
      "https://www.antiquepatternlibrary.org/html/warm/embroid.htm",
    difficulty: "Intermediate",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "royal-plum",
    stitchIds: ["backstitch", "stem", "woven-wheel", "satin", "french-knot"],
    description:
      "A romantic architectural pen-sketch arched window with delicate muntin panes, draped asymmetrically in climbing stitched garden roses.",
    artisanTip:
      "Use a ruler and water-soluble pen to trace the crisp vertical window mullions so your climbing roses pop organically over straight lines.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <!-- Architectural arched window frame -->
          <path d="M 118 236 L 118 122 A 62 62 0 0 1 242 122 L 242 236 Z" fill="#FFFDF8" fill-opacity="0.05" stroke="#FFFDF8" stroke-width="2.4"/>
          <path d="M 128 228 L 128 122 A 52 52 0 0 1 232 122 L 232 228 Z" fill="none" stroke="${c0}" stroke-width="1.4" stroke-dasharray="5 2.5"/>
          <!-- Window panes & sill -->
          <line x1="180" y1="70" x2="180" y2="228" stroke="#FFFDF8" stroke-opacity="0.7" stroke-width="1.6"/>
          <line x1="128" y1="122" x2="232" y2="122" stroke="#FFFDF8" stroke-opacity="0.7" stroke-width="1.6"/>
          <line x1="128" y1="174" x2="232" y2="174" stroke="#FFFDF8" stroke-opacity="0.7" stroke-width="1.6"/>
          <rect x="106" y="236" width="148" height="10" rx="2" fill="none" stroke="${c0}" stroke-width="2"/>
        </g>
        <g data-stitch="stem">
          <!-- Climbing rose vine curling across arch -->
          <path d="M 110 232 C 94 176, 98 106, 146 66 C 178 42, 224 54, 248 92" fill="none" stroke="${c2}" stroke-width="2.8" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          ${satinLeaf(104, 178, -56, c2, 0.9)}
          ${satinLeaf(112, 112, -32, c2, 0.9)}
          ${satinLeaf(186, 52, 16, c2, 0.85)}
          ${satinLeaf(244, 98, 44, c2, 0.85)}
        </g>
        <g data-stitch="woven-wheel">
          ${wovenRose(114, 142, 14, c1)}
          ${wovenRose(144, 68, 16, c4)}
          ${wovenRose(216, 66, 15, c1)}
          ${variation !== "delicate" ? wovenRose(242, 118, 13, c0) : ""}
        </g>
        <g data-stitch="french-knot">
          ${[[96, 158], [126, 88], [176, 48], [238, 82], [254, 132]]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${i % 2 === 0 ? c0 : c3}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 52. One-Line Graceful Swan & Lotus
  {
    id: "sketch-swan-lotus-line",
    name: "One-Line Swan & Floating Lotus",
    subtitle: "Minimalist unbroken contour swan gliding past a pink lotus",
    category: "sketched",
    inspirationSource: "Sketched Art Studio",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Beginner",
    recommendedPaletteId: "classic-ivory-gold",
    recommendedFabricId: "peacock-silk",
    stitchIds: ["backstitch", "stem", "satin", "kantha", "french-knot"],
    description:
      "Ultra-chic single-line contour swan gliding gracefully across sketched water ripples beside a stitched blooming pink lotus.",
    artisanTip:
      "Stitch the swan's sweeping neck in 2-strand pearl-white stem stitch for luminous sculptural sheen on dark silk.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <!-- Continuous one-line swan silhouette -->
          <path d="M 74 202 C 94 202, 118 198, 158 196 C 194 194, 212 178, 206 154 C 200 132, 168 122, 146 134 C 132 122, 108 124, 96 146 C 84 166, 88 188, 110 196" fill="#FFFDF8" fill-opacity="0.06" stroke="#FFFDF8" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Sweeping swan neck & crown -->
          <path d="M 188 184 C 206 156, 218 118, 204 82 C 196 62, 224 52, 234 68 L 246 74 L 234 80 C 228 84, 222 80, 218 88 C 216 112, 222 146, 206 176" fill="none" stroke="#FFFDF8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Feather arch sketch lines -->
          <path d="M 116 156 Q 146 144 176 156 M 112 172 Q 146 160 182 172" fill="none" stroke="${c0}" stroke-opacity="0.7" stroke-width="1.4" stroke-dasharray="5 3"/>
        </g>
        <g data-stitch="kantha">
          <path d="M 64 212 Q 124 204 184 212 Q 244 220 296 212" fill="none" stroke="${c3}" stroke-width="2" stroke-dasharray="8 4" stroke-linecap="round"/>
          <path d="M 96 226 Q 168 218 242 226" fill="none" stroke="${c0}" stroke-opacity="0.65" stroke-width="1.5" stroke-dasharray="6 5" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Floating stitched lotus beside swan -->
          <g transform="translate(262 194)">
            <path d="M 0 10 C -20 4, -22 -14, -8 -18 C -2 -8, 0 0, 0 10 Z" fill="${c1}" stroke="${c0}" stroke-width="1"/>
            <path d="M 0 10 C 20 4, 22 -14, 8 -18 C 2 -8, 0 0, 0 10 Z" fill="${c1}" stroke="${c0}" stroke-width="1"/>
            <path d="M 0 10 C -10 -4, -8 -20, 0 -26 C 8 -20, 10 -4, 0 10 Z" fill="${c0}" stroke="#FFFDF8" stroke-width="1"/>
            <ellipse cx="0" cy="12" rx="22" ry="5" fill="${c2}" opacity="0.85"/>
          </g>
        </g>
        <g data-stitch="stem">
          ${variation !== "delicate"
            ? `<path d="M 218 52 L 222 42 L 226 52 L 232 46 L 230 56 L 214 56 Z" fill="${c0}"/>`
            : ""}
        </g>
        <g data-stitch="french-knot">
          <circle cx="226" cy="68" r="2.3" fill="${c0}"/>
          <circle cx="262" cy="196" r="3" fill="${c0}"/>
        </g>
        `,
        variation,
        colors
      );
    },
  },
];
