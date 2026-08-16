// Copies the user's real client design assets from IMAGES/ subfolders into
// public/images/clients/ with URL-safe filenames so next/image can serve them.
// Also prints each image's dimensions for sizing reference.
import { mkdirSync, copyFileSync, readFileSync, existsSync } from "node:fs";
import { resolve, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SRC = resolve(__dirname, "../IMAGES");
const OUT = resolve(__dirname, "../public/images/clients");

function dims(file) {
  const b = readFileSync(file);
  const ext = extname(file).toLowerCase();
  if (ext === ".png" && b.slice(1, 4).toString("ascii") === "PNG") {
    return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`;
  }
  if (ext === ".jpg" || ext === ".jpeg") {
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const marker = b[i + 1];
      if (marker >= 0xc0 && marker <= 0xc3) {
        return `${b.readUInt16BE(i + 7)}x${b.readUInt16BE(i + 5)}`;
      }
      const len = b.readUInt16BE(i + 2);
      i += 2 + len;
    }
  }
  return "gif/other";
}

const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Original file -> [client folder, safe filename]
const MAP = {
  "NOVARA ASSETS/NOVARA-CAROUSEL-FINAL_01.jpg": ["novara", "carousel-01.jpg"],
  "NOVARA ASSETS/NOVARA-CAROUSEL-FINAL_02.jpg": ["novara", "carousel-02.jpg"],
  "NOVARA ASSETS/NOVARA-CAROUSEL-FINAL_03.jpg": ["novara", "carousel-03.jpg"],
  "NOVARA ASSETS/MARKETING FOR NOVARA.jpg": ["novara", "marketing.jpg"],
  "NOVARA ASSETS/NOVARA HOLIDAYS.jpg": ["novara", "holidays.jpg"],
  "NOVARA ASSETS/FOLLOW US 002.jpg": ["novara", "follow-us.jpg"],
  "NOVARA ASSETS/HAPPY BIRTHDAY NGAIRA.jpg": ["novara", "birthday.jpg"],
  "NOVARA ASSETS/LAUNCHING DATE 07.jpg": ["novara", "launching.jpg"],
  "NOVARA ASSETS/DID YOU KNOW SLIDE 2 FINAL.jpg": ["novara", "did-you-know.jpg"],
  "NOVARA ASSETS/Fathers Day FINAL.jpg": ["novara", "fathers-day.jpg"],
  "NOVARA ASSETS/HELLO JULY 001.jpg": ["novara", "hello-july.jpg"],
  "NOVARA ASSETS/Message From Our CEO _ Novara.jpg": ["novara", "ceo-message.jpg"],
  "NOVARA ASSETS/CBC SLIDE 1.jpg": ["novara", "cbc-01.jpg"],
  "NOVARA ASSETS/CBC SLIDE 3.jpg": ["novara", "cbc-03.jpg"],
  "NOVARA ASSETS/SUMMER HOLIDAY FLYER DESIGN 2.jpg": ["novara", "summer-flyer.jpg"],
  "MAYVEN SCENTS ASSETS/FINAL MAYVEN SCENTS 1.jpg": ["mayven-scents", "final-1.jpg"],
  "MAYVEN SCENTS ASSETS/FINAL MAYVEN SCENTS 2.jpg": ["mayven-scents", "final-2.jpg"],
  "SASSIE NAILS ASSETS/SASSIE NAILS 1.jpg": ["sassie-nails", "post-1.jpg"],
  "SASSIE NAILS ASSETS/SASSIE NAILS.jpg": ["sassie-nails", "post-2.jpg"],
  "FAIRY FINGERS ASSETS/FANCY-FINGERS 1.jpg": ["fairy-fingers", "post-1.jpg"],
  "STEADORA ASSETS/STEADORA POST 4.jpg": ["steadora", "post-4.jpg"],
  "STEADORA ASSETS/LOGO 2.jpg": ["steadora", "logo.jpg"],
  "CHURCH FLYERS/HOPE OF GLORY DAY 1.jpeg": ["hope-of-glory", "day-1.jpg"],
  "CHURCH FLYERS/HOPE OF GLORY DAY 2.jpeg": ["hope-of-glory", "day-2.jpg"],
  "DESIGNED BY TOUCH ASSETS/FINAL.jpg": ["designed-by-touch", "final.jpg"],
  "DESIGNED BY TOUCH ASSETS/We're open flyer.jpg": ["designed-by-touch", "open-flyer.jpg"],
};

const report = {};
for (const [rel, [client, name]] of Object.entries(MAP)) {
  const src = resolve(SRC, rel);
  if (!existsSync(src)) {
    console.log("SKIP (missing):", rel);
    continue;
  }
  const dir = resolve(OUT, client);
  mkdirSync(dir, { recursive: true });
  const dest = resolve(dir, name);
  copyFileSync(src, dest);
  report[`${client}/${name}`] = dims(dest);
}

console.log("Imported client assets:");
for (const [key, d] of Object.entries(report)) {
  console.log(`  /images/clients/${key}  (${d})`);
}
console.log("Total:", Object.keys(report).length, "files copied.");

