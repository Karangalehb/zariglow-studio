import { PatternDesignTemplate } from "@/types/embroidery";
import {
  daisyFlower,
  getPaletteSlots,
  satinLeaf,
  wrapPatternSvg,
  wovenRose,
} from "@/data/patterns/svgHelpers";

/**
 * 10 Original Offline Whimsical, Woodland & Wildlife Embroidery Patterns
 * Inspired by Cutesy Crafts, LoveCrafts, and DMC nature/animal motifs.
 */
export const WHIMSICAL_PATTERNS: PatternDesignTemplate[] = [
  // 11. Cutesy Crafts Style
  {
    id: "floral-unicorn",
    name: "Floral Unicorn Silhouette",
    subtitle: "Whimsical unicorn crowned with woven-wheel roses",
    category: "whimsical",
    inspirationSource: "Cutesy Crafts Style",
    inspirationUrl:
      "https://cutesycrafts.com/2018/10/20-free-embroidery-patterns.html",
    difficulty: "Intermediate",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "royal-plum",
    stitchIds: ["backstitch", "satin", "woven-wheel", "lazy-daisy", "french-knot"],
    description:
      "A graceful backstitch unicorn profile with a shimmering golden spiral horn and a vibrant floral mane of roses & leaves.",
    artisanTip:
      "Outline the unicorn profile with neat backstitch, then build the lush floral mane from largest roses down to tiny French-knot buds.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="backstitch">
          <path d="M 134 226 C 144 190, 152 168, 146 146 C 134 150, 118 158, 106 154 C 96 150, 94 136, 102 128 L 138 96 C 146 86, 154 78, 162 74 L 166 54 L 182 74 C 204 82, 224 106, 230 144 C 234 176, 232 204, 240 228" fill="#FFFDF8" fill-opacity="0.1" stroke="#FFFDF8" stroke-width="3" stroke-dasharray="5 2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 134 116 Q 144 124 154 116" fill="none" stroke="${c0}" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <path d="M 148 84 L 116 32 L 164 72 Z" fill="${c0}" stroke="#B45309" stroke-width="1.4"/>
          <line x1="130" y1="54" x2="144" y2="59" stroke="#FFFBEB" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="138" y1="67" x2="154" y2="72" stroke="#FFFBEB" stroke-width="1.8" stroke-linecap="round"/>
          ${satinLeaf(222, 96, -24, c2, 0.85)}
          ${satinLeaf(242, 132, 14, c2, 0.85)}
          ${satinLeaf(244, 176, 30, c2, 0.85)}
        </g>
        <g data-stitch="woven-wheel">
          ${wovenRose(176, 86, 17, c1)}
          ${wovenRose(202, 108, 19, c4)}
          ${wovenRose(218, 144, 17, c1)}
          ${variation !== "delicate" ? wovenRose(216, 182, 16, c3) : ""}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(160, 100, 13, c3, c0)}
          ${daisyFlower(228, 118, 14, c0, c1)}
          ${daisyFlower(236, 162, 14, c0, c4)}
        </g>
        <g data-stitch="french-knot">
          ${[[188, 72], [218, 86], [238, 104], [248, 148], [238, 196]]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${i % 2 === 0 ? c0 : c3}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 12. Cutesy Crafts Style
  {
    id: "desert-cactus-blooms",
    name: "Desert Cactus & Crown Blooms",
    subtitle: "Ribbed stem-stitch cactus in cross-stitch terracotta pot",
    category: "whimsical",
    inspirationSource: "Cutesy Crafts Style",
    inspirationUrl:
      "https://cutesycrafts.com/2018/10/20-free-embroidery-patterns.html",
    difficulty: "Beginner",
    recommendedPaletteId: "earthy-terracotta",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["stem", "cross-stitch", "satin", "woven-wheel", "french-knot"],
    description:
      "A ribbed green saguaro cactus in a cross-stitched terracotta pot, topped with a colorful crown of woven-wheel desert blooms.",
    artisanTip:
      "Work parallel vertical lines of stem stitch along the cactus ribs for authentic woven texture.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="satin">
          <polygon points="134,174 226,174 214,242 146,242" fill="${c4}" stroke="#7C2D12" stroke-width="1.6"/>
          <rect x="126" y="160" width="108" height="18" rx="4" fill="${c1}" stroke="#7C2D12" stroke-width="1.6"/>
          <rect x="158" y="64" width="44" height="98" rx="22" fill="${c2}" stroke="#064E3B" stroke-width="1.5"/>
          <path d="M 158 118 L 136 118 Q 124 118 124 104 L 124 88 Q 124 76 136 76 Q 148 76 148 88 L 148 100 L 158 100 Z" fill="${c2}" stroke="#064E3B" stroke-width="1.4"/>
          <path d="M 202 128 L 224 128 Q 236 128 236 114 L 236 96 Q 236 84 224 84 Q 212 84 212 96 L 212 108 L 202 108 Z" fill="${c2}" stroke="#064E3B" stroke-width="1.4"/>
        </g>
        <g data-stitch="stem">
          <line x1="170" y1="72" x2="170" y2="156" stroke="#A7F3D0" stroke-opacity="0.75" stroke-width="2" stroke-dasharray="5 3"/>
          <line x1="180" y1="68" x2="180" y2="158" stroke="#A7F3D0" stroke-opacity="0.88" stroke-width="2.2" stroke-dasharray="5 3"/>
          <line x1="190" y1="72" x2="190" y2="156" stroke="#A7F3D0" stroke-opacity="0.75" stroke-width="2" stroke-dasharray="5 3"/>
        </g>
        <g data-stitch="cross-stitch">
          ${[152, 166, 180, 194, 208]
            .map(
              (x) =>
                `<line x1="${x - 5}" y1="198" x2="${x + 5}" y2="208" stroke="${c0}" stroke-width="2.3" stroke-linecap="round"/><line x1="${x + 5}" y1="198" x2="${x - 5}" y2="208" stroke="${c0}" stroke-width="2.3" stroke-linecap="round"/>`
            )
            .join("")}
        </g>
        <g data-stitch="woven-wheel">
          ${wovenRose(180, 58, 16, c1)}
          ${wovenRose(136, 72, 12, c0)}
          ${variation !== "delicate" ? wovenRose(224, 80, 12, c3) : ""}
        </g>
        <g data-stitch="french-knot">
          ${[[164, 92], [196, 108], [164, 134], [194, 144]]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${c0}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 13. Cutesy Crafts Style — Curled Woodland Fox & Ferns
  {
    id: "woodland-fox-ferns",
    name: "Curled Woodland Fox & Ferns",
    subtitle: "Cozy sleeping red fox nestled in woodland ferns & berries",
    category: "whimsical",
    inspirationSource: "Cutesy Crafts Style",
    inspirationUrl:
      "https://cutesycrafts.com/2018/10/20-free-embroidery-patterns.html",
    difficulty: "Intermediate",
    recommendedPaletteId: "earthy-terracotta",
    recommendedFabricId: "emerald-silk",
    stitchIds: ["long-short", "satin", "feather", "backstitch", "french-knot"],
    description:
      "An adorable curled woodland fox stitched in warm russet long-and-short fur with a fluffy white-tipped tail, framed by woodland ferns.",
    artisanTip:
      "Follow the curve of the fox's body with your long-and-short stitches so the fur flows naturally around its tucked tail.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="feather">
          <path d="M 86 206 Q 74 148 98 94 M 274 206 Q 286 148 262 94" fill="none" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/>
          ${[112, 136, 160, 184]
            .map(
              (y) =>
                `<path d="M 86 ${y} L 70 ${y - 10} M 86 ${y} L 102 ${y - 8} M 274 ${y} L 290 ${y - 10} M 274 ${y} L 258 ${y - 8}" stroke="${c2}" stroke-width="2.2" stroke-linecap="round"/>`
            )
            .join("")}
        </g>
        <g data-stitch="long-short">
          <!-- Curled fox torso -->
          <ellipse cx="184" cy="166" rx="64" ry="44" fill="${c4}" stroke="#7C2D12" stroke-width="1.6"/>
          <!-- Fluffy curved tail wrapping front -->
          <path d="M 232 146 C 266 168, 250 218, 192 220 C 164 220, 146 206, 152 192 C 174 198, 206 196, 224 176 Z" fill="${c4}" stroke="#7C2D12" stroke-width="1.5"/>
          <!-- White fluffy tail tip -->
          <path d="M 152 192 C 168 196, 180 202, 184 218 C 162 220, 146 208, 152 192 Z" fill="#FFFDF8"/>
        </g>
        <g data-stitch="satin">
          <!-- Fox head & pointed ears -->
          <polygon points="124,116 112,74 146,100" fill="${c4}" stroke="#1E1B2E" stroke-width="1.6"/>
          <polygon points="178,100 198,74 192,118" fill="${c4}" stroke="#1E1B2E" stroke-width="1.6"/>
          <polygon points="122,108 117,86 138,102" fill="#1E1B2E"/>
          <polygon points="182,102 193,86 190,110" fill="#1E1B2E"/>
          <path d="M 114 134 C 118 98, 194 98, 198 134 C 194 162, 168 176, 156 176 C 144 176, 118 162, 114 134 Z" fill="${c4}" stroke="#7C2D12" stroke-width="1.5"/>
          <!-- White fox cheeks -->
          <path d="M 115 138 Q 136 144 156 174 Q 126 168 115 138 Z" fill="#FFFDF8"/>
          <path d="M 197 138 Q 176 144 156 174 Q 186 168 197 138 Z" fill="#FFFDF8"/>
        </g>
        <g data-stitch="backstitch">
          <path d="M 132 138 Q 140 144 148 138 M 164 138 Q 172 144 180 138" fill="none" stroke="#1E1B2E" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="156" cy="172" r="4.5" fill="#1E1B2E"/>
        </g>
        <g data-stitch="french-knot">
          ${[
            [98, 94], [262, 94], [116, 214], [244, 214],
            ...(variation !== "delicate" ? [[156, 74], [148, 80], [164, 80]] : []),
          ]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4" fill="${i % 2 === 0 ? c1 : c0}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 14. Cutesy Crafts Style — Sleeping Kitty in Wildflowers
  {
    id: "sleeping-floral-cat",
    name: "Sleeping Kitty in Wildflowers",
    subtitle: "Dreamy curled cat silhouette crowned with meadow blossoms",
    category: "whimsical",
    inspirationSource: "Cutesy Crafts Style",
    inspirationUrl:
      "https://cutesycrafts.com/2018/10/20-free-embroidery-patterns.html",
    difficulty: "Beginner",
    recommendedPaletteId: "monochrome-charcoal-gold",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["backstitch", "satin", "lazy-daisy", "french-knot", "stem"],
    description:
      "A cozy minimalist sleeping cat outlined in crisp backstitch with curled tail, golden whiskers, and a blooming floral collar.",
    artisanTip:
      "Work the sleeping cat's contour in 3-strand split or backstitch, then scatter tiny lazy-daisy wildflowers around its paws.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="satin">
          <!-- Cozy curled kitty body & ears -->
          <path d="M 102 186 C 98 132, 146 102, 198 112 C 242 120, 266 154, 258 192 C 252 214, 216 222, 174 220 C 132 218, 104 208, 102 186 Z" fill="#232034" stroke="${c0}" stroke-width="2.4"/>
          <polygon points="118,136 112,96 144,116" fill="#232034" stroke="${c0}" stroke-width="2"/>
          <polygon points="166,112 184,92 186,126" fill="#232034" stroke="${c0}" stroke-width="2"/>
          <polygon points="122,128 118,106 136,118" fill="${c1}" opacity="0.7"/>
          <polygon points="170,116 180,103 182,122" fill="${c1}" opacity="0.7"/>
        </g>
        <g data-stitch="backstitch">
          <!-- Curled sweeping cat tail -->
          <path d="M 248 202 C 276 210, 286 182, 268 168 C 254 158, 240 176, 250 186" fill="none" stroke="${c0}" stroke-width="5.2" stroke-linecap="round"/>
          <!-- Sleepy eyes, nose & whiskers -->
          <path d="M 132 146 Q 140 152 148 146 M 162 144 Q 170 150 178 144" fill="none" stroke="${c0}" stroke-width="2" stroke-linecap="round"/>
          <path d="M 122 154 L 100 150 M 122 160 L 102 164 M 184 152 L 206 148 M 184 158 L 204 162" stroke="${c0}" stroke-width="1.5" stroke-linecap="round"/>
        </g>
        <g data-stitch="stem">
          <path d="M 118 228 Q 180 244 246 226" fill="none" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(132, 224, 15, c1, c0)}
          ${daisyFlower(180, 232, 16, c0, c1)}
          ${daisyFlower(228, 222, 15, c3, c0)}
          ${variation !== "delicate" ? daisyFlower(152, 108, 12, c1, c0) : ""}
        </g>
        <g data-stitch="french-knot">
          <circle cx="155" cy="156" r="3.4" fill="${c1}"/>
          ${[[96, 118], [218, 92], [234, 104], [108, 212], [256, 212]]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${c0}"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 15. LoveCrafts Style — Starry Woodland Owl on Branch
  {
    id: "wise-folk-owl",
    name: "Starry Woodland Owl",
    subtitle: "Scalloped blanket-stitch feathers perched under crescent stars",
    category: "whimsical",
    inspirationSource: "LoveCrafts Style",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Intermediate",
    recommendedPaletteId: "earthy-terracotta",
    recommendedFabricId: "midnight-velvet",
    stitchIds: ["blanket", "satin", "chain", "french-knot", "backstitch"],
    description:
      "A charming folkloric woodland owl with layered scalloped belly feathers, wide golden eyes, and a chain-stitch pine branch.",
    artisanTip:
      "Stitch rows of scalloped blanket or fly stitch across the owl's chest for crisp layered plumage.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="chain">
          <path d="M 68 222 Q 180 206 292 222" fill="none" stroke="#8B5A3C" stroke-width="5" stroke-dasharray="7 3.5" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Owl body & wings -->
          <ellipse cx="180" cy="144" rx="52" ry="68" fill="${c4}" stroke="${c0}" stroke-width="2"/>
          <path d="M 134 118 C 110 144, 114 188, 146 198 C 142 172, 142 142, 134 118 Z" fill="${c1}" stroke="${c0}" stroke-width="1.6"/>
          <path d="M 226 118 C 250 144, 246 188, 214 198 C 218 172, 218 142, 226 118 Z" fill="${c1}" stroke="${c0}" stroke-width="1.6"/>
          <!-- Ear tufts -->
          <polygon points="142,88 128,62 162,78" fill="${c1}" stroke="${c0}" stroke-width="1.4"/>
          <polygon points="218,88 232,62 198,78" fill="${c1}" stroke="${c0}" stroke-width="1.4"/>
          <!-- Wide eye discs & beak -->
          <circle cx="160" cy="112" r="18" fill="#FFFDF8" stroke="${c0}" stroke-width="2.2"/>
          <circle cx="200" cy="112" r="18" fill="#FFFDF8" stroke="${c0}" stroke-width="2.2"/>
          <circle cx="160" cy="112" r="8" fill="#181426"/>
          <circle cx="200" cy="112" r="8" fill="#181426"/>
          <polygon points="174,122 186,122 180,136" fill="${c0}"/>
          ${satinLeaf(96, 210, -34, c2, 0.9)}
          ${satinLeaf(264, 210, 34, c2, 0.9)}
        </g>
        <g data-stitch="blanket">
          <!-- Scalloped chest feathers -->
          ${[152, 168, 184]
            .map(
              (y) =>
                `<path d="M 150 ${y} Q 160 ${y + 10} 170 ${y} Q 180 ${y + 10} 190 ${y} Q 200 ${y + 10} 210 ${y}" fill="none" stroke="${c0}" stroke-width="2.4" stroke-linecap="round"/>`
            )
            .join("")}
        </g>
        <g data-stitch="backstitch">
          <!-- Owl talons gripping branch -->
          <path d="M 162 206 L 158 218 M 166 206 L 166 219 M 170 206 L 174 218 M 190 206 L 186 218 M 194 206 L 194 219 M 198 206 L 202 218" stroke="${c0}" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g data-stitch="french-knot">
          <circle cx="157" cy="109" r="2.6" fill="#FFFFFF"/>
          <circle cx="197" cy="109" r="2.6" fill="#FFFFFF"/>
          ${variation !== "delicate"
            ? [[98, 76], [262, 76], [86, 118], [274, 118], [180, 44]]
                .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${c3}"/>`)
                .join("")
            : ""}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 16. LoveCrafts Style — Toadstool Mushrooms & Woodland Moss
  {
    id: "enchanted-mushroom-ring",
    name: "Enchanted Toadstools & Moss",
    subtitle: "Spotted crimson mushrooms with velvety French-knot moss",
    category: "whimsical",
    inspirationSource: "LoveCrafts Style",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Beginner",
    recommendedPaletteId: "solid-crimson-gold",
    recommendedFabricId: "obsidian-cotton",
    stitchIds: ["satin", "french-knot", "stem", "lazy-daisy", "seed"],
    description:
      "A fairy-tale woodland cluster of three spotted toadstool mushrooms rising from plush French-knot emerald moss and tiny wild daisies.",
    artisanTip:
      "Cluster 6-strand French knots tightly at the mushroom bases to create a plush 3D mossy forest floor.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="satin">
          <!-- Mushroom stalks -->
          <path d="M 164 134 L 196 134 L 204 222 L 156 222 Z" fill="#F5EFE6" stroke="#D6CCC2" stroke-width="1.4"/>
          <path d="M 108 168 L 128 168 L 132 222 L 104 222 Z" fill="#F5EFE6" stroke="#D6CCC2" stroke-width="1.2"/>
          <path d="M 232 174 L 250 174 L 254 222 L 228 222 Z" fill="#F5EFE6" stroke="#D6CCC2" stroke-width="1.2"/>
          <!-- Spotted mushroom caps -->
          <path d="M 114 136 C 118 68, 242 68, 246 136 Q 180 148 114 136 Z" fill="${c1}" stroke="${c0}" stroke-width="1.8"/>
          <path d="M 78 170 C 82 128, 154 128, 158 170 Q 118 178 78 170 Z" fill="${c3}" stroke="${c0}" stroke-width="1.5"/>
          <path d="M 206 176 C 210 138, 274 138, 278 176 Q 242 184 206 176 Z" fill="${c1}" stroke="${c0}" stroke-width="1.5"/>
        </g>
        <g data-stitch="stem">
          <!-- Mushroom gill lines -->
          <line x1="168" y1="142" x2="168" y2="212" stroke="#D6CCC2" stroke-width="1.6"/>
          <line x1="180" y1="144" x2="180" y2="214" stroke="#D6CCC2" stroke-width="1.6"/>
          <line x1="192" y1="142" x2="192" y2="212" stroke="#D6CCC2" stroke-width="1.6"/>
        </g>
        <g data-stitch="french-knot">
          <!-- Crisp white toadstool cap spots -->
          ${[
            [154, 100, 6], [182, 90, 7], [212, 104, 6], [140, 120, 5], [176, 118, 5.5], [224, 122, 5],
            [106, 152, 4.5], [130, 150, 4.5], [234, 156, 4.5], [254, 158, 4],
          ]
            .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFDF8"/>`)
            .join("")}
          <!-- Plush emerald moss bed -->
          ${[86, 102, 118, 134, 150, 166, 182, 198, 214, 230, 246, 262, 274]
            .map(
              (x, i) =>
                `<circle cx="${x}" cy="${224 + (i % 2) * 5}" r="${5.5 + (i % 3)}" fill="${
                  i % 2 === 0 ? c2 : "#15803D"
                }" stroke="#A7F3D0" stroke-opacity="0.35" stroke-width="0.7"/>`
            )
            .join("")}
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(90, 212, 12, c0, c1)}
          ${daisyFlower(268, 212, 12, c0, c1)}
        </g>
        ${
          variation !== "delicate"
            ? `<g data-stitch="seed">
                ${[[114, 72], [246, 72], [180, 52], [96, 104], [264, 104]]
                  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${c0}"/>`)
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

  // 17. DMC Style — Emerald Hummingbird & Trumpet Bloom
  {
    id: "hummingbird-nectar",
    name: "Emerald Hummingbird & Bloom",
    subtitle: "Hovering jewel hummingbird sipping from a trumpet flower",
    category: "whimsical",
    inspirationSource: "DMC Style",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Artisan",
    recommendedPaletteId: "royal-peacock-zari",
    recommendedFabricId: "raw-ivory",
    stitchIds: ["long-short", "satin", "stem", "feather", "french-knot"],
    description:
      "A dynamic hovering hummingbird stitched in iridescent turquoise and emerald thread-painting, sipping nectar from a curving coral trumpet bloom.",
    artisanTip:
      "Angle the wing stitches sharply upward and blend emerald into turquoise for shimmering hummingbird plumage.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="stem">
          <path d="M 284 246 Q 272 184 244 134" fill="none" stroke="${c2}" stroke-width="3.6" stroke-linecap="round"/>
        </g>
        <g data-stitch="long-short">
          <!-- Hovering hummingbird body -->
          <path d="M 106 168 C 122 128, 152 102, 184 102 C 198 102, 206 112, 200 124 C 186 154, 148 184, 106 168 Z" fill="${c2}" stroke="#FFFBEB" stroke-opacity="0.4" stroke-width="1.2"/>
          <!-- Iridescent ruby throat & sapphire back -->
          <path d="M 164 114 C 180 112, 194 118, 188 134 C 176 144, 162 138, 164 114 Z" fill="${c1}"/>
          <!-- Swept raised wings -->
          <path d="M 152 118 C 132 76, 94 46, 76 54 C 82 88, 114 118, 142 132 Z" fill="${c3}" stroke="${c0}" stroke-width="1.4"/>
          <path d="M 162 112 C 154 72, 134 42, 116 44 C 118 76, 136 106, 154 122 Z" fill="${c2}" opacity="0.86" stroke="${c0}" stroke-width="1.2"/>
        </g>
        <g data-stitch="feather">
          <!-- Forked hummingbird tail -->
          <path d="M 110 166 L 66 202 M 114 172 L 82 216" stroke="${c3}" stroke-width="6" stroke-linecap="round"/>
          <path d="M 110 166 L 66 202" stroke="${c0}" stroke-width="1.8" stroke-dasharray="4 3"/>
        </g>
        <g data-stitch="satin">
          <!-- Slender needle beak -->
          <line x1="200" y1="112" x2="246" y2="120" stroke="#1E1B2E" stroke-width="2.6" stroke-linecap="round"/>
          <!-- Trumpet nectar blossom -->
          <path d="M 244 134 C 228 112, 238 86, 268 84 C 282 104, 280 128, 264 148 C 254 156, 242 146, 244 134 Z" fill="${c1}" stroke="${c0}" stroke-width="1.6"/>
          <path d="M 250 132 C 242 114, 248 96, 268 94 C 274 108, 272 124, 260 138 Z" fill="${c4}" opacity="0.85"/>
          ${satinLeaf(266, 186, 36, c2, 1.1)}
          ${satinLeaf(246, 214, -44, c2, 1)}
        </g>
        <g data-stitch="french-knot">
          <circle cx="186" cy="112" r="3.4" fill="#181426" stroke="#FFFFFF" stroke-width="1.2"/>
          ${variation !== "delicate"
            ? [[236, 118], [242, 112], [238, 126]]
                .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${c0}"/>`)
                .join("")
            : ""}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 18. Cutesy Crafts Style — Tropical Flamingo & Palm Arch
  {
    id: "coral-flamingo-palms",
    name: "Coral Flamingo & Palm Arch",
    subtitle: "Graceful S-neck pink flamingo framed by palm fronds",
    category: "whimsical",
    inspirationSource: "Cutesy Crafts Style",
    inspirationUrl:
      "https://cutesycrafts.com/2018/10/20-free-embroidery-patterns.html",
    difficulty: "Beginner",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "peacock-silk",
    stitchIds: ["satin", "stem", "feather", "backstitch", "french-knot"],
    description:
      "A playful coastal flamingo stitched in rose-coral satin stitch, balanced delicately on one leg between lush tropical palm leaves.",
    artisanTip:
      "Use neat parallel horizontal satin stitches across the flamingo's oval body and fine stem stitch for its graceful curving neck.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="feather">
          <!-- Framing tropical palm fronds -->
          <path d="M 94 236 Q 82 162 114 82 M 266 236 Q 278 162 246 82" fill="none" stroke="${c2}" stroke-width="2.6" stroke-linecap="round"/>
          ${[106, 134, 162, 190]
            .map(
              (y) =>
                `<path d="M 96 ${y} L 72 ${y - 14} M 96 ${y} L 116 ${y - 12} M 264 ${y} L 288 ${y - 14} M 264 ${y} L 244 ${y - 12}" stroke="${c2}" stroke-width="2.6" stroke-linecap="round"/>`
            )
            .join("")}
        </g>
        <g data-stitch="stem">
          <!-- Graceful S-curve flamingo neck -->
          <path d="M 188 148 C 198 112, 164 88, 174 62 C 180 50, 196 52, 198 64" fill="none" stroke="${c1}" stroke-width="7.5" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Flamingo feathered body & head -->
          <ellipse cx="176" cy="158" rx="36" ry="22" transform="rotate(-12 176 158)" fill="${c1}" stroke="#FFFDF8" stroke-opacity="0.4" stroke-width="1.2"/>
          <path d="M 152 152 Q 176 144 202 156 Q 178 172 152 152 Z" fill="${c3}" opacity="0.5"/>
          <circle cx="192" cy="60" r="10" fill="${c1}"/>
          <path d="M 200 58 C 214 58, 218 68, 214 78 L 202 68 Z" fill="#181426"/>
          <path d="M 199 58 L 208 62 L 202 68 Z" fill="#FFFDF8"/>
        </g>
        <g data-stitch="backstitch">
          <!-- Balanced flamingo legs & water ripples -->
          <line x1="176" y1="178" x2="176" y2="238" stroke="${c0}" stroke-width="2.6" stroke-linecap="round"/>
          <polyline points="168,176 154,202 175,204" fill="none" stroke="${c0}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 134 242 Q 156 236 178 242 Q 200 248 222 242" fill="none" stroke="${c3}" stroke-width="2" stroke-dasharray="6 3" stroke-linecap="round"/>
        </g>
        <g data-stitch="french-knot">
          <circle cx="194" cy="58" r="2.3" fill="#181426"/>
          ${variation !== "delicate"
            ? [[114, 82], [246, 82], [148, 232], [208, 232]]
                .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c0}"/>`)
                .join("")
            : ""}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 19. LoveCrafts Style — Botanical Rainbow & Wild Daisies
  {
    id: "floral-rainbow-cloud",
    name: "Botanical Rainbow & Daisies",
    subtitle: "Layered chain-stitch pastel rainbow blooming with daisies",
    category: "whimsical",
    inspirationSource: "LoveCrafts Style",
    inspirationUrl:
      "https://www.lovecrafts.com/en-gb/collections/free-embroidery-patterns",
    difficulty: "Beginner",
    recommendedPaletteId: "vibrant-festive-marigold",
    recommendedFabricId: "royal-plum",
    stitchIds: ["chain", "lazy-daisy", "french-knot", "stem", "seed"],
    description:
      "A joyful modern rainbow composed of concentric braided chain-stitch bands anchored in blooming wildflower meadows and sparkling stars.",
    artisanTip:
      "Stitch each rainbow band tightly side-by-side in 6-strand chain stitch for chunky, touchable tapestry texture.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="chain">
          <path d="M 78 206 A 102 102 0 0 1 282 206" fill="none" stroke="${c1}" stroke-width="11" stroke-dasharray="10 4" stroke-linecap="round"/>
          <path d="M 94 206 A 86 86 0 0 1 266 206" fill="none" stroke="${c4}" stroke-width="11" stroke-dasharray="10 4" stroke-linecap="round"/>
          <path d="M 110 206 A 70 70 0 0 1 250 206" fill="none" stroke="${c0}" stroke-width="11" stroke-dasharray="10 4" stroke-linecap="round"/>
          <path d="M 126 206 A 54 54 0 0 1 234 206" fill="none" stroke="${c2}" stroke-width="11" stroke-dasharray="10 4" stroke-linecap="round"/>
          <path d="M 142 206 A 38 38 0 0 1 218 206" fill="none" stroke="${c3}" stroke-width="10" stroke-dasharray="9 4" stroke-linecap="round"/>
        </g>
        <g data-stitch="stem">
          <path d="M 62 214 L 298 214" fill="none" stroke="${c2}" stroke-width="2.6" stroke-linecap="round"/>
        </g>
        <g data-stitch="lazy-daisy">
          ${daisyFlower(92, 208, 17, "#FFFDF8", c0)}
          ${daisyFlower(130, 214, 15, c0, c1)}
          ${daisyFlower(230, 214, 15, c0, c1)}
          ${daisyFlower(268, 208, 17, "#FFFDF8", c0)}
          ${variation !== "delicate" ? daisyFlower(180, 208, 14, c1, c0) : ""}
        </g>
        <g data-stitch="french-knot">
          ${[[180, 74], [116, 94], [244, 94], [156, 218], [204, 218]]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4.2" fill="${i % 2 === 0 ? c0 : c3}"/>`)
            .join("")}
        </g>
        <g data-stitch="seed">
          ${[[180, 176, 0], [164, 186, -24], [196, 186, 24]]
            .map(([x, y, rot]) => `<line x1="${x - 5}" y1="${y}" x2="${x + 5}" y2="${y}" transform="rotate(${rot} ${x} ${y})" stroke="${c0}" stroke-width="2.4" stroke-linecap="round"/>`)
            .join("")}
        </g>
        `,
        variation,
        colors
      );
    },
  },

  // 20. DMC Style — Nautilus Shell, Starfish & Coral
  {
    id: "ocean-shell-coral",
    name: "Coastal Shell, Starfish & Coral",
    subtitle: "Embroidered scallop shell, pearl starfish & coral branches",
    category: "whimsical",
    inspirationSource: "DMC Style",
    inspirationUrl:
      "https://www.dmc.com/US/en/patterns/free-patterns-by-craft/embroidery?q=",
    difficulty: "Intermediate",
    recommendedPaletteId: "pastel-mint-cream",
    recommendedFabricId: "midnight-velvet",
    stitchIds: ["satin", "stem", "french-knot", "feather", "backstitch"],
    description:
      "A breezy coastal trio pairing a ribbed golden scallop shell, a pearl-dotted coral starfish, and swaying sea-fan branches.",
    artisanTip:
      "Stitch the shell's fluted ridges with radiating stem-stitch spokes, then dot the starfish arms with graduated French knots.",
    buildSvg: (colors, variation) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      return wrapPatternSvg(
        `
        <g data-stitch="feather">
          <!-- Swaying coral branches behind shells -->
          <path d="M 104 226 Q 92 154 114 78 M 102 146 Q 76 124 68 96 M 256 226 Q 268 154 246 78 M 258 146 Q 284 124 292 96" fill="none" stroke="${c1}" stroke-width="4" stroke-linecap="round"/>
        </g>
        <g data-stitch="satin">
          <!-- Scallop seashell -->
          <path d="M 180 218 L 154 226 L 158 208 C 118 194, 108 146, 134 114 C 158 88, 202 88, 226 114 C 252 146, 242 194, 202 208 L 206 226 Z" fill="${c0}" fill-opacity="0.9" stroke="#FFFDF8" stroke-width="1.6"/>
          <!-- Five-point starfish tucked bottom right -->
          <polygon points="244,158 254,182 280,184 260,200 266,226 244,212 222,226 228,200 208,184 234,182" fill="${c4}" stroke="#FFFDF8" stroke-width="1.4"/>
        </g>
        <g data-stitch="stem">
          <!-- Fluted shell ridges -->
          ${[-48, -28, -10, 10, 28, 48]
            .map((dx) => `<path d="M 180 212 Q ${180 + dx * 0.6} 156 ${180 + dx} 104" fill="none" stroke="#FFFDF8" stroke-opacity="0.65" stroke-width="1.8" stroke-linecap="round"/>`)
            .join("")}
        </g>
        <g data-stitch="french-knot">
          <!-- Starfish pearl beads + sea bubbles -->
          ${[
            [244, 196], [244, 174], [262, 190], [226, 190], [256, 212], [232, 212],
            [180, 68], [166, 78], [194, 78],
          ]
            .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${i < 6 ? "#FFFDF8" : c3}"/>`)
            .join("")}
        </g>
        ${
          variation !== "delicate"
            ? `<g data-stitch="backstitch">
                <path d="M 96 238 Q 138 228 180 238 Q 222 248 264 238" fill="none" stroke="${c2}" stroke-width="2.2" stroke-dasharray="6 3" stroke-linecap="round"/>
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
