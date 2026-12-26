export type VariationStyleId = "delicate" | "classic" | "festive" | "statement";

export type GarmentCategory = "ethnic" | "western" | "custom";

export type PlacementGeometry =
  | "neckline"
  | "back-medallion"
  | "border"
  | "collar-twin"
  | "chest-emblem"
  | "freeform";

export type StitchCategory =
  | "floral"
  | "outline"
  | "fill"
  | "border"
  | "traditional";

export type DifficultyLevel = "Beginner" | "Intermediate" | "Artisan";

export interface ThreadColor {
  id: string;
  name: string;
  hex: string;
  dmcCode: string;
  anchorCode: string;
  finish: "Silk" | "Metallic Zari" | "Cotton Floss";
}

export interface ColorPalette {
  id: string;
  name: string;
  mood: string;
  tier: "vibrant" | "simple";
  description: string;
  colors: ThreadColor[];
}

export interface StitchStep {
  title: string;
  instruction: string;
}

export interface StitchDefinition {
  id: string;
  name: string;
  traditionalName: string;
  displayName: string;
  category: StitchCategory;
  difficulty: DifficultyLevel;
  recommendedStrands: string;
  bestFor: string;
  description: string;
  tip: string;
  accentColor: string;
  youtubeId: string;
  youtubeTitle: string;
  youtubeChannel: string;
  searchQuery: string;
  durationLabel: string;
  steps: StitchStep[];
  animationType:
    | "satin"
    | "french-knot"
    | "lazy-daisy"
    | "chain"
    | "bullion-rose"
    | "shisha"
    | "kantha"
    | "stem"
    | "feather"
    | "herringbone"
    | "woven-wheel"
    | "long-short"
    | "cross-stitch"
    | "blanket"
    | "backstitch"
    | "split"
    | "fly"
    | "seed";
}

export interface FabricOption {
  id: string;
  name: string;
  hex: string;
  secondaryHex: string;
  texture: string;
}

export interface GarmentPlacementZone {
  id: string;
  label: string;
  geometry: PlacementGeometry;
  /** Default box inside 400x480 garment SVG viewBox */
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface GarmentTemplate {
  id: string;
  name: string;
  category: GarmentCategory;
  subtitle: string;
  defaultFabricId: string;
  placements: GarmentPlacementZone[];
}

export interface StitchLayerRecipe {
  layerId: string;
  stitchId: string;
  regionLabel: string;
  color: ThreadColor;
  strands: string;
  estimatedMinutes: number;
  elementCount: number;
  order: number;
}

export interface EmbroideryOption {
  id: string;
  variationId: VariationStyleId;
  variationTitle: string;
  variationTagline: string;
  title: string;
  description: string;
  seed: number;
  geometry: PlacementGeometry;
  paletteId: string;
  stitchIds: string[];
  difficulty: DifficultyLevel;
  totalMinutes: number;
  layers: StitchLayerRecipe[];
  aiNotes?: string;
  aiConceptImage?: string;
  aiConceptSvg?: string;
  patternId?: string;
}

export interface CuratedDesign {
  id: string;
  title: string;
  subtitle: string;
  traditionTag: string;
  garmentId: string;
  placementId: string;
  fabricId: string;
  paletteId: string;
  stitchIds: string[];
  seed: number;
  featuredPrompt: string;
  story: string;
}

export interface PhotoPlacementTransform {
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  scale: number; // 0.35..1.8
  rotation: number; // -180..180
  opacity: number; // 0.5..1
}

export interface SavedLookbookItem {
  id: string;
  savedAt: string;
  name: string;
  garmentId: string;
  placementId: string;
  fabricId: string;
  customPhotoDataUrl?: string;
  photoTransform?: PhotoPlacementTransform;
  option: EmbroideryOption;
  /** Map of layerId -> completed boolean for Sew-Along Progress Tracker */
  completedLayerIds: string[];
  notes?: string;
}

export type PatternCategory =
  | "botanical"
  | "sketched"
  | "folk"
  | "whimsical"
  | "antique"
  | "celestial";

export interface PatternDesignTemplate {
  id: string;
  name: string;
  subtitle: string;
  category: PatternCategory;
  inspirationSource: string;
  inspirationUrl: string;
  difficulty: DifficultyLevel;
  recommendedPaletteId: string;
  recommendedFabricId: string;
  stitchIds: string[];
  description: string;
  artisanTip: string;
  buildSvg: (colors: string[], variation: VariationStyleId) => string;
}

export type ActiveTab =
  | "studio"
  | "patterns"
  | "ar"
  | "gallery"
  | "library"
  | "lookbook";

export type OneHandedMode = "off" | "right" | "left";
