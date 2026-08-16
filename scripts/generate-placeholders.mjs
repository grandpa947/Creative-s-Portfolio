// Generates placeholder SVG "photos" (black-and-white with orange duotone accents)
// for all image references in the Designed by Touch build.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(__dirname, "../public/images/placeholders");
mkdirSync(outDir, { recursive: true });

function seeded(seed) {
  // tiny deterministic PRNG so shapes differ per file but are stable across runs
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function build(seed) {
  const rnd = seeded(seed);
  const w = 800;
  const h = 600;
  const cx1 = Math.round(100 + rnd() * 200);
  const cy1 = Math.round(80 + rnd() * 140);
  const r1 = Math.round(140 + rnd() * 120);
  const cx2 = Math.round(500 + rnd() * 220);
  const cy2 = Math.round(320 + rnd() * 160);
  const r2 = Math.round(120 + rnd() * 110);
  const cx3 = Math.round(200 + rnd() * 240);
  const cy3 = Math.round(420 + rnd() * 120);
  const r3 = Math.round(80 + rnd() * 90);
  const rot = Math.round(rnd() * 360);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ecebe8"/>
      <stop offset="0.5" stop-color="#b9b9b5"/>
      <stop offset="1" stop-color="#8b8b87"/>
    </linearGradient>
    <radialGradient id="o" cx="0.5" cy="0.4" r="0.8">
      <stop offset="0" stop-color="#e8501f" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#e8501f" stop-opacity="0.15"/>
    </radialGradient>
    <filter id="blur"><feGaussianBlur stdDeviation="40"/></filter>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <circle cx="${cx1}" cy="${cy1}" r="${r1}" fill="#d6d6d2"/>
  <circle cx="${cx2}" cy="${cy2}" r="${r2}" fill="none" stroke="#7d7d79" stroke-width="2"/>
  <rect x="${Math.round(140+rnd()*200)}" y="${Math.round(120+rnd()*160)}" width="${Math.round(300+rnd()*160)}" height="${Math.round(220+rnd()*140)}" rx="18" fill="#c9c9c5" transform="rotate(${rot} 400 300)"/>
  <circle cx="${cx3}" cy="${cy3}" r="${r3}" fill="#e6e6e2"/>
  <rect width="${w}" height="${h}" fill="url(#o)" filter="url(#blur)" opacity="0.35"/>
  <!-- subtle duotone vignette -->
  <rect width="${w}" height="${h}" fill="none" stroke="#1a1a1a" stroke-opacity="0.2" stroke-width="18"/>
</svg>`;
}

const FILES = {
  "hero-1.svg": 1,
  "hero-2.svg": 2,
  "hero-3.svg": 3,
  "hero-4.svg": 4,
  "about-1.svg": 5,
  "about-2.svg": 6,
  "why-choose.svg": 7,
  "process-video.svg": 8,
  "contact.svg": 9,
  "service-website.svg": 10,
  "service-development.svg": 11,
  "service-ux.svg": 12,
  "service-graphic.svg": 13,
  "project-1.svg": 14,
  "project-2.svg": 15,
  "project-3.svg": 16,
  "project-4.svg": 17,
  "team-1.svg": 18,
  "team-2.svg": 19,
  "team-3.svg": 20,
  "blog-1.svg": 21,
  "blog-2.svg": 22,
  "blog-3.svg": 23,
};

for (const [name, seed] of Object.entries(FILES)) {
  const file = resolve(outDir, name);
  writeFileSync(file, build(seed), "utf8");
  console.log("wrote", file);
}

console.log("Done. Generated", Object.keys(FILES).length, "placeholder images.");
