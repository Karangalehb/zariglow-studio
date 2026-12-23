"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  Camera,
  Download,
  Flower2,
  Palette,
  Scissors,
  Sparkles,
  Video,
} from "lucide-react";
import { getGarmentById } from "@/data/garments";
import {
  getPatternDesignById,
  PATTERN_DESIGNS,
  registerCustomPatterns,
} from "@/data/patternDesigns";
import { getStitchById } from "@/data/stitches";
import {
  generateFourEmbroideryOptions,
  generateFourPatternOptions,
  rethreadOptionPalette,
} from "@/lib/embroideryEngine";
import {
  convertImageFileToEmbroideryPattern,
  CustomUploadedPatternRecord,
  hydrateCustomPatternTemplate,
  loadUploadedPatternRecords,
  saveUploadedPatternRecords,
} from "@/lib/patternUploader";
import {
  DEFAULT_GARMENT_TRANSFORM,
  GarmentEmbroideryTransform,
} from "@/components/GarmentPreviewCanvas";
import {
  createBackupPayload,
  loadCustomVideos,
  loadLookbook,
  loadSavedGeminiKey,
  saveCustomVideos,
  saveGeminiKey,
  saveLookbook,
} from "@/lib/storage";
import {
  ActiveTab,
  CuratedDesign,
  EmbroideryOption,
  PatternDesignTemplate,
  PhotoPlacementTransform,
  SavedLookbookItem,
  VariationStyleId,
} from "@/types/embroidery";
import { StudioWorkspace } from "@/components/StudioWorkspace";
import { PatternDesignsView } from "@/components/PatternDesignsView";
import { ArCameraView } from "@/components/ArCameraView";
import { CuratedGalleryView } from "@/components/CuratedGalleryView";
import { StitchLibraryView } from "@/components/StitchLibraryView";
import { LookbookView } from "@/components/LookbookView";
import { ArtworkInspectorModal } from "@/components/ArtworkInspectorModal";
import { StitchVideoModal } from "@/components/StitchVideoModal";

const DEFAULT_PHOTO_TRANSFORM: PhotoPlacementTransform = {
  x: 50,
  y: 48,
  scale: 0.92,
  rotation: 0,
  opacity: 0.96,
};

function NeedleBrandEmblem() {
  return (
    <svg
      viewBox="0 0 36 36"
      className="h-9 w-9 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="needleGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="55%" stopColor="#E5B94C" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
        <linearGradient id="threadGlow" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="55%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#5EEAD4" />
        </linearGradient>
      </defs>
      {/* Flowing embroidered thread S-curve */}
      <path
        d="M 5 27 C 8 15, 22 25, 29 9"
        fill="none"
        stroke="url(#threadGlow)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M 10 12 C 14 6, 26 9, 27 17 C 28 24, 18 29, 13 26"
        fill="none"
        stroke="#F472B6"
        strokeOpacity="0.65"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Diagonal golden needle */}
      <line
        x1="7"
        y1="30"
        x2="28"
        y2="7"
        stroke="url(#needleGold)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse
        cx="25.5"
        cy="9.8"
        rx="2.3"
        ry="1"
        transform="rotate(-48 25.5 9.8)"
        fill="#1E1832"
        stroke="#FDE68A"
        strokeWidth="0.8"
      />
      <circle cx="8" cy="10" r="1.4" fill="#FDE68A" />
    </svg>
  );
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("studio");
  const [studioMode, setStudioMode] = useState<"compose" | "ai">("compose");

  // Studio Design State
  const [garmentId, setGarmentId] = useState("kurta");
  const [placementId, setPlacementId] = useState("kurta-neckline");
  const [fabricId, setFabricId] = useState("royal-plum");
  const [paletteId, setPaletteId] = useState("royal-peacock-zari");
  const [selectedStitchIds, setSelectedStitchIds] = useState<string[]>([
    "shisha",
    "satin",
    "chain",
    "french-knot",
    "lazy-daisy",
  ]);
  const [seed, setSeed] = useState(104);
  const [baseTitle, setBaseTitle] = useState("Royal Zari Atelier");
  const [selectedPatternId, setSelectedPatternId] = useState<string | null>(
    null
  );
  const [aiDescriptions, setAiDescriptions] = useState<
    | Partial<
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
      >
    | undefined
  >(undefined);

  // Uploaded Clothing Photo State
  const [customPhotoDataUrl, setCustomPhotoDataUrl] = useState<string | null>(
    null
  );
  const [photoTransform, setPhotoTransform] = useState<PhotoPlacementTransform>(
    DEFAULT_PHOTO_TRANSFORM
  );
  const [embroideryTransform, setEmbroideryTransform] =
    useState<GarmentEmbroideryTransform>(DEFAULT_GARMENT_TRANSFORM);
  const [customPatternRecords, setCustomPatternRecords] = useState<
    CustomUploadedPatternRecord[]
  >([]);

  const customPatterns = useMemo(() => {
    const hydrated = customPatternRecords.map(hydrateCustomPatternTemplate);
    registerCustomPatterns(hydrated);
    return hydrated;
  }, [customPatternRecords]);

  // Per-option palette overrides when user switches palette inside Inspector
  const [optionPaletteOverrides, setOptionPaletteOverrides] = useState<
    Record<string, string>
  >({});

  // Persistent LocalStorage State
  const [lookbook, setLookbook] = useState<SavedLookbookItem[]>([]);
  const [customVideos, setCustomVideos] = useState<Record<string, string>>({});
  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [hydrated, setHydrated] = useState(false);

  // Active Modals
  const [activeVideoStitchId, setActiveVideoStitchId] = useState<string | null>(
    null
  );
  const [inspectorContext, setInspectorContext] = useState<{
    option: EmbroideryOption;
    garmentId: string;
    placementId: string;
    fabricId: string;
    customPhotoDataUrl?: string | null;
    savedItemId?: string;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  useEffect(() => {
    setLookbook(loadLookbook());
    setCustomVideos(loadCustomVideos());
    setGeminiApiKey(loadSavedGeminiKey());
    setCustomPatternRecords(loadUploadedPatternRecords());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveUploadedPatternRecords(customPatternRecords);
  }, [customPatternRecords, hydrated]);

  useEffect(() => {
    if (hydrated) saveLookbook(lookbook);
  }, [lookbook, hydrated]);

  useEffect(() => {
    if (hydrated) saveCustomVideos(customVideos);
  }, [customVideos, hydrated]);

  const activeGarment = getGarmentById(garmentId);
  const activePlacement =
    activeGarment.placements.find((p) => p.id === placementId) ??
    activeGarment.placements[0];

  const studioOptions = useMemo(() => {
    const activePattern =
      !aiDescriptions && selectedPatternId
        ? getPatternDesignById(selectedPatternId)
        : undefined;

    const raw = activePattern
      ? generateFourPatternOptions({
          pattern: activePattern,
          paletteId,
          geometry: activePlacement.geometry,
        })
      : generateFourEmbroideryOptions({
          stitchIds: selectedStitchIds,
          paletteId,
          geometry: activePlacement.geometry,
          seed,
          baseTitle,
          aiDescriptions,
        });

    return raw.map((opt) => {
      const overridePalette = optionPaletteOverrides[opt.id];
      return overridePalette
        ? rethreadOptionPalette(opt, overridePalette)
        : opt;
    });
  }, [
    selectedStitchIds,
    selectedPatternId,
    customPatterns,
    paletteId,
    activePlacement.geometry,
    seed,
    baseTitle,
    aiDescriptions,
    optionPaletteOverrides,
  ]);

  const savedOptionIds = useMemo(
    () => new Set(lookbook.map((item) => item.option.id)),
    [lookbook]
  );

  const handleGarmentChange = (nextGarmentId: string) => {
    const g = getGarmentById(nextGarmentId);
    setGarmentId(g.id);
    setPlacementId(g.placements[0].id);
    setFabricId(g.defaultFabricId);
    setEmbroideryTransform(DEFAULT_GARMENT_TRANSFORM);
    if (!selectedPatternId) {
      setBaseTitle("Royal Zari Atelier");
    }
    setAiDescriptions(undefined);
  };

  const handleUploadCustomPattern = async (file: File) => {
    try {
      const record = await convertImageFileToEmbroideryPattern(file);
      const hydrated = hydrateCustomPatternTemplate(record);
      registerCustomPatterns([hydrated, ...customPatterns]);
      setCustomPatternRecords((prev) => [record, ...prev]);
      setCustomPhotoDataUrl(null);
      setAiDescriptions(undefined);
      setOptionPaletteOverrides({});
      setSelectedPatternId(record.id);
      setSelectedStitchIds(hydrated.stitchIds);
      setBaseTitle(hydrated.name);
      setEmbroideryTransform(DEFAULT_GARMENT_TRANSFORM);
      setActiveTab("studio");
      showToast(
        `Converted "${record.name}" into 5 interactive stitch layers — hover stitches, drag on garment & switch palettes live!`
      );
    } catch {
      showToast("Could not convert image. Please upload a PNG, JPG, or WEBP file.");
    }
  };

  const handleToggleStitch = (stitchId: string) => {
    setBaseTitle("Royal Zari Atelier");
    setAiDescriptions(undefined);
    setSelectedPatternId(null);
    setSelectedStitchIds((prev) => {
      if (prev.includes(stitchId)) {
        if (prev.length <= 2) {
          showToast("Keep at least 2 stitches to weave colorful art!");
          return prev;
        }
        return prev.filter((id) => id !== stitchId);
      }
      if (prev.length >= 7) {
        showToast("Up to 7 stitches can be combined per artwork.");
        return prev;
      }
      return [...prev, stitchId];
    });
  };

  const handleAddStitchFromLibrary = (stitchId: string) => {
    setSelectedStitchIds((prev) => {
      if (prev.includes(stitchId)) return prev;
      return [...prev.slice(0, 6), stitchId];
    });
    setActiveTab("studio");
    showToast(`Added ${getStitchById(stitchId).name} to your Atelier!`);
  };

  const handleSaveToLookbook = (
    optionToSave: EmbroideryOption,
    contextOverride?: {
      garmentId: string;
      placementId: string;
      fabricId: string;
      customPhotoDataUrl?: string | null;
    }
  ) => {
    const gId = contextOverride?.garmentId ?? garmentId;
    const pId = contextOverride?.placementId ?? placementId;
    const fId = contextOverride?.fabricId ?? fabricId;
    const photo =
      contextOverride !== undefined
        ? contextOverride.customPhotoDataUrl ?? undefined
        : customPhotoDataUrl ?? undefined;

    const existing = lookbook.find(
      (item) => item.option.id === optionToSave.id
    );
    if (existing) {
      setLookbook((prev) =>
        prev.map((item) =>
          item.id === existing.id
            ? {
                ...item,
                option: optionToSave,
                garmentId: gId,
                placementId: pId,
                fabricId: fId,
              }
            : item
        )
      );
      showToast("Updated saved design in My Lookbook!");
      return existing.id;
    }

    const newItem: SavedLookbookItem = {
      id: `lb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      savedAt: new Date().toISOString(),
      name: optionToSave.title,
      garmentId: gId,
      placementId: pId,
      fabricId: fId,
      customPhotoDataUrl: photo,
      photoTransform: photo ? photoTransform : undefined,
      option: optionToSave,
      completedLayerIds: [],
    };

    setLookbook((prev) => [newItem, ...prev]);
    showToast("Saved to Lookbook with Sew-Along Progress Tracker!");
    return newItem.id;
  };

  const handleToggleLayerComplete = (itemId: string, layerId: string) => {
    setLookbook((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const exists = item.completedLayerIds.includes(layerId);
        return {
          ...item,
          completedLayerIds: exists
            ? item.completedLayerIds.filter((id) => id !== layerId)
            : [...item.completedLayerIds, layerId],
        };
      })
    );
  };

  const handleDeleteLookbookItem = (itemId: string) => {
    setLookbook((prev) => prev.filter((item) => item.id !== itemId));
    if (inspectorContext?.savedItemId === itemId) {
      setInspectorContext(null);
    }
    showToast("Removed design from Lookbook.");
  };

  const handleSelectSidebarPattern = (patternId: string | null) => {
    setAiDescriptions(undefined);
    setOptionPaletteOverrides({});
    setSelectedPatternId(patternId);
    if (!patternId) {
      setBaseTitle("Royal Zari Atelier");
      showToast("Switched back to freeform custom stitch composition!");
      return;
    }
    const pattern = getPatternDesignById(patternId);
    if (pattern) {
      setSelectedStitchIds(pattern.stitchIds);
      setBaseTitle(pattern.name);
      showToast(`Applied "${pattern.name}" onto your blank garment!`);
    }
  };

  const handleTryPatternOnGarment = (
    pattern: PatternDesignTemplate,
    targetGarmentId: "dress" | "kurta"
  ) => {
    const g = getGarmentById(targetGarmentId);
    setCustomPhotoDataUrl(null);
    setAiDescriptions(undefined);
    setOptionPaletteOverrides({});
    setGarmentId(g.id);
    // On Dress, Full Statement Front showcases the pattern boldly across bodice & skirt;
    // on Kurta, Center Medallion or Neckline displays cleanly.
    const idealPlacement =
      targetGarmentId === "dress"
        ? g.placements.find((p) => p.id === "dress-full-front") ?? g.placements[0]
        : g.placements.find((p) => p.id === "kurta-chest") ?? g.placements[0];
    setPlacementId(idealPlacement.id);
    setFabricId(pattern.recommendedFabricId);
    setPaletteId(pattern.recommendedPaletteId);
    setSelectedStitchIds(pattern.stitchIds);
    setSelectedPatternId(pattern.id);
    setBaseTitle(pattern.name);
    setEmbroideryTransform(DEFAULT_GARMENT_TRANSFORM);
    setActiveTab("studio");
    showToast(
      `Stitched "${pattern.name}" onto your Blank ${
        targetGarmentId === "dress" ? "Dress" : "Kurta"
      } in 4 styles!`
    );
  };

  const handleRemixCurated = (design: CuratedDesign) => {
    setCustomPhotoDataUrl(null);
    setGarmentId(design.garmentId);
    setPlacementId(design.placementId);
    setFabricId(design.fabricId);
    setPaletteId(design.paletteId);
    setSelectedStitchIds(design.stitchIds);
    setSeed(design.seed);
    setBaseTitle(design.title);
    setSelectedPatternId(null);
    setAiDescriptions(undefined);
    setStudioMode("compose");
    setActiveTab("studio");
    showToast(`Loaded "${design.title}" into your Atelier!`);
  };

  const handleApplyAiResult = (payload: {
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
  }) => {
    const g = getGarmentById(payload.garmentId);
    if (!customPhotoDataUrl) {
      setGarmentId(g.id);
      setPlacementId(g.placements[0].id);
    }
    setPaletteId(payload.paletteId);
    setSelectedStitchIds(payload.stitchIds);
    setSelectedPatternId(null);
    setBaseTitle(payload.title);
    setAiDescriptions(payload.variations);
    setOptionPaletteOverrides({});
    setSeed((s) => s + 17);
    showToast(
      payload.imagesGenerated && payload.imagesGenerated > 0
        ? `Gemini created ${payload.imagesGenerated} bespoke "${payload.title}" embroidery artworks + stitch guides!`
        : `Generated 4 bespoke "${payload.title}" embroidery options!`
    );
  };

  const handleNewProject = () => {
    setActiveTab("studio");
    setCustomPhotoDataUrl(null);
    setSeed((s) => s + 37);
    setOptionPaletteOverrides({});
    setBaseTitle("Royal Zari Atelier");
    setSelectedPatternId(null);
    setAiDescriptions(undefined);
    showToast("Started a fresh 4-option embroidery project!");
  };

  const handleExportBackup = () => {
    const payload = createBackupPayload(lookbook, customVideos);
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `zariglow-studio-backup-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Downloaded Lookbook & Custom Video JSON backup!");
  };

  const handleImportBackup = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed.lookbook)) {
        setLookbook(parsed.lookbook);
      }
      if (parsed.customVideos && typeof parsed.customVideos === "object") {
        setCustomVideos(parsed.customVideos);
      }
      showToast("Restored Lookbook & custom stitch videos from backup!");
    } catch {
      showToast("Could not read backup JSON file.");
    }
  };

  const inspectedSavedItem = inspectorContext?.savedItemId
    ? lookbook.find((i) => i.id === inspectorContext.savedItemId)
    : inspectorContext
    ? lookbook.find((i) => i.option.id === inspectorContext.option.id)
    : undefined;

  return (
    <div className="min-h-screen flex flex-col px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1380px] flex-1 flex flex-col gap-5">
        {/* FLOATING STITCHED HEADER NAVBAR */}
        <header className="atelier-navbar rounded-2xl px-5 py-3 no-print">
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            {/* Brand */}
            <button
              type="button"
              onClick={() => setActiveTab("studio")}
              className="flex items-center gap-3 text-left group"
            >
              <NeedleBrandEmblem />
              <div>
                <h1 className="text-[17px] font-bold tracking-tight text-white leading-tight">
                  ZariGlow Studio
                </h1>
                <p className="text-[11px] font-medium text-slate-300/80">
                  Embroidery Art &amp; Stitch Atelier
                </p>
              </div>
            </button>

            {/* Minimal Centered Navigation Links (including dedicated Pattern Designs Only tab!) */}
            <nav className="flex flex-wrap items-center gap-4 sm:gap-6">
              {[
                { id: "studio" as const, label: "Atelier", icon: Scissors },
                {
                  id: "patterns" as const,
                  label: `Pattern Designs (${(
                    PATTERN_DESIGNS.length + customPatterns.length
                  ).toLocaleString()})`,
                  icon: Flower2,
                },
                {
                  id: "ar" as const,
                  label: "AR Camera",
                  icon: Camera,
                },
                { id: "gallery" as const, label: "Clothing Looks", icon: Palette },
                {
                  id: "library" as const,
                  label: "Stitch Videos",
                  icon: Video,
                },
                {
                  id: "lookbook" as const,
                  label: `Lookbook${lookbook.length > 0 ? ` (${lookbook.length})` : ""}`,
                  icon: Download,
                },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 text-[13px] transition ${
                      active
                        ? "font-bold text-white"
                        : "font-medium text-slate-300/80 hover:text-amber-200"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${
                        active ? "text-amber-300" : "text-slate-400"
                      }`}
                    />
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Controls + Signature Magenta-to-Teal CTA */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setActiveTab("lookbook")}
                title="My Saved Lookbook & Sew-Along Tracker"
                className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-slate-200 hover:border-amber-300/60 hover:text-amber-200 transition"
              >
                <Bookmark className="w-4 h-4" />
                {lookbook.length > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 text-[9px] font-extrabold text-[#140e04]">
                    {lookbook.length}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={handleNewProject}
                className="btn-new-project inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white hover:brightness-110 transition"
              >
                <Sparkles className="w-3.5 h-3.5" />
                New Stitch Project
              </button>
            </div>
          </div>
        </header>

        {/* MAIN WORKSPACE VIEWS */}
        <main className="flex-1">
          {activeTab === "studio" && (
            <StudioWorkspace
              mode={studioMode}
              onModeChange={setStudioMode}
              garmentId={garmentId}
              onGarmentChange={handleGarmentChange}
              placementId={placementId}
              onPlacementChange={(nextPlacementId) => {
                setPlacementId(nextPlacementId);
                setEmbroideryTransform(DEFAULT_GARMENT_TRANSFORM);
              }}
              fabricId={fabricId}
              onFabricChange={setFabricId}
              paletteId={paletteId}
              onPaletteChange={(nextPaletteId) => {
                setPaletteId(nextPaletteId);
                setOptionPaletteOverrides({});
              }}
              selectedStitchIds={selectedStitchIds}
              onToggleStitch={handleToggleStitch}
              customPhotoDataUrl={customPhotoDataUrl}
              onUploadPhoto={setCustomPhotoDataUrl}
              photoTransform={photoTransform}
              onPhotoTransformChange={setPhotoTransform}
              embroideryTransform={embroideryTransform}
              onEmbroideryTransformChange={setEmbroideryTransform}
              customPatterns={customPatterns}
              onUploadPatternFile={handleUploadCustomPattern}
              options={studioOptions}
              savedOptionIds={savedOptionIds}
              onRemixSeed={() => {
                setBaseTitle("Royal Zari Atelier");
                setSelectedPatternId(null);
                setAiDescriptions(undefined);
                setSeed((s) => s + 23);
                setOptionPaletteOverrides({});
                showToast("Generated 4 fresh embroidery variations on your blank garment!");
              }}
              onInspectOption={(opt) =>
                setInspectorContext({
                  option: opt,
                  garmentId,
                  placementId,
                  fabricId,
                  customPhotoDataUrl,
                })
              }
              onSaveOption={(opt) => handleSaveToLookbook(opt)}
              onOpenStitchVideo={(sid) => setActiveVideoStitchId(sid)}
              geminiApiKey={geminiApiKey}
              onSaveGeminiKey={(key) => {
                setGeminiApiKey(key);
                saveGeminiKey(key);
                showToast(
                  key.trim()
                    ? "Saved Gemini API key locally."
                    : "Cleared Gemini API key; using smart local engine."
                );
              }}
              hasActiveAi={Boolean(aiDescriptions)}
              onClearAi={() => {
                setBaseTitle("Royal Zari Atelier");
                setAiDescriptions(undefined);
                showToast("Switched back to live manual stitches on your blank garment!");
              }}
              selectedPatternId={selectedPatternId}
              onSelectPattern={handleSelectSidebarPattern}
              onOpenPatternsTab={() => setActiveTab("patterns")}
              onApplyAiResult={handleApplyAiResult}
            />
          )}

          {activeTab === "patterns" && (
            <PatternDesignsView
              activePatternId={selectedPatternId}
              customPatterns={customPatterns}
              onUploadPatternFile={handleUploadCustomPattern}
              onTryPatternOnGarment={handleTryPatternOnGarment}
              onInspectPattern={(pattern, opt) =>
                setInspectorContext({
                  option: opt,
                  garmentId: "dress",
                  placementId: "dress-full-front",
                  fabricId: pattern.recommendedFabricId,
                  customPhotoDataUrl: null,
                })
              }
              onOpenStitchVideo={(sid) => setActiveVideoStitchId(sid)}
            />
          )}

          {activeTab === "ar" && (
            <ArCameraView
              activeOption={studioOptions[1] ?? studioOptions[0]}
              selectedPatternId={selectedPatternId}
              paletteId={paletteId}
              customPatterns={customPatterns}
              onSelectPattern={(pid) => {
                handleSelectSidebarPattern(pid);
              }}
              onPaletteChange={(nextPaletteId) => {
                setPaletteId(nextPaletteId);
                setOptionPaletteOverrides({});
              }}
              onOpenStitchVideo={(sid) => setActiveVideoStitchId(sid)}
            />
          )}

          {activeTab === "gallery" && (
            <CuratedGalleryView
              onRemixInStudio={handleRemixCurated}
              onInspectCuratedOption={(design, opt) =>
                setInspectorContext({
                  option: opt,
                  garmentId: design.garmentId,
                  placementId: design.placementId,
                  fabricId: design.fabricId,
                  customPhotoDataUrl: null,
                })
              }
              onOpenStitchVideo={(sid) => setActiveVideoStitchId(sid)}
            />
          )}

          {activeTab === "library" && (
            <StitchLibraryView
              selectedStitchIds={selectedStitchIds}
              customVideos={customVideos}
              onOpenStitchVideo={(sid) => setActiveVideoStitchId(sid)}
              onAddStitchToStudio={handleAddStitchFromLibrary}
            />
          )}

          {activeTab === "lookbook" && (
            <LookbookView
              items={lookbook}
              onToggleLayerComplete={handleToggleLayerComplete}
              onInspectSavedItem={(item) =>
                setInspectorContext({
                  option: item.option,
                  garmentId: item.garmentId,
                  placementId: item.placementId,
                  fabricId: item.fabricId,
                  customPhotoDataUrl: item.customPhotoDataUrl ?? null,
                  savedItemId: item.id,
                })
              }
              onDeleteItem={handleDeleteLookbookItem}
              onOpenStitchVideo={(sid) => setActiveVideoStitchId(sid)}
              onExportBackup={handleExportBackup}
              onImportBackup={handleImportBackup}
              onGoToStudio={() => setActiveTab("studio")}
            />
          )}
        </main>

        {/* SUBTLE FOOTER */}
        <footer className="pt-2 pb-4 text-center text-[11px] text-slate-400/80 no-print">
          ZariGlow Studio · Bespoke Zari &amp; Thread Embroidery Atelier · 18 Verified Stitch Videos &amp; Live Needle Guides
        </footer>
      </div>

      {/* Artwork Inspector Modal */}
      {inspectorContext && (
        <ArtworkInspectorModal
          option={inspectorContext.option}
          garmentId={inspectorContext.garmentId}
          placementId={inspectorContext.placementId}
          fabricId={inspectorContext.fabricId}
          customPhotoDataUrl={inspectorContext.customPhotoDataUrl}
          photoTransform={photoTransform}
          onPhotoTransformChange={setPhotoTransform}
          embroideryTransform={embroideryTransform}
          onEmbroideryTransformChange={setEmbroideryTransform}
          completedLayerIds={inspectedSavedItem?.completedLayerIds ?? []}
          onToggleLayerComplete={(layerId) => {
            if (inspectedSavedItem) {
              handleToggleLayerComplete(inspectedSavedItem.id, layerId);
            } else {
              const newId = handleSaveToLookbook(inspectorContext.option, {
                garmentId: inspectorContext.garmentId,
                placementId: inspectorContext.placementId,
                fabricId: inspectorContext.fabricId,
                customPhotoDataUrl: inspectorContext.customPhotoDataUrl,
              });
              if (newId) {
                setInspectorContext((prev) =>
                  prev ? { ...prev, savedItemId: newId } : null
                );
                setTimeout(() => handleToggleLayerComplete(newId, layerId), 0);
              }
            }
          }}
          isSaved={Boolean(inspectedSavedItem)}
          onSaveToLookbook={(optToSave) => {
            const id = handleSaveToLookbook(optToSave, {
              garmentId: inspectorContext.garmentId,
              placementId: inspectorContext.placementId,
              fabricId: inspectorContext.fabricId,
              customPhotoDataUrl: inspectorContext.customPhotoDataUrl,
            });
            if (id) {
              setInspectorContext((prev) =>
                prev ? { ...prev, option: optToSave, savedItemId: id } : null
              );
            }
          }}
          onOpenStitchVideo={(sid) => setActiveVideoStitchId(sid)}
          onChangePalette={(optId, nextPaletteId) => {
            setOptionPaletteOverrides((prev) => ({
              ...prev,
              [optId]: nextPaletteId,
            }));
            if (inspectedSavedItem) {
              setLookbook((prev) =>
                prev.map((item) =>
                  item.id === inspectedSavedItem.id
                    ? {
                        ...item,
                        option: rethreadOptionPalette(
                          item.option,
                          nextPaletteId
                        ),
                      }
                    : item
                )
              );
            }
          }}
          onClose={() => setInspectorContext(null)}
        />
      )}

      {/* Stitch Tutorial Video & Moving-Needle Guide Modal */}
      {activeVideoStitchId && (
        <StitchVideoModal
          stitch={getStitchById(activeVideoStitchId)}
          customVideoUrl={customVideos[activeVideoStitchId] ?? ""}
          onSaveCustomVideo={(sid, url) => {
            setCustomVideos((prev) => {
              const next = { ...prev };
              if (!url) {
                delete next[sid];
              } else {
                next[sid] = url;
              }
              return next;
            });
            showToast(
              url
                ? "Saved custom stitch tutorial video!"
                : "Reverted to default verified tutorial video."
            );
          }}
          onAddStitchToStudio={handleAddStitchFromLibrary}
          onClose={() => setActiveVideoStitchId(null)}
        />
      )}

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-amber-300/70 bg-[#1c1a30]/95 px-4 py-2.5 text-xs font-bold text-amber-100 shadow-2xl backdrop-blur-md no-print">
          ✦ {toastMessage}
        </div>
      )}
    </div>
  );
}
