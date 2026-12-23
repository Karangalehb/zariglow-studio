import { PatternDesignTemplate } from "@/types/embroidery";
import {
  daisyFlower,
  getPaletteSlots,
  satinLeaf,
  wrapPatternSvg,
  wovenRose,
} from "@/data/patterns/svgHelpers";

/**
 * 12 Original Global & Trending Hand-Embroidery Hero Designs
 * Spanning Indian Bridal Zardozi, Mexican Otomi, Japanese Ukiyo-e, Vintage Entomology,
 * Cottagecore, Art Deco, Coastal, and Modern Minimalist Botanicals.
 */
export const WORLD_ART_PATTERNS: PatternDesignTemplate[] = [
  // 0. FEATURED PATTERN — Bamboo Panda & Blossom Wreath (100% True Multi-Layer Vector Embroidery!)
  // Every single component (Panda Fur, Bamboo Stalks, Coral Blossoms, Wreath Vine & Leaves, French Knots)
  // is a real interactive <g data-stitch="..."> layer that highlights individually on hover AND recolors live with every Thread Palette!
  {
    id: "panda-bamboo-wreath",
    name: "Bamboo Panda & Blossom Wreath",
    subtitle: "Smiling panda hugging bamboo inside a blooming wildflower wreath",
    category: "whimsical",
    inspirationSource: "Cutesy Crafts Style",
    inspirationUrl:
      "https://cutesycrafts.com/2018/10/20-free-embroidery-patterns.html",
    difficulty: "Intermediate",
    recommendedPaletteId: "royal-peacock-zari",
    recommendedFabricId: "royal-plum",
    stitchIds: ["long-short", "satin", "lazy-daisy", "stem", "french-knot"],
    description:
      "Hand-embroidered smiling panda hugging three jointed bamboo shoots inside a leafy wildflower wreath — every single component highlights on hover, links to its stitch video, and recolors live with your chosen Thread Palette.",
    artisanTip:
      "Stitch the wreath vine in Stem Stitch first, fill the bamboo stalks in Satin Stitch, thread-paint the panda's soft fur in Long & Short Stitch, then finish with Lazy Daisy blossoms and French Knot buds.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      const isDelicate = variation === "delicate";
      const furFill = isDelicate ? "none" : "#FAF5EA";
      const darkFur = isDelicate ? "none" : "#1D1B26";
      const darkStroke = isDelicate ? c0 : "#1D1B26";
      const leafCol = c2;
      const bloomCol = c1;
      const accentBloom = c4;
      const budCol = c3;
      const goldCol = c0;

      const fivePetalFlower = (cx: number, cy: number, r: number, col: string) => {
        const petals = [0, 72, 144, 216, 288]
          .map(
            (deg) =>
              `<g transform="translate(${cx} ${cy}) rotate(${deg})"><path d="M 0 0 C ${(-r * 0.45).toFixed(1)} ${(-r * 0.35).toFixed(1)}, ${(-r * 0.48).toFixed(1)} ${(-r * 0.96).toFixed(1)}, 0 ${(-r).toFixed(1)} C ${(r * 0.48).toFixed(1)} ${(-r * 0.96).toFixed(1)}, ${(r * 0.45).toFixed(1)} ${(-r * 0.35).toFixed(1)}, 0 0 Z" fill="${isDelicate ? "none" : col}" fill-opacity="${isDelicate ? "0" : "0.92"}" stroke="${isDelicate ? col : "#FFFDF8"}" stroke-width="${isDelicate ? "1.6" : "0.9"}"/><line x1="0" y1="${(-r * 0.25).toFixed(1)}" x2="0" y2="${(-r * 0.72).toFixed(1)}" stroke="${goldCol}" stroke-opacity="0.55" stroke-width="1" stroke-linecap="round"/></g>`
          )
          .join("");
        return `${petals}<circle cx="${cx}" cy="${cy}" r="${(r * 0.24).toFixed(1)}" fill="${goldCol}" stroke="#FFFDF8" stroke-width="0.9"/>`;
      };

      return wrapPatternSvg(
        `
        <!-- LAYER 1: Circular Leafy Botanical Wreath Vine & Bamboo Leaves (Stem Stitch) -->
        <g data-stitch="stem">
          <circle cx="180" cy="140" r="108" fill="none" stroke="${leafCol}" stroke-width="2.6" stroke-dasharray="${isDelicate ? "5 3" : "none"}" stroke-linecap="round"/>
          <path d="M 102 68 Q 84 86 76 112 M 260 72 Q 282 104 284 146 M 112 222 Q 168 256 244 230" fill="none" stroke="${leafCol}" stroke-width="2" stroke-linecap="round"/>
          ${[
            [92, 82, -55], [76, 134, -82], [86, 178, -115], [142, 244, 165],
            [188, 248, 180], [234, 236, 145], [278, 172, 102], [284, 128, 82],
            [248, 56, 38], [198, 34, 10], [142, 38, -22], [116, 94, -40],
          ]
            .map(([x, y, rot]) => satinLeaf(x, y, rot, leafCol, 0.72))
            .join("")}
        </g>

        <!-- LAYER 2: Cute Smiling Panda (Long & Short Thread Painting) -->
        <g data-stitch="long-short">
          <!-- Panda rounded fluffy ears -->
          <circle cx="156" cy="70" r="14" fill="${darkFur}" stroke="${darkStroke}" stroke-width="2"/>
          <circle cx="232" cy="86" r="14" fill="${darkFur}" stroke="${darkStroke}" stroke-width="2"/>
          <!-- Panda white furry torso & belly -->
          <ellipse cx="184" cy="176" rx="50" ry="52" fill="${furFill}" stroke="${darkStroke}" stroke-width="2.2"/>
          <!-- Panda black shoulder & chest band -->
          <path d="M 138 148 C 166 132, 212 132, 232 152 C 236 168, 224 182, 204 182 C 178 182, 152 174, 138 164 Z" fill="${darkFur}" stroke="${darkStroke}" stroke-width="1.8"/>
          <!-- Panda seated black legs & pink paw pads -->
          <ellipse cx="144" cy="208" rx="18" ry="16" fill="${darkFur}" stroke="${darkStroke}" stroke-width="1.8"/>
          <ellipse cx="216" cy="206" rx="22" ry="18" fill="${darkFur}" stroke="${darkStroke}" stroke-width="1.8"/>
          <ellipse cx="218" cy="212" rx="9" ry="7" fill="${isDelicate ? "none" : bloomCol}" fill-opacity="0.72" stroke="${darkStroke}" stroke-width="1"/>
          <circle cx="208" cy="200" r="3" fill="${bloomCol}"/><circle cx="216" cy="197" r="3" fill="${bloomCol}"/><circle cx="225" cy="200" r="3" fill="${bloomCol}"/>
          <!-- Panda rounded cream head -->
          <ellipse cx="192" cy="108" rx="42" ry="35" fill="${furFill}" stroke="${darkStroke}" stroke-width="2.2"/>
          <!-- Iconic dark eye patches & sparkling eyes -->
          <ellipse cx="174" cy="106" rx="11" ry="13" transform="rotate(18 174 106)" fill="${darkFur}" stroke="${darkStroke}" stroke-width="1.4"/>
          <ellipse cx="210" cy="112" rx="11" ry="13" transform="rotate(-16 210 112)" fill="${darkFur}" stroke="${darkStroke}" stroke-width="1.4"/>
          <circle cx="175" cy="104" r="3.4" fill="#FFFDF8"/><circle cx="175" cy="104" r="1.6" fill="#1D1B26"/>
          <circle cx="209" cy="110" r="3.4" fill="#FFFDF8"/><circle cx="209" cy="110" r="1.6" fill="#1D1B26"/>
          <!-- Nose & joyful smile -->
          <ellipse cx="190" cy="119" rx="6.5" ry="4.2" fill="${darkStroke}"/>
          <path d="M 180 124 Q 186 131 190 124 Q 195 132 204 126" fill="none" stroke="${darkStroke}" stroke-width="2" stroke-linecap="round"/>
          <path d="M 184 127 Q 190 136 196 128 Z" fill="${isDelicate ? "none" : bloomCol}" stroke="${darkStroke}" stroke-width="1"/>
          <!-- Fur texture strokes -->
          <path d="M 150 184 L 154 196 M 160 192 L 164 206 M 214 176 L 210 188 M 222 182 L 218 194" stroke="${goldCol}" stroke-opacity="0.55" stroke-width="1.4" stroke-linecap="round"/>
        </g>

        <!-- LAYER 3: Three Jointed Bamboo Stalks (Satin Stitch) -->
        <g data-stitch="satin">
          <!-- Back bamboo stalk -->
          <g transform="rotate(-18 158 148)">
            <rect x="130" y="68" width="11" height="154" rx="4" fill="${isDelicate ? "none" : leafCol}" stroke="${isDelicate ? leafCol : "#14532D"}" stroke-width="1.6"/>
            <rect x="143" y="54" width="12" height="172" rx="4" fill="${isDelicate ? "none" : leafCol}" stroke="${isDelicate ? leafCol : "#14532D"}" stroke-width="1.6"/>
            <rect x="158" y="72" width="11" height="150" rx="4" fill="${isDelicate ? "none" : goldCol}" fill-opacity="${isDelicate ? "0" : "0.78"}" stroke="${isDelicate ? goldCol : "#14532D"}" stroke-width="1.5"/>
            <!-- Bamboo node joints -->
            ${[88, 122, 156, 190]
              .map(
                (y) =>
                  `<line x1="129" y1="${y}" x2="170" y2="${y}" stroke="${isDelicate ? goldCol : "#FEF08A"}" stroke-width="2.2" stroke-linecap="round"/>`
              )
              .join("")}
          </g>
          <!-- Panda hugging paws wrapped over bamboo -->
          <path d="M 134 114 C 148 110, 158 126, 148 142 C 138 148, 128 136, 134 114 Z" fill="${darkFur}" stroke="${darkStroke}" stroke-width="1.8"/>
          <path d="M 218 150 C 194 148, 162 152, 146 156 C 142 164, 154 174, 178 172 C 202 170, 224 168, 226 158 Z" fill="${darkFur}" stroke="${darkStroke}" stroke-width="1.8"/>
        </g>

        <!-- LAYER 4: Vibrant 5-Petal Wreath Blossoms (Lazy Daisy Stitch) -->
        <g data-stitch="lazy-daisy">
          ${fivePetalFlower(258, 70, 22, bloomCol)}
          ${fivePetalFlower(114, 212, 24, bloomCol)}
          ${fivePetalFlower(78, 118, 17, bloomCol)}
          ${fivePetalFlower(270, 188, 15, bloomCol)}
          ${!isDelicate ? fivePetalFlower(256, 120, 11, accentBloom) : ""}
        </g>

        <!-- LAYER 5: Scattered Floral Buds & Confetti Dots (French Knot) -->
        <g data-stitch="french-knot">
          ${[
            [258, 70], [114, 212], [78, 118], [270, 188],
            [114, 52], [178, 28], [218, 36], [282, 98], [286, 156],
            [246, 228], [164, 248], [86, 158], [96, 192], [244, 146],
          ]
            .map(
              ([x, y], i) =>
                `<circle cx="${x}" cy="${y}" r="${i < 4 ? 4.2 : 3.4}" fill="${
                  i % 3 === 0 ? goldCol : i % 3 === 1 ? budCol : bloomCol
                }" stroke="#FFFDF8" stroke-opacity="0.65" stroke-width="0.7"/>`
            )
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 53. Royal Rajasthani Elephant & Zari Howdah
  {
    id: "rajasthani-royal-elephant",
    name: "Royal Rajasthani Elephant",
    subtitle: "Festive Indian caparisoned elephant with shisha mirror blanket",
    category: "folk",
    inspirationSource: "Practical Embroidery Style",
    inspirationUrl: "https://practicalembroidery.eu/",
    difficulty: "Artisan",
    recommendedPaletteId: "royal-peacock-zari",
    recommendedFabricId: "royal-plum",
    stitchIds: ["chain", "satin", "shisha", "french-knot", "blanket"],
    description:
      "Opulent Rajasthani royal elephant marching with a raised trunk, dressed in a mirror-studded howdah saddlecloth, zari tassels, and lotus crown.",
    artisanTip:
      "Outline the elephant in shimmering metallic zari chain stitch and anchor tiny shisha mirrors inside its ceremonial blanket.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="satin">
          <!-- Elephant body, raised lucky trunk, legs & ear -->
          <path d="M 94 188 L 94 232 L 122 232 L 122 194 L 188 194 L 188 232 L 216 232 L 216 178 C 232 178, 250 172, 260 158 C 272 142, 276 116, 266 106 C 258 98, 246 108, 254 118 C 258 124, 252 138, 236 146 L 236 114 C 232 90, 206 78, 178 86 C 142 82, 102 98, 92 138 C 86 160, 88 176, 94 188 Z" fill="${c3}" fill-opacity="0.88" stroke="${c0}" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Decorative ear & ivory tusk -->
          <ellipse cx="198" cy="126" rx="22" ry="28" fill="${c1}" stroke="${c0}" stroke-width="1.8"/>
          <path d="M 234 152 Q 254 156 266 144" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round"/>
          <!-- Ceremonial Howdah blanket -->
          <path d="M 110 108 Q 146 98 182 108 L 178 176 Q 144 186 112 176 Z" fill="${c1}" stroke="${c0}" stroke-width="2.2"/>
          <path d="M 124 120 L 166 120 L 164 162 L 126 162 Z" fill="${c4}" stroke="${c0}" stroke-width="1.4"/>
        </g>
        <g data-stitch="chain">
          <!-- Zari outline, forehead tilak & ankle bells -->
          <path d="M 92 146 Q 76 154 76 178" fill="none" stroke="${c0}" stroke-width="2.6" stroke-dasharray="5 3" stroke-linecap="round"/>
          <path d="M 186 84 L 222 84" stroke="${c0}" stroke-width="3.6" stroke-dasharray="5 2.5"/>
          <line x1="94" y1="222" x2="122" y2="222" stroke="${c0}" stroke-width="3"/>
          <line x1="188" y1="222" x2="216" y2="222" stroke="${c0}" stroke-width="3"/>
        </g>
        <g data-stitch="shisha">
          <circle cx="145" cy="141" r="11" fill="url(#patMirror)" stroke="${c0}" stroke-width="2.6"/>
          <circle cx="198" cy="126" r="7" fill="url(#patMirror)" stroke="${c0}" stroke-width="2"/>
        </g>
        <g data-stitch="blanket">
          <!-- Scalloped zari blanket fringe -->
          <path d="M 112 176 Q 124 190 136 176 Q 148 190 160 176 Q 172 190 180 176" fill="none" stroke="${c0}" stroke-width="2.4"/>
        </g>
        <g data-stitch="french-knot">
          <circle cx="222" cy="118" r="3.4" fill="#181426" stroke="#FFFDF8" stroke-width="1.2"/>
          ${[
            [118, 186], [134, 188], [150, 188], [166, 188], [176, 186],
            ...(variation !== "delicate" ? [[145, 76], [135, 82], [155, 82]] : []),
          ]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c2}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 54. Mexican Otomi Stylized Deer & Florals
  {
    id: "otomi-folk-deer",
    name: "Mexican Otomi Folk Deer",
    subtitle: "Vibrant leaping Otomi woodland stag framed in folk blossoms",
    category: "folk",
    inspirationSource: "Practical Embroidery Style",
    inspirationUrl: "https://practicalembroidery.eu/",
    difficulty: "Intermediate",
    recommendedPaletteId: "vibrant-festive-marigold",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["satin", "herringbone", "lazy-daisy", "stem", "french-knot"],
    description:
      "Inspired by colorful Hidalgo Otomi textiles: a bold leaping folk deer surrounded by graphic starburst blooms and symmetrical botanical flourishes.",
    artisanTip:
      "Traditional Otomi embroidery uses close herringbone (blind satin) stitches so the thread lies flat with crisp graphic edges.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="herringbone">
          <!-- Bold leaping Otomi deer silhouette -->
          <path d="M 104 164 C 122 142, 168 136, 206 142 C 216 116, 224 94, 240 88 L 262 96 L 244 108 C 238 134, 230 162, 214 176 L 248 218 L 234 224 L 200 184 C 176 186, 144 186, 122 184 L 88 224 L 76 216 L 104 178 C 94 174, 88 164, 96 154 Z" fill="${c1}" stroke="${c0}" stroke-width="1.8" stroke-linejoin="round"/>
        </g>
        <g data-stitch="stem">
          <!-- Stylized branching antlers & curling Otomi vines -->
          <path d="M 234 88 C 224 64, 206 54, 188 52 M 216 66 L 214 44 M 242 88 C 254 66, 272 56, 286 56" fill="none" stroke="${c4}" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M 80 124 Q 112 96 156 108 M 136 226 Q 176 206 212 226" fill="none" stroke="${c2}" stroke-width="2.6" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Graphic folk heart & leaf cutouts inside Otomi deer -->
          <path d="M 164 166 C 154 156, 158 148, 164 154 C 170 148, 174 156, 164 166 Z" fill="${c0}"/>
          ${satinLeaf(96, 110, -40, c2, 0.9)}
          ${satinLeaf(140, 102, 24, c2, 0.85)}
          ${satinLeaf(268, 168, 42, c3, 0.95)}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(114, 82, 18, c3, c0)}
          ${daisyFlower(176, 224, 17, c4, c0)}
          ${variation !== "delicate" ? daisyFlower(274, 134, 15, c0, c1) : ""}
        </g>
        <g data-stitch="french-knot">
          <circle cx="244" cy="96" r="2.8" fill="#FFFDF8"/>
          ${[[142, 162], [186, 162], [188, 52], [286, 56]]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c0}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 55. Japanese Soaring Crane & Rising Sun
  {
    id: "japanese-red-crane",
    name: "Japanese Crane & Rising Sun",
    subtitle: "Soaring red-crowned crane gliding over golden sun & clouds",
    category: "celestial",
    inspirationSource: "DMC Style",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Artisan",
    recommendedPaletteId: "solid-crimson-gold",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["long-short", "satin", "kantha", "backstitch", "french-knot"],
    description:
      "Regal Japanese embroidery panel featuring a snow-white red-crowned crane with outstretched black-tipped wings soaring across a crimson sun disc.",
    artisanTip:
      "Layer overlapping white long-and-short feathers along the crane's wings, then finish the wingtip feathers in crisp jet-black satin stitch.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="satin">
          <!-- Crimson rising sun disc -->
          <circle cx="180" cy="128" r="76" fill="${c1}" fill-opacity="0.82" stroke="${c0}" stroke-width="2.4"/>
        </g>
        <g data-stitch="long-short">
          <!-- Outstretched soaring crane wings & body -->
          <path d="M 164 148 C 122 104, 72 86, 58 98 C 72 132, 108 158, 154 166 Z" fill="#FFFDF8" stroke="#181426" stroke-width="1.6"/>
          <path d="M 192 146 C 234 98, 286 78, 302 90 C 288 128, 250 156, 202 164 Z" fill="#FFFDF8" stroke="#181426" stroke-width="1.6"/>
          <!-- Jet black wingtip feathers -->
          <path d="M 58 98 C 66 116, 80 132, 98 144 L 114 128 C 94 114, 76 102, 58 98 Z" fill="#181426"/>
          <path d="M 302 90 C 294 112, 278 130, 260 142 L 246 124 C 266 110, 284 96, 302 90 Z" fill="#181426"/>
          <!-- Graceful curved crane neck & tail -->
          <path d="M 154 162 C 166 178, 186 178, 202 164 L 222 186 L 196 184 L 178 196 L 166 178 Z" fill="#FFFDF8" stroke="#181426" stroke-width="1.4"/>
          <path d="M 176 154 C 174 124, 178 96, 186 78 C 192 70, 204 72, 204 82 L 224 84 L 204 90 C 194 108, 192 134, 192 156 Z" fill="#FFFDF8" stroke="#181426" stroke-width="1.5"/>
          <path d="M 188 76 Q 196 68 202 76 Z" fill="#DC2626"/>
        </g>
        <g data-stitch="kantha">
          <!-- Stylized Japanese cloud & wave bands below -->
          <path d="M 68 222 Q 112 204 156 222 Q 200 240 244 222 Q 272 210 296 222" fill="none" stroke="${c0}" stroke-width="2.6" stroke-dasharray="7 3.5" stroke-linecap="round"/>
          ${variation !== "delicate"
            ? `<path d="M 88 238 Q 144 222 200 238 Q 248 250 282 236" fill="none" stroke="${c3}" stroke-width="2" stroke-dasharray="6 4" stroke-linecap="round"/>`
            : ""}
        </g>
        <g data-stitch="backstitch">
          <!-- Trailing slender crane legs -->
          <line x1="176" y1="186" x2="146" y2="218" stroke="#181426" stroke-width="2" stroke-linecap="round"/>
          <line x1="186" y1="186" x2="158" y2="224" stroke="#181426" stroke-width="2" stroke-linecap="round"/>
        </g>
        <g data-stitch="french-knot">
          <circle cx="196" cy="80" r="2.2" fill="#181426"/>
          <circle cx="122" cy="72" r="3.4" fill="${c0}"/><circle cx="242" cy="72" r="3.4" fill="${c0}"/>
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 56. Kantha Great Wave & Sakura Crest
  {
    id: "great-wave-sakura",
    name: "Great Wave & Sakura Crest",
    subtitle: "Swirling indigo ocean wave stitched in Sashiko & Kantha",
    category: "celestial",
    inspirationSource: "DMC Style",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Intermediate",
    recommendedPaletteId: "classic-indigo-cream",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["kantha", "satin", "chain", "french-knot", "backstitch"],
    description:
      "Dramatic Japanese ocean wave medallion swirling with layered indigo Kantha ripples, frothy pearl sea-spray knots, and drifting sakura petals.",
    artisanTip:
      "Follow the spiral curve of the breaking wave with concentric running Kantha stitches in 3 shades of indigo and seafoam.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="satin">
          <!-- Breaking indigo ocean wave body -->
          <path d="M 78 194 C 72 132, 114 78, 174 80 C 204 82, 224 102, 214 126 C 204 114, 184 112, 174 126 C 166 140, 184 156, 214 154 C 248 152, 272 168, 282 194 C 254 226, 108 228, 78 194 Z" fill="${c3}" fill-opacity="0.85" stroke="${c0}" stroke-width="2.2"/>
          <!-- Distant Fuji silhouette & sun -->
          <polygon points="224,162 252,118 280,162" fill="${c1}" fill-opacity="0.72" stroke="#FFFDF8" stroke-width="1.4"/>
          <polygon points="242,134 252,118 262,134 252,130" fill="#FFFDF8"/>
          <circle cx="244" cy="84" r="15" fill="${c0}"/>
        </g>
        <g data-stitch="kantha">
          <path d="M 94 184 C 98 136, 134 98, 184 98 M 110 198 C 122 158, 152 140, 198 168 M 94 208 Q 180 226 266 206" fill="none" stroke="#FFFDF8" stroke-width="2.4" stroke-dasharray="7 4" stroke-linecap="round"/>
        </g>
        <g data-stitch="chain">
          <circle cx="180" cy="140" r="98" fill="none" stroke="${c0}" stroke-width="2.8" stroke-dasharray="7 3.5"/>
        </g>
        <g data-stitch="french-knot">
          <!-- Frothy sea-foam spray & sakura blossoms -->
          ${[
            [218, 104], [228, 114], [204, 96], [194, 86], [224, 128], [212, 134],
            [116, 102], [134, 88], [156, 82],
          ]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i < 6 ? 4 : 3.2}" fill="#FFFDF8"/>`)
            .join("")}
        </g>
        ${
          variation !== "delicate"
            ? `<g data-stitch="backstitch">
                ${daisyFlower(114, 78, 11, c1, c0)}
                ${daisyFlower(268, 104, 10, c1, c0)}
              </g>`
            : ""
        }
        `,
        variation,
        colors
      );
    },
  },

  // 57. Iridescent Scarab Beetle Specimen
  {
    id: "jewel-scarab-beetle",
    name: "Jewel Scarab Beetle Specimen",
    subtitle: "Vintage gilded entomology beetle with satin jewel carapace",
    category: "antique",
    inspirationSource: "Antique Pattern Library Style",
    inspirationUrl: "https://www.antiquepatternlibrary.org/html/warm/embroid.htm",
    difficulty: "Artisan",
    recommendedPaletteId: "royal-peacock-zari",
    recommendedFabricId: "midnight-velvet",
    stitchIds: ["satin", "shisha", "chain", "backstitch", "french-knot"],
    description:
      "A museum-worthy gilded entomology scarab stitched in iridescent peacock satin, zari gold wing seams, and symmetrical articulated legs.",
    artisanTip:
      "Use 2 strands of metallic gold thread to trace the beetle's center wing seam and delicate jointed legs.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <!-- Symmetrical jointed entomology legs & antennae -->
          <path d="M 150 112 L 116 90 L 106 66 M 210 112 L 244 90 L 254 66" fill="none" stroke="${c0}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 136 146 L 96 142 L 86 168 M 224 146 L 264 142 L 274 168" fill="none" stroke="${c0}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 142 184 L 108 212 L 104 240 M 218 184 L 252 212 L 256 240" fill="none" stroke="${c0}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 170 76 Q 158 54 144 50 M 190 76 Q 202 54 216 50" fill="none" stroke="${c0}" stroke-width="2" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Scarab head & pronotum shield -->
          <ellipse cx="180" cy="84" rx="18" ry="14" fill="${c2}" stroke="${c0}" stroke-width="1.8"/>
          <path d="M 142 126 C 142 96, 218 96, 218 126 Q 180 138 142 126 Z" fill="${c3}" stroke="${c0}" stroke-width="2"/>
          <!-- Split iridescent elytra wings -->
          <path d="M 140 128 C 130 186, 150 226, 179 234 L 179 132 Z" fill="${c2}" stroke="${c0}" stroke-width="2"/>
          <path d="M 220 128 C 230 186, 210 226, 181 234 L 181 132 Z" fill="${c1}" fill-opacity="0.88" stroke="${c0}" stroke-width="2"/>
        </g>
        <g data-stitch="chain">
          <line x1="180" y1="128" x2="180" y2="234" stroke="${c0}" stroke-width="3" stroke-dasharray="5 3"/>
          <path d="M 156 144 L 154 212 M 204 144 L 206 212" stroke="${c0}" stroke-opacity="0.7" stroke-width="1.6" stroke-dasharray="4 3"/>
        </g>
        <g data-stitch="shisha">
          <circle cx="180" cy="112" r="9" fill="url(#patMirror)" stroke="${c0}" stroke-width="2.2"/>
        </g>
        <g data-stitch="french-knot">
          ${[
            [162, 166], [198, 166], [164, 194], [196, 194],
            ...(variation !== "delicate" ? [[180, 44], [144, 50], [216, 50]] : []),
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

  // 58. Cottagecore Luna Moth & Crescent
  {
    id: "luna-moth-night-fern",
    name: "Luna Moth & Night Crescent",
    subtitle: "Pale-mint swallowtail luna moth framed by stars & crescent",
    category: "celestial",
    inspirationSource: "LoveCrafts Style",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Intermediate",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["long-short", "satin", "feather", "backstitch", "french-knot"],
    description:
      "Enchanting cottagecore luna moth with sweeping swallowtail hindwings, glowing gold eye-spots, feathery antennae, and a celestial moon halo.",
    artisanTip:
      "Blend celadon mint into soft cream along the sweeping wingtips for an ethereal moonlit glow on dark fabric.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="long-short">
          <!-- Sweeping Luna Moth forewings -->
          <path d="M 176 116 C 142 64, 66 56, 58 92 C 62 126, 118 144, 174 134 Z" fill="${c2}" stroke="${c0}" stroke-width="2"/>
          <path d="M 184 116 C 218 64, 294 56, 302 92 C 298 126, 242 144, 186 134 Z" fill="${c2}" stroke="${c0}" stroke-width="2"/>
          <!-- Swallowtail hindwings -->
          <path d="M 174 136 C 132 136, 98 164, 114 196 C 122 212, 108 236, 116 248 C 128 242, 144 218, 152 198 C 164 192, 174 176, 176 158 Z" fill="${c3}" fill-opacity="0.88" stroke="${c0}" stroke-width="1.8"/>
          <path d="M 186 136 C 228 136, 262 164, 246 196 C 238 212, 252 236, 244 248 C 232 242, 216 218, 208 198 C 196 192, 186 176, 184 158 Z" fill="${c3}" fill-opacity="0.88" stroke="${c0}" stroke-width="1.8"/>
        </g>
        <g data-stitch="satin">
          <!-- Fuzzy moth thorax, eye-spots & crescent -->
          <ellipse cx="180" cy="134" rx="10" ry="30" fill="#FFFDF8" stroke="${c0}" stroke-width="1.6"/>
          <circle cx="116" cy="102" r="10" fill="${c0}" stroke="${c1}" stroke-width="2.4"/>
          <circle cx="244" cy="102" r="10" fill="${c0}" stroke="${c1}" stroke-width="2.4"/>
          <circle cx="136" cy="166" r="7" fill="${c0}" stroke="${c1}" stroke-width="2"/>
          <circle cx="224" cy="166" r="7" fill="${c0}" stroke="${c1}" stroke-width="2"/>
          <path d="M 190 42 A 16 16 0 1 0 190 70 A 12 12 0 1 1 190 42 Z" fill="${c0}"/>
        </g>
        <g data-stitch="feather">
          <!-- Feathery moth antennae -->
          <path d="M 174 104 Q 160 82 146 76 M 186 104 Q 200 82 214 76" fill="none" stroke="${c0}" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M 164 90 L 154 94 M 156 82 L 146 86 M 196 90 L 206 94 M 204 82 L 214 86" stroke="${c0}" stroke-width="1.6" stroke-linecap="round"/>
        </g>
        <g data-stitch="backstitch">
          <path d="M 60 86 C 102 68, 146 78, 174 108 M 300 86 C 258 68, 214 78, 186 108" fill="none" stroke="${c1}" stroke-width="2.6" stroke-linecap="round"/>
        </g>
        ${
          variation !== "delicate"
            ? `<g data-stitch="french-knot">
                ${[[84, 56], [276, 56], [180, 216], [180, 232], [86, 176], [274, 176]]
                  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${c0}"/>`)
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

  // 59. Gossamer Dragonfly & Lily Pads
  {
    id: "emerald-dragonfly-pond",
    name: "Gossamer Dragonfly & Pond",
    subtitle: "Jewel-bodied dragonfly with delicate laced wings over lilies",
    category: "botanical",
    inspirationSource: "LoveCrafts Style",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Intermediate",
    recommendedPaletteId: "royal-peacock-zari",
    recommendedFabricId: "midnight-velvet",
    stitchIds: ["backstitch", "satin", "chain", "kantha", "french-knot"],
    description:
      "An iridescent turquoise dragonfly with translucent backstitch-veined wings darting over floating lily pads and shimmering pond ripples.",
    artisanTip:
      "Keep the dragonfly wings airy using 1-strand silver or ivory backstitch so the metallic stitched body shines boldly.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="kantha">
          <ellipse cx="180" cy="218" rx="108" ry="22" fill="none" stroke="${c3}" stroke-opacity="0.55" stroke-width="1.8" stroke-dasharray="8 5"/>
        </g>
        <g data-stitch="backstitch">
          <!-- Four gossamer translucent dragonfly wings -->
          <path d="M 174 114 C 128 74, 62 72, 64 98 C 66 118, 126 124, 174 122 Z" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFFDF8" stroke-width="2" stroke-dasharray="4 2"/>
          <path d="M 186 114 C 232 74, 298 72, 296 98 C 294 118, 234 124, 186 122 Z" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFFDF8" stroke-width="2" stroke-dasharray="4 2"/>
          <path d="M 174 126 C 134 124, 82 142, 92 162 C 104 176, 148 154, 174 136 Z" fill="#FFFFFF" fill-opacity="0.12" stroke="${c0}" stroke-width="1.8" stroke-dasharray="4 2"/>
          <path d="M 186 126 C 226 124, 278 142, 268 162 C 256 176, 212 154, 186 136 Z" fill="#FFFFFF" fill-opacity="0.12" stroke="${c0}" stroke-width="1.8" stroke-dasharray="4 2"/>
          <path d="M 172 118 L 78 92 M 188 118 L 282 92 M 172 130 L 106 154 M 188 130 L 254 154" stroke="#FFFDF8" stroke-opacity="0.55" stroke-width="1.2"/>
        </g>
        <g data-stitch="satin">
          <!-- Iridescent dragonfly head, thorax & lily pads -->
          <circle cx="174" cy="94" r="6" fill="${c0}"/><circle cx="186" cy="94" r="6" fill="${c0}"/>
          <ellipse cx="180" cy="116" rx="10" ry="18" fill="${c2}" stroke="${c0}" stroke-width="1.6"/>
          <path d="M 98 220 A 26 12 0 1 1 124 214 L 114 220 Z" fill="${c2}" opacity="0.85"/>
          <path d="M 244 214 A 26 12 0 1 1 268 222 L 254 218 Z" fill="${c2}" opacity="0.85"/>
        </g>
        <g data-stitch="chain">
          <!-- Segmented slender jewel tail -->
          <line x1="180" y1="134" x2="180" y2="212" stroke="${c3}" stroke-width="6.5" stroke-dasharray="9 3.5" stroke-linecap="round"/>
          <line x1="180" y1="134" x2="180" y2="212" stroke="${c0}" stroke-width="2" stroke-dasharray="3 9.5" stroke-linecap="round"/>
        </g>
        <g data-stitch="french-knot">
          ${variation !== "delicate"
            ? [[118, 208], [248, 208], [180, 68], [134, 80], [226, 80]]
                .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${i < 2 ? c1 : c0}"/>`)
                .join("")
            : ""}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 60. Starry Breaching Whale & Waves
  {
    id: "starry-ocean-whale",
    name: "Starry Breaching Whale",
    subtitle: "Celestial humpback whale filled with golden constellations",
    category: "celestial",
    inspirationSource: "LoveCrafts Style",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Intermediate",
    recommendedPaletteId: "classic-indigo-cream",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["satin", "backstitch", "kantha", "french-knot", "seed"],
    description:
      "A dreamy celestial humpback whale leaping above Kantha ocean swells, its midnight silhouette illuminated by stitched golden constellations.",
    artisanTip:
      "Stitch the starry constellation lines right on top of the dark satin whale silhouette using bright metallic gold thread.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="satin">
          <!-- Leaping whale silhouette -->
          <path d="M 76 156 C 88 92, 162 72, 224 98 C 254 112, 266 138, 258 158 C 246 172, 210 176, 168 170 C 136 166, 110 178, 92 198 C 76 196, 62 184, 58 172 C 70 172, 82 174, 92 178 C 82 168, 72 162, 76 156 Z" fill="${c3}" fill-opacity="0.88" stroke="${c0}" stroke-width="2.2"/>
          <!-- Whale fluke tail -->
          <path d="M 92 194 C 66 196, 52 180, 56 164 C 72 172, 84 176, 94 184 C 86 198, 86 214, 102 222 C 110 208, 108 196, 92 194 Z" fill="${c3}" stroke="${c0}" stroke-width="1.8"/>
          <!-- Pectoral fin -->
          <path d="M 192 164 C 198 194, 178 214, 162 212 C 172 194, 176 178, 174 162 Z" fill="${c1}" opacity="0.85" stroke="${c0}" stroke-width="1.4"/>
        </g>
        <g data-stitch="backstitch">
          <!-- Golden constellation network inside whale body -->
          <polyline points="118,144 148,118 186,126 218,116 238,138" fill="none" stroke="${c0}" stroke-width="1.6" stroke-dasharray="4 2"/>
          <line x1="148" y1="118" x2="174" y2="148" stroke="${c0}" stroke-width="1.4" stroke-dasharray="3 2"/>
          <!-- Water spout -->
          <path d="M 222 92 Q 214 66 198 64 M 224 92 Q 236 64 252 66" fill="none" stroke="#FFFDF8" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/>
        </g>
        <g data-stitch="kantha">
          <path d="M 56 230 Q 108 214 160 230 Q 212 246 264 230 Q 290 222 308 230" fill="none" stroke="${c0}" stroke-width="2.6" stroke-dasharray="8 4" stroke-linecap="round"/>
          ${variation !== "delicate"
            ? `<path d="M 74 244 Q 138 230 202 244 Q 254 256 294 244" fill="none" stroke="#FFFDF8" stroke-opacity="0.65" stroke-width="1.8" stroke-dasharray="6 4" stroke-linecap="round"/>`
            : ""}
        </g>
        <g data-stitch="french-knot">
          ${[[118, 144], [148, 118], [186, 126], [218, 116], [238, 138], [174, 148], [198, 64], [252, 66]]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#FFFDF8" stroke="${c0}" stroke-width="0.9"/>`)
            .join("")}
        </g>
        <g data-stitch="seed">
          ${[[126, 72, 20], [164, 58, -15], [278, 92, 30]]
            .map(([x, y, rot]) => `<line x1="${x - 4}" y1="${y}" x2="${x + 4}" y2="${y}" transform="rotate(${rot} ${x} ${y})" stroke="${c0}" stroke-width="2" stroke-linecap="round"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 61. 1920s Art Deco Stepped Gold Fan
  {
    id: "art-deco-sunburst-fan",
    name: "Art Deco Golden Sunburst Fan",
    subtitle: "Roaring 20s geometric goldwork fan & lotus scallops",
    category: "antique",
    inspirationSource: "Antique Pattern Library Style",
    inspirationUrl: "https://www.antiquepatternlibrary.org/html/warm/embroid.htm",
    difficulty: "Intermediate",
    recommendedPaletteId: "monochrome-charcoal-gold",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["backstitch", "satin", "chain", "french-knot", "seed"],
    description:
      "Glamorous 1920s Gatsby Art Deco embroidery motif featuring stepped golden sunburst arches, geometric diamond pillars, and beaded scalloped fans.",
    artisanTip:
      "Stunning across an evening dress bodice or clutch — use 3 strands of metallic zari gold for maximum Art Deco shimmer.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      const fanAngles = [-70, -52, -35, -17, 0, 17, 35, 52, 70];
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <!-- Concentric Art Deco fan arches -->
          <path d="M 62 204 A 118 118 0 0 1 298 204" fill="none" stroke="${c0}" stroke-width="2.8"/>
          <path d="M 88 204 A 92 92 0 0 1 272 204" fill="none" stroke="${c0}" stroke-width="2"/>
          <path d="M 118 204 A 62 62 0 0 1 242 204" fill="none" stroke="${c3}" stroke-width="1.8" stroke-dasharray="5 3"/>
          <!-- Stepped Gatsby geometric base -->
          <polyline points="56,204 304,204 M 84,218 276,218 M 118,232 242,232" fill="none" stroke="${c0}" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Radiating Art Deco golden sunbeams -->
          ${fanAngles
            .map((deg, i) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              const x1 = (180 + Math.cos(rad) * 36).toFixed(1);
              const y1 = (204 + Math.sin(rad) * 36).toFixed(1);
              const len = i % 2 === 0 ? 116 : 92;
              const x2 = (180 + Math.cos(rad) * len).toFixed(1);
              const y2 = (204 + Math.sin(rad) * len).toFixed(1);
              return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${i % 2 === 0 ? c0 : c1}" stroke-width="${i % 2 === 0 ? 4 : 2.6}" stroke-linecap="round"/>`;
            })
            .join("")}
          <!-- Center geometric Deco diamond -->
          <polygon points="180,152 206,204 180,224 154,204" fill="${c0}" stroke="#FFFDF8" stroke-width="1.6"/>
          <polygon points="180,168 194,204 180,214 166,204" fill="${c2}"/>
        </g>
        <g data-stitch="chain">
          <path d="M 74 204 A 106 106 0 0 1 286 204" fill="none" stroke="${c1}" stroke-width="3" stroke-dasharray="6 4"/>
        </g>
        <g data-stitch="french-knot">
          ${fanAngles
            .filter((_, i) => i % 2 === 0)
            .map((deg) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              const x = (180 + Math.cos(rad) * 124).toFixed(1);
              const y = (204 + Math.sin(rad) * 124).toFixed(1);
              return `<circle cx="${x}" cy="${y}" r="4" fill="#FFFDF8" stroke="${c0}" stroke-width="1"/>`;
            })
            .join("")}
        </g>
        ${
          variation !== "delicate"
            ? `<g data-stitch="seed">
                <polygon points="180,46 190,64 180,82 170,64" fill="none" stroke="${c0}" stroke-width="2"/>
              </g>`
            : ""
        }
        `,
        variation,
        colors
      );
    },
  },

  // 62. Boho Dreamcatcher & Feather Plumes
  {
    id: "boho-dreamcatcher-plumes",
    name: "Boho Dreamcatcher & Feathers",
    subtitle: "Woven web hoop with cascading feather-stitch plumes & beads",
    category: "whimsical",
    inspirationSource: "Cutesy Crafts Style",
    inspirationUrl:
      "https://cutesycrafts.com/2018/10/20-free-embroidery-patterns.html",
    difficulty: "Intermediate",
    recommendedPaletteId: "earthy-terracotta",
    recommendedFabricId: "indigo-denim",
    stitchIds: ["chain", "backstitch", "feather", "woven-wheel", "french-knot"],
    description:
      "Bohemian dreamcatcher hoop woven with delicate starburst webbing, rose accents along the rim, and three hanging feather-stitched plumes.",
    artisanTip:
      "Looks iconic on the back panel of a blank Denim Jacket or down the center front of a festival dress.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      const webPts = Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return [180 + Math.cos(a) * 56, 102 + Math.sin(a) * 56];
      });
      const feather = (cx: number, topY: number, len: number, col: string) => `
        <line x1="${cx}" y1="${topY}" x2="${cx}" y2="${topY + len}" stroke="${c0}" stroke-width="2" stroke-linecap="round"/>
        ${[0.25, 0.42, 0.58, 0.74, 0.88]
          .map(
            (k) =>
              `<path d="M ${cx} ${(topY + len * k).toFixed(1)} L ${cx - 12} ${(
                topY +
                len * k +
                8
              ).toFixed(1)} M ${cx} ${(topY + len * k).toFixed(1)} L ${cx + 12} ${(
                topY +
                len * k +
                8
              ).toFixed(1)}" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`
          )
          .join("")}
      `;
      return wrapPatternSvg(
        `
        <g data-stitch="chain">
          <circle cx="180" cy="102" r="58" fill="none" stroke="${c0}" stroke-width="4.5" stroke-dasharray="7 3.5"/>
        </g>
        <g data-stitch="backstitch">
          <!-- Intricate dreamcatcher star web -->
          <polygon points="${webPts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")}" fill="none" stroke="#FFFDF8" stroke-opacity="0.72" stroke-width="1.5"/>
          ${webPts
            .map(
              ([x, y]) =>
                `<line x1="180" y1="102" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${c0}" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="3 2.5"/>`
            )
            .join("")}
          <circle cx="180" cy="102" r="14" fill="none" stroke="${c3}" stroke-width="1.8"/>
        </g>
        <g data-stitch="feather">
          ${feather(180, 162, 86, c1)}
          ${feather(136, 152, 68, c3)}
          ${feather(224, 152, 68, c4)}
        </g>
        <g data-stitch="woven-wheel">
          ${wovenRose(136, 144, 12, c1)}
          ${wovenRose(224, 144, 12, c4)}
          ${variation !== "delicate" ? wovenRose(180, 158, 13, c0) : ""}
        </g>
        <g data-stitch="french-knot">
          <circle cx="180" cy="102" r="5.5" fill="${c3}" stroke="#FFFDF8" stroke-width="1"/>
          ${[[136, 166], [180, 178], [224, 166], [180, 42]]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.2" fill="${c2}" stroke="${c0}" stroke-width="1"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 63. Cottagecore Strawberry & Blossom Vine
  {
    id: "strawberry-blossom-vine",
    name: "Wild Strawberry & Blossom Vine",
    subtitle: "Plump crimson berries dotted with golden seeds & white flowers",
    category: "botanical",
    inspirationSource: "Cutesy Crafts Style",
    inspirationUrl:
      "https://cutesycrafts.com/2018/10/20-free-embroidery-patterns.html",
    difficulty: "Beginner",
    recommendedPaletteId: "solid-crimson-gold",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["satin", "seed", "lazy-daisy", "stem", "french-knot"],
    description:
      "Sweet cottagecore botanical spray featuring plump satin-stitched strawberries speckled with tiny golden seed stitches, serrated emerald leaves, and white strawberry flowers.",
    artisanTip:
      "Fill each berry with glossy crimson satin stitch first, then add tiny staggered yellow seed stitches directly over the surface.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c4 } = getPaletteSlots(colors);
      const berry = (cx: number, cy: number, s: number, rot: number) => `
        <g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
          <path d="M 0 -20 C 20 -20, 24 0, 0 28 C -24 0, -20 -20, 0 -20 Z" fill="${c1}" stroke="#991B1B" stroke-width="1.3"/>
          <path d="M -14 -16 L -6 -24 L 0 -16 L 6 -24 L 14 -16 L 6 -12 L 0 -10 L -6 -12 Z" fill="${c2}"/>
        </g>
      `;
      return wrapPatternSvg(
        `
        <g data-stitch="stem">
          <path d="M 180 48 C 176 92, 162 128, 126 156 M 180 48 C 186 98, 204 134, 236 164 M 180 78 C 180 124, 180 154, 180 184" fill="none" stroke="${c2}" stroke-width="3" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          ${satinLeaf(132, 92, -48, c2, 1.25)}
          ${satinLeaf(228, 92, 48, c2, 1.25)}
          ${satinLeaf(180, 62, 0, c2, 1.05)}
          ${berry(124, 178, 1.1, 14)}
          ${berry(180, 204, 1.2, 0)}
          ${berry(236, 178, 1.05, -14)}
        </g>
        <g data-stitch="seed">
          ${[
            [118, 172], [128, 174], [122, 186], [130, 188],
            [172, 196], [188, 196], [180, 208], [174, 218], [186, 218],
            [230, 172], [240, 176], [234, 188],
          ]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${c0}"/>`)
            .join("")}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(98, 128, 15, "#FFFDF8", c0)}
          ${daisyFlower(262, 128, 15, "#FFFDF8", c0)}
          ${variation !== "delicate" ? daisyFlower(180, 124, 14, "#FFFDF8", c4) : ""}
        </g>
        <g data-stitch="french-knot">
          ${[[98, 128], [262, 128], [156, 140], [204, 140]]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${c0}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 64. Minimalist Eucalyptus & Olive Sprig
  {
    id: "eucalyptus-olive-spray",
    name: "Minimalist Eucalyptus & Olive",
    subtitle: "Scandinavian crossed botanical branches with soft sage leaves",
    category: "botanical",
    inspirationSource: "DMC Style",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Beginner",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["stem", "satin", "fly", "french-knot", "backstitch"],
    description:
      "Trending Scandinavian botanical motif crossing a silver-dollar eucalyptus sprig with a slender olive branch tied in a minimal golden knot.",
    artisanTip:
      "Stitch the round eucalyptus leaves in alternating pale sage and mint satin stitch for serene contemporary luxury.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="stem">
          <path d="M 118 232 Q 168 156 244 64" fill="none" stroke="${c2}" stroke-width="3" stroke-linecap="round"/>
          <path d="M 242 232 Q 192 156 116 64" fill="none" stroke="${c3}" stroke-width="3" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Round silver-dollar eucalyptus coins -->
          ${[
            [138, 186, 13], [166, 178, 12], [158, 138, 14], [194, 138, 13],
            [188, 102, 13], [220, 108, 12], [220, 74, 11], [244, 82, 10],
          ]
            .map(
              ([x, y, r]) =>
                `<circle cx="${x}" cy="${y}" r="${r}" fill="${c2}" fill-opacity="0.86" stroke="#FFFDF8" stroke-opacity="0.45" stroke-width="1"/>`
            )
            .join("")}
          <!-- Slender olive leaves along crossing branch -->
          ${[
            [218, 186, 46], [202, 168, -42], [198, 142, 48], [164, 122, -46],
            [154, 96, 42], [126, 86, -42],
          ]
            .map(([x, y, rot]) => satinLeaf(x, y, rot, c3, 0.9))
            .join("")}
        </g>
        <g data-stitch="fly">
          ${variation !== "delicate"
            ? `<path d="M 106 56 L 116 66 L 126 56 M 234 56 L 244 66 L 254 56" fill="none" stroke="${c0}" stroke-width="2" stroke-linecap="round"/>`
            : ""}
        </g>
        <g data-stitch="backstitch">
          <!-- Minimalist golden tie at crossing point -->
          <path d="M 172 164 L 188 152 M 172 152 L 188 164 M 180 160 Q 168 184 158 196 M 180 160 Q 192 184 202 196" fill="none" stroke="${c0}" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        <g data-stitch="french-knot">
          ${[[180, 158], [140, 116], [218, 132], [174, 82]]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.8" fill="${i === 0 ? c0 : c1}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },
];
