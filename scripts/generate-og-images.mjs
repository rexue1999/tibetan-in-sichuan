// Generates 1200x630 Open Graph cards from the route and guide cover images.
// Run from the repo root: node scripts/generate-og-images.mjs
//
// The source covers keep their original dimensions and are used unchanged on
// the page; only the share-card copies under public/images/og/ are cropped.
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const covers = [
  '/images/walk-tour.jpg',
  '/images/highland-trip.jpg',
  '/images/nomad.jpg',
  '/images/g318-hairpins.jpg',
  '/images/yading-autumn.jpg',
  '/images/serta-mandala.jpg',
  '/images/gongga.jpg',
  '/images/tagong.jpg',
  '/images/serda.jpg',
  '/images/litang.jpg',
  '/images/yading.jpg',
  '/images/muya.jpg',
];

const outDir = path.join(process.cwd(), 'public', 'images', 'og');
mkdirSync(outDir, { recursive: true });

for (const rel of covers) {
  const src = path.join(process.cwd(), 'public', rel);
  const name = path.basename(rel).replace(/\.[^.]+$/, '.jpg');
  const out = path.join(outDir, name);
  await sharp(src)
    .rotate()
    .resize(1200, 630, { fit: 'cover', position: sharp.strategy.attention })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(out);
  console.log('wrote', path.relative(process.cwd(), out));
}
