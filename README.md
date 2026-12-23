# ZariGlow Studio

**ZariGlow Studio** is a colorful **Jewel-Toned Dark Atelier** web app for combining multiple hand-embroidery stitches into **4 distinct clothing embroidery art options**, complete with interactive stitch-to-art callouts, embedded video tutorials, offline animated needle guides, clothing photo placement, printable B&W fabric transfer patterns, and a persistent Sew-Along Progress Tracker.

## Features

- **4 Distinct Embroidery Art Options** for every design:
  1. **Delicate Accent** — light, airy, beginner-friendly accent work
  2. **Balanced Classic** — symmetrical centerpiece & vine harmony
  3. **Lush Festive** — dense multi-stitch celebration layering
  4. **Modern Statement** — bold contemporary asymmetric sweep
- **3 Unified Modes:**
  - **Guided Garment & Stitch Composer** — pick Ethnic or Western clothing (Kurta, Blouse Back, Saree Pallu/Border, Denim Jacket, Shirt/T-Shirt Collar, Dress/Tote), fabric color, placement area, 3–7 stitches, and vibrant thread palettes.
  - **AI Prompt & Clothing Photo Studio** — upload a photo of your own clothing (drag, resize & rotate embroidery art directly over the photo) or enter a creative prompt. Works immediately with a smart local embroidery engine, plus optional live **Gemini AI** integration (`GEMINI_API_KEY` in `.env.local` or entered in-app).
  - **Curated Pattern Gallery** — 9 ready-made Ethnic & Western clothing collections, each previewable across all 4 variations and remixable in one click.
- **18-Stitch Video Encyclopedia:** Dual English & traditional names (e.g., *Mirror Work / Shisha*, *Running / Kantha*, *Bullion Rose / Zardozi Coil*), embedded YouTube tutorials, interactive offline needle-path animations, difficulty/strand tips, and custom user video URL saving.
- **Crafting & Export Suite:** Interactive stitch-to-art highlighting, DMC & Anchor thread codes, high-res colorful PNG export, printable numbered B&W fabric tracing outline, and **My Lookbook** with **Sew-Along Progress Tracker**, side-by-side comparison, and JSON backup import/export.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Optional Gemini AI Setup

Copy `.env.example` to `.env.local` and add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

Or click the key icon inside the **AI Prompt & Photo** tab to store a key locally in your browser.
