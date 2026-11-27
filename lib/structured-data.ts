import { business } from '../content/business.ts';
import { hours } from '../content/hours.ts';
import { absoluteUrl } from './paths.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    additionalType: 'LandscapingBusiness',
    name: business.name,
    slogan: business.tagline,
    description: business.introduction,
    email: business.email,
    telephone: business.phone,
    ...(url ? { url } : {}),
    address: { '@type': 'PostalAddress', ...business.address },
    areaServed: business.serviceArea.map(town => ({ '@type': 'Place', name: town })),
    openingHoursSpecification: hours.flatMap(({ day, opens, closes }) => opens && closes
      ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${day}`, opens, closes }]
      : []),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
