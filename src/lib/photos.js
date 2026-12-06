import gallery from '../data/gallery.json';
import { categories } from '../data/categories.js';
import { site, isSet } from '../data/site.js';

export const photos = gallery.photos || [];

export const photoUrl = (p, w) => `/photos/${p.slug}-${w}.webp`;
export const srcset = (p) => p.widths.map((w) => `${photoUrl(p, w)} ${w}w`).join(', ');
export const largest = (p) => photoUrl(p, p.widths.at(-1));

export const bySrc = (src) => (src ? photos.find((p) => p.src === src) : undefined);
export const inCategory = (cat) => photos.filter((p) => p.category === cat);
export const galleryPhotos = () => photos.filter((p) => categories[p.category]?.inGallery);

/** Take items in turn from each list: a, b, c, a, b, c, ... */
function interleave(lists) {
  const out = [];
  const max = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < max; i++) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

/** Home-page gallery: photos marked "featured" first, then a mix of categories */
export function featuredPhotos(limit = 12) {
  const all = galleryPhotos();
  const marked = all.filter((p) => p.featured);
  const rest = interleave(['wedding', 'prewedding', 'candid', 'events', 'frames'].map((c) => all.filter((p) => p.category === c && !p.featured)));
  return [...marked, ...rest].slice(0, limit);
}

/** Hero slides: config list, otherwise one each from wedding / pre-wedding / candid / events */
export function heroPhotos(limit = 4) {
  if (isSet(site.heroPhotos)) return site.heroPhotos.map(bySrc).filter(Boolean).slice(0, limit);
  const mixed = interleave(['wedding', 'prewedding', 'candid', 'events'].map(inCategory));
  // landscape photos suit a full-screen hero best; use portrait ones only if needed
  const landscape = mixed.filter((p) => p.width >= p.height);
  const portrait = mixed.filter((p) => p.width < p.height);
  return [...landscape, ...portrait].slice(0, limit);
}

export const ownerPhoto = () => bySrc(site.ownerPhoto) || inCategory('studio').find((p) => /owner/i.test(p.src));
export const streamingPhoto = () => bySrc(site.liveStreamingPhoto) || inCategory('live-streaming')[0];

/** Placeholder tiles used until real photos are added */
export const placeholderTiles = [
  ['wedding', 'Wedding photo', '4/5'], ['prewedding', 'Pre-wedding photo', '3/2'], ['candid', 'Candid photo', '1/1'],
  ['events', 'Event photo', '4/5'], ['frames', 'Photo frame', '3/4'], ['wedding', 'Wedding photo', '3/2'],
  ['prewedding', 'Pre-wedding photo', '4/5'], ['candid', 'Candid photo', '3/2'], ['wedding', 'Wedding photo', '1/1'],
  ['events', 'Event photo', '3/2'], ['frames', 'Photo frame', '1/1'], ['candid', 'Candid photo', '4/5'],
].map(([category, label, ratio]) => ({ category, label, ratio }));
