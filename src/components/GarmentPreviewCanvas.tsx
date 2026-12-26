"use client";

import React, { useId, useRef, useState } from "react";
import { Maximize2 } from "lucide-react";
import { getFabricById } from "@/data/palettes";
import { getGarmentById } from "@/data/garments";
import { getStitchById } from "@/data/stitches";
import {
  EmbroideryOption,
  PhotoPlacementTransform,
  PlacementGeometry,
} from "@/types/embroidery";
import { EmbroideryArtworkSvg } from "@/components/EmbroideryArtworkSvg";
import { InteractiveAiSvg } from "@/components/InteractiveAiSvg";

export interface GarmentEmbroideryTransform {
  /** Horizontal offset in % of garment canvas (-40..+40) */
  dx: number;
  /** Vertical offset in % of garment canvas (-40..+40) */
  dy: number;
  /** Scale multiplier (0.45..1.75) */
  scale: number;
  /** Rotation in degrees (-180..180) */
  rotation: number;
}

export const DEFAULT_GARMENT_TRANSFORM: GarmentEmbroideryTransform = {
  dx: 0,
  dy: 0,
  scale: 1,
  rotation: 0,
};

interface GarmentPreviewCanvasProps {
  garmentId: string;
  placementId: string;
  fabricId: string;
  option: EmbroideryOption;
  customPhotoDataUrl?: string | null;
  photoTransform?: PhotoPlacementTransform;
  onPhotoTransformChange?: (next: PhotoPlacementTransform) => void;
  interactivePhoto?: boolean;
  embroideryTransform?: GarmentEmbroideryTransform;
  onEmbroideryTransformChange?: (next: GarmentEmbroideryTransform) => void;
  highlightedStitchId?: string | null;
  highlightedLayerId?: string | null;
  onHoverStitch?: (stitchId: string | null) => void;
  onSelectStitch?: (stitchId: string) => void;
  completedLayerIds?: string[];
  compact?: boolean;
}

/**
 * Full Blank Studio Garment Mockup (ZERO pre-baked embroidery!)
 * Shows the complete garment on a realistic studio flat-lay backdrop with woven fabric texture,
 * 3D drapery shadows, collar/neckline depth, seams, and buttons — ready for LIVE embroidery overlay.
 */
function BlankStudioGarmentSvg({
  garmentId,
  fabricHex,
  secondaryHex,
}: {
  garmentId: string;
  fabricHex: string;
  secondaryHex: string;
}) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, "");
  const fabricGradId = `blankFabric-${uid}`;
  const sheenGradId = `blankSheen-${uid}`;
  const weaveId = `blankWeave-${uid}`;
  const shadowId = `blankShadow-${uid}`;
  const studioBgId = `studioBg-${uid}`;

  const isLight = fabricHex.toLowerCase() === "#f4efe6";
  const seamStroke = isLight
    ? "rgba(130, 108, 78, 0.42)"
    : "rgba(255, 255, 255, 0.24)";
  const innerNeckFill = isLight ? "#D7CEBE" : "#0A0812";
  const foldDark = isLight ? "rgba(95, 78, 54, 0.16)" : "rgba(0, 0, 0, 0.34)";
  const foldLight = isLight
    ? "rgba(255, 255, 255, 0.52)"
    : "rgba(255, 255, 255, 0.1)";

  return (
    <svg
      viewBox="0 0 480 300"
      className="w-full h-full select-none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`Blank ${garmentId} studio reference`}
    >
      <defs>
        {/* Soft studio tabletop backdrop matching dark luxury atelier */}
        <radialGradient id={studioBgId} cx="50%" cy="46%" r="65%">
          <stop offset="0%" stopColor={isLight ? "#2A273D" : "#35314B"} />
          <stop offset="65%" stopColor="#1D1B30" />
          <stop offset="100%" stopColor="#121022" />
        </radialGradient>

        {/* Realistic woven garment fabric base gradient */}
        <linearGradient id={fabricGradId} x1="15%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor={fabricHex} />
          <stop offset="55%" stopColor={fabricHex} />
          <stop offset="100%" stopColor={secondaryHex} />
        </linearGradient>

        {/* Soft 3D cylindrical torso lighting sheen */}
        <linearGradient id={sheenGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={foldDark} />
          <stop offset="28%" stopColor={foldLight} />
          <stop offset="52%" stopColor="rgba(255,255,255,0)" />
          <stop offset="76%" stopColor={foldLight} />
          <stop offset="100%" stopColor={foldDark} />
        </linearGradient>

        {/* Fine woven textile grain */}
        <pattern
          id={weaveId}
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform={
            garmentId === "denim-jacket" ? "rotate(45)" : undefined
          }
        >
          <path
            d="M 0 2.5 L 5 2.5 M 2.5 0 L 2.5 5"
            stroke={
              isLight ? "rgba(60,45,25,0.055)" : "rgba(255,255,255,0.055)"
            }
            strokeWidth="0.65"
          />
        </pattern>

        {/* Realistic garment drop shadow on studio table */}
        <filter id={shadowId} x="-18%" y="-15%" width="136%" height="136%">
          <feDropShadow
            dx="0"
            dy="10"
            stdDeviation="10"
            floodColor="#05040C"
            floodOpacity="0.62"
          />
        </filter>
      </defs>

      {/* Studio tabletop */}
      <rect width="480" height="300" fill={`url(#${studioBgId})`} />

      {/* 1. FULL BLANK KURTA (Full silhouette: Mandarin notch neckline, placket, 3/4 sleeves, side slits, hem — ZERO pre-baked embroidery) */}
      {garmentId === "kurta" && (
        <g filter={`url(#${shadowId})`}>
          {/* Inner back neckline shadow */}
          <path
            d="M 196 14 Q 240 42 284 14 Q 240 26 196 14 Z"
            fill={innerNeckFill}
          />
          {/* Full Blank Kurta Silhouette */}
          <path
            d="M 194 14 Q 240 46 286 14 L 336 30 L 404 166 L 368 178 L 332 96 L 344 288 L 136 288 L 148 96 L 112 178 L 76 166 L 144 30 Z"
            fill={`url(#${fabricGradId})`}
            stroke={seamStroke}
            strokeWidth="1.35"
          />
          {/* Woven textile grain + 3D lighting */}
          <path
            d="M 194 14 Q 240 46 286 14 L 336 30 L 404 166 L 368 178 L 332 96 L 344 288 L 136 288 L 148 96 L 112 178 L 76 166 L 144 30 Z"
            fill={`url(#${weaveId})`}
          />
          <path
            d="M 194 14 Q 240 46 286 14 L 336 30 L 404 166 L 368 178 L 332 96 L 344 288 L 136 288 L 148 96 L 112 178 L 76 166 L 144 30 Z"
            fill={`url(#${sheenGradId})`}
            opacity="0.72"
          />
          {/* Realistic neckline piping & plain V-slit placket */}
          <path
            d="M 194 14 Q 240 48 286 14"
            fill="none"
            stroke={seamStroke}
            strokeWidth="2.4"
          />
          <path
            d="M 240 32 L 240 96"
            stroke={seamStroke}
            strokeWidth="1.6"
          />
          <path
            d="M 233 34 L 233 96 L 247 96 L 247 34"
            fill="none"
            stroke={seamStroke}
            strokeWidth="0.9"
            strokeDasharray="3 2"
          />
          {/* Subtle fabric-matched placket buttons */}
          <circle cx="240" cy="54" r="2.2" fill={secondaryHex} stroke={seamStroke} strokeWidth="0.9" />
          <circle cx="240" cy="74" r="2.2" fill={secondaryHex} stroke={seamStroke} strokeWidth="0.9" />
          {/* Sleeve armhole seams & cuff hems */}
          <path
            d="M 148 96 Q 142 62 144 32"
            fill="none"
            stroke={seamStroke}
            strokeWidth="1"
          />
          <path
            d="M 332 96 Q 338 62 336 32"
            fill="none"
            stroke={seamStroke}
            strokeWidth="1"
          />
          <line
            x1="80"
            y1="160"
            x2="114"
            y2="171"
            stroke={seamStroke}
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
          <line
            x1="400"
            y1="160"
            x2="366"
            y2="171"
            stroke={seamStroke}
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
          {/* Soft drapery folds down torso */}
          <path
            d="M 170 144 Q 176 218 162 286"
            fill="none"
            stroke={foldDark}
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.4"
          />
          <path
            d="M 310 144 Q 304 218 318 286"
            fill="none"
            stroke={foldDark}
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.4"
          />
          {/* Bottom kurta hem stitch & side slits */}
          <line
            x1="138"
            y1="279"
            x2="342"
            y2="279"
            stroke={seamStroke}
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <line x1="138" y1="242" x2="136" y2="288" stroke={seamStroke} strokeWidth="1.2" />
          <line x1="342" y1="242" x2="344" y2="288" stroke={seamStroke} strokeWidth="1.2" />
        </g>
      )}

      {/* 1B. FULL BLANK A-LINE EVENING DRESS (Sweetheart/scoop bodice, cap sleeves, cinched waist, flowing pleated skirt — ZERO pre-baked embroidery) */}
      {garmentId === "dress" && (
        <g filter={`url(#${shadowId})`}>
          {/* Inner back neckline shadow */}
          <path
            d="M 204 20 Q 240 44 276 20 Q 240 28 204 20 Z"
            fill={innerNeckFill}
          />
          {/* Full Blank A-Line Dress Silhouette */}
          <path
            d="M 202 20 Q 240 50 278 20 L 306 28 L 324 68 L 298 78 L 288 58 L 284 128 L 348 278 Q 294 290 240 290 Q 186 290 132 278 L 196 128 L 192 58 L 182 78 L 156 68 L 174 28 Z"
            fill={`url(#${fabricGradId})`}
            stroke={seamStroke}
            strokeWidth="1.35"
          />
          {/* Woven fabric grain + 3D lighting */}
          <path
            d="M 202 20 Q 240 50 278 20 L 306 28 L 324 68 L 298 78 L 288 58 L 284 128 L 348 278 Q 294 290 240 290 Q 186 290 132 278 L 196 128 L 192 58 L 182 78 L 156 68 L 174 28 Z"
            fill={`url(#${weaveId})`}
          />
          <path
            d="M 202 20 Q 240 50 278 20 L 306 28 L 324 68 L 298 78 L 288 58 L 284 128 L 348 278 Q 294 290 240 290 Q 186 290 132 278 L 196 128 L 192 58 L 182 78 L 156 68 L 174 28 Z"
            fill={`url(#${sheenGradId})`}
            opacity="0.72"
          />
          {/* Sweetheart neckline piping */}
          <path
            d="M 202 20 Q 222 46 240 42 Q 258 46 278 20"
            fill="none"
            stroke={seamStroke}
            strokeWidth="2.2"
          />
          {/* Bodice princess darts */}
          <path
            d="M 212 46 Q 218 86 212 128"
            fill="none"
            stroke={seamStroke}
            strokeWidth="0.95"
            strokeDasharray="3 2.5"
          />
          <path
            d="M 268 46 Q 262 86 268 128"
            fill="none"
            stroke={seamStroke}
            strokeWidth="0.95"
            strokeDasharray="3 2.5"
          />
          {/* Cinched waist seam & subtle sash band */}
          <path
            d="M 196 128 Q 240 135 284 128"
            fill="none"
            stroke={seamStroke}
            strokeWidth="2"
          />
          <path
            d="M 195 133 Q 240 140 285 133"
            fill="none"
            stroke={seamStroke}
            strokeWidth="0.9"
            strokeDasharray="4 2.5"
          />
          {/* Flowing skirt drapery folds */}
          <path
            d="M 216 135 Q 198 206 168 282"
            fill="none"
            stroke={foldDark}
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.42"
          />
          <path
            d="M 240 138 Q 240 212 240 288"
            fill="none"
            stroke={foldLight}
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.35"
          />
          <path
            d="M 264 135 Q 282 206 312 282"
            fill="none"
            stroke={foldDark}
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.42"
          />
          {/* Curved skirt bottom hem stitch */}
          <path
            d="M 136 272 Q 240 286 344 272"
            fill="none"
            stroke={seamStroke}
            strokeWidth="1.1"
            strokeDasharray="4 3"
          />
        </g>
      )}

      {/* 2. FULL BLANK DENIM JACKET (Collar, yoke, panel seams, sleeves, brass rivets — ZERO pre-baked embroidery) */}
      {garmentId === "denim-jacket" && (
        <g filter={`url(#${shadowId})`}>
          {/* Full Denim Jacket Silhouette */}
          <path
            d="M 186 24 L 294 24 L 344 40 L 404 190 L 364 202 L 334 114 L 344 282 L 136 282 L 146 114 L 116 202 L 76 190 L 136 40 Z"
            fill={`url(#${fabricGradId})`}
            stroke={seamStroke}
            strokeWidth="1.4"
          />
          <path
            d="M 186 24 L 294 24 L 344 40 L 404 190 L 364 202 L 334 114 L 344 282 L 136 282 L 146 114 L 116 202 L 76 190 L 136 40 Z"
            fill={`url(#${weaveId})`}
          />
          <path
            d="M 186 24 L 294 24 L 344 40 L 404 190 L 364 202 L 334 114 L 344 282 L 136 282 L 146 114 L 116 202 L 76 190 L 136 40 Z"
            fill={`url(#${sheenGradId})`}
            opacity="0.65"
          />
          {/* Folded denim collar */}
          <path
            d="M 182 24 Q 240 46 298 24 L 286 12 Q 240 26 194 12 Z"
            fill={secondaryHex}
            stroke={seamStroke}
            strokeWidth="1.3"
          />
          {/* Iconic copper-gold denim topstitching: yoke, vertical panel seams, waistband */}
          <line
            x1="142"
            y1="82"
            x2="338"
            y2="82"
            stroke="#DFAA56"
            strokeOpacity="0.62"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
          <line
            x1="184"
            y1="82"
            x2="174"
            y2="262"
            stroke="#DFAA56"
            strokeOpacity="0.52"
            strokeWidth="1.3"
            strokeDasharray="4 3"
          />
          <line
            x1="296"
            y1="82"
            x2="306"
            y2="262"
            stroke="#DFAA56"
            strokeOpacity="0.52"
            strokeWidth="1.3"
            strokeDasharray="4 3"
          />
          <line
            x1="136"
            y1="262"
            x2="344"
            y2="262"
            stroke="#DFAA56"
            strokeOpacity="0.58"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          {/* Waistband brass rivets */}
          <circle cx="174" cy="272" r="3" fill="#D4AF37" stroke="#5A420E" strokeWidth="0.9" />
          <circle cx="306" cy="272" r="3" fill="#D4AF37" stroke="#5A420E" strokeWidth="0.9" />
        </g>
      )}

      {/* 3. FULL BLANK DRAPED SAREE (Flowing pleated silk pallu + plain woven zari selvedge border) */}
      {garmentId === "saree" && (
        <g filter={`url(#${shadowId})`}>
          <path
            d="M 62 22 C 180 10, 304 30, 418 18 L 436 278 C 316 290, 174 268, 48 280 Z"
            fill={`url(#${fabricGradId})`}
            stroke={seamStroke}
            strokeWidth="1.4"
          />
          <path
            d="M 62 22 C 180 10, 304 30, 418 18 L 436 278 C 316 290, 174 268, 48 280 Z"
            fill={`url(#${weaveId})`}
          />
          <path
            d="M 62 22 C 180 10, 304 30, 418 18 L 436 278 C 316 290, 174 268, 48 280 Z"
            fill={`url(#${sheenGradId})`}
            opacity="0.7"
          />
          {/* Graceful draped silk pleats */}
          <path
            d="M 136 20 C 122 116, 148 196, 124 276"
            fill="none"
            stroke={foldLight}
            strokeWidth="11"
          />
          <path
            d="M 244 22 C 230 116, 256 198, 238 278"
            fill="none"
            stroke={foldDark}
            strokeWidth="11"
            opacity="0.52"
          />
          <path
            d="M 352 22 C 340 116, 364 198, 346 278"
            fill="none"
            stroke={foldLight}
            strokeWidth="9"
          />
          {/* Subtle woven gold selvedge hem */}
          <line
            x1="54"
            y1="262"
            x2="432"
            y2="260"
            stroke="rgba(235, 198, 108, 0.55)"
            strokeWidth="3.5"
          />
        </g>
      )}

      {/* 4. FULL BLANK TOTE BAG (Complete blank canvas/linen tote with woven handles — ZERO pre-baked embroidery) */}
      {garmentId === "dress-tote" && (
        <g filter={`url(#${shadowId})`}>
          {/* Back & front woven handles */}
          <path
            d="M 186 88 L 186 42 C 186 18, 294 18, 294 42 L 294 88"
            fill="none"
            stroke={secondaryHex}
            strokeWidth="15"
            strokeLinecap="round"
          />
          <path
            d="M 186 88 L 186 42 C 186 18, 294 18, 294 42 L 294 88"
            fill="none"
            stroke={fabricHex}
            strokeWidth="10.5"
            strokeLinecap="round"
          />
          <path
            d="M 186 88 L 186 42 C 186 18, 294 18, 294 42 L 294 88"
            fill="none"
            stroke={seamStroke}
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          {/* Main Tote Bag Body */}
          <path
            d="M 122 82 L 358 82 L 346 276 Q 345 288 332 288 L 148 288 Q 135 288 134 276 Z"
            fill={`url(#${fabricGradId})`}
            stroke={seamStroke}
            strokeWidth="1.4"
          />
          <path
            d="M 122 82 L 358 82 L 346 276 Q 345 288 332 288 L 148 288 Q 135 288 134 276 Z"
            fill={`url(#${weaveId})`}
          />
          <path
            d="M 122 82 L 358 82 L 346 276 Q 345 288 332 288 L 148 288 Q 135 288 134 276 Z"
            fill={`url(#${sheenGradId})`}
            opacity="0.68"
          />
          {/* Top rim double-stitched hem & handle anchor boxes */}
          <line
            x1="124"
            y1="96"
            x2="356"
            y2="96"
            stroke={seamStroke}
            strokeWidth="1.1"
            strokeDasharray="4 2.5"
          />
          <rect
            x="179"
            y="84"
            width="14"
            height="14"
            fill="none"
            stroke={seamStroke}
            strokeWidth="1"
          />
          <rect
            x="287"
            y="84"
            width="14"
            height="14"
            fill="none"
            stroke={seamStroke}
            strokeWidth="1"
          />
        </g>
      )}

      {/* 5. FULL BLANK DESIGNER BLOUSE BACK */}
      {garmentId === "blouse" && (
        <g filter={`url(#${shadowId})`}>
          <path
            d="M 184 24 L 208 24 Q 240 128 272 24 L 296 24 L 352 64 L 336 138 L 308 118 L 314 266 L 166 266 L 172 118 L 144 138 L 128 64 Z"
            fill={`url(#${fabricGradId})`}
            stroke={seamStroke}
            strokeWidth="1.4"
          />
          <path
            d="M 184 24 L 208 24 Q 240 128 272 24 L 296 24 L 352 64 L 336 138 L 308 118 L 314 266 L 166 266 L 172 118 L 144 138 L 128 64 Z"
            fill={`url(#${weaveId})`}
          />
          <path
            d="M 208 24 Q 240 130 272 24"
            fill="none"
            stroke="rgba(245, 208, 97, 0.55)"
            strokeWidth="2.2"
          />
          <path
            d="M 206 52 Q 240 64 274 52"
            fill="none"
            stroke="#F5D061"
            strokeWidth="1.6"
            strokeDasharray="3 2"
          />
        </g>
      )}

      {/* 6. FULL BLANK SHIRT / COLLAR */}
      {garmentId === "shirt-collar" && (
        <g filter={`url(#${shadowId})`}>
          <path
            d="M 196 24 L 284 24 L 328 44 L 368 134 L 330 150 L 310 106 L 316 282 L 164 282 L 170 106 L 150 150 L 112 134 L 152 44 Z"
            fill={`url(#${fabricGradId})`}
            stroke={seamStroke}
            strokeWidth="1.4"
          />
          <path
            d="M 196 24 L 284 24 L 328 44 L 368 134 L 330 150 L 310 106 L 316 282 L 164 282 L 170 106 L 150 150 L 112 134 L 152 44 Z"
            fill={`url(#${weaveId})`}
          />
          <path
            d="M 196 24 L 240 58 L 206 94 L 180 46 Z"
            fill={secondaryHex}
            stroke={seamStroke}
            strokeWidth="1.2"
          />
          <path
            d="M 284 24 L 240 58 L 274 94 L 300 46 Z"
            fill={secondaryHex}
            stroke={seamStroke}
            strokeWidth="1.2"
          />
          <line
            x1="240"
            y1="58"
            x2="240"
            y2="282"
            stroke={seamStroke}
            strokeWidth="1.2"
          />
        </g>
      )}
    </svg>
  );
}

/**
 * Exact normalized bounding box (left/top/width/height %) where LIVE embroidery sits
 * on each full blank garment for every placement zone!
 */
function getEmbroideryPlacementBox(
  garmentId: string,
  placementId: string,
  geometry: PlacementGeometry,
  isAiSvg: boolean
): { left: string; top: string; width: string; height: string } {
  if (garmentId === "kurta") {
    if (placementId === "kurta-hem" || geometry === "border") {
      return { left: "29.5%", top: "65%", width: "41%", height: "26%" };
    }
    if (placementId === "kurta-chest" || isAiSvg) {
      return { left: "31%", top: "22%", width: "38%", height: "54%" };
    }
    // Neckline yoke — framed neatly around the blank Kurta V-placket
    return { left: "30.5%", top: "9%", width: "39%", height: "48%" };
  }

  if (garmentId === "dress") {
    if (placementId === "dress-skirt-hem" || geometry === "border") {
      return { left: "32%", top: "53%", width: "36%", height: "38%" };
    }
    if (placementId === "dress-full-front") {
      // Positioned cleanly across the wide flowing skirt panel so every motif stays inside the dress fabric
      return { left: "33%", top: "45%", width: "34%", height: "44%" };
    }
    // Bodice Center — framed neatly inside the fitted blank Dress bodice
    return { left: "39.5%", top: "14%", width: "21%", height: "28%" };
  }

  if (garmentId === "denim-jacket") {
    if (placementId === "jacket-yoke" && !isAiSvg) {
      return { left: "30%", top: "13%", width: "40%", height: "38%" };
    }
    // Back Statement Panel — centered cleanly between the denim seams
    return { left: "31%", top: "28%", width: "38%", height: "55%" };
  }

  if (garmentId === "saree") {
    if (placementId === "saree-pallu-medallion" || isAiSvg) {
      return { left: "25%", top: "13%", width: "50%", height: "64%" };
    }
    // Running Border along the lower saree drape
    return { left: "13%", top: "53%", width: "74%", height: "33%" };
  }

  if (garmentId === "dress-tote") {
    // Centered cleanly on the blank Tote Bag body
    return { left: "29%", top: "33%", width: "42%", height: "54%" };
  }

  if (garmentId === "blouse") {
    if (placementId === "blouse-waist-border" || geometry === "border") {
      return { left: "34%", top: "62%", width: "32%", height: "24%" };
    }
    return { left: "34%", top: "16%", width: "32%", height: "46%" };
  }

  if (garmentId === "shirt-collar") {
    if (placementId === "shirt-collar-tips" && !isAiSvg) {
      return { left: "36%", top: "10%", width: "28%", height: "30%" };
    }
    return { left: "35%", top: "32%", width: "30%", height: "44%" };
  }

  return { left: "31%", top: "22%", width: "38%", height: "52%" };
}

export const GarmentPreviewCanvas: React.FC<GarmentPreviewCanvasProps> = ({
  garmentId,
  placementId,
  fabricId,
  option,
  customPhotoDataUrl,
  photoTransform = { x: 50, y: 48, scale: 0.92, rotation: 0, opacity: 0.96 },
  onPhotoTransformChange,
  interactivePhoto = false,
  embroideryTransform = DEFAULT_GARMENT_TRANSFORM,
  onEmbroideryTransformChange,
  highlightedStitchId,
  highlightedLayerId,
  onHoverStitch,
  onSelectStitch,
  completedLayerIds,
  compact = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);

  const dragOriginRef = useRef<{
    clientX: number;
    clientY: number;
    startDx: number;
    startDy: number;
    moved: boolean;
  } | null>(null);

  const resizeOriginRef = useRef<{
    centerX: number;
    centerY: number;
    startDist: number;
    startScale: number;
    startAngle: number;
    startRotation: number;
  } | null>(null);

  // Two-finger pinch-to-zoom & twist-to-rotate tracker
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(
    new Map()
  );
  const pinchOriginRef = useRef<{
    startDist: number;
    startAngle: number;
    startScale: number;
    startRotation: number;
  } | null>(null);

  const garment = getGarmentById(garmentId);
  const placement =
    garment.placements.find((p) => p.id === placementId) ??
    garment.placements[0];
  const fabric = getFabricById(fabricId);

  const clampScale = (v: number) =>
    Math.max(0.35, Math.min(2.2, Math.round(v * 100) / 100));

  const normalizeAngle = (deg: number) => {
    let a = ((deg + 180) % 360 + 360) % 360 - 180;
    return Math.round(a);
  };

  // Multi-touch Pinch-to-Zoom on the garment canvas (works on every pattern, stitch, AI design & uploaded photo!)
  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const canEdit = customPhotoDataUrl
      ? interactivePhoto && Boolean(onPhotoTransformChange)
      : Boolean(onEmbroideryTransformChange);
    if (!canEdit) return;

    activePointersRef.current.set(e.pointerId, {
      x: e.clientX,
      y: e.clientY,
    });

    if (activePointersRef.current.size === 2) {
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.max(12, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
      const angle =
        (Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x) * 180) / Math.PI;
      dragOriginRef.current = null;
      setDragging(false);
      pinchOriginRef.current = {
        startDist: dist,
        startAngle: angle,
        startScale: customPhotoDataUrl
          ? photoTransform.scale
          : embroideryTransform.scale,
        startRotation: customPhotoDataUrl
          ? photoTransform.rotation
          : embroideryTransform.rotation,
      };
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!activePointersRef.current.has(e.pointerId)) return;
    activePointersRef.current.set(e.pointerId, {
      x: e.clientX,
      y: e.clientY,
    });

    if (activePointersRef.current.size === 2 && pinchOriginRef.current) {
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.max(12, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
      const angle =
        (Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x) * 180) / Math.PI;
      const ratio = dist / pinchOriginRef.current.startDist;
      const nextScale = clampScale(pinchOriginRef.current.startScale * ratio);
      const deltaAngle = angle - pinchOriginRef.current.startAngle;
      const nextRot = normalizeAngle(
        pinchOriginRef.current.startRotation + deltaAngle
      );

      if (customPhotoDataUrl && onPhotoTransformChange) {
        onPhotoTransformChange({
          ...photoTransform,
          scale: nextScale,
          rotation: nextRot,
        });
      } else if (onEmbroideryTransformChange) {
        onEmbroideryTransformChange({
          ...embroideryTransform,
          scale: nextScale,
          rotation: nextRot,
        });
      }
    }
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    activePointersRef.current.delete(e.pointerId);
    if (activePointersRef.current.size < 2) {
      pinchOriginRef.current = null;
    }
  };

  // 1-Finger Draggable Corner Resize Handle (works in One-Handed Mode too!)
  const handleResizePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const canEdit = customPhotoDataUrl
      ? interactivePhoto && Boolean(onPhotoTransformChange)
      : Boolean(onEmbroideryTransformChange);
    if (!canEdit || !overlayRef.current) return;

    const rect = overlayRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const startDist = Math.max(16, Math.hypot(e.clientX - centerX, e.clientY - centerY));
    const startAngle =
      (Math.atan2(e.clientY - centerY, e.clientX - centerX) * 180) / Math.PI;

    resizeOriginRef.current = {
      centerX,
      centerY,
      startDist,
      startScale: customPhotoDataUrl
        ? photoTransform.scale
        : embroideryTransform.scale,
      startAngle,
      startRotation: customPhotoDataUrl
        ? photoTransform.rotation
        : embroideryTransform.rotation,
    };
    setResizing(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleResizePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!resizeOriginRef.current) return;
    e.stopPropagation();
    const curDist = Math.max(
      14,
      Math.hypot(
        e.clientX - resizeOriginRef.current.centerX,
        e.clientY - resizeOriginRef.current.centerY
      )
    );
    const ratio = curDist / resizeOriginRef.current.startDist;
    const nextScale = clampScale(resizeOriginRef.current.startScale * ratio);

    if (customPhotoDataUrl && onPhotoTransformChange) {
      onPhotoTransformChange({
        ...photoTransform,
        scale: nextScale,
      });
    } else if (onEmbroideryTransformChange) {
      onEmbroideryTransformChange({
        ...embroideryTransform,
        scale: nextScale,
      });
    }
  };

  const handleResizePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    resizeOriginRef.current = null;
    setResizing(false);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointersRef.current.size >= 1) return; // second finger starts pinch
    if (customPhotoDataUrl) {
      if (!interactivePhoto || !onPhotoTransformChange) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
      return;
    }
    if (!onEmbroideryTransformChange) return;
    // Do NOT trigger React state re-render or pointer capture on pointerDown so normal clicks
    // land cleanly on inner [data-stitch] SVG shapes and open the Stitch Video modal!
    dragOriginRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      startDx: embroideryTransform.dx,
      startDy: embroideryTransform.dy,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pinchOriginRef.current || resizeOriginRef.current) return;
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();

    if (customPhotoDataUrl && dragging && onPhotoTransformChange) {
      const xPct = Math.max(
        10,
        Math.min(90, ((e.clientX - rect.left) / rect.width) * 100)
      );
      const yPct = Math.max(
        10,
        Math.min(90, ((e.clientY - rect.top) / rect.height) * 100)
      );
      onPhotoTransformChange({
        ...photoTransform,
        x: Math.round(xPct),
        y: Math.round(yPct),
      });
      return;
    }

    if (onEmbroideryTransformChange && dragOriginRef.current) {
      const deltaPxX = e.clientX - dragOriginRef.current.clientX;
      const deltaPxY = e.clientY - dragOriginRef.current.clientY;
      if (!dragOriginRef.current.moved && Math.hypot(deltaPxX, deltaPxY) >= 4) {
        dragOriginRef.current.moved = true;
        setDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // ignore if pointer already released
        }
      }
      if (!dragOriginRef.current.moved) return;
      const deltaPctX = (deltaPxX / rect.width) * 100;
      const deltaPctY = (deltaPxY / rect.height) * 100;
      const nextDx = Math.max(
        -42,
        Math.min(42, Math.round((dragOriginRef.current.startDx + deltaPctX) * 10) / 10)
      );
      const nextDy = Math.max(
        -42,
        Math.min(42, Math.round((dragOriginRef.current.startDy + deltaPctY) * 10) / 10)
      );
      onEmbroideryTransformChange({
        ...embroideryTransform,
        dx: nextDx,
        dy: nextDy,
      });
    }
  };

  const handlePointerUp = () => {
    const wasMoved = Boolean(dragOriginRef.current?.moved);
    setDragging(false);
    if (!wasMoved) {
      dragOriginRef.current = null;
      return;
    }
    // Keep `moved` flag briefly so click event fired right after drag ignores accidental video open
    setTimeout(() => {
      dragOriginRef.current = null;
    }, 80);
  };

  const safeSelectStitch = (sid: string) => {
    if (dragOriginRef.current?.moved) return;
    onSelectStitch?.(sid);
  };

  const frameAspect = compact ? "aspect-[16/10]" : "aspect-[16/11]";
  const hasInteractiveAiSvg = Boolean(
    option.aiConceptSvg ||
      option.aiConceptImage?.startsWith("data:image/svg+xml")
  );
  const hoveredStitchDef = highlightedStitchId
    ? getStitchById(highlightedStitchId)
    : null;

  // Custom Uploaded Blank/Real Clothing Photo Mode
  if (customPhotoDataUrl) {
    return (
      <div
        ref={containerRef}
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        className={`relative w-full overflow-hidden rounded-xl bg-[#110f1e] border border-white/15 select-none shadow-inner ${
          interactivePhoto ? "touch-none" : ""
        } ${frameAspect}`}
      >
        <img
          src={customPhotoDataUrl}
          alt="Uploaded clothing preview"
          className="w-full h-full object-cover"
          draggable={false}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

        {/* Draggable / Resizable / Rotatable Live Embroidery Artwork Overlay */}
        <div
          ref={overlayRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          style={{
            left: `${photoTransform.x}%`,
            top: `${photoTransform.y}%`,
            width: `${Math.round(58 * photoTransform.scale)}%`,
            transform: `translate(-50%, -50%) rotate(${photoTransform.rotation}deg)`,
            opacity: photoTransform.opacity,
          }}
          className={`absolute transition-shadow ${
            interactivePhoto
              ? dragging || resizing
                ? "touch-none cursor-grabbing ring-2 ring-amber-300 rounded-2xl bg-black/15"
                : "touch-none cursor-grab ring-1 ring-amber-300/45 hover:ring-2 hover:ring-amber-300/80 rounded-2xl"
              : ""
          }`}
        >
          {hasInteractiveAiSvg ? (
            <InteractiveAiSvg
              option={option}
              highlightedStitchId={highlightedStitchId}
              highlightedLayerId={highlightedLayerId}
              onHoverStitch={onHoverStitch}
              onSelectStitch={onSelectStitch}
            />
          ) : (
            <EmbroideryArtworkSvg
              option={option}
              highlightedStitchId={highlightedStitchId}
              highlightedLayerId={highlightedLayerId}
              onHoverStitch={onHoverStitch}
              onSelectStitch={onSelectStitch}
              completedLayerIds={completedLayerIds}
            />
          )}

          {/* Direct On-Screen Corner Resize Handle */}
          {interactivePhoto && onPhotoTransformChange && (
            <button
              type="button"
              onPointerDown={handleResizePointerDown}
              onPointerMove={handleResizePointerMove}
              onPointerUp={handleResizePointerUp}
              onClick={(e) => e.stopPropagation()}
              title="Drag corner to resize embroidery"
              aria-label="Drag to resize embroidery"
              className="touch-none absolute -bottom-2.5 -right-2.5 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-amber-200 bg-[#1a1630]/95 text-amber-300 shadow-lg hover:bg-amber-300 hover:text-[#151120] active:scale-110 transition cursor-nwse-resize"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {hoveredStitchDef && (
          <div className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-amber-300/80 bg-[#141126]/90 px-3 py-1 text-[10px] font-semibold text-amber-100 shadow-lg backdrop-blur-md">
            <span
              className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle"
              style={{ backgroundColor: hoveredStitchDef.accentColor }}
            />
            {hoveredStitchDef.displayName} · Click to see how it&apos;s made ▶
          </div>
        )}

        {interactivePhoto && !compact && !hoveredStitchDef && (
          <div className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-black/70 border border-amber-300/50 px-3 py-1 text-[11px] font-medium text-amber-100 backdrop-blur-md">
            Drag embroidery to reposition on your clothing photo
          </div>
        )}
      </div>
    );
  }

  // Full Blank Studio Garment + Live Interactive Embroidery Overlay!
  const box = getEmbroideryPlacementBox(
    garment.id,
    placement.id,
    placement.geometry,
    hasInteractiveAiSvg
  );

  const canDragOnGarment = Boolean(onEmbroideryTransformChange);
  const baseLeftNum = parseFloat(box.left);
  const baseTopNum = parseFloat(box.top);
  const baseWidthNum = parseFloat(box.width);
  const baseHeightNum = parseFloat(box.height);
  const centerLeftPct = baseLeftNum + baseWidthNum / 2 + embroideryTransform.dx;
  const centerTopPct = baseTopNum + baseHeightNum / 2 + embroideryTransform.dy;
  const scaledWidthPct = baseWidthNum * embroideryTransform.scale;
  const scaledHeightPct = baseHeightNum * embroideryTransform.scale;

  return (
    <div
      ref={containerRef}
      onPointerDown={handleStagePointerDown}
      onPointerMove={handleStagePointerMove}
      onPointerUp={handleStagePointerUp}
      onPointerCancel={handleStagePointerUp}
      className={`relative w-full overflow-hidden rounded-xl border border-white/15 bg-[#151326] select-none shadow-inner ${
        canDragOnGarment ? "touch-none" : ""
      } ${frameAspect}`}
    >
      {/* 1. Blank Full Garment Reference (dynamically colored by Fabric Shade, ZERO pre-baked embroidery) */}
      <BlankStudioGarmentSvg
        garmentId={garment.id}
        fabricHex={fabric.hex}
        secondaryHex={fabric.secondaryHex}
      />

      {/* 2. LIVE Interactive, Draggable, Pinch- & Corner-Resizable Embroidery Design on the blank garment */}
      <div
        ref={overlayRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onClick={(e) => {
          // Prevent bubbling to outer card click when user is interacting directly with the embroidery
          if (canDragOnGarment) e.stopPropagation();
        }}
        style={{
          left: `${centerLeftPct.toFixed(1)}%`,
          top: `${centerTopPct.toFixed(1)}%`,
          width: `${scaledWidthPct.toFixed(1)}%`,
          height: `${scaledHeightPct.toFixed(1)}%`,
          transform: `translate(-50%, -50%) rotate(${embroideryTransform.rotation}deg)`,
          transformOrigin: "center center",
        }}
        className={`absolute flex items-center justify-center transition-shadow ${
          canDragOnGarment
            ? dragging || resizing
              ? "touch-none cursor-grabbing ring-2 ring-amber-300/90 rounded-2xl bg-black/10 z-10"
              : "touch-none cursor-grab ring-1 ring-amber-300/30 hover:ring-amber-300/65 rounded-2xl z-10"
            : ""
        }`}
      >
        {hasInteractiveAiSvg ? (
          <InteractiveAiSvg
            option={option}
            highlightedStitchId={highlightedStitchId}
            highlightedLayerId={highlightedLayerId}
            onHoverStitch={onHoverStitch}
            onSelectStitch={safeSelectStitch}
          />
        ) : option.aiConceptImage ? (
          <img
            src={option.aiConceptImage}
            alt={option.title}
            className="w-full h-full object-contain rounded-lg drop-shadow-lg"
            draggable={false}
          />
        ) : (
          <EmbroideryArtworkSvg
            option={option}
            highlightedStitchId={highlightedStitchId}
            highlightedLayerId={highlightedLayerId}
            onHoverStitch={onHoverStitch}
            onSelectStitch={safeSelectStitch}
            completedLayerIds={completedLayerIds}
          />
        )}

        {/* 1-Finger Draggable Golden Corner Resize Handle (works in One-Handed Mode & on every pattern!) */}
        {canDragOnGarment && (
          <button
            type="button"
            onPointerDown={handleResizePointerDown}
            onPointerMove={handleResizePointerMove}
            onPointerUp={handleResizePointerUp}
            onClick={(e) => e.stopPropagation()}
            title="Drag corner to resize embroidery on garment"
            aria-label="Drag to resize embroidery"
            className="touch-none absolute -bottom-2.5 -right-2.5 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-amber-200 bg-[#1a1630]/95 text-amber-300 shadow-lg hover:bg-amber-300 hover:text-[#151120] active:scale-110 transition cursor-nwse-resize"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Live Hover Stitch Marker Callout (works identically on Pattern, Manual & AI designs!) */}
      {hoveredStitchDef && (
        <div className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-full border border-amber-300/85 bg-[#141126]/92 px-3 py-1 text-[10px] font-semibold text-amber-100 shadow-lg backdrop-blur-md">
          <span
            className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle"
            style={{ backgroundColor: hoveredStitchDef.accentColor }}
          />
          {hoveredStitchDef.displayName} · Click to see how it&apos;s made ▶
        </div>
      )}

      {canDragOnGarment && !hoveredStitchDef && !compact && (
        <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 z-20 max-w-[92%] truncate rounded-full border border-amber-300/45 bg-[#141126]/80 px-3 py-1 text-[10px] font-medium text-amber-100/90 backdrop-blur-md">
          Drag embroidery · Tap any stitch for video
        </div>
      )}

      {/* Subtle studio vignette */}
      <div className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_0_28px_rgba(0,0,0,0.28)]" />
    </div>
  );
};
