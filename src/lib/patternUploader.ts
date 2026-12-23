import { PatternDesignTemplate, VariationStyleId } from "@/types/embroidery";
import { getPaletteSlots, wrapPatternSvg } from "@/data/patterns/svgHelpers";

/**
 * Persisted blueprint for a user-uploaded custom embroidery pattern.
 * Stores 5 clean, color-segmented embroidery stitch layers extracted from any uploaded image
 * so that EVERY uploaded pattern follows 100% of ZariGlow's guidelines:
 *  1. Every component/stitch layer highlights independently on hover & clicks to its video tutorial
 *  2. Thread Palettes live-recolor every layer of the uploaded pattern
 *  3. Draggable, resizable, and rotatable on any Blank Dress, Kurta, Jacket, Saree, or Tote
 *  4. Supports all 4 variations (Delicate, Classic, Festive, Modern Statement) & B&W Tracing Export
 */
export interface CustomUploadedPatternRecord {
  id: string;
  name: string;
  createdAt: string;
  /** 5 semantic stitch layers: [long-short, satin, lazy-daisy, stem, french-knot] */
  layers: Array<{
    stitchId: string;
    /** Array of [x, y, len, angleDeg] stitch strokes in 360x280 viewBox */
    strokes: Array<[number, number, number, number]>;
  }>;
  /** Crisp contour outline strokes for Delicate / Sketched variation */
  outlineStrokes: Array<[number, number, number, number]>;
}

const STORAGE_KEY = "zariglow_custom_patterns_v1";

export function loadUploadedPatternRecords(): CustomUploadedPatternRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveUploadedPatternRecords(
  records: CustomUploadedPatternRecord[]
): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // ignore storage quota errors
  }
}

/**
 * Hydrates a stored CustomUploadedPatternRecord into a full PatternDesignTemplate
 * that behaves identically to built-in ZariGlow patterns (palette-reactive, interactive per-stitch,
 * 4 variations, B&W tracing).
 */
export function hydrateCustomPatternTemplate(
  record: CustomUploadedPatternRecord
): PatternDesignTemplate {
  const stitchIds = record.layers
    .filter((l) => l.strokes.length > 0)
    .map((l) => l.stitchId);
  const safeStitchIds =
    stitchIds.length >= 2
      ? stitchIds
      : ["long-short", "satin", "lazy-daisy", "stem", "french-knot"];

  return {
    id: record.id,
    name: record.name,
    subtitle: "Custom Uploaded Pattern · 5 interactive palette-reactive stitch layers",
    category: "whimsical",
    inspirationSource: "Custom Upload",
    inspirationUrl: "",
    difficulty: "Intermediate",
    recommendedPaletteId: "royal-peacock-zari",
    recommendedFabricId: "royal-plum",
    stitchIds: safeStitchIds,
    description: `Uploaded custom embroidery design "${record.name}" converted into ${safeStitchIds.length} interactive stitch layers — hover any area to see its stitch, switch Thread Palettes live, or drag/resize onto your blank Dress or Kurta.`,
    artisanTip:
      "Follow the highlighted stitch zones layer by layer: start with Stem & Satin structural fills, then thread-paint with Long & Short and finish with French Knot accents.",
    buildSvg: (colors: string[], variation: VariationStyleId) => {
      const { c0, c1, c2, c3, c4 } = getPaletteSlots(colors);
      const paletteByIndex = [c0, c2, c1, c3, c4];
      const isDelicate = variation === "delicate";

      if (isDelicate && record.outlineStrokes.length > 0) {
        // Delicate Accent: crisp fine hand-sketched outline embroidery of the uploaded image
        const paths = record.outlineStrokes
          .map(([x, y, len, ang]) => {
            const rad = (ang * Math.PI) / 180;
            const dx = Math.cos(rad) * (len * 0.5);
            const dy = Math.sin(rad) * (len * 0.5);
            return `<line x1="${(x - dx).toFixed(1)}" y1="${(y - dy).toFixed(
              1
            )}" x2="${(x + dx).toFixed(1)}" y2="${(y + dy).toFixed(
              1
            )}" stroke="${c0}" stroke-width="2" stroke-linecap="round"/>`;
          })
          .join("");
        return wrapPatternSvg(
          `<g data-stitch="backstitch">${paths}</g>`,
          variation,
          colors
        );
      }

      const layerMarkup = record.layers
        .map((layer, idx) => {
          if (layer.strokes.length === 0) return "";
          const col = paletteByIndex[idx % paletteByIndex.length];

          if (layer.stitchId === "french-knot") {
            const dots = layer.strokes
              .map(
                ([x, y, len]) =>
                  `<circle cx="${x}" cy="${y}" r="${Math.max(
                    2.1,
                    Math.min(4.2, len * 0.35)
                  ).toFixed(
                    1
                  )}" fill="${col}" stroke="#FFFDF8" stroke-opacity="0.45" stroke-width="0.6"/>`
              )
              .join("");
            return `<g data-stitch="french-knot">${dots}</g>`;
          }

          const strokeWidth =
            layer.stitchId === "satin"
              ? 3.8
              : layer.stitchId === "long-short"
              ? 3.4
              : layer.stitchId === "lazy-daisy"
              ? 3.2
              : 2.6;

          const lines = layer.strokes
            .map(([x, y, len, ang]) => {
              const rad = (ang * Math.PI) / 180;
              const dx = Math.cos(rad) * (len * 0.5);
              const dy = Math.sin(rad) * (len * 0.5);
              return `<line x1="${(x - dx).toFixed(1)}" y1="${(y - dy).toFixed(
                1
              )}" x2="${(x + dx).toFixed(1)}" y2="${(y + dy).toFixed(
                1
              )}" stroke="${col}" stroke-width="${strokeWidth}" stroke-linecap="round"/>`;
            })
            .join("");

          return `<g data-stitch="${layer.stitchId}">${lines}</g>`;
        })
        .join("");

      return wrapPatternSvg(layerMarkup, variation, colors);
    },
  };
}

/**
 * Converts ANY uploaded image file (PNG/JPG/WEBP) into a compliant, multi-layer,
 * palette-reactive, interactive ZariGlow embroidery pattern completely offline in the browser!
 */
export async function convertImageFileToEmbroideryPattern(
  file: File
): Promise<CustomUploadedPatternRecord> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === "string"
        ? resolve(reader.result)
        : reject(new Error("Could not read image file"));
    reader.onerror = () => reject(new Error("Image read failed"));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Invalid image"));
    el.src = dataUrl;
  });

  // Sample onto a clean 72x56 embroidery stitch grid (proportional to 360x280 viewBox)
  const GW = 72;
  const GH = 56;
  const canvas = document.createElement("canvas");
  canvas.width = GW;
  canvas.height = GH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, GW, GH);

  // Fit image neatly inside padding
  const pad = 4;
  const availW = GW - pad * 2;
  const availH = GH - pad * 2;
  const scale = Math.min(availW / img.naturalWidth, availH / img.naturalHeight);
  const drawW = img.naturalWidth * scale;
  const drawH = img.naturalHeight * scale;
  const ox = (GW - drawW) / 2;
  const oy = (GH - drawH) / 2;
  ctx.drawImage(img, ox, oy, drawW, drawH);

  const imgData = ctx.getImageData(0, 0, GW, GH);
  const data = imgData.data;

  // Step 1: Edge flood-fill to mark outer white/near-white background as transparent
  const isBg = new Uint8Array(GW * GH);
  const queue: number[] = [];

  const isNearWhite = (idx: number) => {
    const r = data[idx * 4];
    const g = data[idx * 4 + 1];
    const b = data[idx * 4 + 2];
    const a = data[idx * 4 + 3];
    if (a < 30) return true;
    return r >= 232 && g >= 232 && b >= 232 && Math.max(r, g, b) - Math.min(r, g, b) <= 26;
  };

  for (let x = 0; x < GW; x++) {
    for (const y of [0, GH - 1]) {
      const i = y * GW + x;
      if (isNearWhite(i) && !isBg[i]) {
        isBg[i] = 1;
        queue.push(i);
      }
    }
  }
  for (let y = 0; y < GH; y++) {
    for (const x of [0, GW - 1]) {
      const i = y * GW + x;
      if (isNearWhite(i) && !isBg[i]) {
        isBg[i] = 1;
        queue.push(i);
      }
    }
  }

  let head = 0;
  while (head < queue.length) {
    const cur = queue[head++];
    const cx = cur % GW;
    const cy = Math.floor(cur / GW);
    const neighbors = [
      [cx - 1, cy],
      [cx + 1, cy],
      [cx, cy - 1],
      [cx, cy + 1],
    ];
    for (const [nx, ny] of neighbors) {
      if (nx >= 0 && nx < GW && ny >= 0 && ny < GH) {
        const ni = ny * GW + nx;
        if (!isBg[ni] && isNearWhite(ni)) {
          isBg[ni] = 1;
          queue.push(ni);
        }
      }
    }
  }

  // Step 2: Classify every foreground cell into 5 semantic embroidery stitch layers
  // Layer 0 (long-short): Warm / neutral / light fur & main fills
  // Layer 1 (satin): Green / cool structural fills (e.g. bamboo, foliage, main blocks)
  // Layer 2 (lazy-daisy): Warm vivid reds/pinks/oranges (e.g. blossoms, focal accents)
  // Layer 3 (stem): Dark contour & outline strokes
  // Layer 4 (french-knot): Bright highlights, yellows, purples & fine scattered details
  const buckets: Array<Array<[number, number, number, number]>> = [
    [],
    [],
    [],
    [],
    [],
  ];
  const outlineStrokes: Array<[number, number, number, number]> = [];

  const lumAt = (x: number, y: number) => {
    const i = y * GW + x;
    if (isBg[i]) return 255;
    return 0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2];
  };

  for (let y = 1; y < GH - 1; y++) {
    for (let x = 1; x < GW - 1; x++) {
      const i = y * GW + x;
      if (isBg[i]) continue;

      const r = data[i * 4];
      const g = data[i * 4 + 1];
      const b = data[i * 4 + 2];
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      // Local gradient for authentic stitch flow direction
      const gx = lumAt(x + 1, y) - lumAt(x - 1, y);
      const gy = lumAt(x, y + 1) - lumAt(x, y - 1);
      const gradMag = Math.hypot(gx, gy);
      const tangentAngle = Math.round(((Math.atan2(gy, gx) * 180) / Math.PI + 90) % 180);

      // Map grid cell to 360x280 SVG coordinates
      const sx = Number((x * (360 / GW) + 2.5).toFixed(1));
      const sy = Number((y * (280 / GH) + 2.5).toFixed(1));

      if (gradMag > 52) {
        outlineStrokes.push([sx, sy, 6.2, tangentAngle]);
      }

      // Skip every other cell on dense interior fills to keep SVG super crisp & lightweight
      if (gradMag <= 40 && (x + y) % 2 === 1) continue;

      if (lum < 72) {
        // Dark outlines & charcoal areas -> Stem / contour layer
        buckets[3].push([sx, sy, 6.8, tangentAngle]);
      } else if (sat > 0.28 && r > g + 22 && r > b + 15) {
        // Vivid red / coral / pink / orange blossoms -> Lazy Daisy layer
        buckets[2].push([sx, sy, 7.2, tangentAngle]);
      } else if (sat > 0.22 && g >= r && g >= b - 10) {
        // Greens / teals (bamboo, stems, leaves) -> Satin Stitch layer
        buckets[1].push([sx, sy, 7.6, tangentAngle]);
      } else if (sat > 0.28 && (b > r || (r > 190 && g > 160 && b < 120))) {
        // Bright gold / purple / blue accents -> French Knot layer
        buckets[4].push([sx, sy, 6.4, tangentAngle]);
      } else {
        // Soft light / cream / neutral focal body -> Long & Short thread painting
        buckets[0].push([sx, sy, 7.4, tangentAngle]);
      }
    }
  }

  const baseName = file.name
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();

  return {
    id: `custom-upload-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: baseName || "Custom Embroidered Pattern",
    createdAt: new Date().toISOString(),
    layers: [
      { stitchId: "long-short", strokes: buckets[0].slice(0, 380) },
      { stitchId: "satin", strokes: buckets[1].slice(0, 360) },
      { stitchId: "lazy-daisy", strokes: buckets[2].slice(0, 320) },
      { stitchId: "stem", strokes: buckets[3].slice(0, 380) },
      { stitchId: "french-knot", strokes: buckets[4].slice(0, 260) },
    ],
    outlineStrokes: outlineStrokes.slice(0, 520),
  };
}
