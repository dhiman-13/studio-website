/* Photo categories = the sub-folders of /photos-original/.
   `slug` is used for SEO-friendly file names, `alt` for default alt text,
   `inGallery` decides whether the category appears in the gallery filters. */
export const categories = {
  wedding: { label: 'Wedding', slug: 'wedding-photographer-raiwali-ambala', alt: 'Wedding photograph', inGallery: true },
  prewedding: { label: 'Pre-wedding', slug: 'pre-wedding-shoot-panchkula-morni-hills', alt: 'Pre-wedding shoot', inGallery: true },
  candid: { label: 'Candid', slug: 'candid-wedding-photography-ambala', alt: 'Candid wedding moment', inGallery: true },
  events: { label: 'Events', slug: 'event-photographer-ambala-haryana', alt: 'Event photograph', inGallery: true },
  frames: { label: 'Frames', slug: 'photo-frames-raiwali-studio', alt: 'Photo frame made', inGallery: true },
  studio: { label: 'Studio', slug: 'sk-studio-raiwali-photo-studio', alt: 'S.K. Studio in Raiwali', inGallery: false },
  'live-streaming': { label: 'Live streaming', slug: 'wedding-live-streaming-haryana', alt: 'Wedding live streaming setup', inGallery: false },
};

export const galleryCategories = Object.entries(categories)
  .filter(([, c]) => c.inGallery)
  .map(([key, c]) => ({ key, label: c.label }));
