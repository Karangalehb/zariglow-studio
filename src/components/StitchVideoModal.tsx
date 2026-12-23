"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  ExternalLink,
  Link2,
  Sparkles,
  Video,
  X,
  Youtube,
} from "lucide-react";
import { StitchDefinition } from "@/types/embroidery";
import { extractYouTubeVideoId } from "@/lib/storage";
import { AnimatedStitchGuide } from "@/components/AnimatedStitchGuide";

interface StitchVideoModalProps {
  stitch: StitchDefinition | null;
  customVideoUrl?: string;
  onSaveCustomVideo: (stitchId: string, url: string) => void;
  onAddStitchToStudio?: (stitchId: string) => void;
  onClose: () => void;
}

export const StitchVideoModal: React.FC<StitchVideoModalProps> = ({
  stitch,
  customVideoUrl = "",
  onSaveCustomVideo,
  onAddStitchToStudio,
  onClose,
}) => {
  const [urlInput, setUrlInput] = useState(customVideoUrl);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setUrlInput(customVideoUrl);
  }, [stitch?.id, customVideoUrl]);

  if (!stitch) return null;

  const customYtId = extractYouTubeVideoId(customVideoUrl);
  const activeVideoId = customYtId ?? stitch.youtubeId;
  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    stitch.searchQuery
  )}`;
  const directWatchUrl =
    customVideoUrl && !customYtId
      ? customVideoUrl
      : `https://www.youtube.com/watch?v=${activeVideoId}`;

  const handleSaveUrl = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveCustomVideo(stitch.id, urlInput.trim());
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="atelier-card-vibrant relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl p-5 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top colorful silk ribbon */}
        <div className="silk-shimmer-bar absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl" />

        <div className="flex items-start justify-between gap-4 pt-1">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#120824]"
                style={{ backgroundColor: stitch.accentColor }}
              >
                <Video className="w-3.5 h-3.5" />
                Stitch Tutorial Video
              </span>
              <span className="rounded-full border border-amber-400/55 bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
                {stitch.difficulty}
              </span>
              <span className="rounded-full border border-amber-400/50 bg-cyan-500/15 px-2.5 py-0.5 text-xs font-medium text-cyan-200">
                {stitch.recommendedStrands}
              </span>
            </div>
            <h2 className="font-display mt-2 text-2xl sm:text-3xl font-bold text-white">
              {stitch.displayName}
            </h2>
            <p className="mt-1 text-sm text-purple-200/85">
              Traditional name:{" "}
              <span className="font-semibold text-amber-200">
                {stitch.traditionalName}
              </span>{" "}
              · Best for: {stitch.bestFor}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close stitch tutorial"
            className="rounded-xl border border-amber-400/50 bg-white/10 p-2 text-white hover:bg-white/20 hover:border-amber-300 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left column: Embedded YouTube Player + Custom URL */}
          <div className="lg:col-span-7 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-amber-400/55 bg-black shadow-2xl">
              <div className="aspect-video w-full">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeVideoId}?rel=0`}
                  title={stitch.youtubeTitle}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#160a2a] px-4 py-3 border-t border-amber-400/40">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {customVideoUrl
                      ? "Your Custom Tutorial Video"
                      : stitch.youtubeTitle}
                  </p>
                  <p className="text-xs text-purple-200/70">
                    {customVideoUrl
                      ? "Saved to your local stitch library"
                      : `${stitch.youtubeChannel} · ~${stitch.durationLabel}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={directWatchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/55 bg-red-500/20 px-3 py-1.5 text-xs font-semibold text-red-100 hover:bg-red-500/30 hover:border-amber-300 transition"
                  >
                    <Youtube className="w-3.5 h-3.5" />
                    Watch on YouTube
                  </a>
                  <a
                    href={youtubeSearchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-400/45 bg-white/10 px-2.5 py-1.5 text-xs font-medium text-purple-100 hover:bg-white/20 hover:border-amber-300 transition"
                  >
                    More Videos
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Attach your own preferred tutorial video URL */}
            <form
              onSubmit={handleSaveUrl}
              className="rounded-2xl border border-amber-400/45 bg-purple-950/45 p-4"
            >
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-200">
                <Link2 className="w-3.5 h-3.5" />
                Attach Your Own Video URL for {stitch.name}
              </label>
              <p className="mt-0.5 text-xs text-purple-200/70">
                Paste any YouTube link (or video ID) to use your favorite teacher&apos;s tutorial whenever this stitch appears.
              </p>
              <div className="mt-2.5 flex gap-2">
                <input
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="flex-1 rounded-xl border border-amber-400/45 bg-[#0e061c] px-3 py-2 text-xs text-white placeholder:text-purple-300/40 focus:border-amber-300 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/80 bg-gradient-to-r from-pink-500 to-amber-500 px-4 py-2 text-xs font-bold text-[#140724] hover:brightness-110 transition"
                >
                  {savedNotice ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Saved
                    </>
                  ) : (
                    "Save Link"
                  )}
                </button>
                {customVideoUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setUrlInput("");
                      onSaveCustomVideo(stitch.id, "");
                    }}
                    className="rounded-xl border border-amber-400/45 bg-white/5 px-3 py-2 text-xs font-semibold text-purple-200 hover:bg-white/15 hover:border-amber-300 transition"
                  >
                    Reset
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Right column: Animated Offline Needle Path + Steps + Pro Tip */}
          <div className="lg:col-span-5 space-y-4">
            <AnimatedStitchGuide stitch={stitch} />

            <div className="rounded-2xl border border-amber-400/45 bg-white/[0.04] p-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                Step-by-Step Stitch Technique
              </p>
              <ol className="space-y-2.5">
                {stitch.steps.map((step, idx) => (
                  <li key={step.title} className="flex gap-2.5 text-xs">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-amber-300/70 bg-gradient-to-br from-pink-500 to-amber-400 text-[11px] font-bold text-[#140724]">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-white">{step.title}</p>
                      <p className="text-purple-200/80 leading-relaxed">
                        {step.instruction}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="rounded-xl border border-amber-400/50 bg-amber-500/10 p-3 text-xs text-amber-100">
                <span className="font-bold text-amber-300">Artisan Tip: </span>
                {stitch.tip}
              </div>

              {onAddStitchToStudio && (
                <button
                  type="button"
                  onClick={() => {
                    onAddStitchToStudio(stitch.id);
                    onClose();
                  }}
                  className="btn-generate-zari w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-[#140d1d] hover:brightness-110 transition"
                >
                  <Sparkles className="w-4 h-4" />
                  Use {stitch.name} in My Atelier
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
