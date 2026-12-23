import { NextRequest, NextResponse } from "next/server";
import { STITCH_LIBRARY } from "@/data/stitches";
import { COLOR_PALETTES, getFabricById, getPaletteById } from "@/data/palettes";
import { GARMENT_TEMPLATES, getGarmentById } from "@/data/garments";
import { PlacementGeometry, VariationStyleId } from "@/types/embroidery";

interface AiRequestBody {
  prompt?: string;
  garmentId?: string;
  fabricId?: string;
  paletteId?: string;
  placementGeometry?: PlacementGeometry;
  imageBase64?: string;
  apiKey?: string;
}

interface VariationPlan {
  title: string;
  description: string;
  aiNotes: string;
  stitchIds?: string[];
  aiConceptImage?: string;
  aiConceptSvg?: string;
}

interface AiConceptPayload {
  source: "gemini" | "local-smart";
  title: string;
  paletteId: string;
  garmentId: string;
  stitchIds: string[];
  artisanSummary: string;
  imagesGenerated: number;
  imageMode?: "raster" | "vector-svg" | "procedural";
  variations: Record<VariationStyleId, VariationPlan>;
}

const VALID_STITCH_IDS = new Set(STITCH_LIBRARY.map((s) => s.id));
const VALID_PALETTE_IDS = new Set(COLOR_PALETTES.map((p) => p.id));
const VALID_GARMENT_IDS = new Set(GARMENT_TEMPLATES.map((g) => g.id));

function sanitizeAndTagSvg(
  rawSvg: string | undefined,
  validStitchIds: string[]
): { dataUrl: string; svgMarkup: string } | undefined {
  if (!rawSvg || typeof rawSvg !== "string") return undefined;
  const match = rawSvg.match(/<svg[\s\S]*?<\/svg>/i);
  if (!match) return undefined;
  let svg = match[0]
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "")
    .replace(/<(iframe|object|embed)[\s\S]*?>[\s\S]*?<\/\1>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");
  if (!svg.includes("xmlns=")) {
    svg = svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
  }

  // Normalize any data-stitch attribute to a valid stitch ID in this variation
  const fallbackStitches =
    validStitchIds.length > 0 ? validStitchIds : ["satin", "french-knot", "stem"];
  const validSet = new Set(fallbackStitches);
  let fallbackIdx = 0;

  svg = svg.replace(/data-stitch\s*=\s*"([^"]+)"/gi, (_m, rawId: string) => {
    const cleaned = rawId.trim().toLowerCase();
    if (validSet.has(cleaned)) return `data-stitch="${cleaned}"`;
    const matched = fallbackStitches.find(
      (id) => cleaned.includes(id) || id.includes(cleaned)
    );
    const chosen = matched ?? fallbackStitches[fallbackIdx++ % fallbackStitches.length];
    return `data-stitch="${chosen}"`;
  });

  // If Gemini forgot data-stitch tags completely, tag top-level <g> or drawable elements automatically
  if (!/data-stitch\s*=/i.test(svg)) {
    let idx = 0;
    const hasGroups = /<g[\s>]/i.test(svg);
    if (hasGroups) {
      svg = svg.replace(/<g(?=[\s>])/gi, () => {
        const sid = fallbackStitches[idx++ % fallbackStitches.length];
        return `<g data-stitch="${sid}"`;
      });
    } else {
      svg = svg.replace(/<(path|ellipse|circle|rect|polygon|polyline|line)(?=[\s>])/gi, (m) => {
        const sid = fallbackStitches[idx++ % fallbackStitches.length];
        return `${m} data-stitch="${sid}"`;
      });
    }
  }

  const base64 = Buffer.from(svg, "utf8").toString("base64");
  return {
    dataUrl: `data:image/svg+xml;base64,${base64}`,
    svgMarkup: svg,
  };
}

function buildSmartLocalConcept(
  prompt: string,
  requestedGarmentId?: string,
  requestedPaletteId?: string
): AiConceptPayload {
  const lower = prompt.toLowerCase();

  let garmentId =
    requestedGarmentId && VALID_GARMENT_IDS.has(requestedGarmentId)
      ? requestedGarmentId
      : "kurta";

  const paletteId =
    requestedPaletteId && VALID_PALETTE_IDS.has(requestedPaletteId)
      ? requestedPaletteId
      : "royal-peacock-zari";

  const matched: string[] = [];
  const keywordMap: Array<[string[], string]> = [
    [["panda", "animal", "cat", "dog", "bird", "fur", "bear", "tiger"], "long-short"],
    [["mirror", "shisha", "sparkle", "kutch", "gujarati"], "shisha"],
    [["rose", "3d", "bullion", "bridal", "zardozi"], "bullion-rose"],
    [["woven", "spider", "boho", "bouquet", "denim"], "woven-wheel"],
    [["kantha", "ripple", "bengali", "wave", "saree"], "kantha"],
    [["peacock", "lotus", "ombre", "shade", "feather", "paint"], "long-short"],
    [["daisy", "floral", "flower", "petal", "garden", "bamboo", "leaf"], "lazy-daisy"],
    [["satin", "gloss", "silk", "bold", "fill", "panda"], "satin"],
    [["knot", "pearl", "moti", "dot", "bud", "eye"], "french-knot"],
    [["chain", "aari", "scroll", "swirl", "kashmiri"], "chain"],
    [["herringbone", "chikan", "shadow", "band", "border"], "herringbone"],
    [["cross", "phulkari", "geometric", "diamond", "pixel"], "cross-stitch"],
    [["scallop", "edge", "trim", "blanket", "sun"], "blanket"],
    [["vine", "stem", "bamboo", "stalk", "botanical"], "stem"],
    [["fern", "branch", "plume"], "feather"],
    [["confetti", "star", "sprinkle", "spark"], "seed"],
    [["filigree", "fine", "outline", "line"], "backstitch"],
  ];

  for (const [keywords, stitchId] of keywordMap) {
    if (keywords.some((k) => lower.includes(k)) && !matched.includes(stitchId)) {
      matched.push(stitchId);
    }
  }

  const balancedFallbacks = [
    "satin",
    "long-short",
    "french-knot",
    "stem",
    "lazy-daisy",
    "chain",
  ];
  for (const fb of balancedFallbacks) {
    if (matched.length >= 5) break;
    if (!matched.includes(fb)) matched.push(fb);
  }
  const stitchIds = matched.slice(0, 5);

  const cleanTheme =
    prompt.trim().length > 0
      ? prompt
          .trim()
          .split(/\s+/)
          .slice(0, 4)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" ")
      : "Royal Jewel Atelier";

  return {
    source: "local-smart",
    title: `${cleanTheme} Embroidery`,
    paletteId,
    garmentId,
    stitchIds,
    imagesGenerated: 0,
    imageMode: "procedural",
    artisanSummary: `Curated a 5-stitch embroidery recipe for "${
      prompt.trim() || "colorful clothing art"
    }".`,
    variations: {
      delicate: {
        title: `${cleanTheme} — Delicate Accent`,
        description:
          "Airy, beginner-friendly hand-embroidery accent with clean outlines and delicate thread highlights.",
        aiNotes:
          "Use 2–3 strands for crisp outlines and light textured accents.",
      },
      classic: {
        title: `${cleanTheme} — Balanced Classic`,
        description:
          "Harmonious hand-stitched centerpiece combining smooth satin fills, textured details, and framing botanicals.",
        aiNotes:
          "Work the background stems first, then build your focal satin and thread-painted fills.",
      },
      festive: {
        title: `${cleanTheme} — Lush Festive`,
        description:
          "Rich couture celebration embroidery adorned with metallic zari gold, mirror highlights, and lush multi-stitch layering.",
        aiNotes:
          "Stabilize the garment fabric with wash-away backing before dense festive stitching.",
      },
      statement: {
        title: `${cleanTheme} — Modern Statement`,
        description:
          "Bold contemporary graphic embroidery with striking contrast and expressive stitch textures.",
        aiNotes:
          "Pair 6-strand dimensional focal stitches with crisp 2-strand metallic outlines.",
      },
    },
  };
}

async function generateBespokeEmbroideredSvg(params: {
  apiKey: string;
  subject: string;
  variationKey: VariationStyleId;
  variationTitle: string;
  stitchIds: string[];
  stitchNames: string;
  paletteColors: string;
  fabricHex: string;
  referenceImageBase64?: string;
}): Promise<{ dataUrl: string; svgMarkup: string } | undefined> {
  const {
    apiKey,
    subject,
    variationKey,
    variationTitle,
    stitchIds,
    stitchNames,
    paletteColors,
    fabricHex,
    referenceImageBase64,
  } = params;

  const styleDirection: Record<VariationStyleId, string> = {
    delicate:
      "Delicate Accent style: minimalist, airy, dainty hand-embroidery of the subject with clean stitched outlines, delicate sprig accents, and lots of breathing room.",
    classic:
      "Balanced Classic style: charming, richly detailed centered hand-embroidery of the subject with smooth satin-stitched fills, expressive face/body details, and symmetrical botanical accents.",
    festive:
      "Lush Festive Couture style: opulent royal hand-embroidery of the subject framed inside an ornate metallic zari gold wreath/arch (#FBBF24, #FDE68A) with sparkling mirror-work discs, French knot clusters, and colorful silk flowers.",
    statement:
      "Modern Statement style: bold contemporary graphic & colorful folk hand-embroidery of the subject with expressive color-blocking, starburst stitches, and dynamic asymmetric accents.",
  };

  const svgPrompt = `You are a master embroidery illustrator. Create a single gorgeous, unmistakable, detailed hand-embroidery SVG artwork depicting: "${subject}".
Variation: ${variationTitle} — ${styleDirection[variationKey]}
Stitches to visually represent: ${stitchNames}.
Thread colors to use prominently: ${paletteColors} (plus natural subject colors like crisp white #FFFDF8 & charcoal #1C1924 if depicting a panda, or natural vivid colors appropriate to the subject so it is 100% recognizable!).
The SVG will be placed ON TOP of clothing fabric color ${fabricHex}, so DO NOT draw a solid background rectangle—keep the SVG background transparent!

Strict SVG rules:
1. Return ONLY raw valid <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 225">...</svg> with NO markdown fences and NO explanation text.
2. Make the subject ("${subject}") LARGE, centered around (180, 112), filling ~75% of the frame, and immediately recognizable!
3. Give it authentic hand-embroidery texture:
   - Include a subtle <defs><filter id="stitchShadow"><feDropShadow dx="0" dy="1.5" stdDeviation="1.8" flood-color="#000" flood-opacity="0.45"/></filter></defs> and apply filter="url(#stitchShadow)" to main stitched groups.
   - Use stroke-linecap="round", stroke-linejoin="round", dashed stitch outlines (stroke-dasharray="4 2.5"), parallel satin-stitch texture lines, and clustered French-knot circles.
   - Use 35 to 75 clean, well-crafted SVG elements (<path>, <ellipse>, <circle>, <line>, <g>) for rich detail.
4. CRITICAL FOR INTERACTIVE STITCH SELECTION: Group EVERY visual element inside a semantic <g data-stitch="STITCH_ID"> group using ONLY these exact stitch IDs: ${stitchIds.join(", ")}.
   For example: put satin-filled areas in <g data-stitch="satin">...</g>, stems/bamboo in <g data-stitch="stem">...</g>, French knot dots/blossoms in <g data-stitch="french-knot">...</g>, outlines in <g data-stitch="backstitch">...</g>, etc. Every single stitch ID in [${stitchIds.join(", ")}] should appear on at least one <g data-stitch="..."> group!
5. No <text> elements, no <script>, no external links.`;

  const parts: Array<Record<string, unknown>> = [{ text: svgPrompt }];
  if (referenceImageBase64 && referenceImageBase64.startsWith("data:image/")) {
    const [header, data] = referenceImageBase64.split(",");
    const mimeMatch = header.match(/data:(image\/[a-zA-Z0-9.+-]+);base64/);
    if (mimeMatch && data) {
      parts.push({
        inlineData: { mimeType: mimeMatch[1], data },
      });
    }
  }

  const svgModels = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];

  for (const model of svgModels) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(24000),
          body: JSON.stringify({
            contents: [{ role: "user", parts }],
            generationConfig: {
              temperature: 0.75,
              maxOutputTokens: 4096,
            },
          }),
        }
      );

      if (!res.ok) continue;
      const json = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const text = json.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
      const result = sanitizeAndTagSvg(text, stitchIds);
      if (result) return result;
    } catch {
      // try next model
    }
  }
  return undefined;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AiRequestBody;
    const prompt = (body.prompt ?? "").trim();
    const effectiveKey = (body.apiKey || process.env.GEMINI_API_KEY || "").trim();

    if (!effectiveKey) {
      return NextResponse.json(
        buildSmartLocalConcept(prompt, body.garmentId, body.paletteId),
        { status: 200 }
      );
    }

    const activeGarment = getGarmentById(body.garmentId || "kurta");
    const activeFabric = getFabricById(
      body.fabricId || activeGarment.defaultFabricId
    );
    const activePalette = getPaletteById(
      body.paletteId || "royal-peacock-zari"
    );

    const stitchCatalogSummary = STITCH_LIBRARY.map(
      (s) => `${s.id} (${s.displayName}: ${s.bestFor})`
    ).join("\n");
    const paletteCatalogSummary = COLOR_PALETTES.map(
      (p) => `${p.id} (${p.name}: ${p.description})`
    ).join("\n");
    const garmentSummary = GARMENT_TEMPLATES.map(
      (g) => `${g.id} (${g.name})`
    ).join(", ");

    const systemInstruction = `You are a master couture hand-embroidery designer for ZariGlow Studio.
The user wants to embroider this subject/idea onto clothing: "${
      prompt || "Cute panda eating bamboo shoots"
    }".
Selected clothing: ${activeGarment.name} on ${activeFabric.name} (${
      activeFabric.texture
    }) using thread palette "${activePalette.name}" (${activePalette.colors
      .map((c) => c.name)
      .join(", ")}).

Return ONLY valid JSON matching this exact schema:
{
  "title": "Short 2-4 word artwork title featuring the user's exact subject (e.g. Bamboo Panda Art)",
  "paletteId": "valid palette ID (keep '${activePalette.id}' unless user asked for another color mood)",
  "garmentId": "valid garment ID (keep '${activeGarment.id}' unless user specifically named another garment)",
  "stitchIds": ["4 to 6 valid stitch IDs that are genuinely the BEST stitches to hand-embroider this exact subject"],
  "artisanSummary": "2-sentence overview explaining how these exact stitches bring the user's subject to life on fabric",
  "variations": {
    "delicate": {
      "title": "Short title for delicate version of the subject",
      "description": "1 sentence describing this delicate minimalist embroidery of the user's subject",
      "aiNotes": "practical sewing tip for this exact subject",
      "stitchIds": ["3 to 4 valid stitch IDs ideal for the delicate version"]
    },
    "classic": {
      "title": "Short title for classic version of the subject",
      "description": "1 sentence describing this balanced classic hand-embroidery of the user's subject",
      "aiNotes": "practical sewing tip",
      "stitchIds": ["4 to 5 valid stitch IDs ideal for the classic version"]
    },
    "festive": {
      "title": "Short title for festive zari version of the subject",
      "description": "1 sentence describing this lush ornate festive embroidery with zari gold accents",
      "aiNotes": "practical sewing tip",
      "stitchIds": ["5 to 6 valid stitch IDs ideal for the lush festive version"]
    },
    "statement": {
      "title": "Short title for modern statement version of the subject",
      "description": "1 sentence describing this bold modern contemporary embroidery of the user's subject",
      "aiNotes": "practical sewing tip",
      "stitchIds": ["4 to 5 valid stitch IDs ideal for the modern statement version"]
    }
  }
}

Valid stitch IDs:
${stitchCatalogSummary}

Valid palette IDs:
${paletteCatalogSummary}

Valid garment IDs: ${garmentSummary}`;

    const parts: Array<Record<string, unknown>> = [{ text: systemInstruction }];

    if (body.imageBase64 && body.imageBase64.startsWith("data:image/")) {
      const [header, data] = body.imageBase64.split(",");
      const mimeMatch = header.match(/data:(image\/[a-zA-Z0-9.+-]+);base64/);
      if (mimeMatch && data) {
        parts.push({
          inlineData: { mimeType: mimeMatch[1], data },
        });
      }
    }

    const textModels = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];

    let json: Record<string, unknown> | null = null;
    const errors: string[] = [];

    for (const model of textModels) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
            effectiveKey
          )}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: AbortSignal.timeout(12000),
            body: JSON.stringify({
              contents: [{ role: "user", parts }],
              generationConfig: {
                temperature: 0.75,
                responseMimeType: "application/json",
              },
            }),
          }
        );
        if (res.ok) {
          json = (await res.json()) as Record<string, unknown>;
          break;
        }
        errors.push(`${model} (${res.status})`);
      } catch (err) {
        errors.push(
          `${model} (${err instanceof Error ? err.message : "error"})`
        );
      }
    }

    if (!json) {
      return NextResponse.json(
        {
          ...buildSmartLocalConcept(prompt, body.garmentId, body.paletteId),
          artisanSummary: `Gemini API note (${
            errors[0] || "unavailable"
          }), so ZariGlow's smart local engine composed 4 options for you.`,
        },
        { status: 200 }
      );
    }

    const candidates = json.candidates as
      | Array<{ content?: { parts?: Array<{ text?: string }> } }>
      | undefined;
    const rawText: string = candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    const parsed = JSON.parse(rawText);
    const fallback = buildSmartLocalConcept(
      prompt,
      body.garmentId,
      body.paletteId
    );

    const filterValidStitches = (arr: unknown, fb: string[]) => {
      if (!Array.isArray(arr)) return fb;
      const valid = arr.filter(
        (id): id is string => typeof id === "string" && VALID_STITCH_IDS.has(id)
      );
      return valid.length >= 3 ? valid.slice(0, 6) : fb;
    };

    const masterStitches = filterValidStitches(
      parsed.stitchIds,
      fallback.stitchIds
    );
    const resolvedGarmentId = VALID_GARMENT_IDS.has(parsed.garmentId)
      ? parsed.garmentId
      : fallback.garmentId;
    const resolvedPaletteId = VALID_PALETTE_IDS.has(parsed.paletteId)
      ? parsed.paletteId
      : fallback.paletteId;

    const resolvedPalette = getPaletteById(resolvedPaletteId);
    const paletteColorList = resolvedPalette.colors
      .map((c) => `${c.name} (${c.hex})`)
      .join(", ");

    const variationKeys: VariationStyleId[] = [
      "delicate",
      "classic",
      "festive",
      "statement",
    ];

    // Generate 4 BESPOKE SUBJECT-ACCURATE EMBROIDERED SVG ARTWORKS IN PARALLEL using Gemini!
    // Works on FREE Gemini API keys with zero raster quota errors, overlays cleanly onto ANY clothing fabric!
    const svgPromises = variationKeys.map((vKey) => {
      const vPlan = parsed.variations?.[vKey];
      const vStitches = filterValidStitches(vPlan?.stitchIds, masterStitches);
      const stitchNames = vStitches
        .map((id) => STITCH_LIBRARY.find((s) => s.id === id)?.name ?? id)
        .join(", ");

      return generateBespokeEmbroideredSvg({
        apiKey: effectiveKey,
        subject: prompt || parsed.title || "Cute panda eating bamboo",
        variationKey: vKey,
        variationTitle: vPlan?.title || fallback.variations[vKey].title,
        stitchIds: vStitches,
        stitchNames,
        paletteColors: paletteColorList,
        fabricHex: activeFabric.hex,
        referenceImageBase64: body.imageBase64,
      });
    });

    const generatedArtworks = await Promise.all(svgPromises);
    const imagesGenerated = generatedArtworks.filter(Boolean).length;

    const variations = {} as Record<VariationStyleId, VariationPlan>;
    variationKeys.forEach((vKey, idx) => {
      const vPlan = parsed.variations?.[vKey] ?? fallback.variations[vKey];
      variations[vKey] = {
        title: vPlan.title || fallback.variations[vKey].title,
        description: vPlan.description || fallback.variations[vKey].description,
        aiNotes: vPlan.aiNotes || fallback.variations[vKey].aiNotes,
        stitchIds: filterValidStitches(vPlan.stitchIds, masterStitches),
        aiConceptImage: generatedArtworks[idx]?.dataUrl,
        aiConceptSvg: generatedArtworks[idx]?.svgMarkup,
      };
    });

    const payload: AiConceptPayload = {
      source: "gemini",
      title:
        typeof parsed.title === "string" && parsed.title.trim()
          ? parsed.title.trim()
          : fallback.title,
      paletteId: resolvedPaletteId,
      garmentId: resolvedGarmentId,
      stitchIds: masterStitches,
      artisanSummary:
        typeof parsed.artisanSummary === "string"
          ? parsed.artisanSummary
          : fallback.artisanSummary,
      imagesGenerated,
      imageMode: imagesGenerated > 0 ? "vector-svg" : "procedural",
      variations,
    };

    return NextResponse.json(payload, { status: 200 });
  } catch {
    return NextResponse.json(
      buildSmartLocalConcept("Vibrant Jewel Embroidery", "kurta"),
      { status: 200 }
    );
  }
}
