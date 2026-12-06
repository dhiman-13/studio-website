/* Converts every photo in /photos-original/<category>/ into responsive WebP
   files (480, 960 and 1600 px wide) in /public/photos/, and writes the list
   to src/data/gallery.json. Run with:  npm run photos

   - Already-converted photos are skipped, so re-running is fast.
   - Your edits to "alt", "caption" and "featured" in gallery.json are kept.
   - Delete a photo from /photos-original/ and it disappears from the site. */

import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { categories } from '../src/data/categories.js';
import { site } from '../src/data/site.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = path.join(ROOT, 'photos-original');
const OUT_DIR = path.join(ROOT, 'public', 'photos');
const DATA_FILE = path.join(ROOT, 'src', 'data', 'gallery.json');
const WIDTHS = [480, 960, 1600];
const QUALITY = 78;
const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff', '.avif']);

const pad = (n) => String(n).padStart(2, '0');
const toPosix = (p) => p.split(path.sep).join('/');

/** "bride-groom-pheras_barwala.jpg" -> "Bride groom pheras barwala"; camera names (IMG_1234) -> null */
function altFromFilename(file) {
  const base = path.parse(file).name;
  if (/^(img|dsc|dscn|dji|pxl|vid|photo|image|whatsapp|screenshot)[\s_-]?\d/i.test(base) || /^\d+$/.test(base)) return null;
  const words = base.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').replace(/\b\d+\b/g, '').trim();
  if (words.split(' ').length < 2) return null;
  return words.charAt(0).toUpperCase() + words.slice(1);
}

async function listFiles(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await listFiles(full)));
    else if (IMAGE_EXT.has(path.extname(entry.name).toLowerCase())) out.push(full);
  }
  return out.sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  let data = { photos: [] };
  try {
    data = JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
  } catch {
    /* first run */
  }
  const previous = new Map((data.photos || []).map((p) => [p.src, p]));
  const result = [];
  let converted = 0;
  let skipped = 0;

  for (const [catKey, cat] of Object.entries(categories)) {
    const files = await listFiles(path.join(SRC_DIR, catKey));
    // Next free number for this category, so existing file names never change
    let next = Math.max(0, ...[...previous.values()].filter((p) => p.category === catKey).map((p) => Number(p.slug.match(/-(\d+)$/)?.[1] || 0))) + 1;

    for (const file of files) {
      const rel = toPosix(path.relative(SRC_DIR, file));
      const stat = await fs.stat(file);
      const old = previous.get(rel);
      const slug = old?.slug || `${cat.slug}-${pad(next++)}`;
      const outputsExist = old?.widths?.every((w) => existsSync(path.join(OUT_DIR, `${slug}-${w}.webp`)));

      if (old && old.bytes === stat.size && outputsExist) {
        result.push(old);
        skipped++;
        continue;
      }

      try {
        const meta = await sharp(file).metadata();
        const rotated = (meta.orientation || 1) >= 5;
        const width = rotated ? meta.height : meta.width;
        const height = rotated ? meta.width : meta.height;
        const widths = [...new Set([...WIDTHS.filter((w) => w < width), Math.min(width, WIDTHS.at(-1))])].sort((a, b) => a - b);

        for (const w of widths) {
          await sharp(file)
            .rotate() // respect the camera's orientation
            .resize({ width: w, withoutEnlargement: true })
            .webp({ quality: QUALITY, effort: 5 })
            .toFile(path.join(OUT_DIR, `${slug}-${w}.webp`));
        }
        const { dominant } = await sharp(file).resize(64).stats();
        const color = '#' + [dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, '0')).join('');
        const maxW = widths.at(-1);
        const named = altFromFilename(file);

        result.push({
          src: rel,
          category: catKey,
          slug,
          width: maxW,
          height: Math.round((height / width) * maxW),
          widths,
          color,
          alt: old?.alt || (named ? `${named}, photographed by ${site.name}` : `${cat.alt} by ${site.name}, Raiwali, Ambala`),
          caption: old?.caption ?? '',
          featured: old?.featured ?? false,
          bytes: stat.size,
        });
        converted++;
        console.log(`  ✓ ${rel}  →  ${slug}-*.webp`);
      } catch (err) {
        console.warn(`  ! Skipped ${rel}: ${err.message}`);
      }
    }
  }

  // Remove WebP files that no longer belong to any photo
  const keep = new Set(result.flatMap((p) => p.widths.map((w) => `${p.slug}-${w}.webp`)));
  let removed = 0;
  for (const f of await fs.readdir(OUT_DIR)) {
    if (f.endsWith('.webp') && !keep.has(f)) {
      await fs.unlink(path.join(OUT_DIR, f));
      removed++;
    }
  }

  // Keep the owner's order for existing photos; new photos go at the end
  const order = new Map((data.photos || []).map((p, i) => [p.src, i]));
  result.sort((a, b) => (order.get(a.src) ?? 1e6) - (order.get(b.src) ?? 1e6));

  const out = {
    note: 'Generated by `npm run photos`. You may edit alt, caption and featured (true = show on the home page). Do not edit the other fields.',
    photos: result,
  };
  await fs.writeFile(DATA_FILE, JSON.stringify(out, null, 2) + '\n');
  console.log(`Photos: ${result.length} total, ${converted} converted, ${skipped} unchanged, ${removed} old files removed.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
