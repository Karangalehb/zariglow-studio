import { VariationStyleId } from "@/types/embroidery";

/**
 * Shared SVG wrapper & stitch-drawing helpers for all 40 unique offline embroidery patterns.
 * Every group carries a semantic `data-stitch="<stitchId>"` attribute for interactive hover,
 * click-to-video tutorials, live palette rethreading, and crisp B&W tracing export.
 */
export function wrapPatternSvg(
  innerMarkup: string,
  variation: VariationStyleId,
  colors: string[]
): string {
  const c1 = colors[1] ?? "#F472B6";
  const c2 = colors[2] ?? "#5EEAD4";
  const c3 = colors[3] ?? "#FB923C";
  const zari = "#F5D061";

  let variationFrame = "";
  if (variation === "festive") {
    variationFrame = `
      <g data-stitch="chain" opacity="0.92">
        <ellipse cx="180" cy="140" rx="148" ry="120" fill="none" stroke="${zari}" stroke-width="2.4" stroke-dasharray="6 4" stroke-linecap="round"/>
        <ellipse cx="180" cy="140" rx="141" ry="113" fill="none" stroke="${c1}" stroke-width="1.3" stroke-dasharray="3 5" stroke-linecap="round" opacity="0.8"/>
      </g>
      <g data-stitch="shisha">
        ${[0, 45, 90, 135, 180, 225, 270, 315]
          .map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = (180 + Math.cos(rad) * 145).toFixed(1);
            const y = (140 + Math.sin(rad) * 117).toFixed(1);
            return `<circle cx="${x}" cy="${y}" r="6.5" fill="#BAE6FD" stroke="${zari}" stroke-width="2.2"/><circle cx="${(
              Number(x) - 1.5
            ).toFixed(1)}" cy="${(Number(y) - 1.5).toFixed(
              1
            )}" r="2" fill="#FFFFFF" opacity="0.85"/>`;
          })
          .join("")}
      </g>
      <g data-stitch="french-knot">
        ${[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5]
          .map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const x = (180 + Math.cos(rad) * 144).toFixed(1);
            const y = (140 + Math.sin(rad) * 116).toFixed(1);
            const col = idx % 2 === 0 ? c2 : c3;
            return `<circle cx="${x}" cy="${y}" r="3.4" fill="${col}" stroke="#FFFDF8" stroke-width="0.7"/>`;
          })
          .join("")}
      </g>
    `;
  } else if (variation === "statement") {
    variationFrame = `
      <g data-stitch="backstitch" opacity="0.88">
        <path d="M 44 48 L 44 26 L 72 26 M 316 48 L 316 26 L 288 26 M 44 232 L 44 254 L 72 254 M 316 232 L 316 254 L 288 254" fill="none" stroke="${zari}" stroke-width="2.4" stroke-dasharray="5 3" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <g data-stitch="seed" opacity="0.85">
        <line x1="36" y1="126" x2="46" y2="132" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="36" y1="154" x2="46" y2="148" stroke="${c1}" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="324" y1="126" x2="314" y2="132" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="324" y1="154" x2="314" y2="148" stroke="${c1}" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="180" cy="18" r="3.2" fill="${zari}"/>
        <circle cx="180" cy="262" r="3.2" fill="${zari}"/>
      </g>
    `;
  }

  const mainTransform =
    variation === "delicate"
      ? `transform="translate(180 140) scale(0.84) translate(-180 -140)"`
      : variation === "festive"
      ? `transform="translate(180 140) scale(0.88) translate(-180 -140)"`
      : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 280" width="360" height="280">
  <defs>
    <filter id="patShadow" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="1.8" stdDeviation="2.1" flood-color="#000000" flood-opacity="0.48"/>
    </filter>
    <radialGradient id="patMirror" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="50%" stop-color="#BAE6FD"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </radialGradient>
  </defs>
  <g filter="url(#patShadow)">
    ${variationFrame}
    <g ${mainTransform}>
      ${innerMarkup}
    </g>
  </g>
</svg>`;
}

export function getPaletteSlots(colors: string[]) {
  const c0 = colors[0] ?? "#F5D061";
  const c1 = colors[1] ?? "#EC4899";
  const c2 = colors[2] ?? "#10B981";
  const c3 = colors[3] ?? "#38BDF8";
  const c4 = colors[4] ?? "#F97316";
  return { c0, c1, c2, c3, c4 };
}

export function daisyFlower(
  cx: number,
  cy: number,
  r: number,
  petalColor: string,
  centerColor: string
): string {
  const petals = [0, 72, 144, 216, 288]
    .map(
      (deg) =>
        `<g transform="translate(${cx} ${cy}) rotate(${deg})"><path d="M 0 0 C ${(
          -r * 0.35
        ).toFixed(1)} ${(-r * 0.45).toFixed(1)}, ${(-r * 0.28).toFixed(
          1
        )} ${(-r).toFixed(1)}, 0 ${(-r).toFixed(1)} C ${(r * 0.28).toFixed(
          1
        )} ${(-r).toFixed(1)}, ${(r * 0.35).toFixed(1)} ${(-r * 0.45).toFixed(
          1
        )}, 0 0" fill="${petalColor}" fill-opacity="0.34" stroke="${petalColor}" stroke-width="2.1"/><line x1="0" y1="${(
          -r * 0.94
        ).toFixed(1)}" x2="0" y2="${(-r * 1.15).toFixed(
          1
        )}" stroke="${petalColor}" stroke-width="1.9" stroke-linecap="round"/></g>`
    )
    .join("");
  return `${petals}<circle cx="${cx}" cy="${cy}" r="${(r * 0.22).toFixed(
    1
  )}" fill="${centerColor}" stroke="#FFFBEB" stroke-width="0.9"/>`;
}

export function wovenRose(
  cx: number,
  cy: number,
  r: number,
  color: string
): string {
  return `
    <g transform="translate(${cx} ${cy})">
      <circle cx="0" cy="0" r="${r}" fill="${color}" fill-opacity="0.32"/>
      ${[0.24, 0.48, 0.72, 0.94]
        .map(
          (k, i) =>
            `<circle cx="0" cy="0" r="${(r * k).toFixed(
              1
            )}" fill="none" stroke="${color}" stroke-width="${(
              3.2 -
              i * 0.3
            ).toFixed(1)}" stroke-dasharray="${(r * k * 1.25).toFixed(1)} ${(
              r * 0.22
            ).toFixed(1)}" transform="rotate(${i * 38})" stroke-linecap="round"/>`
        )
        .join("")}
      <circle cx="0" cy="0" r="${(r * 0.2).toFixed(
        1
      )}" fill="#FFFBEB" opacity="0.88"/>
    </g>
  `;
}

export function bullionRose(
  cx: number,
  cy: number,
  r: number,
  color: string
): string {
  return `<g transform="translate(${cx} ${cy})"><circle cx="0" cy="0" r="${(
    r * 0.34
  ).toFixed(1)}" fill="${color}" stroke="#FFFBEB" stroke-width="1.1"/>${[
    0, 72, 144, 216, 288,
  ]
    .map(
      (deg) =>
        `<g transform="rotate(${deg})"><path d="M ${(-r * 0.54).toFixed(
          1
        )} ${(-r * 0.44).toFixed(1)} Q 0 ${(-r * 0.96).toFixed(1)} ${(
          r * 0.54
        ).toFixed(1)} ${(-r * 0.44).toFixed(
          1
        )}" fill="none" stroke="${color}" stroke-width="4.8" stroke-linecap="round"/><path d="M ${(
          -r * 0.48
        ).toFixed(1)} ${(-r * 0.45).toFixed(1)} Q 0 ${(-r * 0.9).toFixed(
          1
        )} ${(r * 0.48).toFixed(1)} ${(-r * 0.45).toFixed(
          1
        )}" fill="none" stroke="#FFFBEB" stroke-opacity="0.5" stroke-width="1.6" stroke-dasharray="2 2.4" stroke-linecap="round"/></g>`
    )
    .join("")}</g>`;
}

export function satinLeaf(
  cx: number,
  cy: number,
  rot: number,
  color: string,
  scale = 1
): string {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${scale})"><path d="M 0 -16 C 9 -6, 9 7, 0 16 C -9 7, -9 -6, 0 -16 Z" fill="${color}" fill-opacity="0.9" stroke="#FFFBEB" stroke-opacity="0.35" stroke-width="0.9"/><line x1="0" y1="-13" x2="0" y2="13" stroke="#FFFDF8" stroke-opacity="0.48" stroke-width="1"/></g>`;
}
