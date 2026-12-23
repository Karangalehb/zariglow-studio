import { PatternDesignTemplate } from "@/types/embroidery";
import { BOTANICAL_PATTERNS } from "@/data/patterns/botanicalPatterns";
import { WHIMSICAL_PATTERNS } from "@/data/patterns/whimsicalPatterns";
import { FOLK_PATTERNS } from "@/data/patterns/folkPatterns";
import { ANTIQUE_CELESTIAL_PATTERNS } from "@/data/patterns/antiqueCelestialPatterns";
import { SKETCHED_PATTERNS } from "@/data/patterns/sketchedPatterns";
import { WORLD_ART_PATTERNS } from "@/data/patterns/worldArtPatterns";
import { PROCEDURAL_VAULT_PATTERNS } from "@/data/patterns/proceduralVault";

/**
 * ZariGlow Offline Pattern Vault — 1,084 Completely Unique, Original Hand-Embroidery Patterns
 *  - 64 Signature Hand-Illustrated Hero Artworks (#1–#64):
 *      • 12 Dedicated Hand-Sketched & Continuous-Line Art Masterpieces
 *      • 12 Global & Trending Motifs (Rajasthani Elephant, Otomi Deer, Japanese Crane, Great Wave, Scarab, Luna Moth, Art Deco Fan, Dreamcatcher, etc.)
 *      • 40 Botanical, Whimsical, Hungarian Folk, Antique & Celestial Classics
 *  - 1,020 Non-Repetitive Multi-Style Compositions (#65–#1,084):
 *      • 17 Scenic/Architectural/Garment Frames × 12 Figurative/Botanical Subjects × 5 Artistic Styles (including 204 Sketched Ink Line-Art compositions!)
 *
 * Total Sketched Line-Art Designs: 216
 * Total Offline Patterns: 1,084 (100% unique, 100% offline-ready!)
 */
export const PATTERN_DESIGNS: PatternDesignTemplate[] = [
  // #1 Featured Custom Illustrated Pattern (Bamboo Panda & Blossom Wreath) + Sketched Art + World Art + Classics + Vault!
  WORLD_ART_PATTERNS[0],
  ...SKETCHED_PATTERNS.slice(0, 6),
  ...WORLD_ART_PATTERNS.slice(1, 7),
  ...BOTANICAL_PATTERNS,
  ...SKETCHED_PATTERNS.slice(6),
  ...WORLD_ART_PATTERNS.slice(7),
  ...WHIMSICAL_PATTERNS,
  ...FOLK_PATTERNS,
  ...ANTIQUE_CELESTIAL_PATTERNS,
  ...PROCEDURAL_VAULT_PATTERNS,
];

const PATTERN_MAP = new Map<string, PatternDesignTemplate>(
  PATTERN_DESIGNS.map((p) => [p.id, p])
);

const CUSTOM_PATTERN_MAP = new Map<string, PatternDesignTemplate>();

export function registerCustomPatterns(
  patterns: PatternDesignTemplate[]
): void {
  CUSTOM_PATTERN_MAP.clear();
  for (const p of patterns) {
    CUSTOM_PATTERN_MAP.set(p.id, p);
  }
}

export function getPatternDesignById(
  id: string
): PatternDesignTemplate | undefined {
  return CUSTOM_PATTERN_MAP.get(id) ?? PATTERN_MAP.get(id);
}
