import { SavedLookbookItem } from "@/types/embroidery";

const LOOKBOOK_KEY = "zariglow_lookbook_v1";
const CUSTOM_VIDEOS_KEY = "zariglow_custom_videos_v1";
const GEMINI_KEY_STORAGE = "zariglow_gemini_api_key_v1";

export interface ZariGlowBackup {
  version: 1;
  exportedAt: string;
  lookbook: SavedLookbookItem[];
  customVideos: Record<string, string>;
}

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function loadLookbook(): SavedLookbookItem[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(LOOKBOOK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLookbook(items: SavedLookbookItem[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(LOOKBOOK_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadCustomVideos(): Record<string, string> {
  if (!isBrowser()) return {};
  try {
    const raw = window.localStorage.getItem(CUSTOM_VIDEOS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveCustomVideos(map: Record<string, string>): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(CUSTOM_VIDEOS_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
}

export function loadSavedGeminiKey(): string {
  if (!isBrowser()) return "";
  try {
    return window.localStorage.getItem(GEMINI_KEY_STORAGE) ?? "";
  } catch {
    return "";
  }
}

export function saveGeminiKey(key: string): void {
  if (!isBrowser()) return;
  try {
    if (!key.trim()) {
      window.localStorage.removeItem(GEMINI_KEY_STORAGE);
    } else {
      window.localStorage.setItem(GEMINI_KEY_STORAGE, key.trim());
    }
  } catch {
    // Ignore storage errors
  }
}

export function extractYouTubeVideoId(urlOrId: string): string | null {
  const cleaned = urlOrId.trim();
  if (!cleaned) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(cleaned)) return cleaned;
  try {
    const u = new URL(cleaned);
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace("/", "").slice(0, 11);
      return id.length === 11 ? id : null;
    }
    const v = u.searchParams.get("v");
    if (v && v.length === 11) return v;
    const parts = u.pathname.split("/").filter(Boolean);
    const embedIdx = parts.findIndex((p) => p === "embed" || p === "shorts");
    if (embedIdx !== -1 && parts[embedIdx + 1]?.length >= 11) {
      return parts[embedIdx + 1].slice(0, 11);
    }
  } catch {
    return null;
  }
  return null;
}

export function createBackupPayload(
  lookbook: SavedLookbookItem[],
  customVideos: Record<string, string>
): ZariGlowBackup {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    lookbook,
    customVideos,
  };
}
