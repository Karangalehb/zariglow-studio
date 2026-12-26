"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  HardDrive,
  PlayCircle,
  Search,
  Shirt,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { COLOR_PALETTES, getPaletteById } from "@/data/palettes";
import { PATTERN_DESIGNS } from "@/data/patternDesigns";
import { getStitchById } from "@/data/stitches";
import { generateFourPatternOptions } from "@/lib/embroideryEngine";
import {
  EmbroideryOption,
  PatternCategory,
  PatternDesignTemplate,
} from "@/types/embroidery";
import { InteractiveAiSvg } from "@/components/InteractiveAiSvg";

interface PatternDesignsViewProps {
  activePatternId: string | null;
  customPatterns?: PatternDesignTemplate[];
  onUploadPatternFile?: (file: File) => void;
  onTryPatternOnGarment: (
    pattern: PatternDesignTemplate,
    targetGarmentId: "dress" | "kurta"
  ) => void;
  onInspectPattern: (
    pattern: PatternDesignTemplate,
    option: EmbroideryOption
  ) => void;
  onOpenStitchVideo: (stitchId: string) => void;
}

const PAGE_SIZE = 24;

const SOURCE_TABS = [
  { id: "all", label: "All Collections" },
  { id: "Sketched Art Studio", label: "Sketched Art" },
  { id: "DMC Style", label: "DMC Style" },
  { id: "LoveCrafts Style", label: "LoveCrafts Style" },
  { id: "Cutesy Crafts Style", label: "Cutesy Crafts Style" },
  { id: "Practical Embroidery Style", label: "Practical Folk" },
  { id: "Antique Pattern Library Style", label: "Antique Library" },
];

const CATEGORY_TABS: Array<{ id: PatternCategory | "all"; label: string }> = [
  { id: "all", label: "All Categories" },
  { id: "sketched", label: "✦ Sketched Line Art" },
  { id: "botanical", label: "Botanical & Floral" },
  { id: "whimsical", label: "Animals & Whimsical" },
  { id: "folk", label: "Folk & Heritage" },
  { id: "antique", label: "Antique & Heirloom" },
  { id: "celestial", label: "Nature & Celestial" },
];

export const PatternDesignsView: React.FC<PatternDesignsViewProps> = ({
  activePatternId,
  customPatterns = [],
  onUploadPatternFile,
  onTryPatternOnGarment,
  onInspectPattern,
  onOpenStitchVideo,
}) => {
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<
    PatternCategory | "all"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewPaletteId, setPreviewPaletteId] = useState<string>("auto");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [hoveredByPattern, setHoveredByPattern] = useState<
    Record<string, string | null>
  >({});
  const uploadInputRef = useRef<HTMLInputElement>(null);

  const allPatterns = useMemo(
    () => [...customPatterns, ...PATTERN_DESIGNS],
    [customPatterns]
  );

  // Reset to page 1 whenever filters or search change
  useEffect(() => {
    setPage(1);
  }, [sourceFilter, categoryFilter, searchQuery]);

  // Step 1: Ultra-fast metadata filtering across all designs (<2ms, zero SVG work!)
  const filteredPatterns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allPatterns.filter((p) => {
      if (sourceFilter !== "all" && p.inspirationSource !== sourceFilter) {
        return false;
      }
      if (categoryFilter !== "all" && p.category !== categoryFilter) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.description} ${p.inspirationSource} ${p.category} ${p.stitchIds.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allPatterns, sourceFilter, categoryFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPatterns.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  // Step 2: Generate SVGs ONLY for the 24 patterns on the active page (60fps!)
  const pageItems = useMemo(() => {
    const startIdx = (safePage - 1) * PAGE_SIZE;
    const slice = filteredPatterns.slice(startIdx, startIdx + PAGE_SIZE);
    return slice.map((pattern, idx) => {
      const effectivePaletteId =
        previewPaletteId === "auto"
          ? pattern.recommendedPaletteId
          : previewPaletteId;
      const fourOptions = generateFourPatternOptions({
        pattern,
        paletteId: effectivePaletteId,
        geometry: "back-medallion",
      });
      return {
        pattern,
        displayNumber: startIdx + idx + 1,
        classicOption: fourOptions[1] ?? fourOptions[0],
        palette: getPaletteById(effectivePaletteId),
      };
    });
  }, [filteredPatterns, safePage, previewPaletteId]);

  const sourceCounts = useMemo(() => {
    const map: Record<string, number> = { all: allPatterns.length };
    for (const p of allPatterns) {
      map[p.inspirationSource] = (map[p.inspirationSource] ?? 0) + 1;
    }
    return map;
  }, [allPatterns]);

  const handleSurpriseMe = () => {
    const pool =
      filteredPatterns.length > 0 ? filteredPatterns : allPatterns;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) {
      onTryPatternOnGarment(pick, "dress");
    }
  };

  const goToPage = (next: number) => {
    setPage(Math.max(1, Math.min(totalPages, next)));
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    const start = Math.max(1, safePage - 2);
    const end = Math.min(totalPages, safePage + 2);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }, [safePage, totalPages]);

  return (
    <div className="space-y-5">
      {/* Option C Frosted Glass Offline Pattern Vault Header */}
      <section className="atelier-hero-glass rounded-2xl px-4 py-4 sm:px-6 sm:py-5 space-y-3.5 lg:space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 lg:gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/60 bg-teal-400/15 px-3 py-0.5 text-[11px] font-bold text-teal-200">
                <HardDrive className="w-3 h-3" />
                {allPatterns.length.toLocaleString()} Offline Designs
              </span>
              {onUploadPatternFile && (
                <>
                  <button
                    type="button"
                    onClick={() => uploadInputRef.current?.click()}
                    className="btn-apply-mint inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold hover:brightness-105 transition"
                  >
                    <Upload className="w-3 h-3" />
                    Upload Pattern
                  </button>
                  <input
                    ref={uploadInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) onUploadPatternFile(file);
                      e.target.value = "";
                    }}
                    className="hidden"
                  />
                </>
              )}
              <button
                type="button"
                onClick={handleSurpriseMe}
                className="inline-flex items-center gap-1 rounded-full border border-amber-300/60 bg-amber-300/15 px-3 py-1 text-[11px] font-bold text-amber-100 hover:bg-amber-300/25 transition"
              >
                <Shuffle className="w-3 h-3" />
                Surprise Me
              </button>
            </div>
            <h2 className="font-display text-xl sm:text-[28px] font-bold tracking-tight">
              <span className="zari-gradient-text">
                Pure Embroidery Pattern Designs
              </span>
            </h2>
            <p className="hidden sm:block mt-1 text-xs sm:text-sm text-slate-300/85 max-w-2xl">
              Explore {PATTERN_DESIGNS.length.toLocaleString()} unique, non-repetitive embroidery designs stored offline inside ZariGlow — including 216 hand-sketched ink line-art patterns, global cultural art (Indian bridal, Japanese crane &amp; wave, Mexican Otomi, Art Deco, Cottagecore), and 1,020 multi-style couture compositions.
            </p>
          </div>

          {/* Search + Mobile Filter Toggle + Live Thread Color Switcher */}
          <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-76">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-amber-300" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 1,085 designs (panda, lotus, sketched...)"
                  className="w-full rounded-xl border border-amber-300/45 bg-black/30 py-2.5 pl-9 pr-8 text-xs text-white placeholder:text-slate-400 focus:border-amber-300 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear pattern search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen((v) => !v)}
                className={`lg:hidden inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition active:scale-95 ${
                  mobileFiltersOpen ||
                  sourceFilter !== "all" ||
                  categoryFilter !== "all"
                    ? "border-amber-300 bg-amber-300/20 text-amber-100"
                    : "border-white/15 bg-white/[0.06] text-slate-200"
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-amber-300" />
                Filters
              </button>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar rounded-xl border border-amber-300/35 bg-black/30 px-3 py-1.5 max-w-full">
              <span className="shrink-0 text-[11px] font-semibold text-amber-200 mr-0.5">
                Threads:
              </span>
              <button
                type="button"
                onClick={() => setPreviewPaletteId("auto")}
                className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                  previewPaletteId === "auto"
                    ? "bg-amber-300 text-[#151120]"
                    : "bg-white/[0.06] text-slate-200 hover:bg-white/15"
                }`}
              >
                Signature
              </button>
              {COLOR_PALETTES.slice(0, 5).map((pal) => (
                <button
                  key={pal.id}
                  type="button"
                  title={`Recolor all patterns: ${pal.name}`}
                  onClick={() => setPreviewPaletteId(pal.id)}
                  className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium transition ${
                    previewPaletteId === pal.id
                      ? "border border-amber-300 bg-white/15 text-amber-100"
                      : "border border-white/12 bg-white/[0.04] text-slate-300 hover:border-amber-300/50"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: pal.colors[0].hex }}
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: pal.colors[1].hex }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Collapsible on Mobile, Always Open on Desktop: Collections & Themes */}
        <div
          className={`space-y-3 pt-2 border-t border-white/10 ${
            mobileFiltersOpen ? "block" : "hidden lg:block"
          }`}
        >
          {/* Row 1: Reference Inspiration Collections */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar lg:flex-wrap pb-0.5">
            <span className="shrink-0 text-[11px] font-semibold text-slate-400 mr-1">
              Style:
            </span>
            {SOURCE_TABS.map((tab) => {
              const active = sourceFilter === tab.id;
              const count = sourceCounts[tab.id] ?? 0;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSourceFilter(tab.id)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                    active
                      ? "btn-apply-mint"
                      : "border border-white/12 bg-white/[0.05] text-slate-200 hover:border-amber-300/60 hover:text-amber-100"
                  }`}
                >
                  {tab.label} ({count.toLocaleString()})
                </button>
              );
            })}
          </div>

          {/* Row 2: Subject Categories */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar lg:flex-wrap pb-0.5">
            <span className="shrink-0 text-[11px] font-semibold text-slate-400 mr-1">
              Theme:
            </span>
            {CATEGORY_TABS.map((tab) => {
              const active = categoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                    active
                      ? "bg-amber-300/90 text-[#151120]"
                      : "border border-white/12 bg-white/[0.04] text-slate-300 hover:border-amber-300/50 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Status Line */}
        <div className="flex items-center justify-between text-[11px] font-semibold text-amber-200">
          <span>
            Showing {(safePage - 1) * PAGE_SIZE + (pageItems.length > 0 ? 1 : 0)}
            –{(safePage - 1) * PAGE_SIZE + pageItems.length} of{" "}
            {filteredPatterns.length.toLocaleString()} patterns
          </span>
          <span>
            Page {safePage}/{totalPages}
          </span>
        </div>
      </section>

      {/* Pure Designs-Only Paginated Grid (24 fast SVG cards per page — 60fps!) */}
      {pageItems.length === 0 ? (
        <div className="atelier-card rounded-2xl p-10 text-center space-y-3">
          <p className="text-sm font-semibold text-white">
            No patterns matched &ldquo;{searchQuery}&rdquo; in this filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSourceFilter("all");
              setCategoryFilter("all");
            }}
            className="btn-apply-mint rounded-full px-4 py-1.5 text-xs font-bold"
          >
            Show All {PATTERN_DESIGNS.length.toLocaleString()} Offline Patterns
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {pageItems.map(({ pattern, classicOption }) => {
              const hoveredStitch = hoveredByPattern[pattern.id] ?? null;
              const hoveredDef = hoveredStitch
                ? getStitchById(hoveredStitch)
                : null;
              const isActive = activePatternId === pattern.id;

              return (
                <article
                  key={pattern.id}
                  className={`atelier-card flex flex-col rounded-2xl p-3 sm:p-4 transition duration-300 hover:shadow-[0_18px_46px_rgba(212,175,55,0.18)] ${
                    isActive ? "ring-2 ring-amber-300/80" : ""
                  }`}
                >
                  {/* Pure Standalone Embroidery Design Stage */}
                  <div className="relative aspect-[16/10] sm:aspect-[16/11] w-full overflow-hidden rounded-xl border border-amber-300/25 bg-[radial-gradient(circle_at_center,#27223e_0%,#141125_100%)] p-2.5 sm:p-3 flex items-center justify-center">
                    <div className="pointer-events-none absolute inset-3 rounded-full border border-dashed border-amber-300/20" />

                    <div className="relative z-10 w-full h-full flex items-center justify-center">
                      <InteractiveAiSvg
                        option={classicOption}
                        highlightedStitchId={hoveredStitch}
                        onHoverStitch={(sid) =>
                          setHoveredByPattern((prev) => ({
                            ...prev,
                            [pattern.id]: sid,
                          }))
                        }
                        onSelectStitch={(sid) => onOpenStitchVideo(sid)}
                      />
                    </div>

                    <span className="pointer-events-none absolute top-2.5 left-2.5 z-20 rounded-full border border-amber-300/45 bg-[#151326]/85 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200 backdrop-blur-md">
                      {pattern.inspirationSource}
                    </span>

                    <span className="pointer-events-none absolute top-2.5 right-2.5 z-20 rounded-full border border-white/15 bg-[#151326]/85 px-2.5 py-0.5 text-[10px] font-medium text-teal-200 backdrop-blur-md">
                      {pattern.difficulty} · ~{classicOption.totalMinutes}m
                    </span>

                    {hoveredDef && (
                      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-full border border-amber-300/85 bg-[#141126]/92 px-3 py-1 text-[10px] font-semibold text-amber-100 shadow-lg backdrop-blur-md">
                        <span
                          className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle"
                          style={{ backgroundColor: hoveredDef.accentColor }}
                        />
                        {hoveredDef.displayName} · Click for video ▶
                      </div>
                    )}
                  </div>

                  {/* Pattern Info (Mobile: clean title only; Desktop: full subtitle, story & stitch chips — tapping View shows everything!) */}
                  <div className="mt-2.5 sm:mt-3.5 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-[13px] sm:text-[14px] font-bold text-white leading-snug line-clamp-1">
                          {pattern.name}
                        </h3>
                        <p className="hidden lg:block text-[11px] text-amber-200/80 line-clamp-1">
                          {pattern.subtitle}
                        </p>
                      </div>
                      {isActive && (
                        <span className="shrink-0 rounded-full border border-teal-300/60 bg-teal-400/15 px-2 py-0.5 text-[10px] font-bold text-teal-200">
                          Active
                        </span>
                      )}
                    </div>

                    <p className="hidden lg:block mt-1.5 text-xs text-slate-300/85 leading-relaxed line-clamp-2">
                      {pattern.description}
                    </p>

                    <div className="hidden lg:flex mt-2.5 flex-wrap gap-1.5">
                      {classicOption.layers.map((layer) => {
                        const s = getStitchById(layer.stitchId);
                        const isHov = hoveredStitch === layer.stitchId;
                        return (
                          <button
                            key={layer.layerId}
                            type="button"
                            onMouseEnter={() =>
                              setHoveredByPattern((prev) => ({
                                ...prev,
                                [pattern.id]: layer.stitchId,
                              }))
                            }
                            onMouseLeave={() =>
                              setHoveredByPattern((prev) => ({
                                ...prev,
                                [pattern.id]: null,
                              }))
                            }
                            onClick={() => onOpenStitchVideo(layer.stitchId)}
                            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium transition ${
                              isHov
                                ? "border-amber-300 bg-amber-300/20 text-amber-100"
                                : "border-white/12 bg-white/[0.04] text-slate-200 hover:border-amber-300/60"
                            }`}
                          >
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: layer.color.hex }}
                            />
                            {s.name}
                            <PlayCircle className="w-2.5 h-2.5 text-amber-300" />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Action Row: Try on Dress · On Kurta · View */}
                  <div className="mt-2.5 sm:mt-3.5 flex items-center gap-2 pt-2.5 sm:pt-3 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => onTryPatternOnGarment(pattern, "dress")}
                      className="btn-apply-mint flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 min-h-[38px] text-xs font-bold hover:brightness-105 active:scale-95 transition"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Try on Dress
                    </button>
                    <button
                      type="button"
                      onClick={() => onTryPatternOnGarment(pattern, "kurta")}
                      className="inline-flex items-center justify-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-3 py-2 min-h-[38px] text-xs font-semibold text-slate-100 hover:border-amber-300/60 hover:bg-white/10 active:scale-95 transition"
                    >
                      <Shirt className="w-3.5 h-3.5 text-amber-300" />
                      On Kurta
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectPattern(pattern, classicOption)}
                      title="View full pattern details, stitches & B&W tracing sheet"
                      className="inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-full border border-amber-300/45 bg-white/[0.06] px-3 text-xs font-semibold text-amber-100 hover:border-amber-300 hover:bg-white/10 active:scale-95 transition"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sleek Option C Pagination Bar */}
          {totalPages > 1 && (
            <nav
              aria-label="Offline pattern pages"
              className="atelier-hero-glass rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3"
            >
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => goToPage(safePage - 1)}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-semibold text-slate-100 hover:border-amber-300/65 disabled:opacity-40 transition"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Prev
              </button>

              <div className="flex flex-wrap items-center gap-1.5">
                {pageNumbers[0] > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => goToPage(1)}
                      className="h-8 min-w-8 rounded-full border border-white/15 bg-white/[0.05] px-2.5 text-xs font-semibold text-slate-200 hover:border-amber-300/60"
                    >
                      1
                    </button>
                    <span className="text-slate-400 px-1">…</span>
                  </>
                )}

                {pageNumbers.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => goToPage(num)}
                    className={`h-8 min-w-8 rounded-full px-2.5 text-xs font-bold transition ${
                      num === safePage
                        ? "btn-apply-mint"
                        : "border border-white/15 bg-white/[0.05] text-slate-200 hover:border-amber-300/60"
                    }`}
                  >
                    {num}
                  </button>
                ))}

                {pageNumbers[pageNumbers.length - 1] < totalPages && (
                  <>
                    <span className="text-slate-400 px-1">…</span>
                    <button
                      type="button"
                      onClick={() => goToPage(totalPages)}
                      className="h-8 min-w-8 rounded-full border border-white/15 bg-white/[0.05] px-2.5 text-xs font-semibold text-slate-200 hover:border-amber-300/60"
                    >
                      {totalPages}
                    </button>
                  </>
                )}
              </div>

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => goToPage(safePage + 1)}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-semibold text-slate-100 hover:border-amber-300/65 disabled:opacity-40 transition"
              >
                Next <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
};
