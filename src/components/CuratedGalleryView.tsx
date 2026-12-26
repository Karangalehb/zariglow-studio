"use client";

import React, { useMemo, useState } from "react";
import { PlayCircle, Sparkles, Wand2 } from "lucide-react";
import { CURATED_DESIGNS } from "@/data/curatedDesigns";
import { getGarmentById } from "@/data/garments";
import { getStitchById } from "@/data/stitches";
import { generateFourEmbroideryOptions } from "@/lib/embroideryEngine";
import { CuratedDesign, EmbroideryOption } from "@/types/embroidery";
import { GarmentPreviewCanvas } from "@/components/GarmentPreviewCanvas";

interface CuratedGalleryViewProps {
  onRemixInStudio: (design: CuratedDesign) => void;
  onInspectCuratedOption: (
    design: CuratedDesign,
    option: EmbroideryOption
  ) => void;
  onOpenStitchVideo: (stitchId: string) => void;
}

export const CuratedGalleryView: React.FC<CuratedGalleryViewProps> = ({
  onRemixInStudio,
  onInspectCuratedOption,
  onOpenStitchVideo,
}) => {
  const [filter, setFilter] = useState<"all" | "ethnic" | "western">("all");
  const [activeOptionIndexByDesign, setActiveOptionIndexByDesign] = useState<
    Record<string, number>
  >({});

  const curatedWithOptions = useMemo(() => {
    return CURATED_DESIGNS.map((design) => {
      const garment = getGarmentById(design.garmentId);
      const placement =
        garment.placements.find((p) => p.id === design.placementId) ??
        garment.placements[0];
      const options = generateFourEmbroideryOptions({
        stitchIds: design.stitchIds,
        paletteId: design.paletteId,
        geometry: placement.geometry,
        seed: design.seed,
        baseTitle: design.title,
      });
      return { design, garment, options };
    });
  }, []);

  const visibleItems = curatedWithOptions.filter(({ garment }) =>
    filter === "all" ? true : garment.category === filter
  );

  return (
    <div className="space-y-5">
      {/* Frosted Option C Tab Banner */}
      <section className="atelier-hero-glass rounded-2xl px-4 py-4 sm:px-6 sm:py-5 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div>
          <h2 className="font-display text-xl sm:text-[28px] font-bold tracking-tight">
            <span className="zari-gradient-text">
              Curated Embroidery Designs
            </span>
          </h2>
          <p className="hidden sm:block mt-1 text-xs sm:text-sm text-slate-300/85 max-w-2xl">
            Explore ready-made Ethnic &amp; Western clothing collections — switch between all 4 variations directly on each card or remix in your Atelier.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-black/30 p-1 border border-white/15 w-full sm:w-auto">
          {(["all", "ethnic", "western"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`flex-1 sm:flex-none rounded-lg px-3.5 py-2 sm:py-1.5 text-xs font-bold capitalize transition ${
                filter === tab
                  ? "btn-apply-mint"
                  : "text-slate-300 hover:bg-white/10"
              }`}
            >
              {tab === "all" ? "All Clothing" : `${tab} Wear`}
            </button>
          ))}
        </div>
      </section>

      {/* Option C Double-Stitched Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {visibleItems.map(({ design, garment, options }) => {
          const activeIdx = activeOptionIndexByDesign[design.id] ?? 1;
          const activeOpt = options[activeIdx] ?? options[0];

          return (
            <article
              key={design.id}
              className="atelier-card flex flex-col rounded-2xl p-4 transition duration-300 hover:shadow-[0_18px_46px_rgba(212,175,55,0.16)]"
            >
              {/* Full-bleed 16:10 Couture Preview */}
              <div
                className="relative cursor-pointer"
                onClick={() => onInspectCuratedOption(design, activeOpt)}
              >
                <GarmentPreviewCanvas
                  garmentId={design.garmentId}
                  placementId={design.placementId}
                  fabricId={design.fabricId}
                  option={activeOpt}
                  onSelectStitch={(sid) => onOpenStitchVideo(sid)}
                  compact
                />
                <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-full border border-amber-300/45 bg-[#151326]/80 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200 backdrop-blur-md">
                  {design.traditionTag}
                </span>
                <span className="pointer-events-none absolute top-2.5 right-2.5 rounded-full border border-white/20 bg-[#151326]/80 px-2.5 py-0.5 text-[10px] font-medium text-teal-200 backdrop-blur-md">
                  {garment.name}
                </span>
              </div>

              {/* Sleek 4-Option Switcher Bar */}
              <div className="mt-3 grid grid-cols-4 gap-1 rounded-xl bg-black/30 p-1 border border-white/12">
                {["1·Delicate", "2·Classic", "3·Festive", "4·Modern"].map(
                  (label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() =>
                        setActiveOptionIndexByDesign((prev) => ({
                          ...prev,
                          [design.id]: idx,
                        }))
                      }
                      className={`rounded-lg py-1 text-[10px] font-semibold transition ${
                        activeIdx === idx
                          ? "bg-amber-300/90 text-[#151120] font-bold"
                          : "text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      {label}
                    </button>
                  )
                )}
              </div>

              {/* Card Title + Story */}
              <div className="mt-3 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[15px] font-semibold text-white truncate">
                    {design.title}
                  </h3>
                  <span className="text-[11px] font-medium text-amber-200/80 shrink-0">
                    ~{activeOpt.totalMinutes}m
                  </span>
                </div>
                <p className="hidden lg:block mt-1 text-xs text-slate-300/85 leading-relaxed line-clamp-2">
                  {design.story}
                </p>

                {/* Stitch Video Chips (shown on desktop; on mobile tap Apply & Export to inspect all stitches!) */}
                <div className="hidden lg:flex mt-2.5 flex-wrap gap-1.5">
                  {activeOpt.layers.map((layer) => {
                    const s = getStitchById(layer.stitchId);
                    return (
                      <button
                        key={layer.layerId}
                        type="button"
                        onClick={() => onOpenStitchVideo(layer.stitchId)}
                        className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-slate-200 hover:border-amber-300/65 transition"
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

              {/* Clean Footer Actions */}
              <div className="mt-3.5 flex items-center gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onInspectCuratedOption(design, activeOpt)}
                  className="btn-apply-mint flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 min-h-[38px] text-xs font-bold hover:brightness-105 active:scale-95 transition"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Apply &amp; Export
                </button>
                <button
                  type="button"
                  onClick={() => onRemixInStudio(design)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-2 min-h-[38px] text-xs font-semibold text-slate-100 hover:border-amber-300/60 hover:bg-white/10 active:scale-95 transition"
                >
                  <Wand2 className="w-3.5 h-3.5 text-amber-300" />
                  Remix
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
