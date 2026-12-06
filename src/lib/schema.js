/* JSON-LD structured data for Google, built only from the config file.
   Values that are not filled in yet are left out (never guessed). */
import { site, isSet } from '../data/site.js';

export function localBusinessSchema(imageUrl) {
  const a = site.address;
  const url = site.url.replace(/\/$/, '') + '/';
  const sameAs = [site.social.youtube, site.social.instagram, site.social.facebook].filter(isSet);

  const data = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${url}#business`,
    name: site.name,
    alternateName: site.nameHindi,
    description: `${site.name}: ${site.yearsExperience} years of wedding and pre-wedding photography, cinematic wedding films, HD live streaming of weddings, albums and photo frames across Ambala, Panchkula and Chandigarh.`,
    url,
    telephone: site.phone.tel,
    image: imageUrl,
    logo: `${url}icon-512.png`,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: [isSet(a.landmark) ? a.landmark : null, a.village, a.tehsil].filter(Boolean).join(', '),
      addressLocality: a.village,
      addressRegion: a.state,
      postalCode: a.postalCode,
      addressCountry: a.countryCode,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`,
    areaServed: site.areas.map((name) => ({ '@type': 'Place', name: name === 'Chandigarh' ? 'Chandigarh' : `${name}, Haryana` })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Photography and videography services',
      itemListElement: site.services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.text },
      })),
    },
  };

  if (isSet(site.email)) data.email = site.email;
  if (isSet(site.foundedYear)) data.foundingDate = String(site.foundedYear);
  if (isSet(site.ownerName)) data.founder = { '@type': 'Person', name: site.ownerName };
  if (sameAs.length) data.sameAs = sameAs;
  if (isSet(site.hours.schema)) {
    data.openingHoursSpecification = site.hours.schema.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    }));
  }
  return data;
}
