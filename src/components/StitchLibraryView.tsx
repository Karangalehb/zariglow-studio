"use client";

import React, { useState } from "react";
import {
  Check,
  Link2,
  PlayCircle,
  Plus,
  Search,
  Video,
} from "lucide-react";
import { STITCH_LIBRARY } from "@/data/stitches";
import { StitchCategory } from "@/types/embroidery";

interface StitchLibraryViewProps {
  selectedStitchIds: string[];
  customVideos: Record<string, string>;
  onOpenStitchVideo: (stitchId: string) => void;
  onAddStitchToStudio: (stitchId: string) => void;
}

export const StitchLibraryView: React.FC<StitchLibraryViewProps> = ({
  selectedStitchIds,
  customVideos,
  onOpenStitchVideo,
  onAddStitchToStudio,
}) => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<StitchCategory | "all">("all");

  const filtered = STITCH_LIBRARY.filter((s) => {
    const matchesCat = category === "all" || s.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.traditionalName.toLowerCase().includes(q) ||
      s.bestFor.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-5">
      {/* Frosted Option C Tab Banner */}
      <section className="atelier-hero-glass rounded-2xl px-4 py-4 sm:px-6 sm:py-5 space-y-3.5 sm:space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div>
            <h2 className="font-display text-xl sm:text-[28px] font-bold tracking-tight">
              <span className="zari-gradient-text">
                18 Stitch Videos &amp; Live Needle Guides
              </span>
            </h2>
            <p className="hidden sm:block mt-1 text-xs sm:text-sm text-slate-300/85 max-w-2xl">
              Search by English or traditional name (Shisha, Kantha, Bharwa, Zardozi, Dusuti), watch verified YouTube tutorials, or step through the live 60fps moving-needle animation.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-300" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Shisha, Kantha, Rose..."
              className="w-full rounded-xl border border-amber-300/45 bg-black/30 py-2.5 pl-10 pr-4 text-xs text-white placeholder:text-slate-400 focus:border-amber-300 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap pb-0.5">
          {(
            ["all", "floral", "traditional", "border", "outline", "fill"] as const
          ).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-full px-3.5 py-2 sm:py-1.5 text-xs font-bold capitalize transition active:scale-95 ${
                category === cat
                  ? "btn-apply-mint"
                  : "border border-white/15 bg-white/[0.05] text-slate-200 hover:border-amber-300/50"
              }`}
            >
              {cat === "all" ? `All Stitches (${STITCH_LIBRARY.length})` : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Option C Double-Stitched Stitch Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((s) => {
          const inStudio = selectedStitchIds.includes(s.id);
          const hasCustomVideo = Boolean(customVideos[s.id]);

          return (
            <article
              key={s.id}
              className="atelier-card flex flex-col rounded-2xl p-5 transition duration-300 hover:shadow-[0_18px_46px_rgba(212,175,55,0.16)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0 border border-white/30"
                      style={{ backgroundColor: s.accentColor }}
                    />
                    <span className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-200">
                      {s.category} · {s.difficulty}
                    </span>
                  </div>
                  <h3 className="mt-2 text-[16px] font-bold text-white truncate">
                    {s.displayName}
                  </h3>
                  <p className="text-xs font-medium text-teal-200/85">
                    {s.traditionalName} · {s.recommendedStrands}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-300/55 bg-white/[0.06] text-amber-300">
                  <Video className="w-4 h-4" />
                </span>
              </div>

              <p className="hidden sm:block mt-3 text-xs text-slate-300/90 leading-relaxed flex-1">
                {s.description}
              </p>

              <div className="hidden sm:block mt-3 rounded-xl border border-white/10 bg-black/25 px-3 py-2 text-[11px] text-slate-200">
                <span className="font-semibold text-amber-200">Best on clothing: </span>
                {s.bestFor}
              </div>

              {hasCustomVideo && (
                <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-teal-300">
                  <Link2 className="w-3.5 h-3.5" /> Custom tutorial video linked
                </div>
              )}

              <div className="mt-4 flex items-center gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onOpenStitchVideo(s.id)}
                  className="btn-apply-mint flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 min-h-[38px] text-xs font-bold hover:brightness-105 active:scale-95 transition"
                >
                  <PlayCircle className="w-3.5 h-3.5" />
                  Watch Video &amp; Guide
                </button>
                <button
                  type="button"
                  onClick={() => onAddStitchToStudio(s.id)}
                  className={`inline-flex items-center justify-center gap-1 rounded-full border px-3 py-2 min-h-[38px] text-xs font-semibold active:scale-95 transition ${
                    inStudio
                      ? "border-amber-300 bg-teal-400/20 text-teal-200"
                      : "border-white/15 bg-white/[0.05] text-slate-200 hover:border-amber-300/60 hover:bg-white/10"
                  }`}
                >
                  {inStudio ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> In Atelier
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" /> Atelier
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
