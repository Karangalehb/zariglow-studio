"use client";

import React, { useRef, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  Circle,
  Columns2,
  Download,
  PlayCircle,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { getGarmentById } from "@/data/garments";
import { getStitchById } from "@/data/stitches";
import { SavedLookbookItem } from "@/types/embroidery";
import { GarmentPreviewCanvas } from "@/components/GarmentPreviewCanvas";

interface LookbookViewProps {
  items: SavedLookbookItem[];
  onToggleLayerComplete: (itemId: string, layerId: string) => void;
  onInspectSavedItem: (item: SavedLookbookItem) => void;
  onDeleteItem: (itemId: string) => void;
  onOpenStitchVideo: (stitchId: string) => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
  onGoToStudio: () => void;
}

export const LookbookView: React.FC<LookbookViewProps> = ({
  items,
  onToggleLayerComplete,
  onInspectSavedItem,
  onDeleteItem,
  onOpenStitchVideo,
  onExportBackup,
  onImportBackup,
  onGoToStudio,
}) => {
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const importRef = useRef<HTMLInputElement>(null);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const comparedItems = items.filter((i) => compareIds.includes(i.id));

  return (
    <div className="space-y-5">
      {/* Frosted Option C Tab Banner */}
      <section className="atelier-hero-glass rounded-2xl px-4 py-4 sm:px-6 sm:py-5 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div>
          <h2 className="font-display text-xl sm:text-[28px] font-bold tracking-tight">
            <span className="zari-gradient-text">
              My Lookbook &amp; Sew-Along Tracker ({items.length})
            </span>
          </h2>
          <p className="hidden sm:block mt-1 text-xs sm:text-sm text-slate-300/85 max-w-2xl">
            Check off each stitch and thread step as you embroider onto real fabric, jump straight to each stitch&apos;s tutorial video, export patterns, or compare any 2 designs side-by-side.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={onExportBackup}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-300/50 bg-white/[0.06] px-3.5 py-2.5 sm:py-2 text-xs font-semibold text-amber-100 hover:bg-white/10 hover:border-amber-300 active:scale-95 transition"
          >
            <Download className="w-4 h-4 text-amber-300" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => importRef.current?.click()}
            className="btn-apply-mint flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 sm:py-2 text-xs font-bold hover:brightness-105 active:scale-95 transition"
          >
            <Upload className="w-4 h-4" />
            Import Backup
          </button>
          <input
            ref={importRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onImportBackup(file);
              e.target.value = "";
            }}
          />
        </div>
      </section>

      {/* Side-by-Side Comparison Panel */}
      {comparedItems.length === 2 && (
        <div className="atelier-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Columns2 className="w-4 h-4 text-teal-300" />
              Side-by-Side Clothing Art Comparison
            </h3>
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="text-xs font-semibold text-amber-300 hover:underline"
            >
              Clear Comparison
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {comparedItems.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-white/12 bg-black/25 p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-white">{item.name}</p>
                  <span className="text-xs text-amber-200 font-semibold">
                    ~{item.option.totalMinutes}m · {item.option.difficulty}
                  </span>
                </div>
                <GarmentPreviewCanvas
                  garmentId={item.garmentId}
                  placementId={item.placementId}
                  fabricId={item.fabricId}
                  option={item.option}
                  customPhotoDataUrl={item.customPhotoDataUrl}
                  photoTransform={item.photoTransform}
                  compact
                />
                <div className="flex flex-wrap gap-1.5">
                  {item.option.layers.map((l) => (
                    <span
                      key={l.layerId}
                      className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.05] px-2 py-0.5 text-[10px] text-slate-200"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: l.color.hex }}
                      />
                      {getStitchById(l.stitchId).name} ({l.color.dmcCode})
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {items.length === 0 ? (
        <div className="atelier-card rounded-2xl p-10 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/60 bg-white/[0.06] text-amber-300">
            <Bookmark className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">
            Your Lookbook is Ready for Your First Masterpiece
          </h3>
          <p className="mx-auto max-w-md text-xs sm:text-sm text-slate-300">
            Save any of the 4 embroidery art options from the Atelier or Curated Designs to unlock your persistent Sew-Along Progress Tracker and side-by-side comparison.
          </p>
          <button
            type="button"
            onClick={onGoToStudio}
            className="btn-generate-zari inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-[#140d1d] hover:brightness-110 transition"
          >
            <Sparkles className="w-4 h-4" />
            Create 4 Art Options in Atelier
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {items.map((item) => {
            const garment = getGarmentById(item.garmentId);
            const doneCount = item.option.layers.filter((l) =>
              item.completedLayerIds.includes(l.layerId)
            ).length;
            const totalCount = item.option.layers.length;
            const pct = Math.round((doneCount / Math.max(1, totalCount)) * 100);
            const isComparing = compareIds.includes(item.id);

            return (
              <article
                key={item.id}
                className="atelier-card rounded-2xl p-5 flex flex-col gap-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div
                    className="sm:col-span-5 cursor-pointer"
                    onClick={() => onInspectSavedItem(item)}
                  >
                    <GarmentPreviewCanvas
                      garmentId={item.garmentId}
                      placementId={item.placementId}
                      fabricId={item.fabricId}
                      option={item.option}
                      customPhotoDataUrl={item.customPhotoDataUrl}
                      photoTransform={item.photoTransform}
                      completedLayerIds={item.completedLayerIds}
                      compact
                    />
                  </div>

                  <div className="sm:col-span-7 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="rounded-full border border-amber-300/45 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-semibold text-amber-200">
                            {item.customPhotoDataUrl
                              ? "Uploaded Clothing Photo"
                              : garment.name}
                          </span>
                          <h3 className="mt-1.5 text-base font-bold text-white">
                            {item.name}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteItem(item.id)}
                          title="Remove from Lookbook"
                          className="rounded-lg border border-white/12 p-1.5 text-slate-400 hover:border-rose-400/60 hover:text-rose-300 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Sew-Along Progress Bar */}
                      <div className="mt-2.5 rounded-xl border border-white/12 bg-black/25 p-2.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-teal-200">
                            Sew-Along Progress
                          </span>
                          <span className="font-bold text-white">
                            {doneCount}/{totalCount} steps · {pct}%
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-black/50">
                          <div
                            className="silk-shimmer-bar h-full rounded-full transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Interactive Sew-Along Checklist */}
                    <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                      {item.option.layers.map((layer) => {
                        const s = getStitchById(layer.stitchId);
                        const done = item.completedLayerIds.includes(
                          layer.layerId
                        );
                        return (
                          <div
                            key={layer.layerId}
                            className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 text-xs transition ${
                              done
                                ? "border-teal-300/50 bg-teal-400/10"
                                : "border-white/10 bg-white/[0.03]"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                onToggleLayerComplete(item.id, layer.layerId)
                              }
                              className="flex flex-1 items-center gap-2 text-left min-w-0"
                            >
                              {done ? (
                                <CheckCircle2 className="w-4 h-4 shrink-0 text-teal-300" />
                              ) : (
                                <Circle className="w-4 h-4 shrink-0 text-slate-400" />
                              )}
                              <span
                                className="h-2.5 w-2.5 shrink-0 rounded-full border border-white/30"
                                style={{ backgroundColor: layer.color.hex }}
                              />
                              <span
                                className={`truncate font-medium ${
                                  done
                                    ? "line-through text-teal-200/75"
                                    : "text-slate-100"
                                }`}
                              >
                                {s.name} ·{" "}
                                <span className="font-mono text-[10px] text-amber-200">
                                  {layer.color.dmcCode}
                                </span>
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenStitchVideo(layer.stitchId)}
                              title={`Watch ${s.name} video tutorial`}
                              className="shrink-0 rounded-lg bg-white/[0.06] p-1 text-amber-300 hover:bg-amber-300 hover:text-[#151120] transition"
                            >
                              <PlayCircle className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onInspectSavedItem(item)}
                        className="btn-apply-mint flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold hover:brightness-105 transition"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Open Pattern &amp; Export
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleCompare(item.id)}
                        className={`inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                          isComparing
                            ? "border-amber-300 bg-teal-400/20 text-teal-100"
                            : "border-white/15 bg-white/[0.05] text-slate-200 hover:border-amber-300/60 hover:bg-white/10"
                        }`}
                      >
                        <Columns2 className="w-3.5 h-3.5" />
                        {isComparing ? "Selected" : "Compare"}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
