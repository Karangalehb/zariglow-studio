import { getPaletteById } from "@/data/palettes";
import { getPatternDesignById } from "@/data/patternDesigns";
import { getStitchById } from "@/data/stitches";
import {
  DifficultyLevel,
  EmbroideryOption,
  PatternDesignTemplate,
  PlacementGeometry,
  StitchLayerRecipe,
  ThreadColor,
  VariationStyleId,
} from "@/types/embroidery";

export interface StitchRenderPoint {
  x: number;
  y: number;
  angle?: number; // degrees
  size?: number;
  x2?: number;
  y2?: number;
  cx?: number;
  cy?: number;
}

export interface StitchRenderLayer {
  recipe: StitchLayerRecipe;
  points: StitchRenderPoint[];
  /** Path string for linear/curve stitches (stem, chain, kantha, herringbone, feather, backstitch, split, blanket) */
  paths?: string[];
}

export interface RenderedComposition {
  viewBoxWidth: number;
  viewBoxHeight: number;
  layers: StitchRenderLayer[];
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VARIATION_META: Record<
  VariationStyleId,
  { title: string; tagline: string; density: number; difficultyBoost: number }
> = {
  delicate: {
    title: "Option 1 · Delicate Accent",
    tagline: "Airy, graceful spacing with luminous focal accents",
    density: 0.65,
    difficultyBoost: 0,
  },
  classic: {
    title: "Option 2 · Balanced Classic",
    tagline: "Harmonious centerpiece, rhythmic vines & framed balance",
    density: 1.0,
    difficultyBoost: 0,
  },
  festive: {
    title: "Option 3 · Lush Festive",
    tagline: "Rich, ornate multi-stitch layering with maximal jewel color",
    density: 1.4,
    difficultyBoost: 1,
  },
  statement: {
    title: "Option 4 · Modern Statement",
    tagline: "Dynamic asymmetric sweep & bold contemporary clustering",
    density: 1.15,
    difficultyBoost: 1,
  },
};

function ensureStitchList(stitchIds: string[]): string[] {
  const unique = Array.from(new Set(stitchIds.filter(Boolean)));
  const defaults = ["satin", "french-knot", "chain", "lazy-daisy", "shisha"];
  for (const fallback of defaults) {
    if (unique.length >= 4) break;
    if (!unique.includes(fallback)) unique.push(fallback);
  }
  return unique.slice(0, 7);
}

function classifyStitchRole(
  stitchId: string
): "focal" | "vine" | "accent" | "border" {
  switch (stitchId) {
    case "satin":
    case "woven-wheel":
    case "bullion-rose":
    case "shisha":
    case "long-short":
    case "lazy-daisy":
      return "focal";
    case "chain":
    case "stem":
    case "split":
    case "backstitch":
    case "feather":
      return "vine";
    case "herringbone":
    case "blanket":
    case "kantha":
    case "cross-stitch":
      return "border";
    default:
      return "accent";
  }
}

function buildGeometryAnchors(
  geometry: PlacementGeometry,
  variation: VariationStyleId,
  seed: number
) {
  const rand = mulberry32(seed + variation.length * 37);
  const W = 320;
  const H = 280;
  const cx = W / 2;
  const cy = H / 2;

  const focalPoints: StitchRenderPoint[] = [];
  const secondaryFocals: StitchRenderPoint[] = [];
  const accentPoints: StitchRenderPoint[] = [];
  const vinePaths: string[] = [];
  const borderPaths: string[] = [];

  if (geometry === "neckline") {
    // U-shaped / scoop yoke framing a garment neckline
    const count =
      variation === "delicate"
        ? 5
        : variation === "classic"
        ? 7
        : variation === "festive"
        ? 9
        : 7;

    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      // Asymmetric shift for Modern Statement
      const angle =
        variation === "statement"
          ? Math.PI * (0.06 + t * 0.72)
          : Math.PI * (0.08 + t * 0.84);
      const rx = variation === "statement" ? 114 : 112;
      const ry = variation === "festive" ? 116 : 104;
      const x = cx - Math.cos(angle) * rx;
      const y = 44 + Math.sin(angle) * ry;
      const isCenter = Math.abs(t - 0.5) < 0.14;
      const size = isCenter
        ? variation === "delicate"
          ? 24
          : 32
        : 18 + (1 - Math.abs(t - 0.5)) * 10;

      if (i % 2 === 0 || isCenter) {
        focalPoints.push({
          x,
          y,
          angle: ((angle * 180) / Math.PI - 90) * 0.6,
          size,
        });
      } else {
        secondaryFocals.push({
          x,
          y: y + 8,
          angle: (angle * 180) / Math.PI - 90,
          size: size * 0.88,
        });
      }
    }

    // Center drop pendant for classic/festive
    if (variation === "classic" || variation === "festive") {
      focalPoints.push({ x: cx, y: 204, angle: 0, size: 28 });
      secondaryFocals.push({ x: cx - 34, y: 188, angle: -28, size: 19 });
      secondaryFocals.push({ x: cx + 34, y: 188, angle: 28, size: 19 });
    }
    if (variation === "festive") {
      secondaryFocals.push({ x: cx, y: 244, angle: 0, size: 22 });
      secondaryFocals.push({ x: cx - 72, y: 158, angle: -42, size: 18 });
      secondaryFocals.push({ x: cx + 72, y: 158, angle: 42, size: 18 });
    }
    if (variation === "statement") {
      // Sweeping diagonal cascade on the right side
      focalPoints.push({ x: cx + 48, y: 190, angle: 24, size: 30 });
      secondaryFocals.push({ x: cx + 82, y: 152, angle: 42, size: 22 });
      secondaryFocals.push({ x: cx + 18, y: 226, angle: 12, size: 20 });
    }

    // Neckline sweeping vines
    vinePaths.push(`M 46 42 Q 60 156, ${cx} 174 Q 260 156, 274 42`);
    if (variation !== "delicate") {
      vinePaths.push(`M 32 58 Q 48 188, ${cx} 214 Q 272 188, 288 58`);
    }
    if (variation === "festive") {
      vinePaths.push(`M 64 46 Q 82 140, ${cx} 152 Q 238 140, 256 46`);
    }

    // Border arc
    borderPaths.push(`M 40 36 Q 58 144, ${cx} 162 Q 262 144, 280 36`);
    if (variation === "festive" || variation === "classic") {
      borderPaths.push(`M 24 64 Q 46 210, ${cx} 236 Q 274 210, 296 64`);
    }

    // Accent scatter along the yoke arc
    const accentCount =
      variation === "delicate" ? 14 : variation === "festive" ? 36 : 24;
    for (let i = 0; i < accentCount; i++) {
      const a = Math.PI * (0.05 + (i / Math.max(1, accentCount - 1)) * 0.9);
      const rShift = (rand() - 0.5) * 44;
      const x = cx - Math.cos(a) * (114 + rShift);
      const y = 44 + Math.sin(a) * (114 + rShift);
      accentPoints.push({
        x: Math.max(20, Math.min(W - 20, x)),
        y: Math.max(24, Math.min(H - 20, y)),
        angle: rand() * 360,
        size: 5 + rand() * 6,
      });
    }
  } else if (geometry === "border") {
    // Wide horizontal saree/kurta hem border
    const count =
      variation === "delicate"
        ? 4
        : variation === "classic"
        ? 5
        : variation === "festive"
        ? 7
        : 5;

    for (let i = 0; i < count; i++) {
      const x = 36 + (i / Math.max(1, count - 1)) * (W - 72);
      const waveY =
        variation === "statement"
          ? cy + Math.sin(i * 1.35) * 34
          : cy + (i % 2 === 0 ? -8 : 8);
      focalPoints.push({
        x,
        y: waveY,
        angle: variation === "statement" ? (i - 2) * 14 : 0,
        size: variation === "delicate" ? 22 : variation === "festive" ? 28 : 25,
      });
      if (i < count - 1) {
        const midX = x + (W - 72) / (count - 1) / 2;
        secondaryFocals.push({
          x: midX,
          y: cy + (i % 2 === 0 ? 22 : -22),
          angle: i % 2 === 0 ? 15 : -15,
          size: 18,
        });
      }
    }

    // Parallel decorative bands
    borderPaths.push(`M 18 76 L 302 76`);
    borderPaths.push(`M 18 204 L 302 204`);
    if (variation === "festive") {
      borderPaths.push(`M 18 54 L 302 54`);
      borderPaths.push(`M 18 226 L 302 226`);
    }

    vinePaths.push(
      `M 20 ${cy} C 75 ${cy - 48}, 125 ${cy + 48}, 160 ${cy} C 195 ${cy - 48}, 245 ${cy + 48}, 300 ${cy}`
    );
    if (variation !== "delicate") {
      vinePaths.push(
        `M 20 ${cy} C 75 ${cy + 44}, 125 ${cy - 44}, 160 ${cy} C 195 ${cy + 44}, 245 ${cy - 44}, 300 ${cy}`
      );
    }

    const accentCount =
      variation === "delicate" ? 16 : variation === "festive" ? 40 : 26;
    for (let i = 0; i < accentCount; i++) {
      accentPoints.push({
        x: 24 + (i / Math.max(1, accentCount - 1)) * (W - 48),
        y: 66 + rand() * 148,
        angle: rand() * 360,
        size: 5 + rand() * 6,
      });
    }
  } else if (geometry === "collar-twin") {
    // Mirrored twin collar corners
    const leftBase = [
      { x: 64, y: 78, size: 26, angle: -24 },
      { x: 96, y: 124, size: 22, angle: -10 },
      { x: 54, y: 144, size: 18, angle: -38 },
    ];
    const rightBase = leftBase.map((p) => ({
      x: W - p.x,
      y: p.y,
      size: p.size,
      angle: -p.angle,
    }));

    const pickCount = variation === "delicate" ? 2 : 3;
    for (let i = 0; i < pickCount; i++) {
      focalPoints.push(leftBase[i]);
      focalPoints.push(rightBase[i]);
    }

    if (variation === "festive" || variation === "statement") {
      secondaryFocals.push(
        { x: 118, y: 168, size: 19, angle: 12 },
        { x: W - 118, y: 168, size: 19, angle: -12 },
        { x: 84, y: 188, size: 17, angle: -25 },
        { x: W - 84, y: 188, size: 17, angle: 25 }
      );
    } else {
      secondaryFocals.push(
        { x: 108, y: 164, size: 16, angle: 10 },
        { x: W - 108, y: 164, size: 16, angle: -10 }
      );
    }

    vinePaths.push(`M 36 46 Q 68 124, 134 192`);
    vinePaths.push(`M 284 46 Q 252 124, 186 192`);
    borderPaths.push(`M 28 60 L 128 214`);
    borderPaths.push(`M 292 60 L 192 214`);

    const accentCount = variation === "delicate" ? 12 : 24;
    for (let i = 0; i < accentCount / 2; i++) {
      const rx = 38 + rand() * 88;
      const ry = 54 + rand() * 150;
      accentPoints.push({ x: rx, y: ry, angle: rand() * 360, size: 5 + rand() * 5 });
      accentPoints.push({
        x: W - rx,
        y: ry,
        angle: rand() * 360,
        size: 5 + rand() * 5,
      });
    }
  } else {
    // back-medallion, chest-emblem, freeform — lush radial / organic floral burst
    if (variation === "statement") {
      // Dynamic diagonal crescent burst (Modern Statement)
      focalPoints.push(
        { x: cx - 18, y: cy + 8, size: 36, angle: -12 },
        { x: cx + 48, y: cy - 38, size: 28, angle: 18 },
        { x: cx - 64, y: cy + 52, size: 24, angle: -28 },
        { x: cx + 76, y: cy + 28, size: 22, angle: 32 }
      );
      secondaryFocals.push(
        { x: cx - 62, y: cy - 42, size: 21, angle: -34 },
        { x: cx + 18, y: cy + 68, size: 22, angle: 14 },
        { x: cx + 8, y: cy - 76, size: 20, angle: 6 },
        { x: cx - 88, y: cy + 6, size: 18, angle: -52 }
      );
      vinePaths.push(`M 44 226 C 92 150, 180 140, 276 54`);
      vinePaths.push(`M 64 78 C 122 146, 198 164, 266 218`);
      borderPaths.push(`M 54 198 A 104 104 0 1 1 258 92`);
    } else {
      // Radial Mandala / Bouquet Medallion
      focalPoints.push({
        x: cx,
        y: cy,
        size: variation === "delicate" ? 30 : variation === "festive" ? 40 : 35,
        angle: 0,
      });

      const ring1Count =
        variation === "delicate" ? 4 : variation === "classic" ? 6 : 8;
      const ring1Radius = variation === "delicate" ? 66 : 74;

      for (let i = 0; i < ring1Count; i++) {
        const a = (i / ring1Count) * Math.PI * 2 - Math.PI / 2;
        const px = cx + Math.cos(a) * ring1Radius;
        const py = cy + Math.sin(a) * ring1Radius;
        if (i % 2 === 0) {
          focalPoints.push({
            x: px,
            y: py,
            angle: (a * 180) / Math.PI + 90,
            size: variation === "delicate" ? 20 : 25,
          });
        } else {
          secondaryFocals.push({
            x: px,
            y: py,
            angle: (a * 180) / Math.PI + 90,
            size: variation === "delicate" ? 18 : 22,
          });
        }
      }

      if (variation === "festive") {
        const outerCount = 8;
        for (let i = 0; i < outerCount; i++) {
          const a = ((i + 0.5) / outerCount) * Math.PI * 2;
          secondaryFocals.push({
            x: cx + Math.cos(a) * 108,
            y: cy + Math.sin(a) * 100,
            angle: (a * 180) / Math.PI + 90,
            size: 19,
          });
        }
      }

      // Circular wreath vine & border ring
      const rVine = variation === "delicate" ? 64 : 74;
      vinePaths.push(
        `M ${cx - rVine} ${cy} A ${rVine} ${rVine} 0 1 0 ${cx + rVine} ${cy} A ${rVine} ${rVine} 0 1 0 ${cx - rVine} ${cy}`
      );
      if (variation !== "delicate") {
        const rBorder = variation === "festive" ? 112 : 98;
        borderPaths.push(
          `M ${cx - rBorder} ${cy} A ${rBorder} ${rBorder} 0 1 0 ${cx + rBorder} ${cy} A ${rBorder} ${rBorder} 0 1 0 ${cx - rBorder} ${cy}`
        );
      } else {
        borderPaths.push(
          `M ${cx - 88} ${cy} A 88 88 0 0 1 ${cx + 88} ${cy}`
        );
      }
    }

    const accentCount =
      variation === "delicate" ? 14 : variation === "festive" ? 38 : 24;
    for (let i = 0; i < accentCount; i++) {
      const a = (i / accentCount) * Math.PI * 2 + rand() * 0.4;
      const dist = 34 + rand() * (variation === "festive" ? 86 : 68);
      accentPoints.push({
        x: Math.max(22, Math.min(W - 22, cx + Math.cos(a) * dist)),
        y: Math.max(22, Math.min(H - 22, cy + Math.sin(a) * dist)),
        angle: (a * 180) / Math.PI,
        size: 5 + rand() * 6,
      });
    }
  }

  return {
    W,
    H,
    focalPoints,
    secondaryFocals,
    accentPoints,
    vinePaths,
    borderPaths,
  };
}

export function renderOptionComposition(
  option: EmbroideryOption
): RenderedComposition {
  const palette = getPaletteById(option.paletteId);
  const anchors = buildGeometryAnchors(
    option.geometry,
    option.variationId,
    option.seed
  );

  const layers: StitchRenderLayer[] = option.layers.map((recipe, idx) => {
    const role = classifyStitchRole(recipe.stitchId);
    const totalLayers = option.layers.length;

    if (role === "border") {
      return {
        recipe,
        points: anchors.accentPoints.filter((_, i) => i % 2 === idx % 2),
        paths: anchors.borderPaths,
      };
    }

    if (role === "vine") {
      return {
        recipe,
        points: anchors.secondaryFocals.filter((_, i) => i % 2 === 0),
        paths: anchors.vinePaths,
      };
    }

    if (role === "focal") {
      // Distribute focal points across focal layers so every selected focal stitch shines
      const focalLayers = option.layers.filter(
        (l) => classifyStitchRole(l.stitchId) === "focal"
      );
      const focalIndex = focalLayers.findIndex(
        (l) => l.layerId === recipe.layerId
      );
      const combined =
        focalIndex === 0
          ? anchors.focalPoints
          : focalIndex === 1
          ? anchors.secondaryFocals.length > 0
            ? anchors.secondaryFocals
            : anchors.focalPoints.filter((_, i) => i % 2 === 1)
          : anchors.focalPoints
              .concat(anchors.secondaryFocals)
              .filter((_, i) => i % Math.max(2, focalLayers.length) === focalIndex % 2);

      return {
        recipe,
        points:
          combined.length > 0
            ? combined
            : [{ x: anchors.W / 2, y: anchors.H / 2, size: 28, angle: 0 }],
      };
    }

    // Accent stitches (french-knot, seed, fly)
    const stride = Math.max(1, Math.min(2, totalLayers - 2));
    return {
      recipe,
      points: anchors.accentPoints.filter((_, i) => (i + idx) % stride === 0),
    };
  });

  // Sort so borders & vines render underneath focal blooms & accent pearls on top
  const roleOrder: Record<string, number> = {
    border: 0,
    vine: 1,
    focal: 2,
    accent: 3,
  };
  layers.sort(
    (a, b) =>
      roleOrder[classifyStitchRole(a.recipe.stitchId)] -
      roleOrder[classifyStitchRole(b.recipe.stitchId)]
  );

  const round2 = (n: number) => Math.round(n * 100) / 100;
  const normalizedLayers: StitchRenderLayer[] = layers.map((layer) => ({
    ...layer,
    points: layer.points.map((pt) => ({
      ...pt,
      x: round2(pt.x),
      y: round2(pt.y),
      angle: pt.angle !== undefined ? round2(pt.angle) : undefined,
      size: pt.size !== undefined ? round2(pt.size) : undefined,
    })),
  }));

  // Ensure palette is referenced cleanly
  void palette;

  return {
    viewBoxWidth: anchors.W,
    viewBoxHeight: anchors.H,
    layers: normalizedLayers,
  };
}

export function generateFourEmbroideryOptions(params: {
  stitchIds: string[];
  paletteId: string;
  geometry: PlacementGeometry;
  seed: number;
  baseTitle: string;
  aiDescriptions?: Partial<
    Record<
      VariationStyleId,
      {
        title?: string;
        description?: string;
        aiNotes?: string;
        stitchIds?: string[];
        aiConceptImage?: string;
        aiConceptSvg?: string;
      }
    >
  >;
}): EmbroideryOption[] {
  const { stitchIds, paletteId, geometry, seed, baseTitle, aiDescriptions } =
    params;
  const normalizedStitches = ensureStitchList(stitchIds);
  const palette = getPaletteById(paletteId);

  const variations: VariationStyleId[] = [
    "delicate",
    "classic",
    "festive",
    "statement",
  ];

  return variations.map((variationId, vIndex) => {
    const meta = VARIATION_META[variationId];
    const aiOverride = aiDescriptions?.[variationId];

    // Customize stitch subset per variation (preferring AI's variation-specific stitches if provided)
    let chosenStitches =
      aiOverride?.stitchIds && aiOverride.stitchIds.length >= 3
        ? [...aiOverride.stitchIds]
        : [...normalizedStitches];
    if (!aiOverride?.stitchIds) {
      if (variationId === "delicate") {
        chosenStitches = normalizedStitches.slice(
          0,
          Math.min(4, normalizedStitches.length)
        );
      } else if (variationId === "festive") {
        const festiveAddons = ["shisha", "french-knot", "kantha", "bullion-rose"];
        for (const addon of festiveAddons) {
          if (chosenStitches.length >= 6) break;
          if (!chosenStitches.includes(addon)) chosenStitches.push(addon);
        }
      } else if (variationId === "statement") {
        chosenStitches = [
          ...normalizedStitches.slice(1),
          normalizedStitches[0],
        ].slice(0, 5);
      }
    }

    const regionLabelsByRole: Record<string, string[]> = {
      focal: [
        "Hero Centerpiece Blooms",
        "Secondary Petal Clusters",
        "Accent Medallion Crown",
      ],
      vine: ["Sweeping Vine Trails", "Inner Filigree Scrolls", "Delicate Branchwork"],
      border: ["Framing Border Band", "Outer Scallop & Rhythm", "Edge Trim Detail"],
      accent: ["Luminous Thread Pearls", "Sparkling Texture Fill", "Finishing Sprinkles"],
    };

    const roleCounters: Record<string, number> = {
      focal: 0,
      vine: 0,
      border: 0,
      accent: 0,
    };

    const layers: StitchLayerRecipe[] = chosenStitches.map((stitchId, idx) => {
      const def = getStitchById(stitchId);
      const role = classifyStitchRole(stitchId);
      const labelPool = regionLabelsByRole[role];
      const regionLabel = labelPool[roleCounters[role] % labelPool.length];
      roleCounters[role] += 1;

      const color: ThreadColor =
        palette.colors[(idx + vIndex) % palette.colors.length];

      const baseMins =
        def.difficulty === "Artisan"
          ? 28
          : def.difficulty === "Intermediate"
          ? 20
          : 14;
      const estimatedMinutes = Math.round(baseMins * meta.density);

      return {
        layerId: `${variationId}-layer-${idx}-${stitchId}`,
        stitchId,
        regionLabel,
        color,
        strands: def.recommendedStrands,
        estimatedMinutes,
        elementCount: Math.max(4, Math.round(8 * meta.density + idx * 2)),
        order: idx + 1,
      };
    });

    const totalMinutes = layers.reduce((acc, l) => acc + l.estimatedMinutes, 0);

    const hasArtisan = chosenStitches.some(
      (id) => getStitchById(id).difficulty === "Artisan"
    );
    const hasIntermediate = chosenStitches.some(
      (id) => getStitchById(id).difficulty === "Intermediate"
    );
    let difficulty: DifficultyLevel = "Beginner";
    if (hasArtisan || (variationId === "festive" && hasIntermediate)) {
      difficulty = "Artisan";
    } else if (hasIntermediate || meta.difficultyBoost > 0) {
      difficulty = "Intermediate";
    }

    const defaultDescriptions: Record<VariationStyleId, string> = {
      delicate: `Airy, lightweight ${palette.name} arrangement combining ${chosenStitches
        .map((id) => getStitchById(id).name)
        .join(", ")} for effortless everyday elegance.`,
      classic: `Symmetrical heirloom composition weaving ${chosenStitches
        .map((id) => getStitchById(id).name)
        .join(", ")} in balanced jewel-toned harmony.`,
      festive: `Opulent multi-layered celebration piece densely stitched with ${chosenStitches
        .map((id) => getStitchById(id).name)
        .join(", ")} and shimmering metallic zari highlights.`,
      statement: `Bold, contemporary asymmetric sweep spotlighting ${chosenStitches
        .map((id) => getStitchById(id).name)
        .join(", ")} for a head-turning designer silhouette.`,
    };

    return {
      id: `${variationId}-${seed}-${paletteId}`,
      variationId,
      variationTitle: meta.title,
      variationTagline: meta.tagline,
      title: aiOverride?.title ?? `${baseTitle} — ${meta.title.split("· ")[1]}`,
      description: aiOverride?.description ?? defaultDescriptions[variationId],
      seed: seed + vIndex * 31,
      geometry,
      paletteId,
      stitchIds: chosenStitches,
      difficulty,
      totalMinutes,
      layers,
      aiNotes: aiOverride?.aiNotes,
      aiConceptImage: aiOverride?.aiConceptImage,
      aiConceptSvg: aiOverride?.aiConceptSvg,
    };
  });
}

export function generateFourPatternOptions(params: {
  pattern: PatternDesignTemplate;
  paletteId: string;
  geometry: PlacementGeometry;
}): EmbroideryOption[] {
  const { pattern, paletteId, geometry } = params;
  const palette = getPaletteById(paletteId);
  const colorHexes = palette.colors.map((c) => c.hex);

  const variationIds: VariationStyleId[] = [
    "delicate",
    "classic",
    "festive",
    "statement",
  ];

  return variationIds.map((variationId, vIndex) => {
    const meta = VARIATION_META[variationId];

    // Festive adds metallic Zari chain + gleaming Shisha mirror accents to the recipe!
    const stitchIds =
      variationId === "festive"
        ? Array.from(new Set([...pattern.stitchIds, "chain", "shisha"])).slice(0, 6)
        : variationId === "statement"
        ? Array.from(new Set([...pattern.stitchIds, "backstitch"])).slice(0, 6)
        : pattern.stitchIds;

    const layers: StitchLayerRecipe[] = stitchIds.map((stitchId, idx) => {
      const def = getStitchById(stitchId);
      const color: ThreadColor =
        palette.colors[(idx + vIndex) % palette.colors.length];
      const baseMins =
        def.difficulty === "Artisan"
          ? 24
          : def.difficulty === "Intermediate"
          ? 18
          : 12;
      return {
        layerId: `${pattern.id}-${variationId}-layer-${idx}-${stitchId}`,
        stitchId,
        regionLabel:
          idx === 0
            ? "Hero Focal Motif"
            : idx === 1
            ? "Primary Accent & Shading"
            : idx === 2
            ? "Botanical & Texture Fill"
            : "Outline & Pearl Details",
        color,
        strands: def.recommendedStrands,
        estimatedMinutes: Math.round(baseMins * meta.density),
        elementCount: Math.max(5, Math.round(9 * meta.density + idx * 2)),
        order: idx + 1,
      };
    });

    const totalMinutes = layers.reduce((sum, l) => sum + l.estimatedMinutes, 0);
    const svgMarkup = pattern.buildSvg(colorHexes, variationId);

    const variationDescs: Record<VariationStyleId, string> = {
      delicate: `Airy minimalist ${pattern.name} (${pattern.inspirationSource}) — crisp, light stitch density for subtle everyday wear.`,
      classic: `${pattern.description}`,
      festive: `Opulent couture ${pattern.name} framed in a metallic Zari Gold chain wreath with gleaming shisha mirrors and French-knot sparkle.`,
      statement: `Bold contemporary ${pattern.name} framed with crisp zari corner accents and modern stitch contrast.`,
    };

    return {
      id: `pat-${pattern.id}-${variationId}-${paletteId}`,
      variationId,
      variationTitle: meta.title,
      variationTagline: meta.tagline,
      title: `${pattern.name} — ${meta.title.split("· ")[1]}`,
      description: variationDescs[variationId],
      seed: 100 + vIndex * 17,
      geometry,
      paletteId,
      stitchIds,
      difficulty:
        variationId === "festive" && pattern.difficulty !== "Beginner"
          ? "Artisan"
          : pattern.difficulty,
      totalMinutes,
      layers,
      aiNotes: pattern.artisanTip,
      aiConceptSvg: svgMarkup,
      patternId: pattern.id,
    };
  });
}

export function rethreadOptionPalette(
  option: EmbroideryOption,
  newPaletteId: string
): EmbroideryOption {
  const palette = getPaletteById(newPaletteId);
  const vOffset =
    option.variationId === "delicate"
      ? 0
      : option.variationId === "classic"
      ? 1
      : option.variationId === "festive"
      ? 2
      : 3;

  const pattern = option.patternId
    ? getPatternDesignById(option.patternId)
    : undefined;
  const refreshedSvg = pattern
    ? pattern.buildSvg(
        palette.colors.map((c) => c.hex),
        option.variationId
      )
    : option.aiConceptSvg;

  return {
    ...option,
    paletteId: newPaletteId,
    aiConceptSvg: refreshedSvg,
    layers: option.layers.map((layer, idx) => ({
      ...layer,
      color: palette.colors[(idx + vOffset) % palette.colors.length],
    })),
  };
}
