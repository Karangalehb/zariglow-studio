"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  Bookmark,
  Camera,
  Download,
  Flower2,
  Hand,
  Palette,
  Plus,
  Scissors,
  Sparkles,
  Video,
  X,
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
  OneHandedMode,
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

const ONE_HANDED_STORAGE_KEY = "zariglow_one_handed_v1";

const TAB_TITLES: Record<ActiveTab, string> = {
  studio: "Atelier",
  patterns: "Pattern Designs",
  ar: "AR Camera",
  gallery: "Clothing Looks",
  library: "Stitch Videos",
  lookbook: "My Lookbook",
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
  const [tabHistory, setTabHistory] = useState<ActiveTab[]>([]);
  const [oneHandedMode, setOneHandedMode] = useState<OneHandedMode>("off");
  const [showScrollTop, setShowScrollTop] = useState(false);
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
    try {
      const savedHand = localStorage.getItem(ONE_HANDED_STORAGE_KEY);
      if (savedHand === "right" || savedHand === "left" || savedHand === "off") {
        setOneHandedMode(savedHand);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ONE_HANDED_STORAGE_KEY, oneHandedMode);
    } catch {
      // ignore storage errors
    }
  }, [oneHandedMode, hydrated]);

  // Keep refs to current modal & history state so hardware/browser Back (popstate) works smoothly
  const navStateRef = useRef({
    activeTab,
    tabHistory,
    hasVideo: false,
    hasInspector: false,
  });
  navStateRef.current = {
    activeTab,
    tabHistory,
    hasVideo: Boolean(activeVideoStitchId),
    hasInspector: Boolean(inspectorContext),
  };

  const pushBrowserHistoryState = useCallback(() => {
    if (typeof window !== "undefined") {
      try {
        window.history.pushState({ zariglowNav: true }, "");
      } catch {
        // ignore history API errors
      }
    }
  }, []);

  const navigateToTab = useCallback(
    (nextTab: ActiveTab) => {
      if (nextTab === activeTab) return;
      setTabHistory((prev) => [...prev.slice(-19), activeTab]);
      setActiveTab(nextTab);
      pushBrowserHistoryState();
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [activeTab, pushBrowserHistoryState]
  );

  const openInspector = useCallback(
    (ctx: NonNullable<typeof inspectorContext>) => {
      pushBrowserHistoryState();
      setInspectorContext(ctx);
    },
    [pushBrowserHistoryState]
  );

  const openStitchVideo = useCallback(
    (sid: string) => {
      pushBrowserHistoryState();
      setActiveVideoStitchId(sid);
    },
    [pushBrowserHistoryState]
  );

  const canGoBack = Boolean(
    activeVideoStitchId ||
      inspectorContext ||
      tabHistory.length > 0 ||
      activeTab !== "studio"
  );

  const handleGoBack = useCallback(() => {
    if (navStateRef.current.hasVideo) {
      setActiveVideoStitchId(null);
      return;
    }
    if (navStateRef.current.hasInspector) {
      setInspectorContext(null);
      return;
    }
    if (navStateRef.current.tabHistory.length > 0) {
      const nextHistory = [...navStateRef.current.tabHistory];
      const prevTab = nextHistory.pop()!;
      setTabHistory(nextHistory);
      setActiveTab(prevTab);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    if (navStateRef.current.activeTab !== "studio") {
      setActiveTab("studio");
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      handleGoBack();
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [handleGoBack]);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 220);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cycleOneHandedMode = () => {
    setOneHandedMode((curr) => {
      const next: OneHandedMode =
        curr === "off" ? "right" : curr === "right" ? "left" : "off";
      showToast(
        next === "right"
          ? "One-Handed Mode ON (Right Thumb) — controls lowered for easy reach!"
          : next === "left"
          ? "One-Handed Mode ON (Left Thumb) — controls shifted to left edge!"
          : "One-Handed Mode OFF — standard layout restored."
      );
      return next;
    });
  };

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
      navigateToTab("studio");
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
    navigateToTab("studio");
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
    navigateToTab("studio");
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
    navigateToTab("studio");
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
    navigateToTab("studio");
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

  const mobileTabs: Array<{
    id: ActiveTab;
    shortLabel: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }> = [
    { id: "studio", shortLabel: "Atelier", icon: Scissors },
    { id: "patterns", shortLabel: "Patterns", icon: Flower2 },
    { id: "ar", shortLabel: "AR Cam", icon: Camera },
    { id: "gallery", shortLabel: "Looks", icon: Palette },
    { id: "library", shortLabel: "Videos", icon: Video },
    {
      id: "lookbook",
      shortLabel: "Saved",
      icon: Bookmark,
      badge: lookbook.length > 0 ? lookbook.length : undefined,
    },
  ];

  const isOneHanded = oneHandedMode !== "off";

  return (
    <div
      className={`min-h-screen flex flex-col px-3 pt-2.5 sm:px-5 lg:px-8 lg:py-4 transition-[padding] duration-300 ${
        isOneHanded ? "pb-40 lg:pb-4" : "pb-24 lg:pb-4"
      }`}
    >
      <div
        className={`mx-auto w-full max-w-[1380px] flex-1 flex flex-col gap-3.5 lg:gap-5 transition-[padding] duration-300 ${
          isOneHanded ? "pt-14 lg:pt-0" : ""
        }`}
      >
        {/* MOBILE SLIM STICKY APP BAR (Thumb-Friendly Back + Screen Title + One-Handed Mode + New) */}
        <header className="lg:hidden sticky top-2 z-30 atelier-navbar rounded-2xl px-3 py-2 no-print">
          <div className="relative z-10 flex items-center justify-between gap-2">
            {/* Left: Real Back Button or Brand */}
            <div className="flex items-center gap-2 min-w-0">
              {canGoBack ? (
                <button
                  type="button"
                  onClick={handleGoBack}
                  aria-label="Go back"
                  className="inline-flex h-10 items-center gap-1 rounded-xl border border-amber-300/65 bg-amber-300/15 px-2.5 text-xs font-bold text-amber-100 active:scale-95 transition"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                  <span>Back</span>
                </button>
              ) : (
                <div className="flex items-center shrink-0">
                  <NeedleBrandEmblem />
                </div>
              )}

              <div className="min-w-0">
                <h1 className="truncate text-[14px] font-bold tracking-tight text-white leading-tight">
                  {TAB_TITLES[activeTab]}
                </h1>
                <p className="truncate text-[10px] font-medium text-amber-200/80 leading-tight">
                  ZariGlow Studio
                </p>
              </div>
            </div>

            {/* Right: One-Handed Mode Toggle + New Project */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={cycleOneHandedMode}
                aria-label="Toggle One-Handed Mode"
                title="Cycle One-Handed Mode (Off / Right Thumb / Left Thumb)"
                className={`inline-flex h-10 items-center gap-1 rounded-xl border px-2.5 text-[11px] font-bold transition active:scale-95 ${
                  isOneHanded
                    ? "border-teal-300 bg-gradient-to-r from-teal-400/25 to-amber-300/25 text-teal-100 shadow-[0_0_14px_rgba(94,234,212,0.28)]"
                    : "border-white/15 bg-white/[0.06] text-slate-200 hover:border-amber-300/55"
                }`}
              >
                <Hand className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {oneHandedMode === "off"
                    ? "1-Hand"
                    : oneHandedMode === "right"
                    ? "1H · R"
                    : "1H · L"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleNewProject}
                aria-label="New Stitch Project"
                title="Start a fresh 4-option embroidery project"
                className="btn-new-project inline-flex h-10 w-10 items-center justify-center rounded-xl text-white active:scale-95 transition"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* DESKTOP FLOATING STITCHED HEADER NAVBAR (Option C preserved 100% intact!) */}
        <header className="hidden lg:block atelier-navbar rounded-2xl px-5 py-3 no-print">
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            {/* Brand + Optional Desktop Back Button */}
            <div className="flex items-center gap-3">
              {canGoBack && (
                <button
                  type="button"
                  onClick={handleGoBack}
                  title="Go back to previous view"
                  aria-label="Go back"
                  className="inline-flex h-9 items-center gap-1 rounded-xl border border-amber-300/55 bg-amber-300/10 px-2.5 text-xs font-bold text-amber-100 hover:bg-amber-300/20 transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>
              )}
              <button
                type="button"
                onClick={() => navigateToTab("studio")}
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
            </div>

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
                    onClick={() => navigateToTab(tab.id)}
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
                onClick={() => navigateToTab("lookbook")}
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
                openInspector({
                  option: opt,
                  garmentId,
                  placementId,
                  fabricId,
                  customPhotoDataUrl,
                })
              }
              onSaveOption={(opt) => handleSaveToLookbook(opt)}
              onOpenStitchVideo={openStitchVideo}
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
              onOpenPatternsTab={() => navigateToTab("patterns")}
              onApplyAiResult={handleApplyAiResult}
              oneHandedMode={oneHandedMode}
            />
          )}

          {activeTab === "patterns" && (
            <PatternDesignsView
              activePatternId={selectedPatternId}
              customPatterns={customPatterns}
              onUploadPatternFile={handleUploadCustomPattern}
              onTryPatternOnGarment={handleTryPatternOnGarment}
              onInspectPattern={(pattern, opt) =>
                openInspector({
                  option: opt,
                  garmentId: "dress",
                  placementId: "dress-full-front",
                  fabricId: pattern.recommendedFabricId,
                  customPhotoDataUrl: null,
                })
              }
              onOpenStitchVideo={openStitchVideo}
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
              onOpenStitchVideo={openStitchVideo}
              oneHandedMode={oneHandedMode}
            />
          )}

          {activeTab === "gallery" && (
            <CuratedGalleryView
              onRemixInStudio={handleRemixCurated}
              onInspectCuratedOption={(design, opt) =>
                openInspector({
                  option: opt,
                  garmentId: design.garmentId,
                  placementId: design.placementId,
                  fabricId: design.fabricId,
                  customPhotoDataUrl: null,
                })
              }
              onOpenStitchVideo={openStitchVideo}
            />
          )}

          {activeTab === "library" && (
            <StitchLibraryView
              selectedStitchIds={selectedStitchIds}
              customVideos={customVideos}
              onOpenStitchVideo={openStitchVideo}
              onAddStitchToStudio={handleAddStitchFromLibrary}
            />
          )}

          {activeTab === "lookbook" && (
            <LookbookView
              items={lookbook}
              onToggleLayerComplete={handleToggleLayerComplete}
              onInspectSavedItem={(item) =>
                openInspector({
                  option: item.option,
                  garmentId: item.garmentId,
                  placementId: item.placementId,
                  fabricId: item.fabricId,
                  customPhotoDataUrl: item.customPhotoDataUrl ?? null,
                  savedItemId: item.id,
                })
              }
              onDeleteItem={handleDeleteLookbookItem}
              onOpenStitchVideo={openStitchVideo}
              onExportBackup={handleExportBackup}
              onImportBackup={handleImportBackup}
              onGoToStudio={() => navigateToTab("studio")}
            />
          )}
        </main>

        {/* SUBTLE FOOTER */}
        <footer className="hidden lg:block pt-2 pb-4 text-center text-[11px] text-slate-400/80 no-print">
          ZariGlow Studio · Bespoke Zari &amp; Thread Embroidery Atelier · 18 Verified Stitch Videos &amp; Live Needle Guides
        </footer>
      </div>

      {/* ALWAYS-AVAILABLE FLOATING SCROLL-TO-TOP BUTTON (Appears smoothly on scroll for 1-tap return to top!) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => {
            if (typeof window !== "undefined") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          aria-label="Scroll back to top"
          title="Back to top"
          className={`fixed z-30 items-center justify-center gap-1 rounded-full border border-amber-300/80 bg-[#1b1830]/92 px-3 h-11 text-xs font-bold text-amber-100 shadow-[0_10px_28px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-amber-300 hover:text-[#151120] active:scale-95 transition no-print ${
            isOneHanded
              ? "hidden lg:inline-flex bottom-6 right-6"
              : "inline-flex bottom-[82px] right-3 lg:bottom-6 lg:right-6"
          }`}
        >
          <ArrowUp className="w-4 h-4" />
          <span>Top</span>
        </button>
      )}

      {/* ONE-HANDED FLOATING THUMB QUICK-ACTION BAR (Mobile only when One-Handed Mode is active!) */}
      {isOneHanded && (
        <div
          className={`lg:hidden fixed bottom-[76px] z-30 flex items-center gap-1.5 rounded-2xl border border-amber-300/75 bg-[#1b1830]/95 p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.6)] backdrop-blur-xl no-print ${
            oneHandedMode === "left"
              ? "left-3 flex-row"
              : "right-3 flex-row-reverse"
          }`}
        >
          <button
            type="button"
            onClick={handleGoBack}
            disabled={!canGoBack}
            aria-label="Thumb Back button"
            className="inline-flex h-10 items-center gap-1 rounded-xl border border-amber-300/70 bg-amber-300/20 px-3 text-xs font-bold text-amber-100 disabled:opacity-40 active:scale-95 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <button
            type="button"
            onClick={() =>
              setOneHandedMode((curr) => (curr === "right" ? "left" : "right"))
            }
            aria-label="Switch thumb side"
            title="Switch Right / Left Hand"
            className="inline-flex h-10 items-center gap-1 rounded-xl border border-teal-300/60 bg-teal-400/15 px-2.5 text-[11px] font-bold text-teal-100 active:scale-95 transition"
          >
            <Hand className="w-3.5 h-3.5" />
            {oneHandedMode === "right" ? "L ↔ R" : "R ↔ L"}
          </button>

          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            aria-label="Scroll to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-slate-100 active:scale-95 transition"
          >
            <ArrowUp className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setOneHandedMode("off")}
            aria-label="Exit One-Handed Mode"
            title="Turn off One-Handed Mode"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-slate-300 hover:text-white active:scale-95 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* NATIVE MOBILE FIXED BOTTOM NAVIGATION DOCK (All 6 tabs right in the lower thumb zone!) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 mobile-bottom-nav px-1.5 pt-2 no-print"
      >
        <div
          className={`mx-auto grid max-w-md grid-cols-6 gap-0.5 ${
            oneHandedMode === "right"
              ? "ml-auto mr-0"
              : oneHandedMode === "left"
              ? "mr-auto ml-0"
              : ""
          }`}
        >
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigateToTab(tab.id)}
                className={`relative flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 min-h-[50px] transition active:scale-95 ${
                  active
                    ? "bg-amber-300/18 text-amber-200 shadow-[inset_0_0_0_1px_rgba(245,208,97,0.55)]"
                    : "text-slate-300/80 hover:text-white"
                }`}
              >
                <Icon
                  className={`w-[18px] h-[18px] ${
                    active ? "text-amber-300" : "text-slate-400"
                  }`}
                />
                <span className="text-[10px] font-semibold leading-none tracking-tight">
                  {tab.shortLabel}
                </span>
                {tab.badge && (
                  <span className="absolute top-1 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 text-[9px] font-extrabold text-[#140e04]">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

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
          onOpenStitchVideo={openStitchVideo}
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
          oneHandedMode={oneHandedMode}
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
          oneHandedMode={oneHandedMode}
          onClose={() => setActiveVideoStitchId(null)}
        />
      )}

      {/* Floating Toast Notification (positioned cleanly above mobile bottom nav!) */}
      {toastMessage && (
        <div
          className={`fixed left-3 right-3 sm:left-auto sm:right-5 z-50 rounded-xl border border-amber-300/70 bg-[#1c1a30]/95 px-4 py-2.5 text-xs font-bold text-amber-100 shadow-2xl backdrop-blur-md no-print ${
            isOneHanded ? "bottom-36 lg:bottom-5" : "bottom-24 lg:bottom-5"
          }`}
        >
          ✦ {toastMessage}
        </div>
      )}
    </div>
  );
}
