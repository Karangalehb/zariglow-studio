"use client";

import React, { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export const PwaInstallBanner: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Register service worker for offline PWA support
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Ignore registration issues in restricted environments
      });
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleInstalled = () => {
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  if (!deferredPrompt || dismissed) return null;

  const handleInstall = async () => {
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setDeferredPrompt(null);
      }
    } catch {
      setDeferredPrompt(null);
    }
  };

  return (
    <div className="fixed bottom-24 left-3 right-3 sm:right-auto sm:left-4 lg:bottom-4 z-40 flex items-center justify-between sm:justify-start gap-2 rounded-2xl border border-amber-300/75 bg-[#1b1930]/95 px-3.5 py-2.5 text-xs text-white shadow-[0_12px_32px_rgba(0,0,0,0.5)] backdrop-blur-md no-print">
      <button
        type="button"
        onClick={handleInstall}
        className="btn-apply-mint inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold hover:brightness-105 transition"
      >
        <Download className="w-3.5 h-3.5" />
        Install ZariGlow App
      </button>
      <span className="hidden sm:inline text-[11px] text-slate-300">
        Works offline with AR Camera
      </span>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss install banner"
        className="rounded-full p-1 text-slate-400 hover:text-white transition"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
