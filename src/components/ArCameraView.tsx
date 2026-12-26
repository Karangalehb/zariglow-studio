"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Camera,
  CameraOff,
  ChevronDown,
  ChevronUp,
  Download,
  Eraser,
  Eye,
  EyeOff,
  FlipHorizontal2,
  Flower2,
  Lock,
  Maximize2,
  Minus,
  Move,
  Palette,
  PlayCircle,
  Plus,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Search,
  Sparkles,
  SwitchCamera,
  Undo2,
  Unlock,
  Upload,
} from "lucide-react";
import { COLOR_PALETTES, getPaletteById } from "@/data/palettes";
import { PATTERN_DESIGNS } from "@/data/patternDesigns";
import { getStitchById } from "@/data/stitches";
import { generateFourPatternOptions } from "@/lib/embroideryEngine";
import {
  EmbroideryOption,
  OneHandedMode,
  PatternDesignTemplate,
  VariationStyleId,
} from "@/types/embroidery";
import { EmbroideryArtworkSvg } from "@/components/EmbroideryArtworkSvg";
import { InteractiveAiSvg } from "@/components/InteractiveAiSvg";

interface ArCameraViewProps {
  activeOption: EmbroideryOption;
  selectedPatternId: string | null;
  paletteId: string;
  customPatterns: PatternDesignTemplate[];
  onSelectPattern: (patternId: string) => void;
  onPaletteChange: (paletteId: string) => void;
  onOpenStitchVideo: (stitchId: string) => void;
  oneHandedMode?: OneHandedMode;
}

interface ArTransform {
  x: number; // % 5..95
  y: number; // % 5..95
  scale: number; // 0.35..2.0
  rotation: number; // -180..180
  opacity: number; // 0.15..1
  flipX: boolean;
}

const DEFAULT_AR_TRANSFORM: ArTransform = {
  x: 50,
  y: 50,
  scale: 0.95,
  rotation: 0,
  opacity: 0.92,
  flipX: false,
};

/**
 * Samples surrounding cloth pixels in a ring around (cx, cy) and blends matching
 * fabric tone + subtle weave texture to remove an existing physical print on a frozen cloth frame.
 */
function eraseClothPrintAt(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number
) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  const outerR = Math.round(radius * 1.45) + 4;

  // Sample average fabric color from a ring just outside the brush radius
  let rSum = 0;
  let gSum = 0;
  let bSum = 0;
  let count = 0;
  const sampleCount = 24;

  for (let i = 0; i < sampleCount; i++) {
    const angle = (i / sampleCount) * Math.PI * 2;
    const sx = Math.round(cx + Math.cos(angle) * outerR);
    const sy = Math.round(cy + Math.sin(angle) * outerR);
    if (sx >= 0 && sx < w && sy >= 0 && sy < h) {
      const px = ctx.getImageData(sx, sy, 1, 1).data;
      rSum += px[0];
      gSum += px[1];
      bSum += px[2];
      count += 1;
    }
  }

  if (count === 0) return;
  const avgR = Math.round(rSum / count);
  const avgG = Math.round(gSum / count);
  const avgB = Math.round(bSum / count);

  const x0 = Math.max(0, Math.floor(cx - radius));
  const y0 = Math.max(0, Math.floor(cy - radius));
  const x1 = Math.min(w - 1, Math.ceil(cx + radius));
  const y1 = Math.min(h - 1, Math.ceil(cy + radius));
  const bw = x1 - x0 + 1;
  const bh = y1 - y0 + 1;
  if (bw <= 0 || bh <= 0) return;

  const patch = ctx.getImageData(x0, y0, bw, bh);
  const d = patch.data;

  for (let py = 0; py < bh; py++) {
    for (let px = 0; px < bw; px++) {
      const dx = x0 + px - cx;
      const dy = y0 + py - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > radius) continue;

      // Soft radial feather so cleaned fabric blends seamlessly with surrounding cloth
      const t = dist / radius;
      const blend = t < 0.65 ? 0.92 : 0.92 * (1 - (t - 0.65) / 0.35);

      // Subtle deterministic linen weave grain so it looks like real fabric, not flat plastic
      const weave = (((x0 + px) % 4 === 0 ? 4 : -2) + ((y0 + py) % 4 === 0 ? 3 : -2));
      const targetR = Math.max(0, Math.min(255, avgR + weave));
      const targetG = Math.max(0, Math.min(255, avgG + weave));
      const targetB = Math.max(0, Math.min(255, avgB + weave));

      const idx = (py * bw + px) * 4;
      d[idx] = Math.round(d[idx] * (1 - blend) + targetR * blend);
      d[idx + 1] = Math.round(d[idx + 1] * (1 - blend) + targetG * blend);
      d[idx + 2] = Math.round(d[idx + 2] * (1 - blend) + targetB * blend);
    }
  }

  ctx.putImageData(patch, x0, y0);
}

export const ArCameraView: React.FC<ArCameraViewProps> = ({
  activeOption,
  selectedPatternId,
  paletteId,
  customPatterns,
  onSelectPattern,
  onPaletteChange,
  onOpenStitchVideo,
  oneHandedMode = "off",
}) => {
  const [mobileArTab, setMobileArTab] = useState<
    "patterns" | "palette" | "brush"
  >("patterns");
  const [showMobileStitches, setShowMobileStitches] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const frozenCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const svgHostRef = useRef<HTMLDivElement | null>(null);
  const clothUploadRef = useRef<HTMLInputElement | null>(null);

  // Camera & Frozen Cloth State
  const [cameraActive, setCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState<"environment" | "user">(
    "environment"
  );
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [frozenImageUrl, setFrozenImageUrl] = useState<string | null>(null);
  const [clothHistory, setClothHistory] = useState<ImageData[]>([]);
  const [showBeforeClean, setShowBeforeClean] = useState(false);

  // Clean-Cloth Print Remover Brush State (only for frozen cloth frames — NO AR mask eraser!)
  const [cleanBrushActive, setCleanBrushActive] = useState(false);
  const [brushSize, setBrushSize] = useState(28);
  const isBrushingRef = useRef(false);

  // AR SVG Overlay State (OFF by default until the user turns it on!)
  const [arTransform, setArTransform] =
    useState<ArTransform>(DEFAULT_AR_TRANSFORM);
  const [showOverlay, setShowOverlay] = useState(false);
  const [tracingOutlineMode, setTracingOutlineMode] = useState(false);
  const [lockedForTracing, setLockedForTracing] = useState(false);
  const [variationId, setVariationId] = useState<VariationStyleId>("classic");
  const [hoveredStitchId, setHoveredStitchId] = useState<string | null>(null);
  const [patternSearch, setPatternSearch] = useState("");
  const [snapshotNotice, setSnapshotNotice] = useState<string | null>(null);
  const [isResizingOverlay, setIsResizingOverlay] = useState(false);

  // Drag, Corner-Resize, and 2-Finger Pinch state for AR SVG overlay
  const dragRef = useRef<{
    clientX: number;
    clientY: number;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);

  const resizeRef = useRef<{
    centerX: number;
    centerY: number;
    startDist: number;
    startScale: number;
  } | null>(null);

  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(
    new Map()
  );
  const pinchRef = useRef<{
    startDist: number;
    startAngle: number;
    startScale: number;
    startRotation: number;
  } | null>(null);

  const clampArScale = (v: number) =>
    Math.max(0.25, Math.min(2.4, Math.round(v * 100) / 100));

  const normalizeArAngle = (deg: number) =>
    Math.round((((deg + 180) % 360) + 360) % 360 - 180);

  const allPatterns = useMemo(
    () => [...customPatterns, ...PATTERN_DESIGNS],
    [customPatterns]
  );

  const filteredPatterns = useMemo(() => {
    const q = patternSearch.trim().toLowerCase();
    return (
      q
        ? allPatterns.filter((p) =>
            `${p.name} ${p.subtitle} ${p.category} ${p.inspirationSource}`
              .toLowerCase()
              .includes(q)
          )
        : allPatterns
    ).slice(0, 28);
  }, [allPatterns, patternSearch]);

  // Build the active SVG EmbroideryOption for the chosen variation in AR mode
  const arOption = useMemo(() => {
    if (selectedPatternId) {
      const pat = allPatterns.find((p) => p.id === selectedPatternId);
      if (pat) {
        const four = generateFourPatternOptions({
          pattern: pat,
          paletteId,
          geometry: "back-medallion",
        });
        return four.find((o) => o.variationId === variationId) ?? four[1];
      }
    }
    return activeOption;
  }, [selectedPatternId, allPatterns, paletteId, variationId, activeOption]);

  const hasInteractiveSvg = Boolean(
    arOption.aiConceptSvg ||
      arOption.aiConceptImage?.startsWith("data:image/svg+xml")
  );
  const hoveredStitchDef = hoveredStitchId
    ? getStitchById(hoveredStitchId)
    : null;
  const activePalette = getPaletteById(paletteId);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const startCamera = async (nextFacing: "environment" | "user" = facingMode) => {
    setCameraError(null);
    stopCamera();
    setFrozenImageUrl(null);
    setCleanBrushActive(false);
    setShowBeforeClean(false);
    setClothHistory([]);

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setCameraError(
        "Camera API is not available in this browser context. You can still upload a cloth photo below to use full AR preview & print removal!"
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: nextFacing },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch {
      setCameraError(
        "Camera permission was blocked or no camera was detected. Grant camera access or upload a photo of your cloth below!"
      );
      setCameraActive(false);
    }
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  // Draw frozen cloth photo onto the editable canvas whenever frozenImageUrl updates
  useEffect(() => {
    if (!frozenImageUrl || !frozenCanvasRef.current) return;
    const canvas = frozenCanvasRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = 960;
      canvas.height = 600;
      // Cover-fit into 960x600
      const scale = Math.max(
        canvas.width / img.naturalWidth,
        canvas.height / img.naturalHeight
      );
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(
        img,
        (canvas.width - dw) / 2,
        (canvas.height - dh) / 2,
        dw,
        dh
      );
      setClothHistory([ctx.getImageData(0, 0, canvas.width, canvas.height)]);
    };
    img.src = frozenImageUrl;
  }, [frozenImageUrl]);

  const handleFreezeFrame = () => {
    if (!videoRef.current || !cameraActive) return;
    const v = videoRef.current;
    const temp = document.createElement("canvas");
    temp.width = v.videoWidth || 1280;
    temp.height = v.videoHeight || 720;
    const tctx = temp.getContext("2d");
    if (!tctx) return;
    tctx.drawImage(v, 0, 0, temp.width, temp.height);
    const dataUrl = temp.toDataURL("image/png");
    stopCamera();
    setFrozenImageUrl(dataUrl);
    setCleanBrushActive(true);
    setMobileArTab("brush");
    setShowBeforeClean(false);
  };

  const handleClothPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        stopCamera();
        setCameraError(null);
        setFrozenImageUrl(reader.result);
        setShowBeforeClean(false);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = frozenCanvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handleBrushDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!cleanBrushActive || !frozenCanvasRef.current || lockedForTracing) return;
    const canvas = frozenCanvasRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    // Save snapshot for Undo before starting stroke
    setClothHistory((prev) => [
      ...prev.slice(-10),
      ctx.getImageData(0, 0, canvas.width, canvas.height),
    ]);
    isBrushingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getCanvasPoint(e);
    if (pt) eraseClothPrintAt(ctx, pt.x, pt.y, brushSize);
  };

  const handleBrushMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isBrushingRef.current || !frozenCanvasRef.current) return;
    const ctx = frozenCanvasRef.current.getContext("2d", {
      willReadFrequently: true,
    });
    if (!ctx) return;
    const pt = getCanvasPoint(e);
    if (pt) eraseClothPrintAt(ctx, pt.x, pt.y, brushSize);
  };

  const handleBrushUp = () => {
    isBrushingRef.current = false;
  };

  const handleUndoClean = () => {
    if (clothHistory.length <= 1 || !frozenCanvasRef.current) return;
    const ctx = frozenCanvasRef.current.getContext("2d", {
      willReadFrequently: true,
    });
    if (!ctx) return;
    const prevSnapshot = clothHistory[clothHistory.length - 1];
    ctx.putImageData(prevSnapshot, 0, 0);
    setClothHistory((prev) => prev.slice(0, -1));
  };

  const handleRestoreOriginalCloth = () => {
    if (clothHistory.length === 0 || !frozenCanvasRef.current) return;
    const ctx = frozenCanvasRef.current.getContext("2d", {
      willReadFrequently: true,
    });
    if (!ctx) return;
    ctx.putImageData(clothHistory[0], 0, 0);
    setClothHistory([clothHistory[0]]);
  };

  // Multi-touch 2-finger Pinch-to-Zoom & Twist-to-Rotate on AR Stage
  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!showOverlay || lockedForTracing || cleanBrushActive) return;
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointersRef.current.size === 2) {
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.max(
        12,
        Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)
      );
      const angle =
        (Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x) * 180) / Math.PI;
      dragRef.current = null;
      pinchRef.current = {
        startDist: dist,
        startAngle: angle,
        startScale: arTransform.scale,
        startRotation: arTransform.rotation,
      };
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!activePointersRef.current.has(e.pointerId)) return;
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointersRef.current.size === 2 && pinchRef.current) {
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.max(
        12,
        Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)
      );
      const angle =
        (Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x) * 180) / Math.PI;
      const nextScale = clampArScale(
        pinchRef.current.startScale * (dist / pinchRef.current.startDist)
      );
      const nextRot = normalizeArAngle(
        pinchRef.current.startRotation + (angle - pinchRef.current.startAngle)
      );
      setArTransform((prev) => ({
        ...prev,
        scale: nextScale,
        rotation: nextRot,
      }));
    }
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    activePointersRef.current.delete(e.pointerId);
    if (activePointersRef.current.size < 2) {
      pinchRef.current = null;
    }
  };

  // 1-Finger Corner Resize Handle on AR Overlay
  const handleArResizeDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (lockedForTracing || cleanBrushActive || !svgHostRef.current) return;
    const rect = svgHostRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const startDist = Math.max(
      16,
      Math.hypot(e.clientX - centerX, e.clientY - centerY)
    );
    resizeRef.current = {
      centerX,
      centerY,
      startDist,
      startScale: arTransform.scale,
    };
    setIsResizingOverlay(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleArResizeMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!resizeRef.current) return;
    e.stopPropagation();
    const curDist = Math.max(
      14,
      Math.hypot(
        e.clientX - resizeRef.current.centerX,
        e.clientY - resizeRef.current.centerY
      )
    );
    const nextScale = clampArScale(
      resizeRef.current.startScale * (curDist / resizeRef.current.startDist)
    );
    setArTransform((prev) => ({ ...prev, scale: nextScale }));
  };

  const handleArResizeUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    resizeRef.current = null;
    setIsResizingOverlay(false);
  };

  // Direct drag handlers for AR SVG overlay
  const handleOverlayPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (lockedForTracing || cleanBrushActive) return;
    if (activePointersRef.current.size >= 1) return;
    dragRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      startX: arTransform.x,
      startY: arTransform.y,
      moved: false,
    };
  };

  const handleOverlayPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pinchRef.current || resizeRef.current) return;
    if (!dragRef.current || !stageRef.current || lockedForTracing) return;
    const dxPx = e.clientX - dragRef.current.clientX;
    const dyPx = e.clientY - dragRef.current.clientY;
    if (!dragRef.current.moved && Math.hypot(dxPx, dyPx) >= 4) {
      dragRef.current.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
    if (!dragRef.current.moved) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = Math.max(
      8,
      Math.min(92, dragRef.current.startX + (dxPx / rect.width) * 100)
    );
    const ny = Math.max(
      8,
      Math.min(92, dragRef.current.startY + (dyPx / rect.height) * 100)
    );
    setArTransform((prev) => ({
      ...prev,
      x: Math.round(nx * 10) / 10,
      y: Math.round(ny * 10) / 10,
    }));
  };

  const handleOverlayPointerUp = () => {
    const wasMoved = Boolean(dragRef.current?.moved);
    if (!wasMoved) {
      dragRef.current = null;
      return;
    }
    setTimeout(() => {
      dragRef.current = null;
    }, 80);
  };

  const handleSaveSnapshot = () => {
    const out = document.createElement("canvas");
    out.width = 1280;
    out.height = 800;
    const ctx = out.getContext("2d");
    if (!ctx) return;

    // 1. Background: frozen cloth canvas OR live video frame OR dark studio backdrop
    ctx.fillStyle = "#161327";
    ctx.fillRect(0, 0, out.width, out.height);

    if (frozenImageUrl && frozenCanvasRef.current) {
      ctx.drawImage(frozenCanvasRef.current, 0, 0, out.width, out.height);
    } else if (cameraActive && videoRef.current) {
      ctx.drawImage(videoRef.current, 0, 0, out.width, out.height);
    }

    const finalize = () => {
      const a = document.createElement("a");
      a.href = out.toDataURL("image/png");
      a.download = `zariglow-ar-${arOption.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")}.png`;
      a.click();
      setSnapshotNotice("Saved AR cloth preview snapshot PNG!");
      setTimeout(() => setSnapshotNotice(null), 2800);
    };

    // 2. Composite positioned SVG embroidery overlay
    const svgEl = svgHostRef.current?.querySelector("svg");
    if (!showOverlay || !svgEl) {
      finalize();
      return;
    }

    const serializer = new XMLSerializer();
    const svgBlob = new Blob([serializer.serializeToString(svgEl)], {
      type: "image/svg+xml;charset=utf-8",
    });
    const svgUrl = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      ctx.save();
      ctx.globalAlpha = arTransform.opacity;
      if (tracingOutlineMode) {
        ctx.filter = "grayscale(100%) contrast(300%) brightness(120%)";
      }
      const cx = (arTransform.x / 100) * out.width;
      const cy = (arTransform.y / 100) * out.height;
      const drawW = out.width * 0.48 * arTransform.scale;
      const drawH = drawW * (280 / 360);
      ctx.translate(cx, cy);
      ctx.rotate((arTransform.rotation * Math.PI) / 180);
      if (arTransform.flipX) ctx.scale(-1, 1);
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();
      URL.revokeObjectURL(svgUrl);
      finalize();
    };
    img.onerror = () => {
      URL.revokeObjectURL(svgUrl);
      finalize();
    };
    img.src = svgUrl;
  };

  return (
    <div className="space-y-5">
      {/* Option C Frosted Hero Header (compact on mobile so camera viewfinder appears immediately!) */}
      <section className="atelier-hero-glass rounded-2xl px-4 py-3.5 sm:px-6 sm:py-4 flex flex-wrap items-center justify-between gap-3 lg:gap-4">
        <div className="min-w-0">
          <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-teal-300/60 bg-teal-400/15 px-3 py-0.5 text-[11px] font-bold text-teal-200 mb-1.5">
            <Camera className="w-3 h-3" />
            AR Camera Studio · Live SVG Overlay, Glass Tracing Lock &amp; Cloth Print Remover
          </div>
          <h2 className="font-display text-lg sm:text-[28px] font-bold tracking-tight leading-tight">
            <span className="zari-gradient-text">
              AR Cloth Try-On &amp; Glass Tracing
            </span>
          </h2>
          <p className="hidden sm:block mt-1 text-xs sm:text-sm text-slate-300/85 max-w-2xl">
            Point your camera at real cloth (or rest your phone on a glass/stand to trace) to project any of your{" "}
            <strong className="text-amber-200">
              {allPatterns.length.toLocaleString()} interactive SVG designs
            </strong>{" "}
            live. Freeze a frame anytime to brush away an existing cloth print before previewing your new embroidery.
          </p>
        </div>

        <div
          className={`flex flex-wrap items-center gap-2 w-full sm:w-auto ${
            oneHandedMode === "left" ? "justify-start" : "justify-start sm:justify-end"
          }`}
        >
          {!cameraActive ? (
            <button
              type="button"
              onClick={() => startCamera(facingMode)}
              className="btn-generate-zari inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-[#140d1d] hover:brightness-110 transition"
            >
              <Camera className="w-4 h-4" />
              Start Live Camera
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={handleFreezeFrame}
                className="btn-apply-mint inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold hover:brightness-105 transition"
              >
                <Eraser className="w-3.5 h-3.5" />
                Freeze &amp; Remove Cloth Print
              </button>
              <button
                type="button"
                onClick={() => {
                  const next =
                    facingMode === "environment" ? "user" : "environment";
                  setFacingMode(next);
                  startCamera(next);
                }}
                title="Switch Front / Rear Camera"
                className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-slate-100 hover:border-amber-300/60 transition"
              >
                <SwitchCamera className="w-3.5 h-3.5 text-amber-300" />
                Flip Cam
              </button>
              <button
                type="button"
                onClick={stopCamera}
                className="inline-flex items-center gap-1 rounded-xl border border-rose-400/50 bg-rose-500/15 px-3 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/25 transition"
              >
                <CameraOff className="w-3.5 h-3.5" /> Stop
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => clothUploadRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/55 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-amber-100 hover:bg-white/10 transition"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload Cloth Photo
          </button>
          <input
            ref={clothUploadRef}
            type="file"
            accept="image/*"
            onChange={handleClothPhotoUpload}
            className="hidden"
          />
        </div>
      </section>

      {cameraError && (
        <div className="rounded-xl border border-amber-300/50 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-100">
          ✦ {cameraError}
        </div>
      )}

      {/* Main 2-Column AR Studio (Mobile: Live AR Stage FIRST + Tabbed Control Dock below; Desktop: Controls Left + Stage Right!) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-start">
        {/* Left Controls Sidebar (Mobile: compact 3-tab thumb deck since Overlay Resize/Rotate lives directly under the AR Camera!) */}
        <aside className="order-2 lg:order-1 lg:col-span-4 xl:col-span-3 atelier-card rounded-2xl p-4 lg:p-5 space-y-4">
          {/* MOBILE 3-TAB AR CONTROL SWITCHER */}
          <div className="lg:hidden grid grid-cols-3 gap-1 rounded-xl border border-amber-300/35 bg-black/35 p-1">
            {(
              [
                { id: "patterns", label: "Patterns", icon: Flower2 },
                { id: "palette", label: "Colors", icon: Palette },
                { id: "brush", label: "Print Clean", icon: Eraser },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              const active = mobileArTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setMobileArTab(t.id)}
                  className={`flex flex-col items-center justify-center gap-0.5 rounded-lg py-2 min-h-[44px] text-[10px] font-bold transition active:scale-95 ${
                    active ? "btn-apply-mint" : "text-slate-300 hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="leading-none">{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* 1. AR SVG Overlay Transform Controls (Desktop sidebar — on mobile these live inline directly below the camera!) */}
          <div className="hidden lg:block space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[14px] font-semibold text-white">
                AR Overlay Controls
              </h3>
              <button
                type="button"
                onClick={() => setArTransform(DEFAULT_AR_TRANSFORM)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-300 hover:underline"
              >
                <RotateCw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Quick Mode Pills: Show/Hide, B&W Trace, Flip, Lock for Glass Tracing */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setShowOverlay((v) => !v)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-bold transition ${
                  showOverlay
                    ? "border-teal-300/70 bg-teal-400/15 text-teal-100"
                    : "border-white/12 bg-white/[0.04] text-slate-300"
                }`}
              >
                {showOverlay ? (
                  <>
                    <Eye className="w-3.5 h-3.5" /> Overlay On
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" /> Overlay Off
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setTracingOutlineMode((v) => !v)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-bold transition ${
                  tracingOutlineMode
                    ? "border-amber-300 bg-amber-300/20 text-amber-100"
                    : "border-white/12 bg-white/[0.04] text-slate-300 hover:border-amber-300/50"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {tracingOutlineMode ? "B&W Trace ✓" : "B&W Trace"}
              </button>

              <button
                type="button"
                onClick={() =>
                  setArTransform((prev) => ({ ...prev, flipX: !prev.flipX }))
                }
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-bold transition ${
                  arTransform.flipX
                    ? "border-amber-300 bg-amber-300/20 text-amber-100"
                    : "border-white/12 bg-white/[0.04] text-slate-300 hover:border-amber-300/50"
                }`}
              >
                <FlipHorizontal2 className="w-3.5 h-3.5" />
                Mirror
              </button>

              <button
                type="button"
                onClick={() => setLockedForTracing((v) => !v)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-bold transition ${
                  lockedForTracing
                    ? "border-amber-300 bg-gradient-to-r from-amber-300 to-pink-400 text-[#140d1d]"
                    : "border-white/12 bg-white/[0.04] text-slate-300 hover:border-amber-300/50"
                }`}
              >
                {lockedForTracing ? (
                  <>
                    <Lock className="w-3.5 h-3.5" /> Locked
                  </>
                ) : (
                  <>
                    <Unlock className="w-3.5 h-3.5" /> Lock Trace
                  </>
                )}
              </button>
            </div>

            {/* Sliders: Size, Rotate, Opacity */}
            <div className="space-y-2 rounded-xl border border-white/10 bg-black/25 p-3 text-[11px] text-slate-300">
              <label className="block space-y-0.5">
                <div className="flex justify-between">
                  <span>Size</span>
                  <span className="font-semibold text-amber-200">
                    {Math.round(arTransform.scale * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.25}
                  max={2.4}
                  step={0.05}
                  disabled={lockedForTracing}
                  value={arTransform.scale}
                  onChange={(e) =>
                    setArTransform((p) => ({
                      ...p,
                      scale: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-teal-300"
                />
              </label>

              <label className="block space-y-0.5">
                <div className="flex justify-between">
                  <span>Rotate</span>
                  <span className="font-semibold text-amber-200">
                    {arTransform.rotation}°
                  </span>
                </div>
                <input
                  type="range"
                  min={-180}
                  max={180}
                  step={5}
                  disabled={lockedForTracing}
                  value={arTransform.rotation}
                  onChange={(e) =>
                    setArTransform((p) => ({
                      ...p,
                      rotation: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-amber-300"
                />
              </label>

              <label className="block space-y-0.5">
                <div className="flex justify-between">
                  <span>Tracing Opacity</span>
                  <span className="font-semibold text-amber-200">
                    {Math.round(arTransform.opacity * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.15}
                  max={1}
                  step={0.05}
                  value={arTransform.opacity}
                  onChange={(e) =>
                    setArTransform((p) => ({
                      ...p,
                      opacity: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-pink-400"
                />
              </label>
            </div>
          </div>

          {/* 2. Frozen Cloth Print Remover Brush Controls (ONLY for removing physical prints from cloth!) */}
          <div
            className={mobileArTab === "brush" ? "block" : "hidden lg:block"}
          >
          {frozenImageUrl ? (
            <div className="rounded-xl border border-teal-300/45 bg-teal-950/25 p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-teal-200 inline-flex items-center gap-1.5">
                  <Eraser className="w-3.5 h-3.5" />
                  Cloth Print Remover
                </span>
                <button
                  type="button"
                  onClick={() => setCleanBrushActive((v) => !v)}
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold transition ${
                    cleanBrushActive
                      ? "bg-teal-300 text-[#0e1f24]"
                      : "border border-white/20 bg-white/10 text-slate-200"
                  }`}
                >
                  {cleanBrushActive ? "Brush Active" : "Enable Brush"}
                </button>
              </div>
              <p className="text-[11px] text-slate-300/85 leading-relaxed">
                Brush over any old print on your captured cloth to replace it with matching surrounding fabric texture.
              </p>
              <label className="block space-y-0.5 text-[10px] text-slate-300">
                <div className="flex justify-between">
                  <span>Brush Size</span>
                  <span className="text-teal-200 font-semibold">
                    {brushSize}px
                  </span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={72}
                  step={2}
                  value={brushSize}
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                  className="w-full accent-teal-300"
                />
              </label>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  disabled={clothHistory.length <= 1}
                  onClick={handleUndoClean}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-2 py-1 text-[10px] font-semibold text-slate-200 hover:border-amber-300/60 disabled:opacity-40"
                >
                  <Undo2 className="w-3 h-3" /> Undo
                </button>
                <button
                  type="button"
                  onClick={handleRestoreOriginalCloth}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-2 py-1 text-[10px] font-semibold text-slate-200 hover:border-amber-300/60"
                >
                  <RotateCcw className="w-3 h-3" /> Original
                </button>
                <button
                  type="button"
                  onClick={() => setShowBeforeClean((v) => !v)}
                  className={`w-full rounded-lg border px-2 py-1 text-[10px] font-bold transition ${
                    showBeforeClean
                      ? "border-amber-300 bg-amber-300/20 text-amber-100"
                      : "border-white/15 bg-white/[0.05] text-slate-200 hover:border-amber-300/50"
                  }`}
                >
                  {showBeforeClean
                    ? "Showing Original Cloth (Click for Cleaned)"
                    : "Compare Original Cloth"}
                </button>
              </div>
            </div>
          ) : (
            <div className="lg:hidden rounded-xl border border-amber-300/35 bg-black/25 p-3 text-center space-y-2">
              <p className="text-xs font-semibold text-amber-200">
                Freeze Camera or Upload Cloth First
              </p>
              <p className="text-[11px] text-slate-300">
                Tap <strong>Freeze &amp; Remove Cloth Print</strong> during live camera or <strong>Upload Cloth Photo</strong> to brush away an old print from your cloth.
              </p>
            </div>
          )}
          </div>

          {/* 3. Variation + Thread Palette Switcher */}
          <div
            className={`space-y-2 ${
              mobileArTab === "palette" ? "block" : "hidden lg:block"
            }`}
          >
            <h3 className="text-[13px] font-semibold text-white">
              Variation &amp; Thread Palette
            </h3>
            <div className="grid grid-cols-4 gap-1 rounded-xl bg-black/30 p-1 border border-white/12">
              {(
                [
                  { id: "delicate", label: "Delicate" },
                  { id: "classic", label: "Classic" },
                  { id: "festive", label: "Festive" },
                  { id: "statement", label: "Modern" },
                ] as const
              ).map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVariationId(v.id)}
                  className={`rounded-lg py-1 text-[10px] font-bold transition ${
                    variationId === v.id
                      ? "bg-amber-300 text-[#151120]"
                      : "text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>

            <div className="max-h-28 overflow-y-auto pr-0.5 space-y-1">
              {COLOR_PALETTES.map((pal) => {
                const active = pal.id === paletteId;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => onPaletteChange(pal.id)}
                    className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left transition ${
                      active
                        ? "border border-amber-300/85 bg-white/[0.11]"
                        : "border border-white/10 bg-white/[0.04] hover:border-amber-300/45"
                    }`}
                  >
                    <span className="truncate text-[11px] font-medium text-slate-100">
                      {pal.name}
                    </span>
                    <div className="flex shrink-0 items-center gap-1">
                      {pal.colors.slice(0, 4).map((c) => (
                        <span
                          key={c.id}
                          className="h-3 w-3 rounded-full border border-white/25"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Quick SVG Pattern Picker (All 1,085+ Patterns) */}
          <div
            className={`space-y-1.5 ${
              mobileArTab === "patterns" ? "block" : "hidden lg:block"
            }`}
          >
            <h3 className="text-[13px] font-semibold text-white">
              Choose SVG Pattern ({allPatterns.length.toLocaleString()})
            </h3>
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-amber-300" />
              <input
                type="text"
                value={patternSearch}
                onChange={(e) => setPatternSearch(e.target.value)}
                placeholder="Search panda, muse, lotus, owl..."
                className="w-full rounded-lg border border-white/15 bg-black/25 py-1 pl-7 pr-2 text-[11px] text-white placeholder:text-slate-400 focus:border-amber-300/70 focus:outline-none"
              />
            </div>
            <div className="max-h-32 overflow-y-auto pr-0.5 space-y-1">
              {filteredPatterns.map((pat) => {
                const active = selectedPatternId === pat.id;
                return (
                  <button
                    key={pat.id}
                    type="button"
                    onClick={() => onSelectPattern(pat.id)}
                    className={`w-full flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1 text-left text-[11px] transition ${
                      active
                        ? "border-teal-300 bg-teal-400/20 text-teal-100 font-bold"
                        : "border-white/10 bg-white/[0.04] text-slate-200 hover:border-amber-300/50"
                    }`}
                  >
                    <span className="truncate">{pat.name}</span>
                    <span className="shrink-0 text-[9px] uppercase text-amber-200/75">
                      {pat.category}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Main AR Stage (FIRST on mobile so camera/cloth viewfinder + immediate resize controls stay together!) */}
        <section className="order-1 lg:order-2 lg:col-span-8 xl:col-span-9 atelier-card rounded-2xl p-3.5 sm:p-4 space-y-3">
          {/* Interactive AR Viewport */}
          <div
            ref={stageRef}
            onPointerDown={handleStagePointerDown}
            onPointerMove={handleStagePointerMove}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={handleStagePointerUp}
            className={`relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-xl border border-amber-300/35 bg-[radial-gradient(circle_at_center,#25213d_0%,#110f20_100%)] select-none shadow-inner ${
              showOverlay && !lockedForTracing && !cleanBrushActive
                ? "touch-none"
                : ""
            }`}
          >
            {/* 1. Live Camera Stream */}
            <video
              ref={videoRef}
              playsInline
              muted
              className={`absolute inset-0 w-full h-full object-cover ${
                cameraActive && !frozenImageUrl ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            />

            {/* 2. Frozen / Uploaded Cloth Photo Canvas (supports Clean-Cloth Print Remover Brush!) */}
            {frozenImageUrl && (
              <>
                <canvas
                  ref={frozenCanvasRef}
                  onPointerDown={handleBrushDown}
                  onPointerMove={handleBrushMove}
                  onPointerUp={handleBrushUp}
                  className={`absolute inset-0 w-full h-full object-cover ${
                    showBeforeClean ? "opacity-0 pointer-events-none" : "opacity-100"
                  } ${cleanBrushActive && !lockedForTracing ? "touch-none cursor-crosshair" : ""}`}
                />
                {showBeforeClean && (
                  <img
                    src={frozenImageUrl}
                    alt="Original cloth before cleaning"
                    className="absolute inset-0 w-full h-full object-cover"
                    draggable={false}
                  />
                )}
              </>
            )}

            {/* 3. Clean Empty Cloth Studio Guide when Camera & Photo are idle */}
            {!cameraActive && !frozenImageUrl && !showOverlay && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
                <div className="rounded-2xl border border-amber-300/35 bg-[#141126]/85 px-4 py-3.5 backdrop-blur-md max-w-sm space-y-2.5">
                  <p className="text-xs font-bold text-amber-200">
                    Ready for Live AR Camera or Cloth Photo
                  </p>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Start your camera or upload a cloth photo first, then turn on <strong>Show Overlay</strong> whenever you want to place &amp; resize your embroidery.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowOverlay(true)}
                    className="btn-apply-mint inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold hover:brightness-105 active:scale-95 transition"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Show Embroidery Overlay
                  </button>
                </div>
              </div>
            )}

            {/* 4. Live Interactive, Drag + Pinch + Corner-Resizable SVG Embroidery Overlay (ONLY when showOverlay is ON!) */}
            {showOverlay && (
              <div
                ref={svgHostRef}
                onPointerDown={handleOverlayPointerDown}
                onPointerMove={handleOverlayPointerMove}
                onPointerUp={handleOverlayPointerUp}
                style={{
                  left: `${arTransform.x}%`,
                  top: `${arTransform.y}%`,
                  width: `${Math.round(48 * arTransform.scale)}%`,
                  transform: `translate(-50%, -50%) rotate(${arTransform.rotation}deg) scaleX(${
                    arTransform.flipX ? -1 : 1
                  })`,
                  opacity: arTransform.opacity,
                }}
                className={`absolute z-10 flex items-center justify-center transition-shadow ${
                  cleanBrushActive || lockedForTracing
                    ? "pointer-events-none"
                    : isResizingOverlay
                    ? "touch-none cursor-grabbing ring-2 ring-amber-300 rounded-2xl bg-black/10"
                    : "touch-none cursor-grab ring-1 ring-amber-300/45 hover:ring-2 hover:ring-amber-300/80 rounded-2xl"
                }`}
              >
                {hasInteractiveSvg ? (
                  <InteractiveAiSvg
                    option={arOption}
                    transferMode={tracingOutlineMode}
                    highlightedStitchId={hoveredStitchId}
                    onHoverStitch={setHoveredStitchId}
                    onSelectStitch={(sid) => {
                      if (!dragRef.current?.moved) onOpenStitchVideo(sid);
                    }}
                  />
                ) : (
                  <EmbroideryArtworkSvg
                    option={arOption}
                    transferMode={tracingOutlineMode}
                    highlightedStitchId={hoveredStitchId}
                    onHoverStitch={setHoveredStitchId}
                    onSelectStitch={(sid) => {
                      if (!dragRef.current?.moved) onOpenStitchVideo(sid);
                    }}
                  />
                )}

                {/* 1-Finger Draggable Golden Corner Resize Handle directly on AR Overlay! */}
                {!cleanBrushActive && !lockedForTracing && (
                  <button
                    type="button"
                    onPointerDown={handleArResizeDown}
                    onPointerMove={handleArResizeMove}
                    onPointerUp={handleArResizeUp}
                    onClick={(e) => e.stopPropagation()}
                    title="Drag corner to resize AR embroidery"
                    aria-label="Drag corner to resize AR embroidery"
                    className="touch-none absolute -bottom-2.5 -right-2.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-amber-200 bg-[#1a1630]/95 text-amber-300 shadow-lg hover:bg-amber-300 hover:text-[#151120] active:scale-110 transition cursor-nwse-resize"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* Status Badges */}
            <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 flex flex-wrap items-center gap-1.5">
              <span className="rounded-full border border-amber-300/50 bg-[#141126]/85 px-2.5 py-0.5 text-[10px] font-bold text-amber-200 backdrop-blur-md">
                {cameraActive
                  ? "● Live Camera AR"
                  : frozenImageUrl
                  ? cleanBrushActive
                    ? "✦ Print Brush Active"
                    : "✦ Cloth Photo Ready"
                  : showOverlay
                  ? "✦ Overlay Active"
                  : "✦ Overlay Off"}
              </span>
              {lockedForTracing && (
                <span className="rounded-full border border-teal-300/70 bg-teal-950/90 px-2.5 py-0.5 text-[10px] font-bold text-teal-200 backdrop-blur-md">
                  🔒 Tracing Locked
                </span>
              )}
            </div>

            {/* Unlock shortcut floating top-right when locked */}
            {lockedForTracing && (
              <button
                type="button"
                onClick={() => setLockedForTracing(false)}
                className="absolute top-2.5 right-2.5 z-30 inline-flex items-center gap-1 rounded-full border border-amber-300 bg-[#141126]/90 px-3 py-1 text-[11px] font-bold text-amber-200 shadow-lg hover:bg-amber-300 hover:text-[#140d1d] transition"
              >
                <Unlock className="w-3 h-3" /> Unlock AR
              </button>
            )}

            {/* Live Hover Stitch Callout */}
            {showOverlay && hoveredStitchDef && !cleanBrushActive && (
              <div className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-full border border-amber-300/85 bg-[#141126]/92 px-3.5 py-1 text-[11px] font-semibold text-amber-100 shadow-lg backdrop-blur-md">
                <span
                  className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle"
                  style={{ backgroundColor: hoveredStitchDef.accentColor }}
                />
                {hoveredStitchDef.displayName} · Tap for video ▶
              </div>
            )}

            {showOverlay && !hoveredStitchDef && !lockedForTracing && (
              <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 z-20 max-w-[92%] truncate rounded-full border border-white/15 bg-[#141126]/80 px-3 py-0.5 text-[10px] font-medium text-slate-200 backdrop-blur-md">
                {cleanBrushActive ? (
                  "Brush over old cloth print to erase"
                ) : (
                  <span className="inline-flex items-center gap-1">
                    <Move className="w-3 h-3 text-amber-300 shrink-0" /> Drag, pinch or grab corner ⤢ to resize
                  </span>
                )}
              </div>
            )}
          </div>

          {/* IMMEDIATE INLINE AR QUICK BAR RIGHT BELOW VIEWPORT (Overlay Toggle + Live Resize/Rotate/Opacity right beside the camera!) */}
          <div className="rounded-xl border border-amber-300/35 bg-black/30 p-2.5 space-y-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowOverlay((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 min-h-[36px] text-xs font-bold transition active:scale-95 ${
                  showOverlay
                    ? "btn-apply-mint"
                    : "btn-generate-zari text-[#140d1d]"
                }`}
              >
                {showOverlay ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" /> Hide Overlay
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" /> Show Overlay
                  </>
                )}
              </button>

              {showOverlay && (
                <>
                  <button
                    type="button"
                    onClick={() => setTracingOutlineMode((v) => !v)}
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 min-h-[36px] text-[11px] font-bold transition active:scale-95 ${
                      tracingOutlineMode
                        ? "border-amber-300 bg-amber-300/20 text-amber-100"
                        : "border-white/15 bg-white/[0.05] text-slate-200"
                    }`}
                  >
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    B&amp;W Trace
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setArTransform((prev) => ({
                        ...prev,
                        flipX: !prev.flipX,
                      }))
                    }
                    aria-label="Mirror overlay"
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 min-h-[36px] text-[11px] font-bold transition active:scale-95 ${
                      arTransform.flipX
                        ? "border-amber-300 bg-amber-300/20 text-amber-100"
                        : "border-white/15 bg-white/[0.05] text-slate-200"
                    }`}
                  >
                    <FlipHorizontal2 className="w-3.5 h-3.5" />
                    Mirror
                  </button>

                  <button
                    type="button"
                    onClick={() => setLockedForTracing((v) => !v)}
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 min-h-[36px] text-[11px] font-bold transition active:scale-95 ${
                      lockedForTracing
                        ? "border-amber-300 bg-gradient-to-r from-amber-300 to-pink-400 text-[#140d1d]"
                        : "border-white/15 bg-white/[0.05] text-slate-200"
                    }`}
                  >
                    {lockedForTracing ? (
                      <>
                        <Lock className="w-3 h-3" /> Locked
                      </>
                    ) : (
                      <>
                        <Unlock className="w-3 h-3" /> Lock
                      </>
                    )}
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={handleSaveSnapshot}
                className="ml-auto inline-flex items-center gap-1 rounded-full border border-teal-300/55 bg-teal-400/15 px-3 py-1.5 min-h-[36px] text-[11px] font-bold text-teal-100 hover:bg-teal-400/25 active:scale-95 transition"
              >
                <Download className="w-3.5 h-3.5" />
                Save PNG
              </button>
            </div>

            {/* Inline Live Resize / Rotate / Opacity right next to the AR Viewport (only when Overlay is ON!) */}
            {showOverlay && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1.5 border-t border-white/10 text-[11px] text-slate-200">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-amber-200">
                      Size {Math.round(arTransform.scale * 100)}%
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={lockedForTracing}
                        onClick={() =>
                          setArTransform((p) => ({
                            ...p,
                            scale: clampArScale(p.scale - 0.1),
                          }))
                        }
                        aria-label="Decrease overlay size"
                        className="flex h-6 w-6 items-center justify-center rounded-md border border-white/15 bg-white/10 text-white active:scale-95 disabled:opacity-40"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        disabled={lockedForTracing}
                        onClick={() =>
                          setArTransform((p) => ({
                            ...p,
                            scale: clampArScale(p.scale + 0.1),
                          }))
                        }
                        aria-label="Increase overlay size"
                        className="flex h-6 w-6 items-center justify-center rounded-md border border-white/15 bg-white/10 text-white active:scale-95 disabled:opacity-40"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={0.25}
                    max={2.4}
                    step={0.05}
                    disabled={lockedForTracing}
                    value={arTransform.scale}
                    onChange={(e) =>
                      setArTransform((p) => ({
                        ...p,
                        scale: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-teal-300"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span>Rotate {arTransform.rotation}°</span>
                    <button
                      type="button"
                      onClick={() => setArTransform(DEFAULT_AR_TRANSFORM)}
                      className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-teal-300 hover:underline"
                    >
                      <RotateCw className="w-2.5 h-2.5" /> Reset
                    </button>
                  </div>
                  <input
                    type="range"
                    min={-180}
                    max={180}
                    step={5}
                    disabled={lockedForTracing}
                    value={arTransform.rotation}
                    onChange={(e) =>
                      setArTransform((p) => ({
                        ...p,
                        rotation: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-amber-300"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span>Opacity</span>
                    <span className="font-semibold text-amber-200">
                      {Math.round(arTransform.opacity * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.15}
                    max={1}
                    step={0.05}
                    value={arTransform.opacity}
                    onChange={(e) =>
                      setArTransform((p) => ({
                        ...p,
                        opacity: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-pink-400"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Compact Title + Collapsible Stitches on Mobile (Always visible on Desktop) */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs sm:text-sm font-bold text-white truncate">
                  {arOption.title}{" "}
                  <span className="text-amber-300/80 font-normal">
                    · {activePalette.name}
                  </span>
                </h3>
                <button
                  type="button"
                  onClick={() => setShowMobileStitches((v) => !v)}
                  className="lg:hidden shrink-0 inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[10px] font-semibold text-amber-200"
                >
                  Stitches ({arOption.layers.length})
                  {showMobileStitches ? (
                    <ChevronUp className="w-3 h-3" />
                  ) : (
                    <ChevronDown className="w-3 h-3" />
                  )}
                </button>
              </div>
              <div
                className={`mt-1.5 flex-wrap gap-1.5 ${
                  showMobileStitches ? "flex" : "hidden lg:flex"
                }`}
              >
                {arOption.layers.map((layer) => {
                  const s = getStitchById(layer.stitchId);
                  const isHov = hoveredStitchId === layer.stitchId;
                  return (
                    <button
                      key={layer.layerId}
                      type="button"
                      onMouseEnter={() => setHoveredStitchId(layer.stitchId)}
                      onMouseLeave={() => setHoveredStitchId(null)}
                      onClick={() => onOpenStitchVideo(layer.stitchId)}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-medium transition ${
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

            {frozenImageUrl && (
              <button
                type="button"
                onClick={() => startCamera(facingMode)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-semibold text-slate-100 hover:border-amber-300/60 transition"
              >
                <RefreshCw className="w-3.5 h-3.5 text-teal-300" />
                Back to Live Camera
              </button>
            )}
          </div>

          {snapshotNotice && (
            <p className="text-xs font-semibold text-emerald-300">
              ✓ {snapshotNotice}
            </p>
          )}
        </section>
      </div>
    </div>
  );
};
