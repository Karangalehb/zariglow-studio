"use client";

import React, { useId, useMemo } from "react";
import {
  renderOptionComposition,
  StitchRenderPoint,
} from "@/lib/embroideryEngine";
import { EmbroideryOption } from "@/types/embroidery";

interface EmbroideryArtworkSvgProps {
  option: EmbroideryOption;
  highlightedStitchId?: string | null;
  highlightedLayerId?: string | null;
  onHoverStitch?: (stitchId: string | null) => void;
  onSelectStitch?: (stitchId: string) => void;
  transferMode?: boolean;
  completedLayerIds?: string[];
  className?: string;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}

function renderPointMotif(
  stitchId: string,
  pt: StitchRenderPoint,
  color: string,
  transferMode: boolean,
  key: string,
  mirrorGradId: string
) {
  const size = pt.size ?? 20;
  const angle = pt.angle ?? 0;
  const strokeColor = transferMode ? "#111111" : color;
  const fillLight = transferMode ? "none" : color;

  switch (stitchId) {
    case "satin": {
      // Lush 6-petal glossy satin flower with parallel thread strands
      const petals = [0, 60, 120, 180, 240, 300];
      return (
        <g
          key={key}
          transform={`translate(${pt.x}, ${pt.y}) rotate(${angle})`}
        >
          {petals.map((deg, idx) => (
            <g key={idx} transform={`rotate(${deg})`}>
              <ellipse
                cx={0}
                cy={-size * 0.48}
                rx={size * 0.24}
                ry={size * 0.44}
                fill={transferMode ? "none" : fillLight}
                fillOpacity={transferMode ? 0 : 0.88}
                stroke={strokeColor}
                strokeWidth={transferMode ? 1.1 : 0.9}
              />
              {!transferMode && (
                <>
                  <line
                    x1={-size * 0.08}
                    y1={-size * 0.82}
                    x2={-size * 0.08}
                    y2={-size * 0.14}
                    stroke="#FFFFFF"
                    strokeOpacity={0.35}
                    strokeWidth={0.9}
                    strokeLinecap="round"
                  />
                  <line
                    x1={size * 0.06}
                    y1={-size * 0.78}
                    x2={size * 0.06}
                    y2={-size * 0.18}
                    stroke="#000000"
                    strokeOpacity={0.22}
                    strokeWidth={0.8}
                    strokeLinecap="round"
                  />
                </>
              )}
            </g>
          ))}
          <circle
            cx={0}
            cy={0}
            r={size * 0.19}
            fill={transferMode ? "#FFFFFF" : "#FDE047"}
            stroke={transferMode ? "#111111" : "#B45309"}
            strokeWidth={1.1}
          />
        </g>
      );
    }

    case "shisha": {
      // Faceted gleaming mirror framed with radiating buttonhole stitches
      const rays = 14;
      const outerR = size * 0.62;
      const innerR = size * 0.36;
      return (
        <g key={key} transform={`translate(${pt.x}, ${pt.y})`}>
          <circle
            cx={0}
            cy={0}
            r={outerR}
            fill={transferMode ? "none" : color}
            fillOpacity={transferMode ? 0 : 0.22}
            stroke={strokeColor}
            strokeWidth={transferMode ? 1.1 : 2}
          />
          {Array.from({ length: rays }).map((_, i) => {
            const a = (i / rays) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={Math.cos(a) * innerR}
                y1={Math.sin(a) * innerR}
                x2={Math.cos(a) * outerR}
                y2={Math.sin(a) * outerR}
                stroke={strokeColor}
                strokeWidth={transferMode ? 1 : 2.1}
                strokeLinecap="round"
              />
            );
          })}
          <circle
            cx={0}
            cy={0}
            r={innerR}
            fill={transferMode ? "#FFFFFF" : `url(#${mirrorGradId})`}
            stroke={transferMode ? "#111111" : "#F8FAFC"}
            strokeWidth={1.2}
          />
          {!transferMode && (
            <path
              d={`M ${-innerR * 0.55} ${-innerR * 0.2} L ${innerR * 0.2} ${-innerR * 0.55} L ${innerR * 0.45} ${-innerR * 0.3} L ${-innerR * 0.3} ${innerR * 0.45} Z`}
              fill="#FFFFFF"
              fillOpacity={0.75}
            />
          )}
        </g>
      );
    }

    case "woven-wheel": {
      // 5-spoke star woven into lush spiral 3D rose
      const r = size * 0.56;
      return (
        <g key={key} transform={`translate(${pt.x}, ${pt.y}) rotate(${angle})`}>
          {!transferMode && (
            <circle cx={0} cy={0} r={r} fill={color} fillOpacity={0.28} />
          )}
          {[0, 1, 2, 3, 4].map((i) => {
            const a = (i / 5) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={0}
                y1={0}
                x2={Math.cos(a) * r}
                y2={Math.sin(a) * r}
                stroke={strokeColor}
                strokeWidth={transferMode ? 0.9 : 1.4}
                strokeOpacity={transferMode ? 0.8 : 0.55}
              />
            );
          })}
          {[0.22, 0.42, 0.64, 0.86].map((ring, idx) => (
            <circle
              key={idx}
              cx={0}
              cy={0}
              r={r * ring}
              fill="none"
              stroke={strokeColor}
              strokeWidth={transferMode ? 1.1 : 2.6 - idx * 0.25}
              strokeDasharray={`${r * ring * 1.15} ${r * 0.16}`}
              transform={`rotate(${idx * 34})`}
              strokeLinecap="round"
            />
          ))}
          {!transferMode && (
            <circle cx={0} cy={0} r={r * 0.18} fill="#FFFBEB" fillOpacity={0.85} />
          )}
        </g>
      );
    }

    case "bullion-rose": {
      // Sculpted curved coiled rosebuds
      const r = size * 0.54;
      const arcs = [0, 72, 144, 216, 288];
      return (
        <g key={key} transform={`translate(${pt.x}, ${pt.y}) rotate(${angle})`}>
          <circle
            cx={0}
            cy={0}
            r={r * 0.24}
            fill={transferMode ? "none" : color}
            stroke={strokeColor}
            strokeWidth={1.6}
          />
          {arcs.map((deg, idx) => (
            <g key={idx} transform={`rotate(${deg})`}>
              <path
                d={`M ${-r * 0.48} ${-r * 0.44} Q 0 ${-r * 0.88} ${r * 0.48} ${-r * 0.44}`}
                fill="none"
                stroke={strokeColor}
                strokeWidth={transferMode ? 1.2 : 4.2}
                strokeLinecap="round"
              />
              {!transferMode && (
                <path
                  d={`M ${-r * 0.44} ${-r * 0.45} Q 0 ${-r * 0.85} ${r * 0.44} ${-r * 0.45}`}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity={0.48}
                  strokeWidth={1.6}
                  strokeDasharray="1.8 2.4"
                  strokeLinecap="round"
                />
              )}
            </g>
          ))}
        </g>
      );
    }

    case "lazy-daisy": {
      // 5 detached teardrop petal loops with tip anchor tacks
      const petals = [0, 72, 144, 216, 288];
      const r = size * 0.58;
      return (
        <g key={key} transform={`translate(${pt.x}, ${pt.y}) rotate(${angle})`}>
          {petals.map((deg, i) => (
            <g key={i} transform={`rotate(${deg})`}>
              <path
                d={`M 0 0 C ${-r * 0.34} ${-r * 0.42}, ${-r * 0.24} ${-r}, 0 ${-r} C ${r * 0.24} ${-r}, ${r * 0.34} ${-r * 0.42}, 0 0`}
                fill={transferMode ? "none" : color}
                fillOpacity={transferMode ? 0 : 0.25}
                stroke={strokeColor}
                strokeWidth={transferMode ? 1.15 : 2.1}
                strokeLinejoin="round"
              />
              <line
                x1={0}
                y1={-r * 0.94}
                x2={0}
                y2={-r * 1.16}
                stroke={strokeColor}
                strokeWidth={transferMode ? 1.1 : 1.9}
                strokeLinecap="round"
              />
            </g>
          ))}
          <circle
            cx={0}
            cy={0}
            r={size * 0.14}
            fill={transferMode ? "#FFFFFF" : "#FDE047"}
            stroke={strokeColor}
            strokeWidth={1}
          />
        </g>
      );
    }

    case "long-short": {
      // Painterly feathered lotus / shaded bloom
      const r = size * 0.62;
      const fanAngles = [-54, -36, -18, 0, 18, 36, 54];
      return (
        <g key={key} transform={`translate(${pt.x}, ${pt.y}) rotate(${angle})`}>
          {fanAngles.map((deg, idx) => {
            const len = idx % 2 === 0 ? r : r * 0.72;
            return (
              <g key={idx} transform={`rotate(${deg})`}>
                <line
                  x1={0}
                  y1={r * 0.22}
                  x2={0}
                  y2={-len}
                  stroke={strokeColor}
                  strokeWidth={transferMode ? 1.1 : 3.2}
                  strokeLinecap="round"
                />
                {!transferMode && (
                  <line
                    x1={0}
                    y1={-len * 0.42}
                    x2={0}
                    y2={-len}
                    stroke="#FFFBEB"
                    strokeOpacity={0.5}
                    strokeWidth={1.4}
                    strokeLinecap="round"
                  />
                )}
              </g>
            );
          })}
          <path
            d={`M ${-r * 0.45} ${r * 0.24} Q 0 ${r * 0.44} ${r * 0.45} ${r * 0.24}`}
            fill="none"
            stroke={transferMode ? "#111111" : "#FBBF24"}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </g>
      );
    }

    case "french-knot": {
      // Coiled glossy thread pearl
      const r = Math.max(3.6, size * 0.42);
      return (
        <g key={key} transform={`translate(${pt.x}, ${pt.y})`}>
          <circle
            cx={0}
            cy={0}
            r={r}
            fill={transferMode ? "#FFFFFF" : color}
            stroke={transferMode ? "#111111" : "#FFFFFF"}
            strokeOpacity={transferMode ? 1 : 0.45}
            strokeWidth={transferMode ? 1.1 : 0.9}
          />
          {!transferMode && (
            <circle
              cx={-r * 0.28}
              cy={-r * 0.28}
              r={r * 0.34}
              fill="#FFFFFF"
              fillOpacity={0.72}
            />
          )}
        </g>
      );
    }

    case "cross-stitch": {
      const s = Math.max(5, size * 0.48);
      return (
        <g key={key} transform={`translate(${pt.x}, ${pt.y})`}>
          <line
            x1={-s}
            y1={-s}
            x2={s}
            y2={s}
            stroke={strokeColor}
            strokeWidth={transferMode ? 1.2 : 2.3}
            strokeLinecap="round"
          />
          <line
            x1={s}
            y1={-s}
            x2={-s}
            y2={s}
            stroke={strokeColor}
            strokeWidth={transferMode ? 1.2 : 2.3}
            strokeLinecap="round"
          />
        </g>
      );
    }

    case "fly": {
      const s = Math.max(6, size * 0.65);
      return (
        <g key={key} transform={`translate(${pt.x}, ${pt.y}) rotate(${angle})`}>
          <path
            d={`M ${-s} ${-s * 0.6} L 0 ${s * 0.1} L ${s} ${-s * 0.6}`}
            fill="none"
            stroke={strokeColor}
            strokeWidth={transferMode ? 1.2 : 2.1}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1={0}
            y1={s * 0.1}
            x2={0}
            y2={s * 0.85}
            stroke={strokeColor}
            strokeWidth={transferMode ? 1.2 : 2.1}
            strokeLinecap="round"
          />
        </g>
      );
    }

    case "seed": {
      const s = Math.max(4.5, size * 0.5);
      return (
        <g key={key} transform={`translate(${pt.x}, ${pt.y}) rotate(${angle})`}>
          <line
            x1={-s}
            y1={0}
            x2={s}
            y2={0}
            stroke={strokeColor}
            strokeWidth={transferMode ? 1.2 : 2.4}
            strokeLinecap="round"
          />
        </g>
      );
    }

    default: {
      // Delicate secondary foliage/bud for vine/border points
      const s = Math.max(5, size * 0.45);
      return (
        <g key={key} transform={`translate(${pt.x}, ${pt.y}) rotate(${angle})`}>
          <path
            d={`M 0 ${-s} Q ${s * 0.65} 0 0 ${s} Q ${-s * 0.65} 0 0 ${-s}`}
            fill={transferMode ? "none" : color}
            fillOpacity={transferMode ? 0 : 0.4}
            stroke={strokeColor}
            strokeWidth={transferMode ? 1.1 : 1.8}
          />
        </g>
      );
    }
  }
}

function renderLinearStitchPath(
  stitchId: string,
  d: string,
  color: string,
  transferMode: boolean,
  key: string
) {
  const strokeColor = transferMode ? "#111111" : color;

  switch (stitchId) {
    case "chain":
      return (
        <g key={key}>
          <path
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={transferMode ? 2 : 4.2}
            strokeDasharray="6 4"
            strokeLinecap="round"
          />
          {!transferMode && (
            <path
              d={d}
              fill="none"
              stroke="#140A26"
              strokeOpacity={0.55}
              strokeWidth={1.4}
              strokeDasharray="3 7"
              strokeLinecap="round"
            />
          )}
        </g>
      );

    case "kantha":
      return (
        <g key={key}>
          <path
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={transferMode ? 1.3 : 2.4}
            strokeDasharray="7 5"
            strokeLinecap="round"
          />
          <path
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeOpacity={transferMode ? 0.7 : 0.72}
            strokeWidth={transferMode ? 1.1 : 2}
            strokeDasharray="6 6"
            strokeDashoffset="4"
            strokeLinecap="round"
            transform="translate(0, 6)"
          />
          <path
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeOpacity={transferMode ? 0.5 : 0.55}
            strokeWidth={transferMode ? 1 : 1.8}
            strokeDasharray="5 7"
            strokeDashoffset="2"
            strokeLinecap="round"
            transform="translate(0, -6)"
          />
        </g>
      );

    case "herringbone":
      return (
        <g key={key}>
          <path
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={transferMode ? 1.2 : 2.2}
            strokeDasharray="5 3"
            transform="translate(0, -4)"
          />
          <path
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={transferMode ? 1.2 : 2.2}
            strokeDasharray="5 3"
            strokeDashoffset="4"
            transform="translate(0, 4)"
          />
          <path
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={transferMode ? 1.6 : 6.5}
            strokeOpacity={transferMode ? 0.45 : 0.42}
            strokeDasharray="2 7"
          />
        </g>
      );

    case "blanket":
      return (
        <g key={key}>
          <path
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={transferMode ? 1.3 : 2.2}
            strokeLinecap="round"
          />
          <path
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={transferMode ? 5 : 8}
            strokeDasharray="1.8 7.5"
            strokeOpacity={transferMode ? 0.75 : 0.88}
            transform="translate(0, 4)"
          />
        </g>
      );

    case "feather":
      return (
        <g key={key}>
          <path
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={transferMode ? 1.2 : 2.2}
            strokeLinecap="round"
          />
          <path
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={transferMode ? 5 : 9}
            strokeDasharray="2 9"
            strokeLinecap="round"
            strokeOpacity={0.85}
          />
        </g>
      );

    case "stem":
    case "split":
      return (
        <g key={key}>
          <path
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={transferMode ? 1.4 : 3.1}
            strokeLinecap="round"
          />
          {!transferMode && (
            <path
              d={d}
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity={0.38}
              strokeWidth={1.1}
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
          )}
        </g>
      );

    default:
      // Backstitch & crisp filigree
      return (
        <path
          key={key}
          d={d}
          fill="none"
          stroke={strokeColor}
          strokeWidth={transferMode ? 1.2 : 2.1}
          strokeDasharray={transferMode ? "4 2" : "5 1.8"}
          strokeLinecap="round"
        />
      );
  }
}

export const EmbroideryArtworkSvg: React.FC<EmbroideryArtworkSvgProps> = ({
  option,
  highlightedStitchId = null,
  highlightedLayerId = null,
  onHoverStitch,
  onSelectStitch,
  transferMode = false,
  completedLayerIds = [],
  className = "w-full h-full",
  svgRef,
}) => {
  const rawId = useId();
  const uid = rawId.replace(/:/g, "");
  const mirrorGradId = `shishaMirror-${uid}`;
  const silkGlowId = `silkGlow-${uid}`;
  const activeGlowId = `activeGlow-${uid}`;

  const composition = useMemo(() => renderOptionComposition(option), [option]);

  const hasHighlight = Boolean(highlightedStitchId || highlightedLayerId);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${composition.viewBoxWidth} ${composition.viewBoxHeight}`}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={option.title}
    >
      <defs>
        <radialGradient id={mirrorGradId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#38BDF8" />
        </radialGradient>
        <filter id={silkGlowId} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow
            dx="0"
            dy="1.5"
            stdDeviation="2.4"
            floodColor="#000000"
            floodOpacity="0.48"
          />
        </filter>
        <filter id={activeGlowId} x="-35%" y="-35%" width="170%" height="170%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="5.5"
            floodColor="#FBBF24"
            floodOpacity="0.95"
          />
        </filter>
      </defs>

      {transferMode && (
        <rect
          x={0}
          y={0}
          width={composition.viewBoxWidth}
          height={composition.viewBoxHeight}
          fill="#FFFFFF"
        />
      )}

      {composition.layers.map((layer) => {
        const isMatched =
          (highlightedStitchId &&
            layer.recipe.stitchId === highlightedStitchId) ||
          (highlightedLayerId && layer.recipe.layerId === highlightedLayerId);
        const isCompleted = completedLayerIds.includes(layer.recipe.layerId);

        const groupOpacity = hasHighlight
          ? isMatched
            ? 1
            : 0.2
          : isCompleted
          ? 1
          : 0.96;

        return (
          <g
            key={layer.recipe.layerId}
            opacity={groupOpacity}
            filter={
              transferMode
                ? undefined
                : isMatched
                ? `url(#${activeGlowId})`
                : `url(#${silkGlowId})`
            }
            className={
              onSelectStitch || onHoverStitch
                ? "cursor-pointer transition-opacity duration-200"
                : "transition-opacity duration-200"
            }
            onMouseEnter={() => onHoverStitch?.(layer.recipe.stitchId)}
            onMouseLeave={() => onHoverStitch?.(null)}
            onClick={(e) => {
              if (onSelectStitch) {
                e.stopPropagation();
                onSelectStitch(layer.recipe.stitchId);
              }
            }}
          >
            {layer.paths?.map((d, pIdx) =>
              renderLinearStitchPath(
                layer.recipe.stitchId,
                d,
                layer.recipe.color.hex,
                transferMode,
                `${layer.recipe.layerId}-path-${pIdx}`
              )
            )}

            {layer.points.map((pt, ptIdx) =>
              renderPointMotif(
                layer.recipe.stitchId,
                pt,
                layer.recipe.color.hex,
                transferMode,
                `${layer.recipe.layerId}-pt-${ptIdx}`,
                mirrorGradId
              )
            )}

            {/* In Transfer Mode, show numbered callout badge on first point for easy tracing */}
            {transferMode && layer.points[0] && (
              <g
                transform={`translate(${layer.points[0].x}, ${layer.points[0].y})`}
              >
                <circle
                  cx={0}
                  cy={0}
                  r={8}
                  fill="#FFFFFF"
                  stroke="#111111"
                  strokeWidth={1.2}
                />
                <text
                  x={0}
                  y={3.2}
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fill="#111111"
                >
                  {layer.recipe.order}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};
