import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ZariGlow Studio — Embroidery Art & AR Atelier",
    short_name: "ZariGlow",
    description:
      "Design bespoke Zari & thread embroidery across 1,085+ offline patterns, interactive stitch video tutorials, and live AR camera cloth tracing.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#1d1e36",
    theme_color: "#1d1e36",
    categories: ["design", "lifestyle", "education"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
