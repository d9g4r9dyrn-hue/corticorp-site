// Web copies of the pictures on knowledge-graph.html, written to img/kg/.
//
//   NODE_PATH=../news/node_modules node scripts/kg/images.cjs [folder of product screenshots]
//
// The plates are drawn by ../brand-art/make.mjs --file kg.json (OpenAI image model, descriptions in ../brand-art/kg.json).
// The product screenshots are element crops of the live News and Finance pages taken with Playwright on 2026-12-08;
// pass their folder to convert them again, otherwise only the plates are rebuilt.
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const ROOT = path.join(__dirname, '..', '..');
const ART = path.join(ROOT, '..', 'brand-art', 'out', 'lab');
const OUT = path.join(ROOT, 'img', 'kg');
fs.mkdirSync(OUT, { recursive: true });

const plates = [
  ['kg-hero-a.png', 'hero.jpg', 2048, 80],
  ['kg-hero-b.png', 'web.jpg', 1800, 80],
  ['kg-events.png', 'events.jpg', 1200, 80],
  ['kg-spacetime.png', 'spacetime.jpg', 1200, 80],
  ['kg-evidence.png', 'evidence.jpg', 1200, 80],
];
// [source, output, crop {left, top, width, height} in source pixels or null]
const shots = [
  ['story-head.png', 'shot-story.jpg', { left: 0, top: 66, width: 1536, height: 868 }],
  ['pulse-cited.png', 'shot-edition.jpg', null],
  ['commod-Copper.png', 'shot-explorer.jpg', { left: 14, top: 14, width: 1340, height: 1364 }],
];

(async () => {
  for (const [src, out, width, q] of plates) {
    const file = path.join(ART, src);
    if (!fs.existsSync(file)) { console.log('missing', src); continue; }
    await sharp(file).resize({ width, withoutEnlargement: true }).jpeg({ quality: q, mozjpeg: true }).toFile(path.join(OUT, out));
    console.log(out, fs.statSync(path.join(OUT, out)).size);
  }
  const dir = process.argv[2];
  if (dir) {
    for (const [src, out, crop] of shots) {
      const file = path.join(dir, src);
      if (!fs.existsSync(file)) { console.log('missing', src); continue; }
      let img = sharp(file);
      if (crop) img = img.extract(crop);
      await img.jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(OUT, out));
      const m = await sharp(path.join(OUT, out)).metadata();
      console.log(out, `${m.width}x${m.height}`, fs.statSync(path.join(OUT, out)).size);
    }
  }
})();
