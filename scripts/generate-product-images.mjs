import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * Generates the 24 deterministic "product photography" tiles used by the
 * demo catalog. Abstract on purpose: the catalog is a design showcase, so
 * coherent art direction beats random stock photos.
 *
 * Run with: npm run images
 */

const palettes = [
  ["#ece7df", "#d7ccbd", "#2a2722"],
  ["#e3e9f1", "#c2d0e2", "#1d242e"],
  ["#ece4de", "#d9c4b8", "#2b2521"],
  ["#e5e9e2", "#c6d0c1", "#22271f"],
  ["#ece5ee", "#d5c4db", "#27212b"],
  ["#f1e9da", "#e0ccab", "#2b261d"],
  ["#e3e9e9", "#c2cfcf", "#1f2626"],
  ["#ece5e5", "#d6c5c5", "#2a2222"],
];

const variants = ["circle", "arch", "rect", "ring", "bars", "quarter"];

function shape(variant, ink, soft) {
  switch (variant) {
    case "circle":
      return `
        <circle cx="640" cy="470" r="260" fill="${ink}" />
        <circle cx="470" cy="620" r="120" fill="${soft}" opacity="0.75" />`;
    case "arch":
      return `
        <path d="M260 760 V470 a240 240 0 0 1 480 0 V760 Z" fill="${ink}" />
        <circle cx="700" cy="330" r="90" fill="${soft}" opacity="0.8" />`;
    case "rect":
      return `
        <rect x="250" y="300" width="360" height="470" rx="40" fill="${ink}" transform="rotate(-12 430 535)" />
        <rect x="560" y="520" width="250" height="250" rx="125" fill="${soft}" opacity="0.75" />`;
    case "ring":
      return `
        <circle cx="520" cy="520" r="270" fill="none" stroke="${ink}" stroke-width="70" />
        <circle cx="520" cy="520" r="110" fill="${soft}" opacity="0.9" />`;
    case "bars":
      return `
        <rect x="240" y="600" width="520" height="120" rx="60" fill="${ink}" />
        <rect x="330" y="450" width="340" height="90" rx="45" fill="${ink}" opacity="0.65" />
        <circle cx="700" cy="330" r="80" fill="${soft}" opacity="0.85" />`;
    default:
      return `
        <path d="M250 760 V330 h260 a215 215 0 0 1 0 430 Z" fill="${ink}" />
        <circle cx="690" cy="420" r="150" fill="${soft}" opacity="0.7" />`;
  }
}

await mkdir(path.join(process.cwd(), "public", "products"), {
  recursive: true,
});

for (let index = 0; index < 24; index++) {
  const [light, mid, ink] = palettes[index % palettes.length];
  const variant = variants[index % variants.length];
  const id = String(index + 1).padStart(2, "0");

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
  <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 1000 1000">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${light}" />
        <stop offset="100%" stop-color="${mid}" />
      </linearGradient>
      <radialGradient id="vignette" cx="50%" cy="42%" r="70%">
        <stop offset="55%" stop-color="#000" stop-opacity="0" />
        <stop offset="100%" stop-color="#000" stop-opacity="0.12" />
      </radialGradient>
    </defs>

    <rect width="1000" height="1000" fill="url(#bg)" />

    <g opacity="0.18" stroke="${ink}" stroke-width="1">
      <path d="M0 250 H1000 M0 500 H1000 M0 750 H1000" />
      <path d="M250 0 V1000 M500 0 V1000 M750 0 V1000" />
    </g>

    ${shape(variant, ink, mid)}

    <rect width="1000" height="1000" fill="url(#vignette)" />

    <text x="64" y="96" font-family="DejaVu Sans Mono, monospace" font-size="24"
      letter-spacing="6" fill="${ink}" opacity="0.55">${id} / 24</text>
    <text x="64" y="930" font-family="DejaVu Sans Mono, monospace" font-size="20"
      letter-spacing="5" fill="${ink}" opacity="0.4">MY.APP — EVERYDAY GOODS</text>
  </svg>`;

  await sharp(Buffer.from(svg))
    .png({ compressionLevel: 9, palette: true, colours: 128 })
    .toFile(path.join(process.cwd(), "public", "products", `${id}.png`));
}

console.log("Generated 24 product images in public/products");
