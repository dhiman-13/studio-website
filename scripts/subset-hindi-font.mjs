/* The site uses only a few Hindi words (the studio name and one hero line).
   The full Hindi font is ~100 KB, so this script makes a tiny font file that
   contains only the Hindi letters actually used in src/data/site.js.
   It runs automatically during `npm run build` and `npm run dev`. */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';
import { site } from '../src/data/site.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'node_modules/@fontsource/mukta/files/mukta-devanagari-400-normal.woff2');
const OUT = path.join(ROOT, 'public/fonts/mukta-hindi-400.woff2');

// Every Devanagari character used anywhere in the config (plus the danda and dotted circle for shaping)
const text = JSON.stringify(site);
const chars = new Set([...text].filter((c) => /[ऀ-ॿ‌‍]/.test(c)));
const glyphs = [...chars].join('') + '।◌';

const buffer = await subsetFont(await fs.readFile(SRC), glyphs, { targetFormat: 'woff2' });
await fs.mkdir(path.dirname(OUT), { recursive: true });
await fs.writeFile(OUT, buffer);
console.log(`Hindi font: ${chars.size} letters, ${(buffer.length / 1024).toFixed(1)} KB (was ~97 KB).`);
