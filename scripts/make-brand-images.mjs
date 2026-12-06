/* Makes the favicon, app icons and the 1200×630 share image (og-image.jpg)
   that WhatsApp, Facebook and Google show when someone shares the website.
   If you have added photos, the share image uses your first hero photo.
   Run with:  npm run brand-images   (then rebuild) */
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { site } from '../src/data/site.js';
import { aperturePath } from '../src/lib/aperture.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const MAROON = '#5A0F1E';
const GOLD = '#C9A24B';
const IVORY = '#FBF7F0';
const ap = aperturePath();

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// ---- Favicon (SVG) + PNG icons ----
const iconSvg = (size, pad = 0) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${-16 - pad} ${-16 - pad} ${32 + pad * 2} ${32 + pad * 2}">
  <rect x="${-16 - pad}" y="${-16 - pad}" width="${32 + pad * 2}" height="${32 + pad * 2}" rx="${6 + pad}" fill="${MAROON}"/>
  <g fill="none" stroke="${GOLD}" stroke-width="1.6" stroke-linecap="round"><circle r="12"/><path d="${aperturePath({ outer: 12, inner: 4.6 })}"/></g>
</svg>`;
await fs.writeFile(path.join(PUBLIC, 'favicon.svg'), iconSvg(32));
await sharp(Buffer.from(iconSvg(180, 2))).png().toFile(path.join(PUBLIC, 'apple-touch-icon.png'));
await sharp(Buffer.from(iconSvg(512, 2))).png().toFile(path.join(PUBLIC, 'icon-512.png'));

// ---- Share image 1200×630 ----
let background;
try {
  const gallery = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/gallery.json'), 'utf8'));
  const pick =
    (site.heroPhotos || []).map((s) => gallery.photos.find((p) => p.src === s)).find(Boolean) ||
    gallery.photos.find((p) => ['wedding', 'prewedding'].includes(p.category) && p.width >= p.height);
  const file = pick && path.join(PUBLIC, 'photos', `${pick.slug}-${pick.widths.at(-1)}.webp`);
  if (file && existsSync(file)) background = await sharp(file).resize(1200, 630, { fit: 'cover' }).toBuffer();
} catch {
  /* no photos yet */
}

const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="${MAROON}" stop-opacity="${background ? 0.94 : 1}"/>
      <stop offset="0.62" stop-color="${MAROON}" stop-opacity="${background ? 0.7 : 1}"/>
      <stop offset="1" stop-color="#3D0913" stop-opacity="${background ? 0.15 : 1}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  ${background ? '' : `<g transform="translate(960 315) scale(13)" fill="none" stroke="${GOLD}" stroke-opacity="0.18" stroke-width="0.35"><circle r="14"/><path d="${ap}"/></g>`}
  <rect x="36" y="36" width="1128" height="558" fill="none" stroke="${GOLD}" stroke-opacity="0.6" stroke-width="1.5"/>
  <g transform="translate(110 150) scale(2.6)" fill="none" stroke="${GOLD}" stroke-width="1.3" stroke-linecap="round"><circle r="14"/><path d="${ap}"/></g>
  <text x="170" y="172" font-family="Cormorant Garamond, Georgia, 'Times New Roman', serif" font-size="76" font-weight="700" fill="${IVORY}">${esc(site.name)}</text>
  <line x1="74" x2="330" y1="250" y2="250" stroke="${GOLD}" stroke-width="2"/>
  <text x="74" y="330" font-family="Cormorant Garamond, Georgia, serif" font-size="58" font-weight="600" fill="${IVORY}">Your story, beautifully told.</text>
  <text x="74" y="398" font-family="Cormorant Garamond, Georgia, serif" font-size="40" font-weight="600" fill="${IVORY}" fill-opacity="0.9">Wedding Photographers &amp; Filmmakers</text>
  <text x="74" y="480" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="${GOLD}">${esc(site.yearsExperience)} years · Films · Live streaming · Photo frames</text>
  <text x="74" y="540" font-family="Segoe UI, Arial, sans-serif" font-size="26" fill="${IVORY}" fill-opacity="0.85">${esc(site.phone.display)}</text>
</svg>`;

const base = background
  ? sharp(background)
  : sharp({ create: { width: 1200, height: 630, channels: 3, background: MAROON } });
await base
  .composite([{ input: Buffer.from(overlay) }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(path.join(PUBLIC, 'og-image.jpg'));

console.log(`Brand images written: favicon.svg, apple-touch-icon.png, icon-512.png, og-image.jpg${background ? ' (with your photo)' : ''}`);
