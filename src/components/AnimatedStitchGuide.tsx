"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { StitchDefinition } from "@/types/embroidery";
import {
  getStitchChoreography,
  Point2D,
  StitchMove,
} from "@/lib/stitchAnimations";

interface AnimatedStitchGuideProps {
  stitch: StitchDefinition;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function quadPoint(p0: Point2D, p1: Point2D, p2: Point2D, t: number): Point2D {
  const mt = 1 - t;
  return [
    mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0],
    mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1],
  ];
}

function quadTangentAngle(
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  t: number
): number {
  const dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
  const dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

function buildPartialQuadPath(
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  t: number
): string {
  const steps = Math.max(2, Math.ceil(t * 24));
  const pts: Point2D[] = [];
  for (let i = 0; i <= steps; i++) {
    const u = (i / steps) * t;
    pts.push(quadPoint(p0, p1, p2, u));
  }
  return pts
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
    .join(" ");
}

function buildSpiralPath(
  center: Point2D,
  startR: number,
  endR: number,
  t: number
): { d: string; tip: Point2D; angle: number } {
  const turns = 2.4;
  const maxTheta = Math.PI * 2 * turns * Math.max(0.02, t);
  const segments = Math.max(4, Math.ceil(t * 72));
  const pts: Point2D[] = [];
  for (let i = 0; i <= segments; i++) {
    const frac = i / segments;
    const theta = frac * maxTheta - Math.PI / 2;
    const r = lerp(startR, lerp(startR, endR, t), frac);
    pts.push([center[0] + Math.cos(theta) * r, center[1] + Math.sin(theta) * r]);
  }
  const d = pts
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
    .join(" ");
  const tip = pts[pts.length - 1];
  const prev = pts[Math.max(0, pts.length - 2)];
  const angle =
    (Math.atan2(tip[1] - prev[1], tip[0] - prev[0]) * 180) / Math.PI;
  return { d, tip, angle };
}

function renderMoveSvg(
  move: StitchMove,
  progress: number,
  defaultColor: string,
  isCurrent: boolean
) {
  const color = move.colorOverride ?? defaultColor;
  const width = move.strokeWidth ?? 4;
  const t = Math.max(0, Math.min(1, progress));

  if (move.kind === "under") {
    const curX = lerp(move.from[0], move.to[0], t);
    const curY = lerp(move.from[1], move.to[1], t);
    return (
      <line
        key={move.id}
        x1={move.from[0]}
        y1={move.from[1]}
        x2={curX}
        y2={curY}
        stroke="#FDE68A"
        strokeOpacity={isCurrent ? 0.65 : 0.28}
        strokeWidth={2}
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
    );
  }

  if (move.kind === "wrap") {
    const wraps = move.wrapCount ?? 2;
    const shownWraps = Math.min(wraps, Math.ceil(t * wraps * 1.4));
    const finished = t >= 0.82;
    return (
      <g key={move.id}>
        {/* Animated wrapping rings around needle */}
        {!finished &&
          Array.from({ length: shownWraps }).map((_, idx) => (
            <ellipse
              key={idx}
              cx={move.from[0]}
              cy={move.from[1] - 4 - idx * 5}
              rx={11}
              ry={4.5}
              fill="none"
              stroke={color}
              strokeWidth={3}
            />
          ))}
        {/* Sculpted 3D French knot pearl forms once needle plunges down */}
        {finished && (
          <g>
            <circle
              cx={(move.from[0] + move.to[0]) / 2}
              cy={move.from[1]}
              r={10 + (wraps > 2 ? 2 : 0)}
              fill={color}
              stroke="#FFFBEB"
              strokeOpacity={0.55}
              strokeWidth={1.5}
            />
            <circle
              cx={(move.from[0] + move.to[0]) / 2 - 3}
              cy={move.from[1] - 3}
              r={3.5}
              fill="#FFFFFF"
              fillOpacity={0.7}
            />
          </g>
        )}
      </g>
    );
  }

  if (move.kind === "weave" && move.spiralCenter) {
    const { d } = buildSpiralPath(
      move.spiralCenter,
      move.spiralStartR ?? 8,
      move.spiralEndR ?? 38,
      t
    );
    return (
      <path
        key={move.id}
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  }

  if (move.kind === "loop" && move.ctrl) {
    if (move.ctrl2) {
      // Closed teardrop / chain loop (two halves: out along ctrl, back along ctrl2)
      const half1 = Math.min(1, t * 2);
      const half2 = Math.max(0, (t - 0.5) * 2);
      return (
        <g key={move.id}>
          <path
            d={buildPartialQuadPath(move.from, move.ctrl, move.to, half1)}
            fill="none"
            stroke={color}
            strokeWidth={width}
            strokeLinecap="round"
          />
          {half2 > 0 && (
            <path
              d={buildPartialQuadPath(move.to, move.ctrl2, move.from, half2)}
              fill="none"
              stroke={color}
              strokeWidth={width}
              strokeLinecap="round"
            />
          )}
        </g>
      );
    }

    return (
      <path
        key={move.id}
        d={buildPartialQuadPath(move.from, move.ctrl, move.to, t)}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
      />
    );
  }

  // Standard top-of-fabric straight stitch ("over")
  const curX = lerp(move.from[0], move.to[0], t);
  const curY = lerp(move.from[1], move.to[1], t);
  return (
    <g key={move.id}>
      <line
        x1={move.from[0]}
        y1={move.from[1]}
        x2={curX}
        y2={curY}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
      />
      <line
        x1={move.from[0]}
        y1={move.from[1]}
        x2={curX}
        y2={curY}
        stroke="#FFFFFF"
        strokeOpacity={0.28}
        strokeWidth={Math.max(1, width * 0.25)}
        strokeLinecap="round"
      />
    </g>
  );
}

function getNeedlePose(
  move: StitchMove,
  t: number
): { x: number; y: number; angle: number; under: boolean } {
  const clamped = Math.max(0, Math.min(1, t));

  if (move.kind === "weave" && move.spiralCenter) {
    const { tip, angle } = buildSpiralPath(
      move.spiralCenter,
      move.spiralStartR ?? 8,
      move.spiralEndR ?? 38,
      clamped
    );
    return { x: tip[0], y: tip[1], angle, under: false };
  }

  if (move.kind === "wrap") {
    const x = lerp(move.from[0], move.to[0], clamped);
    const y = move.from[1] - Math.sin(clamped * Math.PI) * 14;
    return { x, y, angle: 75, under: false };
  }

  if (move.kind === "loop" && move.ctrl) {
    if (move.ctrl2) {
      if (clamped <= 0.5) {
        const u = clamped * 2;
        const pt = quadPoint(move.from, move.ctrl, move.to, u);
        return {
          x: pt[0],
          y: pt[1],
          angle: quadTangentAngle(move.from, move.ctrl, move.to, u),
          under: false,
        };
      } else {
        const u = (clamped - 0.5) * 2;
        const pt = quadPoint(move.to, move.ctrl2, move.from, u);
        return {
          x: pt[0],
          y: pt[1],
          angle: quadTangentAngle(move.to, move.ctrl2, move.from, u),
          under: false,
        };
      }
    }
    const pt = quadPoint(move.from, move.ctrl, move.to, clamped);
    return {
      x: pt[0],
      y: pt[1],
      angle: quadTangentAngle(move.from, move.ctrl, move.to, clamped),
      under: false,
    };
  }

  const x = lerp(move.from[0], move.to[0], clamped);
  const y = lerp(move.from[1], move.to[1], clamped);
  const angle =
    (Math.atan2(move.to[1] - move.from[1], move.to[0] - move.from[0]) * 180) /
    Math.PI;
  return { x, y, angle, under: move.kind === "under" };
}

export const AnimatedStitchGuide: React.FC<AnimatedStitchGuideProps> = ({
  stitch,
}) => {
  const choreography = useMemo(
    () => getStitchChoreography(stitch.animationType, stitch.accentColor),
    [stitch.animationType, stitch.accentColor]
  );
  const totalMoves = choreography.moves.length;

  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.5 | 1 | 1.5>(1);
  const [stepIndex, setStepIndex] = useState(0);
  const [stepProgress, setStepProgress] = useState(0);

  // Reset animation cleanly when switching to a different stitch
  useEffect(() => {
    setStepIndex(0);
    setStepProgress(0);
    setPlaying(true);
  }, [stitch.id]);

  // Smooth 60fps needle & thread animation loop
  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.08, (now - lastTime) / 1000);
      lastTime = now;

      // Each move takes ~1.35s at 1x speed (1.0 draws stitch, 0.35 brief hold so eye sees where it lands)
      setStepProgress((prev) => {
        const next = prev + dt * 0.78 * speed;
        if (next >= 1.32) {
          setStepIndex((idx) => (idx + 1) % totalMoves);
          return 0;
        }
        return next;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, speed, totalMoves]);

  const safeStepIdx = stepIndex % totalMoves;
  const activeMove = choreography.moves[safeStepIdx];
  const drawT = Math.min(1, stepProgress);
  const needle = getNeedlePose(activeMove, drawT);

  const handleStep = (delta: number) => {
    setPlaying(false);
    setStepIndex((prev) => (prev + delta + totalMoves) % totalMoves);
    setStepProgress(1);
  };

  const handleReplay = () => {
    setStepIndex(0);
    setStepProgress(0);
    setPlaying(true);
  };

  const modeBadge =
    activeMove.kind === "under"
      ? { label: "UNDER FABRIC", cls: "bg-amber-400/20 text-amber-200 border-amber-400/50" }
      : activeMove.kind === "wrap"
      ? { label: "WRAP & PLUNGE", cls: "bg-pink-500/25 text-pink-100 border-amber-400/60" }
      : activeMove.kind === "weave"
      ? { label: "OVER / UNDER WEAVE", cls: "bg-cyan-500/25 text-cyan-100 border-amber-400/60" }
      : { label: "TOP OF FABRIC", cls: "bg-emerald-500/25 text-emerald-100 border-amber-400/60" };

  return (
    <div className="rounded-2xl border border-dashed border-amber-400/55 bg-[#120824] p-4 space-y-3">
      {/* Header + Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
            Live Moving-Needle Stitch Guide
          </p>
          <p className="text-[11px] text-purple-200/80">
            Step {safeStepIdx + 1} of {totalMoves} · {stitch.displayName}
          </p>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            title="Previous stitch step"
            className="rounded-lg border border-amber-400/45 bg-white/5 p-1.5 text-purple-100 hover:bg-white/15 hover:border-amber-300 transition"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1 rounded-lg border border-amber-400/55 bg-pink-500/20 px-2.5 py-1.5 text-[11px] font-bold text-pink-100 hover:bg-pink-500/30 transition"
          >
            {playing ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            title="Next stitch step"
            className="rounded-lg border border-amber-400/45 bg-white/5 p-1.5 text-purple-100 hover:bg-white/15 hover:border-amber-300 transition"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleReplay}
            title="Replay from Step 1"
            className="rounded-lg border border-amber-400/45 bg-white/5 p-1.5 text-amber-200 hover:bg-white/15 hover:border-amber-300 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Speed Selector */}
      <div className="flex items-center justify-between gap-2 text-[10px]">
        <span
          className={`rounded-full border px-2 py-0.5 font-bold uppercase tracking-wider ${modeBadge.cls}`}
        >
          {modeBadge.label}
        </span>
        <div className="flex items-center gap-1">
          <span className="text-purple-300/75">Speed:</span>
          {([0.5, 1, 1.5] as const).map((spd) => (
            <button
              key={spd}
              type="button"
              onClick={() => setSpeed(spd)}
              className={`rounded-md px-1.5 py-0.5 font-bold transition ${
                speed === spd
                  ? "bg-amber-400 text-[#120624]"
                  : "bg-white/5 text-purple-200 hover:bg-white/15"
              }`}
            >
              {spd}×
            </button>
          ))}
        </div>
      </div>

      {/* Embroidery Hoop Stage */}
      <div className="relative mx-auto flex items-center justify-center rounded-xl bg-[radial-gradient(circle_at_center,#251346_0%,#110722_100%)] border border-dashed border-amber-400/45 p-2.5 fabric-weave">
        <svg
          viewBox="0 0 320 165"
          className="w-full h-[162px]"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`Step-by-step animated needle guide for ${stitch.displayName}`}
        >
          {/* Subtle fabric pencil guidelines */}
          {choreography.guideType === "petal-oval" && (
            <ellipse
              cx="148"
              cy="83"
              rx="74"
              ry="48"
              fill="none"
              stroke="rgba(253,230,138,0.22)"
              strokeDasharray="4 4"
            />
          )}
          {choreography.guideType === "single-line" && (
            <line
              x1="30"
              y1="84"
              x2="290"
              y2="84"
              stroke="rgba(253,230,138,0.2)"
              strokeDasharray="4 4"
            />
          )}
          {choreography.guideType === "double-track" && (
            <>
              <line
                x1="30"
                y1="52"
                x2="290"
                y2="52"
                stroke="rgba(253,230,138,0.22)"
                strokeDasharray="4 4"
              />
              <line
                x1="30"
                y1="114"
                x2="290"
                y2="114"
                stroke="rgba(253,230,138,0.22)"
                strokeDasharray="4 4"
              />
            </>
          )}
          {choreography.guideType === "curve" && (
            <path
              d="M 38 98 Q 124 54, 188 78 T 282 72"
              fill="none"
              stroke="rgba(253,230,138,0.22)"
              strokeDasharray="4 4"
            />
          )}
          {choreography.guideType === "mirror-circle" && (
            <g>
              <circle
                cx="160"
                cy="82"
                r="26"
                fill="rgba(186,230,253,0.85)"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <path
                d="M 146 74 L 166 66 L 172 74 L 154 94 Z"
                fill="#FFFFFF"
                fillOpacity="0.7"
              />
            </g>
          )}
          {choreography.guideType === "star-spokes" && (
            <circle
              cx="160"
              cy="82"
              r="52"
              fill="none"
              stroke="rgba(253,230,138,0.2)"
              strokeDasharray="4 4"
            />
          )}
          {choreography.guideType === "flower-center" && (
            <circle
              cx="160"
              cy="86"
              r="58"
              fill="none"
              stroke="rgba(253,230,138,0.18)"
              strokeDasharray="4 4"
            />
          )}
          {choreography.guideType === "cross-grid" && (
            <g stroke="rgba(253,230,138,0.18)" strokeDasharray="3 3">
              {[60, 100, 118, 158, 176, 216].map((x) => (
                <line key={x} x1={x} y1="54" x2={x} y2="114" />
              ))}
              <line x1="50" y1="60" x2="226" y2="60" />
              <line x1="50" y1="108" x2="226" y2="108" />
            </g>
          )}
          {choreography.guideType === "scatter-box" && (
            <rect
              x="44"
              y="32"
              width="232"
              height="100"
              rx="14"
              fill="none"
              stroke="rgba(253,230,138,0.2)"
              strokeDasharray="4 4"
            />
          )}

          {/* Render completed previous moves */}
          {choreography.moves.slice(0, safeStepIdx).map((m) =>
            renderMoveSvg(m, 1, stitch.accentColor, false)
          )}

          {/* Render currently animating move */}
          {renderMoveSvg(activeMove, drawT, stitch.accentColor, true)}

          {/* Active Entry Hole (UP = Emerald Green) & Destination Hole (DOWN = Pink/Amber) */}
          <g>
            {/* Start Hole Marker */}
            <circle
              cx={activeMove.from[0]}
              cy={activeMove.from[1]}
              r={9.5}
              fill="#064E3B"
              stroke="#34D399"
              strokeWidth={2}
            />
            <text
              x={activeMove.from[0]}
              y={activeMove.from[1] + 3.2}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fill="#ECFDF5"
            >
              {activeMove.fromHole}
            </text>

            {/* Target Destination Hole Marker */}
            <circle
              cx={activeMove.to[0]}
              cy={activeMove.to[1]}
              r={10.5}
              fill="#4C0519"
              stroke="#FB7185"
              strokeWidth={2}
              strokeDasharray={activeMove.kind === "under" ? "3 2" : undefined}
            />
            <text
              x={activeMove.to[0]}
              y={activeMove.to[1] + 3.2}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fill="#FFF1F2"
            >
              {activeMove.toHole}
            </text>
          </g>

          {/* Realistic Moving Golden Sewing Needle */}
          <g
            transform={`translate(${needle.x.toFixed(1)}, ${needle.y.toFixed(
              1
            )}) rotate(${(needle.angle - 35).toFixed(1)})`}
            opacity={needle.under ? 0.52 : 1}
          >
            {/* Needle shaft pointing directly at (0,0) */}
            <line
              x1="0"
              y1="0"
              x2="-28"
              y2="-18"
              stroke="#FDE68A"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <line
              x1="-1"
              y1="-0.6"
              x2="-26"
              y2="-16.5"
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="1"
              strokeLinecap="round"
            />
            {/* Golden needle eye */}
            <ellipse
              cx="-25"
              cy="-16"
              rx="3"
              ry="1.3"
              transform="rotate(33 -25 -16)"
              fill="#120824"
              stroke="#F59E0B"
              strokeWidth="1"
            />
            {/* Glowing tip spark */}
            <circle cx="0" cy="0" r="2.6" fill="#FBBF24" />
          </g>
        </svg>
      </div>

      {/* Live Step Caption: Explains EXACTLY from where to where */}
      <div className="rounded-xl border border-amber-400/40 bg-black/35 px-3 py-2 text-xs text-amber-50 leading-relaxed">
        <span className="font-bold text-amber-300">
          {activeMove.fromHole} → {activeMove.toHole}:{" "}
        </span>
        {activeMove.caption}
      </div>

      {/* Clear Visual Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-purple-200/80 pt-0.5">
        <span className="inline-flex items-center gap-1">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400" />
          Start Hole (UP)
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-rose-400" />
          Target Hole (DOWN)
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="inline-block w-3.5 border-t-2 border-amber-300" />
          Top Thread
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="inline-block w-3.5 border-t-2 border-dashed border-amber-200/75" />
          Under Fabric
        </span>
      </div>
    </div>
  );
};
