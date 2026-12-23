import { PatternDesignTemplate } from "@/types/embroidery";
import {
  bullionRose,
  daisyFlower,
  getPaletteSlots,
  satinLeaf,
  wrapPatternSvg,
} from "@/data/patterns/svgHelpers";

/**
 * 10 Original Offline Antique, Heirloom & Celestial Embroidery Patterns
 * Inspired by Antique Pattern Library (Victorian/Edwardian/Art Nouveau), LoveCrafts, and DMC.
 */
export const ANTIQUE_CELESTIAL_PATTERNS: PatternDesignTemplate[] = [
  // 31. Antique Pattern Library Style
  {
    id: "victorian-rose-scroll",
    name: "Victorian Heirloom Rose & Scroll",
    subtitle: "19th-century scalloped scrollwork & silk rosebuds",
    category: "antique",
    inspirationSource: "Antique Pattern Library Style",
    inspirationUrl: "https://www.antiquepatternlibrary.org/html/warm/embroid.htm",
    difficulty: "Artisan",
    recommendedPaletteId: "classic-ivory-gold",
    recommendedFabricId: "royal-plum",
    stitchIds: ["backstitch", "bullion-rose", "satin", "blanket", "seed"],
    description:
      "Sculpted 19th-century bullion rosebuds nestled inside symmetrical Richelieu scrollwork and heirloom scalloped edging.",
    artisanTip:
      "Use crisp ivory or metallic gold thread for the filigree scrolls and soft blush silk for the dimensional bullion rosebuds.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="blanket">
          <path d="M 78 164 Q 98 192 124 188 Q 148 214 180 206 Q 212 214 236 188 Q 262 192 282 164" fill="none" stroke="${c0}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M 86 168 Q 130 204 180 200 Q 230 204 274 168" fill="none" stroke="${c0}" stroke-width="7.5" stroke-dasharray="1.8 6.5" opacity="0.85"/>
        </g>
        <g data-stitch="backstitch">
          <path d="M 180 186 C 142 186, 108 164, 96 132 C 88 110, 106 90, 128 96 C 146 100, 152 122, 138 134" fill="none" stroke="${c0}" stroke-width="2.5" stroke-dasharray="5 2" stroke-linecap="round"/>
          <path d="M 180 186 C 218 186, 252 164, 264 132 C 272 110, 254 90, 232 96 C 214 100, 208 122, 222 134" fill="none" stroke="${c0}" stroke-width="2.5" stroke-dasharray="5 2" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          ${satinLeaf(144, 124, -40, c2, 1)}
          ${satinLeaf(216, 124, 40, c2, 1)}
          ${satinLeaf(154, 162, -25, c2, 0.9)}
          ${satinLeaf(206, 162, 25, c2, 0.9)}
          ${satinLeaf(180, 62, 0, c2, 1)}
        </g>
        <g data-stitch="bullion-rose">
          ${bullionRose(180, 122, 22, c1)}
          ${bullionRose(132, 112, 14, c3)}
          ${bullionRose(228, 112, 14, c3)}
        </g>
        <g data-stitch="seed">
          ${[
            [164, 92, -20], [196, 92, 20], [160, 146, 25], [200, 146, -25],
            ...(variation !== "delicate" ? [[108, 152, 40], [252, 152, -40]] : []),
          ]
            .map(([x, y, rot]) => `<line x1="${x - 4}" y1="${y}" x2="${x + 4}" y2="${y}" transform="rotate(${rot} ${x} ${y})" stroke="${c0}" stroke-width="2.2" stroke-linecap="round"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 32. Antique Pattern Library Style
  {
    id: "art-nouveau-peacock",
    name: "Art Nouveau Peacock Plume",
    subtitle: "Gleaming shisha mirror eye with zari gold plumage",
    category: "antique",
    inspirationSource: "Antique Pattern Library Style",
    inspirationUrl: "https://www.antiquepatternlibrary.org/html/warm/embroid.htm",
    difficulty: "Artisan",
    recommendedPaletteId: "royal-peacock-zari",
    recommendedFabricId: "peacock-silk",
    stitchIds: ["shisha", "long-short", "feather", "chain", "french-knot"],
    description:
      "An opulent Art Nouveau peacock feather crest pairing a gleaming mirror-work eye with shaded turquoise plumage and sinuous zari gold stems.",
    artisanTip:
      "Anchor the center mirror first, then work concentric rings of emerald, sapphire, and metallic gold radiating outward.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      const barbAngles = [-72, -56, -40, -24, -10, 10, 24, 40, 56, 72];
      return wrapPatternSvg(
        `
        <g data-stitch="chain">
          <path d="M 180 250 C 170 206, 192 172, 180 128" fill="none" stroke="${c0}" stroke-width="4" stroke-dasharray="6 3" stroke-linecap="round"/>
          <path d="M 180 218 C 142 204, 124 184, 118 162 M 180 218 C 218 204, 236 184, 242 162" fill="none" stroke="${c0}" stroke-width="2.2" stroke-dasharray="5 3" stroke-linecap="round"/>
        </g>
        <g data-stitch="feather">
          ${barbAngles
            .map((deg) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              const x1 = (180 + Math.cos(rad) * 38).toFixed(1);
              const y1 = (118 + Math.sin(rad) * 44).toFixed(1);
              const x2 = (180 + Math.cos(rad) * 96).toFixed(1);
              const y2 = (118 + Math.sin(rad) * 86).toFixed(1);
              return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c2}" stroke-width="2.6" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="3.4" fill="${c0}"/>`;
            })
            .join("")}
        </g>
        <g data-stitch="long-short">
          <ellipse cx="180" cy="116" rx="54" ry="64" fill="${c2}" fill-opacity="0.34" stroke="${c0}" stroke-width="2.4" stroke-dasharray="6 3"/>
          <ellipse cx="180" cy="114" rx="40" ry="48" fill="${c3}" fill-opacity="0.72" stroke="${c0}" stroke-width="2"/>
          <ellipse cx="180" cy="112" rx="26" ry="32" fill="${c1}" fill-opacity="0.88" stroke="${c0}" stroke-width="1.8"/>
        </g>
        <g data-stitch="shisha">
          <circle cx="180" cy="110" r="16" fill="url(#patMirror)" stroke="${c0}" stroke-width="3"/>
          <path d="M 171 106 L 184 98 L 188 103 L 175 114 Z" fill="#FFFFFF" opacity="0.8"/>
        </g>
        <g data-stitch="french-knot">
          ${[
            [118, 162], [242, 162], [140, 198], [220, 198],
            ...(variation !== "delicate" ? [[104, 126], [256, 126]] : []),
          ]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4" fill="${i % 2 === 0 ? c0 : c4}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 33. Antique Pattern Library Style
  {
    id: "heirloom-monogram-crest",
    name: "Heirloom Floral Crest & Ribbon",
    subtitle: "Antique oval garland tied with a silk satin bow",
    category: "antique",
    inspirationSource: "Antique Pattern Library Style",
    inspirationUrl: "https://www.antiquepatternlibrary.org/html/warm/embroid.htm",
    difficulty: "Intermediate",
    recommendedPaletteId: "classic-ivory-gold",
    recommendedFabricId: "emerald-silk",
    stitchIds: ["herringbone", "satin", "lazy-daisy", "backstitch", "french-knot"],
    description:
      "An Edwardian bridal oval laurel garland laced with delicate herringbone leaves, dainty blossoms, and a trailing satin ribbon bow.",
    artisanTip:
      "Stitch the satin ribbon bow last so its crisp loops overlap cleanly over the base of the laurel branches.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <ellipse cx="180" cy="132" rx="78" ry="88" fill="none" stroke="${c0}" stroke-width="2.2" stroke-dasharray="5 2.5"/>
          <ellipse cx="180" cy="132" rx="68" ry="78" fill="none" stroke="${c0}" stroke-width="1.3" stroke-dasharray="3 4" opacity="0.72"/>
        </g>
        <g data-stitch="herringbone">
          ${[-52, -26, 0, 26, 52]
            .map((dy) => {
              const y = 132 + dy;
              const dx = Math.round(Math.sqrt(Math.max(0, 1 - (dy / 88) ** 2)) * 78);
              return `<path d="M ${180 - dx} ${y} L ${180 - dx - 14} ${y - 10} M ${180 - dx} ${y} L ${180 - dx + 12} ${y - 10} M ${180 + dx} ${y} L ${180 + dx + 14} ${y - 10} M ${180 + dx} ${y} L ${180 + dx - 12} ${y - 10}" stroke="${c2}" stroke-width="2.8" stroke-linecap="round"/>`;
            })
            .join("")}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(180, 44, 15, c1, c0)}
          ${daisyFlower(142, 54, 12, c3, c0)}
          ${daisyFlower(218, 54, 12, c3, c0)}
          ${variation !== "delicate" ? daisyFlower(180, 132, 22, c0, c1) : ""}
        </g>
        <g data-stitch="satin">
          <path d="M 180 218 C 154 202, 134 214, 144 232 C 154 244, 172 232, 180 222 Z" fill="${c1}" stroke="${c0}" stroke-width="1.4"/>
          <path d="M 180 218 C 206 202, 226 214, 216 232 C 206 244, 188 232, 180 222 Z" fill="${c1}" stroke="${c0}" stroke-width="1.4"/>
          <path d="M 176 224 Q 162 246 146 258 M 184 224 Q 198 246 214 258" fill="none" stroke="${c1}" stroke-width="4.8" stroke-linecap="round"/>
          <circle cx="180" cy="220" r="6" fill="${c0}"/>
        </g>
        <g data-stitch="french-knot">
          ${[[102, 132], [258, 132], [116, 86], [244, 86], [116, 178], [244, 178]]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c0}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 34. Antique Pattern Library Style — Art Nouveau Tall Iris & Whip-Lash Curve
  {
    id: "art-nouveau-iris",
    name: "Art Nouveau Silk Iris & Curves",
    subtitle: "Graceful Belle Époque tall iris with sinuous gold frame",
    category: "antique",
    inspirationSource: "Antique Pattern Library Style",
    inspirationUrl: "https://www.antiquepatternlibrary.org/html/warm/embroid.htm",
    difficulty: "Artisan",
    recommendedPaletteId: "royal-peacock-zari",
    recommendedFabricId: "midnight-velvet",
    stitchIds: ["long-short", "stem", "satin", "backstitch", "french-knot"],
    description:
      "Inspired by 1900s Belle Époque silk embroidery plates: a tall shaded iris bloom rising from sword-shaped leaves inside an Art Nouveau whip-lash arch.",
    artisanTip:
      "Shade each iris fall petal from deep violet at the base to bright gold-tipped beards using long-and-short stitch.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <!-- Art Nouveau sinuous whiplash arch -->
          <path d="M 96 244 C 82 178, 102 64, 180 34 C 258 64, 278 178, 264 244" fill="none" stroke="${c0}" stroke-width="2.4" stroke-dasharray="6 2.5" stroke-linecap="round"/>
          <path d="M 114 236 C 102 184, 118 82, 180 54 C 242 82, 258 184, 246 236" fill="none" stroke="${c0}" stroke-width="1.3" opacity="0.7"/>
        </g>
        <g data-stitch="stem">
          <path d="M 180 248 L 180 128" fill="none" stroke="${c2}" stroke-width="4" stroke-linecap="round"/>
          <path d="M 180 242 C 146 208, 128 164, 122 122 M 180 242 C 214 208, 232 164, 238 122" fill="none" stroke="${c2}" stroke-width="3.6" stroke-linecap="round"/>
        </g>
        <g data-stitch="long-short">
          <!-- Tall upright iris standard petals -->
          <path d="M 180 122 C 156 96, 158 58, 180 46 C 202 58, 204 96, 180 122 Z" fill="${c3}" stroke="#FFFDF8" stroke-width="1.4"/>
          <path d="M 176 122 C 144 102, 134 72, 154 64 C 170 72, 174 96, 176 122 Z" fill="${c1}" opacity="0.88" stroke="#FFFDF8" stroke-width="1.2"/>
          <path d="M 184 122 C 216 102, 226 72, 206 64 C 190 72, 186 96, 184 122 Z" fill="${c1}" opacity="0.88" stroke="#FFFDF8" stroke-width="1.2"/>
          <!-- Drooping iris fall petals -->
          <path d="M 176 126 C 138 128, 116 156, 136 184 C 156 178, 172 154, 176 126 Z" fill="${c1}" stroke="${c0}" stroke-width="1.5"/>
          <path d="M 184 126 C 222 128, 244 156, 224 184 C 204 178, 188 154, 184 126 Z" fill="${c1}" stroke="${c0}" stroke-width="1.5"/>
          <path d="M 180 128 C 162 156, 162 192, 180 202 C 198 192, 198 156, 180 128 Z" fill="${c3}" stroke="${c0}" stroke-width="1.6"/>
        </g>
        <g data-stitch="satin">
          <!-- Golden iris beards -->
          <ellipse cx="180" cy="148" rx="6" ry="14" fill="${c0}"/>
          <ellipse cx="154" cy="144" rx="5" ry="10" transform="rotate(35 154 144)" fill="${c0}"/>
          <ellipse cx="206" cy="144" rx="5" ry="10" transform="rotate(-35 206 144)" fill="${c0}"/>
        </g>
        ${
          variation !== "delicate"
            ? `<g data-stitch="french-knot">
                ${[[180, 34], [116, 198], [244, 198], [134, 86], [226, 86]]
                  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c0}"/>`)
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

  // 35. Antique Pattern Library Style — Richelieu Scalloped Neckline & Cutwork
  {
    id: "richelieu-scallop-collar",
    name: "Richelieu Scalloped Collar Lace",
    subtitle: "Antique whitework & gold neckline cutwork lace arch",
    category: "antique",
    inspirationSource: "Antique Pattern Library Style",
    inspirationUrl: "https://www.antiquepatternlibrary.org/html/warm/embroid.htm",
    difficulty: "Artisan",
    recommendedPaletteId: "classic-ivory-gold",
    recommendedFabricId: "royal-plum",
    stitchIds: ["blanket", "satin", "backstitch", "lazy-daisy", "french-knot"],
    description:
      "An aristocratic Venetian Richelieu lace collar arch with scalloped blanket-stitch fans, eyelet teardrops, and delicate satin leaves — tailored for dress & kurta necklines.",
    artisanTip:
      "Work dense blanket stitches along the outer scallop curves with the purled edge facing outward for authentic lace structure.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="blanket">
          <!-- Outer scalloped Richelieu neckline arch -->
          <path d="M 48 82 Q 86 168 180 184 Q 274 168 312 82" fill="none" stroke="${c0}" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M 48 82 Q 74 114 96 124 Q 112 158 144 166 Q 164 198 180 198 Q 196 198 216 166 Q 248 158 264 124 Q 286 114 312 82" fill="none" stroke="#FFFDF8" stroke-width="3" stroke-linecap="round"/>
          <path d="M 56 88 Q 116 168 180 176 Q 244 168 304 88" fill="none" stroke="${c0}" stroke-width="7.5" stroke-dasharray="2 6.5" opacity="0.88"/>
        </g>
        <g data-stitch="backstitch">
          <!-- Cutwork spiderweb bars -->
          <circle cx="180" cy="154" r="22" fill="none" stroke="#FFFDF8" stroke-width="2.4"/>
          <line x1="180" y1="132" x2="180" y2="176" stroke="${c0}" stroke-width="1.6"/>
          <line x1="158" y1="154" x2="202" y2="154" stroke="${c0}" stroke-width="1.6"/>
          <line x1="164" y1="138" x2="196" y2="170" stroke="${c0}" stroke-width="1.4"/>
          <line x1="196" y1="138" x2="164" y2="170" stroke="${c0}" stroke-width="1.4"/>
        </g>
        <g data-stitch="satin">
          <!-- Eyelet teardrop medallions -->
          ${[
            [114, 134, -36], [246, 134, 36], [82, 102, -52], [278, 102, 52], [180, 214, 0],
          ]
            .map(([x, y, rot]) => satinLeaf(x, y, rot, "#FFFDF8", 0.95))
            .join("")}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(132, 158, 13, c0, c1)}
          ${daisyFlower(228, 158, 13, c0, c1)}
          ${variation !== "delicate" ? daisyFlower(180, 154, 12, c1, c0) : ""}
        </g>
        <g data-stitch="french-knot">
          ${[[180, 236], [148, 186], [212, 186], [96, 140], [264, 140]]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c2}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 36. Antique Pattern Library Style — Edwardian Lily-of-the-Valley Garland
  {
    id: "edwardian-lily-garland",
    name: "Edwardian Lily-of-the-Valley",
    subtitle: "Cascading ivory bell blossoms with sweeping ribbon leaves",
    category: "antique",
    inspirationSource: "Antique Pattern Library Style",
    inspirationUrl: "https://www.antiquepatternlibrary.org/html/warm/embroid.htm",
    difficulty: "Beginner",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "emerald-silk",
    stitchIds: ["satin", "stem", "lazy-daisy", "french-knot", "backstitch"],
    description:
      "Delicate Edwardian bridal spray of nodding ivory lily-of-the-valley bells suspended along twin arching stems nestled in broad satin leaves.",
    artisanTip:
      "Stitch each nodding lily bell with padded ivory satin stitch and finish the scalloped tips with tiny cream French knots.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      const bell = (cx: number, cy: number, rot: number) => `
        <g transform="translate(${cx} ${cy}) rotate(${rot})">
          <path d="M -9 0 C -10 -12, 10 -12, 9 0 L 12 8 Q 6 4 0 9 Q -6 4 -12 8 Z" fill="#FFFDF8" stroke="${c0}" stroke-width="1.2"/>
        </g>
      `;
      return wrapPatternSvg(
        `
        <g data-stitch="satin">
          <!-- Broad sweeping lily leaves -->
          <path d="M 176 244 C 118 206, 98 134, 118 68 C 148 112, 168 176, 176 244 Z" fill="${c2}" fill-opacity="0.88" stroke="#FFFDF8" stroke-opacity="0.35" stroke-width="1.1"/>
          <path d="M 184 244 C 242 206, 262 134, 242 68 C 212 112, 192 176, 184 244 Z" fill="${c2}" fill-opacity="0.82" stroke="#FFFDF8" stroke-opacity="0.35" stroke-width="1.1"/>
        </g>
        <g data-stitch="stem">
          <path d="M 178 242 C 166 176, 152 104, 198 54" fill="none" stroke="${c3}" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M 182 242 C 198 184, 214 128, 256 96" fill="none" stroke="${c3}" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g data-stitch="lazy-daisy">
          ${bell(192, 66, 28)}
          ${bell(172, 92, -16)}
          ${bell(164, 124, -22)}
          ${bell(168, 156, -12)}
          ${bell(244, 108, 32)}
          ${bell(220, 134, 22)}
          ${variation !== "delicate" ? bell(204, 164, 18) : ""}
        </g>
        <g data-stitch="backstitch">
          <!-- Delicate tied silk bow at stem base -->
          <path d="M 180 228 C 156 216, 146 232, 162 240 L 180 232 L 198 240 C 214 232, 204 216, 180 228 Z" fill="${c1}" fill-opacity="0.45" stroke="${c1}" stroke-width="2.2"/>
        </g>
        <g data-stitch="french-knot">
          ${[[192, 76], [170, 102], [162, 134], [244, 118], [220, 144], [180, 232]]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.8" fill="${c0}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 37. Antique Pattern Library Style — Baroque Acanthus & Royal Crown Scroll
  {
    id: "baroque-acanthus-crest",
    name: "Baroque Acanthus & Crown Scroll",
    subtitle: "Regal golden damask scrolls topped with a heraldic crown",
    category: "antique",
    inspirationSource: "Antique Pattern Library Style",
    inspirationUrl: "https://www.antiquepatternlibrary.org/html/warm/embroid.htm",
    difficulty: "Artisan",
    recommendedPaletteId: "monochrome-charcoal-gold",
    recommendedFabricId: "royal-plum",
    stitchIds: ["chain", "satin", "backstitch", "french-knot", "seed"],
    description:
      "A stately Baroque damask embroidery crest featuring mirrored acanthus leaf flourishes, golden chain scrollwork, and a miniature royal crown finial.",
    artisanTip:
      "Couch a double strand of metallic zari gold thread along the outer acanthus scrolls for authentic couture goldwork shine.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="chain">
          <!-- Mirrored Baroque damask scrolls -->
          <path d="M 180 238 C 134 226, 98 188, 96 144 C 94 106, 126 88, 152 104 C 170 116, 166 144, 146 148" fill="none" stroke="${c0}" stroke-width="3.8" stroke-dasharray="6 3" stroke-linecap="round"/>
          <path d="M 180 238 C 226 226, 262 188, 264 144 C 266 106, 234 88, 208 104 C 190 116, 194 144, 214 148" fill="none" stroke="${c0}" stroke-width="3.8" stroke-dasharray="6 3" stroke-linecap="round"/>
          <path d="M 180 218 C 148 196, 134 174, 118 176 M 180 218 C 212 196, 226 174, 242 176" fill="none" stroke="${c1}" stroke-width="2.6" stroke-dasharray="5 3" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Miniature heraldic crown at crest top -->
          <path d="M 148 86 L 142 54 L 164 70 L 180 46 L 196 70 L 218 54 L 212 86 Z" fill="${c0}" stroke="#FFFBEB" stroke-width="1.4" stroke-linejoin="round"/>
          <rect x="148" y="84" width="64" height="10" rx="3" fill="${c1}" stroke="${c0}" stroke-width="1.4"/>
          <!-- Central diamond damask fleur -->
          <path d="M 180 114 C 196 138, 196 168, 180 192 C 164 168, 164 138, 180 114 Z" fill="${c0}" stroke="#FFFBEB" stroke-width="1.3"/>
          ${satinLeaf(122, 138, -54, c2, 1)}
          ${satinLeaf(238, 138, 54, c2, 1)}
        </g>
        <g data-stitch="backstitch">
          <path d="M 180 198 L 180 248 M 162 222 Q 180 232 198 222" fill="none" stroke="${c0}" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        <g data-stitch="french-knot">
          ${[
            [142, 50], [180, 42], [218, 50], [180, 89], [164, 89], [196, 89],
            ...(variation !== "delicate" ? [[114, 176], [246, 176], [180, 152]] : []),
          ]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${i < 3 ? "#FFFDF8" : c3}"/>`)
            .join("")}
        </g>
        <g data-stitch="seed">
          ${[[144, 120, -25], [216, 120, 25], [154, 188, 18], [206, 188, -18]]
            .map(([x, y, rot]) => `<line x1="${x - 4.5}" y1="${y}" x2="${x + 4.5}" y2="${y}" transform="rotate(${rot} ${x} ${y})" stroke="${c0}" stroke-width="2.2" stroke-linecap="round"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 38. Antique Pattern Library Style — Vintage Forget-Me-Not Ribbon Swag
  {
    id: "victorian-forget-me-not-bow",
    name: "Forget-Me-Not Ribbon Swag",
    subtitle: "Dainty Victorian ribbon festoon dotted with forget-me-nots",
    category: "antique",
    inspirationSource: "Antique Pattern Library Style",
    inspirationUrl: "https://www.antiquepatternlibrary.org/html/warm/embroid.htm",
    difficulty: "Beginner",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["satin", "lazy-daisy", "stem", "french-knot", "backstitch"],
    description:
      "A romantic antique bodice festoon featuring a draped silk ribbon swag knotted with twin bows and sprinkled with delicate blue forget-me-nots.",
    artisanTip:
      "Work the draped ribbon in smooth satin stitch angling slightly along the curve so it shimmers like real silk trim.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="satin">
          <!-- Twin Victorian bows anchoring the festoon -->
          <g transform="translate(88 106)">
            <path d="M 0 0 C -22 -14, -30 4, -14 14 Z M 0 0 C 22 -14, 30 4, 14 14 Z" fill="${c1}" stroke="${c0}" stroke-width="1.3"/>
            <path d="M -2 4 Q -10 26 -18 42 M 2 4 Q 10 26 16 40" fill="none" stroke="${c1}" stroke-width="3.6" stroke-linecap="round"/>
          </g>
          <g transform="translate(272 106)">
            <path d="M 0 0 C -22 -14, -30 4, -14 14 Z M 0 0 C 22 -14, 30 4, 14 14 Z" fill="${c1}" stroke="${c0}" stroke-width="1.3"/>
            <path d="M -2 4 Q -10 26 -16 40 M 2 4 Q 10 26 18 42" fill="none" stroke="${c1}" stroke-width="3.6" stroke-linecap="round"/>
          </g>
          ${satinLeaf(132, 168, 42, c2, 0.9)}
          ${satinLeaf(228, 168, -42, c2, 0.9)}
          ${satinLeaf(180, 198, 90, c2, 0.95)}
        </g>
        <g data-stitch="stem">
          <!-- Graceful draped swag vine -->
          <path d="M 88 108 Q 180 218 272 108" fill="none" stroke="${c2}" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M 88 116 Q 180 230 272 116" fill="none" stroke="${c0}" stroke-width="1.6" stroke-dasharray="5 3" stroke-linecap="round"/>
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(128, 152, 14, c3, c0)}
          ${daisyFlower(180, 178, 18, c3, c0)}
          ${daisyFlower(232, 152, 14, c3, c0)}
          ${variation !== "delicate" ? daisyFlower(154, 168, 12, c0, c1) + daisyFlower(206, 168, 12, c0, c1) : ""}
        </g>
        <g data-stitch="backstitch">
          <path d="M 102 104 Q 180 142 258 104" fill="none" stroke="${c1}" stroke-width="2" stroke-dasharray="4 3" opacity="0.8"/>
        </g>
        <g data-stitch="french-knot">
          ${[[88, 106], [272, 106], [180, 122], [164, 198], [196, 198]]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c0}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 39. LoveCrafts Style — Monarch Butterfly & Wild Meadow
  {
    id: "monarch-meadow",
    name: "Monarch Butterfly & Meadow",
    subtitle: "Embroidered butterfly wings over blooming meadow stems",
    category: "celestial",
    inspirationSource: "LoveCrafts Style",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Intermediate",
    recommendedPaletteId: "vibrant-festive-marigold",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["satin", "long-short", "backstitch", "french-knot", "stem"],
    description:
      "A vibrant embroidered butterfly centerpiece with layered satin & long-short wing panels, pearl wingtip spots, and blooming meadow stems.",
    artisanTip:
      "Angle your long-and-short wing stitches radially outward from the butterfly's body so the silk thread shimmers like real wings.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="long-short">
          <path d="M 176 122 C 138 56, 70 54, 72 104 C 74 134, 128 148, 174 138 Z" fill="${c4}" stroke="#1E1B2E" stroke-width="4.2"/>
          <path d="M 184 122 C 222 56, 290 54, 288 104 C 286 134, 232 148, 186 138 Z" fill="${c4}" stroke="#1E1B2E" stroke-width="4.2"/>
          <path d="M 164 124 C 138 82, 96 80, 96 106 C 96 122, 134 134, 164 132 Z" fill="${c0}" opacity="0.82"/>
          <path d="M 196 124 C 222 82, 264 80, 264 106 C 264 122, 226 134, 196 132 Z" fill="${c0}" opacity="0.82"/>
        </g>
        <g data-stitch="satin">
          <path d="M 174 140 C 134 142, 92 162, 106 196 C 118 220, 164 202, 176 168 Z" fill="${c1}" stroke="#1E1B2E" stroke-width="3.8"/>
          <path d="M 186 140 C 226 142, 268 162, 254 196 C 242 220, 196 202, 184 168 Z" fill="${c1}" stroke="#1E1B2E" stroke-width="3.8"/>
          <ellipse cx="180" cy="144" rx="7.5" ry="38" fill="#181426" stroke="${c0}" stroke-width="1.4"/>
          <circle cx="180" cy="104" r="7" fill="#181426" stroke="${c0}" stroke-width="1.2"/>
        </g>
        <g data-stitch="backstitch">
          <path d="M 172 126 L 96 86 M 172 132 L 88 112 M 188 126 L 264 86 M 188 132 L 272 112" stroke="#181426" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M 176 98 Q 162 72 146 68 M 184 98 Q 198 72 214 68" fill="none" stroke="${c0}" stroke-width="2" stroke-linecap="round"/>
        </g>
        <g data-stitch="french-knot">
          ${[
            [82, 82], [78, 96], [84, 112], [96, 124],
            [278, 82], [282, 96], [276, 112], [264, 124],
            [110, 192], [124, 204], [250, 192], [236, 204],
          ]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#FFFDF8"/>`)
            .join("")}
        </g>
        ${
          variation !== "delicate"
            ? `<g data-stitch="stem">
                <path d="M 118 248 Q 134 232 148 224 M 242 248 Q 226 232 212 224 M 180 250 L 180 218" fill="none" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/>
                <circle cx="148" cy="222" r="4.2" fill="${c3}"/><circle cx="212" cy="222" r="4.2" fill="${c3}"/><circle cx="180" cy="216" r="4.8" fill="${c0}"/>
              </g>`
            : ""
        }
        `,
        variation,
        colors
      );
    },
  },

  // 40. DMC Style — Celestial Sun & Crescent Moon
  {
    id: "celestial-sun-moon",
    name: "Celestial Sun & Crescent Moon",
    subtitle: "Radiant metallic zari sunburst with starry orbits",
    category: "celestial",
    inspirationSource: "DMC Style",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Beginner",
    recommendedPaletteId: "monochrome-charcoal-gold",
    recommendedFabricId: "midnight-velvet",
    stitchIds: ["satin", "long-short", "backstitch", "french-knot", "seed"],
    description:
      "A celestial couture emblem combining a metallic gold satin crescent moon, radiating sunburst beams, fine star-orbits, and sparkling constellations.",
    artisanTip:
      "Blend metallic zari thread with 1 strand of warm yellow cotton floss so the sunrays glide smoothly without tangling.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      const rays = Array.from({ length: 16 }, (_, i) => i * 22.5);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <circle cx="180" cy="140" r="92" fill="none" stroke="${c0}" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.72"/>
          <circle cx="180" cy="140" r="106" fill="none" stroke="${c3}" stroke-width="1.2" stroke-dasharray="2 6" opacity="0.65"/>
        </g>
        <g data-stitch="long-short">
          ${rays
            .map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const inner = 50;
              const outer = idx % 2 === 0 ? 88 : 70;
              const x1 = (180 + Math.cos(rad) * inner).toFixed(1);
              const y1 = (140 + Math.sin(rad) * inner).toFixed(1);
              const x2 = (180 + Math.cos(rad) * outer).toFixed(1);
              const y2 = (140 + Math.sin(rad) * outer).toFixed(1);
              return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${
                idx % 2 === 0 ? c0 : c1
              }" stroke-width="${idx % 2 === 0 ? 3.6 : 2.4}" stroke-linecap="round"/>`;
            })
            .join("")}
        </g>
        <g data-stitch="satin">
          <path d="M 198 92 A 48 48 0 1 0 198 188 A 36 36 0 1 1 198 92 Z" fill="${c0}" stroke="#FFFBEB" stroke-width="1.4"/>
          <path d="M 204 114 L 210 134 L 230 140 L 210 146 L 204 166 L 198 146 L 178 140 L 198 134 Z" fill="${c3}" stroke="#FFFDF8" stroke-width="1.2"/>
          ${variation !== "delicate"
            ? `<path d="M 96 76 L 99 86 L 109 89 L 99 92 L 96 102 L 93 92 L 83 89 L 93 86 Z" fill="${c0}"/>
               <path d="M 264 176 L 267 186 L 277 189 L 267 192 L 264 202 L 261 192 L 251 189 L 261 186 Z" fill="${c0}"/>`
            : ""}
        </g>
        <g data-stitch="french-knot">
          ${[[112, 186], [126, 200], [250, 82], [262, 98], [180, 42], [180, 238]]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.5" fill="${i % 2 === 0 ? "#FFFDF8" : c0}"/>`)
            .join("")}
        </g>
        <g data-stitch="seed">
          ${[[114, 108, 35], [244, 170, -35], [134, 214, 12], [228, 68, -18]]
            .map(([x, y, rot]) => `<line x1="${x - 4}" y1="${y}" x2="${x + 4}" y2="${y}" transform="rotate(${rot} ${x} ${y})" stroke="${c2}" stroke-width="2.2" stroke-linecap="round"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },
];
