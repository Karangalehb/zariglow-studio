"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Bookmark,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Download,
  Eye,
  Palette,
  PlayCircle,
  Printer,
  RotateCw,
  Shirt,
  Sparkles,
  X,
} from "lucide-react";
import { COLOR_PALETTES, getPaletteById } from "@/data/palettes";
import { getStitchById } from "@/data/stitches";
import { getGarmentById } from "@/data/garments";
import { rethreadOptionPalette } from "@/lib/embroideryEngine";
import {
  EmbroideryOption,
  OneHandedMode,
  PhotoPlacementTransform,
} from "@/types/embroidery";
import { EmbroideryArtworkSvg } from "@/components/EmbroideryArtworkSvg";
import {
  DEFAULT_GARMENT_TRANSFORM,
  GarmentEmbroideryTransform,
  GarmentPreviewCanvas,
} from "@/components/GarmentPreviewCanvas";
import { InteractiveAiSvg } from "@/components/InteractiveAiSvg";

interface ArtworkInspectorModalProps {
  option: EmbroideryOption | null;
  garmentId: string;
  placementId: string;
  fabricId: string;
  customPhotoDataUrl?: string | null;
  photoTransform?: PhotoPlacementTransform;
  onPhotoTransformChange?: (next: PhotoPlacementTransform) => void;
  embroideryTransform?: GarmentEmbroideryTransform;
  onEmbroideryTransformChange?: (next: GarmentEmbroideryTransform) => void;
  completedLayerIds?: string[];
  onToggleLayerComplete?: (layerId: string) => void;
  isSaved?: boolean;
  onSaveToLookbook: (optionToSave: EmbroideryOption) => void;
  onOpenStitchVideo: (stitchId: string) => void;
  onChangePalette?: (optionId: string, newPaletteId: string) => void;
  oneHandedMode?: OneHandedMode;
  onClose: () => void;
}

export const ArtworkInspectorModal: React.FC<ArtworkInspectorModalProps> = ({
  option,
  garmentId,
  placementId,
  fabricId,
  customPhotoDataUrl,
  photoTransform,
  onPhotoTransformChange,
  embroideryTransform = DEFAULT_GARMENT_TRANSFORM,
  onEmbroideryTransformChange,
  completedLayerIds = [],
  onToggleLayerComplete,
  isSaved = false,
  onSaveToLookbook,
  onOpenStitchVideo,
  onChangePalette,
  oneHandedMode = "off",
  onClose,
}) => {
  const [viewMode, setViewMode] = useState<"garment" | "closeup" | "transfer">(
    "garment"
  );
  const [paletteTierFilter, setPaletteTierFilter] = useState<
    "all" | "simple" | "vibrant"
  >("all");
  const [localPaletteId, setLocalPaletteId] = useState<string | null>(null);
  const [highlightedStitchId, setHighlightedStitchId] = useState<string | null>(
    null
  );
  const [highlightedLayerId, setHighlightedLayerId] = useState<string | null>(
    null
  );
  const [justSaved, setJustSaved] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const colorExportBoxRef = useRef<HTMLDivElement | null>(null);
  const transferExportBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setLocalPaletteId(null);
  }, [option?.id]);

  if (!option) return null;

  const activeOption =
    localPaletteId && localPaletteId !== option.paletteId
      ? rethreadOptionPalette(option, localPaletteId)
      : option;

  const garment = getGarmentById(garmentId);
  const hasInteractiveAiSvg = Boolean(
    activeOption.aiConceptSvg ||
      activeOption.aiConceptImage?.startsWith("data:image/svg+xml")
  );
  const palette = getPaletteById(activeOption.paletteId);
  const visiblePalettes =
    paletteTierFilter === "all"
      ? COLOR_PALETTES
      : COLOR_PALETTES.filter((p) => p.tier === paletteTierFilter);
  const completedCount = activeOption.layers.filter((l) =>
    completedLayerIds.includes(l.layerId)
  ).length;
  const progressPct = Math.round(
    (completedCount / Math.max(1, activeOption.layers.length)) * 100
  );

  const handlePaletteSelect = (pid: string) => {
    setLocalPaletteId(pid);
    onChangePalette?.(option.id, pid);
  };

  const downloadSvgAsPng = (isTransfer: boolean) => {
    // Handle illustrated local-PNG patterns (e.g. Bamboo Panda & Blossom Wreath) cleanly without SVG external-image taint
    const embeddedImageMatch = activeOption.aiConceptSvg?.match(
      isTransfer
        ? /data-tracing-href="([^"]+)"/i
        : /<image\b[^>]*href="([^"]+)"/i
    );
    const directImageSrc =
      embeddedImageMatch?.[1] ||
      (activeOption.aiConceptImage &&
      !activeOption.aiConceptImage.startsWith("data:image/svg+xml")
        ? activeOption.aiConceptImage
        : undefined);

    if (directImageSrc) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth || 1280;
        canvas.height = img.naturalHeight || 1280;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          if (isTransfer) {
            ctx.fillStyle = "#FFFFFF";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            if (!embeddedImageMatch) {
              ctx.filter = "grayscale(100%) contrast(300%) brightness(125%)";
            }
          }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const pngUrl = canvas.toDataURL("image/png");
          const a = document.createElement("a");
          a.href = pngUrl;
          a.download = `${activeOption.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")}-${
            isTransfer ? "fabric-transfer" : "embroidery-art"
          }.png`;
          a.click();
          setExportNotice(
            isTransfer
              ? "Downloaded B&W fabric tracing outline PNG!"
              : "Downloaded high-res embroidery artwork PNG!"
          );
          setTimeout(() => setExportNotice(null), 3000);
        }
      };
      img.src = directImageSrc;
      return;
    }

    const hostEl = isTransfer
      ? transferExportBoxRef.current
      : colorExportBoxRef.current;
    const svgEl = hostEl?.querySelector("svg");
    if (!svgEl) return;

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgEl);
    const blob = new Blob([svgString], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const img = new Image();

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1280;
      canvas.height = 1120;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = isTransfer ? "#FFFFFF" : "#150B29";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        const pngUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = pngUrl;
        a.download = `${activeOption.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")}-${isTransfer ? "fabric-transfer" : "artwork"}.png`;
        a.click();
        setExportNotice(
          isTransfer
            ? "Downloaded B&W fabric tracing outline PNG!"
            : "Downloaded high-res colorful embroidery PNG!"
        );
        setTimeout(() => setExportNotice(null), 3000);
      }
      URL.revokeObjectURL(url);
    };

    img.src = url;
  };

  const handlePrintTransferSheet = () => {
    setViewMode("transfer");
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const handleSave = () => {
    onSaveToLookbook(activeOption);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-5 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="atelier-card-vibrant relative max-h-[92dvh] sm:max-h-[94vh] w-full max-w-6xl overflow-y-auto rounded-t-3xl sm:rounded-2xl p-4 sm:p-7 pb-0 sm:pb-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="silk-shimmer-bar absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl no-print" />

        {/* Mobile Bottom-Sheet Drag Handle + Prominent Back Bar */}
        <div className="sm:hidden flex items-center justify-between gap-2 pb-2.5 mb-2 border-b border-white/10 no-print">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back from artwork inspector"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-amber-300/65 bg-amber-300/15 px-3 text-xs font-bold text-amber-100 active:scale-95 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <div className="h-1 w-10 rounded-full bg-amber-300/40" />
          <button
            type="button"
            onClick={handleSave}
            className="btn-generate-zari inline-flex h-10 items-center gap-1 rounded-xl px-3 text-xs font-bold text-[#140d1d] active:scale-95 transition"
          >
            {justSaved || isSaved ? (
              <>
                <Check className="w-3.5 h-3.5" /> Saved
              </>
            ) : (
              <>
                <Bookmark className="w-3.5 h-3.5" /> Save
              </>
            )}
          </button>
        </div>

        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 pt-1">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-amber-300/80 bg-gradient-to-r from-pink-500 via-amber-400 to-cyan-400 px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider text-[#120624]">
                {activeOption.variationTitle}
              </span>
              <span className="rounded-full border border-amber-400/50 bg-purple-500/20 px-2.5 py-0.5 text-xs font-medium text-purple-100">
                {customPhotoDataUrl ? "Your Uploaded Garment" : garment.name}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
                <Clock className="w-3 h-3" /> ~{activeOption.totalMinutes} min ·{" "}
                {activeOption.difficulty}
              </span>
            </div>
            <h2 className="font-display mt-2 text-xl sm:text-3xl font-bold text-white">
              {activeOption.title}
            </h2>
            <p className="mt-1 max-w-2xl text-xs sm:text-sm text-purple-200/85">
              {activeOption.description}
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 no-print">
            <button
              type="button"
              onClick={onClose}
              aria-label="Back from artwork inspector"
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/55 bg-amber-300/10 px-3 py-2 text-xs font-bold text-amber-100 hover:bg-amber-300/20 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="btn-generate-zari inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-[#140d1d] hover:brightness-110 transition"
            >
              {justSaved || isSaved ? (
                <>
                  <Check className="w-4 h-4" />{" "}
                  {justSaved ? "Saved to Lookbook!" : "Saved in Lookbook"}
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4" /> Save &amp; Track Sew-Along
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close artwork inspector"
              className="rounded-xl border border-amber-400/50 bg-white/10 p-2 text-white hover:bg-white/20 hover:border-amber-300 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main 2-column content */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left stage: Preview + Colorway Switcher + Exports */}
          <div className="lg:col-span-6 space-y-4">
            {/* View Mode Tabs */}
            <div className="flex flex-wrap items-center gap-2 no-print">
              <button
                type="button"
                onClick={() => setViewMode("garment")}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === "garment"
                    ? "border-amber-300 bg-pink-500 text-white shadow-md shadow-pink-500/30"
                    : "border-amber-400/45 bg-white/5 text-purple-200 hover:bg-white/10 hover:border-amber-300"
                }`}
              >
                <Shirt className="w-3.5 h-3.5" /> On Clothing
              </button>
              <button
                type="button"
                onClick={() => setViewMode("closeup")}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === "closeup"
                    ? "border-amber-300 bg-cyan-500 text-[#0c0618] shadow-md shadow-cyan-500/30"
                    : "border-amber-400/45 bg-white/5 text-purple-200 hover:bg-white/10 hover:border-amber-300"
                }`}
              >
                <Eye className="w-3.5 h-3.5" /> Stitch Close-Up
              </button>
              <button
                type="button"
                onClick={() => setViewMode("transfer")}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === "transfer"
                    ? "border-amber-200 bg-amber-400 text-[#120624] shadow-md shadow-amber-400/30"
                    : "border-amber-400/45 bg-white/5 text-purple-200 hover:bg-white/10 hover:border-amber-300"
                }`}
              >
                <Printer className="w-3.5 h-3.5" /> B&amp;W Tracing Pattern
              </button>
            </div>

            {/* Interactive Canvas Stage */}
            <div className="relative">
              {viewMode === "garment" && (
                <GarmentPreviewCanvas
                  garmentId={garmentId}
                  placementId={placementId}
                  fabricId={fabricId}
                  option={activeOption}
                  customPhotoDataUrl={customPhotoDataUrl}
                  photoTransform={photoTransform}
                  onPhotoTransformChange={onPhotoTransformChange}
                  interactivePhoto={Boolean(customPhotoDataUrl)}
                  embroideryTransform={embroideryTransform}
                  onEmbroideryTransformChange={onEmbroideryTransformChange}
                  highlightedStitchId={highlightedStitchId}
                  highlightedLayerId={highlightedLayerId}
                  onHoverStitch={setHighlightedStitchId}
                  onSelectStitch={(sid) => onOpenStitchVideo(sid)}
                  completedLayerIds={completedLayerIds}
                />
              )}

              {viewMode === "closeup" && (
                <div className="aspect-[5/4.4] overflow-hidden rounded-2xl border border-amber-400/55 bg-[radial-gradient(circle_at_center,#28144a_0%,#110722_100%)] p-4 fabric-weave flex items-center justify-center">
                  {hasInteractiveAiSvg ? (
                    <InteractiveAiSvg
                      option={activeOption}
                      highlightedStitchId={highlightedStitchId}
                      highlightedLayerId={highlightedLayerId}
                      onHoverStitch={setHighlightedStitchId}
                      onSelectStitch={(sid) => onOpenStitchVideo(sid)}
                    />
                  ) : activeOption.aiConceptImage ? (
                    <img
                      src={activeOption.aiConceptImage}
                      alt={activeOption.title}
                      className="w-full h-full object-contain rounded-xl"
                    />
                  ) : (
                    <EmbroideryArtworkSvg
                      option={activeOption}
                      highlightedStitchId={highlightedStitchId}
                      highlightedLayerId={highlightedLayerId}
                      onHoverStitch={setHighlightedStitchId}
                      onSelectStitch={(sid) => onOpenStitchVideo(sid)}
                      completedLayerIds={completedLayerIds}
                    />
                  )}
                </div>
              )}

              {viewMode === "transfer" && (
                <div className="aspect-[5/4.4] rounded-2xl border-2 border-dashed border-amber-400 bg-white p-4 shadow-xl flex flex-col justify-between overflow-hidden">
                  {hasInteractiveAiSvg ? (
                    <div className="flex-1 overflow-hidden rounded-xl bg-white flex items-center justify-center">
                      <InteractiveAiSvg
                        option={activeOption}
                        transferMode
                        highlightedStitchId={highlightedStitchId}
                        highlightedLayerId={highlightedLayerId}
                        onHoverStitch={setHighlightedStitchId}
                        onSelectStitch={(sid) => onOpenStitchVideo(sid)}
                      />
                    </div>
                  ) : activeOption.aiConceptImage ? (
                    <div className="flex-1 overflow-hidden rounded-xl bg-white flex items-center justify-center">
                      <img
                        src={activeOption.aiConceptImage}
                        alt={`${activeOption.title} tracing outline`}
                        className="w-full h-full object-contain"
                        style={{
                          filter:
                            "grayscale(100%) contrast(320%) brightness(128%)",
                        }}
                      />
                    </div>
                  ) : (
                    <EmbroideryArtworkSvg
                      option={activeOption}
                      transferMode
                      highlightedStitchId={highlightedStitchId}
                      highlightedLayerId={highlightedLayerId}
                      onHoverStitch={setHighlightedStitchId}
                      onSelectStitch={(sid) => onOpenStitchVideo(sid)}
                    />
                  )}
                  <p className="mt-2 text-center text-[11px] font-semibold text-neutral-700">
                    Fabric Transfer Tracing Sheet — trace onto cloth with carbon paper or water-soluble pen
                  </p>
                </div>
              )}

              {/* Dedicated off-screen SVGs for instant zero-race PNG exports (both manual & AI SVGs) */}
              <div className="pointer-events-none fixed -left-[9999px] top-0 w-[640px] h-[560px]">
                <div ref={colorExportBoxRef} className="w-full h-full">
                  {hasInteractiveAiSvg ? (
                    <InteractiveAiSvg option={activeOption} />
                  ) : (
                    <EmbroideryArtworkSvg
                      option={activeOption}
                      transferMode={false}
                    />
                  )}
                </div>
                <div ref={transferExportBoxRef} className="w-full h-full">
                  {hasInteractiveAiSvg ? (
                    <InteractiveAiSvg option={activeOption} transferMode />
                  ) : (
                    <EmbroideryArtworkSvg option={activeOption} transferMode />
                  )}
                </div>
              </div>
            </div>

            {/* Interactive size/rotation controls directly below garment preview (works for ALL patterns & garments!) */}
            {!customPhotoDataUrl &&
              onEmbroideryTransformChange &&
              viewMode === "garment" && (
                <div className="rounded-2xl border border-amber-400/45 bg-black/30 p-3 space-y-2 no-print">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-amber-200">
                      Drag, pinch or grab corner ⤢ to resize
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onEmbroideryTransformChange(DEFAULT_GARMENT_TRANSFORM)
                      }
                      className="inline-flex items-center gap-1 text-[11px] text-cyan-300 hover:underline"
                    >
                      <RotateCw className="w-3 h-3" /> Reset
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <label className="space-y-1">
                      <span className="text-purple-200/80">
                        Size ({Math.round(embroideryTransform.scale * 100)}%)
                      </span>
                      <input
                        type="range"
                        min={0.35}
                        max={2.2}
                        step={0.05}
                        value={embroideryTransform.scale}
                        onChange={(e) =>
                          onEmbroideryTransformChange({
                            ...embroideryTransform,
                            scale: Number(e.target.value),
                          })
                        }
                        className="w-full accent-teal-300"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-purple-200/80">
                        Rotate ({embroideryTransform.rotation}°)
                      </span>
                      <input
                        type="range"
                        min={-180}
                        max={180}
                        step={5}
                        value={embroideryTransform.rotation}
                        onChange={(e) =>
                          onEmbroideryTransformChange({
                            ...embroideryTransform,
                            rotation: Number(e.target.value),
                          })
                        }
                        className="w-full accent-amber-400"
                      />
                    </label>
                  </div>
                </div>
              )}

            {/* Interactive photo scale/rotation controls when custom photo is active */}
            {customPhotoDataUrl &&
              photoTransform &&
              onPhotoTransformChange &&
              viewMode === "garment" && (
                <div className="rounded-2xl border border-amber-400/50 bg-purple-950/50 p-3.5 space-y-2.5 no-print">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-amber-200">
                      Clothing Photo Placement Controls
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onPhotoTransformChange({
                          x: 50,
                          y: 46,
                          scale: 0.9,
                          rotation: 0,
                          opacity: 0.96,
                        })
                      }
                      className="inline-flex items-center gap-1 text-[11px] text-cyan-300 hover:underline"
                    >
                      <RotateCw className="w-3 h-3" /> Reset
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <label className="space-y-1">
                      <span className="text-purple-200/80">
                        Size ({Math.round(photoTransform.scale * 100)}%)
                      </span>
                      <input
                        type="range"
                        min={0.35}
                        max={2.2}
                        step={0.05}
                        value={photoTransform.scale}
                        onChange={(e) =>
                          onPhotoTransformChange({
                            ...photoTransform,
                            scale: Number(e.target.value),
                          })
                        }
                        className="w-full accent-pink-500"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-purple-200/80">
                        Rotate ({photoTransform.rotation}°)
                      </span>
                      <input
                        type="range"
                        min={-180}
                        max={180}
                        step={5}
                        value={photoTransform.rotation}
                        onChange={(e) =>
                          onPhotoTransformChange({
                            ...photoTransform,
                            rotation: Number(e.target.value),
                          })
                        }
                        className="w-full accent-amber-400"
                      />
                    </label>
                  </div>
                </div>
              )}

            {/* Instant Thread Colorway Switcher (Simple + Vibrant) */}
            <div className="rounded-2xl border border-amber-400/45 bg-white/[0.04] p-3.5 no-print">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Palette className="w-3.5 h-3.5" />
                  Switch Colorway · {palette.name}
                </span>
                <div className="flex items-center gap-1 rounded-full border border-amber-400/45 bg-black/30 p-0.5">
                  {(["all", "simple", "vibrant"] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setPaletteTierFilter(tier)}
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold capitalize transition ${
                        paletteTierFilter === tier
                          ? "bg-gradient-to-r from-pink-500 to-amber-400 text-[#120624]"
                          : "text-purple-200 hover:text-white"
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>
              <div className="max-h-40 overflow-y-auto pr-1 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {visiblePalettes.map((pal) => {
                  const active = pal.id === activeOption.paletteId;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() => handlePaletteSelect(pal.id)}
                      className={`rounded-xl border p-2 text-left transition ${
                        active
                          ? "border-amber-300 bg-white/15 ring-1 ring-amber-300"
                          : "border-amber-400/35 bg-white/[0.04] hover:border-amber-300 hover:bg-white/10"
                      }`}
                    >
                      <div className="flex gap-1 mb-1">
                        {pal.colors.slice(0, 5).map((c) => (
                          <span
                            key={c.id}
                            className="h-3 flex-1 rounded-full"
                            style={{ backgroundColor: c.hex }}
                          />
                        ))}
                      </div>
                      <p className="truncate text-[11px] font-semibold text-white">
                        {pal.name}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Export & Print Buttons */}
            <div className="flex flex-wrap items-center gap-2 no-print">
              <button
                type="button"
                onClick={() => downloadSvgAsPng(false)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/55 bg-cyan-500/15 px-3 py-2.5 text-xs font-bold text-cyan-100 hover:bg-cyan-500/25 hover:border-amber-300 transition"
              >
                <Download className="w-4 h-4" /> Export Artwork PNG
              </button>
              <button
                type="button"
                onClick={() => downloadSvgAsPng(true)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/55 bg-amber-500/15 px-3 py-2.5 text-xs font-bold text-amber-100 hover:bg-amber-500/25 hover:border-amber-300 transition"
              >
                <Download className="w-4 h-4" /> Tracing Pattern PNG
              </button>
              <button
                type="button"
                onClick={handlePrintTransferSheet}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/55 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-white/20 hover:border-amber-300 transition"
              >
                <Printer className="w-4 h-4" /> Print Sheet
              </button>
            </div>
            {exportNotice && (
              <p className="text-xs font-semibold text-emerald-300">
                ✓ {exportNotice}
              </p>
            )}
          </div>

          {/* Right Panel: Interactive Stitch Breakdown + Videos + Thread Codes + Sew-Along Tracker */}
          <div className="lg:col-span-6 space-y-4">
            {/* Sew-Along Progress Bar (when tracking enabled) */}
            {onToggleLayerComplete && (
              <div className="rounded-2xl border border-amber-400/50 bg-emerald-950/35 p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-wider text-emerald-300">
                    Sew-Along Progress Tracker
                  </span>
                  <span className="font-bold text-white">
                    {completedCount} / {activeOption.layers.length} stitches sewn (
                    {progressPct}%)
                  </span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full border border-amber-400/35 bg-black/50">
                  <div
                    className="silk-shimmer-bar h-full rounded-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-emerald-200/80">
                  Check off each stitch layer below as you embroider it onto your garment!
                </p>
              </div>
            )}

            {/* Stitch Breakdown & Video Cards */}
            <div className="rounded-2xl border border-amber-400/45 bg-[#140928]/80 p-4">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-sm font-bold text-white">
                    Stitches &amp; Video Tutorials ({activeOption.layers.length}{" "}
                    layers)
                  </h3>
                  <p className="text-xs text-purple-200/75">
                    Hover a stitch to spotlight it on the artwork · Click{" "}
                    <span className="text-amber-300 font-semibold">Watch Video</span>{" "}
                    for the tutorial
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {activeOption.layers.map((layer) => {
                  const stitch = getStitchById(layer.stitchId);
                  const isHighlighted =
                    highlightedLayerId === layer.layerId ||
                    highlightedStitchId === layer.stitchId;
                  const isDone = completedLayerIds.includes(layer.layerId);

                  return (
                    <div
                      key={layer.layerId}
                      onMouseEnter={() => {
                        setHighlightedLayerId(layer.layerId);
                        setHighlightedStitchId(layer.stitchId);
                      }}
                      onMouseLeave={() => {
                        setHighlightedLayerId(null);
                        setHighlightedStitchId(null);
                      }}
                      className={`rounded-2xl border p-3 transition ${
                        isHighlighted
                          ? "border-amber-300 bg-amber-400/10 shadow-lg shadow-amber-500/15"
                          : isDone
                          ? "border-amber-400/60 bg-emerald-500/10"
                          : "border-amber-400/35 bg-white/[0.04] hover:border-amber-300"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5 min-w-0">
                          {onToggleLayerComplete ? (
                            <button
                              type="button"
                              onClick={() => onToggleLayerComplete(layer.layerId)}
                              title="Toggle stitch sewn status"
                              className="mt-0.5 text-emerald-300 hover:scale-110 transition"
                            >
                              {isDone ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                              ) : (
                                <Circle className="w-5 h-5 text-purple-300/60" />
                              )}
                            </button>
                          ) : (
                            <span
                              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-amber-300/70 text-xs font-extrabold text-[#140724] shadow"
                              style={{ backgroundColor: layer.color.hex }}
                            >
                              {layer.order}
                            </span>
                          )}

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <p
                                className={`text-sm font-bold ${
                                  isDone
                                    ? "line-through text-emerald-200/80"
                                    : "text-white"
                                }`}
                              >
                                {stitch.displayName}
                              </p>
                              <span className="rounded-full border border-amber-400/35 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-purple-200">
                                {layer.regionLabel}
                              </span>
                            </div>

                            {/* Thread Swatch + DMC/Anchor Codes */}
                            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-purple-200/85">
                              <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                                <span
                                  className="inline-block h-3 w-3 rounded-full border border-amber-200/60 shadow"
                                  style={{ backgroundColor: layer.color.hex }}
                                />
                                {layer.color.name}
                              </span>
                              <span className="rounded border border-amber-400/35 bg-black/40 px-1.5 py-0.5 font-mono text-[10px] text-amber-200">
                                {layer.color.dmcCode}
                              </span>
                              <span className="rounded border border-amber-400/35 bg-black/40 px-1.5 py-0.5 font-mono text-[10px] text-cyan-200">
                                {layer.color.anchorCode}
                              </span>
                              <span className="text-purple-300/75">
                                · {layer.strands} · ~{layer.estimatedMinutes}m
                              </span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenStitchVideo(layer.stitchId)}
                          className="btn-apply-mint shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold hover:brightness-105 transition no-print"
                        >
                          <PlayCircle className="w-3.5 h-3.5" />
                          Watch Video
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Artisan Notes / AI Styling Tip */}
            {activeOption.aiNotes && (
              <div className="rounded-2xl border border-amber-400/50 bg-cyan-950/35 p-4 text-xs text-cyan-100">
                <p className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-cyan-300 mb-1">
                  <Sparkles className="w-3.5 h-3.5" /> Atelier Sewing Note
                </p>
                <p className="leading-relaxed">{activeOption.aiNotes}</p>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Mobile Thumb-Zone Back + Primary Action Footer (Handedness-aware!) */}
        <div
          className={`sm:hidden sticky bottom-0 -mx-4 mt-5 flex items-center gap-2 border-t border-amber-300/45 bg-[#19162d]/95 px-4 pt-3 pb-safe backdrop-blur-xl no-print ${
            oneHandedMode === "left" ? "flex-row" : "flex-row-reverse"
          }`}
        >
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-amber-300/70 bg-amber-300/15 px-4 text-xs font-bold text-amber-100 active:scale-95 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="btn-generate-zari flex-1 inline-flex h-11 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold text-[#140d1d] active:scale-95 transition"
          >
            {justSaved || isSaved ? (
              <>
                <Check className="w-4 h-4" /> Saved in Lookbook
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4" /> Save &amp; Track Sew-Along
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
