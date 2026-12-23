"use client";

import React, { useId, useMemo } from "react";
import { EmbroideryOption } from "@/types/embroidery";

interface InteractiveAiSvgProps {
  option: EmbroideryOption;
  highlightedStitchId?: string | null;
  highlightedLayerId?: string | null;
  onHoverStitch?: (stitchId: string | null) => void;
  onSelectStitch?: (stitchId: string) => void;
  transferMode?: boolean;
  className?: string;
}

function decodeBase64Svg(dataUrl?: string): string | undefined {
  if (!dataUrl || !dataUrl.startsWith("data:image/svg+xml;base64,")) {
    return undefined;
  }
  try {
    const b64 = dataUrl.slice("data:image/svg+xml;base64,".length);
    if (typeof window !== "undefined" && typeof window.atob === "function") {
      // UTF-8 safe base64 decode
      const binary = window.atob(b64);
      const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      return new TextDecoder("utf-8").decode(bytes);
    }
    return Buffer.from(b64, "base64").toString("utf8");
  } catch {
    return undefined;
  }
}

function prepareInteractiveSvg(
  rawSvg: string,
  uid: string,
  validStitchIds: string[],
  transferMode = false
): string {
  // Defense-in-depth sanitization
  let svg = rawSvg
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "")
    .replace(/<(iframe|object|embed)[\s\S]*?>[\s\S]*?<\/\1>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");

  // In B&W Fabric Transfer mode, if an embedded raster art pattern provides a crisp pre-extracted
  // B&W tracing image (`data-tracing-href`), swap to it directly!
  if (transferMode) {
    svg = svg.replace(
      /<image\b([^>]*?)href="([^"]+)"([^>]*?)data-tracing-href="([^"]+)"([^>]*?)\/>/gi,
      (_m, pre: string, _origHref: string, mid: string, tracingHref: string, post: string) =>
        `<image${pre}href="${tracingHref}"${mid}${post}/>`
    );
  }

  // Ensure root <svg> scales cleanly to fill container
  svg = svg.replace(/<svg\b([^>]*)>/i, (_match, attrs: string) => {
    const cleaned = attrs
      .replace(/\swidth\s*=\s*("[^"]*"|'[^']*')/gi, "")
      .replace(/\sheight\s*=\s*("[^"]*"|'[^']*')/gi, "")
      .replace(/\sstyle\s*=\s*("[^"]*"|'[^']*')/gi, "");
    return `<svg${cleaned} width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style="display:block;width:100%;height:100%;">`;
  });

  // Scope internal <defs> IDs so all 4 inline AI SVGs on screen never collide
  const foundIds = [...svg.matchAll(/\sid\s*=\s*"([^"]+)"/gi)].map((m) => m[1]);
  for (const oldId of new Set(foundIds)) {
    const newId = `${oldId}-${uid}`;
    const escaped = oldId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    svg = svg
      .replace(new RegExp(`\\sid="${escaped}"`, "g"), ` id="${newId}"`)
      .replace(new RegExp(`url\\(#${escaped}\\)`, "g"), `url(#${newId})`)
      .replace(new RegExp(`href="#${escaped}"`, "g"), `href="#${newId}"`);
  }

  // Ensure every interactive group/shape has a valid data-stitch attribute
  const fallbackStitches =
    validStitchIds.length > 0 ? validStitchIds : ["satin", "french-knot", "stem"];
  const validSet = new Set(fallbackStitches);
  let idx = 0;

  if (!/data-stitch\s*=/i.test(svg)) {
    const hasGroups = /<g[\s>]/i.test(svg);
    if (hasGroups) {
      svg = svg.replace(/<g(?=[\s>])/gi, () => {
        const sid = fallbackStitches[idx++ % fallbackStitches.length];
        return `<g data-stitch="${sid}"`;
      });
    } else {
      svg = svg.replace(
        /<(path|ellipse|circle|rect|polygon|polyline|line)(?=[\s>])/gi,
        (m) => {
          const sid = fallbackStitches[idx++ % fallbackStitches.length];
          return `${m} data-stitch="${sid}"`;
        }
      );
    }
  } else {
    svg = svg.replace(/data-stitch\s*=\s*"([^"]+)"/gi, (_m, rawId: string) => {
      const cleaned = rawId.trim().toLowerCase();
      if (validSet.has(cleaned)) return `data-stitch="${cleaned}"`;
      const matched = fallbackStitches.find(
        (id) => cleaned.includes(id) || id.includes(cleaned)
      );
      const chosen =
        matched ?? fallbackStitches[idx++ % fallbackStitches.length];
      return `data-stitch="${chosen}"`;
    });
  }

  return svg;
}

export const InteractiveAiSvg: React.FC<InteractiveAiSvgProps> = ({
  option,
  highlightedStitchId = null,
  highlightedLayerId = null,
  onHoverStitch,
  onSelectStitch,
  transferMode = false,
  className = "w-full h-full",
}) => {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, "");
  const scopeClass = `ai-svg-${uid}`;

  const stitchIds = useMemo(
    () => option.layers.map((l) => l.stitchId),
    [option.layers]
  );

  // Resolve highlighted stitch either directly or via highlightedLayerId
  const activeStitchId = useMemo(() => {
    if (highlightedStitchId) return highlightedStitchId;
    if (highlightedLayerId) {
      return (
        option.layers.find((l) => l.layerId === highlightedLayerId)?.stitchId ??
        null
      );
    }
    return null;
  }, [highlightedStitchId, highlightedLayerId, option.layers]);

  const hasCustomTracingImage = useMemo(() => {
    const source =
      option.aiConceptSvg ?? decodeBase64Svg(option.aiConceptImage);
    return Boolean(source && /data-tracing-href="/i.test(source));
  }, [option.aiConceptSvg, option.aiConceptImage]);

  const preparedSvg = useMemo(() => {
    const source =
      option.aiConceptSvg ?? decodeBase64Svg(option.aiConceptImage);
    if (!source) return null;
    return prepareInteractiveSvg(source, uid, stitchIds, transferMode);
  }, [option.aiConceptSvg, option.aiConceptImage, uid, stitchIds, transferMode]);

  if (!preparedSvg) return null;

  const escapedActive = activeStitchId
    ? activeStitchId.replace(/[^a-zA-Z0-9_-]/g, "")
    : null;

  const scopedCss = `
    .${scopeClass} [data-stitch] {
      cursor: pointer;
      transition: opacity 180ms ease, filter 180ms ease;
    }
    ${
      escapedActive
        ? `
      .${scopeClass} [data-stitch] {
        opacity: 0.2 !important;
      }
      .${scopeClass} [data-stitch="${escapedActive}"],
      .${scopeClass} [data-stitch="${escapedActive}"] [data-stitch] {
        opacity: 1 !important;
        filter: drop-shadow(0 0 6px rgba(251, 191, 36, 0.95)) drop-shadow(0 0 2px rgba(255, 255, 255, 0.85)) !important;
      }
    `
        : ""
    }
  `;

  const findStitchFromEvent = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as Element | null;
    const matched = target?.closest?.("[data-stitch]");
    return matched?.getAttribute("data-stitch") ?? null;
  };

  return (
    <div
      className={`${scopeClass} ${className} relative select-none`}
      style={
        transferMode && !hasCustomTracingImage
          ? { filter: "grayscale(100%) contrast(320%) brightness(128%)" }
          : undefined
      }
      onMouseMove={(e) => {
        if (!onHoverStitch) return;
        const sid = findStitchFromEvent(e);
        if (sid !== highlightedStitchId) {
          onHoverStitch(sid);
        }
      }}
      onMouseLeave={() => onHoverStitch?.(null)}
      onClick={(e) => {
        if (!onSelectStitch) return;
        const sid = findStitchFromEvent(e);
        if (sid) {
          e.stopPropagation();
          onSelectStitch(sid);
        }
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: scopedCss }} />
      <div
        className="w-full h-full drop-shadow-[0_3px_8px_rgba(0,0,0,0.48)]"
        dangerouslySetInnerHTML={{ __html: preparedSvg }}
      />
    </div>
  );
};
