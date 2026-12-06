/* =====================================================================
   S.K. STUDIO, RAIWALI: THE ONE FILE TO EDIT
   ---------------------------------------------------------------------
   Every business detail on the website comes from this file.
   Change a value here and it changes everywhere: header, footer,
   contact section, WhatsApp links, Google structured data, and so on.

   HOW PLACEHOLDERS WORK
   Any value that still starts with "[" (for example "[LANDMARK]") is
   treated as "not filled in yet". The website simply HIDES it, so a
   half-finished config never shows brackets to visitors.
   Run `npm run check-config` to list what is still missing.

   IMPORTANT: Name, address and phone must match your Google Business
   Profile EXACTLY (same spelling, same order).
   ===================================================================== */

export const site = {
  /* ---------- Identity ---------- */
  name: 'S.K. Studio',
  nameHindi: 'एस.के. स्टूडियो',
  foundedYear: '[YEAR]', // e.g. '1999'. Shown in the tagline "since 1999".
  yearsExperience: '25+', // shown as "25+ years"
  heroHindiLine: 'आपकी यादें, हमारी कला',

  /* ---------- Website address ----------
     [OWNER TO BUY] Change to the domain you buy, e.g. 'https://skstudio.in'.
     No slash at the end. Used for canonical URLs, sitemap and share cards. */
  url: 'https://skstudioraiwali.com',

  /* ---------- Contact ---------- */
  phone: {
    display: '+91 94163 95479', // [CONFIRM] how the number is shown on the site
    tel: '+919416395479', // [CONFIRM] same number, digits only with +91
  },
  whatsapp: '919416395479', // [CONFIRM] country code + number, no "+" or spaces
  email: '[EMAIL]', // e.g. 'skstudioraiwali@gmail.com'. Hidden until filled.

  /* ---------- Address (must match Google Business Profile) ---------- */
  address: {
    landmark: '[LANDMARK]', // e.g. 'Near Bus Stand'. Hidden until filled.
    village: 'Raiwali',
    tehsil: 'Tehsil Shahzadpur',
    district: 'Ambala',
    state: 'Haryana',
    postalCode: '134118',
    country: 'India',
    countryCode: 'IN',
  },
  plusCode: 'FWJ8+6P7, Raiwali, Haryana 134118',
  geo: { lat: 30.4805292, lng: 76.9167909 },

  /* ---------- Opening hours ----------
     text:   how hours are shown to visitors, e.g. '9:00 AM – 8:00 PM, all days'
     schema: the same hours for Google, e.g.
             [{ days: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
                opens: '09:00', closes: '20:00' }]
     Until filled in, the site says "Call or WhatsApp to confirm timings". */
  hours: {
    text: '[HOURS]',
    schema: [],
  },

  /* ---------- About ---------- */
  ownerName: '[OWNER NAME]',
  // Only fill this if the owner confirms the number, e.g. '1000'. It shows as "1000+ weddings".
  weddingsCount: '[N]',

  /* ---------- Online profiles (hidden until filled) ---------- */
  social: {
    youtube: '[YOUTUBE CHANNEL URL]', // SK STUDIO RAIWALI channel, e.g. 'https://www.youtube.com/@...'
    instagram: '[INSTAGRAM URL]',
    facebook: '[FACEBOOK URL]',
  },
  // Google "Ask for reviews" link from your Business Profile, e.g. 'https://g.page/r/XXXX/review'
  googleReviewLink: '[GOOGLE REVIEW LINK]',

  /* ---------- Films (YouTube) ----------
     Paste 3 to 6 video IDs from the SK STUDIO RAIWALI channel.
     The ID is the part after "watch?v=" in a YouTube link:
     https://www.youtube.com/watch?v=AbCdEf12345  ->  'AbCdEf12345' */
  films: [
    { id: '[VIDEO ID 1]', title: 'Wedding highlight film' },
    { id: '[VIDEO ID 2]', title: 'Pre-wedding film' },
    { id: '[VIDEO ID 3]', title: 'Full wedding film' },
  ],

  /* ---------- Photos used in special places ----------
     Paths are relative to /photos-original/. Leave empty to pick automatically. */
  heroPhotos: [], // e.g. ['wedding/couple-pheras.jpg', 'prewedding/morni-hills.jpg']
  ownerPhoto: '', // e.g. 'studio/owner.jpg'
  liveStreamingPhoto: '', // e.g. 'live-streaming/setup.jpg'

  /* ---------- WhatsApp default message ---------- */
  whatsappMessage: 'Hello S.K. Studio, I would like to check your availability for my event.',

  /* ---------- Services (icon names are in src/components/Icon.astro) ---------- */
  services: [
    { icon: 'rings', title: 'Wedding Photography', text: 'Traditional and candid coverage of every ritual, from haldi to vidaai.' },
    { icon: 'mountain', title: 'Pre-Wedding Shoots', text: 'Outdoor shoots at Morni Hills, Pinjore Gardens and around Chandigarh.' },
    { icon: 'candid', title: 'Candid Photography', text: 'Natural, unposed moments: the laughter, the tears, the glances.' },
    { icon: 'film', title: 'Wedding Films', text: 'Cinematic full-length film plus a short highlight film to share.' },
    { icon: 'live', title: 'Live Streaming', text: 'HD live stream so relatives in other cities or abroad can watch.' },
    { icon: 'ring', title: 'Ring Ceremony & Roka', text: 'Engagement, roka and sagan ceremonies covered with care.' },
    { icon: 'sparkle', title: 'Event Photography', text: 'Birthdays, anniversaries, jagrans, school and village functions.' },
    { icon: 'frame', title: 'Photo Frames', text: 'High-quality frames made right here at our studio in Raiwali.' },
    { icon: 'album', title: 'Prints & Wedding Albums', text: 'Photo prints and beautifully designed wedding albums.' },
  ],

  /* ---------- Areas served ---------- */
  areas: [
    'Raiwali', 'Barwala', 'Shahzadpur', 'Naraingarh', 'Raipur Rani', 'Ambala City',
    'Ambala Cantt', 'Saha', 'Mullana', 'Panchkula', 'Pinjore', 'Chandigarh',
  ],
};

/* =====================================================================
   Helpers (no need to edit below this line)
   ===================================================================== */

/** true when a config value has been filled in (not empty, not "[...]") */
export function isSet(value) {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') {
    const v = value.trim();
    return v !== '' && !v.startsWith('[');
  }
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

/** Tagline: adds "since YEAR" only when the year is filled in */
export const tagline = `Wedding Photography, Films & Live Streaming${isSet(site.foundedYear) ? ` since ${site.foundedYear}` : ''}`;

/** The full address in one line, the same everywhere on the site */
export function addressLine() {
  const a = site.address;
  return [isSet(a.landmark) ? a.landmark : null, a.village, a.tehsil, a.district, `${a.state} ${a.postalCode}`, a.country]
    .filter(Boolean)
    .join(', ');
}

/** WhatsApp link with an optional pre-filled message */
export function waLink(message = site.whatsappMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const telLink = `tel:${site.phone.tel}`;
export const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;
export const mapEmbedSrc = `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=15&output=embed`;

/** Review link: the real Google review link once filled, otherwise a Maps search for the studio */
export const reviewLink = isSet(site.googleReviewLink)
  ? site.googleReviewLink
  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name} ${site.address.village} ${site.address.district}`)}`;

/** YouTube channel link, or a YouTube search for the channel name until the URL is filled */
export const youtubeLink = isSet(site.social.youtube)
  ? site.social.youtube
  : 'https://www.youtube.com/results?search_query=SK+STUDIO+RAIWALI';

/** Films that have a real video ID */
export const films = site.films.filter((f) => isSet(f.id));

/** Social profiles that are filled in */
export const socialLinks = [
  { key: 'youtube', label: 'YouTube', url: site.social.youtube },
  { key: 'instagram', label: 'Instagram', url: site.social.instagram },
  { key: 'facebook', label: 'Facebook', url: site.social.facebook },
].filter((s) => isSet(s.url));

/** List of values still to fill in (used by `npm run check-config` and the build log) */
export function missingValues() {
  const checks = {
    'Founded year (foundedYear)': site.foundedYear,
    'Landmark (address.landmark)': site.address.landmark,
    'Opening hours text (hours.text)': site.hours.text,
    'Opening hours for Google (hours.schema)': site.hours.schema,
    'Owner name (ownerName)': site.ownerName,
    'Email (email)': site.email,
    'YouTube channel URL (social.youtube)': site.social.youtube,
    'Instagram URL (social.instagram)': site.social.instagram,
    'Facebook URL (social.facebook)': site.social.facebook,
    'Google review link (googleReviewLink)': site.googleReviewLink,
    'YouTube video IDs (films)': films,
  };
  return Object.entries(checks)
    .filter(([, v]) => !isSet(v))
    .map(([k]) => k);
}
