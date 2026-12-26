"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Bookmark,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Flower2,
  KeyRound,
  LayoutGrid,
  Minus,
  Move,
  Palette,
  PlayCircle,
  Plus,
  RotateCw,
  Scissors,
  Shirt,
  Sparkles,
  Trash2,
  Upload,
  Wand2,
} from "lucide-react";
import { COLOR_PALETTES, FABRIC_OPTIONS, getFabricById } from "@/data/palettes";
import { getGarmentById } from "@/data/garments";
import { getPatternDesignById, PATTERN_DESIGNS } from "@/data/patternDesigns";
import { getStitchById, STITCH_LIBRARY } from "@/data/stitches";
import {
  EmbroideryOption,
  OneHandedMode,
  PatternCategory,
  PatternDesignTemplate,
  PhotoPlacementTransform,
  StitchCategory,
  VariationStyleId,
} from "@/types/embroidery";
import {
  DEFAULT_GARMENT_TRANSFORM,
  GarmentEmbroideryTransform,
  GarmentPreviewCanvas,
} from "@/components/GarmentPreviewCanvas";

interface StudioWorkspaceProps {
  mode: "compose" | "ai";
  onModeChange: (m: "compose" | "ai") => void;
  garmentId: string;
  onGarmentChange: (id: string) => void;
  placementId: string;
  onPlacementChange: (id: string) => void;
  fabricId: string;
  onFabricChange: (id: string) => void;
  paletteId: string;
  onPaletteChange: (id: string) => void;
  selectedStitchIds: string[];
  onToggleStitch: (stitchId: string) => void;
  customPhotoDataUrl: string | null;
  onUploadPhoto: (dataUrl: string | null) => void;
  photoTransform: PhotoPlacementTransform;
  onPhotoTransformChange: (next: PhotoPlacementTransform) => void;
  embroideryTransform: GarmentEmbroideryTransform;
  onEmbroideryTransformChange: (next: GarmentEmbroideryTransform) => void;
  customPatterns: PatternDesignTemplate[];
  onUploadPatternFile: (file: File) => void;
  options: EmbroideryOption[];
  savedOptionIds: Set<string>;
  onRemixSeed: () => void;
  onInspectOption: (option: EmbroideryOption) => void;
  onSaveOption: (option: EmbroideryOption) => void;
  onOpenStitchVideo: (stitchId: string) => void;
  geminiApiKey: string;
  onSaveGeminiKey: (key: string) => void;
  hasActiveAi?: boolean;
  onClearAi?: () => void;
  selectedPatternId: string | null;
  onSelectPattern: (patternId: string | null) => void;
  onOpenPatternsTab: () => void;
  oneHandedMode?: OneHandedMode;
  onApplyAiResult: (payload: {
    title: string;
    paletteId: string;
    garmentId: string;
    stitchIds: string[];
    artisanSummary: string;
    source: "gemini" | "local-smart";
    imagesGenerated?: number;
    variations: Partial<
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
  }) => void;
}

const AI_QUICK_PROMPTS = [
  {
    label: "Panda",
    prompt: "Cute panda eating bamboo shoots with colorful blossoms",
  },
  {
    label: "Peacock",
    prompt: "Royal peacock feathers with shimmering mirror work & zari gold",
  },
  {
    label: "Butterfly",
    prompt: "Vibrant monarch butterfly surrounded by colorful wildflowers",
  },
  {
    label: "Lotus",
    prompt: "Blooming lotus mandala with antique gold metallic outlines",
  },
];

function GarmentLineIcon({ garmentId }: { garmentId: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-8 w-8"
      fill="none"
      stroke="#E9C772"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {garmentId === "kurta" && (
        <>
          <path d="M14 7 Q20 12 26 7 L31 10 L35 19 L30 21 L28 16 L29 34 L11 34 L12 16 L10 21 L5 19 L9 10 Z" />
          <line x1="20" y1="10" x2="20" y2="18" />
        </>
      )}
      {garmentId === "dress" && (
        <>
          <path d="M15 7 Q20 11 25 7 L28 9 L30 14 L27 15 L25 13 L25 19 L32 34 Q20 36 8 34 L15 19 L15 13 L13 15 L10 14 L12 9 Z" />
          <line x1="15" y1="19" x2="25" y2="19" strokeDasharray="2 1.5" />
        </>
      )}
      {garmentId === "denim-jacket" && (
        <>
          <path d="M14 7 L26 7 L32 10 L35 22 L30 23 L28 16 L28 33 L12 33 L12 16 L10 23 L5 22 L8 10 Z" />
          <line x1="12" y1="15" x2="28" y2="15" strokeDasharray="2 2" />
          <line x1="20" y1="10" x2="20" y2="33" />
          <rect x="14" y="18" width="4" height="4" rx="0.5" />
          <rect x="22" y="18" width="4" height="4" rx="0.5" />
        </>
      )}
      {garmentId === "saree" && (
        <>
          <rect x="10" y="7" width="20" height="26" rx="2" />
          <line x1="10" y1="27" x2="30" y2="27" />
          <path d="M13 10 L27 24" strokeDasharray="2 2" />
          <path d="M13 15 L23 25" strokeDasharray="2 2" />
        </>
      )}
      {garmentId === "blouse" && (
        <>
          <path d="M12 8 L15 8 Q20 21 25 8 L28 8 L34 13 L32 21 L28 19 L29 31 L11 31 L12 19 L8 21 L6 13 Z" />
          <path d="M15 13 Q20 15 25 13" strokeDasharray="2 1.5" />
        </>
      )}
      {garmentId === "shirt-collar" && (
        <>
          <path d="M13 8 L27 8 L33 11 L35 20 L30 22 L28 16 L28 33 L12 33 L12 16 L10 22 L5 20 L7 11 Z" />
          <path d="M13 8 L20 14 L15 18 Z" />
          <path d="M27 8 L20 14 L25 18 Z" />
        </>
      )}
      {garmentId === "dress-tote" && (
        <>
          <path d="M15 14 L15 10 A5 5 0 0 1 25 10 L25 14" />
          <rect x="10" y="14" width="20" height="19" rx="2.5" />
          <circle cx="20" cy="23.5" r="3" strokeDasharray="2 1.5" />
        </>
      )}
    </svg>
  );
}

const GARMENT_SHORT_NAMES: Record<string, string> = {
  kurta: "Kurta",
  dress: "Dress",
  "denim-jacket": "Denim Jacket",
  saree: "Saree Border",
  "dress-tote": "Tote Bag",
  blouse: "Blouse Back",
  "shirt-collar": "Shirt Collar",
};

const CORE_PICKER_GARMENT_IDS = [
  "kurta",
  "dress",
  "denim-jacket",
  "saree",
  "dress-tote",
  "blouse",
];

const VARIATION_SHORT_LABELS: Record<VariationStyleId, string> = {
  delicate: "Delicate Accent",
  classic: "Balanced Classic",
  festive: "Lush Festive",
  statement: "Modern Statement",
};

export const StudioWorkspace: React.FC<StudioWorkspaceProps> = ({
  garmentId,
  onGarmentChange,
  placementId,
  onPlacementChange,
  fabricId,
  onFabricChange,
  paletteId,
  onPaletteChange,
  selectedStitchIds,
  onToggleStitch,
  customPhotoDataUrl,
  onUploadPhoto,
  photoTransform,
  onPhotoTransformChange,
  embroideryTransform,
  onEmbroideryTransformChange,
  customPatterns,
  onUploadPatternFile,
  options,
  savedOptionIds,
  onRemixSeed,
  onInspectOption,
  onSaveOption,
  onOpenStitchVideo,
  geminiApiKey,
  onSaveGeminiKey,
  hasActiveAi = false,
  onClearAi,
  selectedPatternId,
  onSelectPattern,
  onOpenPatternsTab,
  oneHandedMode = "off",
  onApplyAiResult,
}) => {
  const [mobileControlTab, setMobileControlTab] = useState<
    "garment" | "pattern" | "palette" | "stitches" | "ai"
  >("garment");
  const [mobileSelectedIdx, setMobileSelectedIdx] = useState<number>(1);
  const [mobileShowAllGrid, setMobileShowAllGrid] = useState<boolean>(false);
  const [mobileShowCardStitches, setMobileShowCardStitches] =
    useState<boolean>(false);
  const [paletteTierFilter, setPaletteTierFilter] = useState<
    "simple" | "vibrant" | "all"
  >("simple");
  const [patternSearch, setPatternSearch] = useState("");
  const [patternCatFilter, setPatternCatFilter] = useState<
    PatternCategory | "all"
  >("all");
  const [stitchFilter, setStitchFilter] = useState<StitchCategory | "all">(
    "all"
  );
  const [hoveredByCard, setHoveredByCard] = useState<
    Record<string, string | null>
  >({});
  const [aiPrompt, setAiPrompt] = useState(AI_QUICK_PROMPTS[0].prompt);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiBanner, setAiBanner] = useState<{
    source: "gemini" | "local-smart";
    summary: string;
  } | null>(null);
  const [showKeyBox, setShowKeyBox] = useState(false);
  const [keyDraft, setKeyDraft] = useState(geminiApiKey);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const patternUploadRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setKeyDraft(geminiApiKey);
  }, [geminiApiKey]);

  const activeGarment = getGarmentById(garmentId);
  const activeFabric = getFabricById(fabricId);
  const activePattern = selectedPatternId
    ? getPatternDesignById(selectedPatternId)
    : undefined;

  const visiblePalettes =
    paletteTierFilter === "all"
      ? COLOR_PALETTES
      : COLOR_PALETTES.filter((p) => p.tier === paletteTierFilter);

  const allPatterns = [...customPatterns, ...PATTERN_DESIGNS];
  const filteredSidebarPatterns = allPatterns
    .filter((p) => {
      if (patternCatFilter !== "all" && p.category !== patternCatFilter) {
        return false;
      }
      if (patternSearch.trim()) {
        return `${p.name} ${p.subtitle} ${p.inspirationSource} ${p.category}`
          .toLowerCase()
          .includes(patternSearch.trim().toLowerCase());
      }
      return true;
    })
    .slice(0, 36);

  const filteredStitches =
    stitchFilter === "all"
      ? STITCH_LIBRARY
      : STITCH_LIBRARY.filter((s) => s.category === stitchFilter);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUploadPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAiGenerate = async (promptOverride?: string) => {
    const effectivePrompt = (promptOverride ?? aiPrompt).trim();
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai-embroidery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: effectivePrompt,
          garmentId,
          fabricId,
          paletteId,
          imageBase64: customPhotoDataUrl ?? undefined,
          apiKey: geminiApiKey || undefined,
        }),
      });
      const data = await res.json();
      onApplyAiResult(data);
      setAiBanner({
        source: data.source,
        summary: data.artisanSummary,
      });
    } catch {
      onRemixSeed();
      setAiBanner({
        source: "local-smart",
        summary: "Generated 4 embroidery options with our local composer.",
      });
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-4 lg:space-y-5">
      {/* SLEEK FROSTED HERO BANNER + INTEGRATED 1-LINE GEMINI AI PROMPT BAR (Desktop top hero; mobile moves AI into thumb deck so live garment is visible immediately!) */}
      <section className="hidden lg:block atelier-hero-glass rounded-2xl px-5 py-4 sm:px-6 sm:py-5 no-print">
        <div className="text-center">
          <h2 className="font-display text-2xl sm:text-[32px] font-bold tracking-tight leading-tight">
            <span className="zari-gradient-text">
              Craft Bespoke Zari &amp; Thread Embroidery
            </span>
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-300/85">
            AI-assisted embroidery design studio — type any idea (like Panda, Peacock, Butterfly) or pick stitches below
          </p>
        </div>

        {/* Sleek single-row Gemini AI Design Bar right inside the Hero */}
        <div className="mt-3.5 mx-auto max-w-4xl space-y-2">
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
            <div className="relative flex-1 min-w-[220px]">
              <Sparkles className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-300" />
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !aiLoading) {
                    handleAiGenerate();
                  }
                }}
                placeholder="Describe any embroidery art (e.g., Cute panda eating bamboo, peacock, butterfly, lotus)..."
                className="w-full rounded-xl border border-amber-300/45 bg-black/30 py-2.5 pl-10 pr-3 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:border-amber-300 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => handleAiGenerate()}
              disabled={aiLoading}
              className="btn-generate-zari shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold text-[#140d1d] hover:brightness-110 disabled:opacity-60 transition"
            >
              <Wand2 className={`w-4 h-4 ${aiLoading ? "animate-spin" : ""}`} />
              {aiLoading ? "Weaving 4 Options..." : "Generate with Gemini"}
            </button>

            <button
              type="button"
              onClick={() => setShowKeyBox((v) => !v)}
              title="Optional Gemini API Key override"
              className={`shrink-0 flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                geminiApiKey
                  ? "border-teal-300/60 bg-teal-400/20 text-teal-200"
                  : "border-white/15 bg-white/[0.05] text-slate-300 hover:border-amber-300/60 hover:text-amber-200"
              }`}
            >
              <KeyRound className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Idea Chips + Live Gemini Summary */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="text-[11px] text-slate-400 mr-1">Try:</span>
            {AI_QUICK_PROMPTS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  setAiPrompt(chip.prompt);
                  handleAiGenerate(chip.prompt);
                }}
                disabled={aiLoading}
                className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-slate-200 hover:border-amber-300/70 hover:text-amber-200 disabled:opacity-50 transition"
              >
                ✦ {chip.label}
              </button>
            ))}
          </div>

          {showKeyBox && (
            <div className="mx-auto max-w-md flex gap-2 pt-1">
              <input
                type="password"
                value={keyDraft}
                onChange={(e) => setKeyDraft(e.target.value)}
                placeholder="Optional key override (.env.local already active)"
                className="flex-1 rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 text-xs text-white focus:border-amber-300 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  onSaveGeminiKey(keyDraft);
                  setShowKeyBox(false);
                }}
                className="rounded-lg bg-amber-300 px-3 py-1.5 text-xs font-bold text-[#151120]"
              >
                Save
              </button>
            </div>
          )}

          {(aiBanner || hasActiveAi || activePattern) && (
            <div className="mx-auto max-w-3xl flex flex-wrap items-center justify-center gap-2 rounded-xl border border-amber-300/35 bg-black/25 px-3 py-1.5 text-center text-[11px] text-teal-200 leading-relaxed">
              <span>
                ✦{" "}
                {hasActiveAi
                  ? aiBanner?.summary ??
                    "Gemini AI embroidery stitched onto your blank garment — hover any stitch to inspect it!"
                  : activePattern
                  ? `Active Pattern: ${activePattern.name} (${activePattern.inspirationSource}) — switch Dress/Kurta, Fabric, Placement, or Thread Palette live!`
                  : aiBanner?.summary}
              </span>
              {hasActiveAi && onClearAi && (
                <button
                  type="button"
                  onClick={() => {
                    setAiBanner(null);
                    onClearAi();
                  }}
                  className="rounded-full border border-amber-300/60 bg-amber-300/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-100 hover:bg-amber-300/25 transition"
                >
                  Back to Manual Stitches
                </button>
              )}
              {!hasActiveAi && activePattern && (
                <button
                  type="button"
                  onClick={() => onSelectPattern(null)}
                  className="rounded-full border border-amber-300/60 bg-amber-300/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-100 hover:bg-amber-300/25 transition"
                >
                  Back to Custom Stitches
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* MAIN 2-COLUMN ATELIER WORKSPACE (Desktop: Sidebar Left + 2x2 Grid Right; Mobile: Live Garment FIRST + Thumb-Friendly Tabbed Control Deck below!) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-start">
        {/* LEFT UNIFIED STITCHED SIDEBAR (Desktop: all sections open; Mobile: compact 5-tab thumb deck right below live garment!) */}
        <aside className="order-2 lg:order-1 lg:col-span-4 xl:col-span-3 atelier-card rounded-2xl p-4 lg:p-5 space-y-4">
          {/* MOBILE 5-TAB THUMB CONTROL SWITCHER */}
          <div className="lg:hidden space-y-2.5">
            <div className="grid grid-cols-5 gap-1 rounded-xl border border-amber-300/35 bg-black/35 p-1">
              {(
                [
                  { id: "garment", label: "Garment", icon: Shirt },
                  { id: "pattern", label: "Patterns", icon: Flower2 },
                  { id: "palette", label: "Colors", icon: Palette },
                  { id: "stitches", label: "Stitches", icon: Scissors },
                  { id: "ai", label: "Gemini AI", icon: Sparkles },
                ] as const
              ).map((t) => {
                const Icon = t.icon;
                const active = mobileControlTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setMobileControlTab(t.id)}
                    className={`flex flex-col items-center justify-center gap-0.5 rounded-lg py-2 min-h-[46px] text-[10px] font-bold transition active:scale-95 ${
                      active
                        ? "btn-apply-mint"
                        : "text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="leading-none">{t.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile-only Gemini AI Tab Panel */}
            {mobileControlTab === "ai" && (
              <div className="space-y-2.5 rounded-xl border border-amber-300/35 bg-black/25 p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200">
                    <Sparkles className="w-3.5 h-3.5" />
                    Gemini AI Stitch Designer
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowKeyBox((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-2 py-1 text-[10px] font-semibold text-slate-200"
                  >
                    <KeyRound className="w-3 h-3 text-amber-300" />
                    API Key
                  </button>
                </div>

                <input
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !aiLoading) {
                      handleAiGenerate();
                    }
                  }}
                  placeholder="Describe art (e.g., Cute panda, peacock, lotus)..."
                  className="w-full rounded-xl border border-amber-300/45 bg-black/35 px-3 py-2.5 text-xs text-white placeholder:text-slate-400 focus:border-amber-300 focus:outline-none"
                />

                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  {AI_QUICK_PROMPTS.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => {
                        setAiPrompt(chip.prompt);
                        handleAiGenerate(chip.prompt);
                      }}
                      disabled={aiLoading}
                      className="shrink-0 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-slate-100 active:scale-95"
                    >
                      ✦ {chip.label}
                    </button>
                  ))}
                </div>

                {showKeyBox && (
                  <div className="flex gap-2">
                    <input
                      type="password"
                      value={keyDraft}
                      onChange={(e) => setKeyDraft(e.target.value)}
                      placeholder="Optional Gemini key override"
                      className="flex-1 rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-xs text-white focus:border-amber-300 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        onSaveGeminiKey(keyDraft);
                        setShowKeyBox(false);
                      }}
                      className="rounded-lg bg-amber-300 px-3 py-2 text-xs font-bold text-[#151120]"
                    >
                      Save
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => handleAiGenerate()}
                  disabled={aiLoading}
                  className="btn-generate-zari w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 min-h-[44px] text-xs font-bold text-[#140d1d] disabled:opacity-60 transition"
                >
                  <Wand2 className={`w-4 h-4 ${aiLoading ? "animate-spin" : ""}`} />
                  {aiLoading ? "Weaving 4 Options..." : "Generate 4 AI Options"}
                </button>
              </div>
            )}
          </div>

          {/* 1. GARMENT PICKER (Top of sidebar, exact reference!) */}
          <div
            className={`space-y-2.5 ${
              mobileControlTab === "garment" ? "block" : "hidden lg:block"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[14px] font-semibold text-white">
                Garment Picker
              </h3>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-lg border border-amber-300/45 bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-amber-200 hover:border-amber-300 hover:bg-white/10 transition"
              >
                <Camera className="w-3 h-3" />
                {customPhotoDataUrl ? "Photo ✓" : "Upload Photo"}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {customPhotoDataUrl && (
              <div className="rounded-xl border border-amber-300/45 bg-white/[0.05] p-2.5 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-teal-200">
                    Custom Clothing Photo
                  </span>
                  <button
                    type="button"
                    onClick={() => onUploadPhoto(null)}
                    className="inline-flex items-center gap-1 text-rose-300 hover:underline"
                  >
                    <Trash2 className="w-3 h-3" /> Clear
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-300">
                  <label className="space-y-0.5">
                    <span>Size {Math.round(photoTransform.scale * 100)}%</span>
                    <input
                      type="range"
                      min={0.4}
                      max={1.6}
                      step={0.05}
                      value={photoTransform.scale}
                      onChange={(e) =>
                        onPhotoTransformChange({
                          ...photoTransform,
                          scale: Number(e.target.value),
                        })
                      }
                      className="w-full accent-teal-300"
                    />
                  </label>
                  <label className="space-y-0.5">
                    <span>Rotate {photoTransform.rotation}°</span>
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
                      className="w-full accent-amber-300"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* 3x2 Option C Garment Icon Grid (Kurta, Dress, Denim Jacket, Saree Border, Tote Bag, Blouse Back) */}
            <div className="grid grid-cols-3 gap-2">
              {CORE_PICKER_GARMENT_IDS.map((gid) => {
                const g = getGarmentById(gid);
                const active = !customPhotoDataUrl && g.id === garmentId;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      if (customPhotoDataUrl) onUploadPhoto(null);
                      onGarmentChange(g.id);
                    }}
                    className={`relative flex flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-2.5 text-center transition ${
                      active
                        ? "bg-gradient-to-br from-[#214559]/75 via-[#282b47]/80 to-[#3a2a47]/75 border border-amber-300/90 shadow-[0_0_16px_rgba(94,234,212,0.2)]"
                        : "bg-white/[0.04] border border-white/12 hover:border-amber-300/55 hover:bg-white/[0.08]"
                    }`}
                  >
                    {active && (
                      <span className="absolute top-1 right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-teal-300 text-[#0d1f24] shadow">
                        <Check className="w-2 h-2 stroke-[3]" />
                      </span>
                    )}
                    <GarmentLineIcon garmentId={g.id} />
                    <span className="text-[11px] font-medium text-slate-100 leading-tight">
                      {GARMENT_SHORT_NAMES[g.id] ?? g.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Compact Placement & Fabric Strip */}
            <div className="space-y-1.5">
              <div className="flex flex-wrap gap-1">
                {activeGarment.placements.map((z) => {
                  const active = z.id === placementId;
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => onPlacementChange(z.id)}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium transition ${
                        active
                          ? "border border-amber-300/80 bg-amber-300/20 text-amber-100"
                          : "border border-white/12 bg-white/[0.04] text-slate-300 hover:border-amber-300/45"
                      }`}
                    >
                      {z.label}
                    </button>
                  );
                })}
              </div>

              {!customPhotoDataUrl && (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-400">Fabric:</span>
                    <div className="flex items-center gap-1.5">
                      {FABRIC_OPTIONS.map((f) => {
                        const active = f.id === fabricId;
                        return (
                          <button
                            key={f.id}
                            type="button"
                            title={`${f.name} (${f.texture})`}
                            onClick={() => onFabricChange(f.id)}
                            className={`h-4 w-4 rounded-full border transition ${
                              active
                                ? "scale-125 border-amber-300 ring-1 ring-amber-300"
                                : "border-white/30 hover:scale-110"
                            }`}
                            style={{ backgroundColor: f.hex }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Drag, Size & Rotate Controls on Blank Garments (Desktop sidebar; on mobile these sit DIRECTLY under the live garment preview!) */}
                  <div className="hidden lg:block rounded-xl border border-amber-300/30 bg-black/25 p-2.5 space-y-1.5">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="inline-flex items-center gap-1 font-semibold text-amber-200">
                        <Move className="w-3 h-3" /> Drag or corner ⤢ to resize
                      </span>
                      {(embroideryTransform.dx !== 0 ||
                        embroideryTransform.dy !== 0 ||
                        embroideryTransform.scale !== 1 ||
                        embroideryTransform.rotation !== 0) && (
                        <button
                          type="button"
                          onClick={() =>
                            onEmbroideryTransformChange(
                              DEFAULT_GARMENT_TRANSFORM
                            )
                          }
                          className="inline-flex items-center gap-0.5 font-semibold text-teal-300 hover:underline"
                        >
                          <RotateCw className="w-2.5 h-2.5" /> Reset
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-300">
                      <label className="space-y-0.5">
                        <span>
                          Size {Math.round(embroideryTransform.scale * 100)}%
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
                      <label className="space-y-0.5">
                        <span>Rotate {embroideryTransform.rotation}°</span>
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
                          className="w-full accent-amber-300"
                        />
                      </label>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* 1B. EMBROIDERY PATTERN PICKER (1,085+ Offline Designs + Compliant Upload Pattern!) */}
          <div
            className={`space-y-2 ${
              mobileControlTab === "pattern" ? "block" : "hidden lg:block"
            }`}
          >
            <div className="flex items-center justify-between gap-1.5">
              <h3 className="text-[14px] font-semibold text-white">
                Patterns ({allPatterns.length.toLocaleString()})
              </h3>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => patternUploadRef.current?.click()}
                  title="Upload any pattern image and convert into interactive palette-reactive stitch layers"
                  className="inline-flex items-center gap-1 rounded-lg border border-teal-300/55 bg-teal-400/15 px-2 py-0.5 text-[10px] font-bold text-teal-100 hover:bg-teal-400/25 transition"
                >
                  <Upload className="w-3 h-3" />
                  Upload Pattern
                </button>
                <input
                  ref={patternUploadRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onUploadPatternFile(file);
                    e.target.value = "";
                  }}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={onOpenPatternsTab}
                  className="text-[10px] font-semibold text-amber-300 hover:text-white transition"
                >
                  Gallery →
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-1 text-[10px]">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "sketched", label: "Sketched" },
                  { id: "botanical", label: "Floral" },
                  { id: "whimsical", label: "Animals" },
                  { id: "folk", label: "Folk" },
                  { id: "antique", label: "Antique" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPatternCatFilter(tab.id)}
                  className={`rounded-full px-2 py-0.5 font-semibold transition ${
                    patternCatFilter === tab.id
                      ? "bg-amber-300/90 text-[#151120]"
                      : "bg-white/[0.05] text-slate-300 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={patternSearch}
              onChange={(e) => setPatternSearch(e.target.value)}
              placeholder="Search patterns (panda, muse, lotus, fox...)"
              className="w-full rounded-lg border border-white/15 bg-black/25 px-2.5 py-1 text-[11px] text-white placeholder:text-slate-400 focus:border-amber-300/70 focus:outline-none"
            />
            <div className="max-h-36 overflow-y-auto pr-0.5 space-y-1">
              <button
                type="button"
                onClick={() => onSelectPattern(null)}
                className={`w-full flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-semibold transition ${
                  !selectedPatternId && !hasActiveAi
                    ? "border-amber-300 bg-amber-300/20 text-amber-100"
                    : "border-white/12 bg-white/[0.04] text-slate-300 hover:border-amber-300/50"
                }`}
              >
                <span>✦ Freeform Custom Stitches</span>
                <span className="text-[10px] opacity-75">Manual</span>
              </button>
              {filteredSidebarPatterns.map((pat) => {
                const active = selectedPatternId === pat.id && !hasActiveAi;
                return (
                  <button
                    key={pat.id}
                    type="button"
                    onClick={() => onSelectPattern(pat.id)}
                    title={`${pat.name} — ${pat.subtitle}`}
                    className={`w-full flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left text-[11px] transition ${
                      active
                        ? "border-teal-300 bg-teal-400/20 text-teal-100 font-bold shadow-[0_0_10px_rgba(94,234,212,0.2)]"
                        : "border-white/10 bg-white/[0.04] text-slate-200 hover:border-amber-300/55 hover:text-amber-100"
                    }`}
                  >
                    <span className="truncate">{pat.name}</span>
                    <span className="shrink-0 text-[9px] uppercase tracking-wider text-amber-200/75">
                      {pat.category}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. THREAD PALETTES (Exact Reference Horizontal Rows with 4 Glossy Beads!) */}
          <div
            className={`space-y-2 ${
              mobileControlTab === "palette" ? "block" : "hidden lg:block"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[14px] font-semibold text-white">
                Thread Palettes
              </h3>
              <div className="flex items-center gap-1 rounded-full border border-white/15 bg-black/25 p-0.5 text-[10px]">
                {(
                  [
                    { id: "simple", label: "Simple" },
                    { id: "vibrant", label: "Vibrant" },
                    { id: "all", label: "All" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPaletteTierFilter(tab.id)}
                    className={`rounded-full px-2 py-0.5 font-semibold transition ${
                      paletteTierFilter === tab.id
                        ? "bg-amber-300/90 text-[#151120]"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-h-40 overflow-y-auto pr-0.5 space-y-1.5">
              {visiblePalettes.map((pal) => {
                const active = pal.id === paletteId;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => onPaletteChange(pal.id)}
                    className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition ${
                      active
                        ? "border border-amber-300/85 bg-white/[0.11] shadow-[0_0_12px_rgba(245,208,97,0.16)]"
                        : "border border-white/10 bg-white/[0.04] hover:border-amber-300/45 hover:bg-white/[0.07]"
                    }`}
                  >
                    <span className="truncate text-xs font-medium text-slate-100">
                      {pal.name}
                    </span>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {pal.colors.slice(0, 4).map((c) => (
                        <span
                          key={c.id}
                          className="h-3.5 w-3.5 rounded-full border border-white/25 shadow-[inset_0_2px_4px_rgba(255,255,255,0.45),0_1px_3px_rgba(0,0,0,0.5)]"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. VISIBLE STITCHES SELECTOR (Always visible + video link on every stitch!) */}
          <div
            className={`space-y-2 ${
              mobileControlTab === "stitches" ? "block" : "hidden lg:block"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[14px] font-semibold text-white">
                Stitches ({selectedStitchIds.length})
              </h3>
              <div className="flex items-center gap-1 text-[10px]">
                {(["all", "floral", "traditional", "border"] as const).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setStitchFilter(cat)}
                      className={`rounded-full px-2 py-0.5 font-semibold capitalize transition ${
                        stitchFilter === cat
                          ? "bg-amber-300/90 text-[#151120]"
                          : "bg-white/[0.05] text-slate-300 hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="max-h-36 overflow-y-auto pr-0.5 flex flex-wrap gap-1.5">
              {filteredStitches.map((s) => {
                const selected = selectedStitchIds.includes(s.id);
                return (
                  <div
                    key={s.id}
                    className={`inline-flex items-center gap-1 rounded-full border pl-2 pr-1 py-0.5 text-[11px] transition ${
                      selected
                        ? "border-amber-300/85 bg-amber-300/15 text-amber-50"
                        : "border-white/12 bg-white/[0.04] text-slate-300 hover:border-amber-300/50"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleStitch(s.id)}
                      className="inline-flex items-center gap-1 font-medium"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: selected
                            ? s.accentColor
                            : "rgba(255,255,255,0.28)",
                        }}
                      />
                      {s.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenStitchVideo(s.id)}
                      title={`Watch ${s.displayName} video`}
                      className="rounded-full p-0.5 text-amber-300 hover:text-white transition"
                    >
                      <PlayCircle className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4. SIGNATURE BOTTOM CTA: Gold-to-Magenta "Generate Embroidery" (Remixes live stitches on blank garment!) */}
          <button
            type="button"
            onClick={() => {
              setAiBanner(null);
              onRemixSeed();
            }}
            disabled={aiLoading}
            className={`btn-generate-zari w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-[#140d1d] hover:brightness-110 disabled:opacity-60 transition ${
              mobileControlTab === "ai" ? "hidden lg:inline-flex" : "inline-flex"
            }`}
          >
            <Wand2 className={`w-4 h-4 ${aiLoading ? "animate-spin" : ""}`} />
            {aiLoading ? "Generating 4 Options..." : "Generate Embroidery"}
          </button>
        </aside>

        {/* RIGHT SHOWCASE: Desktop 2x2 Widescreen Cards; Mobile shows Live Garment IMMEDIATELY at top with 4-Option Switcher! */}
        <section className="order-1 lg:order-2 lg:col-span-8 xl:col-span-9 space-y-3 lg:space-y-0">
          {/* MOBILE-ONLY 4-OPTION VARIATION SWITCHER + ACTIVE STATUS BAR */}
          <div className="lg:hidden space-y-2 no-print">
            <div className="flex items-center gap-1.5">
              <div className="flex-1 grid grid-cols-4 gap-1 rounded-xl border border-amber-300/40 bg-[#1a182d]/90 p-1 backdrop-blur-md">
                {["1·Delicate", "2·Classic", "3·Festive", "4·Modern"].map(
                  (label, idx) => {
                    const active = !mobileShowAllGrid && mobileSelectedIdx === idx;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => {
                          setMobileSelectedIdx(idx);
                          setMobileShowAllGrid(false);
                        }}
                        className={`rounded-lg py-2 min-h-[38px] text-[10px] font-bold transition active:scale-95 ${
                          active
                            ? "bg-amber-300 text-[#151120] shadow"
                            : "text-slate-300 hover:bg-white/10"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  }
                )}
              </div>
              <button
                type="button"
                onClick={() => setMobileShowAllGrid((v) => !v)}
                aria-label="Toggle all 4 options view"
                className={`inline-flex h-[46px] shrink-0 items-center gap-1 rounded-xl border px-2.5 text-[10px] font-bold transition active:scale-95 ${
                  mobileShowAllGrid
                    ? "border-teal-300 bg-teal-400/20 text-teal-100"
                    : "border-white/15 bg-[#1a182d]/90 text-slate-200"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5 text-amber-300" />
                <span>{mobileShowAllGrid ? "1 Card" : "All 4"}</span>
              </button>
            </div>

            {(hasActiveAi || activePattern) && (
              <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-300/35 bg-black/30 px-3 py-1.5 text-[11px] text-teal-200">
                <span className="truncate">
                  ✦ {hasActiveAi ? "Gemini AI Artwork" : activePattern?.name}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (hasActiveAi && onClearAi) {
                      setAiBanner(null);
                      onClearAi();
                    } else {
                      onSelectPattern(null);
                    }
                  }}
                  className="shrink-0 rounded-full border border-amber-300/60 bg-amber-300/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-100"
                >
                  Reset
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
          {options.map((opt, idx) => {
            const hiddenOnMobile =
              !mobileShowAllGrid && idx !== mobileSelectedIdx;
            const hoveredStitch = hoveredByCard[opt.id] ?? null;
            const isSaved = savedOptionIds.has(opt.id);
            const hasAiArt = Boolean(opt.aiConceptImage || opt.aiConceptSvg);
            const garmentLabel = customPhotoDataUrl
              ? "Custom Clothing"
              : `${activeFabric.name.split(" ")[0]} ${
                  GARMENT_SHORT_NAMES[garmentId] ?? activeGarment.name
                }`;

            return (
              <article
                key={opt.id}
                className={`atelier-card flex-col rounded-2xl p-3.5 sm:p-4 transition duration-300 hover:shadow-[0_18px_46px_rgba(212,175,55,0.16)] ${
                  hiddenOnMobile ? "hidden lg:flex" : "flex"
                }`}
              >
                {/* 16:10 Full Blank Garment + Live Draggable Embroidery Preview */}
                <div className="relative">
                  <GarmentPreviewCanvas
                    garmentId={garmentId}
                    placementId={placementId}
                    fabricId={fabricId}
                    option={opt}
                    customPhotoDataUrl={customPhotoDataUrl}
                    photoTransform={photoTransform}
                    onPhotoTransformChange={onPhotoTransformChange}
                    interactivePhoto={Boolean(customPhotoDataUrl)}
                    embroideryTransform={embroideryTransform}
                    onEmbroideryTransformChange={onEmbroideryTransformChange}
                    highlightedStitchId={hoveredStitch}
                    onHoverStitch={(sid) =>
                      setHoveredByCard((prev) => ({ ...prev, [opt.id]: sid }))
                    }
                    onSelectStitch={(sid) => onOpenStitchVideo(sid)}
                    compact
                  />
                  <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-full border border-amber-300/45 bg-[#151326]/75 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200 backdrop-blur-md">
                    {VARIATION_SHORT_LABELS[opt.variationId]} · ~{opt.totalMinutes}m
                  </span>
                  {hasAiArt && (
                    <span className="pointer-events-none absolute top-2.5 right-2.5 rounded-full border border-teal-300/60 bg-[#0d1f24]/80 px-2 py-0.5 text-[10px] font-semibold text-teal-200 backdrop-blur-md">
                      {opt.patternId ? "✦ Pattern Design" : "✦ Gemini AI"}
                    </span>
                  )}
                  {aiLoading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl bg-[#120e22]/80 backdrop-blur-sm">
                      <Sparkles className="w-6 h-6 text-amber-300 animate-spin" />
                      <span className="text-xs font-semibold text-amber-100">
                        Weaving {VARIATION_SHORT_LABELS[opt.variationId]}…
                      </span>
                    </div>
                  )}
                </div>

                {/* MOBILE INLINE SIZE & ROTATE BAR DIRECTLY BELOW THE LIVE GARMENT (Never buried at the bottom!) */}
                <div className="lg:hidden mt-2.5 rounded-xl border border-amber-300/30 bg-black/30 px-3 py-2 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="inline-flex items-center gap-1 font-semibold text-amber-200">
                      <Move className="w-3 h-3" /> Drag, pinch or grab corner ⤢
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          customPhotoDataUrl
                            ? onPhotoTransformChange({
                                ...photoTransform,
                                scale: Math.max(
                                  0.35,
                                  Math.round((photoTransform.scale - 0.1) * 100) / 100
                                ),
                              })
                            : onEmbroideryTransformChange({
                                ...embroideryTransform,
                                scale: Math.max(
                                  0.35,
                                  Math.round((embroideryTransform.scale - 0.1) * 100) / 100
                                ),
                              })
                        }
                        aria-label="Shrink embroidery"
                        className="flex h-6 w-6 items-center justify-center rounded-md border border-white/15 bg-white/10 text-white active:scale-95"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="min-w-[34px] text-center font-bold text-teal-200">
                        {Math.round(
                          (customPhotoDataUrl
                            ? photoTransform.scale
                            : embroideryTransform.scale) * 100
                        )}
                        %
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          customPhotoDataUrl
                            ? onPhotoTransformChange({
                                ...photoTransform,
                                scale: Math.min(
                                  2.2,
                                  Math.round((photoTransform.scale + 0.1) * 100) / 100
                                ),
                              })
                            : onEmbroideryTransformChange({
                                ...embroideryTransform,
                                scale: Math.min(
                                  2.2,
                                  Math.round((embroideryTransform.scale + 0.1) * 100) / 100
                                ),
                              })
                        }
                        aria-label="Enlarge embroidery"
                        className="flex h-6 w-6 items-center justify-center rounded-md border border-white/15 bg-white/10 text-white active:scale-95"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          customPhotoDataUrl
                            ? onPhotoTransformChange({
                                x: 50,
                                y: 48,
                                scale: 0.92,
                                rotation: 0,
                                opacity: 0.96,
                              })
                            : onEmbroideryTransformChange(
                                DEFAULT_GARMENT_TRANSFORM
                              )
                        }
                        title="Reset size & position"
                        className="inline-flex items-center gap-0.5 rounded-md border border-teal-300/40 bg-teal-400/10 px-1.5 py-0.5 text-[10px] font-semibold text-teal-200 active:scale-95"
                      >
                        <RotateCw className="w-2.5 h-2.5" /> Reset
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-300">
                    <label className="space-y-0.5">
                      <span>Size</span>
                      <input
                        type="range"
                        min={0.35}
                        max={2.2}
                        step={0.05}
                        value={
                          customPhotoDataUrl
                            ? photoTransform.scale
                            : embroideryTransform.scale
                        }
                        onChange={(e) => {
                          const nextScale = Number(e.target.value);
                          if (customPhotoDataUrl) {
                            onPhotoTransformChange({
                              ...photoTransform,
                              scale: nextScale,
                            });
                          } else {
                            onEmbroideryTransformChange({
                              ...embroideryTransform,
                              scale: nextScale,
                            });
                          }
                        }}
                        className="w-full accent-teal-300"
                      />
                    </label>
                    <label className="space-y-0.5">
                      <span>
                        Rotate{" "}
                        {customPhotoDataUrl
                          ? photoTransform.rotation
                          : embroideryTransform.rotation}
                        °
                      </span>
                      <input
                        type="range"
                        min={-180}
                        max={180}
                        step={5}
                        value={
                          customPhotoDataUrl
                            ? photoTransform.rotation
                            : embroideryTransform.rotation
                        }
                        onChange={(e) => {
                          const nextRot = Number(e.target.value);
                          if (customPhotoDataUrl) {
                            onPhotoTransformChange({
                              ...photoTransform,
                              rotation: nextRot,
                            });
                          } else {
                            onEmbroideryTransformChange({
                              ...embroideryTransform,
                              rotation: nextRot,
                            });
                          }
                        }}
                        className="w-full accent-amber-300"
                      />
                    </label>
                  </div>
                </div>

                {/* Clean Card Footer Row (Live Garment + Variation Title + Mint-Teal Apply Pill) */}
                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="min-w-0 flex items-center gap-2">
                    <h3 className="truncate text-[13px] sm:text-[14px] font-semibold text-white">
                      {hasAiArt ? (
                        opt.title
                      ) : (
                        <>
                          {garmentLabel}{" "}
                          <span className="text-amber-300/80 mx-0.5">•</span>{" "}
                          <span className="text-slate-200 font-medium">
                            {VARIATION_SHORT_LABELS[opt.variationId]}
                          </span>
                        </>
                      )}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setMobileShowCardStitches((v) => !v)}
                      className="lg:hidden shrink-0 inline-flex items-center gap-0.5 rounded-full border border-white/15 bg-white/[0.05] px-2 py-0.5 text-[10px] font-semibold text-amber-200"
                    >
                      {opt.layers.length}
                      {mobileShowCardStitches ? (
                        <ChevronUp className="w-3 h-3" />
                      ) : (
                        <ChevronDown className="w-3 h-3" />
                      )}
                    </button>
                  </div>

                  <div
                    className={`flex shrink-0 items-center gap-1.5 ${
                      oneHandedMode === "left" ? "flex-row-reverse" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSaveOption(opt)}
                      title={isSaved ? "Saved in Lookbook" : "Save to Lookbook"}
                      className={`flex h-9 w-9 lg:h-7 lg:w-7 items-center justify-center rounded-full border transition active:scale-95 ${
                        isSaved
                          ? "border-amber-300 bg-amber-300/20 text-amber-200"
                          : "border-white/15 bg-white/[0.05] text-slate-300 hover:border-amber-300/60 hover:text-amber-200"
                      }`}
                    >
                      {isSaved ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Bookmark className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectOption(opt)}
                      className="btn-apply-mint rounded-full px-4 py-2 lg:py-1 text-xs font-bold hover:brightness-105 active:scale-95 transition"
                    >
                      Apply
                    </button>
                  </div>
                </div>

                {/* Interactive Stitch Video Chips underneath (Collapsible on mobile to avoid clutter; always visible on desktop!) */}
                <div
                  className={`mt-2.5 flex-wrap items-center gap-1.5 pt-2.5 border-t border-white/10 ${
                    mobileShowCardStitches ? "flex" : "hidden lg:flex"
                  }`}
                >
                  {opt.layers.map((layer) => {
                    const s = getStitchById(layer.stitchId);
                    const isHov = hoveredStitch === layer.stitchId;
                    return (
                      <button
                        key={layer.layerId}
                        type="button"
                        onMouseEnter={() =>
                          setHoveredByCard((prev) => ({
                            ...prev,
                            [opt.id]: layer.stitchId,
                          }))
                        }
                        onMouseLeave={() =>
                          setHoveredByCard((prev) => ({
                            ...prev,
                            [opt.id]: null,
                          }))
                        }
                        onClick={() => onOpenStitchVideo(layer.stitchId)}
                        title={`Watch ${s.displayName} video & needle guide`}
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium transition ${
                          isHov
                            ? "border-amber-300 bg-amber-300/20 text-white"
                            : "border-white/12 bg-white/[0.04] text-slate-200 hover:border-amber-300/65"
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
              </article>
            );
          })}
          </div>
        </section>
      </div>
    </div>
  );
};
